// Ambil screenshot asli app (di-clip per elemen) buat landing page.
// Usage (butuh ego-browser + npm run dev):
//   for t in light dark; do sed "s/__THEME__/$t/" scripts/capture-screenshots.mjs | ego-browser nodejs; done
const { writeFile, mkdir } = await import('node:fs/promises');
const THEME = '__THEME__';
const OUT = '/Users/rivorumadi/Developer/Learning/ZeetCode/public/screenshots';
const BASE = 'http://localhost:4321';
await mkdir(OUT, { recursive: true });
const task = await taskSpace('ZeetCode screenshots');
const page = task.page('p1');
await page.cdp('Emulation.setDeviceMetricsOverride', { width: 1180, height: 1700, deviceScaleFactor: 1, mobile: false });

const setCode = (code) =>
  page.evaluate((c) => {
    const view = document.querySelector('.cm-content').cmTile.root.view;
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: c } });
  }, code);
const runAndWait = async () => {
  await page.evaluate(() => document.querySelector('[data-run]').click());
  await page.waitForFunction(
    () => !document.querySelector('[data-run]').disabled && document.querySelector('[data-results] .summary:not(.muted)'),
    undefined,
    { timeout: 60000 },
  );
};
const ready = () =>
  page.waitForFunction(() => document.querySelector('[data-runner-status]')?.dataset.status === 'ready', undefined, {
    timeout: 90000,
  });
/** Tampilan "bersih" buat difoto: tanpa header sticky, editor pas seukuran kode, workspace nggak sticky. */
const tidy = (editorHeight = 0) =>
  page.evaluate((h) => {
    document.querySelector('.site-header').style.display = 'none';
    const ws = document.querySelector('.workspace');
    if (ws) ws.style.position = 'static';
    const ed = document.querySelector('#editor');
    if (ed && h) { ed.style.height = h + 'px'; ed.style.minHeight = h + 'px'; }
    document.querySelector('.run-hint')?.remove();
  }, editorHeight);

/** Foto area dari atas elemen `from` sampai bawah elemen `to` (default sama). */
async function shot(name, from, to = from, pad = 0, maxHeight = 1400, maxWidth = 2000) {
  await page.waitForTimeout(350);
  const rect = await page.evaluate(
    ({ from, to, pad, maxHeight, maxWidth }) => {
      const a = document.querySelector(from).getBoundingClientRect();
      const b = document.querySelector(to).getBoundingClientRect();
      const top = Math.min(a.top, b.top) + scrollY - pad;
      const left = Math.min(a.left, b.left) - pad;
      const right = Math.min(Math.max(a.right, b.right) + pad, left + maxWidth);
      const bottom = Math.min(Math.max(a.bottom, b.bottom) + scrollY + pad, top + maxHeight);
      return { x: left, y: top, width: right - left, height: bottom - top };
    },
    { from, to, pad, maxHeight, maxWidth },
  );
  const { data } = await page.cdp('Page.captureScreenshot', {
    format: 'jpeg',
    quality: 82,
    captureBeyondViewport: true,
    clip: { ...rect, scale: 2 },
  });
  const file = `${OUT}/${name}-${THEME}.jpg`;
  await writeFile(file, Buffer.from(data, 'base64'));
  console.log(file, Math.round(rect.width), 'x', Math.round(rect.height));
}

await page.goto(BASE + '/belajar/');
await page.evaluate((t) => {
  localStorage.clear();
  localStorage.setItem('zeetcode:theme', t);
}, THEME);

// 1. Materi: judul + permisalan warung (sampai tabel daftar harga)
await page.goto(BASE + '/belajar/level-1/dict/');
await tidy();
await shot('materi', '.breadcrumb', '.prose table', 24, 1400, 760);

// 2. Editor: test gagal + pesan error ramah
await page.goto(BASE + '/belajar/level-1/dict/harga-menu/');
await ready();
await setCode('def harga_menu(menu, nama):\n    # ambil harga dari daftar\n    return menu[nama]');
await runAndWait();
await page.evaluate(() => document.querySelectorAll('.test').forEach((t, i) => (t.open = i === 2)));
await tidy(96);
await shot('error', '.workspace', '.tests > .test:nth-child(3)', 0, 900);

// 3. Hint bertahap + tebak pola
await page.goto(BASE + '/belajar/level-1/dict/rekap-pesanan/');
await ready();
await page.evaluate(() => {
  document.querySelector('#hint-btn-0').click();
  document.querySelector('#hint-btn-1').click();
  document.querySelector('.pattern-reveal').open = true;
});
await tidy();
await shot('hint', '.helpers', '#hint-1', 16);

// 4. Lulus semua test
await setCode(
  'def rekap_pesanan(pesanan):\n    jumlah = {}\n    for item in pesanan:\n        # 0 kalau belum ada, lalu + 1\n        jumlah[item] = jumlah.get(item, 0) + 1\n    return jumlah',
);
await runAndWait();
await tidy(170);
await shot('lulus', '.workspace', '.tests', 0, 900);

// 5. Dashboard dengan progress
await page.goto(BASE + '/belajar/');
await tidy();
await shot('dashboard', '.dash-head', '.level', 24);

await page.cdp('Emulation.clearDeviceMetricsOverride', {});
await page.evaluate(() => localStorage.clear());
await task.finish({ keep: [] });
