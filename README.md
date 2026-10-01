# ZeetCode

Latihan ngoding Python dari nol dalam Bahasa Indonesia. Situs statis (Astro), Python jalan di browser user via Pyodide, jadi nggak butuh server eksekusi kode.

## Jalanin lokal

Butuh Node >= 22.12.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # validasi konten + build ke dist/
npm run check      # type-check
```

## Deploy

Hasil build (`dist/`) murni file statis, jadi bisa di mana aja:

- **Vercel**: import repo, framework auto-detect "Astro". Build command `npm run build`, output `dist`. Nggak perlu adapter.
- Netlify / Cloudflare Pages / GitHub Pages: setting sama.

Python **nggak** jalan di server Vercel; Pyodide (CPython versi WebAssembly, ~10 MB, dari CDN jsDelivr) di-download dan dijalankan di browser user, lalu di-cache browser. Hosting tetap gratis dan nggak ada risiko kode user ngerusak server.

## Struktur

```
public/py/
  harness.py          # runner test Python (dipakai browser DAN validator)
  worker.js           # Web Worker yang memuat Pyodide + harness
scripts/
  validate-content.mjs  # cek: solusi lulus semua test, starter belum lulus, struktur folder benar
src/
  content.config.ts   # skema konten (zod)
  content/
    levels.json       # outline kurikulum: level -> daftar topik (urutan)
    topics/<level>/<topik>.md                 # materi
    problems/<level>/<topik>/<NN-slug>.md     # soal (NN = urutan)
  lib/content.ts      # gabungin level/topik/soal jadi satu kurikulum
  scripts/
    editor.ts         # CodeMirror 6
    runner.ts         # klien worker: timeout 5 detik, restart worker kalau infinite loop
    progress.ts       # progress & draft kode di localStorage
    problem-page.ts   # UI halaman soal
  pages/              # / , /belajar/<level>/<topik>/ , /belajar/<level>/<topik>/<soal>/
```

## Nambah konten

1. **Topik baru**: pastikan slug-nya ada di `levels.json`, lalu bikin `src/content/topics/<level>/<slug>.md`:

   ```md
   ---
   title: Stack
   summary: Satu kalimat ringkasan.
   analogy: Tumpukan piring
   ---
   Isi materi (Markdown)...
   ```

   Topik yang ada di `levels.json` tapi belum ada file materinya tampil sebagai "Segera hadir".

2. **Soal baru**: `src/content/problems/<level>/<topik>/NN-slug.md`. Prefix `NN-` cuma buat urutan; URL & progress pakai `slug`, jadi urutan aman diubah. Contoh lengkap ada di `src/content/problems/level-1/dict/`.

   ```yaml
   ---
   title: Judul Soal
   difficulty: gampang        # gampang | sedang | menantang
   patterns: [Hitung frekuensi]
   function: nama_fungsi      # fungsi yang dites
   compare: exact             # opsional; "unordered" = urutan list diabaikan
   starter: |
     def nama_fungsi(x):
         pass
   tests:
     - call: "nama_fungsi([1, 2])"   # ekspresi Python
       expected: "{'a': 1}"          # literal Python dalam string, atau angka/bool langsung
       label: kasus kosong           # opsional
   hints:                     # 1-4 hint, dibuka bertahap
     - "Hint 1 (Markdown)"
   solution: |
     def nama_fungsi(x):
         ...
   explanation: |
     Penjelasan solusi (Markdown).
   ---
   Deskripsi soal (Markdown).
   ```

3. Jalankan `npm run validate`. Build gagal kalau ada solusi yang nggak lulus test-nya sendiri.

Aturan konten: semua soal dan penjelasan harus original (boleh terinspirasi pola umum, jangan salin soal/deskripsi platform lain), dan pakai konteks lokal.

## Catatan teknis

- Perbandingan hasil ketat soal tipe: `True` ≠ `1`, `None` ≠ `-1`. Float dibandingkan dengan toleransi kecil, `10 == 10.0` dianggap sama.
- `input()` dimatikan di editor; data masuk lewat parameter fungsi.
- Versi Pyodide di `public/py/worker.js` harus sama dengan devDependency `pyodide` di `package.json`.
- Test case kelihatan di browser (situs statis), jadi user yang niat bisa "nyontek". Untuk platform belajar tanpa nilai/ranking ini bukan masalah; kalau nanti ada leaderboard, verifikasi harus dipindah ke server.
