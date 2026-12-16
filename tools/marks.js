/* Playtest marks: Eric's marked headset shots, the agent's one-line reading, and Confirm / Correct.
   Self-contained (its own CSS), so the Zelda II and Cul-de-Sac pages can copy it as is:
     <section id="playtest-marks"></section>
     <script src="marks.js"></script>
     <script>PlaytestMarks.mount(document.getElementById('playtest-marks'))</script>
   Server side: tools/marks.py (GET /api/marks, GET /api/marks/img?id=&kind=marked|raw, POST /api/mark). */
(function () {
  const CSS = `
.pm{margin:18px 0 6px;font-family:inherit}
.pm-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:10px 18px;border-bottom:1px solid var(--line,#2e323d);padding-bottom:8px}
.pm-head h2{font-family:var(--serif,Georgia,serif);font-weight:normal;font-size:24px;margin:0;color:var(--gold2,#f2d77a)}
.pm-head .pm-sub{color:var(--dim,#9a978c);font-size:13px}
.pm-chips{display:flex;gap:6px;margin-left:auto;flex-wrap:wrap}
.pm-chip{background:var(--panel2,#23262f);border:1px solid var(--line,#2e323d);color:var(--text,#e9e6dc);border-radius:999px;padding:3px 11px;font-size:12px;cursor:pointer}
.pm-chip[aria-pressed=true]{border-color:var(--gold,#d9b54a);color:var(--gold2,#f2d77a)}
.pm-chip b{font-weight:600;margin-left:4px}
.pm-list{display:flex;flex-direction:column;gap:16px;margin-top:14px}
.pm-card{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1fr);gap:14px;background:var(--panel,#1c1e25);border:1px solid var(--line,#2e323d);border-left:4px solid var(--pm-c,#9a978c);border-radius:6px;padding:12px}
.pm-card[data-s=new]{--pm-c:var(--gold,#d9b54a)} .pm-card[data-s=confirmed]{--pm-c:var(--ok,#58c27d)}
.pm-card[data-s=corrected]{--pm-c:var(--warn,#e2a23b)} .pm-card[data-s=fixed]{--pm-c:#6aa8e8}
.pm-fig{margin:0;position:relative}
.pm-fig img{display:block;width:100%;height:auto;max-height:72vh;object-fit:contain;border-radius:4px;cursor:zoom-in;background:#000;transition:transform .15s ease}
.pm-fig img:hover{transform:scale(1.008)}
.pm-fig figcaption{position:absolute;left:6px;top:6px;background:#000b;color:#fff;font-size:11px;padding:2px 7px;border-radius:3px;letter-spacing:.4px;text-transform:uppercase}
.pm-side{display:flex;flex-direction:column;gap:10px;min-width:0}
.pm-title{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.pm-name{font-family:var(--mono,monospace);font-size:12px;color:var(--dim,#9a978c)}
.pm-badge{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.6px;padding:2px 8px;border-radius:3px;background:var(--pm-c,#9a978c);color:#111}
.pm-reading{font-size:16px;line-height:1.4;color:var(--text,#e9e6dc)}
.pm-reading.pm-wait{color:var(--dim,#9a978c);font-style:italic;font-size:14px}
.pm-label{font-size:11px;text-transform:uppercase;letter-spacing:.6px;color:var(--dim,#9a978c);margin-bottom:2px}
.pm-note{font-size:14px;line-height:1.4;border-left:2px solid var(--pm-c,#9a978c);padding-left:8px}
.pm-btns{display:flex;gap:8px;flex-wrap:wrap}
.pm-btn{border:1px solid var(--line,#2e323d);background:var(--panel2,#23262f);color:var(--text,#e9e6dc);border-radius:4px;padding:7px 14px;font-size:14px;cursor:pointer}
.pm-btn:hover{border-color:var(--gold,#d9b54a)}
.pm-btn:focus-visible,.pm-chip:focus-visible{outline:2px solid var(--gold2,#f2d77a);outline-offset:2px}
.pm-btn.ok{border-color:var(--ok,#58c27d);color:var(--ok,#58c27d)} .pm-btn.ok:hover{background:var(--ok,#58c27d);color:#111}
.pm-btn.fix{border-color:var(--warn,#e2a23b);color:var(--warn,#e2a23b)} .pm-btn.fix:hover{background:var(--warn,#e2a23b);color:#111}
.pm-btn.go{background:var(--gold,#d9b54a);color:#111;border-color:var(--gold,#d9b54a)}
.pm-box textarea{width:100%;box-sizing:border-box;min-height:74px;background:#0f1014;color:var(--text,#e9e6dc);border:1px solid var(--warn,#e2a23b);border-radius:4px;padding:8px;font:inherit;font-size:14px;resize:vertical}
.pm-msg{font-size:12px;color:var(--bad,#e0584e)}
.pm-empty{color:var(--dim,#9a978c);padding:12px 0}
.pm-lb{position:fixed;inset:0;background:#000e;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
.pm-lb img{max-width:98vw;max-height:90vh;object-fit:contain}
.pm-lb .pm-lbbar{color:#ddd;font-size:13px;display:flex;gap:10px;align-items:center}
@media (max-width:820px){.pm-card{grid-template-columns:1fr}}`;

  const ORDER = ['new', 'corrected', 'fixed', 'confirmed'];
  const LABEL = { new: 'New', corrected: 'Corrected', fixed: 'Fixed', confirmed: 'Confirmed' };

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== null && v !== undefined) n.setAttribute(k, v);
    }
    for (const k of kids) if (k !== null && k !== undefined) n.append(k.nodeType ? k : String(k));
    return n;
  }

  function mount(root, opts) {
    const o = Object.assign({ list: '/api/marks', img: '/api/marks/img', post: '/api/mark', title: 'Playtest marks', every: 15000 }, opts);
    if (!document.getElementById('pm-css')) document.head.append(el('style', { id: 'pm-css' }, CSS));
    let shots = [], filter = 'all', editing = null;
    const src = (s, kind) => `${o.img}?id=${encodeURIComponent(s.id)}&kind=${kind}&t=${s.t}`;

    function lightbox(s, kind) {
      let k = kind;
      const img = el('img', { alt: '' }), cap = el('span');
      const show = () => { img.src = src(s, k); cap.textContent = `${s.stem} · ${k}${s.has_raw ? ' · click or Space flips marked/raw · Esc closes' : ' · Esc closes'}`; };
      const close = () => { box.remove(); document.removeEventListener('keydown', key); };
      const flip = () => { if (s.has_raw) { k = k === 'marked' ? 'raw' : 'marked'; show(); } };
      const key = e => { if (e.key === 'Escape') close(); else if (e.key === ' ') { e.preventDefault(); flip(); } };
      const box = el('div', { class: 'pm-lb', role: 'dialog', 'aria-label': 'Full-size shot', onclick: e => { e.target === img ? flip() : close(); } },
        img, el('div', { class: 'pm-lbbar' }, cap));
      show(); document.body.append(box); document.addEventListener('keydown', key);
    }

    async function send(s, answer, text, msgEl) {
      msgEl.textContent = '';
      try {
        const r = await fetch(o.post, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: s.id, answer, text }) });
        const j = await r.json();
        if (!j.ok) { msgEl.textContent = j.message || 'not saved'; return; }
        editing = null; await load();
      } catch (e) { msgEl.textContent = 'not saved: ' + e; }
    }

    function card(s) {
      const msg = el('div', { class: 'pm-msg', role: 'status' });
      const fig = (kind, label) => el('figure', { class: 'pm-fig' },
        el('img', { src: src(s, kind), loading: 'lazy', alt: `${s.stem} ${kind}`, onclick: () => lightbox(s, kind) }), el('figcaption', {}, label));
      const side = el('div', { class: 'pm-side' },
        el('div', { class: 'pm-title' }, el('span', { class: 'pm-badge' }, LABEL[s.status]), el('span', { class: 'pm-name' }, `${s.folder} · ${s.stem}`)),
        s.has_raw ? fig('raw', 'raw shot') : null,
        el('div', {}, el('div', { class: 'pm-label' }, 'Agent reads it as'),
          el('div', { class: 'pm-reading' + (s.reading ? '' : ' pm-wait') }, s.reading || 'Waiting for the agent\'s reading…')));
      if (s.answer === 'correct' && s.text) side.append(el('div', {}, el('div', { class: 'pm-label' }, `Your correction · ${s.at || ''}`), el('div', { class: 'pm-note' }, s.text)));
      if (s.fixed) side.append(el('div', {}, el('div', { class: 'pm-label' }, `Fixed · ${s.fixed_at || ''}`), el('div', { class: 'pm-note' }, s.fixed)));
      if (editing === s.id) {
        const ta = el('textarea', { 'aria-label': 'What you actually marked', placeholder: 'What did you actually mark? (what is wrong, and what it should be)' });
        ta.value = s.answer === 'correct' ? (s.text || '') : '';
        side.append(el('div', { class: 'pm-box' }, ta), el('div', { class: 'pm-btns' },
          el('button', { class: 'pm-btn go', onclick: () => send(s, 'correct', ta.value, msg) }, 'Save correction'),
          el('button', { class: 'pm-btn', onclick: () => { editing = null; draw(); } }, 'Cancel')), msg);
        setTimeout(() => ta.focus(), 0);
      } else {
        side.append(el('div', { class: 'pm-btns' },
          el('button', { class: 'pm-btn ok', disabled: s.reading ? null : 'true', title: s.reading ? 'The reading is right' : 'Nothing to confirm yet',
            onclick: () => send(s, 'confirm', '', msg) }, s.answer === 'confirm' ? 'Confirmed ✓' : 'Confirm'),
          el('button', { class: 'pm-btn fix', onclick: () => { editing = s.id; draw(); } }, s.answer === 'correct' ? 'Edit correction' : 'Correct')), msg);
      }
      return el('article', { class: 'pm-card', 'data-s': s.status, id: 'pm-' + s.id.replace(/[^A-Za-z0-9]/g, '_') }, fig('marked', 'your marks'), side);
    }

    function draw() {
      const counts = Object.fromEntries(ORDER.map(k => [k, shots.filter(s => s.status === k).length]));
      const chip = (k, text, n) => el('button', { class: 'pm-chip', 'aria-pressed': String(filter === k), onclick: () => { filter = k; draw(); } }, text, el('b', {}, n));
      const shown = filter === 'all' ? shots : shots.filter(s => s.status === filter);
      root.replaceChildren(el('div', { class: 'pm' },
        el('div', { class: 'pm-head' }, el('h2', {}, o.title),
          el('span', { class: 'pm-sub' }, 'Shots you marked on the headset. Newest first. Click a shot for full size.'),
          el('div', { class: 'pm-chips' }, chip('all', 'All', shots.length), ...ORDER.map(k => chip(k, LABEL[k], counts[k])))),
        shown.length ? el('div', { class: 'pm-list' }, ...shown.map(card))
          : el('div', { class: 'pm-empty' }, shots.length ? 'Nothing in this filter.' : 'No marked shots yet.')));
    }

    async function load() {
      try {
        const r = await fetch(o.list, { cache: 'no-store' });
        if (!r.ok) throw Error(r.status);
        const next = await r.json();
        if (JSON.stringify(next) === JSON.stringify(shots) && root.querySelector('.pm')) return;   // no flicker
        shots = next;
      } catch (e) {
        root.replaceChildren(el('div', { class: 'pm pm-empty' }, `${o.title}: could not load (${e})`)); return;
      }
      draw();
    }

    load();
    // Pick up new readings and shots, but never redraw while Eric is typing a correction.
    setInterval(() => { if (!editing && !document.querySelector('.pm-lb')) load(); }, o.every);
  }

  window.PlaytestMarks = { mount };
})();
