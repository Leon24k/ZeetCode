/**
 * Interaksi landing page: reveal, progress scroll, scrollytelling, flip card, slider error,
 * roadmap yang keisi waktu discroll, tilt, spotlight, count-up, dan demo editor animasi.
 * Semua animasi dimatiin kalau user minta reduced motion.
 */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) =>
  [...root.querySelectorAll<T>(sel)];

// --- Scroll loop (satu rAF buat semua efek yang ikut posisi scroll) ---------

const scrollTasks: (() => void)[] = [];
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    scrollTasks.forEach((task) => task());
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });

// Progress bar di atas
const bar = document.querySelector<HTMLElement>('[data-scroll-progress]');
if (bar) {
  scrollTasks.push(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--progress', String(max > 0 ? scrollY / max : 0));
  });
}

// --- Reveal ----------------------------------------------------------------

const revealEls = $$('[data-reveal]');
if (reduced || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  revealEls.forEach((el) => io.observe(el));
}

// --- Scrollytelling: langkah aktif = yang paling dekat tengah layar ---------

const steps = $$('[data-story-step]');
const shots = $$('[data-story-shot]');
const dots = $$('[data-story-dot]');
let activeStep = 0;
function setStep(index: number) {
  if (index === activeStep) return;
  activeStep = index;
  for (const group of [steps, shots, dots]) {
    group.forEach((el, i) => el.toggleAttribute('data-active', i === index));
  }
}
if (steps.length) {
  scrollTasks.push(() => {
    const mid = innerHeight * 0.5;
    let best = 0;
    let bestDist = Infinity;
    steps.forEach((step, i) => {
      const r = step.getBoundingClientRect();
      const dist = Math.abs(r.top + r.height / 2 - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setStep(best);
  });
}

// --- Roadmap: garis keisi & node nyala sesuai scroll ------------------------

const roadmap = document.querySelector<HTMLElement>('[data-roadmap]');
const fill = document.querySelector<HTMLElement>('[data-roadmap-fill]');
const roadItems = $$('[data-roadmap-item]');
if (roadmap && fill && !reduced) {
  scrollTasks.push(() => {
    const r = roadmap.getBoundingClientRect();
    const anchor = innerHeight * 0.6; // titik "pensil" di 60% layar
    const progress = Math.min(1, Math.max(0, (anchor - r.top) / r.height));
    fill.style.setProperty('--fill', progress.toFixed(3));
    roadItems.forEach((item) => {
      const node = item.querySelector('.roadmap-node')!.getBoundingClientRect();
      item.toggleAttribute('data-reached', node.top + node.height / 2 < anchor);
    });
  });
}

onScroll();

// --- Flip card: hover di desktop, tap di HP --------------------------------

$$<HTMLButtonElement>('[data-flip]').forEach((card) => {
  card.setAttribute('aria-pressed', 'false');
  card.addEventListener('click', () => {
    card.setAttribute('aria-pressed', card.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
  });
});

// --- Slider before/after error ---------------------------------------------

$$('[data-compare]').forEach((box) => {
  const range = box.querySelector<HTMLInputElement>('[data-compare-range]')!;
  const update = () => box.style.setProperty('--pos', `${range.value}%`);
  range.addEventListener('input', update);
  update();
  // Sekali "ngintip" otomatis biar orang ngeh bisa digeser
  if (!reduced) {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const frames = [8, 30, 62, 45, 8];
        frames.forEach((v, i) =>
          setTimeout(() => {
            if (document.activeElement === range) return;
            range.value = String(v);
            update();
          }, 400 + i * 450),
        );
      },
      { threshold: 0.6 },
    );
    io.observe(box);
  }
});

// --- Tilt 3D & spotlight (cuma buat mouse) ---------------------------------

if (finePointer && !reduced) {
  $$('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
      el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
      el.style.setProperty('--gx', `${x * 100}%`);
      el.style.setProperty('--gy', `${y * 100}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}
if (finePointer) {
  $$('[data-spotlight]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

// --- Count-up angka ---------------------------------------------------------

const counters = $$('[data-count]');
if (!reduced && counters.length) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        const el = entry.target as HTMLElement;
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? '';
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1100);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => {
    el.textContent = `0${el.dataset.suffix ?? ''}`;
    io.observe(el);
  });
}

// --- Demo editor animasi (pengganti GIF) -----------------------------------

const demo = document.querySelector<HTMLElement>('[data-demo]');
if (demo) runDemo(demo);

function runDemo(root: HTMLElement) {
  const codeEl = root.querySelector<HTMLElement>('[data-demo-code]')!;
  const btn = root.querySelector<HTMLElement>('[data-demo-btn]')!;
  const status = root.querySelector<HTMLElement>('[data-demo-status]')!;
  const out = root.querySelector<HTMLElement>('[data-demo-out]')!;

  const HEAD = 'def rekap_pesanan(pesanan):\n    jumlah = {}\n    for item in pesanan:\n        jumlah[item]';
  const BUG = ' += 1';
  const FIX = ' = jumlah.get(item, 0) + 1';
  const TAIL = '\n    return jumlah';
  const TESTS = [
    ['Test 1', ''],
    ['Test 2', ''],
    ['Test 3', ''],
    ['Test 4', 'belum ada pesanan'],
  ];

  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const TOKEN = /(#.*$)|('[^']*'?|"[^"]*"?)|\b(def|for|in|return|if|else)\b|\b(\d+)\b|\b([a-z_]\w*)(?=\()/gm;
  function highlight(src: string) {
    let html = '';
    let last = 0;
    for (const m of src.matchAll(TOKEN)) {
      html += esc(src.slice(last, m.index));
      const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 'n' : 'f';
      html += `<span class="${cls}">${esc(m[0])}</span>`;
      last = m.index! + m[0].length;
    }
    return html + esc(src.slice(last));
  }

  let text = '';
  let tail = '';
  const render = (caret = true) => {
    codeEl.innerHTML = highlight(text) + (caret ? '<span class="caret"></span>' : '') + highlight(tail);
  };

  const el = (tag: string, cls: string, html: string) => {
    const node = document.createElement(tag);
    node.className = cls;
    node.innerHTML = html;
    return node;
  };
  const failBox = () =>
    el(
      'div',
      'error-box',
      `<p class="error-message"><strong>KeyError</strong>: 'es teh'</p>` +
        `<p class="error-friendly">💡 Key tersebut belum ada di dict. Gunakan <code>.get(item, 0)</code> terlebih dahulu.</p>` +
        `<p class="small muted" style="margin:0">Baris 4, di fungsi rekap_pesanan</p>`,
    );
  const testRow = ([name, label]: string[]) =>
    el('div', 'demo-test', `<span class="test-icon">✓</span>${name} <small>${label}</small>`);

  // Final state statis (reduced motion / sebelum mulai)
  function showFinal() {
    text = HEAD + FIX + TAIL;
    tail = '';
    render(false);
    out.replaceChildren(el('p', 'summary ok', '🎉 4/4 test lulus. Selamat!'), ...TESTS.map(testRow));
  }
  if (reduced) {
    showFinal();
    return;
  }

  // Animasi cuma jalan kalau kelihatan & tab aktif
  let visible = false;
  let wake: (() => void) | null = null;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && wake) wake();
  }).observe(root);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && wake) wake();
  });
  const waitVisible = () =>
    visible && !document.hidden ? Promise.resolve() : new Promise<void>((r) => (wake = () => ((wake = null), r())));
  const sleep = async (ms: number) => {
    await new Promise((r) => setTimeout(r, ms));
    await waitVisible();
  };
  const type = async (s: string, speed = 38) => {
    for (const ch of s) {
      text += ch;
      render();
      await sleep(ch === '\n' ? speed * 4 : speed + Math.random() * 30);
    }
  };
  const erase = async (n: number) => {
    for (let i = 0; i < n; i++) {
      text = text.slice(0, -1);
      render();
      await sleep(45);
    }
  };
  const press = async (label: string) => {
    btn.classList.add('pressed');
    status.textContent = label;
    await sleep(180);
    btn.classList.remove('pressed');
  };

  async function loop() {
    await waitVisible();
    for (;;) {
      text = '';
      tail = '';
      out.replaceChildren(el('p', 'small muted', 'Klik Jalankan. Hasil setiap test akan muncul di sini.'));
      status.textContent = 'Python siap';
      render();
      await sleep(600);
      await type(HEAD + BUG);
      tail = TAIL;
      text = HEAD + BUG;
      // Ketik baris return di bawah
      const before = text;
      tail = '';
      await type(TAIL);
      text = before;
      tail = TAIL;
      render();
      await sleep(500);

      await press('Sedang berjalan…');
      await sleep(350);
      out.replaceChildren(el('p', 'summary fail', '✗ 1/4 test lulus. Sedikit lagi!'));
      await sleep(250);
      out.append(failBox());
      status.textContent = 'Python siap';
      await sleep(2600);

      await erase(BUG.length);
      await sleep(250);
      await type(FIX, 45);
      await sleep(500);

      await press('Sedang berjalan…');
      await sleep(350);
      out.replaceChildren();
      for (const t of TESTS) {
        out.append(testRow(t));
        await sleep(230);
      }
      out.prepend(el('p', 'summary ok', '🎉 4/4 test lulus. Selamat!'));
      status.textContent = 'Python siap';
      render(false);
      await sleep(3800);
    }
  }
  showFinal();
  loop();
}
