/**
 * Logika halaman soal: editor, tombol Jalankan, render hasil test, hint bertahap, progress.
 * Semua output dari kode user dimasukkan pakai textContent (bukan innerHTML) supaya aman.
 */
import { createEditor } from './editor';
import { clearDraft, getDraft, isSolved, markSolved, saveDraft } from './progress';
import { PythonRunner, type PyError, type RunResult, type RunSpec, type RunnerStatus, type TestResult } from './runner';

interface ProblemData {
  key: string;
  starter: string;
  spec: RunSpec;
}

const $ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: { class?: string; text?: string } = {},
  children: (Node | null | false)[] = [],
) {
  const node = document.createElement(tag);
  if (props.class) node.className = props.class;
  if (props.text !== undefined) node.textContent = props.text;
  for (const child of children) if (child) node.append(child);
  return node;
}

function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number) {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: A) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const data: ProblemData = JSON.parse($('#problem-data')!.textContent!);
const runButton = $<HTMLButtonElement>('[data-run]')!;
const statusEl = $('[data-runner-status]')!;
const resultsEl = $('[data-results]')!;
const solvedBadge = $('[data-solved-badge]');
let running = false;

const STATUS_TEXT: Record<RunnerStatus, string> = {
  idle: 'Python belum dimuat',
  loading: 'Menyiapkan Python…',
  ready: 'Python siap',
  running: 'Sedang berjalan…',
  failed: 'Python gagal dimuat',
};

const runner = new PythonRunner((status) => {
  statusEl.textContent = STATUS_TEXT[status];
  statusEl.dataset.status = status;
  // Kalau user klik Jalankan sebelum Python siap, kasih tahu lagi nunggu apa.
  if (running && status === 'loading') setPending('Menyiapkan Python… Proses pertama kali bisa memakan waktu beberapa detik.');
  if (running && status === 'running') setPending('Menjalankan kodemu…');
});

function setPending(text: string) {
  resultsEl.replaceChildren(el('p', { class: 'summary muted', text }));
}

const saveDraftSoon = debounce((code: string) => saveDraft(data.key, code), 400);
const editor = createEditor($('#editor')!, getDraft(data.key) ?? data.starter, {
  onChange: saveDraftSoon,
  onRun: () => void run(),
});

// --- Render hasil ----------------------------------------------------------

function renderError(error: PyError, title: string) {
  const box = el('div', { class: 'error-box' }, [
    el('p', { class: 'error-title', text: title }),
    el('p', { class: 'error-message' }, [
      el('strong', { text: error.type }),
      document.createTextNode(error.message ? `: ${error.message}` : ''),
    ]),
    error.friendly ? el('p', { class: 'error-friendly', text: `💡 ${error.friendly}` }) : null,
    error.trace.length ? el('pre', { class: 'error-trace', text: error.trace.join('\n') }) : null,
  ]);
  if (error.line) {
    const jump = el('button', { class: 'btn btn-ghost btn-sm', text: `Lompat ke baris ${error.line}` });
    jump.type = 'button';
    jump.addEventListener('click', () => editor.goToLine(error.line!));
    box.append(jump);
  }
  return box;
}

function renderOutput(stdout: string, title = 'Output') {
  if (!stdout) return null;
  return el('div', { class: 'output' }, [el('p', { class: 'output-title', text: title }), el('pre', { text: stdout })]);
}

function renderTest(test: TestResult, index: number) {
  const details = el('details', { class: `test ${test.passed ? 'pass' : 'fail'}` });
  details.open = !test.passed;
  const summary = el('summary', {}, [
    el('span', { class: 'test-icon', text: test.passed ? '✓' : '✗' }),
    el('span', { class: 'test-name', text: `Test ${index + 1}` }),
    test.label ? el('span', { class: 'test-label', text: test.label }) : null,
  ]);
  const rows: [string, string | null][] = [
    ['Dipanggil', test.call],
    ['Seharusnya', test.expected],
    ['Hasilmu', test.error ? null : test.got],
  ];
  const dl = el('dl');
  for (const [term, value] of rows) {
    if (value === null) continue;
    dl.append(el('dt', { text: term }), el('dd', {}, [el('code', { text: value })]));
  }
  details.append(summary, dl);
  if (test.note) details.append(el('p', { class: 'test-note', text: `💡 ${test.note}` }));
  if (test.error) details.append(renderError(test.error, 'Terjadi error saat test ini dijalankan'));
  const out = renderOutput(test.stdout, 'Output selama test ini');
  if (out) details.append(out);
  return details;
}

