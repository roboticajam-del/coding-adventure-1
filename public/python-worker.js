/* global importScripts, loadPyodide */

let pyodideInstance = null;
let pyodideLoadingPromise = null;
let sqliteLoaded = false;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (!pyodideLoadingPromise) {
    pyodideLoadingPromise = (async () => {
      self.postMessage({ type: 'status', status: 'loading', message: 'Loading Python 3 engine...' });
      importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
      const py = await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
      });
      pyodideInstance = py;
      self.postMessage({ type: 'status', status: 'ready', message: 'Python 3 ready' });
      return py;
    })();
  }
  return pyodideLoadingPromise;
}

async function ensureSqliteIfNeeded(py, code) {
  if (!sqliteLoaded && /\bsqlite3\b/.test(code)) {
    self.postMessage({ type: 'status', status: 'loading', message: 'Loading SQLite module...' });
    await py.loadPackage('sqlite3');
    sqliteLoaded = true;
    self.postMessage({ type: 'status', status: 'ready', message: 'Python 3 + SQLite ready' });
  }
}

const RUNNER_PY = `
import io
import sys
import traceback
import json

def _ca_run_code(user_code, inputs_json):
    inputs = json.loads(inputs_json)
    input_iter = iter(inputs)
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()

    def fake_input(prompt=""):
        if prompt:
            stdout_buf.write(str(prompt))
        try:
            val = next(input_iter)
            stdout_buf.write(str(val) + "\\n")
            return str(val)
        except StopIteration:
            stdout_buf.write("\\n")
            return ""

    ns = {"__name__": "__main__", "input": fake_input}
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout, sys.stderr = stdout_buf, stderr_buf
    error_type = None
    error_msg = None
    error_line = None
    ok = True
    try:
        compiled = compile(user_code, "<student_code>", "exec")
        exec(compiled, ns, ns)
    except SyntaxError as e:
        ok = False
        error_type = type(e).__name__
        error_msg = e.msg or str(e)
        error_line = e.lineno
    except Exception as e:
        ok = False
        error_type = type(e).__name__
        error_msg = str(e)
        tb = traceback.extract_tb(e.__traceback__)
        for frame in reversed(tb):
            if frame.filename == "<student_code>":
                error_line = frame.lineno
                break
    finally:
        sys.stdout, sys.stderr = old_out, old_err

    return json.dumps({
        "ok": ok,
        "stdout": stdout_buf.getvalue(),
        "stderr": stderr_buf.getvalue(),
        "errorType": error_type,
        "errorMessage": error_msg,
        "errorLine": error_line,
    })


def _ca_safe_repr(val):
    try:
        r = repr(val)
        if len(r) > 80:
            r = r[:77] + "..."
        return r
    except Exception:
        return "<object>"


def _ca_describe_line(line_text, event, func_name, changed):
    stripped = line_text.strip()
    if event == "call" and func_name != "<module>":
        return f"Entering function {func_name}()"
    if event == "return" and func_name != "<module>":
        return f"Finishing function {func_name}()"
    if stripped.startswith("if "):
        return f"Checking condition: {stripped}"
    if stripped.startswith("elif "):
        return f"Checking alternate condition: {stripped}"
    if stripped.startswith("else:"):
        return "Entering else branch"
    if stripped.startswith("for "):
        return f"Running for-loop step: {stripped}"
    if stripped.startswith("while "):
        return f"Checking while-loop condition: {stripped}"
    if stripped.startswith("def "):
        return f"Defining function: {stripped}"
    if stripped.startswith("class "):
        return f"Defining class: {stripped}"
    if stripped.startswith("return"):
        return f"Returning value: {stripped}"
    if stripped.startswith("print("):
        return "Printing output to console"
    if changed:
        return f"Updated: {', '.join(changed)}"
    return f"Executing: {stripped or 'line'}"


def _ca_trace_code(user_code, inputs_json, max_steps=220):
    inputs = json.loads(inputs_json)
    input_iter = iter(inputs)
    stdout_buf = io.StringIO()
    lines = user_code.splitlines()

    def fake_input(prompt=""):
        if prompt:
            stdout_buf.write(str(prompt))
        try:
            val = next(input_iter)
            stdout_buf.write(str(val) + "\\n")
            return str(val)
        except StopIteration:
            stdout_buf.write("\\n")
            return ""

    steps = []
    prev_locals = {}
    truncated = False

    def snapshot_locals(frame):
        out = {}
        for k, v in frame.f_locals.items():
            if k.startswith("_") or k == "input":
                continue
            if callable(v) and getattr(v, "__module__", None) != "__main__":
                continue
            if type(v).__name__ == "module":
                continue
            out[k] = _ca_safe_repr(v)
        return out

    def tracer(frame, event, arg):
        nonlocal prev_locals, truncated
        if frame.f_code.co_filename != "<student_code>":
            return None
        if event not in ("line", "call", "return"):
            return tracer
        if len(steps) >= max_steps:
            truncated = True
            return None
        lineno = frame.f_lineno
        code_line = lines[lineno - 1] if 1 <= lineno <= len(lines) else ""
        cur_locals = snapshot_locals(frame)
        changed = [k for k, v in cur_locals.items() if prev_locals.get(k) != v]
        func_name = frame.f_code.co_name
        note = _ca_describe_line(code_line, event, func_name, changed)
        if event == "return" and func_name != "<module>":
            note = f"Function {func_name}() returned {_ca_safe_repr(arg)}"
        steps.append({
            "step": len(steps) + 1,
            "line": lineno,
            "code": code_line,
            "event": event,
            "funcName": func_name,
            "locals": cur_locals,
            "changedVars": changed,
            "note": note,
            "stdout": stdout_buf.getvalue(),
        })
        prev_locals = cur_locals
        return tracer

    ns = {"__name__": "__main__", "input": fake_input}
    old_out = sys.stdout
    sys.stdout = stdout_buf
    ok = True
    error_type = None
    error_msg = None
    error_line = None
    try:
        compiled = compile(user_code, "<student_code>", "exec")
        sys.settrace(tracer)
        exec(compiled, ns, ns)
    except SyntaxError as e:
        ok = False
        error_type = type(e).__name__
        error_msg = e.msg or str(e)
        error_line = e.lineno
    except Exception as e:
        ok = False
        error_type = type(e).__name__
        error_msg = str(e)
        tb = traceback.extract_tb(e.__traceback__)
        for frame in reversed(tb):
            if frame.filename == "<student_code>":
                error_line = frame.lineno
                break
    finally:
        sys.settrace(None)
        sys.stdout = old_out

    # Capture final state after last line executes so variable changes from the final line are visible
    if ok and steps:
        final_locals = {}
        for k, v in ns.items():
            if k.startswith("_") or k == "input":
                continue
            if callable(v) and getattr(v, "__module__", None) != "__main__":
                continue
            if type(v).__name__ == "module":
                continue
            final_locals[k] = _ca_safe_repr(v)
        last = steps[-1]
        if final_locals != last["locals"] or stdout_buf.getvalue() != last["stdout"]:
            changed = [k for k, v in final_locals.items() if last["locals"].get(k) != v]
            steps.append({
                "step": len(steps) + 1,
                "line": last["line"],
                "code": last["code"],
                "event": "return",
                "funcName": "<module>",
                "locals": final_locals,
                "changedVars": changed,
                "note": "Program finished!" + (f" Final changes: {', '.join(changed)}" if changed else ""),
                "stdout": stdout_buf.getvalue(),
            })

    return json.dumps({
        "ok": ok,
        "steps": steps,
        "truncated": truncated,
        "stdout": stdout_buf.getvalue(),
        "errorType": error_type,
        "errorMessage": error_msg,
        "errorLine": error_line,
    })
`;

