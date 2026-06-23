'use client';

import { useEffect, useRef } from 'react';
import { lessonContents, type ContentBlock } from '../lib/lessonsData';
import CodeBlock from './CodeBlock';

interface LessonViewerProps {
  lessonId: string;
  onTryIt: (code: string) => void;
  onComplete: (id: string) => void;
}

function renderBlock(block: ContentBlock, idx: number, onTryIt: (code: string) => void) {
  switch (block.type) {
    case 'text':
      return (
        <p key={idx} className="text-gray-300 leading-relaxed mb-3 text-sm">
          {block.content?.split('\n').map((line, i) => (
            <span key={i}>
              {line}
              {i < (block.content?.split('\n').length ?? 1) - 1 && <br />}
            </span>
          ))}
        </p>
      );

    case 'heading2':
      return (
        <h2
          key={idx}
          className="text-lg font-semibold text-gray-100 mt-6 mb-2 pb-1 border-b border-gray-700"
        >
          {block.content}
        </h2>
      );

    case 'heading3':
      return (
        <h3 key={idx} className="text-base font-semibold text-indigo-300 mt-4 mb-2">
          {block.content}
        </h3>
      );

    case 'code':
      return (
        <CodeBlock
          key={idx}
          code={block.content ?? ''}
          language={block.language ?? 'sql'}
          title={block.title}
          runnable={block.runnable}
          onTryIt={onTryIt}
        />
      );

    case 'output':
      return (
        <div key={idx} className="my-3 rounded-lg border border-emerald-800/40 overflow-hidden">
          <div className="px-3 py-1 bg-emerald-900/30 text-xs text-emerald-400 font-mono border-b border-emerald-800/40">
            OUTPUT
          </div>
          <pre className="px-4 py-3 text-sm font-mono text-emerald-300 bg-emerald-950/30 whitespace-pre-wrap">
            {block.content}
          </pre>
        </div>
      );

    case 'note':
      const styles = {
        info: 'border-blue-700/50 bg-blue-950/30 text-blue-300',
        warning: 'border-amber-700/50 bg-amber-950/30 text-amber-300',
        success: 'border-emerald-700/50 bg-emerald-950/30 text-emerald-300',
      };
      const icons = { info: 'ℹ', warning: '⚠', success: '✓' };
      const variant = block.variant ?? 'info';
      return (
        <div
          key={idx}
          className={`my-3 rounded-lg border p-3 text-sm flex gap-2 ${styles[variant]}`}
        >
          <span className="flex-shrink-0 mt-0.5">{icons[variant]}</span>
          <span className="leading-relaxed">{block.content}</span>
        </div>
      );

    case 'list':
      return (
        <ul key={idx} className="my-3 space-y-1.5">
          {block.items?.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-300">
              <span className="text-indigo-400 flex-shrink-0 mt-0.5">•</span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'table':
      return (
        <div key={idx} className="my-4 overflow-x-auto rounded-lg border border-gray-700">
          {block.title && (
            <div className="px-3 py-1.5 bg-gray-800 text-xs font-semibold text-gray-400 border-b border-gray-700">
              {block.title}
            </div>
          )}
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-800/50">
                {block.headers?.map((h, i) => (
                  <th
                    key={i}
                    className="px-3 py-2 text-left text-xs font-semibold text-gray-300 uppercase tracking-wide border-b border-gray-700"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows?.map((row, ri) => (
                <tr
                  key={ri}
                  className={ri % 2 === 0 ? 'bg-gray-900/40' : 'bg-gray-900/20'}
                >
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className="px-3 py-2 text-gray-300 font-mono text-xs border-b border-gray-800/50"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    default:
      return null;
  }
}

export default function LessonViewer({ lessonId, onTryIt, onComplete }: LessonViewerProps) {
  const lesson = lessonContents[lessonId];
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    // Mark as completed after viewing
    const t = setTimeout(() => onComplete(lessonId), 2000);
    return () => clearTimeout(t);
  }, [lessonId, onComplete]);

  if (!lesson) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 text-sm">
        Lesson not found.
      </div>
    );
  }

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto px-6 py-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-50 mb-1">{lesson.title}</h1>
      <div className="h-0.5 w-12 bg-indigo-500 mb-5" />
      {lesson.blocks.map((block, idx) => renderBlock(block, idx, onTryIt))}
      <div className="h-12" />
    </div>
  );
}
