/**
 * Progress & draft kode, disimpan di localStorage (MVP tanpa login).
 * Semua akses dibungkus try/catch: localStorage bisa diblok (mode privat, setting browser).
 * Kalau nanti ada login, cukup ganti implementasi modul ini (sync ke server).
 */
const PROGRESS_KEY = 'zeetcode:v1:progress';
const DRAFT_PREFIX = 'zeetcode:v1:draft:';

interface Progress {
  solved: Record<string, number>; // problemKey -> timestamp pertama kali lulus
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function read(): Progress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (isPlainObject(parsed) && isPlainObject(parsed.solved)) return parsed as unknown as Progress;
  } catch {
    /* abaikan data rusak */
  }
  return { solved: {} };
}

function write(progress: Progress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    /* storage penuh / diblok */
  }
}

export function isSolved(key: string): boolean {
  return Boolean(read().solved[key]);
}

export function markSolved(key: string) {
  const progress = read();
  if (!progress.solved[key]) {
    progress.solved[key] = Date.now();
    write(progress);
  }
}

export function resetProgress() {
  try {
    localStorage.removeItem(PROGRESS_KEY);
    Object.keys(localStorage)
      .filter((k) => k.startsWith(DRAFT_PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* noop */
  }
}

export function getDraft(key: string): string | null {
  try {
    return localStorage.getItem(DRAFT_PREFIX + key);
  } catch {
    return null;
  }
}

export function saveDraft(key: string, code: string) {
  try {
    localStorage.setItem(DRAFT_PREFIX + key, code);
  } catch {
    /* noop */
  }
}

export function clearDraft(key: string) {
  try {
    localStorage.removeItem(DRAFT_PREFIX + key);
  } catch {
    /* noop */
  }
}

/**
 * Update tampilan progress di halaman:
 *  - [data-problem-key="..."]  -> dapat atribut data-done kalau udah lulus
 *  - [data-progress-keys="a,b"] -> teks "x/y" di [data-progress-text], lebar bar di [data-progress-bar]
 */
export function applyProgressUI(root: ParentNode = document) {
  const { solved } = read();
  root.querySelectorAll<HTMLElement>('[data-problem-key]').forEach((el) => {
    el.toggleAttribute('data-done', Boolean(solved[el.dataset.problemKey!]));
  });
  root.querySelectorAll<HTMLElement>('[data-progress-keys]').forEach((el) => {
    const keys = (el.dataset.progressKeys || '').split(',').filter(Boolean);
    const done = keys.filter((k) => solved[k]).length;
    const text = el.querySelector<HTMLElement>('[data-progress-text]');
    const bar = el.querySelector<HTMLElement>('[data-progress-bar]');
    if (text) text.textContent = `${done}/${keys.length}`;
    if (bar) bar.style.width = keys.length ? `${(done / keys.length) * 100}%` : '0%';
    el.toggleAttribute('data-complete', keys.length > 0 && done === keys.length);
  });
}
