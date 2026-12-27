import React from 'react';

const CONTROL_KEYWORDS = new Set([
  'if', 'elif', 'else', 'for', 'while', 'in', 'and', 'or', 'not', 'is',
]);

const DEF_KEYWORDS = new Set([
  'def', 'class', 'return', 'import', 'from', 'as', 'pass', 'break',
  'continue', 'lambda', 'with', 'try', 'except', 'finally', 'raise', 'yield', 'global', 'nonlocal', 'del',
]);

const CONSTANTS = new Set(['True', 'False', 'None', 'self']);

const BUILTINS = new Set([
  'print', 'len', 'range', 'int', 'str', 'float', 'bool', 'list', 'dict',
  'set', 'tuple', 'type', 'input', 'sum', 'max', 'min', 'abs', 'round',
  'sorted', 'enumerate', 'zip', 'map', 'filter', 'open', 'isinstance',
]);

export interface HighlightToken {
  type:
    | 'comment'
    | 'string'
    | 'control'
    | 'keyword'
    | 'constant'
    | 'builtin'
    | 'funcname'
    | 'number'
    | 'operator'
    | 'plain';
  text: string;
}

const TOKEN_COLORS: Record<HighlightToken['type'], string> = {
  comment: '#6b7a99',
  string: '#7ee787',
  control: '#c084fc',
  keyword: '#ff79c6',
  constant: '#facc15',
  builtin: '#38bdf8',
  funcname: '#60a5fa',
  number: '#fb923c',
  operator: '#67e8f9',
  plain: '#f1f5f9',
};

export function tokenizePythonLine(line: string): HighlightToken[] {
  const tokens: HighlightToken[] = [];
  let i = 0;
  let expectFuncName = false;

  while (i < line.length) {
    const ch = line[i];

    // Comment
    if (ch === '#') {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    // f-string / r-string / normal string
    if (
      ch === '"' ||
      ch === "'" ||
      ((ch === 'f' || ch === 'F' || ch === 'r' || ch === 'R') &&
        (line[i + 1] === '"' || line[i + 1] === "'"))
    ) {
      let start = i;
      if (ch !== '"' && ch !== "'") i++;
      const quote = line[i];
      const isTriple = line.slice(i, i + 3) === quote.repeat(3);
      i += isTriple ? 3 : 1;
      while (i < line.length) {
        if (line[i] === '\\' && i + 1 < line.length) {
          i += 2;
          continue;
        }
        if (isTriple && line.slice(i, i + 3) === quote.repeat(3)) {
          i += 3;
          break;
        }
        if (!isTriple && line[i] === quote) {
          i++;
          break;
        }
        i++;
      }
      tokens.push({ type: 'string', text: line.slice(start, i) });
      expectFuncName = false;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      const start = i;
      while (i < line.length && /[0-9._]/.test(line[i])) i++;
      tokens.push({ type: 'number', text: line.slice(start, i) });
      expectFuncName = false;
      continue;
    }

    // Identifiers & Keywords
    if (/[A-Za-z_]/.test(ch)) {
      const start = i;
      while (i < line.length && /[A-Za-z0-9_]/.test(line[i])) i++;
      const word = line.slice(start, i);
      if (expectFuncName) {
        tokens.push({ type: 'funcname', text: word });
        expectFuncName = false;
      } else if (CONTROL_KEYWORDS.has(word)) {
        tokens.push({ type: 'control', text: word });
      } else if (DEF_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
        if (word === 'def' || word === 'class') expectFuncName = true;
      } else if (CONSTANTS.has(word)) {
        tokens.push({ type: 'constant', text: word });
      } else if (BUILTINS.has(word)) {
        tokens.push({ type: 'builtin', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      continue;
    }

    // Operators & Brackets
    if (/[=+\-*/%<>!:()[\]{},.]/.test(ch)) {
      tokens.push({ type: 'operator', text: ch });
      i++;
      continue;
    }

    // Whitespace / other
    const start = i;
    while (i < line.length && /\s/.test(line[i])) i++;
    if (i === start) i++;
    tokens.push({ type: 'plain', text: line.slice(start, i) });
  }

  return tokens;
}

export function renderHighlightedPythonLine(line: string): React.ReactNode {
  if (!line) return ' ';
  const tokens = tokenizePythonLine(line);
  return tokens.map((tok, idx) => (
    <span
      key={idx}
      style={{
        color: TOKEN_COLORS[tok.type],
        fontStyle: tok.type === 'comment' ? 'italic' : undefined,
        fontWeight: tok.type === 'keyword' || tok.type === 'control' ? 600 : undefined,
      }}
    >
      {tok.text}
    </span>
  ));
}

export const HighlightedCodeBlock: React.FC<{
  code: string;
  title?: string;
  maxHeight?: number;
}> = ({ code, title = 'python_code.py', maxHeight = 260 }) => {
  const lines = (code || '').split('\n');
  return (
    <div className="mac-code-window">
      <div className="mac-titlebar">
        <div className="mac-dots">
          <span className="mac-dot red" />
          <span className="mac-dot yellow" />
          <span className="mac-dot green" />
        </div>
        <span className="mac-title-pill">{title}</span>
        <span style={{ width: 48 }} />
      </div>
      <div
        style={{
          padding: '10px 0',
          maxHeight,
          overflow: 'auto',
          fontFamily: "'Cascadia Code', 'Fira Code', Consolas, monospace",
          fontSize: 13,
          lineHeight: 1.55,
        }}
      >
        {lines.map((line, idx) => (
          <div key={idx} style={{ display: 'flex', paddingRight: 14 }}>
            <span
              style={{
                width: 40,
                textAlign: 'right',
                paddingRight: 10,
                color: '#4b5563',
                userSelect: 'none',
                flexShrink: 0,
              }}
            >
              {idx + 1}
            </span>
            <span style={{ whiteSpace: 'pre' }}>{renderHighlightedPythonLine(line)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
