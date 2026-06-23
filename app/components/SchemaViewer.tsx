'use client';

import { useState, useEffect } from 'react';
import type { SchemaColumn, SchemaTable, SchemaResponse } from '../api/schema/route';

interface SchemaViewerProps {
  onClose: () => void;
  onQuery: (sql: string) => void;
}

const TYPE_COLOR: Record<string, string> = {
  INTEGER: 'text-sky-400',
  NUMERIC: 'text-emerald-400',
  TEXT: 'text-amber-400',
  REAL: 'text-emerald-400',
  BLOB: 'text-purple-400',
};

function typeColor(type: string): string {
  for (const [key, cls] of Object.entries(TYPE_COLOR)) {
    if (type.toUpperCase().startsWith(key)) return cls;
  }
  return 'text-gray-400';
}

function ColumnRow({ col }: { col: SchemaColumn }) {
  return (
    <tr className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
      <td className="px-3 py-1.5 font-mono text-xs">
        <div className="flex items-center gap-1.5">
          {col.pk && (
            <span className="text-yellow-400 text-[10px] font-bold" title="Primary Key">PK</span>
          )}
          {col.fk && (
            <span className="text-pink-400 text-[10px] font-bold" title={`FK → ${col.fk.table}.${col.fk.column}`}>FK</span>
          )}
          <span className={col.pk ? 'text-yellow-200 font-semibold' : 'text-gray-200'}>{col.name}</span>
        </div>
      </td>
      <td className="px-3 py-1.5 font-mono text-xs">
        <span className={typeColor(col.type)}>{col.type}</span>
      </td>
      <td className="px-3 py-1.5 text-xs text-center">
        {col.nullable ? (
          <span className="text-gray-600">NULL</span>
        ) : (
          <span className="text-red-400/70">NOT NULL</span>
        )}
      </td>
      <td className="px-3 py-1.5 text-xs text-gray-500 font-mono">
        {col.fk ? (
          <span className="text-pink-400/80">→ {col.fk.table}.{col.fk.column}</span>
        ) : null}
      </td>
    </tr>
  );
}

export default function SchemaViewer({ onClose, onQuery }: SchemaViewerProps) {
  const [schema, setSchema] = useState<SchemaResponse | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/schema')
      .then((r) => r.json())
      .then((data: SchemaResponse) => {
        setSchema(data);
        if (data.tables.length > 0) setSelected(data.tables[0].name);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const selectedTable: SchemaTable | undefined = schema?.tables.find((t) => t.name === selected);

  const handlePreview = (tableName: string) => {
    onQuery(`SELECT * FROM ${tableName} LIMIT 10;`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm pt-8">
      <div className="flex flex-col w-[900px] max-w-[95vw] max-h-[85vh] bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700 flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-100">DB Schema</span>
            {schema && (
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                schema.provider === 'postgres'
                  ? 'bg-sky-900/60 text-sky-300 border border-sky-700/50'
                  : 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/50'
              }`}>
                {schema.provider === 'postgres' ? '● PostgreSQL' : '● SQLite'}
              </span>
            )}
            {schema && (
              <span className="text-xs text-gray-500">{schema.tables.length} tables</span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-100 transition-colors text-lg leading-none px-1"
          >
            ×
          </button>
        </div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
            Loading schema…
          </div>
        ) : (
          <div className="flex flex-1 min-h-0">
            {/* Table list */}
            <div className="w-52 flex-shrink-0 border-r border-gray-700 overflow-y-auto">
              <div className="px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-gray-500 border-b border-gray-800">
                Tables
              </div>
              {schema?.tables.map((table) => (
                <button
                  key={table.name}
                  onClick={() => setSelected(table.name)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm text-left transition-colors border-b border-gray-800/50 ${
                    selected === table.name
                      ? 'bg-indigo-600/20 text-indigo-300 border-r-2 border-r-indigo-500'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                  }`}
                >
                  <span className="font-mono text-xs truncate">{table.name}</span>
                  <span className="text-[10px] text-gray-600 ml-1 flex-shrink-0">
                    {table.columns.length}c
                  </span>
                </button>
              ))}
            </div>

            {/* Column details */}
            <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
              {selectedTable ? (
                <>
                  <div className="flex items-center justify-between px-4 py-2 bg-gray-800/50 border-b border-gray-700 flex-shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-indigo-300 font-semibold">{selectedTable.name}</span>
                      <span className="text-xs text-gray-500">{selectedTable.columns.length} columns</span>
                    </div>
                    <button
                      onClick={() => handlePreview(selectedTable.name)}
                      className="text-xs px-3 py-1 rounded bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-700/50 transition-colors"
                    >
                      Preview in Console →
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b border-gray-700 bg-gray-800/60 sticky top-0">
                          <th className="px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">Column</th>
                          <th className="px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">Type</th>
                          <th className="px-3 py-2 text-center text-[10px] font-semibold uppercase tracking-wider text-gray-500">Null</th>
                          <th className="px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">References</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedTable.columns.map((col) => (
                          <ColumnRow key={col.name} col={col} />
                        ))}
                      </tbody>
                    </table>

                    {/* FK summary */}
                    {selectedTable.columns.some((c) => c.fk) && (
                      <div className="px-4 py-3 border-t border-gray-800 mt-2">
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 mb-2">
                          Foreign Keys
                        </div>
                        {selectedTable.columns
                          .filter((c) => c.fk)
                          .map((c) => (
                            <div key={c.name} className="flex items-center gap-2 text-xs mb-1">
                              <span className="font-mono text-pink-400">{selectedTable.name}.{c.name}</span>
                              <span className="text-gray-600">→</span>
                              <button
                                onClick={() => setSelected(c.fk!.table)}
                                className="font-mono text-indigo-400 hover:text-indigo-300 hover:underline"
                              >
                                {c.fk!.table}.{c.fk!.column}
                              </button>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-600 text-sm">
                  Select a table
                </div>
              )}
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="flex items-center gap-4 px-4 py-2 bg-gray-800/50 border-t border-gray-700 text-[10px] text-gray-500 flex-shrink-0">
          <span><span className="text-yellow-400 font-bold">PK</span> = Primary Key</span>
          <span><span className="text-pink-400 font-bold">FK</span> = Foreign Key</span>
          <span><span className="text-sky-400">INTEGER</span> / <span className="text-emerald-400">NUMERIC</span> / <span className="text-amber-400">TEXT</span> = column types</span>
          <span className="ml-auto">Click a FK target to navigate tables</span>
        </div>
      </div>
    </div>
  );
}
