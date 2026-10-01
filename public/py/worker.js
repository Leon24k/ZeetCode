/* ZeetCode Python worker (module worker).
 * Pyodide v314+ cuma jalan di module worker, jadi file ini di-load dengan new Worker(url, { type: 'module' }).
 * Versi Pyodide HARUS sama dengan devDependency "pyodide" di package.json (dipakai validator).
 *
 * Satu worker = satu interpreter. Kalau hasil run `dirty` (kode user ngubah internal Python
 * atau kena MemoryError), klien wajib buang worker ini dan bikin yang baru.
 */
const PYODIDE_VERSION = '314.0.7';
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

let pyReady = null;

/** Muat harness.py sebagai modul `zc_harness` (bukan di __main__). Dipakai juga oleh validator. */
async function loadHarness(pyodide, source) {
  pyodide.FS.mkdirTree('/zc');
  pyodide.FS.writeFile('/zc/zc_harness.py', source);
  pyodide.runPython("import sys\nif '/zc' not in sys.path: sys.path.insert(0, '/zc')");
  return pyodide.pyimport('zc_harness').run_tests;
}

function init() {
  if (!pyReady) {
    pyReady = (async () => {
      const { loadPyodide } = await import(`${PYODIDE_BASE}pyodide.mjs`);
      const pyodide = await loadPyodide({ indexURL: PYODIDE_BASE });
      const source = await (await fetch(new URL('./harness.py', import.meta.url))).text();
      const runTests = await loadHarness(pyodide, source);
      return { pyodide, runTests };
    })();
    // Kalau gagal (misal offline), izinkan coba lagi di request berikutnya.
    pyReady.catch(() => {
      pyReady = null;
    });
  }
  return pyReady;
}

function runOnce(pyodide, runTests, code, spec) {
  const pySpec = pyodide.toPy(spec);
  let pyResult;
  try {
    pyResult = runTests(code, pySpec);
    return pyResult.toJs({ dict_converter: Object.fromEntries, create_pyproxies: false });
  } finally {
    pySpec.destroy();
    pyResult?.destroy();
  }
}

self.onmessage = async (event) => {
  const { id, type, code, spec } = event.data || {};
  try {
    if (type === 'init') {
      await init();
      self.postMessage({ id, type: 'ready' });
      return;
    }
    if (type === 'run') {
      const { pyodide, runTests } = await init();
      const result = runOnce(pyodide, runTests, code, spec);
      self.postMessage({ id, type: 'result', result });
    }
  } catch (err) {
    // Error di luar harness (misal interpreter rusak total) -> worker ini nggak bisa dipercaya lagi.
    self.postMessage({ id, type: 'fatal', message: String((err && err.message) || err) });
  }
};
