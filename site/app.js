// Slidewright browser scripts. ﹏𓊝﹏
console.log('%c﹏𓊝﹏ slidewright, made by Arush Giri', 'font-size:13px');

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function toast(msg) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg; t.classList.add('on');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1600);
}
// light and dark mode: light by default, the visitor's choice is remembered
const modeBtn = $('.mode-toggle');
function setMode(dark, save) {
  const root = document.documentElement;
  if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = dark ? '#15161a' : '#f4f2ec';
  if (modeBtn) {
    const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    modeBtn.setAttribute('aria-label', label);
    modeBtn.title = label;
  }
  if (save) { try { localStorage.setItem('slidewright-mode', dark ? 'dark' : 'light'); } catch {} }
}
setMode(document.documentElement.dataset.theme === 'dark', false);
if (modeBtn) modeBtn.addEventListener('click', () => setMode(document.documentElement.dataset.theme !== 'dark', true));

async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg); }
  catch { toast('Copy failed. Select the text and copy it by hand.'); }
}

// index: search and filters
const grid = $('#library');
if (grid) {
  const cards = $$('.card', grid);
  const state = { q: '', part: 'all', group: '', mode: 'any' };
  const params = new URLSearchParams(location.search);
  if (params.get('q')) state.q = params.get('q');
  const search = $('#q'); search.value = state.q;

  function apply() {
    const q = state.q.trim().toLowerCase();
    let n = 0;
    for (const c of cards) {
      const ok = (!q || c.dataset.text.includes(q))
        && (state.part === 'all' || c.dataset.part === state.part)
        && (!state.group || c.dataset.group === state.group)
        && (state.mode === 'any' || c.dataset.mode === state.mode);
      c.hidden = !ok; if (ok) n++;
    }
    for (const g of $$('.group', grid)) g.hidden = !$$('.card', g).some(c => !c.hidden);
    for (const p of $$('.part', grid)) p.hidden = !$$(`.group[data-part="${p.dataset.part}"]`, grid).some(g => !g.hidden);
    $('#count').textContent = `${n} of ${cards.length}`;
    $('.empty').style.display = n ? 'none' : 'block';
  }
  search.addEventListener('input', () => { state.q = search.value; apply(); });
  $('#group').addEventListener('change', e => { state.group = e.target.value; apply(); });
  for (const seg of $$('.seg')) {
    seg.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      for (const x of $$('button', seg)) x.setAttribute('aria-pressed', x === b);
      state[seg.dataset.key] = b.dataset.value; apply();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== search) { e.preventDefault(); search.focus(); }
  });
  apply();
}

// theme page: copy, swatches, lightbox
const promptEl = $('#prompt');
if (promptEl) {
  $('#copy').addEventListener('click', () => copy(promptEl.textContent, 'Prompt copied'));
  for (const s of $$('.sw')) s.addEventListener('click', () => copy(s.dataset.hex, `${s.dataset.hex} copied`));
  const dlg = $('dialog'); const img = $('img', dlg); const cap = $('p', dlg);
  for (const b of $$('.gallery button')) b.addEventListener('click', () => {
    img.src = b.dataset.full; img.alt = b.dataset.cap; cap.textContent = b.dataset.cap; dlg.showModal();
  });
  dlg.addEventListener('click', () => dlg.close());
}
