import React, { useEffect, useState } from 'react';
import {
  Play,
  RotateCcw,
  StepForward,
  StepBack,
  Bug,
  CheckCircle2,
  BookMarked,
  Pause,
  FastForward,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { pythonRunner } from '../services/pythonRunner';
import { explainPythonError } from '../services/errorHelper';
import { renderHighlightedPythonLine } from '../utils/syntaxHighlight';
import { MistakeEntry, PythonRunResult, PythonTraceResult } from '../types';

interface CodeEditorPanelProps {
  code: string;
  onChange: (newCode: string) => void;
  starterCode?: string;
  sessionId: number;
  title?: string;
  sampleInputs?: string[];
  onRunComplete?: (result: PythonRunResult) => void;
  onTraceComplete?: (result: PythonTraceResult) => void;
  onRecordMistake?: (entry: MistakeEntry) => void;
  extraAction?: React.ReactNode;
  readOnly?: boolean;
}

export const CodeEditorPanel: React.FC<CodeEditorPanelProps> = ({
  code,
  onChange,
  starterCode,
  sessionId,
  title = 'Python Editor',
  sampleInputs = [],
  onRunComplete,
  onTraceComplete,
  onRecordMistake,
  extraAction,
  readOnly = false,
}) => {
  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState<PythonRunResult | null>(null);
  const [traceMode, setTraceMode] = useState(false);
  const [traceResult, setTraceResult] = useState<PythonTraceResult | null>(null);
  const [traceIdx, setTraceIdx] = useState(0);
  const [isPlayingTrace, setIsPlayingTrace] = useState(false);
  const [savedMistakeToast, setSavedMistakeToast] = useState(false);

  useEffect(() => {
    if (!isPlayingTrace || !traceResult || !traceResult.steps.length) return;
    if (traceIdx >= traceResult.steps.length - 1) {
      setIsPlayingTrace(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setTraceIdx((prev) => Math.min(prev + 1, traceResult.steps.length - 1));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isPlayingTrace, traceIdx, traceResult]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = code.substring(0, start) + '    ' + code.substring(end);
      onChange(updated);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  const logMistakeIfError = (errorType?: string, errorMessage?: string) => {
    if (!errorType || !onRecordMistake) return;
    const guide = explainPythonError(errorType, errorMessage);
    const entry: MistakeEntry = {
      id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      sessionId,
      errorType: guide.errorType,
      rawMessage: errorMessage || '',
      friendlyTitle: guide.friendlyTitle,
      friendlyExplanation: guide.friendlyExplanation,
      howToFix: guide.howToFix,
      codeSnippet: code.slice(0, 600),
      practicePrompt: guide.practicePrompt,
      practiceStarterCode: guide.practiceStarterCode,
      practiceExpectedContains: guide.practiceExpectedContains,
      mastered: false,
      createdAt: new Date().toISOString(),
    };
    onRecordMistake(entry);
    setSavedMistakeToast(true);
    window.setTimeout(() => setSavedMistakeToast(false), 3500);
  };

  const handleRun = async () => {
    setRunning(true);
    setTraceMode(false);
    setIsPlayingTrace(false);
    const res = await pythonRunner.run(code, sampleInputs);
    setRunResult(res);
    setRunning(false);
    if (!res.ok) {
      logMistakeIfError(res.errorType, res.errorMessage);
    }
    onRunComplete?.(res);
  };

  const handleTrace = async () => {
    setRunning(true);
    setIsPlayingTrace(false);
    const res = await pythonRunner.trace(code, sampleInputs);
    setTraceResult(res);
    setTraceIdx(0);
    setTraceMode(true);
    setRunning(false);
    if (!res.ok) {
      logMistakeIfError(res.errorType, res.errorMessage);
    }
    onTraceComplete?.(res);
  };

  const lines = code.split('\n');
  const activeTraceStep =
    traceMode && traceResult?.steps && traceResult.steps.length > 0
      ? traceResult.steps[traceIdx]
      : null;

  const activeError =
    (!traceMode && runResult && !runResult.ok
      ? { type: runResult.errorType, msg: runResult.errorMessage, line: runResult.errorLine }
      : null) ||
    (traceMode && traceResult && !traceResult.ok
      ? { type: traceResult.errorType, msg: traceResult.errorMessage, line: traceResult.errorLine }
      : null);

  const friendlyError = activeError ? explainPythonError(activeError.type, activeError.msg) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="code-panel">
        {/* Apple / macOS Window Titlebar */}
        <div className="mac-titlebar">
          <div className="mac-dots">
            <span className="mac-dot red" />
            <span className="mac-dot yellow" />
            <span className="mac-dot green" />
          </div>
          <span className="mac-title-pill">{title.replace(/\s+/g, '_').toLowerCase()}.py</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#94a3b8' }}>
            <span style={{ color: '#ff79c6' }}>def</span>
            <span style={{ color: '#c084fc' }}>if</span>
            <span style={{ color: '#38bdf8' }}>print</span>
            <span style={{ color: '#7ee787' }}>"str"</span>
            <span style={{ color: '#fb923c' }}>123</span>
          </div>
        </div>

        <div className="code-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Terminal size={15} color="#38bdf8" />
            <span style={{ fontWeight: 700, fontSize: 13, color: '#f8fafc' }}>{title}</span>
            {traceMode && (
              <span className="pill pill-amber" style={{ fontSize: 11 }}>
                <Sparkles size={12} /> Code Tracing Mode
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn btn-success btn-sm" onClick={handleRun} disabled={running}>
              <Play size={14} /> {running ? 'Running...' : 'Run Python'}
            </button>
            <button
              className="btn btn-purple btn-sm"
              onClick={handleTrace}
              disabled={running}
              title="Step through your program line by line and watch variables change"
            >
              <StepForward size={14} /> Trace Code
            </button>
            {traceMode && (
              <button
                className="btn btn-outline btn-sm"
                style={{ background: '#334155', color: '#f8fafc', borderColor: '#475569' }}
                onClick={() => {
                  setTraceMode(false);
                  setIsPlayingTrace(false);
                }}
              >
                Edit Code
              </button>
            )}
            {starterCode !== undefined && !readOnly && (
              <button
                className="btn btn-outline btn-sm"
                style={{ background: '#1e293b', color: '#cbd5e1', borderColor: '#334155' }}
                onClick={() => {
                  onChange(starterCode);
                  setTraceMode(false);
                  setRunResult(null);
                }}
              >
                <RotateCcw size={13} /> Reset
              </button>
            )}
            {extraAction}
          </div>
        </div>

        {/* Colorful Syntax-Highlighted Editor or Traced Line Highlight View */}
        {!traceMode ? (
          <div className="code-editor-wrap">
            <div className="line-numbers">
              {lines.map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    color: activeError?.line === idx + 1 ? '#f87171' : undefined,
                    fontWeight: activeError?.line === idx + 1 ? 800 : undefined,
                  }}
                >
                  {idx + 1}
                </div>
              ))}
            </div>
            <div className="code-overlay-container">
              <pre className="code-highlight-layer" aria-hidden="true">
                {lines.map((lineText, idx) => (
                  <div key={idx}>{renderHighlightedPythonLine(lineText)}</div>
                ))}
                {/* Extra trailing newline space for smooth editing */}
                <div> </div>
              </pre>
              <textarea
                className="code-textarea"
                value={code}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                readOnly={readOnly}
              />
            </div>
          </div>
        ) : (
          <div className="trace-code-view">
            {lines.map((lineText, idx) => {
              const isCurrent = activeTraceStep?.line === idx + 1;
              return (
                <div key={idx} className={`trace-line ${isCurrent ? 'active-line' : ''}`}>
                  <span className="trace-lineno">{idx + 1}</span>
                  <span style={{ whiteSpace: 'pre' }}>
                    {renderHighlightedPythonLine(lineText)}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Code Tracing Controls & Live Variable Inspector */}
        {traceMode && traceResult && traceResult.steps.length > 0 && activeTraceStep && (
          <div className="trace-inspector">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 10,
                marginBottom: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button
                  className="btn btn-sm btn-outline"
                  style={{ background: '#1e293b', color: '#f8fafc', borderColor: '#475569' }}
                  onClick={() => {
                    setIsPlayingTrace(false);
                    setTraceIdx(0);
                  }}
                  disabled={traceIdx === 0}
                >
                  <RotateCcw size={13} />
                </button>
                <button
                  className="btn btn-sm btn-outline"
                  style={{ background: '#1e293b', color: '#f8fafc', borderColor: '#475569' }}
                  onClick={() => {
                    setIsPlayingTrace(false);
                    setTraceIdx((i) => Math.max(0, i - 1));
                  }}
                  disabled={traceIdx === 0}
                >
                  <StepBack size={14} /> Prev
                </button>
                <button
                  className="btn btn-sm btn-warning"
                  onClick={() => setIsPlayingTrace((p) => !p)}
                  disabled={traceIdx >= traceResult.steps.length - 1}
                >
                  {isPlayingTrace ? <Pause size={14} /> : <FastForward size={14} />}
                  {isPlayingTrace ? 'Pause' : 'Auto-Step'}
                </button>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => {
                    setIsPlayingTrace(false);
                    setTraceIdx((i) => Math.min(traceResult.steps.length - 1, i + 1));
                  }}
                  disabled={traceIdx >= traceResult.steps.length - 1}
                >
                  Next <StepForward size={14} />
                </button>
              </div>
              <div style={{ fontSize: 12.5, color: '#cbd5e1', fontWeight: 600 }}>
                Step <span style={{ color: '#fbbf24' }}>{traceIdx + 1}</span> of {traceResult.steps.length}
                {activeTraceStep.funcName !== '<module>' && (
                  <span style={{ marginLeft: 10, color: '#a78bfa' }}>
                    Inside: {activeTraceStep.funcName}()
                  </span>
                )}
              </div>
            </div>

            <div
              style={{
                background: '#1e293b',
                borderRadius: 8,
                padding: '8px 12px',
                fontSize: 13,
                color: '#fef08a',
                marginBottom: 10,
              }}
            >
              <strong>Line {activeTraceStep.line}:</strong> {activeTraceStep.note}
            </div>

            <div className="grid-2">
              <div>
                <div style={{ fontSize: 11.5, textTransform: 'uppercase', color: '#94a3b8', fontWeight: 700 }}>
                  Variables at Step {traceIdx + 1}
                </div>
                {Object.keys(activeTraceStep.locals).length === 0 ? (
                  <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 6 }}>
                    No variables created yet.
                  </div>
                ) : (
                  <table className="var-table">
                    <thead>
                      <tr>
                        <th>Variable</th>
                        <th>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(activeTraceStep.locals).map(([k, v]) => {
                        const changed = activeTraceStep.changedVars.includes(k);
                        return (
                          <tr key={k} className={changed ? 'var-changed' : ''}>
                            <td>{k}</td>
                            <td>
                              {v} {changed && <span style={{ fontSize: 10, marginLeft: 4 }}>● updated</span>}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
              <div>
                <div style={{ fontSize: 11.5, textTransform: 'uppercase', color: '#94a3b8', fontWeight: 700 }}>
                  Console Output So Far
                </div>
                <div
                  style={{
                    marginTop: 6,
                    background: '#020617',
                    borderRadius: 8,
                    padding: '8px 10px',
                    minHeight: 68,
                    fontFamily: 'Cascadia Code, Consolas, monospace',
                    fontSize: 12.5,
                    color: '#a7f3d0',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {activeTraceStep.stdout || '(nothing printed yet)'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Standard Console Output */}
        {!traceMode && (
          <div className="console-box">
            <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4, textTransform: 'uppercase' }}>
              Console Output {runResult ? `(${runResult.durationMs}ms)` : ''}
            </div>
            {runResult ? (
              runResult.stdout ? (
                <span>{runResult.stdout}</span>
              ) : runResult.ok ? (
                <span style={{ color: '#94a3b8' }}>(Program ran cleanly with no printed output.)</span>
              ) : (
                <span style={{ color: '#fca5a5' }}>
                  {runResult.errorType}: {runResult.errorMessage}
                  {runResult.errorLine ? ` (line ${runResult.errorLine})` : ''}
                </span>
              )
            ) : (
              <span style={{ color: '#64748b' }}>Click "Run Python" to see output, or "Trace Code" to step line by line.</span>
            )}
          </div>
        )}
      </div>

      {/* Friendly Student Error Helper Card */}
      {friendlyError && activeError && (
        <div
          className="card"
          style={{
            background: '#fef2f2',
            borderColor: '#fecaca',
            padding: '14px 16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#b91c1c', fontWeight: 700 }}>
              <Bug size={18} />
              <span>{friendlyError.friendlyTitle}</span>
              {activeError.line && <span className="pill pill-red">Line {activeError.line}</span>}
            </div>
            {savedMistakeToast && (
              <span className="pill pill-amber">
                <BookMarked size={12} /> Saved to Mistake Notebook
              </span>
            )}
          </div>
          <p style={{ margin: '8px 0 6px', fontSize: 13.5, color: '#7f1d1d' }}>
            <strong>What happened:</strong> {friendlyError.friendlyExplanation}
          </p>
          <p style={{ margin: '0 0 6px', fontSize: 13.5, color: '#065f46' }}>
            <strong>How to fix it:</strong> {friendlyError.howToFix}
          </p>
          {activeError.msg && (
            <div style={{ fontSize: 12, color: '#991b1b', fontFamily: 'monospace', marginTop: 4 }}>
              Python clue: {activeError.msg}
            </div>
          )}
        </div>
      )}

      {!traceMode && runResult?.ok && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: '#059669', fontWeight: 600 }}>
          <CheckCircle2 size={15} /> Code executed cleanly!
        </div>
      )}
    </div>
  );
};
