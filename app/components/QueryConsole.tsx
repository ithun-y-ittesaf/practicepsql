'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import type { Database as SqlJsDatabase } from 'sql.js';
import { getDb, executeQuery, resetDb, type QueryResult } from '../lib/database';

interface QueryConsoleProps {
  pendingQuery: string | null;
  onQueryConsumed: () => void;
}

interface HistoryEntry {
  sql: string;
  timestamp: Date;
  success: boolean;
  rowCount: number;
}

interface BackendQueryResult {
  columns: string[];
  values: (string | number | null)[][];
}

interface BackendResponse {
  ready: boolean;
  provider: 'postgres' | 'sqlite';
  results: BackendQueryResult[];
  error: string | null;
  rowsAffected: number;
  notices: string[];
}

const MAX_HISTORY = 20;

export default function QueryConsole({ pendingQuery, onQueryConsumed }: QueryConsoleProps) {
  const [db, setDb] = useState<SqlJsDatabase | null>(null);
  const [mode, setMode] = useState<'checking' | 'postgres' | 'sqlite'>('checking');
  const [loading, setLoading] = useState(true);
  const [sql, setSql] = useState('SELECT * FROM meeting_rooms;');
  const [results, setResults] = useState<QueryResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [rowsAffected, setRowsAffected] = useState<number | null>(null);
  const [notices, setNotices] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        const response = await fetch('/api/query', { cache: 'no-store' });
        const status = (await response.json()) as { ready: boolean };

        if (!active) return;
        if (status.ready) {
          setMode('postgres');
          setLoading(false);
          return;
        }
      } catch {
        // Fall through to the local in-memory database.
      }

      try {
        const database = await getDb();
        if (!active) return;
        setDb(database);
        setMode('sqlite');
      } catch (e) {
        if (!active) return;
        setError('Failed to initialize database: ' + String(e));
      } finally {
        if (active) setLoading(false);
      }
    }

    void initialize();

    return () => {
      active = false;
    };
  }, []);

  const runQuery = useCallback(
    async (querySql: string) => {
      const trimmed = querySql.trim();
      if (!trimmed) return;

      setNotices([]);

      if (mode === 'postgres') {
        let nextResults: BackendQueryResult[] = [];
        let nextError: string | null = null;
        let nextRowsAffected = 0;
        let nextNotices: string[] = [];

        try {
          const response = await fetch('/api/query', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sql: trimmed }),
          });

          const data = (await response.json()) as BackendResponse;
          nextResults = data.results;
          nextError = data.error;
          nextRowsAffected = data.rowsAffected;
          nextNotices = data.notices ?? [];
          setResults(data.results);
          setError(data.error);
          setRowsAffected(data.rowsAffected);
          setNotices(nextNotices);
        } catch (e) {
          nextError = 'Failed to run query: ' + String(e);
          setResults([]);
          setError(nextError);
          setRowsAffected(0);
        }

        setHistory((prev) => {
          const entry: HistoryEntry = {
            sql: trimmed.slice(0, 100) + (trimmed.length > 100 ? '…' : ''),
            timestamp: new Date(),
            success: !nextError,
            rowCount: nextResults.reduce((acc, r) => acc + r.values.length, 0),
          };
          return [entry, ...prev].slice(0, MAX_HISTORY);
        });

        return;
      }

      if (!db) return;

      const { results: res, error: err, rowsAffected: ra } = executeQuery(db, trimmed);
      setResults(res);
      setError(err);
      setRowsAffected(ra);

      setHistory((prev) => {
        const entry: HistoryEntry = {
          sql: trimmed.slice(0, 100) + (trimmed.length > 100 ? '…' : ''),
          timestamp: new Date(),
          success: !err,
          rowCount: res.reduce((acc, r) => acc + r.values.length, 0),
        };
        return [entry, ...prev].slice(0, MAX_HISTORY);
      });
    },
    [db, mode]
  );

  useEffect(() => {
    if (pendingQuery && (mode === 'postgres' || db)) {
      setSql(pendingQuery);
      setShowHistory(false);
      onQueryConsumed();
      // Auto-run after a tick
      setTimeout(() => {
        void runQuery(pendingQuery);
      }, 50);
    }
  }, [pendingQuery, db, mode, onQueryConsumed, runQuery]);

  const handleRun = () => {
    void runQuery(sql);
  };

  const handleReset = async () => {
    setResults([]);
    setError(null);
    setRowsAffected(null);
    setNotices([]);

    if (mode === 'postgres') {
      await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset' }),
      });
      return;
    }

    resetDb();
    setLoading(true);
    const database = await getDb();
    setDb(database);
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = textareaRef.current;
      if (!ta) return;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const newVal = sql.slice(0, start) + '  ' + sql.slice(end);
      setSql(newVal);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
    }
  };

  const totalRows = results.reduce((acc, r) => acc + r.values.length, 0);

  return (
    <div className="flex flex-col h-full bg-gray-950 border-t border-gray-800">
      {/* Console header */}
      <div className="flex items-center justify-between px-3 py-2 bg-gray-900 border-b border-gray-800 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            SQL Console
          </span>
          {loading && (
            <span className="text-xs text-amber-400 animate-pulse">initializing…</span>
          )}
          {!loading && mode === 'postgres' && (
            <span className="text-xs text-sky-400">● PostgreSQL ready</span>
          )}
          {!loading && mode === 'sqlite' && db && (
            <span className="text-xs text-emerald-500">● SQLite ready</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHistory((v) => !v)}
            className="text-xs px-2 py-1 rounded bg-gray-800 hover:bg-gray-700 text-gray-400 transition-colors"
          >
            History ({history.length})
          </button>
          <button
            onClick={handleReset}
            className="text-xs px-2 py-1 rounded bg-gray-800 hover:bg-amber-700/40 text-amber-400 transition-colors"
          >
            Reset DB
          </button>
          <button
            onClick={handleRun}
            disabled={loading || (mode === 'sqlite' && !db)}
            className="text-xs px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white transition-colors flex items-center gap-1"
          >
            <span>▶</span> Run <span className="text-indigo-300">(Ctrl+↵)</span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Editor */}
        <div className="flex flex-col flex-1 min-w-0">
          <textarea
            ref={textareaRef}
            value={sql}
            onChange={(e) => setSql(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            placeholder="Enter SQL here… (Ctrl+Enter to run)"
            className="flex-1 resize-none bg-gray-950 text-gray-200 font-mono text-sm p-3 outline-none border-r border-gray-800 placeholder-gray-700"
          />
        </div>

        {/* Results / History panel */}
        <div className="flex flex-col w-1/2 min-w-0 overflow-hidden">
          {showHistory ? (
            <div className="flex-1 overflow-y-auto">
              <div className="px-3 py-1.5 border-b border-gray-800 text-xs text-gray-500 bg-gray-900">
                Query History (most recent first)
              </div>
              {history.length === 0 && (
                <p className="p-3 text-xs text-gray-600">No queries run yet.</p>
              )}
              {history.map((h, i) => (
                <button
                  key={i}
                  onClick={() => { setSql(h.sql); setShowHistory(false); }}
                  className="w-full px-3 py-2 text-left border-b border-gray-800/50 hover:bg-gray-800/50 transition-colors"
                >
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className={`text-xs ${h.success ? 'text-emerald-500' : 'text-red-400'}`}>
                      {h.success ? '✓' : '✗'}
                    </span>
                    <span className="text-xs text-gray-500">
                      {h.timestamp.toLocaleTimeString()} · {h.rowCount} rows
                    </span>
                  </div>
                  <span className="text-xs font-mono text-gray-400 truncate block">{h.sql}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex-1 overflow-auto">
              {notices.length > 0 && (
                <div className="m-2 rounded-lg border border-sky-800/50 bg-sky-950/30 px-3 py-2 text-xs text-sky-300 whitespace-pre-wrap">
                  {notices.map((notice, index) => (
                    <div key={index}>{notice}</div>
                  ))}
                </div>
              )}

              {error && (
                <div className="p-3 m-2 rounded-lg bg-red-950/40 border border-red-800/50 text-red-400 text-xs font-mono whitespace-pre-wrap">
                  <span className="font-semibold text-red-300">ERROR: </span>{error}
                </div>
              )}

              {!error && results.length === 0 && rowsAffected !== null && (
                <div className="p-3 text-sm text-emerald-400">
                  Query executed successfully. Rows affected: {rowsAffected}
                </div>
              )}

              {results.map((result, ri) => (
                <div key={ri} className="overflow-x-auto">
                  <div className="px-3 py-1 bg-gray-900 border-b border-gray-800 text-xs text-gray-500 sticky top-0">
                    {result.values.length} row{result.values.length !== 1 ? 's' : ''} · {result.columns.length} columns
                  </div>
                  <table className="w-full text-xs font-mono border-collapse">
                    <thead>
                      <tr className="bg-gray-900/80">
                        {result.columns.map((col, ci) => (
                          <th
                            key={ci}
                            className="px-3 py-1.5 text-left text-gray-400 border-b border-gray-800 whitespace-nowrap font-semibold"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {result.values.map((row, rri) => (
                        <tr
                          key={rri}
                          className={rri % 2 === 0 ? 'bg-gray-950' : 'bg-gray-900/30'}
                        >
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className="px-3 py-1 text-gray-300 border-b border-gray-800/40 whitespace-nowrap max-w-xs truncate"
                              title={String(cell ?? '')}
                            >
                              {cell === null ? (
                                <span className="text-gray-600 italic">NULL</span>
                              ) : (
                                String(cell)
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}

              {!error && results.length === 0 && rowsAffected === null && !loading && (
                <div className="p-4 text-xs text-gray-600 text-center mt-4">
                  <div className="text-2xl mb-2">⌨</div>
                  Run a query to see results here.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="px-3 py-1 bg-gray-900 border-t border-gray-800 flex items-center gap-4 text-xs text-gray-600 flex-shrink-0">
        <span>
          {mode === 'postgres'
            ? 'PostgreSQL · Neon-backed · Persistent across reloads'
            : 'SQLite (sql.js) · In-memory · Resets on page reload'}
        </span>
        {results.length > 0 && (
          <span className="text-emerald-600">{totalRows} row{totalRows !== 1 ? 's' : ''} returned</span>
        )}
        <span className="ml-auto">
          {mode === 'postgres'
            ? 'DO $$...$$ runs on your Neon PostgreSQL database'
            : 'Note: PL/pgSQL blocks (DO $$...$$) require a real PostgreSQL server'}
        </span>
      </div>
    </div>
  );
}
