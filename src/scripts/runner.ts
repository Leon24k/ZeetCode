/**
 * Klien buat Python worker (Pyodide). Jalanin kode di thread terpisah supaya UI nggak nge-freeze.
 * Worker dibuang & dibikin ulang kalau: kode user infinite loop (timeout), interpreter "kotor"
 * (kode user ngubah internal Python / MemoryError), atau worker error fatal.
 */
export interface PyError {
  type: string;
  message: string;
  line: number | null;
  friendly: string | null;
  trace: string[];
}

export interface TestResult {
  call: string;
  label: string | null;
  expected: string | null;
  got: string | null;
  passed: boolean;
  stdout: string;
  error: PyError | null;
  /** Penjelasan tambahan kalau gagal tanpa error (misal tipe beda, lupa return) */
  note: string | null;
}

export interface RunResult {
  ok: boolean;
  phase: 'syntax' | 'runtime' | 'missing' | 'tests';
  stdout: string;
  error: PyError | null;
  tests: TestResult[];
  /** Interpreter perlu diganti sebelum run berikutnya */
  dirty: boolean;
  /** Kode user ngubah internal Python (builtins, modul harness, dll) */
  tampered?: boolean;
}

export interface RunSpec {
  function: string;
  compare: 'exact' | 'unordered';
  tests: { call: string; expected: string | number | boolean | null; label?: string }[];
}

export type RunnerStatus = 'idle' | 'loading' | 'ready' | 'running' | 'failed';

export type Outcome =
  | { kind: 'result'; result: RunResult }
  | { kind: 'timeout' }
  | { kind: 'load-failed' }
  | { kind: 'fatal'; message: string };

const WORKER_URL = '/py/worker.js';
const LOAD_TIMEOUT_MS = 90_000;

export class PythonRunner {
  private worker: Worker | null = null;
  private ready: Promise<void> | null = null;
  private nextId = 1;
  private pending = new Map<number, (msg: any) => void>();
  status: RunnerStatus = 'idle';

  constructor(private onStatus: (status: RunnerStatus) => void = () => {}) {}

  private setStatus(status: RunnerStatus) {
    this.status = status;
    this.onStatus(status);
  }

  private request(type: string, payload: object = {}): Promise<any> {
    const id = this.nextId++;
    return new Promise((resolve) => {
      this.pending.set(id, resolve);
      this.worker!.postMessage({ id, type, ...payload });
    });
  }

  /** Mulai download & inisialisasi Pyodide. Aman dipanggil berkali-kali. */
  init(): Promise<void> {
    if (this.ready) return this.ready;
    this.setStatus('loading');
    const worker = new Worker(WORKER_URL, { type: 'module' });
    this.worker = worker;
    worker.onmessage = (event) => {
      const resolve = this.pending.get(event.data?.id);
      if (resolve) {
        this.pending.delete(event.data.id);
        resolve(event.data);
      }
    };
    worker.onerror = (event) => {
      event.preventDefault();
      // Selesaikan semua request yang lagi nunggu supaya pemanggil nggak ngegantung.
      for (const resolve of this.pending.values()) resolve({ type: 'fatal', message: event.message });
      this.pending.clear();
    };

    const ready = new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('timeout')), LOAD_TIMEOUT_MS);
      this.request('init').then((msg) => {
        clearTimeout(timer);
        msg.type === 'ready' ? resolve() : reject(new Error(msg.message));
      });
    }).then(
      () => {
        if (this.worker === worker) this.setStatus('ready');
      },
      (err) => {
        if (this.worker === worker) {
          this.reset();
          this.setStatus('failed');
        }
        throw err;
      },
    );
    this.ready = ready;
    return ready;
  }

  private reset() {
    this.worker?.terminate();
    this.worker = null;
    this.ready = null;
    this.pending.clear();
  }

  /** Buang interpreter sekarang dan siapin yang baru di background. */
  private recycle() {
    this.reset();
    this.init().catch(() => {});
  }

  async run(code: string, spec: RunSpec, timeoutMs = 5000): Promise<Outcome> {
    try {
      await this.init();
    } catch {
      return { kind: 'load-failed' };
    }
    this.setStatus('running');
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<Outcome>((resolve) => {
      timer = setTimeout(() => resolve({ kind: 'timeout' }), timeoutMs);
    });
    const work = this.request('run', { code, spec }).then<Outcome>((msg) =>
      msg.type === 'result' ? { kind: 'result', result: msg.result } : { kind: 'fatal', message: msg.message },
    );
    const outcome = await Promise.race([work, timeout]);
    clearTimeout(timer);

    if (outcome.kind === 'result') {
      const r = outcome.result;
      // Jangan percaya flag ok mentah-mentah: lulus = ada test, semua passed, dan interpreter nggak diutak-atik.
      r.ok = r.phase === 'tests' && r.tests.length > 0 && r.tests.every((t) => t.passed === true) && !r.tampered;
      if (r.dirty || r.tampered) this.recycle();
      else this.setStatus('ready');
    } else {
      // timeout (kemungkinan infinite loop) atau worker rusak: ganti interpreternya.
      this.recycle();
    }
    return outcome;
  }
}
