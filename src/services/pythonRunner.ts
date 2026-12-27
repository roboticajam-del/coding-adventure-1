import { PythonRunResult, PythonTraceResult } from '../types';

type StatusListener = (status: 'idle' | 'loading' | 'ready' | 'error', message: string) => void;

class PythonRunnerService {
  private worker: Worker | null = null;
  private reqId = 0;
  private pending = new Map<
    number,
    { resolve: (val: any) => void; reject: (err: Error) => void; timer: number }
  >();
  private listeners = new Set<StatusListener>();
  private currentStatus: 'idle' | 'loading' | 'ready' | 'error' = 'idle';
  private currentMessage = 'Python engine standing by';

  onStatus(listener: StatusListener): () => void {
    this.listeners.add(listener);
    listener(this.currentStatus, this.currentMessage);
    return () => this.listeners.delete(listener);
  }

  private emitStatus(status: 'idle' | 'loading' | 'ready' | 'error', message: string) {
    this.currentStatus = status;
    this.currentMessage = message;
    this.listeners.forEach((fn) => fn(status, message));
  }

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;
    const workerUrl = new URL('./python-worker.js', window.location.href);
    const worker = new Worker(workerUrl);
    worker.onmessage = (event) => {
      const data = event.data;
      if (data.type === 'status') {
        this.emitStatus(data.status, data.message);
        return;
      }
      const entry = this.pending.get(data.id);
      if (!entry) return;
      window.clearTimeout(entry.timer);
      this.pending.delete(data.id);
      if (data.ok) {
        entry.resolve(data.result);
      } else {
        entry.reject(new Error(data.error || 'Python worker error'));
      }
    };
    worker.onerror = (err) => {
      this.emitStatus('error', 'Python engine encountered an error. Restarting...');
      this.resetWorker();
      console.error('Python worker error:', err);
    };
    this.worker = worker;
    return worker;
  }

  resetWorker() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.pending.forEach((entry) => {
      window.clearTimeout(entry.timer);
      entry.reject(new Error('Execution stopped (timeout or reset). Check for infinite loops!'));
    });
    this.pending.clear();
  }

  private callWorker<T>(action: 'init' | 'run' | 'trace', code = '', inputs: string[] = [], timeoutMs = 15000): Promise<T> {
    const worker = this.ensureWorker();
    const id = ++this.reqId;
    return new Promise<T>((resolve, reject) => {
      const timer = window.setTimeout(() => {
        this.pending.delete(id);
        this.resetWorker();
        reject(
          new Error(
            'Your program took too long to finish (over 15 seconds). Check if a while loop is running forever!'
          )
        );
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      worker.postMessage({ id, action, code, inputs });
    });
  }

  async warmup(): Promise<void> {
    try {
      await this.callWorker('init', '', [], 45000);
    } catch (err) {
      this.emitStatus('error', 'Could not load Python engine (check internet connection on first launch).');
    }
  }

  async run(code: string, inputs: string[] = []): Promise<PythonRunResult> {
    try {
      return await this.callWorker<PythonRunResult>('run', code, inputs, 30000);
    } catch (err) {
      return {
        ok: false,
        stdout: '',
        stderr: '',
        errorType: 'TimeoutError',
        errorMessage: err instanceof Error ? err.message : String(err),
        durationMs: 0,
      };
    }
  }

  async trace(code: string, inputs: string[] = []): Promise<PythonTraceResult> {
    try {
      return await this.callWorker<PythonTraceResult>('trace', code, inputs, 30000);
    } catch (err) {
      return {
        ok: false,
        steps: [],
        truncated: false,
        stdout: '',
        errorType: 'TimeoutError',
        errorMessage: err instanceof Error ? err.message : String(err),
      };
    }
  }
}

export const pythonRunner = new PythonRunnerService();
