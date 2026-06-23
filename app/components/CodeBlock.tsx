'use client';

import { useState } from 'react';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  runnable?: boolean;
  onTryIt?: (code: string) => void;
}

function highlightSql(code: string): string {
  const keywords =
    /\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|CREATE|TABLE|IF|NOT|EXISTS|DELETE|UPDATE|SET|DROP|ALTER|ADD|CONSTRAINT|INDEX|ON|USING|GIST|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|DEFAULT|NULL|AND|OR|AS|JOIN|INNER|LEFT|RIGHT|OUTER|FULL|CROSS|IN|NOT\s+IN|BETWEEN|LIKE|IS|CASE|WHEN|THEN|ELSE|END|ORDER|BY|GROUP|HAVING|LIMIT|OFFSET|DISTINCT|ALL|UNION|INTERSECT|EXCEPT|WITH|RECURSIVE|DO|BEGIN|DECLARE|RAISE|NOTICE|WARNING|EXCEPTION|RETURN|RETURNS|LANGUAGE|FUNCTION|PROCEDURE|REPLACE|TRIGGER|FOR|LOOP|WHILE|EXIT|FETCH|OPEN|CLOSE|CURSOR|SCROLL|MOVE|FOUND|ROWTYPE|TYPE|DOMAIN|RECORD|INTO|OUT|INOUT|VOID|NUMERIC|INTEGER|INT|TEXT|VARCHAR|CHAR|DATE|TIMESTAMP|TIMESTAMPTZ|BOOLEAN|SERIAL|AUTOINCREMENT|INTERVAL|ARRAY|COALESCE|NULLIF|EXTRACT|CURRENT_DATE|CURRENT_TIMESTAMP|NOW|AGE|LOWER|UPPER|LENGTH|TRIM|SUBSTR|ROUND|COUNT|SUM|MIN|MAX|AVG|ROW|NEXT|LAST|FIRST|PRIOR|FORWARD|ABSOLUTE|BACKWARD|STACKED|DIAGNOSTICS|GET|SQLSTATE|SQLERRM|RETURNING|GENERATE_SERIES|ARRAY_LENGTH|FAMILY|TO_CHAR)\b/gi;

  const stringRe = /'(?:[^'\\]|\\.)*'/g;
  const commentRe = /--[^\n]*/g;
  const numberRe = /\b\d+(\.\d+)?\b/g;
  const dollarRe = /\$\$|\$[A-Za-z_][A-Za-z0-9_]*\$/g;

  const escape = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  type Span = { start: number; end: number; cls: string };
  const spans: Span[] = [];

  const addSpans = (re: RegExp, cls: string) => {
    let m;
    re.lastIndex = 0;
    while ((m = re.exec(code)) !== null) {
      spans.push({ start: m.index, end: m.index + m[0].length, cls });
    }
  };

  addSpans(commentRe, 'code-comment');
  addSpans(stringRe, 'code-string');
  addSpans(dollarRe, 'code-operator');
  addSpans(numberRe, 'code-number');
  addSpans(keywords, 'code-keyword');

  spans.sort((a, b) => a.start - b.start);

  let result = '';
  let pos = 0;
  for (const span of spans) {
    if (span.start < pos) continue;
    result += escape(code.slice(pos, span.start));
    result += `<span class="${span.cls}">${escape(code.slice(span.start, span.end))}</span>`;
    pos = span.end;
  }
  result += escape(code.slice(pos));
  return result;
}

export default function CodeBlock({ code, language = 'sql', title, runnable, onTryIt }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlighted = language === 'sql' ? highlightSql(code) : code;

  return (
    <div className="rounded-lg overflow-hidden border border-gray-700/60 my-3">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-gray-800 border-b border-gray-700/60">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-gray-500 uppercase">{language}</span>
          {title && <span className="text-xs text-gray-400">— {title}</span>}
        </div>
        <div className="flex items-center gap-2">
          {runnable && onTryIt && (
            <button
              onClick={() => onTryIt(code)}
              className="text-xs px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center gap-1"
            >
              <span>▶</span> Try It
            </button>
          )}
          <button
            onClick={handleCopy}
            className="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-300 transition-colors"
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>
      {/* Code */}
      <pre
        className="p-4 text-sm font-mono leading-relaxed overflow-x-auto bg-gray-900/80 text-gray-200"
        dangerouslySetInnerHTML={{ __html: highlighted }}
      />
    </div>
  );
}
