'use client';

import { useState, useCallback, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import LessonViewer from './components/LessonViewer';
import QueryConsole from './components/QueryConsole';
import SchemaViewer from './components/SchemaViewer';
import { chapters } from './lib/lessonsData';

const CONSOLE_HEIGHT = 280;
const COMPLETED_KEY = 'dbms-completed';

function loadCompleted(): Set<string> {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    if (raw) return new Set(JSON.parse(raw));
  } catch {}
  return new Set();
}

function saveCompleted(ids: Set<string>) {
  try {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify([...ids]));
  } catch {}
}

export default function Home() {
  const firstLesson = chapters[0]?.lessons[0]?.id ?? 'what-is-plpgsql';
  const [selectedId, setSelectedId] = useState(firstLesson);
  const [consoleOpen, setConsoleOpen] = useState(true);
  const [pendingQuery, setPendingQuery] = useState<string | null>(null);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [schemaOpen, setSchemaOpen] = useState(false);

  useEffect(() => {
    setCompleted(loadCompleted());
  }, []);

  const handleTryIt = useCallback((code: string) => {
    setPendingQuery(code);
    setConsoleOpen(true);
  }, []);

  const handleComplete = useCallback((id: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      next.add(id);
      saveCompleted(next);
      return next;
    });
  }, []);

  const allLessons = chapters.flatMap((c) => c.lessons);
  const currentIdx = allLessons.findIndex((l) => l.id === selectedId);
  const prevLesson = allLessons[currentIdx - 1];
  const nextLesson = allLessons[currentIdx + 1];

  const completedCount = completed.size;
  const totalCount = allLessons.length;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-950">
      {schemaOpen && (
        <SchemaViewer
          onClose={() => setSchemaOpen(false)}
          onQuery={(sql) => {
            setPendingQuery(sql);
            setConsoleOpen(true);
            setSchemaOpen(false);
          }}
        />
      )}
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="text-indigo-400 font-bold text-sm">
            🗄 DBMS<span className="text-gray-400 font-normal">2 Interactive</span>
          </div>
          {/* Progress */}
          <div className="flex items-center gap-2 ml-4">
            <div className="w-32 h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all"
                style={{ width: `${(completedCount / totalCount) * 100}%` }}
              />
            </div>
            <span className="text-xs text-gray-500">
              {completedCount}/{totalCount} lessons
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Nav buttons */}
          {prevLesson && (
            <button
              onClick={() => setSelectedId(prevLesson.id)}
              className="text-xs px-2 py-1 rounded bg-gray-800 hover:bg-gray-700 text-gray-400 transition-colors"
            >
              ← Prev
            </button>
          )}
          {nextLesson && (
            <button
              onClick={() => setSelectedId(nextLesson.id)}
              className="text-xs px-2 py-1 rounded bg-gray-800 hover:bg-gray-700 text-gray-400 transition-colors"
            >
              Next →
            </button>
          )}
          <button
            onClick={() => setSchemaOpen(true)}
            className="text-xs px-3 py-1 rounded bg-gray-800 hover:bg-gray-700 text-gray-400 transition-colors flex items-center gap-1"
          >
            <span>⊞</span> DB Schema
          </button>
          <button
            onClick={() => setConsoleOpen((v) => !v)}
            className={`text-xs px-3 py-1 rounded transition-colors flex items-center gap-1 ${
              consoleOpen
                ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-700/50'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <span>{consoleOpen ? '▼' : '▲'}</span> SQL Console
          </button>
        </div>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <Sidebar
          selectedId={selectedId}
          onSelect={setSelectedId}
          completedIds={completed}
        />

        {/* Content + Console area */}
        <div className="flex flex-col flex-1 min-w-0">
          {/* Lesson content */}
          <div
            className="flex-1 min-h-0 overflow-hidden"
            style={consoleOpen ? { height: `calc(100% - ${CONSOLE_HEIGHT}px)` } : {}}
          >
            <LessonViewer
              lessonId={selectedId}
              onTryIt={handleTryIt}
              onComplete={handleComplete}
            />
          </div>

          {/* Query Console */}
          {consoleOpen && (
            <div style={{ height: CONSOLE_HEIGHT }} className="flex-shrink-0">
              <QueryConsole
                pendingQuery={pendingQuery}
                onQueryConsumed={() => setPendingQuery(null)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
