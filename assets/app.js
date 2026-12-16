/* Dashboard profil SDM UNJ: membaca window.SDM_DATA (data/data.js), menggambar halaman bertema dengan tab, grafik interaktif, dan mode terang/gelap. */
(() => {
  const D = window.SDM_DATA;
  const $ = (id) => document.getElementById(id);
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const nf = (x) => Number(x).toLocaleString('id-ID');
  const pf = (x, d = 1) => `${Number(x).toFixed(d).replace('.', ',')}%`;
  const pc = (x, n) => (n ? (100 * x) / n : 0);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v == null || v === false) return;
      if (k === 'class') e.className = v;
      else if (k === 'style') e.setAttribute('style', v);
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    });
    kids.flat().forEach((k) => e.append(k instanceof Node ? k : document.createTextNode(k ?? '')));
    return e;
  };
  const svg = (d) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = d; return s; };
  const tone = (t) => (/^Memenuhi/.test(t) ? 'ok' : /Belum memenuhi|Tidak memenuhi/.test(t) ? 'bad' : /Tidak ada ambang|Belum ada data/.test(t) ? 'mute' : 'warn');
  const pill = (t) => el('span', { class: `pill ${tone(t)}` }, t);
  const bar = (value, max = 100, marks = [], cls = '') => {
    const b = el('div', { class: 'bar' }, el('span', { class: cls, style: `width:${Math.max(0, Math.min(100, (value / max) * 100))}%` }));
    marks.forEach(([v, c]) => b.append(el('i', { class: c || '', style: `left:calc(${(v / max) * 100}% - 1px)` })));
    return b;
  };

  const rgba = (hex, a) => { const m = String(hex).trim().replace('#', ''); if (m.length !== 6) return hex; const n = parseInt(m, 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const grad = (c, a1 = .35, a2 = .02, horiz = false) => (ctx) => {
    const ch = ctx.chart; const A = ch.chartArea;
    if (!A) return rgba(c, a1);
    const g = horiz ? ch.ctx.createLinearGradient(A.left, 0, A.right, 0) : ch.ctx.createLinearGradient(0, A.top, 0, A.bottom);
    g.addColorStop(0, rgba(c, a1)); g.addColorStop(1, rgba(c, a2));
    return g;
  };
  const barGrad = (c) => c;
  const barGrads = (cs) => (ctx) => cs[ctx.dataIndex % cs.length];
  if (!D) { $('lead').textContent = 'Data tidak dapat dimuat.'; return; }
  const K = D.kpi;
  const JAB = [['gb', 'Guru Besar', '--c1'], ['lk', 'Lektor Kepala', '--c2'], ['l', 'Lektor', '--c3'], ['aa', 'Asisten Ahli', '--c4'], ['tanpa', 'Belum memiliki jabatan', '--c5']];
  const jt = (v) => JAB.reduce((a, [k]) => a + v[k], 0);
  $('asof').textContent = `Data per ${D.meta.diperbarui}`;

  /* ---------- Tabel yang bisa diurutkan ---------- */
  const tables = {};
  const table = (id, cols, rows, opt = {}) => {
    const t = $(id);
    const st = tables[id] || (tables[id] = { key: opt.sortKey || null, dir: opt.sortDir || -1 });
    const draw = () => {
      let rs = [...rows];
      const col = cols.find((c) => c.key === st.key);
      if (col) rs.sort((a, b) => { const x = col.sort ? col.sort(a) : a[col.key]; const y = col.sort ? col.sort(b) : b[col.key]; return (x > y ? 1 : x < y ? -1 : 0) * st.dir; });
      const sortable = t.classList.contains('sortable');
      t.replaceChildren(
        el('thead', {}, el('tr', {}, cols.map((c) => {
          const th = el('th', { class: c.align === 'r' ? 'r' : '', 'data-k': sortable && c.key ? c.key : null, scope: 'col' }, c.label);
          if (sortable && c.key) {
            if (st.key === c.key) th.setAttribute('aria-sort', st.dir > 0 ? 'ascending' : 'descending');
            th.addEventListener('click', () => { st.dir = st.key === c.key ? -st.dir : -1; st.key = c.key; draw(); });
          }
          return th;
        }))),
        el('tbody', {}, rs.map((r) => {
          const tr = el('tr', { class: [r._total ? 'total' : '', opt.selected && opt.selected(r) ? 'sel' : ''].join(' ').trim() || null });
          if (opt.onRow && !r._total) { tr.tabIndex = 0; tr.addEventListener('click', () => opt.onRow(r)); tr.addEventListener('keydown', (e) => { if (e.key === 'Enter') opt.onRow(r); }); }
          cols.forEach((c) => tr.append(el('td', { class: c.align === 'r' ? 'r' : '' }, c.render ? c.render(r) : String(r[c.key] ?? ''))));
          return tr;
        })),
      );
      if (opt.total) t.tBodies[0].append(el('tr', { class: 'total' }, opt.total.map((x, i) => el('td', { class: cols[i].align === 'r' ? 'r' : '' }, x))));
    };
    draw();
  };

  /* ---------- Segmen (tombol pilihan) ---------- */
  const seg = (id, options, onChange, initial) => {
    const box = $(id);
    let cur = initial ?? options[0][0];
    const draw = () => box.replaceChildren(...options.map(([v, label]) => el('button', { type: 'button', 'aria-pressed': String(v === cur), onclick: () => { cur = v; draw(); onChange(v); } }, label)));
    draw();
    return () => cur;
  };

  /* ---------- Grafik ---------- */
  const wrap = (t, n0 = 24, n = window.innerWidth < 700 ? Math.min(n0, 16) : n0) => t.split(' ').reduce((a, w) => { if ((a[a.length - 1] + w).length > n) a.push(w); else a[a.length - 1] = `${a[a.length - 1]} ${w}`.trim(); return a; }, ['']).filter(Boolean);
  const charts = {};
  const builders = {};
  const tx = (ctx, t, x, y) => { ctx.save(); ctx.setLineDash([]); ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = css('--panel'); ctx.strokeText(t, x, y); ctx.restore(); ctx.fillText(t, x, y); };
  const refLines = {
    id: 'refLines',
    afterDatasetsDraw(chart, _a, opts) {
      const lines = opts && opts.lines;
      if (!lines || !lines.length) return;
      const { ctx, chartArea: A } = chart;
      ctx.save();
      lines.forEach((l) => {
        const sc = chart.scales[l.axis];
        if (!sc) return;
        const p = sc.getPixelForValue(l.value);
        ctx.strokeStyle = l.color || css('--ink');
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        if (l.axis === 'x') { ctx.moveTo(p, A.top); ctx.lineTo(p, A.bottom); } else { ctx.moveTo(A.left, p); ctx.lineTo(A.right, p); }
        ctx.stroke();
        if (l.label) {
          ctx.setLineDash([]);
          ctx.fillStyle = l.color || css('--ink');
          ctx.font = `600 11px ${css('--font')}`;
          if (l.axis === 'x') { ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; tx(ctx, l.label, p, A.top - 3); } else { ctx.textBaseline = 'bottom'; ctx.textAlign = l.side === 'left' ? 'left' : 'right'; tx(ctx, l.label, l.side === 'left' ? A.left + 6 : A.right - 2, p - 4); }
        }
      });
      ctx.restore();
    },
  };
  const valueLabels = {
    id: 'valueLabels',
    afterDatasetsDraw(chart, _a, opts) {
      if (!opts || !opts.enabled) return;
      const { ctx } = chart;
      const horiz = chart.options.indexAxis === 'y';
      ctx.save();
      ctx.font = `600 11px ${css('--font')}`;
      ctx.fillStyle = css('--ink');
      chart.data.datasets.forEach((ds, di) => {
        const meta = chart.getDatasetMeta(di);
        if (meta.hidden || (opts.only != null && opts.only !== di)) return;
        meta.data.forEach((elm, i) => {
          const v = ds.data[i];
          if (v == null || typeof v === 'object' || (!v && !opts.zero)) return;
          const t = opts.format ? opts.format(v) : nf(v);
          if (horiz) { ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; tx(ctx, t, elm.x + 6, elm.y); } else { ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; tx(ctx, t, elm.x, elm.y - 5); }
        });
      });
      ctx.restore();
    },
  };
  const ptLabels = {
    id: 'ptLabels',
    afterDatasetsDraw(chart, _a, opts) {
      if (!opts || !opts.labels) return;
      const { ctx } = chart;
      ctx.save(); ctx.font = `600 11px ${css('--font')}`; ctx.fillStyle = css('--ink'); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
const pts = chart.getDatasetMeta(0).data.map((e) => ({ x: e.x, y: e.y, r: (e.options.radius || 6) }));
      const used = [];
      const hit = (q) => used.some((u) => q[0] < u[2] && q[2] > u[0] && q[1] < u[3] && q[3] > u[1]);
      const over = (q, i) => pts.some((p, j) => j !== i && q[0] < p.x + p.r && q[2] > p.x - p.r && q[1] < p.y + p.r && q[3] > p.y - p.r);
      pts.forEach((p, i) => {
        const w = ctx.measureText(opts.labels[i]).width; const h = 7;
        const opt = [[p.x + p.r + 5, p.y], [p.x - w / 2, p.y - p.r - 9], [p.x - w / 2, p.y + p.r + 9], [p.x - p.r - 5 - w, p.y]];
        const box = ([x, y]) => [x - 1, y - h, x + w + 1, y + h];
        const c = opt.find((o) => !hit(box(o)) && !over(box(o), i)) || opt[0];
        used.push(box(c)); tx(ctx, opts.labels[i], c[0], c[1]);
      });
      ctx.restore();
    },
  };
  const centerText = {
    id: 'centerText',
    afterDraw(chart, _a, opts) {
      if (!opts || !opts.text) return;
      const m = chart.getDatasetMeta(0).data[0];
      if (!m) return;
      const { ctx } = chart;
      const half = chart.options.circumference === 180;
      const y = half ? m.y - 12 : m.y;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = css('--ink');
      ctx.font = `600 ${opts.size || 22}px ${css('--num')}`;
      ctx.fillText(opts.text, m.x, y - (opts.sub && !half ? 8 : 0));
      if (opts.sub) { ctx.font = `500 11px ${css('--font')}`; ctx.fillStyle = css('--muted'); ctx.fillText(opts.sub, m.x, half ? m.y + 6 : y + 14); }
      ctx.restore();
    },
  };
  const gaugeMark = {
    id: 'gaugeMark',
    afterDatasetsDraw(chart, _a, opts) {
      if (!opts || opts.value == null) return;
      const m = chart.getDatasetMeta(0).data[0];
      if (!m) return;
      const a = Math.PI + (opts.value / opts.max) * Math.PI;
      const { ctx } = chart;
      ctx.save();
      ctx.strokeStyle = css('--ink');
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(m.x + Math.cos(a) * (m.innerRadius - 4), m.y + Math.sin(a) * (m.innerRadius - 4));
      ctx.lineTo(m.x + Math.cos(a) * (m.outerRadius + 4), m.y + Math.sin(a) * (m.outerRadius + 4));
      ctx.stroke();
      ctx.restore();
    },
  };
  const applyDefaults = () => {
    if (!window.Chart) return;
    Chart.defaults.font.family = css('--font');
    Chart.defaults.color = css('--muted');
    Chart.defaults.font.size = 12;
    Chart.defaults.locale = 'id-ID';
    Chart.defaults.datasets.bar.maxBarThickness = 44;
    Chart.defaults.borderColor = css('--line');
    Chart.defaults.plugins.legend.labels.boxWidth = 12;
    Chart.defaults.plugins.legend.labels.boxHeight = 12;
    Chart.defaults.plugins.tooltip.backgroundColor = css('--ink');
    Chart.defaults.plugins.tooltip.titleColor = css('--panel');
    Chart.defaults.plugins.tooltip.bodyColor = css('--panel');
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.maintainAspectRatio = false;
    Chart.defaults.elements.bar.borderSkipped = false;
    Chart.defaults.elements.line.borderWidth = 2.5;
    Chart.defaults.elements.point.hoverRadius = 7;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.pointStyle = 'rectRounded';
    if (reduce) Chart.defaults.animation = false;
  };
  const chart = (id, build) => { builders[id] = build; render(id); };
  const render = (id) => {
    if (!window.Chart) return;
    if (!$(id)) return;
    if (charts[id]) charts[id].destroy();
    charts[id] = new Chart($(id), builders[id]());
  };
  const renderAll = () => { applyDefaults(); Object.keys(builders).forEach(render); };
  const pctAxis = (min = 0, max = 100) => ({ min, max, ticks: { callback: (v) => `${v}%` }, grid: { color: css('--line') } });
  window.Chart && Chart.register(refLines, valueLabels, centerText, gaugeMark, ptLabels);

  /* ---------- Navigasi halaman ---------- */
  const ICON = {
    ringkasan: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>',
    renstra: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    tren: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
    fakultas: '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>',
    jabatan: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/>',
    doktor: '<path d="M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5"/>',
    bkd: '<path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
    tendik: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M17 11a3 3 0 1 0 0-6M22 20c0-2.6-1.6-4.6-4-5.5"/>',
    sumber: '<path d="M4 4h12l4 4v12H4zM16 4v4h4M8 13h8M8 17h5"/>',
    prodi: '<path d="M4 19V5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2zM4 19a2 2 0 0 1 2-2h12M9 7h5"/>',
    regenerasi: '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/>',
    rencana: '<path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 15l2 2 5-5"/>',
    demografi: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    diagnostik: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5M8 12l2-3 2 4 2-3"/>',
    prediktif: '<path d="M3 18l5-6 4 3"/><path d="M12 15l8-10M15 5h5v5" stroke-dasharray="3 3"/>',
    preskriptif: '<path d="M4 6h10M4 12h7M4 18h10M17 9l2 2 4-4M17 17l2 2 4-4"/>',
    tatakelola: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
  };
  const sections = [...document.querySelectorAll('.page')];
  const pages = sections.map((s) => s.id.slice(3));
  const navKids = [];
  let grp = null;
  sections.forEach((s, i) => {
    if (s.dataset.group && s.dataset.group !== grp) { grp = s.dataset.group; navKids.push(el('p', { class: 'nav-group' }, grp)); }
    navKids.push(el('a', { href: `#${pages[i]}` }, svg(ICON[pages[i]] || ''), s.dataset.title));
  });
  $('nav').replaceChildren(...navKids);
  const links = [...$('nav').querySelectorAll('a')];
  const ALIAS = { tren: 'jabatan/tren', doktor: 'prodi/doktor', regenerasi: 'demografi/karier' };
  const tabsOf = (sec) => [...sec.querySelectorAll(':scope > .tab')];
  sections.forEach((s) => tabsOf(s).forEach((t) => { t.id = `tp-${s.id.slice(3)}-${t.dataset.tab}`; t.setAttribute('role', 'tabpanel'); t.setAttribute('aria-label', t.dataset.title); }));
  let current = null; let curTab = null;
  if (document.fonts && document.fonts.load) Promise.all(['400', '600'].map((w) => document.fonts.load(`${w} 12px "Plus Jakarta Sans"`))).then(() => Object.keys(charts).forEach(render)).catch(() => {});
  const show = (hash) => {
    const [p0, t0] = (ALIAS[hash] || hash || '').split('/');
    const page = pages.includes(p0) ? p0 : pages[0];
    const sec = $(`pg-${page}`);
    const tabs = tabsOf(sec);
    const tab = tabs.find((t) => t.dataset.tab === t0) || tabs[0] || null;
    if (page === current && tab === curTab) return;
    const samePage = page === current;
    current = page; curTab = tab;
    sections.forEach((s) => s.classList.toggle('active', s === sec));
    tabs.forEach((t) => t.classList.toggle('active', t === tab));
    links.forEach((a) => { const on = a.getAttribute('href') === `#${page}`; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const on = links.find((a) => a.classList.contains('on'));
    if (on && window.innerWidth <= 960) { const n = $('nav'); n.scrollLeft = on.offsetLeft - n.clientWidth / 2 + on.clientWidth / 2; }
    $('tabs').hidden = tabs.length < 2;
    $('tabs').replaceChildren(...tabs.map((t) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(t === tab), 'aria-controls': t.id, tabindex: t === tab ? '0' : '-1', onclick: () => { location.hash = `${page}/${t.dataset.tab}`; } }, t.dataset.title)));
    const i = pages.indexOf(page);
    $('page-title').textContent = sec.dataset.title;
    $('crumb').textContent = sec.dataset.sub;
    $('pagecount').textContent = `${i + 1} / ${pages.length}`;
    $('btn-prev').disabled = i === 0;
    $('btn-next').disabled = i === pages.length - 1;
    document.title = `${sec.dataset.title}${tab && tabs.length > 1 ? ` · ${tab.dataset.title}` : ''} · Profil SDM Universitas Negeri Jakarta`;
    if (samePage) { const b = $('tabs').querySelector('[aria-selected="true"]'); if (b && document.activeElement === document.body) b.focus({ preventScroll: true }); }
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => (tab || sec).querySelectorAll('canvas').forEach((c) => charts[c.id] && charts[c.id].resize()));
  };
  $('tabs').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.stopPropagation(); e.preventDefault();
    const bs = [...$('tabs').children]; const i = bs.findIndex((b) => b.getAttribute('aria-selected') === 'true');
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length]; n.click();
    setTimeout(() => { const b = $('tabs').querySelector('[aria-selected="true"]'); if (b) b.focus(); }, 30);
  });
  const go = (d) => { const i = pages.indexOf(current) + d; if (i >= 0 && i < pages.length) location.hash = pages[i]; };
  $('btn-prev').addEventListener('click', () => go(-1));
  $('btn-next').addEventListener('click', () => go(1));
  // Bagian halaman memakai id yang sama dengan hash; cegah browser menggulir ke bagian itu
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const top0 = () => requestAnimationFrame(() => window.scrollTo(0, 0));
  window.addEventListener('hashchange', () => { show(location.hash.slice(1)); top0(); });
  window.addEventListener('load', top0);
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });

  /* ---------- Tema ---------- */
  const isDark = () => (document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
  const drawThemeBtn = () => {
    const dark = isDark();
    $('btn-theme').replaceChildren(svg(dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>' : '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'), el('span', {}, dark ? 'Terang' : 'Gelap'));
    $('btn-theme').setAttribute('aria-label', dark ? 'Pakai mode terang' : 'Pakai mode gelap');
  };
  $('btn-theme').addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('sdm-theme', next); } catch (e) { /* tanpa penyimpanan */ }
    drawThemeBtn();
    renderAll();
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!document.documentElement.dataset.theme) { drawThemeBtn(); renderAll(); } });
  // Cetak: buka semua halaman dan tab dalam mode terang, pakai tata letak desktop, lalu gambar ulang grafik selebar kertas
  let sebelumCetak = null;
  const siapCetak = () => {
    if (sebelumCetak) return;
    const akar = document.documentElement; const media = [];
    [...document.styleSheets].forEach((s) => {
      let aturan = []; try { aturan = [...s.cssRules]; } catch (e) { /* lembar gaya dari luar */ }
      aturan.forEach((r) => { if (r.media && /-width/.test(r.media.mediaText)) { media.push([r.media, r.media.mediaText]); r.media.mediaText = 'not all'; } });
    });
    sebelumCetak = { tema: akar.dataset.theme, anim: window.Chart && Chart.defaults.animation, media };
    akar.dataset.theme = 'light'; akar.classList.add('cetak');
    document.querySelectorAll('.kpi-num').forEach((n) => { if (n._f) n.textContent = n._f(+n.dataset.v); });
    if (window.Chart) Chart.defaults.animation = false;
    renderAll();
  };
  const usaiCetak = () => {
    if (!sebelumCetak) return;
    const akar = document.documentElement; const s = sebelumCetak; sebelumCetak = null;
    s.media.forEach(([m, teks]) => { m.mediaText = teks; });
    if (s.tema) akar.dataset.theme = s.tema; else delete akar.dataset.theme;
    akar.classList.remove('cetak');
    if (window.Chart) Chart.defaults.animation = s.anim;
    renderAll();
  };
  $('btn-print').addEventListener('click', () => { siapCetak(); setTimeout(() => window.print(), 500); });
  window.addEventListener('beforeprint', siapCetak);
  window.addEventListener('afterprint', usaiCetak);
  drawThemeBtn();
  applyDefaults();

  /* =================== 1. Ringkasan =================== */
  const gblkKurang = Math.max(0, Math.ceil(0.3 * K.dosen) - (K.gb + K.lk));
  $('lead').replaceChildren(
    'Universitas Negeri Jakarta memiliki ', el('b', {}, `${nf(K.dosen)} dosen tetap`), ' dan ', el('b', {}, `${nf(K.tendik)} tenaga kependidikan`), '. ',
    'Sebanyak ', el('b', {}, pf(K.doktor_pct)), ' dosen tetap bergelar doktor dan ', el('b', {}, pf(K.gblk_pct)), ' memiliki jabatan Guru Besar atau Lektor Kepala. ',
    'Proporsi dosen yang memiliki jabatan akademik ', el('b', {}, pf(K.ja_pct)), `, naik dari ${pf(K.ja_sebelum_pct)} pada ${K.ja_sebelum_periode} setelah dosen CPNS angkatan 2025 memperoleh jabatan pertama. `,
    'Dosen yang memenuhi BKD naik dari ', el('b', {}, pf(K.bkd_awal_pct)), ` pada ${K.bkd_awal_sem} menjadi `, el('b', {}, pf(K.bkd_pct)), ` pada ${K.bkd_sem}.`,
  );
  $('hero-meta').replaceChildren(...[
    [nf(K.dosen), 'dosen tetap'], [nf(K.tendik), 'tenaga kependidikan'], [String(D.prodi.length), 'program studi'], [String(D.doktor.length), 'program doktor'], [String(D.fakultas.filter((r) => r.nama.startsWith('Fakultas')).length), 'fakultas'], ['1', 'sekolah pascasarjana'],
  ].map(([n, l]) => el('span', {}, el('b', {}, n), ` ${l}`)));
  const GAUGES = [
    { id: 'g-ja', l: 'Memiliki jabatan akademik', v: K.ja_pct, thr: 90, max: 100, s: 'syarat terakreditasi ≥ 90%' },
    { id: 'g-gblk', l: 'Guru Besar + Lektor Kepala', v: K.gblk_pct, thr: 30, max: 50, s: 'syarat unggul ≥ 30%' },
    { id: 'g-dok', l: 'Bergelar doktor', v: K.doktor_pct, thr: 50, max: 100, s: 'syarat unggul ≥ 50%' },
    { id: 'g-bkd', l: 'Memenuhi BKD', v: K.bkd_pct, thr: 95, max: 100, s: `semester ${K.bkd_sem}` },
  ];
  $('gauges').replaceChildren(...GAUGES.map((g) => el('div', { class: 'gauge' }, el('div', { class: 'gauge-box' }, el('canvas', { id: g.id, 'aria-label': `${g.l} ${pf(g.v)}` })), el('b', {}, g.l), el('small', {}, g.s))));
  GAUGES.forEach((g) => chart(g.id, () => {
    const ok = g.v >= g.thr;
    const c = ok ? css('--ok') : g.v >= g.thr * 0.95 ? css('--warn') : css('--bad');
    return {
      type: 'doughnut',
      data: { datasets: [{ data: [Math.min(g.v, g.max), Math.max(0, g.max - g.v)], backgroundColor: [c, css('--track')], borderWidth: 0, borderRadius: 6 }] },
      options: { circumference: 180, rotation: -90, cutout: '76%', events: [], plugins: { legend: { display: false }, tooltip: { enabled: false },
        centerText: { text: pf(g.v), sub: `syarat ${g.thr}%`, size: 22 }, gaugeMark: { value: g.thr, max: g.max } } },
    };
  }));
  const TJs = D.tren.jabatan;
  const tjTot = (r) => r.guru_besar + r.lektor_kepala + r.lektor + r.asisten_ahli + r.belum_berjabatan;
  const SPARK = {
    'Dosen tetap': TJs.filter((r) => !r.sumber.startsWith('PDDikti')).map((r) => tjTot(r)),
    'Guru Besar + Lektor Kepala': TJs.filter((r) => !r.sumber.startsWith('PDDikti')).map((r) => +pc(r.guru_besar + r.lektor_kepala, tjTot(r)).toFixed(1)),
    'Memiliki jabatan akademik': TJs.filter((r) => !r.sumber.startsWith('PDDikti')).map((r) => +pc(tjTot(r) - r.belum_berjabatan, tjTot(r)).toFixed(1)),
    'Memenuhi BKD': D.bkd.ringkas.map((r) => +pc(r.memenuhi, r.dosen).toFixed(1)),
  };
  const kpis = [
    { l: 'Dosen tetap', v: K.dosen, f: nf, s: 'PNS, PPPK, dan tetap PTNBH', p: 'fakultas', t: 'mute' },
    { l: 'Bergelar doktor', v: K.doktor_pct, f: pf, s: `${nf(K.doktor)} dosen · unggul ≥ 50%`, p: 'demografi/karier', t: K.doktor_pct >= 50 ? 'ok' : 'warn', bar: [K.doktor_pct, 50] },
    { l: 'Guru Besar + Lektor Kepala', v: K.gblk_pct, f: pf, s: `${K.gb} GB · ${K.lk} LK · unggul ≥ 30%`, p: 'jabatan', t: K.gblk_pct >= 30 ? 'ok' : 'warn', bar: [K.gblk_pct, 30] },
    { l: 'Memiliki jabatan akademik', v: K.ja_pct, f: pf, s: `${K.tanpa_jabatan} belum memiliki jabatan · syarat ≥ 90%`, p: 'jabatan', t: K.ja_pct >= 90 ? 'ok' : 'bad', bar: [K.ja_pct, 90] },
    { l: 'Memenuhi BKD', v: K.bkd_pct, f: pf, s: `Semester ${K.bkd_sem}`, p: 'bkd', t: 'ok', bar: [K.bkd_pct, 100] },
    { l: 'Tenaga kependidikan', v: K.tendik, f: nf, s: `S1 ${pf(K.tendik_s1_pct)} · S2+ ${pf(K.tendik_s2_pct)}`, p: 'tendik', t: 'mute' },
  ];
  $('kpis').replaceChildren(...kpis.map((k) => {
    const num = el('span', { class: 'kpi-num', 'data-v': k.v }, k.f(k.v));
    num._f = k.f;
    return el('button', { type: 'button', class: 'kpi', onclick: () => { location.hash = k.p; }, 'aria-label': `${k.l} ${k.f(k.v)}, buka halaman terkait` },
      el('span', { class: 'kpi-top' }, el('span', { class: 'kpi-label' }, k.l), el('i', { class: `dot ${k.t}` })),
      num, SPARK[k.l] ? el('div', { class: 'spark' }, el('canvas', { id: `sp-${k.p.replace('/', '-')}-${k.l.length}` })) : (k.bar ? bar(k.bar[0], 100, [[k.bar[1], '']], k.t === 'ok' ? '' : 'warn') : null), el('span', { class: 'kpi-sub' }, k.s));
  }));
  kpis.filter((k) => SPARK[k.l]).forEach((k) => chart(`sp-${k.p.replace('/', '-')}-${k.l.length}`, () => {
    const d = SPARK[k.l];
    const c = k.t === 'bad' ? css('--bad') : k.t === 'warn' ? css('--warn') : css('--c1');
    return {
      type: 'line',
      data: { labels: d.map((_, i) => i), datasets: [{ data: d, borderColor: c, backgroundColor: grad(c, .3, 0), fill: true, tension: .35, borderWidth: 2, pointRadius: d.map((_, i) => (i === d.length - 1 ? 3 : 0)), pointBackgroundColor: c }] },
      options: { events: [], animation: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } }, layout: { padding: 3 } },
    };
  }));
  if (!reduce) {
    document.querySelectorAll('.kpi-num').forEach((n) => {
      const v = +n.dataset.v; const t0 = performance.now();
      const step = (t) => { const p = sebelumCetak ? 1 : Math.min(1, (t - t0) / 900); const e = 1 - (1 - p) ** 3; n.textContent = n._f === nf ? nf(Math.round(v * e)) : pf(v * e); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  table('tbl-indikator', [
    { label: 'Indikator', render: (r) => el('b', {}, r.indikator) },
    { label: 'Capaian UNJ', render: (r) => r.capaian },
    { label: 'Terakreditasi', render: (r) => el('div', { class: 'stat' }, pill(r.status_terakreditasi), el('small', {}, r.ambang_terakreditasi)) },
    { label: 'Unggul', render: (r) => el('div', { class: 'stat' }, pill(r.status_unggul), el('small', {}, r.ambang_unggul)) },
  ], D.indikator);
  const st = { Memenuhi: 0, 'Belum memenuhi': 0, 'Tidak ada ambang': 0 };
  D.indikator.forEach((r) => [r.status_terakreditasi, r.status_unggul].forEach((s) => { st[s] = (st[s] || 0) + 1; }));
  chart('ch-status', () => ({
    type: 'doughnut',
    data: { labels: Object.keys(st), datasets: [{ data: Object.values(st), backgroundColor: [css('--ok'), css('--bad'), css('--c5')], borderColor: css('--panel'), borderWidth: 3 }] },
    options: { cutout: '68%', plugins: { legend: { position: 'right' }, centerText: { text: `${st.Memenuhi}/${Object.values(st).reduce((a, b) => a + b, 0)}`, sub: 'syarat terpenuhi' }, tooltip: { callbacks: { label: (c) => `${c.label}: ${c.raw} syarat` } } } },
  }));
  const dok50 = D.doktor.filter((r) => r.guru_besar / r.dosen_tetap >= 0.5).length;
  $('facts').replaceChildren(...[
    ['ok', `Seluruh ${D.doktor.length} program doktor memiliki minimal 2 Guru Besar; ${dok50} di antaranya mencapai porsi 50%.`],
    ['ok', `Kepatuhan BKD naik dari ${pf(K.bkd_awal_pct)} menjadi ${pf(K.bkd_pct)} dalam enam semester.`],
    gblkKurang > 0
      ? ['warn', `Guru Besar ditambah Lektor Kepala kurang ${gblkKurang} orang untuk mencapai 30%.`]
      : ['warn', `Guru Besar ditambah Lektor Kepala ${pf(K.gblk_pct)}, hanya ${K.gb + K.lk - Math.ceil(0.3 * K.dosen)} orang di atas batas 30%.`],
    [K.ja_pct >= 90 ? 'ok' : 'bad', `${K.tanpa_jabatan} dosen tetap belum memiliki jabatan akademik; proporsi yang memiliki jabatan ${pf(K.ja_pct)}, syarat minimal 90%.`],
  ].map(([t, x]) => el('li', {}, el('i', { class: `dot ${t}` }), el('span', {}, x))));

  /* =================== 2. Renstra =================== */
  $('renstra-bars').replaceChildren(...D.renstra.map((r) => {
    const t26 = r.target['2026']; const t29 = r.target['2029'];
    const max = Math.max(60, Math.ceil((Math.max(r.capaian, t29) + 5) / 10) * 10);
    const ok = r.capaian >= t26;
    return el('div', { class: 'prog' },
      el('div', { class: 'prog-name' }, r.indikator, el('small', {}, `${r.rujukan} · 2026: ${t26}% · 2029: ${t29}%`)),
      bar(r.capaian, max, [[t26, ''], [t29, 't29']], ok ? '' : 'warn'),
      el('div', { class: 'prog-val' }, pf(r.capaian), el('small', {}, ok ? 'Memenuhi target 2026' : `Kurang ${pf(t26 - r.capaian)} poin`)));
  }));
  chart('ch-kebutuhan', () => ({
    type: 'line',
    data: { labels: D.kebutuhan.map((r) => r.tahun), datasets: [
      { label: 'Doktor', data: D.kebutuhan.map((r) => r.s3), borderColor: css('--c1'), pointBackgroundColor: css('--c1'), backgroundColor: grad(css('--c1'), .14, 0), fill: true, tension: .3 },
      { label: 'Guru Besar', data: D.kebutuhan.map((r) => r.gb), borderColor: css('--c-accent'), backgroundColor: css('--c-accent'), tension: .3 },
      { label: 'Lektor Kepala', data: D.kebutuhan.map((r) => r.lk), borderColor: css('--s3'), backgroundColor: css('--s3'), tension: .3 },
    ] },
    options: { interaction: { mode: 'index', intersect: false }, plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: (c) => `${c.dataset.label}: +${c.raw} orang` } } }, scales: { x: { offset: true, grid: { display: false } }, y: { beginAtZero: true, title: { display: true, text: 'Orang' } } } },
  }));
  table('tbl-kebutuhan', [
    { label: 'Tahun', key: 'tahun' }, { label: 'Doktor', align: 'r', render: (r) => `+${r.s3}` }, { label: 'Guru Besar', align: 'r', render: (r) => `+${r.gb}` }, { label: 'Lektor Kepala', align: 'r', render: (r) => `+${r.lk}` },
  ], D.kebutuhan);
  /* =================== 3. Tren =================== */
  const TJ = D.tren.jabatan;
  const TF = { gb: 'guru_besar', lk: 'lektor_kepala', l: 'lektor', aa: 'asisten_ahli', tanpa: 'belum_berjabatan' };
  const tjN = (r) => JAB.reduce((a, [k]) => a + r[TF[k]], 0);
  let trenMode = 'jumlah';
  seg('seg-tren', [['jumlah', 'Jumlah'], ['persen', 'Persentase']], (v) => { trenMode = v; render('ch-tren'); });
  chart('ch-tren', () => {
    const persen = trenMode === 'persen';
    return {
      data: { labels: TJ.map((r) => r.periode), datasets: [
        ...JAB.map(([k, n, c]) => ({ type: 'bar', label: n, data: TJ.map((r) => (persen ? +pc(r[TF[k]], tjN(r)).toFixed(1) : r[TF[k]])), backgroundColor: css(c), stack: 'j', order: 2, borderRadius: 2 })),
      ] },
      options: {
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: {
          label: (c) => (c.dataset.type === 'line' ? `${c.dataset.label}: ${pf(c.raw)}` : `${c.dataset.label}: ${persen ? pf(c.raw) : nf(c.raw)}`),
          footer: (it) => { const r = TJ[it[0].dataIndex]; return [`Memiliki jabatan akademik: ${pf(pc(tjN(r) - r.belum_berjabatan, tjN(r)))}`, `Sumber: ${r.sumber}`]; },
        } } },
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: persen ? { ...pctAxis(), stacked: true } : { stacked: true, title: { display: true, text: 'Jumlah dosen' }, grid: { color: css('--line') } },
        },
      },
    };
  });
  const first = TJ[0]; const dukRow = TJ.filter((r) => r.sumber.startsWith('DUK')).pop() || TJ[TJ.length - 1];
  const dRows = [...JAB.map(([k, n]) => [n, first[TF[k]], dukRow[TF[k]], false]),
    ['Memiliki jabatan akademik', pc(tjN(first) - first.belum_berjabatan, tjN(first)), pc(tjN(dukRow) - dukRow.belum_berjabatan, tjN(dukRow)), true]];
  $('deltas').replaceChildren(...dRows.map(([n, a, b, isPct]) => {
    const d = b - a; const good = n === 'Belum memiliki jabatan' ? d <= 0 : d >= 0;
    return el('div', { class: 'delta' }, el('span', {}, n), el('b', {}, isPct ? pf(b) : nf(b)),
      el('span', { class: `chg ${good ? 'up' : 'down'}` }, `${d > 0 ? '+' : ''}${isPct ? `${d.toFixed(1).replace('.', ',')} poin` : nf(d)}`));
  }), el('p', { class: 'note' }, `Perbandingan ${first.periode} dengan ${dukRow.periode}.`));
  table('tbl-tren-doktor', [
    { label: 'Periode', key: 'periode' }, { label: 'Dosen', align: 'r', render: (r) => nf(r.dosen) }, { label: 'Doktor', align: 'r', render: (r) => nf(r.doktor) },
    { label: 'Porsi', render: (r) => el('div', { class: 'barcell' }, pf(pc(r.doktor, r.dosen)), bar(pc(r.doktor, r.dosen), 100, [[50, '']], 'warn')) },
  ], D.tren.doktor);
  let tdKel = 'Status';
  seg('seg-tendik', [['Status', 'Status'], ['Pendidikan', 'Pendidikan'], ['Jabatan', 'Jabatan']], (v) => { tdKel = v; render('ch-tren-tendik'); });
  chart('ch-tren-tendik', () => {
    const rows = D.tren.tendik.filter((r) => r.kelompok === tdKel).sort((a, b) => a.urut - b.urut);
    const kats = [...new Set(rows.map((r) => r.kategori))];
    const get = (p) => kats.map((k) => (rows.find((r) => r.kategori === k && r.periode === p) || { jumlah: 0 }).jumlah);
    return {
      type: 'bar',
      data: { labels: kats, datasets: [
        { label: 'Januari 2025', data: get('Jan 2025'), backgroundColor: css('--c4'), borderRadius: 6, maxBarThickness: 54 },
        { label: 'Desember 2026', data: get('Des 2026'), backgroundColor: barGrad(css('--c1')), borderRadius: 6, maxBarThickness: 54 },
      ] },
      options: { layout: { padding: { top: 18 } }, plugins: { valueLabels: { enabled: true }, legend: { position: 'bottom' }, tooltip: { mode: 'index', intersect: false } }, scales: { x: { grid: { display: false } } } },
    };
  });

  /* =================== 4. Fakultas =================== */
  const FS = D.fakultas.map((r) => ({ ...r, doktor_pct: pc(r.doktor, r.dosen), gblk_pct: pc(r.gb + r.lk, r.dosen) }));
  let selFak = FS[0].kode;
  const bkdLast = D.bkd.ringkas[D.bkd.ringkas.length - 1].semester;
  const drawFak = () => {
    const r = FS.find((x) => x.kode === selFak);
    const bk = D.bkd.fakultas.find((x) => x.semester === bkdLast && x.fakultas === r.kode);
    $('fak-detail').replaceChildren(
      el('div', { class: 'card-head' }, el('h2', {}, r.nama), el('span', { class: 'tag' }, r.kode)),
      el('p', { class: 'detail-sub' }, `${nf(r.dosen)} dosen tetap · ${r.tb} sedang tugas belajar`),
      el('div', { class: 'mini-grid' },
        el('div', { class: 'mini' }, el('b', {}, pf(r.doktor_pct)), el('span', {}, `doktor (${r.doktor} orang)`)),
        el('div', { class: 'mini' }, el('b', {}, pf(r.gblk_pct)), el('span', {}, `GB + LK (${r.gb + r.lk} orang)`)),
        el('div', { class: 'mini' }, el('b', {}, String(r.pensiun)), el('span', {}, 'pensiun Des 2026–2029')),
        el('div', { class: 'mini' }, el('b', {}, bk ? pf(pc(bk.memenuhi, bk.dosen)) : '–'), el('span', {}, `memenuhi BKD ${bkdLast}`)),
      ),
      el('div', { class: 'chart-box' }, el('canvas', { id: 'ch-fak-detail' })),
      el('p', { class: 'note' }, `Calon Guru Besar: ${r.lk_s3} Lektor Kepala bergelar doktor. Calon Lektor Kepala: ${r.l_s3} Lektor bergelar doktor.`),
    );
    chart('ch-fak-detail', () => ({
      type: 'doughnut',
      data: { labels: JAB.map(([, n]) => n), datasets: [{ data: JAB.map(([k]) => r[k]), backgroundColor: JAB.map(([, , c]) => css(c)), borderColor: css('--panel'), borderWidth: 2 }] },
      options: { cutout: '64%', plugins: { legend: { position: 'bottom' }, centerText: { text: nf(r.dosen), sub: 'dosen', size: 18 }, tooltip: { callbacks: { label: (c) => `${c.label}: ${c.raw} (${pf(pc(c.raw, r.dosen))})` } } } },
    }));
    drawFakTable();
    if (charts['ch-fakultas']) render('ch-fakultas');
  };
  const drawFakTable = () => table('tbl-fakultas', [
    { label: 'Fakultas', key: 'kode', render: (r) => el('span', {}, el('b', {}, r.kode), el('span', { class: 'muted' }, ` ${r.nama.replace('Fakultas ', '')}`)) },
    { label: 'Dosen tetap', key: 'dosen', align: 'r', render: (r) => nf(r.dosen) },
    { label: 'Bergelar doktor', key: 'doktor_pct', render: (r) => el('div', { class: 'barcell' }, pf(r.doktor_pct), bar(r.doktor_pct, 100, [[50, '']], r.doktor_pct >= 50 ? '' : 'warn')) },
    { label: 'GB + LK', key: 'gblk_pct', render: (r) => el('div', { class: 'barcell' }, pf(r.gblk_pct), bar(r.gblk_pct, 100, [[30, '']], r.gblk_pct >= 30 ? '' : 'warn')) },
    { label: 'Guru Besar', key: 'gb', align: 'r' },
    { label: 'Lektor Kepala', key: 'lk', align: 'r' },
    { label: 'Belum memiliki jabatan', key: 'tanpa', align: 'r' },
    { label: 'Tugas belajar', key: 'tb', align: 'r' },
    { label: 'Pensiun ≤ 2029', key: 'pensiun', align: 'r' },
  ], FS, { sortKey: 'dosen', onRow: (r) => { selFak = r.kode; drawFak(); location.hash = 'fakultas/perbandingan'; }, selected: (r) => r.kode === selFak,
    total: ['UNJ', nf(K.dosen), pf(K.doktor_pct), pf(K.gblk_pct), String(K.gb), String(K.lk), String(K.tanpa_jabatan), String(FS.reduce((a, r) => a + r.tb, 0)), String(FS.reduce((a, r) => a + r.pensiun, 0))] });
  chart('ch-fakultas', () => ({
    type: 'bar',
    data: { labels: FS.map((r) => r.kode), datasets: [
      { label: 'Bergelar doktor', data: FS.map((r) => +r.doktor_pct.toFixed(1)), backgroundColor: FS.map((r) => (r.kode === selFak ? css('--c1') : css('--c3'))), borderRadius: 4 },
      { label: 'GB + LK', data: FS.map((r) => +r.gblk_pct.toFixed(1)), backgroundColor: FS.map((r) => (r.kode === selFak ? css('--c-accent') : css('--c4'))), borderRadius: 4 },
    ] },
    options: {
      onClick: (_e, els) => { if (els.length) { selFak = FS[els[0].index].kode; drawFak(); } },
      onHover: (e, els) => { e.native.target.style.cursor = els.length ? 'pointer' : 'default'; },
      plugins: { legend: { position: 'bottom' }, tooltip: { mode: 'index', intersect: false, callbacks: { title: (it) => FS[it[0].dataIndex].nama, label: (c) => `${c.dataset.label}: ${pf(c.raw)}` } },
        refLines: { lines: [{ axis: 'y', value: 50, label: 'Doktor unggul 50%', side: 'left', color: css('--c1') }, { axis: 'y', value: 30, label: 'GB + LK unggul 30%', side: 'left', color: css('--c-accent') }] } },
      scales: { x: { grid: { display: false } }, y: pctAxis(0, 100) },
    },
  }));
  drawFak();

  /* Peta kinerja fakultas (heatmap) */
  const bkdF = Object.fromEntries(D.bkd.fakultas.filter((x) => x.semester === bkdLast).map((x) => [x.fakultas, pc(x.memenuhi, x.dosen)]));
  const HM = [
    { k: 'doktor_pct', l: 'Doktor', f: pf, good: 1, lo: 20, hi: 55, ref: 'unggul ≥ 50%' },
    { k: 'gblk_pct', l: 'GB + LK', f: pf, good: 1, lo: 15, hi: 50, ref: 'unggul ≥ 30%' },
    { k: 'ja_pct', l: 'Memiliki jabatan', f: pf, good: 1, lo: 70, hi: 100, ref: 'syarat ≥ 90%' },
    { k: 'bkd_pct', l: 'Memenuhi BKD', f: pf, good: 1, lo: 94, hi: 100, ref: bkdLast },
    { k: 'pens_pct', l: 'Pensiun ≤ 2029', f: pf, good: -1, lo: 0, hi: 10, ref: 'porsi dosen' },
    { k: 'tb', l: 'Tugas belajar', f: nf, good: 1, lo: 0, hi: 6, ref: 'orang' },
  ];
  const HR = FS.map((r) => ({ ...r, ja_pct: pc(r.dosen - r.tanpa, r.dosen), bkd_pct: bkdF[r.kode] ?? null, pens_pct: pc(r.pensiun, r.dosen) }));
  const heat = $('heatmap');
  heat.replaceChildren(
    el('div', { class: 'hm-row hm-head' }, el('span', {}, 'Fakultas'), ...HM.map((m) => el('span', {}, m.l, el('small', {}, m.ref)))),
    ...HR.map((r) => el('div', { class: 'hm-row', onclick: () => { selFak = r.kode; drawFak(); location.hash = 'fakultas/perbandingan'; } },
      el('span', { class: 'hm-name' }, el('b', {}, r.kode), el('small', {}, r.nama.replace('Fakultas ', ''))),
      ...HM.map((m) => {
        if (r[m.k] == null) return el('span', { class: 'hm-cell', style: '--a:0%;--hc:var(--c1)', title: `${r.kode} · ${m.l}: tidak dihitung terpisah` }, '–');
        const t = Math.max(0, Math.min(1, (r[m.k] - m.lo) / (m.hi - m.lo)));
        const v = m.good > 0 ? t : 1 - t;
        const base = m.good > 0 ? '--c1' : '--c-accent';
        const strength = m.good > 0 ? v : t;
        return el('span', { class: 'hm-cell', style: `--a:${Math.round(8 + strength * 62)}%;--hc:var(${base})`, title: `${r.kode} · ${m.l}: ${m.f(r[m.k])}` }, m.f(r[m.k]));
      }))),
  );

  /* =================== 5. Jabatan =================== */
  let pembagi = 'semua';
  const jv = (r) => (pembagi === 'np' ? r.np : { gb: r.gb, lk: r.lk, l: r.l, aa: r.aa, tanpa: r.tanpa });
  const drawJab = () => {
    const V = pembagi === 'np' ? D.jabatan.tanpa_pppk : D.jabatan.semua;
    $('gblk').replaceChildren(
      el('div', { class: 'mini' }, el('b', {}, pf(pc(V.gb + V.lk, jt(V)), 2)), el('span', {}, `GB + LK · ${nf(V.gb + V.lk)} dari ${nf(jt(V))} · unggul ≥ 30%`)),
      el('div', { class: 'mini' }, el('b', {}, pf(pc(jt(V) - V.tanpa, jt(V)))), el('span', {}, `memiliki jabatan akademik · syarat ≥ 90%`)),
    );
    table('tbl-jab-fak', [
      { label: 'Fakultas', key: 'kode', render: (r) => el('b', {}, r.kode) },
      { label: 'Dosen', key: 'n', align: 'r', sort: (r) => jt(jv(r)), render: (r) => nf(jt(jv(r))) },
      ...JAB.map(([k, n]) => ({ label: n, key: k, align: 'r', sort: (r) => pc(jv(r)[k], jt(jv(r))), render: (r) => pf(pc(jv(r)[k], jt(jv(r)))) })),
      { label: 'GB + LK', key: 'gblk', align: 'r', sort: (r) => pc(jv(r).gb + jv(r).lk, jt(jv(r))), render: (r) => el('b', {}, pf(pc(jv(r).gb + jv(r).lk, jt(jv(r))))) },
    ], FS, { sortKey: 'gblk' });
    render('ch-jabatan');
    render('ch-jab-fak');
  };
  builders['ch-jabatan'] = () => {
    const V = pembagi === 'np' ? D.jabatan.tanpa_pppk : D.jabatan.semua;
    return {
      type: 'doughnut',
      data: { labels: JAB.map(([, n]) => n), datasets: [{ data: JAB.map(([k]) => V[k]), backgroundColor: JAB.map(([, , c]) => css(c)), borderColor: css('--panel'), borderWidth: 3 }] },
      options: { cutout: '64%', plugins: { legend: { position: 'right' }, centerText: { text: nf(jt(V)), sub: 'dosen tetap' }, tooltip: { callbacks: { label: (c) => `${c.label}: ${nf(c.raw)} (${pf(pc(c.raw, jt(V)))})` } } } },
    };
  };
  builders['ch-jab-fak'] = () => ({
    type: 'bar',
    data: { labels: FS.map((r) => r.kode), datasets: JAB.map(([k, n, c]) => ({ label: n, data: FS.map((r) => +pc(jv(r)[k], jt(jv(r))).toFixed(1)), backgroundColor: css(c), stack: 's' })) },
    options: { indexAxis: 'y', plugins: { legend: { position: 'bottom' }, tooltip: { mode: 'index', intersect: false, callbacks: { label: (c) => `${c.dataset.label}: ${pf(c.raw)}` } } },
      scales: { x: { ...pctAxis(), stacked: true }, y: { stacked: true, grid: { display: false } } } },
  });
  seg('seg-pembagi', [['semua', 'Semua dosen'], ['np', 'Tanpa PPPK']], (v) => { pembagi = v; drawJab(); });
  drawJab();

  /* =================== 6. Program doktor =================== */
  const DK = D.doktor.map((r) => ({ ...r, nama: `S3 ${r.prodi}`, pct: pc(r.guru_besar, r.dosen_tetap) }));
  $('doktor-kpis').replaceChildren(
    el('div', { class: 'mini' }, el('b', {}, `${DK.filter((r) => r.guru_besar >= 2).length}/${DK.length}`), el('span', {}, 'program memiliki minimal 2 GB')),
    el('div', { class: 'mini' }, el('b', {}, `${DK.filter((r) => r.pct >= 50).length}/${DK.length}`), el('span', {}, 'program dengan porsi GB ≥ 50%')),
  );
  table('tbl-doktor', [
    { label: 'Program doktor', key: 'nama' }, { label: 'Dosen', key: 'dosen_tetap', align: 'r' }, { label: 'GB', key: 'guru_besar', align: 'r' },
    { label: 'Porsi GB', key: 'pct', align: 'r', render: (r) => el('span', { class: 'pill ' + (r.pct >= 50 ? 'ok' : 'bad') }, pf(r.pct)) },
  ], DK, { sortKey: 'pct', sortDir: 1 });
  chart('ch-doktor', () => {
    const rs = [...DK].sort((a, b) => b.pct - a.pct);
    return {
      type: 'bar',
      data: { labels: rs.map((r) => wrap(r.prodi, 28)), datasets: [{ label: 'Porsi Guru Besar', data: rs.map((r) => +r.pct.toFixed(1)), backgroundColor: barGrads(rs.map((r) => (r.pct >= 50 ? css('--c1') : css('--warn')))), borderRadius: 6 }] },
      options: { indexAxis: 'y', layout: { padding: { right: 48, top: 18 } }, plugins: { legend: { display: false }, valueLabels: { enabled: true, format: (v) => pf(v) }, tooltip: { callbacks: { label: (c) => `${pf(c.raw)} · ${rs[c.dataIndex].guru_besar} GB dari ${rs[c.dataIndex].dosen_tetap} dosen` } },
        refLines: { lines: [{ axis: 'x', value: 50, label: '50%', color: css('--ink') }] } },
        scales: { x: pctAxis(), y: { grid: { display: false }, ticks: { autoSkip: false } } } },
    };
  });

  /* =================== 7. BKD =================== */
  const R = D.bkd.ringkas;
  const sel = $('sel-sem');
  sel.replaceChildren(...R.map((r) => el('option', { value: r.semester }, `Semester ${r.semester}`)));
  sel.value = R[R.length - 1].semester;
  const drawSem = () => {
    const s = sel.value; const r = R.find((x) => x.semester === s);
    $('bkd-kpis').replaceChildren(
      el('div', { class: 'mini' }, el('b', {}, pf(pc(r.memenuhi, r.dosen))), el('span', {}, `${nf(r.memenuhi)} dari ${nf(r.dosen)} dosen memenuhi BKD`)),
      el('div', { class: 'mini' }, el('b', {}, nf(r.tidak_memenuhi)), el('span', {}, 'dosen tidak memenuhi')),
      el('div', { class: 'mini' }, el('b', {}, pf(pc(r.profesor_kk, r.profesor))), el('span', {}, `kewajiban khusus profesor (${r.profesor_kk} dari ${r.profesor})`)),
    );
    const sb = D.bkd.sebab.filter((x) => x.semester === s).sort((a, b) => a.urut - b.urut);
    table('tbl-bkd-sebab', [{ label: 'Sebab', key: 'sebab' }, { label: 'Dosen', key: 'jumlah', align: 'r' }], sb.length ? sb : [{ sebab: 'Tidak ada dosen yang tidak memenuhi', jumlah: 0 }]);
    render('ch-bkd'); render('ch-bkd-fak'); render('ch-bkd-komp');
  };
  builders['ch-bkd'] = () => ({
    type: 'line',
    data: { labels: R.map((r) => r.semester.replace('/20', '/')), datasets: [{ label: 'Memenuhi BKD', data: R.map((r) => +pc(r.memenuhi, r.dosen).toFixed(1)), borderColor: css('--c1'), backgroundColor: grad(css('--c1'), .28, 0),
      pointRadius: R.map((r) => (r.semester === sel.value ? 8 : 5)), pointBackgroundColor: R.map((r) => (r.semester === sel.value ? css('--c-accent') : css('--panel'))), pointBorderColor: css('--c1'), pointBorderWidth: 2, tension: .35, fill: true }] },
    options: { onClick: (_e, els) => { if (els.length) { sel.value = R[els[0].index].semester; drawSem(); } },
      onHover: (e, els) => { e.native.target.style.cursor = els.length ? 'pointer' : 'default'; },
      plugins: { legend: { display: false }, valueLabels: { enabled: true, format: (v) => pf(v) }, tooltip: { callbacks: { label: (c) => `Memenuhi ${pf(c.raw)} (${nf(R[c.dataIndex].memenuhi)} dari ${nf(R[c.dataIndex].dosen)})` } } },
      layout: { padding: { top: 22 } }, scales: { x: { offset: true, grid: { display: false } }, y: pctAxis(84, 100) } },
  });
  builders['ch-bkd-fak'] = () => {
    const rs = D.bkd.fakultas.filter((x) => x.semester === sel.value && x.fakultas !== 'Tidak terpetakan').map((x) => ({ ...x, p: pc(x.memenuhi, x.dosen) })).sort((a, b) => b.p - a.p);
    return {
      type: 'line',
      data: { labels: rs.map((x) => x.fakultas), datasets: [{ label: 'Memenuhi', data: rs.map((x) => +x.p.toFixed(1)), showLine: false, pointRadius: 8, pointHoverRadius: 10, pointBackgroundColor: rs.map((x) => (x.p >= 97 ? css('--s1') : css('--warn'))), pointBorderColor: css('--panel'), pointBorderWidth: 2 }] },
      options: { indexAxis: 'y', layout: { padding: { right: 56 } }, plugins: { legend: { display: false }, ptLabels: { labels: rs.map((x) => pf(x.p)) }, tooltip: { callbacks: { label: (c) => `${pf(c.raw)} · ${rs[c.dataIndex].tidak_memenuhi} tidak memenuhi dari ${rs[c.dataIndex].dosen}` } } },
        clip: false, scales: { x: pctAxis(80, 100), y: { offset: true, grid: { color: css('--line') } } } },
    };
  };
  builders['ch-bkd-komp'] = () => {
    const rs = D.bkd.komposisi.filter((x) => x.semester === sel.value);
    const parts = [['Pendidikan', 'pendidikan', '--c1'], ['Penelitian', 'penelitian', '--c-accent'], ['Pengabdian', 'pengabdian', '--c3'], ['Penunjang', 'penunjang', '--c5']];
    return {
      type: 'bar',
      data: { labels: rs.map((x) => x.kelompok.replace('Dosen dengan tugas tambahan', 'Tugas tambahan').replace('Dosen tanpa tugas tambahan', 'Tanpa tugas tambahan').replace('Seluruh dosen yang dinilai', 'Seluruh dosen')),
        datasets: parts.map(([l, k, c]) => ({ label: l, data: rs.map((x) => x[k]), backgroundColor: css(c), stack: 's' })) },
      options: { indexAxis: 'y', plugins: { legend: { position: 'bottom' }, tooltip: { mode: 'index', intersect: false, callbacks: { label: (c) => `${c.dataset.label}: ${String(c.raw).replace('.', ',')} SKS`, footer: (it) => `Dosen: ${nf(rs[it[0].dataIndex].dosen)}` } } },
        scales: { x: { stacked: true, title: { display: true, text: 'Median SKS' } }, y: { stacked: true, grid: { display: false } } } },
    };
  };
  sel.addEventListener('change', drawSem);
  drawSem();

  /* =================== 8. Tendik =================== */
  const T = D.tendik;
  const tg = (kel) => T.filter((r) => r.kelompok === kel && r.jumlah > 0).sort((a, b) => a.urut - b.urut);
  const tn = tg('Pendidikan').reduce((a, r) => a + r.jumlah, 0);
  $('tendik-kpis').replaceChildren(...[
    ['Tenaga kependidikan', nf(K.tendik), 'tetap dan tidak tetap', 'mute'],
    ['Berkualifikasi S1', pf(K.tendik_s1_pct), 'target Renstra 2026: 49%', K.tendik_s1_pct >= 49 ? 'ok' : 'warn'],
    ['Berkualifikasi S2 ke atas', pf(K.tendik_s2_pct), 'target Renstra 2026: 8%', K.tendik_s2_pct >= 8 ? 'ok' : 'warn'],
    ['Jabatan fungsional tertentu', pf(pc(K.tendik_jft, tn)), `${K.tendik_jft} orang`, 'mute'],
  ].map(([l, v, s, t]) => el('button', { type: 'button', class: 'kpi', onclick: () => { location.hash = 'tendik/perubahan'; } },
    el('span', { class: 'kpi-top' }, el('span', { class: 'kpi-label' }, l), el('i', { class: `dot ${t}` })), el('span', { class: 'kpi-num' }, v), el('span', { class: 'kpi-sub' }, s))));
  const donut = (id, kel) => chart(id, () => {
    const rs = tg(kel);
    const pal = ['--s2', '--c3', '--s3'];
    return {
      type: 'doughnut',
      data: { labels: rs.map((r) => r.kategori), datasets: [{ data: rs.map((r) => r.jumlah), backgroundColor: rs.map((_, i) => css(pal[i % pal.length])), borderColor: css('--panel'), borderWidth: 2 }] },
      options: { cutout: '64%', plugins: { legend: { position: 'bottom' }, centerText: { text: nf(tn), sub: 'tendik' }, tooltip: { callbacks: { label: (c) => `${c.label}: ${nf(c.raw)} (${pf(pc(c.raw, tn))})` } } } },
    };
  });
  const hbar = (id, kel) => chart(id, () => {
    const rs = [...tg(kel)].sort((a, b) => b.jumlah - a.jumlah);
    return {
      type: 'bar', data: { labels: rs.map((r) => wrap(r.kategori, 13)), datasets: [{ label: 'Tendik', data: rs.map((r) => r.jumlah), backgroundColor: css('--c2'), borderRadius: 4, maxBarThickness: 22 }] },
      options: { indexAxis: 'y', layout: { padding: { right: 84 } }, plugins: { legend: { display: false }, valueLabels: { enabled: true, format: (v) => `${nf(v)} (${pf(pc(v, tn))})` }, tooltip: { callbacks: { label: (c) => `${nf(c.raw)} tendik (${pf(pc(c.raw, tn))})` } } }, scales: { x: { display: false }, y: { grid: { display: false }, ticks: { autoSkip: false } } } },
    };
  });
  hbar('ch-t-pend', 'Pendidikan');
  hbar('ch-t-status', 'Status');
  donut('ch-t-jab', 'Jabatan');

  /* =================== 10. Kecukupan dosen prodi =================== */
  const PR = D.prodi.map((r) => ({ ...r, ja_pct: pc(r.ja, r.dosen), status: r.dosen < 5 ? 'Belum memenuhi' : r.dosen === 5 ? 'Rentan' : 'Memenuhi' }));
  const JEN = ['D4', 'S1', 'Profesi', 'S2', 'S3'];
  const nOk = PR.filter((r) => r.dosen >= 5).length;
  const nRentan = PR.filter((r) => r.dosen === 5).length;
  $('prodi-kpis').replaceChildren(...[
    ['Program studi', nf(PR.length), `${JEN.map((j) => `${j} ${PR.filter((r) => r.jenjang === j).length}`).join(' · ')}`, 'mute'],
    ['Memenuhi minimal 5 dosen', `${nOk}/${PR.length}`, `${PR.length - nOk} prodi di bawah 5 dosen tetap`, nOk === PR.length ? 'ok' : 'warn'],
    ['Tepat 5 dosen', nf(nRentan), 'rentan bila ada pensiun atau mutasi', 'warn'],
    ['Rata-rata per prodi', (PR.reduce((a, r) => a + r.dosen, 0) / PR.length).toFixed(1).replace('.', ','), 'dosen tetap per program studi', 'mute'],
  ].map(([l, v, sub, t]) => el('div', { class: 'kpi static' }, el('span', { class: 'kpi-top' }, el('span', { class: 'kpi-label' }, l), el('i', { class: `dot ${t}` })), el('span', { class: 'kpi-num' }, v), el('span', { class: 'kpi-sub' }, sub))));
  const BINS = [['1–4', 1, 4], ['5', 5, 5], ['6–9', 6, 9], ['10–14', 10, 14], ['15–19', 15, 19], ['20+', 20, 999]];
  chart('ch-prodi-dist', () => ({
    type: 'bar',
    data: { labels: BINS.map((b) => `${b[0]} dosen`), datasets: [{ label: 'Program studi', data: BINS.map(([, a, b]) => PR.filter((r) => r.dosen >= a && r.dosen <= b).length),
      backgroundColor: barGrads(BINS.map((_, i) => (i === 0 ? css('--bad') : i === 1 ? css('--warn') : css('--c1')))), borderRadius: 8, maxBarThickness: 64 }] },
    options: { layout: { padding: { top: 20 } }, plugins: { legend: { display: false }, valueLabels: { enabled: true }, tooltip: { callbacks: { label: (c) => `${c.raw} program studi` } } }, scales: { x: { grid: { display: false } }, y: { ticks: { precision: 0 } } } },
  }));
  chart('ch-prodi-jenjang', () => ({
    type: 'bar',
    data: { labels: JEN, datasets: [['Memenuhi (6+)', (r) => r.dosen >= 6, '--c1'], ['Rentan (5)', (r) => r.dosen === 5, '--warn'], ['Belum (<5)', (r) => r.dosen < 5, '--bad']]
      .map(([l, f, c]) => ({ label: l, data: JEN.map((j) => PR.filter((r) => r.jenjang === j && f(r)).length), backgroundColor: css(c), stack: 's', borderRadius: 3 })) },
    options: { plugins: { legend: { position: 'bottom' }, tooltip: { mode: 'index', intersect: false } }, scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, ticks: { precision: 0 } } } },
  }));
  const fill = (id, label, vals) => $(id).replaceChildren(el('option', { value: '' }, label), ...vals.map((v) => el('option', { value: v }, v)));
  fill('f-jenjang', 'Semua jenjang', JEN);
  fill('f-fak', 'Semua fakultas', [...new Set(PR.map((r) => r.fakultas))].sort());
  fill('f-status', 'Semua status', ['Memenuhi', 'Rentan', 'Belum memenuhi']);
  const drawProdi = () => {
    const q = $('q-prodi').value.trim().toLowerCase();
    const fj = $('f-jenjang').value; const ff = $('f-fak').value; const fs = $('f-status').value;
    const rs = PR.filter((r) => (!q || r.prodi.toLowerCase().includes(q)) && (!fj || r.jenjang === fj) && (!ff || r.fakultas === ff) && (!fs || r.status === fs));
    $('prodi-count').textContent = `${rs.length} dari ${PR.length} program studi`;
    table('tbl-prodi', [
      { label: 'Program studi', key: 'prodi', render: (r) => el('b', {}, r.prodi) },
      { label: 'Jenjang', key: 'jenjang' }, { label: 'Fakultas', key: 'fakultas' },
      { label: 'Dosen tetap', key: 'dosen', align: 'r' }, { label: 'Guru Besar', key: 'gb', align: 'r' }, { label: 'Lektor Kepala', key: 'lk', align: 'r' },
      { label: 'Memiliki jabatan', key: 'ja_pct', align: 'r', render: (r) => pf(r.ja_pct) },
      { label: 'Status', key: 'status', sort: (r) => r.dosen, render: (r) => el('span', { class: `pill ${r.status === 'Memenuhi' ? 'ok' : r.status === 'Rentan' ? 'warn' : 'bad'}` }, r.status) },
    ], rs, { sortKey: 'dosen', sortDir: 1 });
  };
  ['q-prodi', 'f-jenjang', 'f-fak', 'f-status'].forEach((id) => $(id).addEventListener('input', drawProdi));
  drawProdi();

  /* =================== 11. Demografi & regenerasi =================== */
  const G = D.regenerasi;
  const P0 = G.pipeline;
  const pensDosen = D.pensiun.reduce((a, r) => a + r.dosen, 0);
  const pensTendik = D.pensiun.reduce((a, r) => a + r.tendik_tetap, 0);
  $('regen-kpis').replaceChildren(...[
    ['Dosen pensiun Des 2026–2029', nf(pensDosen), `${D.pensiun.reduce((a, r) => a + r.guru_besar, 0)} di antaranya Guru Besar`, 'warn'],
    ['Tendik tetap pensiun', nf(pensTendik), 'Des 2026 sampai 2029', 'warn'],
    ['Calon Guru Besar', nf(P0.lk_s3), 'Lektor Kepala bergelar doktor', 'ok'],
    ['Dosen belum doktor di bawah 50 tahun', nf(D.analisis.calon[0].calon), 'sasaran program studi lanjut S3', 'mute'],
  ].map(([l, v, sub, t]) => el('div', { class: 'kpi static' }, el('span', { class: 'kpi-top' }, el('span', { class: 'kpi-label' }, l), el('i', { class: `dot ${t}` })), el('span', { class: 'kpi-num' }, v), el('span', { class: 'kpi-sub' }, sub))));
  const pmax = Math.max(P0.gb, P0.lk, P0.l, P0.aa, P0.tp);
  const prow = (nama, n, cand, candLbl, color) => el('div', { class: 'pipe-row' },
    el('b', {}, nama, cand != null ? el('small', {}, `${nf(cand)} ${candLbl}`) : null),
    el('div', { class: 'pipe-bar', title: `${nama}: ${nf(n)}` }, el('span', { style: `width:${(n / pmax) * 100}%;background:var(${color})` }), cand != null ? el('em', { style: `width:${(cand / pmax) * 100}%` }) : null),
    el('div', { class: 'pipe-val' }, nf(n), el('small', {}, pf(pc(n, K.dosen)))));
  $('pipeline').replaceChildren(
    prow('Guru Besar', P0.gb, null, '', '--c1'),
    prow('Lektor Kepala', P0.lk, P0.lk_s3, 'bergelar doktor, calon GB', '--c2'),
    prow('Lektor', P0.l, P0.l_s3, 'bergelar doktor, calon LK', '--c3'),
    prow('Asisten Ahli', P0.aa, null, '', '--c4'),
    prow('Belum memiliki jabatan', P0.tp, null, '', '--c5'),
    el('div', { class: 'pipe-legend' }, el('span', {}, el('i', { style: 'background:var(--c2)' }), 'Jumlah pada jenjang'), el('span', {}, el('i', { style: 'background:var(--c-accent)' }), 'Calon kenaikan')),
  );
  chart('ch-pensiun-fak', () => {
    const rs = [...FS].sort((a, b) => b.pensiun - a.pensiun);
    return { type: 'bar', data: { labels: rs.map((r) => r.kode), datasets: [{ label: 'Pensiun', data: rs.map((r) => r.pensiun), backgroundColor: barGrad(css('--c-accent')), borderRadius: 6 }] },
      options: { indexAxis: 'y', layout: { padding: { right: 28 } }, plugins: { legend: { display: false }, valueLabels: { enabled: true, zero: true }, tooltip: { callbacks: { title: (it) => rs[it[0].dataIndex].nama, label: (c) => `${c.raw} dosen pensiun (${pf(pc(c.raw, rs[c.dataIndex].dosen))} dari dosen fakultas)` } } },
        scales: { x: { ticks: { precision: 0 } }, y: { grid: { display: false } } } } };
  });
  const AGE = ['--c4', '--c3', '--c2', '--c1', '--c-accent']; /* makin tua makin pekat; emas = mendekati atau mencapai usia pensiun */
  const ageChart = (id, rows, unit) => chart(id, () => ({
    type: 'bar', data: { labels: rows.map((r) => r.kelompok), datasets: [{ label: unit, data: rows.map((r) => r.jumlah), backgroundColor: barGrads(AGE.map((v) => css(v))), borderRadius: 8, maxBarThickness: 70 }] },
    options: { layout: { padding: { top: 20 } }, plugins: { legend: { display: false }, valueLabels: { enabled: true }, tooltip: { callbacks: { label: (c) => `${nf(c.raw)} ${unit} (${pf(pc(c.raw, rows.reduce((a, r) => a + r.jumlah, 0)))})` } } }, scales: { x: { grid: { display: false }, title: { display: true, text: 'Usia (tahun)' } }, y: { ticks: { precision: 0 } } } },
  }));
  ageChart('ch-usia', G.usia, 'dosen');
  ageChart('ch-t-usia', G.t_usia, 'tendik');
  chart('ch-status-dosen', () => ({
    type: 'doughnut', data: { labels: G.status.map((r) => r.status), datasets: [{ data: G.status.map((r) => r.jumlah), backgroundColor: [css('--c1'), css('--c-accent'), css('--c3')], borderColor: css('--panel'), borderWidth: 3 }] },
    options: { cutout: '64%', plugins: { legend: { position: 'right' }, centerText: { text: nf(K.dosen), sub: 'dosen tetap' }, tooltip: { callbacks: { label: (c) => `${c.label}: ${nf(c.raw)} (${pf(pc(c.raw, K.dosen))})` } } } },
  }));
  chart('ch-jft-jenis', () => ({
    type: 'bar', data: { labels: G.t_jft_jenis.map((r) => wrap(r.jenis, 24)), datasets: [{ label: 'Tendik', data: G.t_jft_jenis.map((r) => r.jumlah), backgroundColor: barGrad(css('--c2')), borderRadius: 6 }] },
    options: { indexAxis: 'y', layout: { padding: { right: 28 } }, plugins: { legend: { display: false }, valueLabels: { enabled: true } }, scales: { x: { ticks: { precision: 0 } }, y: { grid: { display: false }, ticks: { autoSkip: false } } } },
  }));

  /* =================== 12. Rencana pengembangan =================== */
  const RT = D.rencana.target;
  const capOf = Object.fromEntries(D.renstra.map((r) => [r.kunci, r.capaian]));
  const selT = $('sel-target');
  selT.replaceChildren(...RT.map((r) => el('option', { value: r.kunci }, r.indikator)));
  const YRS = ['2026', '2027', '2028', '2029'];
  builders['ch-target'] = () => {
    const r = RT.find((x) => x.kunci === selT.value);
    const cap = capOf[r.kunci];
    const vals = YRS.map((y) => r.target[y]);
    return {
      type: 'line',
      data: { labels: YRS, datasets: [{ label: 'Target Renstra', data: vals, borderColor: css('--c1'), backgroundColor: grad(css('--c1'), .3, 0), fill: true, tension: .25, pointRadius: 5, pointBackgroundColor: css('--panel'), pointBorderWidth: 2 }] },
      options: { layout: { padding: { top: 18 } }, plugins: { legend: { display: false }, valueLabels: { enabled: true, format: (v) => `${v}%` }, tooltip: { callbacks: { label: (c) => `Target ${c.label}: ${c.raw}%` } },
        refLines: { lines: cap != null ? [{ axis: 'y', value: cap, label: `Capaian saat ini ${pf(cap)}`, color: css('--c-accent') }] : [] } },
        scales: { x: { grid: { display: false } }, y: { min: 0, suggestedMax: Math.max(...vals, cap || 0) + 5, ticks: { callback: (v) => `${v}%` } } } },
    };
  };
  const drawTarget = () => {
    const r = RT.find((x) => x.kunci === selT.value);
    const cap = capOf[r.kunci];
    $('target-note').textContent = cap != null ? `Capaian saat ini ${pf(cap)}; target 2026 ${r.target['2026']}% dan 2029 ${r.target['2029']}%.` : `Capaian saat ini belum dihitung; target 2026 ${r.target['2026']}% dan 2029 ${r.target['2029']}%.`;
    render('ch-target');
  };
  selT.addEventListener('change', drawTarget);
  drawTarget();
  const tv = (r, y) => (r.kunci === 'rasio' ? `1:${r.target[y]}` : `${r.target[y]}%`);
  table('tbl-target', [
    { label: 'Indikator', key: 'indikator' },
    { label: 'Saat ini', align: 'r', render: (r) => (capOf[r.kunci] != null ? pf(capOf[r.kunci]) : '–') },
    { label: '2026', align: 'r', render: (r) => tv(r, '2026') }, { label: '2029', align: 'r', render: (r) => tv(r, '2029') },
  ], [...RT, { kunci: 'rasio', indikator: 'Rasio dosen : mahasiswa', target: D.rencana.rasio }]);
  /* =================== 13. Tata kelola =================== */
  const TK = D.tatakelola;
  $('akun-kpis').replaceChildren(...TK.akuntabilitas.map((r) => el('div', { class: 'kpi static' }, el('span', { class: 'kpi-top' }, el('span', { class: 'kpi-label' }, r.label), el('i', { class: 'dot ok' })), el('span', { class: 'kpi-num' }, r.nilai), el('span', { class: 'kpi-sub' }, 'Renstra UNJ 2025–2029'))));
  $('cycle').replaceChildren(...TK.ppepp.map((r) => el('li', {}, el('b', {}, r.tahap), el('span', {}, r.isi))));
  $('fungsi').replaceChildren(...TK.fungsi.map((r) => el('div', { class: 'fungsi-row' }, el('b', {}, r.fungsi), el('p', {}, r.isi), el('small', {}, r.dasar))));
  table('tbl-dokumen', [{ label: 'Dokumen', key: 'nama', render: (r) => el('b', {}, r.nama) }, { label: 'Jenis', key: 'jenis' }, { label: 'Keterangan', key: 'ket', render: (r) => el('span', { class: 'muted' }, r.ket) }], TK.dokumen);
  $('chips').replaceChildren(...TK.sistem.map((x) => el('span', {}, x)));

  /* ---------- Unduh tabel sebagai CSV ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-csv]');
    if (!b) return;
    const t = $(b.dataset.csv);
    const esc = (v) => `"${String(v).replace(/\s+/g, ' ').trim().replace(/"/g, '""')}"`;
    const lines = [...t.querySelectorAll('tr')].map((tr) => [...tr.children].map((c) => esc(c.textContent.replace(/[↑↓]/g, ''))).join(';'));
    const blob = new Blob(['﻿' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = el('a', { href: URL.createObjectURL(blob), download: `${b.dataset.name || 'tabel'}.csv` });
    document.body.append(a); a.click(); a.remove();
  });

  /* =================== 9. Sumber =================== */
  $('sources').replaceChildren(...D.meta.sumber.map((s) => el('li', {}, s)));

  /* =================== 14. Analisis =================== */
  const A = D.analisis;
  const AF = A.fakultas;
  const N = K.dosen;
  const txt = (id, ...kids) => $(id).replaceChildren(...kids);
  const B = (t) => el('b', {}, t);
  const sum = (a, f) => a.reduce((x, r) => x + f(r), 0);
  const noGrid = { grid: { display: false } };
  const pIdx = { mode: 'index', intersect: false };

  /* ----- Gender ----- */
  const JN = Object.fromEntries(JAB.map(([k, n]) => [k, n]));
  const JK = A.jk.filter((r) => r.jab !== 'tanpa');
  const jkP = sum(A.jk, (r) => r.p);
  txt('f-jk', 'Perempuan ', B(pf(pc(jkP, N))), ' dari dosen tetap, tetapi ', B(pf(pc(A.jk[0].p, A.jk[0].p + A.jk[0].l))), ' dari Guru Besar.');
  chart('ch-jk', () => ({
    type: 'bar',
    data: { labels: JK.map((r) => JN[r.jab]), datasets: [['Perempuan', 'p', '--s1'], ['Laki-laki', 'l', '--s3']].map(([l, k, c]) => ({ label: l, data: JK.map((r) => +pc(r[k], r.p + r.l).toFixed(1)), backgroundColor: css(c), stack: 's', borderColor: css('--panel'), borderWidth: { right: 2 }, maxBarThickness: 30 })) },
    options: { indexAxis: 'y', plugins: { legend: { position: 'bottom' }, refLines: { lines: [{ axis: 'x', value: 50, color: css('--ink') }] }, tooltip: { ...pIdx, callbacks: { label: (c) => `${c.dataset.label}: ${pf(c.raw)} (${nf(JK[c.dataIndex][c.datasetIndex ? 'l' : 'p'])} orang)` } } }, scales: { x: { ...pctAxis(), stacked: true }, y: { stacked: true, ...noGrid } } },
  }));

  /* ----- BKD: sebab per semester ----- */
  const SB = D.bkd.sebab; const sbSem = D.bkd.ringkas.map((r) => r.semester);
  const SBK = [
    ['Beban kerja kurang dari batas SKS', (x) => /kurang dari/.test(x), '--s1'],
    ['Kewajiban khusus tidak terpenuhi', (x) => /kewajiban/.test(x), '--s3'],
    ['Sebab lain', (x) => /Sebab lain/.test(x), '--s2'],
  ];
  const sbN = (f, s) => sum(SB.filter((r) => r.semester === s && f(r.sebab)), (r) => r.jumlah);
  const sbTot = sum(SB, (r) => r.jumlah); const sbKur = sum(sbSem, (s) => sbN(SBK[0][1], s));
  txt('f-sebab', B(`${sbKur} dari ${sbTot} kasus`), ' dalam enam semester terjadi karena beban kerja di bawah batas SKS. Penyebabnya lebih banyak pada pembagian tugas daripada mutu kerja.');
  chart('ch-sebab', () => ({
    type: 'bar',
    data: { labels: sbSem.map((s) => s.replace('/20', '/')), datasets: SBK.map(([l, f, c]) => ({ label: l, data: sbSem.map((s) => sbN(f, s)), backgroundColor: css(c), stack: 's', borderColor: css('--panel'), borderWidth: { top: 2 } })) },
    options: { plugins: { legend: { position: 'bottom' }, tooltip: pIdx }, scales: { x: { stacked: true, ...noGrid }, y: { stacked: true, ticks: { precision: 0 }, title: { display: true, text: 'Dosen' } } } },
  }));

  /* ----- Diagnostik: kesenjangan ----- */
  const gapChart = (id, key, fid, what) => {
    const rs = [...AF].sort((a, b) => a[key] - b[key]);
    const neg = rs.filter((r) => r[key] < 0); const tot = -sum(neg, (r) => r[key]); const two = neg.slice(0, 2);
    txt(fid, B(`${two.map((r) => r.kode).join(' dan ')}`), ` menyumbang ${nf(-sum(two, (r) => r[key]))} dari ${nf(tot)} ${what} yang kurang di ${neg.length} fakultas.`);
    chart(id, () => ({
      type: 'bar',
      data: { labels: rs.map((r) => r.kode), datasets: [{ label: 'Selisih', data: rs.map((r) => r[key]), backgroundColor: rs.map((r) => (r[key] < 0 ? css('--s4') : css('--s1'))), borderRadius: 4, maxBarThickness: 26 }] },
      options: { indexAxis: 'y', plugins: { legend: { display: false }, tooltip: { callbacks: { title: (it) => FS.find((f) => f.kode === it[0].label).nama, label: (c) => (c.raw < 0 ? `Kurang ${-c.raw} orang` : `Lebih ${c.raw} orang`) } } },
        scales: { x: { grace: '14%', grid: { color: (c) => (c.tick && c.tick.value === 0 ? css('--muted') : css('--line')) }, title: { display: true, text: 'Orang terhadap syarat unggul' } }, y: noGrid } },
      plugins: [{ id: 'gl', afterDatasetsDraw(ch) { const { ctx } = ch; ctx.save(); ctx.font = `600 11px ${css('--font')}`; ctx.fillStyle = css('--ink'); ctx.textBaseline = 'middle'; ch.getDatasetMeta(0).data.forEach((e, i) => { const v = rs[i][key]; ctx.textAlign = v < 0 ? 'right' : 'left'; ctx.fillText(v > 0 ? `+${v}` : String(v).replace('-', '−'), e.x + (v < 0 ? -6 : 6), e.y); }); ctx.restore(); } }],
    }));
  };
  gapChart('ch-gap-s3', 'gap_s3', 'f-gap-s3', 'doktor');
  gapChart('ch-gap-gblk', 'gap_gblk', 'f-gap-gblk', 'Guru Besar dan Lektor Kepala');

  /* ----- Diagnostik: akar masalah ----- */
  const U = A.usia; const mud = U.slice(0, 2); const tua = U.slice(2);
  const pM = pc(sum(mud, (r) => r.doktor), sum(mud, (r) => r.dosen)); const pT = pc(sum(tua, (r) => r.doktor), sum(tua, (r) => r.dosen));
  txt('f-s3-usia', 'Hanya ', B(pf(pM)), ` dosen di bawah 45 tahun bergelar doktor, dibanding ${pf(pT)} pada usia 45 ke atas. Kelompok muda ini ${pf(pc(sum(mud, (r) => r.dosen), N))} dari seluruh dosen.`);
  chart('ch-s3-usia', () => ({
    type: 'bar',
    data: { labels: U.map((r) => r.kelompok), datasets: [{ label: 'Doktor', data: U.map((r) => r.doktor), backgroundColor: css('--c1'), stack: 's' }, { label: 'Belum doktor', data: U.map((r) => r.dosen - r.doktor), backgroundColor: css('--c4'), stack: 's', borderRadius: 4 }] },
    options: { plugins: { legend: { position: 'bottom' }, tooltip: { ...pIdx, callbacks: { footer: (it) => `Porsi doktor: ${pf(pc(U[it[0].dataIndex].doktor, U[it[0].dataIndex].dosen))}` } } }, scales: { x: { stacked: true, ...noGrid, title: { display: true, text: 'Usia (tahun)' } }, y: { stacked: true, title: { display: true, text: 'Dosen' } } } },
  }));
  const MF = AF.filter((r) => r.kode !== 'SPs').map((r) => ({ ...r, dp: +pc(r.doktor, r.dosen).toFixed(1) }));
  const mSort = [...MF].sort((a, b) => b.muda - a.muda);
  txt('f-muda', 'Fakultas dengan dosen muda terbanyak, ', B(mSort[0].kode), ` dan ${mSort[1].kode}, punya porsi doktor ${pf(mSort[0].dp)} dan ${pf(mSort[1].dp)}. ${mSort[mSort.length - 1].kode} yang dosen mudanya paling sedikit mencapai ${pf(mSort[mSort.length - 1].dp)}.`);
  chart('ch-muda', () => ({
    type: 'bubble',
    data: { datasets: [{ label: 'Fakultas', data: MF.map((r) => ({ x: r.muda, y: r.dp, r: Math.max(6, Math.sqrt(r.dosen) * 0.95) })), backgroundColor: rgba(css('--s1'), .55), borderColor: css('--s1'), borderWidth: 1.5 }] },
    options: { layout: { padding: { right: 30 } }, plugins: { legend: { display: false }, ptLabels: { labels: MF.map((r) => r.kode) }, tooltip: { callbacks: { label: (c) => `${MF[c.dataIndex].kode}: ${pf(c.raw.x)} di bawah 35 tahun, ${pf(c.raw.y)} doktor, ${MF[c.dataIndex].dosen} dosen` } } },
      scales: { x: { min: 10, max: 45, ticks: { callback: (v) => `${v}%` }, title: { display: true, text: 'Dosen di bawah 35 tahun' } }, y: { min: 10, max: 60, ticks: { callback: (v) => `${v}%` }, title: { display: true, text: 'Bergelar doktor' } } } },
  }));
  const uMax = Math.max(...U.flatMap((r) => JAB.map(([k]) => r[k])));
  const aaM = sum(mud, (r) => r.aa); const lU = sum(tua, (r) => r.l + r.aa);
  txt('f-hm-usia', B(nf(aaM)), ` Asisten Ahli berusia di bawah 45 tahun menjadi basis yang besar. Di sisi lain, `, B(nf(lU)), ' dosen berusia 45 tahun ke atas masih di jenjang Asisten Ahli atau Lektor.');
  $('hm-usia').replaceChildren(
    el('div', { class: 'hm-row hm-head' }, el('span', {}, 'Usia (tahun)'), ...JAB.map(([, n]) => el('span', {}, n)), el('span', {}, 'Jumlah')),
    ...U.map((r) => el('div', { class: 'hm-row' }, el('span', { class: 'hm-name' }, el('b', {}, r.kelompok)),
      ...JAB.map(([k, n]) => el('span', { class: `hm-cell${r[k] / uMax > .55 ? ' hi' : ''}`, style: `--a:${r[k] ? Math.round(8 + (r[k] / uMax) * 80) : 0}%;--hc:var(--c1)`, title: `${n}, usia ${r.kelompok}: ${r[k]} dosen` }, nf(r[k]))), el('span', { class: 'hm-cell tot' }, nf(r.dosen)))),
  );

  /* ----- Diagnostik: kenaikan jabatan ----- */
  const TM = A.tmt; const LJ = A.laju;
  const gbTop = [...TM].sort((a, b) => b.gb - a.gb)[0]; const gbNow = TM[TM.length - 1];
  txt('f-tmt', 'Guru Besar baru memuncak pada ', B(`${gbTop.tahun} (${gbTop.gb} orang)`), `, lalu turun menjadi ${gbNow.gb} orang pada ${gbNow.tahun}. Rata-rata 2024–2026: ${LJ.gb} Guru Besar dan ${LJ.lk} Lektor Kepala per tahun.`);
  chart('ch-tmt', () => ({
    type: 'bar',
    data: { labels: TM.map((r) => r.tahun), datasets: [{ label: 'Guru Besar', data: TM.map((r) => r.gb), backgroundColor: css('--s2'), borderRadius: 4 }, { label: 'Lektor Kepala', data: TM.map((r) => r.lk), backgroundColor: css('--s1'), borderRadius: 4 }] },
    options: { layout: { padding: { top: 18 } }, plugins: { legend: { position: 'bottom' }, valueLabels: { enabled: true }, tooltip: pIdx }, scales: { x: noGrid, y: { ticks: { precision: 0 } } } },
  }));
  const AR = A.arus; const naik = { tanpa: 0, aa: 1, l: 2, lk: 3, gb: 4 };
  const arR = AR.pindah.filter((r) => naik[r.ke] > naik[r.dari]);
  const arL = { tanpa: 'Belum ada', aa: 'Asisten Ahli', l: 'Lektor', lk: 'Lektor Kepala', gb: 'Guru Besar' };
  const pertama = sum(arR.filter((r) => r.dari === 'tanpa'), (r) => r.n);
  txt('f-arus', B(`${pertama} dosen`), ' memperoleh jabatan pertama dalam tiga bulan. Inilah penyebab proporsi dosen yang memiliki jabatan naik dari ', `${pf(K.ja_sebelum_pct)} ke ${pf(K.ja_pct)}.`);
  chart('ch-arus', () => ({
    type: 'bar',
    data: { labels: arR.map((r) => [arL[r.dari], `→ ${arL[r.ke]}`]), datasets: [{ label: 'Dosen', data: arR.map((r) => r.n), backgroundColor: arR.map((r) => (r.dari === 'tanpa' ? css('--s1') : css('--c3'))), borderRadius: 4, maxBarThickness: 26 }] },
    options: { indexAxis: 'y', layout: { padding: { right: 36 } }, plugins: { legend: { display: false }, valueLabels: { enabled: true } }, scales: { x: { display: false }, y: noGrid } },
  }));
  const LM = A.lama; const lmL = sum(LM.slice(3), (r) => r.l_s3); const lmK = sum(LM.slice(3), (r) => r.lk_s3);
  txt('f-lama', B(`${lmL} Lektor dan ${lmK} Lektor Kepala`), ' bergelar doktor sudah 6 tahun atau lebih di jenjang yang sama. Mereka tidak terhambat gelar, jadi hambatannya kemungkinan pada publikasi, angka kredit, atau pengusulan.');
  chart('ch-lama', () => ({
    type: 'bar',
    data: { labels: LM.map((r) => `${r.kelompok} tahun`), datasets: [{ label: 'Lektor bergelar doktor (calon Lektor Kepala)', data: LM.map((r) => r.l_s3), backgroundColor: css('--s1'), borderRadius: 4 }, { label: 'Lektor Kepala bergelar doktor (calon Guru Besar)', data: LM.map((r) => r.lk_s3), backgroundColor: css('--s2'), borderRadius: 4 }] },
    options: { layout: { padding: { top: 18 } }, plugins: { legend: { position: 'bottom' }, valueLabels: { enabled: true }, tooltip: pIdx }, scales: { x: noGrid, y: { ticks: { precision: 0 }, title: { display: true, text: 'Dosen' } } } },
  }));

  /* ----- Model proyeksi: dipakai prediktif dan simulasi ----- */
  const YP = [2026, 2027, 2028, 2029];
  const pensCum = (k) => YP.map((y) => (y === 2026 ? 0 : sum(D.pensiun.filter((r) => r.tahun <= y), (r) => r[k])));
  const PC = { s3: pensCum('dosen_s3'), gb: pensCum('guru_besar'), lk: pensCum('lektor_kepala') };
  const model = (s3, gb, lk) => YP.map((y, i) => ({
    s3: K.doktor - PC.s3[i] + s3 * i, gb: K.gb - PC.gb[i] + gb * i, lk: K.lk - PC.lk[i] + (lk - gb) * i,
  })).map((r) => ({ ...r, s3p: pc(r.s3, N), gbp: pc(r.gb, N), lkp: pc(r.lk, N), gblkp: pc(r.gb + r.lk, N) }));
  const KB = D.kebutuhan[D.kebutuhan.length - 1];
  const RATE = { s3: Math.ceil(KB.s3 / 3), gb: Math.ceil(KB.gb / 3), lk: Math.ceil(KB.lk / 3) };
  const perTh = (pctNeed, sisa) => Math.max(0, Math.ceil((Math.ceil(pctNeed * N) - sisa) / 3));
  const M0 = model(0, 0, 0); const M1 = model(LJ.s3, LJ.gb, LJ.lk); const MR = model(RATE.s3, RATE.gb, RATE.lk);
  const jagaLK = perTh(0.3, M0[3].gb + M0[3].lk); const s3Unggul = perTh(0.5, M0[3].s3);
  const proChart = (id, key, ref, refL, sets, min, max) => chart(id, () => ({
    type: 'line',
    data: { labels: ['Des 2026', '2027', '2028', '2029'], datasets: sets.map(([l, m, c, dash]) => ({ label: l, data: m.map((r) => +r[key].toFixed(1)), borderColor: css(c), backgroundColor: css(c), pointBackgroundColor: css(c), borderDash: dash || [], pointRadius: 4, tension: 0 })) },
    options: { layout: { padding: { top: 10, right: 52 } }, interaction: pIdx, plugins: { legend: { position: 'bottom' }, refLines: { lines: [{ axis: 'y', value: ref, label: refL, side: ref === 50 ? 'left' : 'right', color: css('--muted') }] }, tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${pf(c.raw)}` } } }, scales: { x: noGrid, y: pctAxis(min, max) } },
    plugins: [{ id: 'end', afterDatasetsDraw(ch) { const { ctx } = ch; ctx.save(); ctx.font = `700 12px ${css('--font')}`; ctx.textBaseline = 'middle'; ctx.fillStyle = css('--ink'); ch.data.datasets.forEach((d, i) => { const p = ch.getDatasetMeta(i); if (p.hidden) return; const e = p.data[3]; ctx.fillText(pf(d.data[3]), e.x + 9, e.y); }); ctx.restore(); } }],
  }));
  txt('f-pro-gblk', 'Tanpa kenaikan jabatan baru, porsi turun ke ', B(pf(M0[1].gblkp)), ` pada 2027 dan ${pf(M0[3].gblkp)} pada 2029. Minimal `, B(`${jagaLK} Lektor Kepala baru per tahun`), ` diperlukan agar tetap 30%; laju saat ini sekitar ${LJ.lk} per tahun.`);
  proChart('ch-pro-gblk', 'gblkp', 30, 'Syarat unggul 30%', [['Tanpa kenaikan jabatan', M0, '--s4'], [`Laju saat ini (${LJ.lk} per tahun)`, M1, '--s1'], [`Target Renstra (${RATE.lk} per tahun)`, MR, '--s3', [6, 4]]], 20, 45);
  const MU = model(s3Unggul, 0, 0);
  txt('f-pro-s3', `Bila ${A.tb_non} dosen tugas belajar lulus merata sampai 2029, porsi doktor menjadi `, B(pf(M1[3].s3p)), `, karena ${PC.s3[3]} doktor pensiun. Syarat unggul 50% baru tercapai dengan sekitar `, B(`${s3Unggul} doktor baru per tahun`), '.');
  proChart('ch-pro-s3', 's3p', 50, 'Syarat unggul 50%', [['Tanpa doktor baru', M0, '--s4'], [`Dosen tugas belajar lulus (${LJ.s3} per tahun)`, M1, '--s1'], [`Target Renstra (${RATE.s3} per tahun)`, MR, '--s3', [6, 4]], [`Menuju 50% (${s3Unggul} per tahun)`, MU, '--s2', [2, 4]]], 30, 55);

  /* ----- Prediktif: pensiun ----- */
  const P10 = A.pensiun10; let pensMode = 'dosen';
  const gb10 = sum(P10, (r) => r.gb);
  txt('f-pens10', B(`${gb10} dari ${K.gb} Guru Besar`), ` sekarang akan pensiun sampai 2036. Puncak terdekat ada pada 2028 dan 2029, saat ${sum(P10.filter((r) => r.tahun === 2028 || r.tahun === 2029), (r) => r.gb + r.lk)} Guru Besar dan Lektor Kepala pensiun.`);
  seg('seg-pensiun', [['dosen', 'Dosen'], ['tendik', 'Tendik']], (v) => { pensMode = v; render('ch-pensiun10'); });
  chart('ch-pensiun10', () => ({
    type: 'bar',
    data: { labels: P10.map((r) => (r.tahun === 2026 ? 'Des 2026' : r.tahun)), datasets: pensMode === 'dosen'
      ? [['Guru Besar', 'gb', '--s2'], ['Lektor Kepala', 'lk', '--s1'], ['Jenjang lain', 'lain', '--c4']].map(([l, k, c]) => ({ label: l, data: P10.map((r) => r[k]), backgroundColor: css(c), stack: 's', borderColor: css('--panel'), borderWidth: { top: 2 } }))
      : [{ label: 'Tendik tetap', data: P10.map((r) => r.tendik), backgroundColor: css('--s1'), borderRadius: 4 }] },
    options: { layout: { padding: { top: 18 } }, plugins: { legend: { position: 'bottom' }, valueLabels: { enabled: pensMode === 'tendik' }, tooltip: { ...pIdx, callbacks: { footer: (it) => (pensMode === 'dosen' ? `Jumlah: ${sum(it, (x) => x.raw)} dosen` : '') } } }, scales: { x: { stacked: true, ...noGrid }, y: { stacked: true, ticks: { precision: 0 } } } },
  }));
  const DB = AF.map((r) => ({ kode: r.kode, a: +pc(r.gblk, r.dosen).toFixed(1), b: +pc(r.gblk_29, r.dosen).toFixed(1) })).sort((x, y) => y.a - x.a);
  const jatuh = DB.filter((r) => r.a >= 30 && r.b < 30);
  txt('f-dumb', B(`${DB.filter((r) => r.b < 30).length} dari ${DB.length} unit`), ` berada di bawah 30% pada 2029 bila tidak ada kenaikan jabatan`, jatuh.length ? `, termasuk ${jatuh.map((r) => r.kode).join(' dan ')} yang sekarang masih memenuhi.` : '.');
  chart('ch-dumb', () => ({
    type: 'bar',
    data: { labels: DB.map((r) => r.kode), datasets: [
      { type: 'line', label: 'Sekarang', data: DB.map((r) => r.a), showLine: false, pointRadius: 7, pointBackgroundColor: css('--s1'), backgroundColor: css('--s1'), borderColor: css('--panel'), pointBorderWidth: 2, order: 0 },
      { type: 'line', label: '2029 tanpa kenaikan jabatan', data: DB.map((r) => r.b), showLine: false, pointRadius: 7, pointBackgroundColor: css('--s4'), backgroundColor: css('--s4'), borderColor: css('--panel'), pointBorderWidth: 2, order: 0 },
      { label: 'Selisih', data: DB.map((r) => [r.b, r.a]), backgroundColor: css('--c5'), barThickness: 4, order: 2 },
    ] },
    options: { indexAxis: 'y', layout: { padding: { top: 18 } }, plugins: { legend: { position: 'bottom', labels: { filter: (i) => i.text !== 'Selisih' } }, refLines: { lines: [{ axis: 'x', value: 30, label: 'Syarat unggul 30%', color: css('--muted') }] }, tooltip: { ...pIdx, axis: 'y', filter: (i) => i.dataset.label !== 'Selisih', callbacks: { label: (c) => `${c.dataset.label}: ${pf(c.raw)}` } } }, scales: { x: pctAxis(), y: { offset: true, ...noGrid } } },
  }));

  /* ----- Prediktif: ketahanan prodi ----- */
  const D9 = [...A.doktor29].sort((a, b) => a.gb29 - b.gb29 || b.gb - a.gb);
  const kr = D9.filter((r) => r.gb29 < 2);
  txt('f-dok29', B(`S3 ${kr.map((r) => r.prodi).join(', ')}`), ` akan kehilangan seluruh ${kr[0] ? kr[0].gb : 0} Guru Besarnya sampai 2029 bila tidak diganti, di bawah syarat minimal 2 orang. ${D9.filter((r) => r.gb29 === 2).length} program lain tepat di batas.`);
  chart('ch-dok29', () => ({
    type: 'bar',
    data: { labels: D9.map((r) => wrap(r.prodi)), datasets: [{ label: 'Sekarang', data: D9.map((r) => r.gb), backgroundColor: css('--c4'), borderRadius: 3, maxBarThickness: 13 }, { label: '2029 tanpa pengganti', data: D9.map((r) => r.gb29), backgroundColor: D9.map((r) => (r.gb29 < 2 ? css('--s4') : css('--s1'))), borderRadius: 3, maxBarThickness: 13 }] },
    options: { indexAxis: 'y', layout: { padding: { right: 24, top: 18 } }, plugins: { legend: { position: 'bottom', labels: { generateLabels: (c) => [['Sekarang', '--c4'], ['2029 tanpa pengganti', '--s1'], ['2029 di bawah syarat', '--s4']].map(([t, v], i) => ({ text: t, fillStyle: css(v), strokeStyle: 'transparent', fontColor: css('--muted'), pointStyle: 'rectRounded', datasetIndex: Math.min(i, 1) })) }, onClick: () => {} }, valueLabels: { enabled: true, zero: true }, refLines: { lines: [{ axis: 'x', value: 2, label: 'Minimal 2', color: css('--muted') }] }, tooltip: pIdx }, scales: { x: { min: 0, max: 6, ticks: { stepSize: 1 } }, y: { ...noGrid, ticks: { autoSkip: false, font: { size: 11 } } } } },
  }));
  const P9 = A.prodi29; const p9now = P9.filter((r) => r.kini < 5).length;
  txt('f-prodi29', 'Jumlah program studi dengan kurang dari 5 dosen tetap naik dari ', B(String(p9now)), ' menjadi ', B(String(P9.length)), ` pada 2029 bila dosen yang pensiun tidak diganti (dari ${A.n_prodi_duk} prodi di DUK).`);
  $('tbl-prodi29').parentElement.classList.add('tall');
  table('tbl-prodi29', [
    { label: 'Program studi', key: 'prodi', render: (r) => el('span', {}, el('b', {}, `${r.jenjang} `), r.prodi) },
    { label: 'Sekarang', align: 'r', render: (r) => r.kini }, { label: '2029', align: 'r', render: (r) => el('b', { class: r.nanti <= 2 ? 'bad-t' : '' }, r.nanti) },
    { label: 'Dosen', render: (r) => el('span', { class: 'dots', title: `${r.nanti} dari ${r.kini} dosen tersisa` }, ...Array.from({ length: Math.max(5, r.kini) }, (_, i) => el('i', { class: i < r.nanti ? 'on' : i < r.kini ? 'out' : '' }))) },
  ], P9);

  /* ----- Preskriptif: simulasi ----- */
  const SL = [
    { k: 's3', l: 'Doktor baru', max: 90, d: LJ.s3 }, { k: 'lk', l: 'Lektor Kepala baru', max: 80, d: LJ.lk }, { k: 'gb', l: 'Guru Besar baru', max: 45, d: LJ.gb },
  ];
  const sv = Object.fromEntries(SL.map((s) => [s.k, s.d]));
  const PRE = [['Tanpa tindakan', { s3: 0, lk: 0, gb: 0 }], ['Laju saat ini', { s3: LJ.s3, lk: LJ.lk, gb: LJ.gb }], ['Target Renstra', RATE], ['Unggul 50% dan 30%', { s3: s3Unggul, lk: Math.max(jagaLK, LJ.lk), gb: LJ.gb }]];
  const SI = {};
  $('sliders').replaceChildren(...SL.map((s) => {
    const inp = el('input', { type: 'range', min: 0, max: s.max, step: 1, value: s.d, id: `sl-${s.k}`, oninput: (e) => { sv[s.k] = +e.target.value; drawSim(); } });
    const out = el('output', { for: `sl-${s.k}` }); SI[s.k] = { inp, out };
    return el('div', { class: 'slider' }, el('label', { for: `sl-${s.k}` }, s.l), out, inp);
  }));
  $('presets').replaceChildren(...PRE.map(([l, v]) => el('button', { type: 'button', class: 'btn-ghost', 'data-p': l, onclick: () => { Object.assign(sv, v); SL.forEach((s) => { SI[s.k].inp.value = sv[s.k]; }); drawSim(); } }, l)));
  const T29 = Object.fromEntries(D.renstra.map((r) => [r.kunci, r.target['2029']]));
  const drawSim = () => {
    SL.forEach((s) => { SI[s.k].out.textContent = `${sv[s.k]} per tahun`; SI[s.k].inp.style.setProperty('--p', `${(sv[s.k] / s.max) * 100}%`); });
    [...$('presets').children].forEach((b, i) => b.setAttribute('aria-pressed', String(SL.every((s) => PRE[i][1][s.k] === sv[s.k]))));
    const m = model(sv.s3, sv.gb, sv.lk); const e = m[3];
    const cards = [['Doktor', e.s3p, 50, T29.s3], ['Guru Besar + Lektor Kepala', e.gblkp, 30, T29.gb + T29.lk], ['Guru Besar', e.gbp, null, T29.gb], ['Lektor Kepala', e.lkp, null, T29.lk]];
    $('sim-out').replaceChildren(...cards.map(([l, v, u, r]) => el('div', { class: 'sim-card' }, el('span', {}, `${l}, 2029`), el('b', {}, pf(v)),
      el('small', { class: v >= r ? 'ok-t' : 'warn-t' }, `${v >= r ? '✓ mencapai' : '✕ di bawah'} Renstra ${r}%`), u ? el('small', { class: v >= u ? 'ok-t' : 'bad-t' }, `${v >= u ? '✓ mencapai' : '✕ di bawah'} syarat unggul ${u}%`) : el('small', {}, `${nf(Math.round(v * N / 100))} orang`))));
    const bad = [];
    if (sv.lk * 3 > A.calon[2].calon) bad.push(`Lektor Kepala baru (${sv.lk * 3}) melebihi ${A.calon[2].calon} Lektor bergelar doktor yang tersedia`);
    if (sv.gb * 3 > A.calon[1].siap) bad.push(`Guru Besar baru (${sv.gb * 3}) melebihi ${A.calon[1].siap} calon yang siap`);
    if (sv.s3 * 3 > A.tb_non) bad.push(`doktor baru (${sv.s3 * 3}) perlu tambahan ${sv.s3 * 3 - A.tb_non} dosen studi lanjut di luar ${A.tb_non} yang sedang tugas belajar`);
    txt('f-sim', bad.length ? B('Yang perlu disiapkan: ') : B('Jumlah calon yang ada cukup untuk skenario ini. '), bad.join('; ') + (bad.length ? '.' : ''));
    render('ch-sim');
  };
  builders['ch-sim'] = () => {
    const m = model(sv.s3, sv.gb, sv.lk);
    return {
      type: 'line',
      data: { labels: ['Des 2026', '2027', '2028', '2029'], datasets: [['Doktor (garis putus: unggul 50%)', 's3p', '--s1'], ['Guru Besar + Lektor Kepala (garis putus: unggul 30%)', 'gblkp', '--s2']].map(([l, k, c]) => ({ label: l, data: m.map((r) => +r[k].toFixed(1)), borderColor: css(c), backgroundColor: css(c), pointBackgroundColor: css(c), pointRadius: 5 })) },
      options: { animation: false, layout: { padding: { top: 14, right: 12 } }, interaction: pIdx, plugins: { legend: { position: 'bottom' }, refLines: { lines: [{ axis: 'y', value: 50, color: css('--s1') }, { axis: 'y', value: 30, color: css('--s2') }] }, tooltip: { callbacks: { label: (c) => `${c.dataset.label.split(' (')[0]}: ${pf(c.raw)}` } } }, scales: { x: { offset: true, ...noGrid }, y: { ...pctAxis(15, 65) } } },
      plugins: [{ id: 'sl', afterDatasetsDraw(ch) { const { ctx } = ch; ctx.save(); ctx.font = `600 12px ${css('--font')}`; ctx.fillStyle = css('--ink'); ctx.textAlign = 'center'; const [a, b] = [ch.getDatasetMeta(0), ch.getDatasetMeta(1)]; [a, b].forEach((mt, d) => { if (mt.hidden) return; mt.data.forEach((e, i) => { const o = [a, b][1 - d].data[i]; const up = o.y === e.y ? d === 0 : e.y < o.y; ctx.textBaseline = up ? 'bottom' : 'top'; tx(ctx, pf(ch.data.datasets[d].data[i]), e.x, e.y + (up ? -8 : 9)); }); }); ctx.restore(); } }],
    };
  };
  drawSim();

  /* ----- Preskriptif: calon ----- */
  const CA = A.calon;
  txt('f-calon', 'Kebutuhan Lektor Kepala (', B(nf(CA[2].butuh)), `) melebihi seluruh Lektor bergelar doktor (${nf(CA[2].calon)}), sehingga studi lanjut Lektor harus berjalan bersamaan. Untuk doktor, dosen tugas belajar baru memenuhi `, B(`${CA[0].siap} dari ${CA[0].butuh}`), ' kebutuhan.');
  chart('ch-calon', () => ({
    type: 'bar',
    data: { labels: CA.map((r) => r.l), datasets: [['Kebutuhan sampai 2029', 'butuh', '--s4'], ['Calon siap', 'siap', '--s1'], ['Seluruh calon', 'calon', '--c4']].map(([l, k, c]) => ({ label: l, data: CA.map((r) => r[k]), backgroundColor: css(c), borderRadius: 4, maxBarThickness: 22 })) },
    options: { indexAxis: 'y', layout: { padding: { right: 40 } }, plugins: { legend: { position: 'bottom' }, valueLabels: { enabled: true }, tooltip: pIdx }, scales: { x: { display: false }, y: noGrid } },
  }));
  table('tbl-calon', [
    { label: 'Kebutuhan', render: (r) => B(r.l) }, { label: 'Seluruh calon', key: 'ket' }, { label: 'Siap', align: 'r', render: (r) => el('b', { class: r.siap >= r.butuh ? 'ok-t' : 'bad-t' }, `${Math.round(pc(r.siap, r.butuh))}%`) },
  ], CA.map((r, i) => ({ ...r, ket: ['Dosen nondoktor di bawah 50 tahun', 'Lektor Kepala bergelar doktor yang belum pensiun', 'Lektor bergelar doktor yang belum pensiun'][i] })));

  /* ----- Preskriptif: fakultas ----- */
  const PF = AF.filter((r) => r.kode !== 'SPs').map((r) => ({ kode: r.kode, dosen: r.dosen, x: Math.max(0, -r.gap_s3), y: Math.max(0, -r.gap_gblk) }));
  const PFs = [...PF].sort((a, b) => b.x + b.y - a.x - a.y);
  txt('f-prio', B(`${PFs[0].kode} dan ${PFs[1].kode}`), ` paling mendesak karena kurang di dua syarat sekaligus. ${PFs[2].kode} menyusul di urutan ketiga.`);
  chart('ch-prio', () => ({
    type: 'bubble',
    data: { datasets: [{ label: 'Fakultas', data: PF.map((r) => ({ x: r.x, y: r.y, r: Math.max(6, Math.sqrt(r.dosen) * .95) })), backgroundColor: PF.map((r) => rgba(css(PFs.indexOf(PFs.find((q) => q.kode === r.kode)) < 2 ? '--s4' : '--s1'), .55)), borderColor: PF.map((r) => css(PFs.findIndex((q) => q.kode === r.kode) < 2 ? '--s4' : '--s1')), borderWidth: 1.5 }] },
    options: { layout: { padding: { right: 20, top: 8 } }, plugins: { legend: { display: false }, ptLabels: { labels: PF.map((r) => r.kode) }, tooltip: { callbacks: { label: (c) => `${PF[c.dataIndex].kode}: kurang ${c.raw.x} doktor dan ${c.raw.y} GB + LK` } } }, scales: { x: { min: -4, max: 60, ticks: { callback: (v) => (v < 0 ? '' : v) }, title: { display: true, text: 'Kekurangan doktor untuk 50% (orang)' } }, y: { min: -3, max: 35, ticks: { callback: (v) => (v < 0 ? '' : v) }, title: { display: true, text: 'Kekurangan GB + LK untuk 30% (orang)' } } } },
  }));
  let alok = 'a_s3'; const AL = { a_s3: ['doktor baru', 's3'], a_gb: ['Guru Besar baru', 'gb'], a_lk: ['Lektor Kepala baru', 'lk'] };
  const drawAlok = () => {
    const rs = [...AF].sort((a, b) => b[alok] - a[alok]);
    txt('f-alok', `Dari ${nf(KB[AL[alok][1]])} ${AL[alok][0]} sampai 2029, `, B(`${rs[0].kode} ${rs[0][alok]}`), ` dan ${rs[1].kode} ${rs[1][alok]} orang mendapat porsi terbesar, kira-kira ${Math.ceil(rs[0][alok] / 3)} orang per tahun.`);
    render('ch-alok');
  };
  builders['ch-alok'] = () => {
    const rs = [...AF].filter((r) => r[alok] > 0).sort((a, b) => b[alok] - a[alok]);
    return { type: 'bar', data: { labels: rs.map((r) => r.kode), datasets: [{ label: AL[alok][0], data: rs.map((r) => r[alok]), backgroundColor: css('--s1'), borderRadius: 4, maxBarThickness: 26 }] },
      options: { indexAxis: 'y', layout: { padding: { right: 34 } }, plugins: { legend: { display: false }, valueLabels: { enabled: true }, tooltip: { callbacks: { label: (c) => `${c.raw} ${AL[alok][0]} sampai 2029, sekitar ${(c.raw / 3).toFixed(1).replace('.', ',')} per tahun` } } }, scales: { x: { display: false }, y: noGrid } } };
  };
  seg('seg-alok', [['a_s3', 'Doktor'], ['a_gb', 'Guru Besar'], ['a_lk', 'Lektor Kepala']], (v) => { alok = v; drawAlok(); });
  drawAlok();

  /* ----- Preskriptif: rekomendasi ----- */
  const g2 = [...AF].sort((a, b) => a.gap_s3 - b.gap_s3).slice(0, 2);
  const t29 = A.tendik29; const last = D.bkd.ringkas[D.bkd.ringkas.length - 1];
  const RECS = [
    ['Segera', 'Jaga Guru Besar dan Lektor Kepala tetap di atas 30%', `Hanya ${K.gb + K.lk - Math.ceil(.3 * N)} orang di atas batas, dan ${PC.gb[3] + PC.lk[3]} akan pensiun sampai 2029.`, `Minimal ${jagaLK} Lektor Kepala baru per tahun; ${CA[2].siap} Lektor bergelar doktor siap didampingi`, 'prediktif/proyeksi'],
    ['Segera', `Siapkan pengganti Guru Besar di S3 ${kr.map((r) => r.prodi).join(', ')}`, `${kr[0] ? kr[0].gb - kr[0].gb29 : 0} dari ${kr[0] ? kr[0].gb : 0} Guru Besar pensiun sampai 2029; syarat minimal 2 orang per program doktor.`, 'Minimal 2 Guru Besar baru atau pindahan homebase sebelum yang sekarang pensiun', 'prediktif/prodi'],
    ['Segera', 'Perluas studi lanjut doktor di luar dosen yang sedang tugas belajar', `${A.tb_non} dosen tugas belajar hanya menutup ${Math.round(pc(CA[0].siap, CA[0].butuh))}% kebutuhan ${CA[0].butuh} doktor.`, `Sekitar ${RATE.s3} doktor baru per tahun, dimulai dari ${g2.map((r) => r.kode).join(' dan ')}`, 'preskriptif/fakultas'],
    ['2027', 'Percepat usulan Guru Besar', `Laju ${LJ.gb} orang per tahun, sedangkan target Renstra perlu ${RATE.gb}. Ada ${CA[1].siap} Lektor Kepala bergelar doktor yang siap.`, `${RATE.gb} Guru Besar baru per tahun; dahulukan ${lmK} orang yang sudah 6 tahun atau lebih di jenjangnya`, 'diagnostik/kenaikan'],
    ['2027', 'Tata ulang homebase dan formasi prodi yang dosennya sedikit', `Prodi dengan kurang dari 5 dosen bertambah dari ${p9now} menjadi ${P9.length} bila tidak ada pengganti.`, 'Tidak ada prodi di bawah 5 dosen tetap; formasi baru diarahkan ke prodi yang ditinggal pensiun', 'prediktif/prodi'],
    ['Tiap semester', 'Peringatan dini beban kerja dosen', `${sbN(SBK[0][1], last.semester)} dari ${last.tidak_memenuhi} dosen yang tidak memenuhi BKD ${last.semester} kekurangan SKS.`, 'Cek beban SKS di tengah semester dan bagikan tugas sebelum penilaian', 'bkd/sebab'],
    ['2027–2029', 'Siapkan pengganti dan kualifikasi tendik', `${t29.pensiun} tendik tetap pensiun sampai 2029, ${t29.pens_jft} di antaranya pejabat fungsional.`, `Daftar pengganti per posisi kunci; tambah sekitar ${Math.max(0, Math.ceil(D.renstra.find((r) => r.kunci === 'tendik_s2').target['2029'] * K.tendik / 100) - t29.s2 + t29.pens_s2)} tendik S2 untuk mencapai 11% sambil menutup yang pensiun`, 'rencana/tendik'],
  ];
  $('recs').replaceChildren(...RECS.map(([w, j, d, t, h], i) => el('li', { class: 'rec' },
    el('span', { class: 'rec-n' }, i + 1),
    el('div', { class: 'rec-main' }, el('h3', {}, j), el('p', {}, d)),
    el('div', { class: 'rec-t' }, el('span', { class: 'lbl' }, 'Target'), el('p', {}, t)),
    el('div', { class: 'rec-side' }, el('span', { class: `pill ${w === 'Segera' ? 'bad' : 'mute'}` }, w), el('a', { href: `#${h}` }, 'Lihat data')))));

  /* ----- Ringkasan: alur analisis ----- */
  $('flow').replaceChildren(...[
    ['Deskriptif', 'Apa yang terjadi?', [B(pf(K.doktor_pct)), ' doktor dan ', B(pf(K.gblk_pct)), ' Guru Besar + Lektor Kepala. Syarat 30% baru terlewati tipis.'], 'fakultas'],
    ['Diagnostik', 'Mengapa begitu?', ['Hanya ', B(pf(pM)), ` dosen di bawah 45 tahun bergelar doktor. ${g2.map((r) => r.kode).join(' dan ')} paling kekurangan.`], 'diagnostik'],
    ['Prediktif', 'Apa yang akan terjadi?', ['Tanpa kenaikan jabatan, GB + LK turun ke ', B(pf(M0[1].gblkp)), ' pada 2027 dan ', B(pf(M0[3].gblkp)), ' pada 2029.'], 'prediktif'],
    ['Preskriptif', 'Apa yang harus dilakukan?', ['Minimal ', B(`${jagaLK} Lektor Kepala`), ' baru dan sekitar ', B(`${RATE.s3} doktor`), ' baru per tahun.'], 'preskriptif'],
  ].map(([a, q, t, h], i) => el('a', { class: 'flow-step', href: `#${h}` }, el('span', { class: 'flow-k' }, el('i', {}, i + 1), a), el('b', { class: 'flow-q' }, q), el('p', {}, ...t))));

  /* =================== 15. Peta jalan pengembangan =================== */
  const TG = Object.fromEntries(D.rencana.target.map((r) => [r.kunci, YRS.map((y) => r.target[y])]));
  const cum = (k) => D.kebutuhan.map((r) => r[k]);
  let pt = 0; const tp9 = D.pensiun.map((r) => { pt += r.tendik_tetap; return pt; });
  const PG = {
    D1: { now: `${K.tanpa_jabatan} dosen`, to: 'di atas 95%', span: `Selesaikan ${K.tanpa_jabatan} dosen, lalu jaga proporsi di atas 95%`, p: [K.ja_pct, 95, 100], pl: 'Dosen yang memiliki jabatan akademik' },
    D2: { now: pf(K.doktor_pct), to: '43%', v: cum('s3'), f: (v) => `+${v}`, u: 'doktor baru (kumulatif)', p: [K.doktor_pct, 43, 60], pl: 'Dosen tetap bergelar doktor' },
    D3: { now: pf(D.renstra[1].capaian), to: '16%', v: cum('gb'), f: (v) => `+${v}`, u: 'Guru Besar baru (kumulatif)', p: [D.renstra[1].capaian, 16, 25], pl: 'Guru Besar' },
    D4: { now: pf(D.renstra[2].capaian), to: '22%', v: cum('lk'), f: (v) => `+${v}`, u: 'Lektor Kepala baru (kumulatif)', p: [D.renstra[2].capaian, 22, 30], pl: 'Lektor Kepala' },
    D5: { now: '–', to: '30%', v: TG.sertifikasi, f: (v) => `${v}%`, u: 'dosen bersertifikat (target)' },
    D6: { now: '–', to: '45%', v: TG.tridarma_pt_lain, f: (v) => `${v}%`, u: 'dosen bertridarma di PT lain (target)', x: ['dosen praktisi industri', TG.praktisi_industri] },
    D7: { now: pf(K.bkd_pct), to: 'berkelanjutan', span: 'Berjalan setiap semester mengikuti siklus BKD', p: [K.bkd_pct, 100, 100], pl: 'Dosen yang memenuhi BKD' },
    T1: { now: `S2 ${pf(K.tendik_s2_pct)}`, to: 'S2 11%', v: TG.tendik_s2, f: (v) => `${v}%`, u: 'tendik S2 ke atas (target)', p: [K.tendik_s2_pct, 11, 15], pl: 'Tendik berkualifikasi S2 ke atas', x: ['tendik S1', TG.tendik_s1] },
    T2: { now: '–', to: '64%', v: TG.tendik_sertifikasi, f: (v) => `${v}%`, u: 'tendik bersertifikat (target)' },
    T3: { now: `${K.tendik_jft} orang`, to: 'bertambah', span: `Bertambah setiap tahun dari ${K.tendik_jft} orang` },
    T4: { now: `${pt} posisi`, to: 'terisi', v: tp9, f: (v) => String(v), u: 'tendik tetap pensiun yang perlu pengganti (kumulatif)' },
    T5: { now: '–', to: 'berkelanjutan', span: 'Berjalan mengikuti siklus analisis beban kerja' },
  };
  const meter = (l, now, tgt, unggul, max, sub) => el('div', { class: 'meter' }, el('div', { class: 'meter-top' }, el('span', {}, l), el('b', {}, pf(now), el('small', {}, ` → ${tgt}%`))),
    el('div', { class: 'meter-bar' }, el('span', { style: `width:${(now / max) * 100}%` }), el('em', { style: `left:${(now / max) * 100}%;width:${Math.max(0, (tgt - now) / max) * 100}%` }), el('i', { style: `left:${(tgt / max) * 100}%` })), el('small', {}, sub));
  const rs = Object.fromEntries(D.renstra.map((r) => [r.kunci, r]));
  $('met-dosen').replaceChildren(
    meter('Doktor', rs.s3.capaian, T29.s3, 50, 60, `Perlu ${KB.s3} doktor baru sampai 2029`), meter('Guru Besar', rs.gb.capaian, T29.gb, null, 25, `Perlu ${KB.gb} Guru Besar baru sampai 2029`), meter('Lektor Kepala', rs.lk.capaian, T29.lk, null, 30, `Perlu ${KB.lk} Lektor Kepala baru sampai 2029`));
  $('met-tendik').replaceChildren(
    meter('Berkualifikasi S1', rs.tendik_s1.capaian, T29.tendik_s1, null, 70, `${nf(rs.tendik_s1.jumlah)} dari ${nf(K.tendik)} tendik sekarang`), meter('Berkualifikasi S2 ke atas', rs.tendik_s2.capaian, T29.tendik_s2, null, 16, `${rs.tendik_s2.jumlah} tendik sekarang`),
    el('div', { class: 'meter' }, el('div', { class: 'meter-top' }, el('span', {}, 'Tendik tetap pensiun'), el('b', {}, nf(pt), el('small', {}, ' sampai 2029'))), el('div', { class: 'meter-split' }, ...D.pensiun.map((r, i) => el('span', { style: `flex:${r.tendik_tetap}`, title: `${r.label}: ${r.tendik_tetap}` }, i ? String(r.tendik_tetap) : ''))), el('small', {}, `Des 2026: ${D.pensiun[0].tendik_tetap} · 2027: ${D.pensiun[1].tendik_tetap} · 2028: ${D.pensiun[2].tendik_tetap} · 2029: ${D.pensiun[3].tendik_tetap}`)));
  const roadmap = (key) => {
    const rows = D.rencana[key]; let pick = rows[key === 'dosen' ? 1 : 0].kode;
    const draw = () => {
      $(`rm-${key}`).replaceChildren(
        el('div', { class: 'rm-row rm-head' }, el('span', {}, 'Program'), el('span', { class: 'rm-now' }, 'Sekarang'), ...YRS.map((y) => el('span', { class: 'rm-y' }, y)), el('span', { class: 'rm-to' }, 'Sasaran 2029')),
        ...rows.map((r) => {
          const g = PG[r.kode]; const mx = g.v ? Math.max(...g.v) : 1;
          return el('button', { type: 'button', class: `rm-row${r.kode === pick ? ' on' : ''}`, 'aria-pressed': String(r.kode === pick), onclick: () => { pick = r.kode; draw(); } },
            el('span', { class: 'rm-name' }, el('i', {}, r.kode), el('span', {}, el('b', {}, r.program), g.v ? el('small', {}, g.u) : null)),
            el('span', { class: 'rm-now' }, g.now),
            ...(g.v ? g.v.map((v, i) => el('span', { class: 'rm-cell', 'data-y': YRS[i] }, el('b', {}, g.f(v)), el('i', { style: `height:${Math.round(4 + (v / mx) * 26)}px` }))) : [el('span', { class: 'rm-span' }, el('span', {}, g.span))]),
            el('span', { class: 'rm-to' }, g.to));
        }));
      const r = rows.find((x) => x.kode === pick); const g = PG[pick];
      $(`pd-${key}`).replaceChildren(
        el('div', { class: 'pd-left' }, el('span', { class: 'lbl' }, `Program ${r.kode}`), el('h2', {}, r.program), el('p', { class: 'pd-sas' }, r.sasaran),
          g.p ? el('div', { class: 'meter flat' }, el('div', { class: 'meter-top' }, el('span', {}, g.pl), el('b', {}, pf(g.p[0]))), el('div', { class: 'meter-bar' }, el('span', { style: `width:${(g.p[0] / g.p[2]) * 100}%` }), el('i', { style: `left:calc(${(g.p[1] / g.p[2]) * 100}% - 2px)` })), el('small', {}, `Garis tegak: sasaran ${g.p[1]}%`)) : el('p', { class: 'note' }, 'Capaian saat ini belum tersedia di sumber data.')),
        el('div', { class: 'pd-steps' }, el('span', { class: 'lbl' }, 'Langkah kegiatan'), el('ol', {}, ...r.langkah.map((x) => el('li', {}, x)))),
        el('div', { class: 'pd-chart' }, el('span', { class: 'lbl' }, g.v ? 'Target per tahun' : 'Target per tahun'), g.v ? el('div', { class: 'chart-box xs' }, el('canvas', { id: `ch-pd-${key}`, role: 'img', 'aria-label': `Target per tahun ${r.program}` })) : el('p', { class: 'note' }, 'Program ini berjalan sepanjang 2026–2029 dan tidak memiliki target angka per tahun.')));
      if (charts[`ch-pd-${key}`]) { charts[`ch-pd-${key}`].destroy(); delete charts[`ch-pd-${key}`]; }
      delete builders[`ch-pd-${key}`];
      if (g.v) {
        chart(`ch-pd-${key}`, () => ({
          type: 'bar', data: { labels: YRS, datasets: [{ label: g.u, data: g.v, backgroundColor: css('--s1'), borderRadius: 4, maxBarThickness: 34 }, ...(g.x ? [{ label: g.x[0], data: g.x[1], backgroundColor: css('--s2'), borderRadius: 4, maxBarThickness: 34 }] : [])] },
          options: { layout: { padding: { top: 18 } }, plugins: { legend: { display: true, position: 'bottom' }, valueLabels: { enabled: true, format: g.f }, tooltip: pIdx }, scales: { x: noGrid, y: { display: false, beginAtZero: true } } },
        }));
      }
    };
    draw();
  };
  roadmap('dosen'); roadmap('tendik');

  show(location.hash.slice(1));
})();
