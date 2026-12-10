/* Hình minh họa SVG: mặt cắt bộ máy phát âm, hình môi, bản đồ nguyên âm, sơ đồ bài thi, biểu tượng chủ đề, tranh minh họa từng phần. */
{
const ART = window.ART = {};

/* ---------- smooth closed path (Catmull–Rom) ---------- */
function smooth(pts, closed) {
  const n = pts.length, P = i => pts[(i + n) % n];
  let d = `M${P(0)[0]},${P(0)[1]}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = closed ? P(i - 1) : pts[Math.max(i - 1, 0)], p1 = P(i), p2 = P(i + 1), p3 = closed ? P(i + 2) : pts[Math.min(i + 2, n - 1)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d + (closed ? 'Z' : '');
}

/* ---------- sagittal mouth diagram ---------- */
const PLACEX = {bilabial:40, labiodental:62, dental:74, alveolar:92, postalveolar:108, retroflex:106, palatal:150, velar:205, labiovelar:205, glottal:248};
ART.mouth = function (o) {
  // o: {place, manner, voiced, lips, vowel:[h,b], label}
  const nasal = o.manner === 'nasal';
  const gap = {stop: 0, nasal: 0, affricate: 1, lateral: 0, fricative: 5, approximant: 13}[o.manner] ?? 0;
  const jaw = o.vowel ? Math.round(o.vowel[0] * 5) : (o.lips === 'open' ? 10 : o.place === 'dental' ? 4 : 2);
  let tip = [90, 196], blade = [116, 186], dors = [162, 178], back = [208, 192];
  if (o.vowel) {
    const [h, b] = o.vowel, x = 138 + b * 36, y = 140 + h * 17;
    dors = [x, y]; blade = [Math.min(x - 30, 120), Math.max(y + 10, 172 + jaw)]; tip = [86, 197 + jaw]; back = [Math.max(x + 34, 214), Math.min(y + 30, 230)];
  } else switch (o.place) {
    case 'dental': tip = [72, 172]; blade = [100, 179]; break;
    case 'alveolar': tip = [92, 148 + gap]; blade = [114, 162 + gap / 2]; dors = [160, 172]; break;
    case 'postalveolar': tip = [98, 160]; blade = [114, 142 + gap]; dors = [160, 158]; break;
    case 'retroflex': tip = [108, 150 + gap]; blade = [104, 170]; dors = [160, 170]; break;
    case 'palatal': tip = [88, 194]; blade = [112, 168]; dors = [150, 128 + gap]; break;
    case 'velar': case 'labiovelar': dors = [168, 160]; back = [205, 136 + gap]; break;
  }
  const tongue = smooth([[102, 228 + jaw], [86, 206 + jaw], tip, blade, dors, back, [236, 238], [238, 270], [205, 292], [140, 258 + jaw]], true);
  const velum = nasal ? 'M196,127 C214,134 222,150 222,174 C214,170 206,150 196,140Z' : 'M196,127 C218,128 240,138 254,150 C240,150 214,142 196,140Z';
  // lips
  const L = {closed: [0, 0, 0], teeth: [6, -8, 0], tongue: [0, 4, 0], round: [-8, 2, 4], spread: [4, 4, -2], open: [0, 10, 0], neutral: [0, 4, 0]}[o.lips || 'neutral'];
  const lipX = 30 + L[0], openGap = o.lips === 'closed' ? 0 : (o.lips === 'teeth' ? 0 : 4 + L[1] + jaw * 0.4);
  const upLip = smooth([[lipX + 36, 143], [lipX + 6, 146], [lipX - 4, 160 + L[2]], [lipX + 6, 174 - (o.lips === 'closed' ? 0 : 2)], [lipX + 38, 168]], true);
  const lowY = o.lips === 'teeth' ? 166 : 176 + openGap;
  const lowX = o.lips === 'teeth' ? lipX + 26 : lipX;
  const loLip = smooth([[lowX + 38, lowY + 2], [lowX + 6, lowY], [lowX - 4, lowY + 14 - L[2]], [lowX + 8, lowY + 28], [lowX + 38, lowY + 24]], true);
  const px = o.vowel ? null : PLACEX[o.place];
  const airOral = (() => {
    if (nasal || !px) return 'M242,266 C247,226 242,186 214,166 C186,150 140,152 104,164 L6,172';
    if (['stop', 'affricate'].includes(o.manner)) return `M242,266 C247,226 242,186 214,166 C186,150 ${Math.max(px + 30, 140)},152 ${px + 14},162`;
    return 'M242,266 C247,226 242,186 214,166 C186,150 140,152 104,164 L6,172';
  })();
  const airNasal = 'M244,240 C250,180 252,140 238,118 C200,104 120,104 64,112 L14,116';
  const contact = px && o.place !== 'glottal' ? (() => { const y = {bilabial: 175, labiodental: 168, dental: 172, alveolar: 150, postalveolar: 142, retroflex: 150, palatal: 132, velar: 138, labiovelar: 138}[o.place]; return `<circle cx="${px}" cy="${y}" r="11" fill="none" stroke="var(--sun)" stroke-width="4"/>`; })() : '';
  const fold = o.voiced ? `<path d="M214,276 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6" fill="none" stroke="var(--acc)" stroke-width="3"/><path d="M214,288 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6" fill="none" stroke="var(--acc)" stroke-width="3"/>` : `<line x1="214" y1="280" x2="252" y2="280" stroke="var(--mut)" stroke-width="3" stroke-dasharray="4 5"/>`;
  return `<svg viewBox="0 0 352 300" class="mouth" role="img" aria-label="Mặt cắt khoang miệng">
  <defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10z" fill="var(--c)"/></marker></defs>
  <path d="M110,0 C84,26 66,58 46,82 L16,110 C10,118 18,124 30,124 L42,126 C40,136 30,142 26,150 L26,214 C30,236 44,254 66,266 C110,288 170,292 210,300 L352,300 L352,0Z" fill="light-dark(#f4d9c6,#5b4335)"/>
  <path d="M46,114 L64,100 C110,86 190,88 246,102 L258,116 L258,128 C220,120 150,118 84,130Z" fill="light-dark(#3a1f22,#1c0f11)" opacity=".85"/>
  <path d="M74,148 C86,138 104,134 120,132 C150,126 178,124 198,128 L258,140 L262,298 L200,298 C170,280 130,262 100,236 L82,210Z" fill="light-dark(#5a2a30,#2a1216)"/>
  <path d="M74,148 C86,138 104,134 120,132 C150,126 178,124 198,128" fill="none" stroke="light-dark(#efe7de,#cfc6bb)" stroke-width="7" stroke-linecap="round"/>
  <path d="${velum}" fill="light-dark(#e88f97,#b9636c)"/>
  <line x1="258" y1="112" x2="262" y2="298" stroke="light-dark(#d9b39f,#7a5a49)" stroke-width="6"/>
  <path d="${tongue}" fill="light-dark(#e8737f,#c75866)" stroke="light-dark(#b9505c,#e8909a)" stroke-width="2"/>
  <path d="M64,146 L80,146 L78,172 L68,172Z" fill="#fbfbf7" stroke="#cfcfc6"/>
  <path d="M66,${184 + jaw} L78,${184 + jaw} L80,${206 + jaw} L64,${206 + jaw}Z" fill="#fbfbf7" stroke="#cfcfc6"/>
  <path d="${upLip}" fill="light-dark(#d9707a,#b4505b)"/>
  <path d="${loLip}" fill="light-dark(#d9707a,#b4505b)" transform="translate(0,${o.lips === 'teeth' ? 0 : jaw * 0.6})"/>
  <path d="${airOral}" fill="none" stroke="var(--c)" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#ah)" opacity="${nasal ? .25 : 1}"/>
  ${nasal ? `<path d="${airNasal}" fill="none" stroke="var(--c)" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#ah)"/>` : ''}
  ${['stop', 'affricate'].includes(o.manner) && px ? `<line x1="${px + 4}" y1="150" x2="${px - 2}" y2="${o.place === 'bilabial' ? 182 : 166}" stroke="var(--acc)" stroke-width="0"/>` : ''}
  ${contact}${fold}
  <g font-size="13" fill="var(--ink)" style="paint-order:stroke;stroke:var(--bg);stroke-width:3px">
   <text x="266" y="104">Khoang mũi</text><text x="266" y="146">Ngạc mềm</text><text x="266" y="206">Lưỡi</text><text x="266" y="270">Dây thanh</text>
  </g>
  <g stroke="var(--mut)" stroke-width="1"><line x1="264" y1="100" x2="240" y2="108"/><line x1="264" y1="142" x2="236" y2="142"/><line x1="264" y1="202" x2="${Math.min(back[0], 232)}" y2="${Math.max(back[1], 200)}"/><line x1="264" y1="266" x2="252" y2="276"/></g>
  </svg>`;
};

/* ---------- front lips ---------- */
ART.lips = function (shape) {
  const S = {closed: [62, 4, 0], teeth: [58, 14, 0], tongue: [56, 20, 0], round: [26, 22, 1], spread: [72, 14, 0], open: [52, 42, 0], neutral: [54, 18, 0]}[shape || 'neutral'];
  const [rx, ry, round] = S, cx = 90, cy = 60;
  const inner = shape === 'closed' ? `<path d="M${cx - rx},${cy} Q${cx},${cy + 4} ${cx + rx},${cy}" stroke="light-dark(#8e3b44,#e3a0a8)" stroke-width="3" fill="none"/>` :
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="light-dark(#3a1f22,#1c0f11)"/>
     ${['teeth', 'spread', 'neutral', 'tongue', 'open'].includes(shape) ? `<clipPath id="lc${shape}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><g clip-path="url(#lc${shape})"><rect x="${cx - rx}" y="${cy - ry - 2}" width="${rx * 2}" height="${shape === 'teeth' ? ry + 8 : Math.max(8, ry * .55)}" fill="#fbfbf7"/>${shape !== 'teeth' ? `<rect x="${cx - rx}" y="${cy + ry - Math.max(6, ry * .4)}" width="${rx * 2}" height="${ry}" fill="#fbfbf7"/>` : ''}${shape === 'tongue' ? `<ellipse cx="${cx}" cy="${cy + 4}" rx="${rx * .55}" ry="9" fill="light-dark(#e8737f,#c75866)"/>` : ''}${shape === 'open' ? `<ellipse cx="${cx}" cy="${cy + ry * .6}" rx="${rx * .7}" ry="${ry * .45}" fill="light-dark(#e8737f,#c75866)"/>` : ''}</g>` : ''}`;
  const lipW = round ? 16 : 11;
  return `<svg viewBox="0 0 180 120" class="lipsv" role="img" aria-label="Hình môi nhìn thẳng">
   <ellipse cx="${cx}" cy="${cy}" rx="${rx + lipW}" ry="${ry + lipW + (shape === 'closed' ? 8 : 0)}" fill="light-dark(#d9707a,#b4505b)"/>
   <ellipse cx="${cx}" cy="${cy - (ry + lipW) * .55}" rx="${(rx + lipW) * .5}" ry="4" fill="#fff" opacity=".25"/>
   ${inner}</svg>`;
};

/* ---------- vowel chart ---------- */
const VOW = [['iː', 0, 0], ['ɪ', .7, .35], ['e', 1.8, .1], ['æ', 2.7, .15], ['ə', 1.5, 1], ['ɜː', 1.15, 1], ['ʌ', 2.2, 1.2], ['uː', 0, 2], ['ʊ', .7, 1.7], ['ɔː', 1.9, 2], ['ɑː', 3, 2]];
ART.vowelChart = function (cur, to) {
  const W = 320, H = 230, pos = (h, b) => { const xf = 40 + h / 3 * 80, x = xf + b / 2 * (280 - xf); return [x, 26 + h / 3 * 170]; };
  let s = `<svg viewBox="-30 -4 ${W + 50} ${H + 4}" class="vchart" role="img" aria-label="Bản đồ nguyên âm"><path d="M40,26 L280,26 L280,196 L120,196Z" fill="var(--card)" stroke="var(--line)" stroke-width="2"/>
   <line x1="160" y1="26" x2="200" y2="196" stroke="var(--line)"/><line x1="67" y1="83" x2="280" y2="83" stroke="var(--line)"/><line x1="93" y1="140" x2="280" y2="140" stroke="var(--line)"/>
   <text x="40" y="16" font-size="12" fill="var(--mut)">Lưỡi trước</text><text x="300" y="16" font-size="12" fill="var(--mut)" text-anchor="end">Lưỡi sau</text>
   <text x="-26" y="32" font-size="12" fill="var(--mut)">Cao</text><text x="80" y="216" font-size="12" fill="var(--mut)">Thấp (mở miệng)</text>`;
  if (cur && to) { const a = pos(cur[0], cur[1]), b = pos(to[0], to[1]); s += `<defs><marker id="va" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--acc)"/></marker></defs><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--acc)" stroke-width="4" marker-end="url(#va)"/>`; }
  VOW.forEach(([sym, h, b]) => { const [x, y] = pos(h, b); const on = cur && Math.abs(cur[0] - h) < .05 && Math.abs(cur[1] - b) < .05; s += `<circle cx="${x}" cy="${y}" r="${on ? 17 : 13}" fill="${on ? 'var(--acc)' : 'var(--bg)'}" stroke="${on ? 'var(--acc)' : 'var(--pc,var(--c))'}" stroke-width="2"/><text x="${x}" y="${y + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="${on ? '#fff' : 'var(--ink)'}">${sym}</text>`; });
  if (cur && !VOW.some(v => Math.abs(cur[0] - v[1]) < .05 && Math.abs(cur[1] - v[2]) < .05)) { const [x, y] = pos(cur[0], cur[1]); s += `<circle cx="${x}" cy="${y}" r="10" fill="var(--acc)"/>`; }
  return s + '</svg>';
};

/* ---------- part illustrations ---------- */
ART.banner = function (pid) {
  const C = 'var(--pc)';
  const scenes = {
    p1: `<rect x="20" y="70" width="110" height="18" rx="3" fill="${C}"/><rect x="28" y="52" width="100" height="18" rx="3" fill="var(--sun)"/><rect x="16" y="34" width="104" height="18" rx="3" fill="var(--acc)"/><rect x="20" y="70" width="110" height="5" fill="#fff" opacity=".3"/>
      <rect x="140" y="28" width="44" height="44" rx="8" fill="var(--bg)" stroke="${C}" stroke-width="3"/><text x="162" y="60" font-size="26" font-weight="800" text-anchor="middle" fill="${C}">Aa</text><ellipse cx="80" cy="92" rx="70" ry="5" fill="var(--line)"/>`,
    p2: `<path d="M50,70 C50,20 150,20 150,70" fill="none" stroke="${C}" stroke-width="10" stroke-linecap="round"/><rect x="36" y="60" width="26" height="36" rx="10" fill="${C}"/><rect x="138" y="60" width="26" height="36" rx="10" fill="${C}"/>
      <g stroke="var(--acc)" stroke-width="4" stroke-linecap="round"><line x1="80" y1="70" x2="80" y2="86"/><line x1="92" y1="60" x2="92" y2="96"/><line x1="104" y1="66" x2="104" y2="90"/><line x1="116" y1="72" x2="116" y2="84"/></g><ellipse cx="100" cy="104" rx="70" ry="4" fill="var(--line)"/>`,
    p3: `<path d="M20,20 h96 a10,10 0 0 1 10,10 v36 a10,10 0 0 1 -10,10 h-60 l-18,16 v-16 h-18 a10,10 0 0 1 -10,-10 v-36 a10,10 0 0 1 10,-10z" fill="${C}"/><path d="M96,44 h80 a10,10 0 0 1 10,10 v30 a10,10 0 0 1 -10,10 h-10 v14 l-16,-14 h-54 a10,10 0 0 1 -10,-10 v-30 a10,10 0 0 1 10,-10z" fill="var(--sun)"/>
      <g fill="#fff"><circle cx="46" cy="48" r="5"/><circle cx="66" cy="48" r="5"/><circle cx="86" cy="48" r="5"/></g><path d="M118,70 q22,14 44,0" stroke="#3a2a00" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    p4: `<path d="M20,30 C50,22 80,26 100,36 L100,96 C80,86 50,84 20,92Z" fill="var(--bg)" stroke="${C}" stroke-width="3"/><path d="M180,30 C150,22 120,26 100,36 L100,96 C120,86 150,84 180,92Z" fill="var(--bg)" stroke="${C}" stroke-width="3"/>
      <g stroke="var(--line)" stroke-width="3"><line x1="32" y1="44" x2="88" y2="48"/><line x1="32" y1="56" x2="88" y2="60"/><line x1="32" y1="68" x2="80" y2="71"/><line x1="112" y1="48" x2="168" y2="44"/><line x1="112" y1="60" x2="168" y2="56"/></g>
      <circle cx="140" cy="70" r="20" fill="color-mix(in srgb,var(--sun) 45%,transparent)" stroke="var(--acc)" stroke-width="6"/><line x1="154" y1="84" x2="176" y2="106" stroke="var(--acc)" stroke-width="8" stroke-linecap="round"/>`,
    p6: `<g font-weight="800" font-size="15" text-anchor="middle" fill="#fff">${['A1','A2','B1','B2','C1','C2'].map((t,i)=>`<rect x="${14+i*30}" y="${86-i*13}" width="26" height="${18+i*13}" rx="4" fill="${C}" opacity="${.45+i*.11}"/><text x="${27+i*30}" y="${100}" >${t}</text>`).join('')}</g><circle cx="176" cy="20" r="10" fill="var(--sun)"/>`,
    p7: `<rect x="16" y="20" width="84" height="80" rx="4" fill="var(--bg)" stroke="${C}" stroke-width="3"/><g stroke="var(--line)" stroke-width="3"><line x1="28" y1="40" x2="88" y2="40"/><line x1="28" y1="54" x2="88" y2="54"/><line x1="28" y1="68" x2="74" y2="68"/></g><text x="30" y="92" font-size="13" font-weight="800" fill="${C}">VI→EN</text><path d="M118,66 C118,30 178,30 178,66" fill="none" stroke="${C}" stroke-width="8" stroke-linecap="round"/><rect x="108" y="58" width="20" height="30" rx="8" fill="${C}"/><rect x="168" y="58" width="20" height="30" rx="8" fill="${C}"/><g stroke="var(--acc)" stroke-width="4" stroke-linecap="round"><line x1="140" y1="68" x2="140" y2="80"/><line x1="148" y1="62" x2="148" y2="86"/><line x1="156" y1="68" x2="156" y2="80"/></g>`,
    p5: `<rect x="30" y="14" width="96" height="92" rx="4" fill="var(--bg)" stroke="${C}" stroke-width="3"/><g stroke="var(--line)" stroke-width="3"><line x1="44" y1="34" x2="112" y2="34"/><line x1="44" y1="48" x2="112" y2="48"/><line x1="44" y1="62" x2="100" y2="62"/><line x1="44" y1="76" x2="108" y2="76"/></g>
      <g transform="rotate(35 150 60)"><rect x="140" y="10" width="16" height="84" rx="3" fill="${C}"/><path d="M140,94 L156,94 L148,112Z" fill="var(--sun)"/><rect x="140" y="10" width="16" height="12" fill="var(--acc)"/></g>`
  };
  return `<svg viewBox="0 0 200 116" class="banner" aria-hidden="true">${scenes[pid] || ''}</svg>`;
};

/* ---------- topic icons ---------- */
const IC = {
 family:`<circle cx="22" cy="20" r="8"/><circle cx="42" cy="20" r="8"/><circle cx="32" cy="38" r="6"/><path d="M8,58 C8,40 36,40 36,58Z"/><path d="M28,58 C28,40 56,40 56,58Z"/>`,
 brain:`<path d="M20,14 C8,14 6,30 12,34 C6,40 12,54 24,50 C28,58 40,58 42,50 C54,54 58,40 52,34 C58,26 52,12 40,14 C36,6 24,6 20,14Z"/><path d="M32,12 V54" stroke="var(--bg)" stroke-width="3" fill="none"/>`,
 apple:`<path d="M32,18 C20,10 6,18 8,34 C10,50 22,60 32,54 C42,60 54,50 56,34 C58,18 44,10 32,18Z"/><path d="M32,18 C32,10 36,6 42,4" stroke="var(--ink)" stroke-width="3" fill="none"/>`,
 sun:`<circle cx="32" cy="30" r="12"/><g stroke-width="4" stroke-linecap="round"><line x1="32" y1="6" x2="32" y2="12"/><line x1="32" y1="48" x2="32" y2="54"/><line x1="8" y1="30" x2="14" y2="30"/><line x1="50" y1="30" x2="56" y2="30"/><line x1="15" y1="13" x2="19" y2="17"/><line x1="45" y1="43" x2="49" y2="47"/><line x1="49" y1="13" x2="45" y2="17"/><line x1="19" y1="43" x2="15" y2="47"/></g>`,
 cap:`<path d="M32,10 L60,24 L32,38 L4,24Z"/><path d="M16,30 V44 C24,52 40,52 48,44 V30 L32,38Z"/><line x1="56" y1="26" x2="56" y2="44" stroke-width="3"/>`,
 talk:`<path d="M6,10 h36 a6,6 0 0 1 6,6 v18 a6,6 0 0 1 -6,6 h-22 l-10,10 v-10 h-4 a6,6 0 0 1 -6,-6 v-18 a6,6 0 0 1 6,-6z"/><text x="24" y="32" font-size="14" font-weight="800" fill="var(--bg)" stroke="none" text-anchor="middle">ABC</text><path d="M40,30 h16 a4,4 0 0 1 4,4 v14 a4,4 0 0 1 -4,4 h-2 v8 l-8,-8 h-6Z" opacity=".55"/>`,
 plane:`<path d="M4,34 L60,10 L48,28 L60,32 L36,40 L28,58 L22,42 Z"/>`,
 clock:`<circle cx="32" cy="32" r="24"/><path d="M32,16 V32 L44,40" stroke="var(--bg)" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 leaf:`<path d="M8,56 C8,20 30,6 58,6 C58,34 44,56 8,56Z"/><path d="M8,56 C24,40 36,28 50,16" stroke="var(--bg)" stroke-width="3" fill="none"/>`,
 planet:`<circle cx="32" cy="32" r="16"/><ellipse cx="32" cy="34" rx="30" ry="9" fill="none" stroke-width="4" transform="rotate(-18 32 34)"/>`,
 bulb:`<path d="M32,6 C18,6 10,18 14,30 C16,38 22,40 22,48 H42 C42,40 48,38 50,30 C54,18 46,6 32,6Z"/><rect x="24" y="50" width="16" height="8" rx="2"/>`,
 chip:`<rect x="16" y="16" width="32" height="32" rx="4"/><g stroke-width="3"><line x1="24" y1="6" x2="24" y2="16"/><line x1="40" y1="6" x2="40" y2="16"/><line x1="24" y1="48" x2="24" y2="58"/><line x1="40" y1="48" x2="40" y2="58"/><line x1="6" y1="24" x2="16" y2="24"/><line x1="6" y1="40" x2="16" y2="40"/><line x1="48" y1="24" x2="58" y2="24"/><line x1="48" y1="40" x2="58" y2="40"/></g>`,
 globe:`<circle cx="32" cy="32" r="24"/><g stroke="var(--bg)" stroke-width="3" fill="none"><ellipse cx="32" cy="32" rx="10" ry="24"/><line x1="8" y1="32" x2="56" y2="32"/><path d="M12,20 H52 M12,44 H52"/></g>`,
 city:`<rect x="6" y="28" width="14" height="30"/><rect x="22" y="10" width="16" height="48"/><rect x="40" y="22" width="18" height="36"/><g fill="var(--bg)"><rect x="26" y="16" width="4" height="4"/><rect x="32" y="16" width="4" height="4"/><rect x="26" y="26" width="4" height="4"/><rect x="32" y="26" width="4" height="4"/><rect x="44" y="28" width="4" height="4"/><rect x="50" y="28" width="4" height="4"/></g>`,
 case:`<rect x="6" y="20" width="52" height="34" rx="4"/><path d="M24,20 V14 a4,4 0 0 1 4,-4 h8 a4,4 0 0 1 4,4 V20" fill="none" stroke-width="4"/><rect x="6" y="32" width="52" height="4" fill="var(--bg)"/>`,
 palette:`<path d="M32,6 C14,6 4,20 6,34 C8,48 22,58 34,56 C40,55 40,48 36,44 C33,40 36,34 42,36 C52,38 60,32 58,22 C56,12 46,6 32,6Z"/><g fill="var(--bg)"><circle cx="20" cy="24" r="4"/><circle cx="30" cy="16" r="4"/><circle cx="42" cy="18" r="4"/><circle cx="18" cy="38" r="4"/></g>`,
 earth:`<circle cx="32" cy="32" r="24"/><path d="M16,20 C24,18 26,28 20,32 C16,36 22,44 28,46 M38,12 C36,20 44,22 48,26 C52,30 46,38 42,42" stroke="var(--bg)" stroke-width="3" fill="none"/>`,
 wind:`<line x1="32" y1="28" x2="32" y2="60" stroke-width="4"/><path d="M32,28 L30,4 L35,4Z"/><path d="M32,28 L54,40 L52,44Z"/><path d="M32,28 L10,40 L12,44Z"/><circle cx="32" cy="28" r="4"/>`,
 scale:`<line x1="32" y1="8" x2="32" y2="54" stroke-width="4"/><line x1="10" y1="16" x2="54" y2="16" stroke-width="4"/><path d="M4,36 L10,18 L16,36Z M48,36 L54,18 L60,36Z"/><rect x="20" y="52" width="24" height="6" rx="2"/>`,
 news:`<rect x="6" y="10" width="44" height="46" rx="3"/><path d="M50,22 h8 v30 a4,4 0 0 1 -8,0Z" opacity=".6"/><g fill="var(--bg)"><rect x="12" y="16" width="32" height="8"/><rect x="12" y="30" width="14" height="12"/><rect x="30" y="30" width="14" height="3"/><rect x="30" y="37" width="14" height="3"/><rect x="12" y="46" width="32" height="3"/></g>`,
 heart:`<path d="M32,56 C10,40 4,28 8,18 C12,8 26,6 32,16 C38,6 52,8 56,18 C60,28 54,40 32,56Z"/><path d="M14,32 H24 L28,24 L34,40 L38,32 H50" stroke="var(--bg)" stroke-width="3" fill="none"/>`,
 tree:`<rect x="28" y="38" width="8" height="20"/><circle cx="32" cy="24" r="18"/>`,
 paw:`<ellipse cx="32" cy="42" rx="14" ry="11"/><circle cx="16" cy="26" r="6"/><circle cx="26" cy="16" r="6"/><circle cx="38" cy="16" r="6"/><circle cx="48" cy="26" r="6"/>`,
 column:`<path d="M6,16 L32,4 L58,16Z"/><rect x="10" y="18" width="44" height="4"/><rect x="14" y="24" width="7" height="26"/><rect x="28" y="24" width="7" height="26"/><rect x="42" y="24" width="7" height="26"/><rect x="8" y="52" width="48" height="6"/>`,
 coin:`<circle cx="26" cy="36" r="18"/><circle cx="40" cy="24" r="18" opacity=".6"/><text x="26" y="42" font-size="18" font-weight="800" text-anchor="middle" fill="var(--bg)" stroke="none">$</text>`,
 home:`<path d="M6,30 L32,8 L58,30 V56 H6Z"/><rect x="26" y="38" width="12" height="18" fill="var(--bg)"/>`,
 flask:`<path d="M24,6 H40 V22 L56,52 a4,4 0 0 1 -4,6 H12 a4,4 0 0 1 -4,-6 L24,22Z"/><path d="M16,42 H48" stroke="var(--bg)" stroke-width="3"/>`,
 food:`<path d="M6,30 H58 C58,46 46,56 32,56 C18,56 6,46 6,30Z"/><path d="M20,24 C18,16 24,12 22,4 M32,24 C30,16 36,12 34,4 M44,24 C42,16 48,12 46,4" stroke-width="3" fill="none"/>`
};
const VOCAB_IC = {vocab:['family','brain','apple','sun','cap','talk','plane','clock','leaf','planet','bulb','chip','globe','city','case','palette','earth','wind','scale','news'],
  lvoc:['talk','case','plane','city','column','leaf','cap','cap','food','flask'], rtv:['column','chip','talk','coin','tree','paw','earth','heart','brain','palette'], w2c:[]};
ART.topicIcon = function (mod, i) {
  const n = (VOCAB_IC[mod] || [])[i]; if (!n) return '';
  return `<svg viewBox="0 0 64 64" class="ticon" aria-hidden="true"><g fill="var(--pc)" stroke="var(--pc)" stroke-width="0">${IC[n]}</g></svg>`;
};

/* ---------- teaching figures ---------- */
ART.fig = {
 listen: () => `<div class="tl4">${[['Part 1','Hội thoại · đời sống','Câu 1–10','2 người: đặt phòng, đăng ký'],['Part 2','Độc thoại · đời sống','Câu 11–20','1 người: giới thiệu địa điểm'],['Part 3','Hội thoại · học thuật','Câu 21–30','2–4 người: thảo luận bài tập'],['Part 4','Độc thoại · học thuật','Câu 31–40','Bài giảng đại học']].map((p, i) => `<div class="tlc" style="--k:${i}"><svg viewBox="0 0 60 40" aria-hidden="true">${i % 2 === 0 ? '<circle cx="18" cy="14" r="7"/><circle cx="42" cy="14" r="7"/><path d="M6,38 C6,24 30,24 30,38Z M30,38 C30,24 54,24 54,38Z"/>' : '<circle cx="30" cy="12" r="8"/><path d="M14,38 C14,22 46,22 46,38Z"/>'}${i === 2 ? '<circle cx="54" cy="18" r="5" opacity=".6"/>' : ''}${i === 3 ? '<rect x="48" y="16" width="10" height="20" rx="2" opacity=".6"/>' : ''}</svg><b>${p[0]}</b><span>${p[1]}</span><em>${p[2]}</em><small>${p[3]}</small></div>`).join('')}</div><p class="why">Độ khó tăng dần. Nghe ~30 phút, mỗi đoạn phát một lần; thi giấy thêm 10 phút chép đáp án.</p>`,
 readtime: () => `<div class="stackbar">${[['Passage 1', 17, 'dễ nhất'], ['Passage 2', 20, 'trung bình'], ['Passage 3', 23, 'khó nhất']].map((p, i) => `<div style="flex:${p[1]};--k:${i}"><b>${p[1]}′</b><span>${p[0]} · ${p[2]}</span></div>`).join('')}</div>`,
 tfng: () => `<div class="tree"><div class="node">Tìm câu liên quan trong bài</div><div class="arrow">↓</div><div class="node">Bài có nói về thông tin này không?</div><div class="split"><div><div class="arrow">Không / không đủ ↓</div><div class="leaf ng">NOT GIVEN</div></div><div><div class="arrow">Có ↓</div><div class="node">Bài khẳng định cùng ý hay ngược ý?</div><div class="split"><div><div class="arrow">Cùng ↓</div><div class="leaf t">TRUE / YES</div></div><div><div class="arrow">Ngược ↓</div><div class="leaf f">FALSE / NO</div></div></div></div></div></div>`,
 task1: () => `<div class="blocks">${[['Introduction', '1 câu · paraphrase đề', 20], ['Overview', '2 đặc điểm chính · không số liệu', 35], ['Body 1', 'nhóm số liệu thứ nhất', 55], ['Body 2', 'nhóm số liệu thứ hai', 55]].map((b, i) => `<div style="--w:${b[2]}%;--k:${i}"><b>${b[0]}</b><span>${b[1]}</span></div>`).join('')}</div><p class="why">Độ dài thanh ≈ tỉ lệ số từ. Tổng 160–190 từ, 20 phút.</p>`,
 essay: () => `<div class="blocks">${[['Introduction', 'paraphrase + thesis · ~40 từ', 25], ['Body 1', 'TS → giải thích → ví dụ · ~100 từ', 62], ['Body 2', 'TS → giải thích → ví dụ · ~100 từ', 62], ['Conclusion', 'tóm tắt + nhắc lập trường · ~35 từ', 22]].map((b, i) => `<div style="--w:${b[2]}%;--k:${i}"><b>${b[0]}</b><span>${b[1]}</span></div>`).join('')}</div><p class="why">Tổng 260–300 từ, 40 phút: 5′ lập dàn ý · 30′ viết · 5′ soát lỗi.</p>`,
 inton: () => {
   const row = (txt, d, lab) => `<div class="inrow"><svg viewBox="0 0 300 60" aria-hidden="true"><path d="${d}" fill="none" stroke="var(--pc)" stroke-width="4" stroke-linecap="round" marker-end="url(#ia)"/><defs><marker id="ia" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--pc)"/></marker></defs></svg><div><b>${txt}</b> <button class="say" data-say="${txt}">▶</button><br><span class="why">${lab}</span></div></div>`;
   return row("It's in the drawer.", 'M10,30 L200,30 C230,30 250,20 260,52', 'Xuống giọng ↘ — khẳng định, chắc chắn') + row('Is it in the drawer?', 'M10,40 L200,40 C230,40 250,48 262,10', 'Lên giọng ↗ — câu hỏi Yes/No') + row('Well, I think so…', 'M10,30 L170,30 C200,30 210,52 230,48 C250,44 255,20 266,14', 'Xuống–lên ↘↗ — dè dặt, còn ý');
 },
 stress: () => [['photograph', [1, 0, 0], 'PHO-to-graph'], ['photographer', [0, 1, 0, 0], 'pho-TO-gra-pher'], ['photographic', [0, 0, 1, 0], 'pho-to-GRA-phic'], ['education', [0, 0, 1, 0], 'e-du-CA-tion']].map(([w, p, sy]) => `<div class="bub"><div class="bubs">${sy.split('-').map((s, i) => `<span class="${p[i] ? 'big' : ''}">${s.toLowerCase()}</span>`).join('')}</div><button class="say" data-say="${w}">▶ ${w}</button></div>`).join(''),
 thought: () => `<div class="tg">${['When I was a CHILD', 'my GRANDmother', 'used to tell me STORies', 'about the WAR.'].map(g => `<span>${g.replace(/([A-Z]{2,}[a-z]*)/g, '<b>$1</b>')}</span>`).join('<i>/</i>')}</div><button class="btn sm" data-say="When I was a child, my grandmother used to tell me stories about the war.">▶ Nghe câu</button><p class="why">Mỗi khối = một cụm ý; chữ in hoa = từ nhấn; “/” = ngắt nhẹ.</p>`,
 speak: () => `<div class="tl3"><div style="flex:4.5"><b>Part 1</b><span>4–5 phút · câu hỏi ngắn về bạn</span></div><div style="flex:1;--k:1"><b>1′</b><span>chuẩn bị</span></div><div style="flex:2;--k:1"><b>Part 2</b><span>nói 1–2 phút</span></div><div style="flex:4.5;--k:2"><b>Part 3</b><span>4–5 phút · thảo luận</span></div></div><p class="why">Tổng 11–14 phút.</p>`,
 are: () => `<div class="are"><div class="a"><b>A</b>nswer<span>Trả lời thẳng</span></div><i>→</i><div class="r"><b>R</b>eason<span>Vì sao?</span></div><i>→</i><div class="e"><b>E</b>xample<span>Chi tiết của bạn</span></div></div>`,
 p2time: () => `<div class="tl3"><div style="flex:1"><b>0:00–1:00</b><span>Chuẩn bị · ghi keyword</span></div><div style="flex:.3;--k:1"><b>Mở</b><span>10″</span></div><div style="flex:1.4;--k:1"><b>Gợi ý 1–3</b><span>≈80″</span></div><div style="flex:.6;--k:2"><b>Explain</b><span>≈30″</span></div></div><p class="why">Nói đến khi giám khảo dừng bạn (tối đa 2 phút).</p>`,
 vowels: () => ART.vowelChart()
};
}