function renderResult(result: RunResult) {
  resultsEl.replaceChildren();

  if (result.phase !== 'tests' && result.error) {
    const titles = {
      syntax: 'Kodemu belum bisa dibaca oleh Python',
      runtime: 'Terjadi error saat kodemu dijalankan',
      missing: 'Fungsi tidak ditemukan',
    } as const;
    resultsEl.append(
      el('p', { class: 'summary fail', text: '✗ Test belum bisa dijalankan. Perbaiki error di bawah ini terlebih dahulu.' }),
      renderError(result.error, titles[result.phase]),
    );
    const out = renderOutput(result.stdout);
    if (out) resultsEl.append(out);
    return;
  }

  const passed = result.tests.filter((t) => t.passed).length;
  const total = result.tests.length;
  if (result.tampered) {
    resultsEl.append(
      el('p', { class: 'summary fail', text: '⚠ Kodemu mengubah bagian internal Python (builtins atau sistem test).' }),
      el('p', {
        class: 'error-friendly',
        text: '💡 Hasil test tidak bisa dihitung. Python sudah dimuat ulang secara otomatis. Jalankan lagi tanpa mengubah builtins, json, atau modul sistem.',
      }),
    );
    return;
  }
  const summary = result.ok
    ? el('p', { class: 'summary ok', text: `🎉 ${passed}/${total} test lulus. Selamat, soal ini selesai!` })
    : el('p', {
        class: 'summary fail',
        text: `✗ ${passed}/${total} test lulus. ${passed > 0 ? 'Sedikit lagi!' : 'Tidak apa-apa, periksa test yang gagal di bawah.'}`,
      });
  resultsEl.append(summary);
  if (result.ok) {
    const next = $<HTMLAnchorElement>('[data-next-link]');
    if (next) {
      const cta = el('a', { class: 'btn btn-primary btn-sm', text: 'Lanjut soal berikutnya →' }) as HTMLAnchorElement;
      cta.href = next.href;
      resultsEl.append(cta);
    }
  }
  const out = renderOutput(result.stdout);
  if (out) resultsEl.append(out);
  const list = el('div', { class: 'tests' });
  result.tests.forEach((t, i) => list.append(renderTest(t, i)));
  resultsEl.append(list);
}

// --- Aksi ------------------------------------------------------------------

async function run() {
  if (running) return;
  running = true;
  runButton.disabled = true;
  runButton.setAttribute('aria-busy', 'true');
  setPending(runner.status === 'ready' ? 'Menjalankan kodemu…' : 'Menyiapkan Python… Proses pertama kali bisa memakan waktu beberapa detik.');

  const outcome = await runner.run(editor.getCode(), data.spec);
  if (outcome.kind === 'result') {
    renderResult(outcome.result);
    if (outcome.result.ok) {
      markSolved(data.key);
      solvedBadge?.removeAttribute('hidden');
    }
  } else if (outcome.kind === 'timeout') {
    resultsEl.replaceChildren(
      el('p', { class: 'summary fail', text: '⏱ Kodemu berjalan terlalu lama (lebih dari 5 detik).' }),
      el('p', {
        class: 'error-friendly',
        text: '💡 Kemungkinan ada perulangan yang tidak pernah berhenti. Periksa kondisi while kamu: apakah variabelnya berubah di setiap putaran?',
      }),
    );
  } else if (outcome.kind === 'load-failed') {
    resultsEl.replaceChildren(
      el('p', { class: 'summary fail', text: 'Python gagal dimuat.' }),
      el('p', { class: 'error-friendly', text: '💡 Periksa koneksi internetmu, lalu klik Jalankan lagi. Kodemu aman dan sudah tersimpan.' }),
    );
  } else {
    resultsEl.replaceChildren(
      el('p', { class: 'summary fail', text: 'Terjadi error pada Python di luar kodemu, sehingga Python dimuat ulang secara otomatis.' }),
      el('p', { class: 'error-friendly', text: '💡 Silakan klik Jalankan sekali lagi.' }),
    );
    console.warn('[zeetcode] worker fatal:', outcome.message);
  }

  running = false;
  runButton.disabled = false;
  runButton.removeAttribute('aria-busy');
  resultsEl.focus({ preventScroll: true });
  if (window.matchMedia('(max-width: 960px)').matches) resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

runButton.addEventListener('click', () => void run());

$('[data-reset-code]')?.addEventListener('click', () => {
  if (!confirm('Kembalikan kode ke kondisi awal? Kode yang kamu tulis saat ini akan hilang.')) return;
  editor.setCode(data.starter);
  clearDraft(data.key);
});

// Hint bertahap: tombol berikutnya baru muncul setelah yang sebelumnya dibuka.
document.querySelectorAll<HTMLButtonElement>('[data-reveal]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.reveal!);
    if (!target) return;
    target.hidden = false;
    button.hidden = true;
    const next = button.dataset.nextButton ? document.getElementById(button.dataset.nextButton) : null;
    if (next) next.hidden = false;
    target.focus({ preventScroll: false });
  });
});

if (isSolved(data.key)) solvedBadge?.removeAttribute('hidden');

// Preload Python di desktop (koneksi biasanya lebih lega). Di HP baru dimuat saat editor disentuh / Run.
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const shouldPreload = window.matchMedia('(min-width: 961px)').matches && !connection?.saveData;
if (shouldPreload) {
  const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500));
  idle(() => runner.init().catch(() => {}));
}
editor.view.contentDOM.addEventListener('focus', () => runner.init().catch(() => {}), { once: true });
