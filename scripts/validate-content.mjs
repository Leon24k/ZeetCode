#!/usr/bin/env node
/**
 * Validasi konten soal sebelum build.
 *
 * Untuk tiap file di src/content/problems/<level>/<topik>/*.md:
 *  - level & topik harus terdaftar di src/content/levels.json dan punya file materi
 *  - kode `solution` harus LULUS semua test (pakai harness yang sama dengan browser)
 *  - kode `starter` harus bisa di-compile, punya fungsinya, dan BELUM lulus semua test
 *
 * Jalankan: npm run validate
 */
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPyodide } from 'pyodide';
import YAML from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problemsDir = path.join(root, 'src/content/problems');
const topicsDir = path.join(root, 'src/content/topics');

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function frontmatter(source, file) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error(`${file}: frontmatter nggak ketemu`);
  return YAML.parse(match[1]);
}

const errors = [];
const warnings = [];
const rel = (file) => path.relative(root, file);

const levels = JSON.parse(await readFile(path.join(root, 'src/content/levels.json'), 'utf8'));
const topicFiles = new Set((await walk(topicsDir)).map((f) => path.relative(topicsDir, f).replace(/\.md$/, '')));

// Semua file materi harus terdaftar di levels.json dan frontmatter-nya valid
for (const topicId of topicFiles) {
  const file = path.join(topicsDir, `${topicId}.md`);
  try {
    const data = frontmatter(await readFile(file, 'utf8'), rel(file));
    for (const key of ['title', 'summary', 'analogy']) {
      if (!data?.[key]) errors.push(`${rel(file)}: field "${key}" wajib diisi`);
    }
  } catch (err) {
    errors.push(`${rel(file)}: YAML error: ${err.message.split('\n')[0]}`);
  }
  const [levelId, slug] = topicId.split('/');
  const level = levels.find((l) => l.id === levelId);
  if (!level || !level.topics.some((t) => t.slug === slug)) {
    errors.push(`src/content/topics/${topicId}.md: belum terdaftar di levels.json`);
  }
}

// Muat harness persis seperti di worker: sebagai modul zc_harness, input/output lewat toPy/toJs.
const pyodide = await loadPyodide();
pyodide.FS.mkdirTree('/zc');
pyodide.FS.writeFile('/zc/zc_harness.py', await readFile(path.join(root, 'public/py/harness.py'), 'utf8'));
pyodide.runPython("import sys\nsys.path.insert(0, '/zc')");
const runTests = pyodide.pyimport('zc_harness').run_tests;

// Tiap soal dijalankan di interpreter yang sama; kalau harness bilang dirty, validasi berhenti (solusi resmi nggak boleh begitu).
const run = (code, data) => {
  const spec = pyodide.toPy({ function: data.function, compare: data.compare ?? 'exact', tests: data.tests });
  const res = runTests(code, spec);
  try {
    return res.toJs({ dict_converter: Object.fromEntries, create_pyproxies: false });
  } finally {
    spec.destroy();
    res.destroy();
  }
};

function describeFailure(result) {
  if (result.error) return `${result.error.type}: ${result.error.message}`;
  return result.tests
    .filter((t) => !t.passed)
    .map((t) => `\n      ${t.call} -> dapat ${t.got ?? t.error?.type + ': ' + t.error?.message}, harusnya ${t.expected}`)
    .join('');
}

const files = (await walk(problemsDir)).sort();
for (const file of files) {
  const parts = path.relative(problemsDir, file).split(path.sep);
  if (parts.length !== 3) {
    errors.push(`${rel(file)}: path harus problems/<level>/<topik>/<NN-slug>.md`);
    continue;
  }
  const [levelId, topicSlug] = parts;
  if (!topicFiles.has(`${levelId}/${topicSlug}`)) {
    errors.push(`${rel(file)}: materi src/content/topics/${levelId}/${topicSlug}.md belum ada`);
  }

  let data;
  try {
    data = frontmatter(await readFile(file, 'utf8'), rel(file));
  } catch (err) {
    errors.push(`${rel(file)}: YAML error: ${err.message}`);
    continue;
  }
  for (const key of ['title', 'function', 'starter', 'solution', 'tests', 'hints']) {
    if (!data?.[key]) errors.push(`${rel(file)}: field "${key}" wajib diisi`);
  }
  if (!data?.solution || !data?.tests) continue;

  const solved = run(data.solution, data);
  if (solved.dirty) errors.push(`${rel(file)}: solusi ngubah internal Python (dirty), nggak boleh`);
  if (!solved.ok) errors.push(`${rel(file)}: solusi GAGAL -> ${describeFailure(solved)}`);

  if (data.starter) {
    const starter = run(data.starter, data);
    if (starter.phase !== 'tests') {
      errors.push(`${rel(file)}: starter error (${starter.phase}) -> ${describeFailure(starter)}`);
    } else if (starter.ok) {
      warnings.push(`${rel(file)}: starter udah lulus semua test, soalnya kegampangan?`);
    }
  }
  if (data.tests.length < 3) warnings.push(`${rel(file)}: cuma ${data.tests.length} test, idealnya >= 3`);
  console.log(`${solved.ok ? '✓' : '✗'} ${rel(file)} (${data.tests.length} test)`);
}

for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`✗ ${e}`);
  console.error(`\n${errors.length} masalah konten. Benerin dulu sebelum build.`);
  process.exit(1);
}
console.log(`\nKonten aman: ${files.length} soal, ${topicFiles.size} materi.`);
