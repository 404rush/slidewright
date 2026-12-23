// Shared helpers for preview decks. Each theme file calls render([...6 slides]).
// P(x,y,w,h): absolute-position style fragment.
function P(x, y, w, h) {
  let s = `position:absolute;left:${x}px;top:${y}px;`;
  if (w != null) s += `width:${w}px;`;
  if (h != null) s += `height:${h}px;`;
  return s;
}
function render(slides) {
  document.body.insertAdjacentHTML('beforeend', slides.map(s =>
    typeof s === 'string' ? `<section class="slide">${s}</section>`
      : `<section class="slide" style="${s.bg ? 'background:' + s.bg + ';' : ''}${s.st || ''}">${s.h}</section>`).join(''));
}
const fmt = v => (typeof v === 'number' ? v.toLocaleString('en-US') : v);

// Vertical bars. o: w,h,data[[label,val]],max,color,focus,fc,font,lab,val(valFmt),grid,base,rx,gap,fs,vfs,stroke,sw,fill(fn i->fill),top(lab)
function bars(o) {
  const w = o.w, h = o.h, n = o.data.length, pad = o.pad ?? 28, gap = o.gap ?? 0.35;
  const max = o.max ?? Math.max(...o.data.map(d => d[1])) * 1.12;
  const bw = (w / n) * (1 - gap), step = w / n, ch = h - pad - 22;
  let g = '';
  if (o.grid) for (let k = 1; k <= 3; k++) { const y = 22 + ch - ch * k / 3; g += `<line x1="0" x2="${w}" y1="${y}" y2="${y}" stroke="${o.grid}" stroke-width="1"/>`; }
  o.data.forEach((d, i) => {
    const bh = ch * d[1] / max, x = i * step + (step - bw) / 2, y = 22 + ch - bh;
    const f = o.fill ? o.fill(i, d) : (i === o.focus ? (o.fc || o.color) : o.color);
    g += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="${o.rx || 0}" fill="${f}" ${o.stroke ? `stroke="${o.stroke}" stroke-width="${o.sw || 2}"` : ''}/>`;
    if (o.val !== false) g += `<text x="${x + bw / 2}" y="${y - 7}" text-anchor="middle" font-size="${o.vfs || 13}" fill="${i === o.focus ? (o.fcText || o.lab) : o.lab}" font-weight="${i === o.focus ? 700 : 400}">${o.valFmt ? o.valFmt(d[1]) : fmt(d[1])}</text>`;
    g += `<text x="${x + bw / 2}" y="${h - 6}" text-anchor="middle" font-size="${o.fs || 12}" fill="${o.lab}">${d[0]}</text>`;
  });
  if (o.base) g += `<line x1="0" x2="${w}" y1="${22 + ch}" y2="${22 + ch}" stroke="${o.base}" stroke-width="1.5"/>`;
  return `<svg width="${w}" height="${h}" font-family="${o.font}" style="overflow:visible">${g}</svg>`;
}
// Horizontal bars. o: w,data[[label,val]],max,color,focus,fc,font,lab,lw(label width),bh,gap,valFmt,stroke,sw,fs
function hbars(o) {
  const lw = o.lw ?? 160, bh = o.bh ?? 26, gap = o.gap ?? 16, w = o.w;
  const max = o.max ?? Math.max(...o.data.map(d => d[1])) * 1.1;
  const H = o.data.length * (bh + gap);
  let g = '';
  o.data.forEach((d, i) => {
    const y = i * (bh + gap), bw = (w - lw - 70) * d[1] / max;
    const f = o.fill ? o.fill(i, d) : (i === o.focus ? (o.fc || o.color) : o.color);
    g += `<text x="0" y="${y + bh / 2 + 5}" font-size="${o.fs || 14}" fill="${o.lab}" font-weight="${i === o.focus ? 700 : 400}">${d[0]}</text>`;
    g += `<rect x="${lw}" y="${y}" width="${bw}" height="${bh}" fill="${f}" rx="${o.rx || 0}" ${o.stroke ? `stroke="${o.stroke}" stroke-width="${o.sw || 2}"` : ''}/>`;
    g += `<text x="${lw + bw + 10}" y="${y + bh / 2 + 5}" font-size="${o.fs || 14}" fill="${o.lab}" font-weight="${i === o.focus ? 700 : 400}">${o.valFmt ? o.valFmt(d[1]) : fmt(d[1])}</text>`;
  });
  return `<svg width="${w}" height="${H}" font-family="${o.font}" style="overflow:visible">${g}</svg>`;
}
// Line chart. o: w,h,labels[],series[{data,color,width,dash,name}],min,max,grid,font,lab,dots,endLabels
function line(o) {
  const w = o.w, h = o.h, pl = o.pl ?? 36, pb = 26, pt = 14;
  const all = o.series.flatMap(s => s.data);
  const min = o.min ?? Math.min(...all), max = o.max ?? Math.max(...all);
  const X = i => pl + (w - pl - (o.pr ?? 80)) * i / (o.labels.length - 1);
  const Y = v => pt + (h - pt - pb) * (1 - (v - min) / (max - min));
  let g = '';
  if (o.grid) for (let k = 0; k <= 3; k++) { const v = min + (max - min) * k / 3, y = Y(v);
    g += `<line x1="${pl}" x2="${w - (o.pr ?? 80)}" y1="${y}" y2="${y}" stroke="${o.grid}"/>`;
    if (o.ylab !== false) g += `<text x="${pl - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${o.lab}">${o.yfmt ? o.yfmt(v) : Math.round(v)}</text>`; }
  o.labels.forEach((l, i) => { if (l !== '') g += `<text x="${X(i)}" y="${h - 6}" text-anchor="middle" font-size="11" fill="${o.lab}">${l}</text>`; });
  o.series.forEach(s => {
    const pts = s.data.map((v, i) => v == null ? null : `${X(i)},${Y(v)}`).filter(Boolean).join(' ');
    g += `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="${s.width || 2}" ${s.dash ? `stroke-dasharray="${s.dash}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
    const li = s.data.length - 1 - [...s.data].reverse().findIndex(v => v != null);
    if (o.dots !== false) g += `<circle cx="${X(li)}" cy="${Y(s.data[li])}" r="${s.r || 4}" fill="${s.color}"/>`;
    if (s.name) g += `<text x="${X(li) + 10}" y="${Y(s.data[li]) + 4}" font-size="12" fill="${s.color}" font-weight="600">${s.name}</text>`;
  });
  return `<svg width="${w}" height="${h}" font-family="${o.font}" style="overflow:visible">${g}</svg>`;
}
// Table. rows[0] is the header. o: fs, hfs, hcol, col, rule, hrule, pad, num (array of right-aligned col idx), bold(row idx array), w, font
function table(rows, o) {
  const num = o.num || [], bold = o.bold || [];
  const td = (c, i, r, head) => `<${head ? 'th' : 'td'} style="text-align:${num.includes(i) ? 'right' : 'left'};padding:${o.pad || '10px 14px 10px 0'};${head ? `font-size:${o.hfs || 12}px;color:${o.hcol};font-weight:600;border-bottom:${o.hrule || '2px solid ' + o.col}` : `font-size:${o.fs || 15}px;color:${o.col};border-bottom:${o.rule};${bold.includes(r) ? 'font-weight:700' : ''}`};${(o.cw && o.cw[i]) ? 'width:' + o.cw[i] + 'px;' : ''}">${c}</${head ? 'th' : 'td'}>`;
  return `<table style="border-collapse:collapse;width:${o.w ? o.w + 'px' : '100%'};font-family:${o.font || 'inherit'};font-variant-numeric:tabular-nums">` +
    rows.map((r, ri) => `<tr>${r.map((c, ci) => td(c, ci, ri, ri === 0 && !o.nohead)).join('')}</tr>`).join('') + '</table>';
}