let helpersInstalled = false;

self.onmessage = async (event) => {
  const { id, action, code, inputs } = event.data;
  try {
    const py = await ensurePyodide();
    if (!helpersInstalled) {
      await py.runPythonAsync(RUNNER_PY);
      helpersInstalled = true;
    }
    if (action === 'init') {
      self.postMessage({ id, ok: true });
      return;
    }
    await ensureSqliteIfNeeded(py, code || '');
    const inputsJson = JSON.stringify(Array.isArray(inputs) ? inputs : []);
    py.globals.set('_ca_code_arg', code || '');
    py.globals.set('_ca_inputs_arg', inputsJson);

    if (action === 'run') {
      const t0 = performance.now();
      const raw = await py.runPythonAsync('_ca_run_code(_ca_code_arg, _ca_inputs_arg)');
      const parsed = JSON.parse(raw);
      parsed.durationMs = Math.round(performance.now() - t0);
      self.postMessage({ id, ok: true, result: parsed });
    } else if (action === 'trace') {
      const raw = await py.runPythonAsync('_ca_trace_code(_ca_code_arg, _ca_inputs_arg)');
      const parsed = JSON.parse(raw);
      self.postMessage({ id, ok: true, result: parsed });
    }
  } catch (err) {
    self.postMessage({
      id,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    });
  }
};
