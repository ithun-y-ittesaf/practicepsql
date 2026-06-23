'use client';

import { useState } from 'react';
import { chapters } from '../lib/lessonsData';

interface SidebarProps {
  selectedId: string;
  onSelect: (id: string) => void;
  completedIds: Set<string>;
}

export default function Sidebar({ selectedId, onSelect, completedIds }: SidebarProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    intro: true,
    datatypes: true,
    control: true,
    functions: true,
    exceptions: true,
    cursors: true,
    practice: true,
  });

  const toggle = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <aside className="flex flex-col w-64 min-w-[220px] max-w-xs bg-gray-900 border-r border-gray-800 h-full overflow-hidden">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-800 flex-shrink-0">
        <div className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-1">
          CSE:4409
        </div>
        <div className="text-sm font-bold text-gray-100">Database Management 2</div>
        <div className="text-xs text-gray-500 mt-0.5">PL/pgSQL Interactive Guide</div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2">
        {chapters.map((chapter) => (
          <div key={chapter.id} className="mb-1">
            <button
              onClick={() => toggle(chapter.id)}
              className="w-full flex items-center justify-between px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-gray-200 transition-colors"
            >
              <span>{chapter.title}</span>
              <span className="text-gray-600">
                {expanded[chapter.id] ? '▾' : '▸'}
              </span>
            </button>
            {expanded[chapter.id] && (
              <ul>
                {chapter.lessons.map((lesson) => {
                  const isSelected = lesson.id === selectedId;
                  const isDone = completedIds.has(lesson.id);
                  return (
                    <li key={lesson.id}>
                      <button
                        onClick={() => onSelect(lesson.id)}
                        className={`w-full flex items-center gap-2 px-5 py-1.5 text-sm text-left transition-all ${
                          isSelected
                            ? 'bg-indigo-600/20 text-indigo-300 border-r-2 border-indigo-500'
                            : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full flex-shrink-0 ${
                            isDone
                              ? 'bg-emerald-500'
                              : isSelected
                              ? 'bg-indigo-400'
                              : 'bg-gray-700'
                          }`}
                        />
                        <span className="truncate">{lesson.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-800 flex-shrink-0 text-xs text-gray-600">
        <div>Dr. Abu Raihan Mostofa Kamal</div>
        <div>Department of CSE, IUT</div>
      </div>
    </aside>
  );
}
