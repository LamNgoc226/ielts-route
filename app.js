{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('ielts:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ielts:' + k, JSON.stringify(v)); } catch (e) {} }
};
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const CUR = window.CUR, T = window.T;
let done = new Set(store.get('done', []));
const saveDone = () => store.set('done', [...done]);

/* ---------- index ---------- */
const ALL = [];
CUR.forEach((p, pi) => p.mods.forEach((m, mi) => {
  m.items = m.t.map((raw, li) => {
    const trial = raw.startsWith('*');
    const it = {p, m, pi, mi, li, id: `l-${m.id}-${li + 1}`, title: trial ? raw.slice(1) : raw, trial};
    ALL.push(it); return it;
  });
}));
const byId = Object.fromEntries(ALL.map(x => [x.id, x]));
const modDone = m => m.items.filter(it => done.has(it.id)).length;
let railPart = 0, curItem = null;

/* ---------- speech ---------- */
let voice = null;
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices();
    voice = vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  } catch (e) {}
}
try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
function speakable(t) {
  return String(t)
    .replace(/^[\d ]{8,}$/, m => m.replace(/\s/g, '').split('').join(' '))
    .replace(/\b(?=[A-Z0-9]*[A-Z])(?=[A-Z0-9]*\d)[A-Z0-9]{2,}\b|\b[A-Z]{2,4}\b/g, m => m.split('').join(' '));
}
/* --- giọng đọc: trình duyệt (TTS) + audio thu sẵn dự phòng --- */
const hashT = t => { let x = 5381; for (let i = 0; i < t.length; i++) x = ((x << 5) + x + t.charCodeAt(i)) >>> 0; return x.toString(16); };
const hasTTS = () => typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
let ttsBroken = false, recAudio = null, recToken = null, keepU = [];
const voiceMode = () => store.get('voiceMode', 'auto'); // auto | tts | rec
function stopAll() { try { if (hasTTS()) speechSynthesis.cancel(); } catch (e) {} recToken = null; if (recAudio) { recAudio.pause(); recAudio = null; } }
const packCache = {};
async function recURL(k) {
  const e = window.AUDX && window.AUDX[k];
  if (e) {
    try {
      if (!packCache[e[0]]) packCache[e[0]] = fetch('apack/p' + e[0] + '.mp3').then(r => { if (!r.ok) throw new Error('pack'); return r.arrayBuffer(); });
      const buf = await packCache[e[0]];
      return URL.createObjectURL(new Blob([buf.slice(e[1], e[1] + e[2])], {type: 'audio/mpeg'}));
    } catch (err) { delete packCache[e[0]]; }
  }
  return 'audio/' + k + '.mp3';
}
function playRec(text, onend) {
  const k = hashT(text);
  if (!(window.AUD && window.AUD.has(k))) return false;
  stopAll();
  const token = {}; recToken = token;
  recURL(k).then(url => {
    if (recToken !== token) return;
    recAudio = new Audio(url);
    recAudio.playbackRate = +(($('#arate') || {}).value || 0.9) / 0.9;
    recAudio.onended = () => { recAudio = null; onend && onend(); };
    recAudio.onerror = () => toast('Không tải được audio thu sẵn. Hãy mở bản web (link claude.ai) hoặc bản tải về có thư mục audio.');
    recAudio.play().catch(() => toast('Trình duyệt chặn phát tự động — bấm “Nghe mẫu” thêm một lần nữa.'));
  });
  return true;
}
function speakTTS(text, rate, onend, onfail) {
  if (!hasTTS() || voiceMode() === 'rec' || (ttsBroken && voiceMode() === 'auto')) { onfail(); return; }
  let started = false, failed = false;
  const fail = () => { if (failed || started) return; failed = true; onfail(); };
  setTimeout(() => {
    try {
      const u = new SpeechSynthesisUtterance(speakable(text));
      u.lang = 'en-GB'; u.rate = rate || 0.9; if (voice) u.voice = voice;
      u.onstart = () => { started = true; ttsBroken = false; };
      u.onend = () => { started = true; onend && onend(); };
      u.onerror = e => { if (e && (e.error === 'interrupted' || e.error === 'canceled')) return; ttsBroken = true; fail(); };
      keepU.push(u); if (keepU.length > 40) keepU.shift();
      speechSynthesis.resume(); speechSynthesis.speak(u);
      setTimeout(() => { if (!started && !speechSynthesis.speaking) { ttsBroken = true; try { speechSynthesis.cancel(); } catch (e) {} fail(); } }, 1800);
    } catch (e) { ttsBroken = true; fail(); }
  }, 90);
}
function say(text, rate) {
  stopAll();
  speakTTS(text, rate, null, () => { if (!playRec(text) && !playWordPack(text)) toast('Trình duyệt/thiết bị này chưa có giọng đọc tiếng Anh. Hãy thử Chrome hoặc Edge trên máy tính, hoặc cài giọng tiếng Anh trong cài đặt hệ thống.'); });
}
function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.style.cssText = 'position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;z-index:50;font-size:15px;max-width:90vw'; document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 2600);
}

/* ---------- i18n ---------- */
let LANG = store.get('lang', 'both');
const tr = (vi, en) => LANG === 'vi' || !en || en === vi ? vi : LANG === 'en' ? en : `${vi}<span class="en"> · ${en}</span>`;
const trp = (vi, en) => LANG === 'en' && en ? en : vi;
const itEn = it => window.titleEn(it.m, it.li, it.title);
const itTitle = it => esc(trp(it.title, itEn(it)));
const DICT = {
 'Luyện tập': 'Practice', 'Flashcard': 'Flashcards', 'Trắc nghiệm nghĩa': 'Meaning quiz', 'Điền từ vào câu': 'Gap fill', 'Collocation — học theo cụm': 'Collocations', 'Khẩu hình': 'Mouth position', 'Hình khẩu hình': 'Mouth positions',
 'Nghe âm mẫu': 'Model sound', 'Cách phát âm — 4 bước': 'How to say it — 4 steps', 'Từ luyện tập': 'Practice words', 'Lỗi người Việt hay mắc': 'Common mistakes for Vietnamese speakers', 'Cặp tối thiểu (minimal pairs)': 'Minimal pairs',
 'Ghi âm giọng bạn & so sánh': 'Record & compare', 'Câu hỏi & câu trả lời mẫu': 'Questions & model answers', 'Cách trả lời Part 1': 'How to answer Part 1', 'Bài nói mẫu': 'Model talk', 'Bài nói mẫu cùng dạng': 'Model talk (same card type)',
 'Part 3 — câu hỏi & trả lời mẫu': 'Part 3 — questions & model answers', 'Luyện nghe chính tả': 'Dictation', 'Phiếu trả lời & chấm điểm': 'Answer sheet & scoring', 'Đồng hồ thi': 'Exam timer', 'Viết bài': 'Write your answer', 'Chọn đề': 'Choose a task',
 'Đề luyện': 'Practice tasks', 'Ý tưởng chính': 'Key ideas', 'Chọn đề để viết': 'Choose a task to write', 'Nghe & nhắc lại': 'Listen & repeat', 'Từ vựng của bài đọc': 'Passage vocabulary', 'Sổ từ vựng của đoạn văn này': 'Vocabulary notebook',
 'Đề chính thức miễn phí': 'Free official tests', 'Cách dùng': 'How to use', 'Kết quả': 'Results', 'Giải thích đáp án': 'Answer explanations', 'Chép chính tả từng câu': 'Sentence-by-sentence dictation', 'Mô phỏng phòng thi': 'Exam simulation',
 'Hướng dẫn học học phần này': 'How to study this module', 'Lộ trình gợi ý 16 tuần (1,5–2 giờ/ngày)': 'Suggested 16-week plan (1.5–2 h/day)', 'Định dạng bài thi IELTS Academic': 'IELTS Academic test format', 'Nguồn tham khảo & đề luyện chính thức': 'Sources & official practice', 'Các học phần': 'Modules', 'Danh sách bài': 'Lessons',
 'Đánh dấu hoàn thành': 'Mark as done', '✓ Đã hoàn thành': '✓ Done', 'Bắt đầu': 'Start', 'Đặt lại': 'Reset', 'Kiểm tra tất cả': 'Check all', 'Xem': 'Show', '▶ Nghe mẫu': '▶ Listen', 'Luyện nói đuổi': 'Shadowing', '■ Dừng': '■ Stop', 'Nộp bài': 'Submit', 'Làm lại': 'Try again', 'Chấm điểm': 'Score', 'Tiếp tục': 'Continue', 'Mở đề ↗': 'Open test ↗', 'Hiện transcript': 'Show transcript', 'Kiểm tra': 'Check'
};
function biling(root) {
  if (LANG === 'vi') return;
  root.querySelectorAll('h2,h3,summary,.btn,button.opt-skip,.tabtxt').forEach(el => {
    if (el.dataset.bl) return; el.dataset.bl = 1;
    const kids = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
    if (!kids.length) return;
    const node = kids[0], raw = node.textContent.trim(), m = raw.match(/^(.*?)(\s*\(\d+\))?$/), key = m[1], en = DICT[key];
    if (!en) return;
    if (LANG === 'en' || el.classList.contains('btn')) { if (LANG === 'en') node.textContent = node.textContent.replace(key, en); }
    else { const s = document.createElement('span'); s.className = 'en'; s.textContent = ' · ' + en; node.after(s); }
  });
}
function setLang(l) { LANG = l; store.set('lang', l); document.documentElement.lang = l === 'en' ? 'en' : 'vi'; drawLang(); drawPtabs(); route(); }
function drawLang() { $('#lang').innerHTML = [['vi', 'VI'], ['both', 'VI · EN'], ['en', 'EN']].map(([k, t]) => `<button class="${LANG === k ? 'on' : ''}" data-l="${k}" aria-pressed="${LANG === k}">${t}</button>`).join(''); }
$('#lang').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) setLang(b.dataset.l); });
function drawPtabs() { $('#ptabs').innerHTML = CUR.map(p => `<a class="ptab ${p.id}" href="#part-${p.id}" data-p="${p.id}">${esc(trp(p.short, p.shortEn))}</a>`).join(''); }

const mgOf = id => { const v = window.MG[id], e = (window.MG_EN || {})[id]; if (!v) return null; if (LANG === 'en' && e) return e; if (LANG === 'both' && e) return Object.assign({}, v, {goal: v.goal + ' — ' + e.goal}); return v; };
/* ---------- stats ---------- */
const partItems = p => p.mods.reduce((a, m) => a + m.items.length, 0);
const partDone = p => p.mods.reduce((a, m) => a + modDone(m), 0);
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const bar = (d, n) => `<div class="pbar"><i style="width:${pct(d, n)}%"></i></div>`;

/* ---------- rail (contextual) ---------- */
function lessonList(m) {
  return m.items.map(it => `<li><a href="#${it.id}" class="${done.has(it.id) ? 'done' : ''} ${curItem === it ? 'cur' : ''}"><i></i><span>${itTitle(it)}</span>${it.trial ? `<em class="tag">${trp('Học thử', 'Trial')}</em>` : ''}</a></li>`).join('');
}
function renderRail() {
  const rail = $('#rail'), app = $('.app');
  if (!curItem) { app.classList.add('wide'); rail.innerHTML = ''; return; }
  app.classList.remove('wide');
  const m = curItem.m, p = curItem.p;
  rail.className = 'rail ' + p.id + (rail.classList.contains('open') ? ' open' : '');
  rail.innerHTML = `<a class="back" href="#mod-${m.id}">← ${esc(trp(m.name, m.nameEn))}</a><div class="rprog">${modDone(m)}/${m.items.length} ${trp('bài đã xong', 'done')}${bar(modDone(m), m.items.length)}</div><ul class="ll">${lessonList(m)}</ul>
  <div class="rmods"><b>${esc(trp(p.name, p.nameEn))}</b>${p.mods.map(x => `<a href="#mod-${x.id}" class="${x === m ? 'on' : ''}">${esc(trp(x.name, x.nameEn))}<span>${modDone(x)}/${x.items.length}</span></a>`).join('')}</div>`;
  const c = rail.querySelector('a.cur'); if (c) c.scrollIntoView({block: 'center'});
}
$('#rail').addEventListener('click', e => { if (e.target.closest('a')) $('#rail').classList.remove('open'); });
$('#menu').addEventListener('click', () => $('#rail').classList.toggle('open'));

/* ---------- search ---------- */
$('#q').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) { route(); return; }
  curItem = null; renderRail();
  const hits = ALL.filter(it => (it.title + ' ' + itEn(it) + ' ' + it.m.name).toLowerCase().includes(q)).slice(0, 80);
  $('#main').innerHTML = `<div class="inner"><h1 class="h1s">${trp('Kết quả cho', 'Results for')} “${esc(q)}”</h1><p class="lead">${hits.length >= 80 ? '80+' : hits.length} ${trp('bài phù hợp', 'lessons')}</p><div class="res-list">${hits.map(it => `<a href="#${it.id}" class="${it.p.id}"><b>${itTitle(it)}</b><br><small>${esc(trp(it.p.name, it.p.nameEn))} › ${esc(trp(it.m.name, it.m.nameEn))}</small></a>`).join('') || `<p>${trp('Không tìm thấy bài nào.', 'No lessons found.')}</p>`}</div></div>`;
});

/* ---------- home ---------- */
function showHome() {
  const total = ALL.length, nd = ALL.filter(x => done.has(x.id)).length;
  const last = byId[store.get('last', '')];
  const next = last || ALL[0];
  $('#main').innerHTML = `<div class="inner wide">
  <section class="hero2"><div><h1>${tr('Lộ trình IELTS', 'IELTS Roadmap')}</h1><p class="lead">${trp('Học theo 5 phần, từ nền tảng từ vựng – ngữ pháp đến 4 kỹ năng. Chọn một phần bên dưới hoặc tiếp tục bài đang học.', 'Five parts, from vocabulary and grammar foundations to the four skills. Pick a part below or continue where you left off.')}</p>
   <a class="btn pri big" href="#${next.id}">${last ? trp('Tiếp tục', 'Continue') : trp('Bắt đầu học', 'Start learning')}: ${itTitle(next).slice(0, 60)}</a>
   <div class="kpis"><div><b>${nd}</b><span>${trp('bài đã xong', 'lessons done')}</span></div><div><b>${total.toLocaleString('vi-VN')}</b><span>${trp('bài trong lộ trình', 'lessons in total')}</span></div><div><b>${pct(nd, total)}%</b><span>${trp('tiến độ', 'progress')}</span></div></div></div>
   <div class="map">${CUR.map(p => { const n = partItems(p), d = partDone(p); return `<a class="line ${p.id}" href="#part-${p.id}"><div class="nm"><span class="mini">${ART.banner(p.id)}</span>${esc(trp(p.short, p.shortEn))}<small>${p.mods.length} ${trp('học phần', 'modules')} · ${n} ${trp('bài', 'lessons')}</small></div><div class="track"><span class="fill" style="width:${pct(d, n)}%"></span>${p.mods.map(m => { const r = modDone(m) / m.items.length; return `<span class="st ${r >= 1 ? 'full' : r > 0 ? 'half' : ''}" style="--p:${Math.round(r * 100)}%"></span>`; }).join('')}</div><div class="pct">${pct(d, n)}%</div></a>`; }).join('')}</div></section>
  <section class="sec"><h2>${tr('5 phần của lộ trình', 'The five parts')}</h2><div class="pcards">${CUR.map(p => { const n = partItems(p), d = partDone(p); return `<a class="pcard ${p.id}" href="#part-${p.id}"><div class="pcart">${ART.banner(p.id)}</div><b>${esc(trp(p.name, p.nameEn))}</b><span>${p.mods.map(m => esc(trp(m.name, m.nameEn)).replace(/^\[[^\]]+\]\s*/, '')).slice(0, 4).join(' · ')}${p.mods.length > 4 ? ' …' : ''}</span>${bar(d, n)}<small>${d}/${n} ${trp('bài', 'lessons')}</small></a>`; }).join('')}</div></section>
  <section class="sec"><h2>Lộ trình gợi ý 16 tuần (1,5–2 giờ/ngày)</h2>
  <div class="plan">
   <div><b>${tr('Tuần 1–4 · Nền tảng', 'Weeks 1–4 · Foundation')}</b>${trp('Từ vựng 20 chủ đề (5 chủ đề/tuần), ngữ pháp Từ loại + Thì. Song song: phát âm phụ âm, âm đuôi -s/-ed.', '20 vocabulary topics (5 per week), parts of speech and tenses. Alongside: consonants and -s/-ed endings.')}</div>
   <div><b>${tr('Tuần 5–8 · Kỹ năng', 'Weeks 5–8 · Skills')}</b>${trp('Mệnh đề, ngữ pháp văn viết. Hướng dẫn Listening & Reading; nguyên âm, trọng âm, nhịp điệu. Chính tả mỗi ngày.', 'Clauses and grammar in writing. Listening & Reading guides; vowels, stress and rhythm. Daily dictation.')}</div>
   <div><b>${tr('Tuần 9–12 · Ứng dụng', 'Weeks 9–12 · Application')}</b>${trp('Writing Task 1 & 2; Speaking Part 1–3 (3 chủ đề/ngày). Chép chính tả đề và học từ vựng bài đọc.', 'Writing Task 1 & 2; Speaking Parts 1–3 (3 topics a day). Full-test dictation and passage vocabulary.')}</div>
   <div><b>${tr('Tuần 13–16 · Luyện đề', 'Weeks 13–16 · Tests')}</b>${trp('Làm đề IELTS Route và đề chính thức miễn phí trong Practice Zone, chữa đề theo phân loại lỗi; 2 bài Writing/tuần.', 'IELTS Route tests and free official tests in the Practice Zone, error-log review; 2 essays a week.')}</div>
  </div></section>
  <section class="sec"><h2>Định dạng bài thi IELTS Academic</h2>
  <div class="scroll"><table><thead><tr><th>${trp('Kỹ năng', 'Skill')}</th><th>${trp('Thời gian', 'Time')}</th><th>${trp('Cấu trúc', 'Structure')}</th><th>${trp('Chấm điểm', 'Scoring')}</th></tr></thead><tbody>
   <tr><td><b>Listening</b></td><td>${trp('~30 phút (+10 phút chép nếu thi giấy)', '~30 min (+10 min transfer on paper)')}</td><td>${trp('4 phần, 40 câu, nghe 1 lần', '4 parts, 40 questions, heard once')}</td><td>${trp('số câu đúng /40 → band', 'raw score /40 → band')}</td></tr>
   <tr><td><b>Reading</b></td><td>${trp('60 phút', '60 min')}</td><td>${trp('3 đoạn văn, 40 câu', '3 passages, 40 questions')}</td><td>${trp('số câu đúng /40 → band', 'raw score /40 → band')}</td></tr>
   <tr><td><b>Writing</b></td><td>${trp('60 phút', '60 min')}</td><td>Task 1 (≥150), Task 2 (≥250)</td><td>${trp('4 tiêu chí; Task 2 gấp đôi Task 1', '4 criteria; Task 2 counts double')}</td></tr>
   <tr><td><b>Speaking</b></td><td>${trp('11–14 phút', '11–14 min')}</td><td>${trp('3 phần, nói với giám khảo', '3 parts with an examiner')}</td><td>${trp('4 tiêu chí, mỗi tiêu chí 25%', '4 criteria, 25% each')}</td></tr>
  </tbody></table></div></section>
  <section class="sec"><h2>Nguồn tham khảo & đề luyện chính thức</h2>
  <ul class="src">${window.FREE.map(f => `<li><a href="${f.url}">${esc(f.org)} — ${esc(f.name)}</a></li>`).join('')}
   <li><a href="https://www.wgtn.ac.nz/lals/resources/academicwordlist">Academic Word List (Coxhead)</a> · <a href="https://dictionary.cambridge.org">Cambridge Dictionary</a> · <a href="https://www.oxfordlearnersdictionaries.com">Oxford Learner's Dictionaries</a></li></ul>
  <p class="note">${trp('Đề IELTS Route trong Practice Zone là đề soạn mới theo đúng cấu trúc đề thật, có audio (giọng tổng hợp), đáp án và giải thích. Đề chính thức miễn phí được liên kết tới trang gốc; bạn làm trên trang đó rồi chấm bằng phiếu trả lời ở đây.', 'IELTS Route tests are newly written to match the real exam format, with synthetic audio, answer keys and explanations. Free official tests link to their source sites; take them there and score them with the answer sheet here.')}</p></section>
  </div>`;
}

/* ---------- part page ---------- */
function showPart(p) {
  $('#main').innerHTML = `<div class="inner wide ${p.id}"><div class="crumb"><a href="#home">${trp('Trang chủ', 'Home')}</a> › ${esc(trp(p.name, p.nameEn))}</div>
  <div class="phead"><div><h1>${tr(esc(p.name), esc(p.nameEn))}</h1><p class="lead">${p.mods.length} ${trp('học phần', 'modules')} · ${partItems(p)} ${trp('bài', 'lessons')} · ${partDone(p)} ${trp('đã xong', 'done')}</p>${bar(partDone(p), partItems(p))}</div><div class="phart">${ART.banner(p.id)}</div></div>
  <h2>Các học phần</h2><div class="mcards">${p.mods.map((m, i) => { const g = mgOf(m.id), d = modDone(m), nxt = m.items.find(x => !done.has(x.id)) || m.items[0]; return `<div class="mcard"><div class="mnum">${i + 1}</div><div class="mbody"><a class="mt" href="#mod-${m.id}">${tr(esc(m.name), esc(m.nameEn))}</a><p>${g ? esc(g.goal) : ''}</p><div class="mmeta">${m.items.length} ${trp('bài', 'lessons')}${g ? ' · ' + esc(g.time) : ''}</div>${bar(d, m.items.length)}</div><div class="mact"><a class="btn pri" href="#${nxt.id}">${d ? trp('Tiếp tục', 'Continue') : trp('Bắt đầu', 'Start')}</a><a class="btn" href="#mod-${m.id}">${trp('Danh sách bài', 'Lessons')}</a></div></div>`; }).join('')}</div></div>`;
}

/* ---------- module page ---------- */
function showModule(m) {
  const p = CUR.find(x => x.mods.includes(m)), g = mgOf(m.id);
  const groups = [...new Set(m.items.map(it => (it.title.match(/^\[(Q\d\/\d{4})\]/) || [])[1] || ''))];
  const hasQ = groups.length > 1;
  $('#main').innerHTML = `<div class="inner wide ${p.id}"><div class="crumb"><a href="#home">${trp('Trang chủ', 'Home')}</a> › <a href="#part-${p.id}">${esc(trp(p.name, p.nameEn))}</a> › ${esc(trp(m.name, m.nameEn))}</div>
  <h1 class="h1s">${tr(esc(m.name), esc(m.nameEn))}</h1><p class="lead">${modDone(m)}/${m.items.length} ${trp('bài đã xong', 'lessons done')}</p>${bar(modDone(m), m.items.length)}
  ${g ? `<details class="guide" open><summary>Hướng dẫn học học phần này <span>${esc(g.time)}</span></summary><p><b>${trp('Mục tiêu', 'Goal')}:</b> ${esc(g.goal)}</p><ol>${g.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol><p><b>${trp('Hoàn thành khi', 'Done when')}:</b> ${esc(g.done)}</p></details>` : ''}
  <div class="mtools"><input class="inp" id="mq" placeholder="${trp('Lọc bài trong học phần…', 'Filter lessons…')}" style="max-width:360px">${hasQ ? `<div class="chips" id="mchips"><button class="chip on" data-g="*">${trp('Tất cả', 'All')}</button>${groups.map(gq => `<button class="chip" data-g="${gq}">${gq || trp('Đề cũ', 'Older')}</button>`).join('')}</div>` : ''}</div>
  <ol class="mlist" id="mlist">${m.items.map(it => `<li data-g="${(it.title.match(/^\[(Q\d\/\d{4})\]/) || [])[1] || ''}" data-t="${esc((it.title + ' ' + itEn(it)).toLowerCase())}"><a href="#${it.id}" class="${done.has(it.id) ? 'done' : ''}"><span class="n">${it.li + 1}</span><span class="t">${itTitle(it)}${LANG === 'both' && itEn(it) !== it.title ? `<small>${esc(itEn(it))}</small>` : ''}</span>${it.trial ? `<em class="tag">${trp('Học thử', 'Trial')}</em>` : ''}<i class="ck">${done.has(it.id) ? '✓' : ''}</i></a></li>`).join('')}</ol></div>`;
  let gsel = '*';
  const filt = () => { const q = $('#mq').value.trim().toLowerCase(); document.querySelectorAll('#mlist li').forEach(li => { li.hidden = !((gsel === '*' || li.dataset.g === gsel) && (!q || li.dataset.t.includes(q))); }); };
  $('#mq').oninput = filt;
  if (hasQ) $('#mchips').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; gsel = b.dataset.g; document.querySelectorAll('#mchips .chip').forEach(c => c.classList.toggle('on', c === b)); filt(); };
}

/* ---------- building blocks ---------- */
let inits = [];
const secHTML = (c) => (c.s || []).map(s => { const f = typeof s[2] === 'string' && s[2].startsWith('fig:') && window.ART.fig[s[2].slice(4)]; return `<div class="blk"><h2>${s[0]}</h2>${s[1]}${f ? `<div class="figbox">${f()}</div>` : ''}${s[2] === 'chart' && c.chart ? `<div class="fig" style="min-height:300px"><svg id="chart"></svg></div>` : ''}</div>`; }).join('');

function quizHTML(x, title) {
  if (!x || !x.length) return '';
  return `<div class="blk quiz"><h2>${title || 'Luyện tập'}</h2>${x.map((q, i) => `<div class="qz" data-a="${q[2]}"><div class="q">${i + 1}. ${q[0]}</div><div class="opts">${q[1].split('|').map((o, j) => `<button class="opt" data-j="${j}">${o}</button>`).join('')}</div><div class="why" hidden>${q[3] || ''}</div></div>`).join('')}<p class="score" data-score></p></div>`;
}
document.addEventListener('click', e => {
  const o = e.target.closest('.opt'); if (!o) return;
  const qz = o.closest('.qz'); if (qz.dataset.done) return;
  qz.dataset.done = 1;
  const a = +qz.dataset.a, j = +o.dataset.j;
  qz.querySelectorAll('.opt').forEach((b, k) => { if (k === a) b.classList.add('right'); });
  if (j !== a) o.classList.add('wrong'); else qz.dataset.ok = 1;
  const w = qz.querySelector('.why'); if (w.textContent.trim()) w.hidden = false;
  const box = qz.closest('.quiz'), all = box.querySelectorAll('.qz'), dn = box.querySelectorAll('.qz[data-done]'), ok = box.querySelectorAll('.qz[data-ok]');
  box.querySelector('[data-score]').textContent = `Đúng ${ok.length}/${dn.length}` + (dn.length === all.length ? ' — hoàn thành!' : '');
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say, +(b.dataset.rate || ($('#rate') || $('#arate') || {}).value || 0.9));
});

function wordsHTML(words, col, opts) {
  const seen = new Set(); words = words.filter(w => { const k = w[0].toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
  const fcId = 'fc';
  inits.push(() => {
    let i = 0, flip = false; const fc = $('#' + fcId);
    const draw = () => { const w = words[i]; fc.querySelector('.w').textContent = flip ? w[2] : w[0]; fc.querySelector('.m').textContent = flip ? w[3] : w[1]; $('#fcn').textContent = `${i + 1} / ${words.length}`; };
    fc.addEventListener('click', () => { flip = !flip; draw(); });
    fc.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip = !flip; draw(); } if (e.key === 'ArrowRight') $('#fcnext').click(); if (e.key === 'ArrowLeft') $('#fcprev').click(); });
    $('#fcprev').onclick = () => { i = (i - 1 + words.length) % words.length; flip = false; draw(); };
    $('#fcnext').onclick = () => { i = (i + 1) % words.length; flip = false; draw(); };
    $('#fcsay').onclick = () => say(words[i][0]);
    $('#fcmix').onclick = () => { words = shuffle(words); i = 0; flip = false; draw(); };
    draw();
  });
  const meanings = words.map(w => w[2]);
  const x = shuffle(words).slice(0, 12).map(w => {
    const opts = shuffle([w[2], ...shuffle(meanings.filter(m => m !== w[2])).slice(0, 3)]);
    return [`Nghĩa của <b>${esc(w[0])}</b> là gì?`, opts.join('|'), opts.indexOf(w[2]), esc(w[3])];
  });
  const gap = shuffle(words).slice(0, 6).map(w => {
    const re = new RegExp(w[0].split(' ')[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\w*', 'i');
    const opts = shuffle([w[0], ...shuffle(words.filter(v => v !== w).map(v => v[0])).slice(0, 2)]);
    return [esc(w[3]).replace(re, '_____'), opts.join('|'), opts.indexOf(w[0]), ''];
  });
  return `${opts && opts.noTable ? '' : `<div class="blk"><h2>Từ vựng (${words.length})</h2><div class="scroll"><table class="words"><thead><tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr></thead><tbody>${words.map(w => `<tr><td>${esc(w[0])} <button class="say" data-say="${esc(w[0])}" aria-label="Nghe">▶</button><br><span class="pos">${esc(w[1])}</span></td><td>${esc(w[2])}</td><td>${esc(w[3])} <button class="say" data-say="${esc(w[3])}" aria-label="Nghe câu">▶</button></td></tr>`).join('')}</tbody></table></div><div class="row" style="margin-top:10px"><button class="btn sm" data-say="${esc(words.map(w => w[0]).join('. '))}" data-rate="0.8">▶ Nghe cả danh sách</button></div></div>`}
  ${col ? `<div class="blk"><h2>Collocation — học theo cụm</h2><p class="why">Giám khảo đánh giá cao cụm từ đi đúng cặp (collocation) hơn từ đơn “khó”. Học thuộc cả cụm và dùng nguyên cụm khi nói/viết.</p><div class="colgrid">${col.map(c => `<div><button class="say" data-say="${esc(c[0])}" aria-label="Nghe">▶</button><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('')}</div></div>` : ''}
  <div class="blk"><h2>Flashcard</h2><div class="fc" id="${fcId}" tabindex="0" role="button" aria-label="Lật thẻ"><div><div class="w"></div><div class="m"></div></div></div>
  <div class="fcbar"><div class="row"><button class="btn sm" id="fcprev">← Trước</button><button class="btn sm" id="fcnext">Sau →</button></div><span id="fcn"></span><div class="row"><button class="btn sm" id="fcsay">▶ Nghe</button><button class="btn sm" id="fcmix">Trộn thẻ</button></div></div><p class="why">Bấm vào thẻ để lật: mặt trước là từ, mặt sau là nghĩa và câu ví dụ.</p></div>
  ${quizHTML(x, 'Trắc nghiệm nghĩa')}${quizHTML(gap, 'Điền từ vào câu')}`;
}

const norm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?;:"“”()]/g, '').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
function lcsMark(target, input) {
  const a = norm(target).split(' '), b = norm(input).split(' ').filter(Boolean);
  const n = a.length, m = b.length, L = Array.from({length: n + 1}, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = new Array(n).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  const orig = String(target).split(/\s+/);
  const html = orig.map((w, k) => hit[k] ? esc(w) : `<span class="no" style="text-decoration:underline">${esc(w)}</span>`).join(' ');
  return {ok: L[0][0], total: n, html};
}

function dictHTML(items, sent) {
  inits.push(() => {
    const res = i => $('#res' + i);
    const check = i => {
      const inp = document.querySelector(`.di input[data-i="${i}"]`), v = inp.value;
      if (!v.trim()) { res(i).innerHTML = ''; return null; }
      if (sent) { const r = lcsMark(items[i], v); res(i).innerHTML = (r.ok === r.total && norm(v).split(' ').length === r.total ? '<span class="ok">✓ Chính xác</span> ' : `<span class="no">${r.ok}/${r.total} từ</span> · `) + r.html; return r.ok === r.total; }
      const ok = norm(v).replace(/\s/g, '') === norm(items[i]).replace(/\s/g, '');
      res(i).innerHTML = ok ? '<span class="ok">✓ Đúng</span>' : `<span class="no">✗</span> Đáp án: <b>${esc(items[i])}</b>`; return ok;
    };
    document.querySelectorAll('[data-sayi]').forEach(b => b.onclick = () => say(items[+b.dataset.sayi], +$('#rate').value));
    document.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { res(+b.dataset.show).innerHTML = `Đáp án: <b>${esc(items[+b.dataset.show])}</b>`; });
    document.querySelectorAll('.di input').forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(+inp.dataset.i); }));
    $('#dcheck').onclick = () => { let ok = 0, n = 0; items.forEach((_, i) => { const r = check(i); if (r !== null) { n++; if (r) ok++; } }); $('#dscore').textContent = `${ok}/${items.length} đúng hoàn toàn`; };
  });
  return `<div class="blk"><h2>Luyện nghe chính tả</h2><div class="row" style="margin-bottom:14px"><label for="rate">Tốc độ</label><select id="rate" class="inp" style="width:auto"><option value="0.7">Chậm</option><option value="0.9" selected>Vừa</option><option value="1">Tự nhiên</option></select><button class="btn sm pri" id="dcheck">Kiểm tra tất cả</button><span class="score" id="dscore"></span></div>
  <div class="dl">${items.map((t, i) => `<div class="di"><button class="btn sm" data-sayi="${i}" aria-label="Nghe câu ${i + 1}">▶ ${i + 1}</button><input class="inp" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${sent ? 'Gõ lại cả câu rồi nhấn Enter' : 'Gõ điều bạn nghe được rồi nhấn Enter'}"><button class="btn sm" data-show="${i}">Xem</button><div class="res" id="res${i}"></div></div>`).join('')}</div></div>`;
}

const mouthOf = q => q.c ? ART.mouth({place: q.c[0], manner: q.c[1], voiced: q.c[2], lips: q.c[3]}) : ART.mouth({vowel: q.v, lips: q.v[2], voiced: 1});
function phonSeq(li) {
  const P = window.PH[li]; if (!P || !P.seq) return '';
  return `<div class="blk"><h2>Hình khẩu hình</h2><div class="phseq">${P.seq.map(k => { const q = window.PH[k], sd = (T.snd[k] || {}).sound || {}; return `<figure><div class="ipa sm">${esc(sd.sym || '')}</div>${mouthOf(q)}<figcaption>${esc(PH_LABEL[q.c[0]])} · ${q.c[2] ? 'dây thanh rung' : 'không rung'}</figcaption><button class="btn sm" data-say="${esc((sd.words || '').split(',').slice(0, 3).join('. '))}" data-rate="0.7">▶ Ví dụ</button></figure>`; }).join('<i class="plus">→</i>')}</div><p class="why">Vòng vàng: nơi lưỡi/môi tạo âm. Nét đứt xanh: đường đi của hơi. Răng cưa đỏ: dây thanh rung.</p></div>`;
}
const EXW = {49: 'stops, cats, books, laughs, dogs, plays, rooms, cities, buses, roses, watches, bridges', 50: 'stopped, looked, laughed, washed, played, lived, called, opened, wanted, needed, decided, visited', 48: 'white, why, wide, work, works, worked', 0: 'fan, van, rice, rise, bag, back'};
function exWords(li) { const w = EXW[li]; if (!w) return ''; return `<div class="blk"><h2>Nghe & nhắc lại</h2><div class="row">${w.split(', ').map(x => `<button class="btn sm" data-say="${x}" data-rate="0.7">▶ ${x}</button>`).join('')}</div></div>`; }
function recorderHTML() {
  inits.push(() => {
    let mr = null, chunks = [];
    $('#rec').onclick = async () => {
      if (mr && mr.state === 'recording') { mr.stop(); return; }
      try {
        const st = await navigator.mediaDevices.getUserMedia({audio: true});
        mr = new MediaRecorder(st); chunks = [];
        mr.ondataavailable = e => chunks.push(e.data);
        mr.onstop = () => { st.getTracks().forEach(t => t.stop()); const a = $('#recout'); a.src = URL.createObjectURL(new Blob(chunks, {type: mr.mimeType})); a.hidden = false; $('#rec').textContent = '● Ghi lại'; $('#recmsg').textContent = 'Nghe lại bản ghi và so với âm mẫu: âm cuối có rõ không? độ dài nguyên âm có đúng không?'; };
        mr.start(); $('#rec').textContent = '■ Dừng ghi';
      } catch (e) { $('#recmsg').textContent = 'Không dùng được micro ở đây (trang xem trước chặn micro). Hãy mở file HTML đã tải về bằng Chrome/Edge rồi cho phép micro, hoặc ghi âm bằng điện thoại.'; }
    };
  });
  return `<div class="blk"><h2>Ghi âm giọng bạn & so sánh</h2><div class="row"><button class="btn pri" id="rec">● Ghi âm</button><audio id="recout" controls hidden></audio></div><p class="why" id="recmsg">Bấm ghi âm, đọc âm mẫu và 3 từ ví dụ, bấm dừng rồi nghe lại. Trình duyệt sẽ hỏi quyền dùng micro.</p></div>`;
}
function soundHTML(sd, li) {
  const P = window.PH[li] || {}, aud = (window.SND_AUDIO || {})[li];
  const words = sd.words.split(/[,·]/).map(s => s.trim()).filter(Boolean);
  const pairs = sd.pairs.split('·').map(s => s.trim()).filter(Boolean);
  let fig = '';
  if (P.c) fig = `<div class="phgrid"><figure class="mbox">${mouthOf(P)}<figcaption>Mặt cắt nhìn ngang (mặt quay sang trái). <span class="lg"><i class="k1"></i>nơi tạo âm</span><span class="lg"><i class="k2"></i>đường hơi</span><span class="lg"><i class="k3"></i>dây thanh rung</span></figcaption></figure>
    <div class="phside"><figure>${ART.lips(P.c[3])}<figcaption>Môi nhìn thẳng: ${esc(PH_LABEL[P.c[3]])}</figcaption></figure><ul class="facts"><li><b>Vị trí:</b> ${esc(PH_LABEL[P.c[0]])}</li><li><b>Cách phát âm:</b> ${esc(PH_LABEL[P.c[1]])}</li><li><b>Dây thanh:</b> ${P.c[2] ? 'rung — hữu thanh (đặt tay lên cổ sẽ thấy rung)' : 'không rung — vô thanh (chỉ có hơi)'}</li></ul></div></div>`;
  else if (P.v) fig = `<div class="phgrid"><figure class="mbox">${mouthOf(P)}<figcaption>Vị trí lưỡi${P.d ? ' ở điểm bắt đầu của nguyên âm đôi' : ''} (mặt cắt nhìn ngang).</figcaption></figure>
    <div class="phside"><figure>${ART.lips(P.v[2])}<figcaption>Môi: ${esc(PH_LABEL[P.v[2]])}${P.r ? ', tròn dần về cuối' : ''}</figcaption></figure><figure>${ART.vowelChart(P.v, P.d)}<figcaption>${P.d ? 'Mũi tên: lưỡi trượt từ âm đầu sang âm cuối' : 'Vị trí trên bản đồ nguyên âm'}</figcaption></figure></div></div>`;
  return `<div class="blk"><div class="row" style="gap:24px;align-items:flex-end"><div class="ipa">${esc(sd.sym)}</div><div><span class="pill">${esc(sd.type)}</span></div></div></div>
  ${fig ? `<div class="blk"><h2>Khẩu hình</h2>${fig}</div>` : phonSeq(li)}
  <div class="blk"><h2>Nghe âm mẫu</h2>${aud ? `<audio controls preload="none" src="${aud}"></audio><p class="why">Âm tách riêng ×2, rồi 3 từ ví dụ (giọng tổng hợp espeak-ng, en-GB).</p>` : ''}
   <div class="row"><button class="btn sm" data-say="${esc(words.join('. '))}" data-rate="0.65">▶ Từ ví dụ — chậm</button><button class="btn sm" data-say="${esc(words.join('. '))}" data-rate="1">▶ Tốc độ thường</button></div></div>
  <div class="blk"><h2>Cách phát âm — 4 bước</h2><ol><li>${esc(sd.how)}</li><li>Soi gương, đối chiếu môi và lưỡi với hai hình phía trên.</li><li>Phát âm riêng âm này 10 lần, rồi ghép với nguyên âm: ${P.v ? 'đọc to các từ ví dụ' : `${esc(sd.sym.replace(/[\/()]/g, '').split(' ')[0])} + a, ${esc(sd.sym.replace(/[\/()]/g, '').split(' ')[0])} + i`}.</li><li>Đọc từng từ ví dụ, rồi các cặp tối thiểu bên dưới; ghi âm và so với mẫu.</li></ol></div>
  <div class="blk"><h2>Từ luyện tập</h2><div class="row">${words.map(w => `<button class="btn sm" data-say="${esc(w)}" data-rate="0.75">▶ ${esc(w)}</button>`).join('')}</div></div>
  <div class="blk"><h2>Lỗi người Việt hay mắc</h2><div class="note">${esc(sd.err)}</div></div>
  <div class="blk"><h2>Cặp tối thiểu (minimal pairs)</h2><p class="why">Nghe từng cặp, nhắc lại và chú ý điểm khác biệt.</p><div class="dl">${pairs.map(p => `<div class="row"><button class="btn sm" data-say="${esc(p.replace('–', ',').replace(/\s+/g, ' '))}" data-rate="0.7">▶</button><b>${esc(p)}</b></div>`).join('')}</div></div>` + recorderHTML();
}

/* model answers with read-along */
const fmtA = t => esc(t).replace(/\*([^*]+)\*/g, '<b>$1</b>');
const CLS = ['a', 'r', 'e', 'x'];
let ANS = {}, shadowT = null;
function ansHTML(text, id, single) {
  const segs = text.split('||').map(x => x.trim());
  ANS[id] = segs.map(x => x.replace(/\*/g, ''));
  return `<div class="ans${single ? ' one' : ''}" data-ans="${id}">${segs.map((x, i) => `<span class="${CLS[i % 4]}" data-seg="${i}">${fmtA(x)}</span>`).join(' ')}</div><div class="row ansbar"><button class="btn sm" data-play="${id}">▶ Nghe mẫu</button><button class="btn sm" data-shadow="${id}">Luyện nói đuổi</button><button class="btn sm" data-stop>■ Dừng</button></div>`;
}
function stopRead() { stopAll(); clearTimeout(shadowT); document.querySelectorAll('.ans .now,.ans .your').forEach(x => x.classList.remove('now', 'your')); }
function playAns(id, shadow) {
  stopRead();
  const box = document.querySelector(`[data-ans="${id}"]`), units = [], whole = ANS[id].join(' ');
  ANS[id].forEach((seg, si) => (seg.match(/[^.!?]+[.!?]+["']?|\S[^.!?]*$/g) || [seg]).forEach(t => units.push([si, t.trim()])));
  const recFallback = () => {
    box.querySelectorAll('.now,.your').forEach(x => x.classList.remove('now', 'your'));
    box.querySelectorAll('[data-seg]').forEach(x => x.classList.add('now'));
    if (playRec(whole, () => box.querySelectorAll('.now').forEach(x => x.classList.remove('now')))) {
      if (shadow) toast('Đang dùng giọng thu sẵn: nghe hết đoạn, bấm Dừng rồi tự nhắc lại từng câu.');
    } else { box.querySelectorAll('.now').forEach(x => x.classList.remove('now')); toast('Thiết bị này chưa có giọng đọc tiếng Anh. Hãy thử Chrome/Edge trên máy tính.'); }
  };
  if (voiceMode() === 'rec' || !hasTTS()) { recFallback(); return; }
  let i = 0;
  const step = () => {
    box.querySelectorAll('.now,.your').forEach(x => x.classList.remove('now', 'your'));
    if (i >= units.length) return;
    const [si, t] = units[i], span = box.querySelector(`[data-seg="${si}"]`); span.classList.add('now');
    speakTTS(t, +(($('#arate') || {}).value || 0.9), () => {
      i++;
      if (shadow) { span.classList.remove('now'); span.classList.add('your'); shadowT = setTimeout(step, Math.max(1600, t.split(' ').length * 450)); } else step();
    }, () => { if (i === 0) recFallback(); });
  };
  step();
}
document.addEventListener('click', e => {
  const p = e.target.closest('[data-play]'), sh = e.target.closest('[data-shadow]'), st = e.target.closest('[data-stop]');
  if (p) playAns(p.dataset.play, false); else if (sh) playAns(sh.dataset.shadow, true); else if (st) stopRead();
});
const rateSel = () => { inits.push(() => { const v = $('#vmode'); if (!v) return; v.value = voiceMode(); v.onchange = () => { store.set('voiceMode', v.value); stopRead(); }; }); return `<div class="row" style="gap:10px"><label class="row" style="gap:8px">Giọng <select id="vmode" class="inp" style="width:auto"><option value="auto">Tự động</option><option value="tts">Trình duyệt</option><option value="rec">Thu sẵn</option></select></label><label class="row" style="gap:8px">Tốc độ <select id="arate" class="inp" style="width:auto"><option value="0.75">Chậm</option><option value="0.9" selected>Vừa</option><option value="1">Tự nhiên</option></select></label></div>`; };
function starter(q) {
  const l = q.toLowerCase();
  if (/^(do|are) you (like|enjoy|love)|fan of|interested/.test(l)) return ["Yes, I'm really into… / Not really, to be honest.", 'mainly because… / The thing I love about it is…', 'For example, last weekend I… / These days I usually…'];
  if (/how often|how much time|how many/.test(l)) return ['Pretty much every day. / Once in a while. / Hardly ever.', "because… / It depends on how busy I am.", 'For instance, this week I… '];
  if (/child|young|used to|school/.test(l)) return ['Yes, back when I was a kid, I used to…', 'I think it was because…', 'I still remember the time when…'];
  if (/future|will |would you like|in the future|change/.test(l)) return ["I reckon… / It's hard to say, but…", 'because… / especially as…', 'For example, I might… / I can imagine…'];
  if (/prefer|which|or /.test(l)) return ["If I had to choose, I'd go for…", "mainly because… whereas…", 'For example, when I…'];
  return ['Well, … / To be honest, …', 'The main reason is…', 'For example, … / Recently, …'];
}
function builderHTML(q) { const [a, r, e] = starter(q); return `<div class="ans build"><span class="a">${esc(a)}</span> <span class="r">${esc(r)}</span> <span class="e">${esc(e)}</span></div><p class="why">Khung gợi ý: điền chuyện thật của bạn vào từng phần A–R–E.</p>`; }

/* timers */
function timer(el, secs, onEnd) {
  let left = secs, h = null;
  const draw = () => { el.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; };
  const api = {
    start() { if (h) return; h = setInterval(() => { left--; draw(); if (left <= 0) { clearInterval(h); h = null; onEnd && onEnd(); } }, 1000); },
    pause() { clearInterval(h); h = null; },
    reset(s) { api.pause(); left = s ?? secs; draw(); },
    get running() { return !!h; }
  };
  draw(); activeTimers.push(api); return api;
}
let activeTimers = [];

function writePad(key, prompt, mins, minWords) {
  inits.push(() => {
    const ta = $('#wp'), wc = $('#wc');
    ta.value = store.get('draft:' + key, '');
    const count = () => { const n = (ta.value.match(/[A-Za-z0-9’'-]+/g) || []).length; wc.innerHTML = `<b>${n}</b> / ${minWords} từ ${n >= minWords ? '<span class="ok">✓</span>' : ''}`; };
    ta.addEventListener('input', () => { count(); store.set('draft:' + key, ta.value); });
    count();
    const t = timer($('#wt'), mins * 60, () => toast('Hết giờ! Dừng viết và soát lỗi.'));
    $('#wstart').onclick = () => { t.running ? t.pause() : t.start(); $('#wstart').textContent = t.running ? 'Tạm dừng' : 'Tiếp tục'; };
    $('#wreset').onclick = () => { t.reset(); $('#wstart').textContent = 'Bắt đầu'; };
    $('#wcopy').onclick = () => { try { navigator.clipboard.writeText(ta.value).then(() => toast('Đã sao chép bài viết.'), () => toast('Không sao chép được — hãy bôi đen và Ctrl+C.')); } catch (e) { toast('Không sao chép được.'); } };
  });
  const crit = minWords >= 250 ? ['Trả lời đủ mọi phần của đề, lập trường rõ từ mở bài đến kết bài', 'Mỗi đoạn một ý chính có giải thích và ví dụ', 'Từ nối đa dạng, không lặp máy móc', 'Dùng collocation chủ đề, không lặp từ khóa đề', 'Có câu phức (mệnh đề quan hệ, điều kiện, bị động)', 'Đã soát mạo từ, -s, thì, chính tả'] : ['Có câu overview nêu 2 đặc điểm chính', 'Chọn số liệu tiêu biểu, có so sánh', 'Không nêu ý kiến cá nhân', 'Từ vựng xu hướng/so sánh đa dạng', 'Thì và giới từ số liệu chính xác', 'Đủ 150 từ'];
  return `<div class="blk"><h2>Viết bài</h2>${prompt ? `<div class="cue"><b>Đề:</b> ${prompt}</div>` : ''}
  <div class="row" style="justify-content:space-between;margin:14px 0"><div class="timer" id="wt"></div><div class="row"><button class="btn pri" id="wstart">Bắt đầu</button><button class="btn" id="wreset">Đặt lại</button><button class="btn" id="wcopy">Sao chép bài</button></div></div>
  <textarea class="inp" id="wp" rows="14" placeholder="Viết bài tại đây. Bản nháp được lưu trong trình duyệt này."></textarea><p id="wc"></p>
  <h3>Tự đánh giá trước khi nộp</h3>${crit.map((c, i) => `<label class="row" style="gap:8px;margin:6px 0"><input type="checkbox" id="ck${i}" style="width:20px;height:20px">${c}</label>`).join('')}</div>`;
}

const BAND = {
  L: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, '<2.5']],
  R: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, '<2.5']]
};
const REASONS = {
  L: ['Mất tập trung / không theo kịp', 'Không nhận ra paraphrase', 'Mắc bẫy (distractor)', 'Sai chính tả', 'Sai số ít/nhiều, ngữ pháp', 'Quá giới hạn từ', 'Không biết từ vựng'],
  R: ['Không tìm được vị trí', 'Không nhận ra paraphrase', 'Nhầm FALSE / NOT GIVEN', 'Không hiểu từ vựng', 'Hết thời gian', 'Chép sai chính tả / quá số từ', 'Suy luận ngoài bài']
};
function sheetHTML(key, sk, fix) {
  inits.push(() => {
    const st = store.get('sheet:' + key, {u: [], k: [], r: {}});
    const U = [...document.querySelectorAll('[data-u]')], K = [...document.querySelectorAll('[data-k]')];
    U.forEach((x, i) => x.value = st.u[i] || ''); K.forEach((x, i) => x.value = st.k[i] || '');
    const save = () => { st.u = U.map(x => x.value); st.k = K.map(x => x.value); store.set('sheet:' + key, st); };
    [...U, ...K].forEach(x => x.addEventListener('input', save));
    $('#paste').onclick = () => { const v = $('#keys').value.split(/\n|,/).map(s => s.replace(/^\s*\d+[.)]?\s*/, '').trim()).filter(Boolean); v.slice(0, 40).forEach((s, i) => K[i].value = s); save(); toast(`Đã điền ${Math.min(v.length, 40)} đáp án.`); };
    const grade = () => {
      let ok = 0, wrong = [];
      U.forEach((x, i) => {
        const k = K[i].value.trim(); x.classList.remove('r', 'w'); if (!k) return;
        const good = k.split('/').map(norm).includes(norm(x.value));
        x.classList.add(good ? 'r' : 'w'); good ? ok++ : wrong.push(i);
      });
      const band = BAND[sk].find(b => ok >= b[0])[1];
      $('#gres').innerHTML = `<span class="score">${ok}/40</span> · Band ước tính <span class="score" style="color:var(--pc)">${band}</span>`;
      if (fix) {
        $('#why').innerHTML = wrong.length ? `<h3>Phân loại ${wrong.length} câu sai</h3><div class="dl">${wrong.map(i => `<div class="row"><b style="width:3em">Câu ${i + 1}</b><span style="min-width:8em">${esc(U[i].value || '(bỏ trống)')} → <b>${esc(K[i].value)}</b></span><select class="inp" style="width:auto;flex:1" data-r="${i}"><option value="">— Lý do sai —</option>${REASONS[sk].map((r, j) => `<option value="${j}" ${st.r[i] == j ? 'selected' : ''}>${r}</option>`).join('')}</select></div>`).join('')}</div><div class="bars" id="tally" style="margin-top:16px"></div>` : '<p class="ok">Không có câu sai. Tuyệt vời!</p>';
        const tally = () => { const c = REASONS[sk].map(() => 0); wrong.forEach(i => { if (st.r[i] !== undefined && st.r[i] !== '') c[+st.r[i]]++; }); const mx = Math.max(1, ...c); $('#tally') && ($('#tally').innerHTML = '<h3>Lỗi của bạn tập trung ở đâu</h3>' + REASONS[sk].map((r, j) => `<div><span>${r}</span><i style="width:${c[j] / mx * 100}%"></i><b>${c[j]}</b></div>`).join('')); };
        document.querySelectorAll('[data-r]').forEach(s => s.onchange = () => { st.r[s.dataset.r] = s.value; store.set('sheet:' + key, st); tally(); });
        tally();
      }
    };
    $('#grade').onclick = grade;
    $('#clr').onclick = () => { U.forEach(x => { x.value = ''; x.classList.remove('r', 'w'); }); st.r = {}; save(); $('#gres').innerHTML = ''; if (fix) $('#why').innerHTML = ''; };
    if (st.u.some(Boolean) && st.k.some(Boolean)) grade();
  });
  return `<div class="blk"><h2>Phiếu trả lời & chấm điểm</h2><p class="why">Cột trái: câu trả lời của bạn. Cột phải: đáp án (nhiều đáp án chấp nhận được thì ngăn bằng “/”). Dữ liệu chỉ lưu trong trình duyệt này.</p>
  <details style="margin:10px 0"><summary class="btn sm">Dán nhanh 40 đáp án</summary><textarea class="inp" id="keys" rows="5" placeholder="Mỗi dòng một đáp án, ví dụ:&#10;1 library&#10;2 C&#10;3 TRUE" style="margin-top:8px"></textarea><button class="btn sm" id="paste" style="margin-top:6px">Điền vào cột đáp án</button></details>
  <div class="sheet">${Array.from({length: 40}, (_, i) => `<label><b>${i + 1}</b><input data-u="${i}" aria-label="Câu ${i + 1} — bạn" autocomplete="off" spellcheck="false"><input data-k="${i}" aria-label="Câu ${i + 1} — đáp án" placeholder="đáp án" autocomplete="off" spellcheck="false"></label>`).join('')}</div>
  <div class="row" style="margin-top:14px"><button class="btn pri" id="grade">Chấm điểm</button><button class="btn" id="clr">Xóa câu trả lời</button><span id="gres"></span></div>
  ${fix ? '<div id="why"></div>' : ''}
  <p class="why">Bảng quy đổi ${sk === 'L' ? 'Listening' : 'Academic Reading'} là mức tham khảo phổ biến; mỗi đề thật có thể lệch ±0,5 band.</p></div>`;
}

function practiceTimerHTML(mins, label) {
  inits.push(() => {
    const t = timer($('#pt'), mins * 60, () => toast('Hết giờ làm bài!'));
    $('#pstart').onclick = () => { t.running ? t.pause() : t.start(); $('#pstart').textContent = t.running ? 'Tạm dừng' : 'Tiếp tục'; };
    $('#preset').onclick = () => { t.reset(); $('#pstart').textContent = 'Bắt đầu'; };
  });
  return `<div class="blk"><h2>Đồng hồ thi</h2><div class="row" style="justify-content:space-between"><div class="timer" id="pt"></div><div class="row"><button class="btn pri" id="pstart">Bắt đầu</button><button class="btn" id="preset">Đặt lại</button></div></div><p class="why">${label}</p></div>`;
}

function compareHTML(key) {
  inits.push(() => {
    const st = store.get('cmp:' + key, {a: '', b: ''});
    $('#ta').value = st.a; $('#tb').value = st.b;
    const save = () => store.set('cmp:' + key, {a: $('#ta').value, b: $('#tb').value});
    $('#ta').oninput = save; $('#tb').oninput = save;
    $('#cmp').onclick = () => {
      if (!$('#ta').value.trim() || !$('#tb').value.trim()) { toast('Cần cả transcript và bản chép của bạn.'); return; }
      const r = lcsMark($('#ta').value, $('#tb').value);
      $('#cres').innerHTML = `<p><span class="score">${Math.round(r.ok / r.total * 100)}%</span> chính xác (${r.ok}/${r.total} từ). Từ gạch đỏ là chỗ bạn nghe thiếu hoặc sai.</p><div class="ex" style="line-height:1.9">${r.html}</div>`;
    };
  });
  return `<div class="blk"><h2>So sánh bản chép với transcript</h2><div class="row" style="align-items:stretch"><div style="flex:1 1 280px"><label for="tb"><b>Bản bạn chép</b></label><textarea class="inp" id="tb" rows="8"></textarea></div><div style="flex:1 1 280px"><label for="ta"><b>Transcript gốc</b> (dán từ tài liệu của bạn)</label><textarea class="inp" id="ta" rows="8"></textarea></div></div><button class="btn pri" id="cmp" style="margin-top:10px">So sánh</button><div id="cres"></div></div>`;
}

function notebookHTML(key) {
  inits.push(() => {
    let nb = store.get('nb:' + key, []);
    const draw = () => {
      $('#nbl').innerHTML = nb.length ? `<div class="scroll"><table class="words"><thead><tr><th>Từ / cụm</th><th>Nghĩa</th><th>Ngữ cảnh / paraphrase</th><th></th></tr></thead><tbody>${nb.map((w, i) => `<tr><td>${esc(w[0])} <button class="say" data-say="${esc(w[0])}">▶</button></td><td>${esc(w[1])}</td><td>${esc(w[2])}</td><td><button class="btn sm" data-del="${i}" aria-label="Xóa">✕</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="why">Chưa có từ nào. Thêm từ đầu tiên ở trên.</p>';
      document.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { nb.splice(+b.dataset.del, 1); store.set('nb:' + key, nb); draw(); });
    };
    $('#nbadd').onsubmit = e => { e.preventDefault(); const w = $('#nbw').value.trim(); if (!w) return; nb.push([w, $('#nbm').value.trim(), $('#nbc').value.trim()]); store.set('nb:' + key, nb); $('#nbw').value = $('#nbm').value = $('#nbc').value = ''; $('#nbw').focus(); draw(); };
    $('#nbcopy').onclick = () => { try { navigator.clipboard.writeText(nb.map(w => w.join('\t')).join('\n')).then(() => toast('Đã sao chép — dán được vào Excel/Sheets/Anki.')); } catch (e) { toast('Không sao chép được.'); } };
    draw();
  });
  return `<div class="blk"><h2>Sổ từ vựng của đoạn văn này</h2><form id="nbadd" class="dl"><div class="row"><input class="inp" id="nbw" placeholder="Từ / cụm từ" style="flex:1 1 200px"><input class="inp" id="nbm" placeholder="Nghĩa tiếng Việt" style="flex:1 1 200px"></div><input class="inp" id="nbc" placeholder="Câu ngữ cảnh hoặc cặp paraphrase với câu hỏi"><div class="row"><button class="btn pri" type="submit">Thêm vào sổ</button><button class="btn" type="button" id="nbcopy">Sao chép cả sổ</button></div></form><div id="nbl" style="margin-top:14px"></div></div>`;
}

/* charts */
function drawLine(svg, d) {
  const draw = () => {
    const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
    const narrow = W < 520, ml = 40, mr = narrow ? 16 : 96, mt = 16, mb = narrow ? 64 : 34;
    const xs = i => ml + i * (W - ml - mr) / (d.years.length - 1), ys = v => mt + (1 - v / 100) * (H - mt - mb);
    const cols = ['var(--pc)', 'var(--c)', 'var(--mut)'];
    let s = '';
    for (let v = 0; v <= 100; v += 25) s += `<line x1="${ml}" x2="${W - mr}" y1="${ys(v)}" y2="${ys(v)}" stroke="var(--line)"/><text x="${ml - 8}" y="${ys(v) + 4}" text-anchor="end" font-size="13" fill="var(--mut)">${v}</text>`;
    d.years.forEach((y, i) => s += `<text x="${xs(i)}" y="${H - mb + 20}" text-anchor="middle" font-size="13" fill="var(--mut)">${y}</text>`);
    d.series.forEach(([n, vals], k) => {
      s += `<polyline fill="none" stroke="${cols[k]}" stroke-width="${k ? 2.5 : 4}" points="${vals.map((v, i) => `${xs(i)},${ys(v)}`).join(' ')}"/>` + vals.map((v, i) => `<circle cx="${xs(i)}" cy="${ys(v)}" r="4" fill="${cols[k]}"/>`).join('');
      if (!narrow) s += `<text x="${W - mr + 8}" y="${ys(vals[vals.length - 1]) + 4}" font-size="14" font-weight="600" fill="${cols[k]}" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">${n}</text>`;
    });
    if (narrow) d.series.forEach(([n], k) => s += `<rect x="${ml + k * 100}" y="${H - 22}" width="12" height="4" fill="${cols[k]}"/><text x="${ml + k * 100 + 16}" y="${H - 16}" font-size="13" fill="var(--ink)">${n}</text>`);
    svg.innerHTML = s;
  };
  const ro = new ResizeObserver(draw); ro.observe(svg); draw();
}

/* Speaking Part 1 & 2 */
const P1MODEL = {
  'home/ accommodation': 'I live in a fairly small two-bedroom flat on the outskirts of the city with my parents. What I love most is the balcony — it faces east, so in the morning it gets lovely natural light, and I often have my coffee there before work. It\'s not spacious, but it\'s cosy and very convenient for public transport.',
  'headphones and microphones': 'Yes, almost every day, actually. I wear noise-cancelling headphones on my commute because the traffic in Hanoi is incredibly loud, and they let me listen to podcasts in peace. I\'ve only used a microphone in public a couple of times, at a friend\'s wedding, and to be honest I was pretty nervous.',
  'handwriting': 'Not as often as I used to. These days I type almost everything on my laptop or phone, so I mainly write by hand when I\'m jotting down quick notes in meetings. I\'d say my handwriting is readable but a bit messy when I\'m in a hurry — my old teachers always complained about it!'
};
const p1Key = t => t.replace(/^\[[^\]]+\]\s*/, '').replace(/\s+2$/, '').toLowerCase().trim();
function p1Questions(title) {
  const k = p1Key(title), Q = window.P1Q;
  if (Q[k]) return {q: Q[k], gen: false, k, key: k};
  const alt = Object.keys(Q).find(x => k.includes(x) || x.includes(k));
  if (alt) return {q: Q[alt], gen: false, k, key: alt};
  const t = k.replace(/\/.*/, '').trim();
  return {q: [`Let's talk about ${t}. Is ${t} important in your life?`, `How often do you think about or deal with ${t}?`, `Did you feel the same way about ${t} when you were a child?`, `Do you think people's attitudes to ${t} will change in the future?`], gen: true, k};
}
function p2Card(title) {
  const k = title.replace(/^\[[^\]]+\]\s*/, '').replace(/\.$/, '').trim(), lk = k.toLowerCase();
  if (window.P2Q[lk]) return Object.assign({t: k}, window.P2Q[lk]);
  let b, p3;
  const isEvent = /^describe (a time|an occasion|an experience|a situation|a period|the time|something (you|that) did)/.test(lk);
  let cat = 'thing';
  if (isEvent) {
    cat = 'event'; b = ['when and where it happened', 'who was with you', 'what happened', 'and explain how you felt about it'];
    p3 = ['Why do people remember some experiences more than others?', 'Do people today have more new experiences than in the past?', 'How do people usually share their experiences?', 'Should schools give students more real-life experiences?'];
  } else if (/person|someone|friend|neighbo|child |singer|athlete|businessman|foreigner|family member|character|role model/.test(lk)) {
    cat = 'person'; b = ['who this person is', 'how you know him/her', 'what he/she is like or does', 'and explain why you chose to talk about this person'];
    p3 = ['What qualities do people admire in others?', 'Do young people have the same role models as older people?', 'How has social media changed the way people become well-known?', 'Is it better to have friends who are similar to you or different?'];
  } else if (/time|occasion|experience|event|trip|journey|day |evening|party|conversation|discussion|argument|period|lesson|walk/.test(lk)) {
    cat = 'event'; b = ['when and where it happened', 'who was with you', 'what happened', 'and explain how you felt about it'];
    p3 = ['Why do people remember some experiences more than others?', 'Do people today have more new experiences than in the past?', 'How do people usually share their experiences?', 'Should schools give students more real-life experiences?'];
  } else if (/place|city|building|park|caf|shop|store|market|country|river|lake|countryside|village|attraction|garden|room|home|house|apartment|facility|sky|area/.test(lk)) {
    cat = 'place'; b = ['where it is', 'when you went there or how you know about it', 'what you can do or see there', 'and explain how you feel about this place'];
    p3 = ['What kinds of places are popular with young people?', 'How have public places in your city changed?', 'Should governments spend more on public spaces?', 'How does tourism affect local places?'];
  } else {
    b = ['what it is', 'how you got it or learned about it', 'what you do with it', 'and explain why it matters to you'];
    p3 = ['Why do people value certain things or skills?', 'Has technology changed what people consider important?', 'Do older and younger generations value different things?', 'How might this change in the future?'];
  }
  return {t: k, b, p3, m: '', cat};
}

/* ---------- full tests: run / review / dictation ---------- */
const TST = () => window.TESTS;
const normA = s => norm(s).replace(/\s+/g, ' ').replace(/^(the|a|an) /, '');
const okText = (u, ans) => { const v = normA(u); return !!v && ans.some(a => normA(a) === v || normA(a).replace(/\s/g, '') === v.replace(/\s/g, '')); };
function mapSVG(map) {
  const pos = {TL: [0, 0], TM: [1, 0], TR: [2, 0], ML: [0, 1], MM: [1, 1], MR: [2, 1], BL: [0, 2], BR: [2, 2]}, W = 170, H = 92, g = 8;
  return `<svg viewBox="0 0 ${3 * W + 4 * g} ${3 * H + 4 * g + 34}" class="plan" role="img" aria-label="Plan"><rect x="2" y="2" width="${3 * W + 4 * g - 4}" height="${3 * H + 4 * g - 4}" rx="8" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/>
  ${map.cells.map(([L, k]) => { const [c, r] = pos[k], x = g + c * (W + g), y = g + r * (H + g); return `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="6" fill="var(--bg)" stroke="var(--mut)" stroke-width="2"/><text x="${x + W / 2}" y="${y + H / 2 + 11}" font-size="32" font-weight="800" text-anchor="middle" fill="var(--pc)">${L}</text>`; }).join('')}
  <rect x="${g + W + g}" y="${g + 2 * (H + g)}" width="${W}" height="${H}" rx="6" fill="color-mix(in srgb,var(--sun) 30%,var(--bg))" stroke="var(--mut)" stroke-width="2"/><text x="${g + W + g + W / 2}" y="${g + 2 * (H + g) + H / 2 + 6}" font-size="17" font-weight="700" text-anchor="middle" fill="var(--ink)">Reception</text>
  <text x="${(3 * W + 4 * g) / 2}" y="${3 * H + 4 * g + 26}" font-size="15" text-anchor="middle" fill="var(--ink)">▲ Main entrance · Station Road</text></svg>`;
}
const QN = q => `<b class="qn">${q.n}</b>`;
function groupHTML(gr, mode, A) {
  const val = n => A[n] || '';
  const rev = mode === 'fix';
  const showAns = q => rev ? `<div class="key"><b>${trp('Đáp án', 'Answer')}: ${esc(Array.isArray(q.ans) ? q.ans[0] : q.ans)}</b> — ${esc(q.why || gr.why || '')}${q.n && gr._find ? gr._find(q) : ''}</div>` : `<div class="key" data-key="${q.n}" hidden></div>`;
  let h = `<div class="qgroup"><p class="instr">${esc(gr.instr)}</p>${gr.head ? `<h3 class="qhead">${esc(gr.head)}</h3>` : ''}`;
  if (gr.opts && ['match', 'heading', 'box', 'multi'].includes(gr.type)) h += `<div class="optbox">${gr.opts.map(o => `<div>${esc(o)}</div>`).join('')}</div>`;
  if (gr.example) h += `<p class="why">Example — ${esc(gr.example)}</p>`;
  if (gr.type === 'multi') {
    const ns = gr.items.map(q => q.n), chosen = (A['m' + ns[0]] || '').split('');
    h += `<div class="qi" data-multi="${ns.join(',')}">${QN({n: ns[0] + '–' + ns[ns.length - 1]})}<div class="opts row">${gr.opts.map(o => { const L = o[0]; return `<label class="mopt"><input type="checkbox" value="${L}" ${chosen.includes(L) ? 'checked' : ''} ${rev ? 'disabled' : ''}> ${esc(o)}</label>`; }).join('')}</div>${rev ? `<div class="key"><b>${trp('Đáp án', 'Answer')}: ${gr.items.map(q => q.ans).join(', ')}</b> — ${esc(gr.why)}</div>` : `<div class="key" data-key="${ns[0]}" hidden></div>`}</div>`;
    return h + '</div>';
  }
  if (gr.type === 'map') h += mapSVG(gr._map);
  gr.items.forEach(q => {
    if (gr.type === 'note' || gr.type === 'table') {
      const parts = q.text.split('___');
      h += `<div class="qi">${QN(q)}<span>${esc(parts[0])}<input class="ain" data-a="${q.n}" value="${esc(val(q.n))}" autocomplete="off" spellcheck="false" ${rev ? 'disabled' : ''} aria-label="Question ${q.n}">${esc(parts[1] || '')}</span>${showAns(q)}</div>`;
    } else if (gr.type === 'mcq') {
      h += `<div class="qi">${QN(q)}<div><p class="qt">${esc(q.text)}</p><div class="opts">${q.opts.map(o => `<label class="ropt"><input type="radio" name="q${q.n}" data-a="${q.n}" value="${o[0]}" ${val(q.n) === o[0] ? 'checked' : ''} ${rev ? 'disabled' : ''}> ${esc(o)}</label>`).join('')}</div>${showAns(q)}</div></div>`;
    } else if (gr.type === 'tf') {
      h += `<div class="qi">${QN(q)}<div><p class="qt">${esc(q.text)}</p><div class="opts row">${gr.opts.map(o => `<label class="ropt sm"><input type="radio" name="q${q.n}" data-a="${q.n}" value="${o}" ${val(q.n) === o ? 'checked' : ''} ${rev ? 'disabled' : ''}> ${o}</label>`).join('')}</div>${showAns(q)}</div></div>`;
    } else {
      const letters = gr.type === 'map' ? ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] : gr.opts.map(o => o.split(' ')[0]);
      h += `<div class="qi">${QN(q)}<div><span class="qt">${esc(q.text)}</span> <select class="inp ssel" data-a="${q.n}" ${rev ? 'disabled' : ''} aria-label="Question ${q.n}"><option value="">—</option>${letters.map(L => `<option ${val(q.n) === L ? 'selected' : ''}>${L}</option>`).join('')}</select>${showAns(q)}</div></div>`;
    }
  });
  return h + '</div>';
}
function scoreTest(t, A) {
  let ok = 0; const res = {};
  t.parts.forEach(p => p.q.forEach(gr => {
    if (gr.type === 'multi') {
      const ns = gr.items.map(q => q.n), ch = (A['m' + ns[0]] || '').split(''), ans = gr.items.map(q => q.ans);
      let hits = ch.filter(c => ans.includes(c)).length; if (ch.length > ans.length) hits = Math.max(0, hits - (ch.length - ans.length));
      ns.forEach((n, i) => { res[n] = i < hits; if (i < hits) ok++; });
    } else gr.items.forEach(q => { const g = Array.isArray(q.ans) ? okText(A[q.n], q.ans) : (A[q.n] || '').toUpperCase() === String(q.ans).toUpperCase(); res[q.n] = g; if (g) ok++; });
  }));
  return {ok, res};
}
function lineAudio(key, pi, li, fallbackText) {
  const name = key.toLowerCase() + 'p' + (pi + 1), off = (window.LAUD[name] || [])[li];
  stopAll();
  if (!off) { say(fallbackText); return; }
  const a = new Audio('laudio/' + name + '.mp3'); recAudio = a;
  a.addEventListener('loadedmetadata', () => { a.currentTime = off[0]; a.play().catch(() => say(fallbackText)); }, {once: true});
  a.addEventListener('timeupdate', () => { if (a.currentTime >= off[1] + .1) a.pause(); });
  a.addEventListener('error', () => say(fallbackText), {once: true});
  a.load();
}
function findLine(p, q) {
  const qt = ((q.why || '').match(/"([^"]+)"/) || [])[1];
  if (!qt) return -1;
  const key = qt.replace(/…/g, '').toLowerCase().split(/\s+/).slice(0, 5).join(' ').replace(/[^\w' ]/g, '');
  if (!key) return -1;
  const L = p.lines || p.paras;
  return L.findIndex(l => l[1].toLowerCase().replace(/[^\w' ]/g, '').includes(key));
}
function citeHTML(p, li, q) {
  const para = p.paras[li], qt = (((q.why || '').match(/"([^"]+)"/) || [])[1] || '').replace(/…/g, '').trim();
  const sents = para[1].match(/[^.!?]+[.!?]+["']?/g) || [para[1]];
  const k = qt.toLowerCase().split(/\s+/).slice(0, 4).join(' ');
  const sent = (sents.find(x => x.toLowerCase().includes(k)) || sents[0]).trim();
  let h = esc(sent); const qe = esc(qt); if (qe && h.toLowerCase().includes(qe.toLowerCase())) { const i = h.toLowerCase().indexOf(qe.toLowerCase()); h = h.slice(0, i) + '<mark>' + h.slice(i, i + qe.length) + '</mark>' + h.slice(i + qe.length); }
  return `<blockquote class="cite"><b>${trp('Đoạn', 'Paragraph')} ${para[0] || li + 1}:</b> …${h}…</blockquote>`;
}
function testHTML(key, mode) {
  const t = TST()[key], isL = t.kind === 'L', st = store.get('test:' + key, {a: {}, sub: false});
  const A = st.a;
  inits.push(() => {
    const root = $('#tbox');
    const save = () => store.set('test:' + key, st);
    root.addEventListener('input', e => { const el = e.target; if (el.dataset.a) { st.a[el.dataset.a] = el.value; save(); } const mu = el.closest('[data-multi]'); if (mu) { st.a['m' + mu.dataset.multi.split(',')[0]] = [...mu.querySelectorAll('input:checked')].map(x => x.value).join(''); save(); } });
    root.addEventListener('change', e => { const el = e.target; if (el.dataset.a) { st.a[el.dataset.a] = el.value; save(); } const mu = el.closest('[data-multi]'); if (mu) { const lim = mu.dataset.multi.split(',').length, boxes = [...mu.querySelectorAll('input:checked')]; if (boxes.length > lim) { el.checked = false; toast(trp(`Chỉ chọn ${lim} đáp án.`, `Choose ${lim} answers only.`)); } st.a['m' + mu.dataset.multi.split(',')[0]] = [...mu.querySelectorAll('input:checked')].map(x => x.value).join(''); save(); } });
    const showRes = () => {
      const {ok, res} = scoreTest(t, st.a), band = BAND[t.kind].find(b => ok >= b[0])[1];
      $('#tres').innerHTML = `<div class="resbox"><div><span class="big">${ok}/40</span><span>${trp('câu đúng', 'correct')}</span></div><div><span class="big" style="color:var(--pc)">${band}</span><span>${trp('band ước tính', 'estimated band')}</span></div><div class="row"><button class="btn" id="tredo">${trp('Làm lại', 'Try again')}</button><a class="btn pri" href="#l-${isL ? 'lfix' : 'rfix'}-${key.endsWith('1') ? 1 : 2}">${trp('Xem chữa đề chi tiết', 'Detailed explanations')} →</a></div></div>`;
      Object.entries(res).forEach(([n, g]) => {
        root.querySelectorAll(`[data-a="${n}"]`).forEach(el => { (el.closest('.qi') || el).classList.add(g ? 'good' : 'bad'); el.disabled = true; });
        const k = root.querySelector(`[data-key="${n}"]`); if (k) { const q = t.parts.flatMap(p => p.q.flatMap(gr => gr.type === 'multi' ? [{...gr.items[0], why: gr.why, ans: gr.items.map(x => x.ans).join(', ')}] : gr.items)).find(x => x.n == n); if (q) { k.hidden = false; k.innerHTML = `<b>${g ? '✓' : '✗'} ${trp('Đáp án', 'Answer')}: ${esc(Array.isArray(q.ans) ? q.ans[0] : q.ans)}</b> — ${esc(q.why || '')}`; } }
      });
      root.querySelectorAll('[data-multi]').forEach(mu => { const n = +mu.dataset.multi.split(',')[0]; mu.classList.add(res[n] ? 'good' : 'bad'); mu.querySelectorAll('input').forEach(i => i.disabled = true); });
      root.querySelectorAll('.tscript').forEach(x => x.hidden = false);
      $('#tredo').onclick = () => { store.set('test:' + key, {a: {}, sub: false}); showLesson(curItem); };
      $('#tres').scrollIntoView({behavior: 'smooth'});
    };
    if (mode === 'run') {
      $('#tsub').onclick = () => { st.sub = true; save(); showRes(); };
      if (st.sub) showRes();
    }
    root.querySelectorAll('[data-tts]').forEach(b => b.onclick = () => { const p = t.parts[+b.dataset.tts]; const lines = p.lines.map(l => l[1]); let i = 0; stopAll(); const nx = () => { if (i < lines.length) speakTTS(lines[i++], .95, nx, () => toast(trp('Thiết bị chưa có giọng đọc tiếng Anh.', 'No English voice available.'))); }; nx(); });
    root.querySelectorAll('[data-line]').forEach(b => b.onclick = () => { const [pi, li] = b.dataset.line.split(',').map(Number); lineAudio(key, pi, li, t.parts[pi].lines[li][1]); });
    root.querySelectorAll('audio.ta').forEach(a => a.addEventListener('error', () => { const n = a.nextElementSibling; if (n) n.hidden = false; }));
  });
  const partHTML = (p, pi) => {
    const qs = p.q.map(gr => { const g = Object.assign({}, gr); if (gr.type === 'map') g._map = p.map; if (mode === 'fix') g._find = q => { const li = findLine(p, q); if (li < 0) return ''; return isL ? ` <button class="say" data-line="${pi},${li}">▶ ${trp('nghe đoạn chứa đáp án', 'play the answer line')}</button>` : citeHTML(p, li, q); }; return groupHTML(g, mode, A); }).join('');
    const first = p.q[0].items[0].n, lastG = p.q[p.q.length - 1], last = lastG.items[lastG.items.length - 1].n;
    if (isL) return `<section class="tpart"><h2>${esc(p.title)} <small>${trp('Câu', 'Questions')} ${first}–${last}</small></h2>
      <div class="aud"><audio class="ta" controls preload="none" src="laudio/${key.toLowerCase()}p${pi + 1}.mp3"></audio><div class="why" hidden>${trp('Không tải được file audio (bản tải về cần thư mục laudio cạnh file HTML).', 'Audio file not found (the download needs the laudio folder next to the HTML file).')} <button class="btn sm" data-tts="${pi}">▶ ${trp('Đọc bằng giọng trình duyệt', 'Read with browser voice')}</button></div></div>
      ${qs}<details class="tscript" ${mode === 'fix' ? 'open' : 'hidden'}><summary>Transcript</summary>${p.lines.map((l, li) => `<p><button class="say" data-line="${pi},${li}">▶</button> <b>${l[0] === 'N' ? '' : l[0] + ':'}</b> ${esc(l[1])}</p>`).join('')}</details></section>`;
    return `<section class="tpart rpart"><h2>${esc(p.title)} <small>${trp('Câu', 'Questions')} ${first}–${last}</small></h2><div class="rgrid"><article class="passage">${p.paras.map(([L, x]) => `<p>${L ? `<b class="plab">${L}</b> ` : ''}${esc(x)}</p>`).join('')}</article><div class="rqs">${qs}</div></div></section>`;
  };
  const tip = isL ? trp('Mỗi phần chỉ nghe một lần như thi thật. Đọc câu hỏi trước khi bấm phát. Audio là giọng tổng hợp, chậm và rõ hơn giọng thật trong phòng thi.', 'Play each part once, as in the real test. Read the questions before pressing play. The audio is synthetic and slower and clearer than real exam recordings.') : trp('Bấm Bắt đầu để chạy đồng hồ 60 phút. Gợi ý: Passage 1 ~17 phút, Passage 2 ~20 phút, Passage 3 ~23 phút.', 'Press Start for the 60-minute timer. Suggested: Passage 1 ~17 min, 2 ~20 min, 3 ~23 min.');
  return (mode === 'run' ? `<div class="blk note">${tip} ${trp('Bài làm được lưu tự động trong trình duyệt.', 'Your answers are saved automatically in this browser.')}</div>` + practiceTimerHTML(isL ? 30 : 60, isL ? trp('Listening ~30 phút.', 'Listening ~30 min.') : trp('Reading 60 phút.', 'Reading 60 min.')) : `<div class="blk note">${trp('Đáp án và giải thích từng câu.', 'Answers and explanations for every question.')} ${isL ? trp('Bấm ▶ để nghe lại đúng câu chứa đáp án; transcript đầy đủ ở cuối mỗi phần.', 'Press ▶ to replay the line with the answer; the full transcript is at the end of each part.') : trp('Trích đoạn văn chứa đáp án hiện dưới mỗi câu.', 'The paragraph containing each answer is quoted below the question.')}</div>`)
    + `<div id="tbox">${t.parts.map(partHTML).join('')}</div>` + (mode === 'run' ? `<div class="blk row"><button class="btn pri big" id="tsub">${trp('Nộp bài & chấm điểm', 'Submit & score')}</button></div><div id="tres"></div>` : '') + `<p class="why">${trp('Nhân vật, địa điểm và số liệu trong đề là giả định để luyện tập.', 'People, places and figures in this test are fictional, for practice only.')}</p>`;
}
function tdictHTML(key, pi) {
  const p = TST()[key].parts[pi], lines = p.lines.map((l, i) => [i, l]).filter(([, l]) => l[0] !== 'N');
  inits.push(() => {
    document.querySelectorAll('[data-dl]').forEach(b => b.onclick = () => { const li = +b.dataset.dl; lineAudio(key, pi, li, p.lines[li][1]); });
    const check = li => { const inp = document.querySelector(`[data-di="${li}"]`); if (!inp.value.trim()) return null; const r = lcsMark(p.lines[li][1], inp.value); $('#dr' + li).innerHTML = (r.ok === r.total ? '<span class="ok">✓</span> ' : `<span class="no">${r.ok}/${r.total}</span> · `) + r.html; return r; };
    document.querySelectorAll('[data-di]').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') check(+i.dataset.di); }));
    $('#dall').onclick = () => { let ok = 0, tot = 0; lines.forEach(([li]) => { const r = check(li); if (r) { ok += r.ok; tot += r.total; } }); $('#dsc').textContent = tot ? `${Math.round(ok / tot * 100)}% ${trp('chính xác', 'accurate')}` : ''; };
    $('#dshow').onclick = () => { $('#dscript').hidden = !$('#dscript').hidden; };
  });
  return `<div class="blk"><h2>Chép chính tả từng câu</h2><div class="aud"><audio controls preload="none" src="laudio/${key.toLowerCase()}p${pi + 1}.mp3"></audio></div><p class="why">${trp('Nghe cả phần một lần, sau đó bấm ▶ từng câu, gõ lại và nhấn Enter.', 'Listen to the whole part once, then press ▶ for each line, type it and press Enter.')}</p>
  <div class="dl">${lines.map(([li, l]) => `<div class="di"><button class="btn sm" data-dl="${li}">▶ ${l[0]}</button><input class="inp" data-di="${li}" autocomplete="off" spellcheck="false" placeholder="${trp('Gõ lại câu bạn nghe…', 'Type what you hear…')}"><span></span><div class="res" id="dr${li}"></div></div>`).join('')}</div>
  <div class="row" style="margin-top:14px"><button class="btn pri" id="dall">${trp('Kiểm tra tất cả', 'Check all')}</button><button class="btn" id="dshow">${trp('Hiện transcript', 'Show transcript')}</button><span class="score" id="dsc"></span></div>
  <div id="dscript" hidden class="ex">${p.lines.map(l => `<p><b>${l[0] === 'N' ? '' : l[0] + ':'}</b> ${esc(l[1])}</p>`).join('')}</div></div>`;
}
function freeHTML(skill, key) {
  const list = window.FREE.filter(f => f.skill.includes(skill));
  return `<div class="blk"><h2>Đề chính thức miễn phí</h2><div class="fcards">${list.map(f => `<div class="fcard"><span class="pill">${esc(f.org)}</span><b>${esc(f.name)}</b><p>${esc(f.has)}</p><a class="btn pri" href="${f.url}">Mở đề ↗</a></div>`).join('')}</div></div>
  <div class="blk"><h2>Cách dùng</h2><ol><li>${trp('Mở đề trên trang chính thức (cần mạng). Làm bài đúng thời gian.', 'Open the test on the official site (internet needed) and take it under timed conditions.')}</li><li>${trp('Tải answer key (và transcript nếu có) từ cùng trang đó.', 'Download the answer key (and transcript if available) from the same page.')}</li><li>${trp('Nhập câu trả lời và đáp án vào phiếu bên dưới để chấm và quy đổi band.', 'Enter your answers and the key below to score and convert to a band.')}</li><li>${trp('Sang mục "Chữa đề chi tiết" để phân loại lỗi.', 'Go to "Answer keys & explanations" to log your mistakes.')}</li></ol></div>` + sheetHTML(key, skill, false);
}

/* ---------- Part 7: translation writing, listening, YouTube ---------- */
const IRR = {got:'get',gotten:'get',woke:'wake',woken:'wake',went:'go',gone:'go',had:'have',has:'have',ate:'eat',eaten:'eat',drank:'drink',drunk:'drink',forgot:'forget',forgotten:'forget',bought:'buy',caught:'catch',left:'leave',took:'take',taken:'take',made:'make',was:'be',were:'be',is:'be',are:'be',am:'be',been:'be',did:'do',does:'do',done:'do',said:'say',told:'tell',came:'come',gave:'give',given:'give',spent:'spend',slept:'sleep',brought:'bring',children:'child',teeth:'tooth',men:'man',women:'woman',felt:'feel',saw:'see',seen:'see',lit:'light',ran:'run',kept:'keep',met:'meet',paid:'pay',sold:'sell',grew:'grow',grown:'grow',chose:'choose',began:'begin',better:'good',best:'good',lots:'lot',mum:'mother',mom:'mother',kids:'child',kid:'child'};
const stemW = w => { if (IRR[w]) return IRR[w]; if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y'; if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3).replace(/(.)\1$/, '$1'); if (w.length > 4 && w.endsWith('ied')) return w.slice(0, -3) + 'y'; if (w.length > 4 && w.endsWith('ed')) return w.slice(0, -2).replace(/(.)\1$/, '$1'); if (/(ches|shes|xes|sses|oes)$/.test(w)) return w.slice(0, -2); if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1); return w; };
const normW = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[’‘]/g, "'")
  .replace(/can't/g, 'can not').replace(/won't/g, 'will not').replace(/n't/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/'d\b/g, ' would').replace(/'s\b/g, '')
  .replace(/cannot/g, 'can not').replace(/(\d)\s*(a\.?m\.?|p\.?m\.?)/g, '$1 $2').replace(/(\d)[.:](\d)/g, '$1_$2').replace(/[^a-z0-9_% -]+/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
const stems = s => normW(s).split(' ').filter(Boolean).map(stemW);
function gradeTr(user, unit) {
  const us = stems(user), set = new Set(us);
  const found = unit.keys.map(g => g.some(syn => { const st = stems(syn); return st.length && st.every(w => set.has(w)); }));
  const cov = unit.keys.length ? found.filter(Boolean).length / unit.keys.length : 1;
  let sim = 0;
  unit.en.forEach(ref => { const rs = stems(ref.replace(/^[AB]:\s*/, '')), rset = new Set(rs); const inter = us.filter(w => rset.has(w)).length; const p = us.length ? inter / us.length : 0, r = rs.length ? inter / rs.length : 0; sim = Math.max(sim, p + r ? 2 * p * r / (p + r) : 0); });
  const score = Math.round((0.7 * cov + 0.3 * sim) * 100);
  const verdict = cov >= 0.85 && sim >= 0.45 ? 'ok' : cov >= 0.6 ? 'near' : 'no';
  return {found, cov, sim, score, verdict, used: set};
}
const VERD = {ok: ['Đúng', 'Correct'], near: ['Gần đúng', 'Nearly'], no: ['Chưa đúng', 'Not yet']};
function saveWord(w, m, ctx) { const nb = store.get('nb:mywords', []); if (!nb.some(x => x[0].toLowerCase() === w.toLowerCase())) { nb.push([w, m, ctx]); store.set('nb:mywords', nb); toast(trp('Đã lưu vào Sổ từ của tôi', 'Saved to My words')); } else toast(trp('Từ này đã có trong sổ', 'Already in your notebook')); }
function xwriteHTML(li, lid) {
  const L = window.PXW[li], groups = [['sent', trp('Câu đơn', 'Sentences')], ['dlg', trp('Hội thoại', 'Dialogue')], ['para', trp('Đoạn văn', 'Paragraph')]];
  const units = []; groups.forEach(([k]) => L[k].forEach((u, i) => units.push([k, i, u])));
  const st = store.get('xw:' + lid, {});
  inits.push(() => {
    const box = $('#xwbox');
    const check = uid => {
      const [k, i, u] = units[uid], ta = box.querySelector(`[data-xw="${uid}"]`), v = ta.value.trim(); if (!v) return null;
      const g = gradeTr(v, u);
      const vocab = u.hints.map(([w, m]) => { const usedIt = stems(w).every(s => g.used.has(s)); return `<li class="${usedIt ? 'kn' : 'nw'}"><b>${esc(w)}</b> — ${esc(m || '')} <span class="vt">${usedIt ? trp('✓ bạn đã dùng', '✓ you used it') : trp('★ từ mới', '★ new word')}</span> <button class="say" data-say="${esc(w)}">▶</button> <button class="btn sm" data-sv="${esc(w)}|${esc(m || '')}|${esc(u.en[0])}">${trp('+ Lưu', '+ Save')}</button></li>`; }).join('');
      const miss = u.keys.filter((_, j) => !g.found[j]).map(gr => `<span class="pill">${esc(gr[0])}</span>`).join(' ');
      box.querySelector(`[data-xr="${uid}"]`).innerHTML = `<div class="vd ${g.verdict}"><b>${tr(VERD[g.verdict][0], VERD[g.verdict][1])}</b> · ${g.score}%</div>
        ${miss ? `<p>${trp('Ý còn thiếu hoặc diễn đạt khác đáp án', 'Missing or different ideas')}: ${miss}</p>` : `<p class="ok">${trp('Đủ các ý chính.', 'All key ideas present.')}</p>`}
        <p><b>${trp('Đáp án mẫu', 'Model answers')}:</b></p><ul class="refs">${u.en.map(e => `<li>${esc(e)} <button class="say" data-say="${esc(e.replace(/^[AB]:\s*/, ''))}">▶</button></li>`).join('')}</ul>
        ${vocab ? `<p><b>${trp('Từ vựng', 'Vocabulary')}:</b></p><ul class="vlist">${vocab}</ul>` : ''}`;
      st[uid] = v; store.set('xw:' + lid, st); return g;
    };
    box.addEventListener('click', e => {
      const c = e.target.closest('[data-chk]'); if (c) { if (!check(+c.dataset.chk)) toast(trp('Hãy viết câu dịch trước.', 'Write your translation first.')); }
      const a = e.target.closest('[data-ans2]'); if (a) { const u = units[+a.dataset.ans2][2]; box.querySelector(`[data-xr="${a.dataset.ans2}"]`).innerHTML = `<p><b>${trp('Đáp án mẫu', 'Model answers')}:</b></p><ul class="refs">${u.en.map(x => `<li>${esc(x)} <button class="say" data-say="${esc(x.replace(/^[AB]:\s*/, ''))}">▶</button></li>`).join('')}</ul>`; }
      const s = e.target.closest('[data-sv]'); if (s) { const [w, m, ctx] = s.dataset.sv.split('|'); saveWord(w, m, ctx); }
    });
    $('#xhint').onchange = e => box.classList.toggle('showhint', e.target.checked);
    $('#xall').onclick = () => { let n = 0, sc = 0, ok = 0; units.forEach((_, uid) => { const g = check(uid); if (g) { n++; sc += g.score; if (g.verdict !== 'no') ok++; } }); $('#xsum').textContent = n ? `${n}/${units.length} ${trp('câu', 'items')} · ${trp('trung bình', 'average')} ${Math.round(sc / n)}% · ${ok} ${trp('câu đạt', 'passed')}` : ''; };
    units.forEach((_, uid) => { if (st[uid]) check(uid); });
  });
  let uid = 0;
  return `<div class="blk note">${trp('Dịch từng câu sang tiếng Anh. Hệ thống so sánh các ý chính với đáp án mẫu và chấp nhận từ đồng nghĩa, gần nghĩa và cách diễn đạt khác. Đây là chấm tự động theo ý, không phải chấm ngữ pháp chi tiết: hãy luôn đọc đáp án mẫu để tự sửa.', 'Translate each item into English. Your answer is compared with the key ideas of the model answers; synonyms, near-synonyms and other phrasings count. This is idea-based auto-checking, not a full grammar check, so always read the model answers.')}</div>
  <div class="row" style="justify-content:space-between;margin:10px 0"><label class="row" style="gap:8px"><input type="checkbox" id="xhint" style="width:20px;height:20px"> ${trp('Hiện gợi ý từ vựng', 'Show vocabulary hints')}</label><div class="row"><button class="btn pri" id="xall">${trp('Kiểm tra tất cả', 'Check all')}</button><span class="score" id="xsum"></span></div></div>
  <div id="xwbox">${groups.map(([k, name]) => `<div class="blk"><h2>${name}</h2>${k === 'para' ? `<div class="ex">${L.para.map(u => esc(u.vi)).join(' ')}</div>` : ''}${L[k].map(u => { const id = uid++; return `<div class="xwu"><p class="vi">${esc(u.vi)}</p><div class="hints">${u.hints.map(([w, m]) => `<span class="pill"><b>${esc(w)}</b> ${esc(m || '')}</span>`).join(' ')}</div><textarea class="inp" rows="2" data-xw="${id}" placeholder="${trp('Viết câu tiếng Anh của bạn…', 'Write your English sentence…')}" spellcheck="true">${esc(st[id] || '')}</textarea><div class="row"><button class="btn sm pri" data-chk="${id}">${trp('Kiểm tra', 'Check')}</button><button class="btn sm" data-ans2="${id}">${trp('Xem đáp án', 'Show answer')}</button></div><div class="xr" data-xr="${id}"></div></div>`; }).join('')}</div>`).join('')}</div>
  <div class="blk"><h2>${tr('Sổ từ của tôi', 'My words')}</h2><p class="why">${trp('Các từ bạn bấm "+ Lưu" ở mọi bài sẽ nằm ở đây.', 'Words you save from any lesson appear here.')}</p>${notebookHTML('mywords')}</div>`;
}
function playX(name, li, text) {
  const off = (window.XAUD[name] || [])[li]; stopAll();
  if (!off) { say(text); return; }
  const a = new Audio('xaudio/' + name + '.mp3'); recAudio = a;
  a.addEventListener('loadedmetadata', () => { a.currentTime = off[0]; a.play().catch(() => say(text)); }, {once: true});
  a.addEventListener('timeupdate', () => { if (a.currentTime >= off[1] + .1) a.pause(); });
  a.addEventListener('error', () => say(text), {once: true}); a.load();
}
function xlistenHTML(li) {
  const L = window.PXL[li], n = li + 1;
  const sec = (key, obj, title) => {
    const name = `x${n}${key}`;
    return `<div class="blk"><h2>${title}</h2><div class="aud"><audio controls preload="none" src="xaudio/${name}.mp3" class="xa"></audio><div class="why" hidden>${trp('Không tải được audio.', 'Audio not found.')} <button class="btn sm" data-xtts="${key}">▶ ${trp('Đọc bằng giọng trình duyệt', 'Read with browser voice')}</button></div></div>
    ${quizHTML(obj.q, trp('Câu hỏi hiểu', 'Comprehension questions'))}
    <details class="tscript"><summary>Transcript</summary>${obj.lines.map((l, i) => `<p><button class="say" data-xl="${name},${i}">▶</button> <b>${l[0] === 'N' ? '' : l[0] + ':'}</b> ${esc(l[1])}</p>`).join('')}</details></div>`;
  };
  const all = [...L.conv.lines.map((l, i) => ['c', i, l]), ...L.pass.lines.map((l, i) => ['p', i, l])];
  const gapLines = L.gaps.map(g => { const hit = all.find(([, , l]) => l[1].toLowerCase().includes(g.toLowerCase())); return hit ? [g, hit] : null; }).filter(Boolean);
  inits.push(() => {
    document.querySelectorAll('[data-xl]').forEach(b => b.onclick = () => { const [nm, i] = b.dataset.xl.split(','); const k = nm.endsWith('c') ? 'conv' : 'pass'; playX(nm, +i, L[k].lines[+i][1]); });
    document.querySelectorAll('audio.xa').forEach(a => a.addEventListener('error', () => { const s = a.nextElementSibling; if (s) s.hidden = false; }));
    document.querySelectorAll('[data-xtts]').forEach(b => b.onclick = () => { const lines = (b.dataset.xtts === 'c' ? L.conv : L.pass).lines.map(l => l[1]); let i = 0; stopAll(); const nx = () => { if (i < lines.length) speakTTS(lines[i++], .95, nx, () => toast(trp('Thiết bị chưa có giọng đọc tiếng Anh.', 'No English voice available.'))); }; nx(); });
    $('#gchk').onclick = () => { let ok = 0; document.querySelectorAll('[data-gap]').forEach(inp => { const g = normA(inp.value) === normA(inp.dataset.gap); inp.classList.toggle('r', g); inp.classList.toggle('w', !g); if (g) ok++; }); $('#gsc').textContent = `${ok}/${gapLines.length}`; };
    $('#gshow').onclick = () => document.querySelectorAll('[data-gap]').forEach(inp => { if (!inp.value) inp.placeholder = inp.dataset.gap; });
  });
  const gapHTML = gapLines.map(([g, [k, i, l]]) => { const re = new RegExp(g.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), parts = l[1].split(re); return `<p class="gl"><button class="say" data-xl="x${n}${k},${i}">▶</button> ${esc(parts[0])}<input class="ain" data-gap="${esc(g)}" autocomplete="off" spellcheck="false" aria-label="gap">${esc(parts.slice(1).join(g))}</p>`; }).join('');
  return `<div class="blk note">${trp('Audio là giọng tổng hợp (mỗi người nói một giọng). Nghe hội thoại trước khi đọc transcript.', 'The audio uses synthetic voices (one per speaker). Listen before reading the transcript.')}</div>`
    + sec('c', L.conv, trp('Hội thoại', 'Conversation')) + sec('p', L.pass, trp('Đoạn văn', 'Passage'))
    + `<div class="blk"><h2>${tr('Nghe và điền từ', 'Listen and fill the gaps')}</h2>${gapHTML}<div class="row"><button class="btn pri" id="gchk">${trp('Kiểm tra', 'Check')}</button><button class="btn" id="gshow">${trp('Gợi ý', 'Hint')}</button><span class="score" id="gsc"></span></div></div>`;
}
function xytHTML(li, lid) {
  const v = window.PXY[li];
  const canEmbed = /^https?:$/.test(location.protocol) && !/claude|anthropic/i.test(location.hostname);
  const watch = v.id ? `https://www.youtube.com/watch?v=${v.id}` : `https://www.youtube.com/playlist?list=${v.list}`;
  const emb = v.id ? `https://www.youtube-nocookie.com/embed/${v.id}` : `https://www.youtube-nocookie.com/embed/videoseries?list=${v.list}`;
  inits.push(() => { const n = $('#ytn'); n.value = store.get('yt:' + lid, ''); n.oninput = () => store.set('yt:' + lid, n.value); });
  return `<div class="blk"><div class="row"><span class="pill">${esc(v.lv)}</span><span class="pill">${esc(v.src)}</span></div><p>${esc(v.desc)}</p>
   ${canEmbed ? `<div class="yt"><iframe src="${emb}" title="${esc(v.title)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>` : `<div class="ytcard"><div><b>${esc(v.title)}</b><p class="why">${trp('Video không nhúng được trong trang xem trước này; bấm để mở trên YouTube. Trên bản GitHub Pages, video phát ngay trong trang.', 'Videos cannot be embedded in this preview; open it on YouTube. On the GitHub Pages version the video plays in the page.')}</p></div></div>`}
   <div class="row" style="margin-top:10px"><a class="btn pri" href="${watch}">${trp('Mở trên YouTube ↗', 'Open on YouTube ↗')}</a><a class="btn" href="${v.site}">${trp('Transcript & bài tập (trang nguồn) ↗', 'Transcript & exercises (source) ↗')}</a></div></div>
  <div class="blk"><h2>${tr('Cách luyện với video', 'How to practise with the video')}</h2><ol><li>${trp('Xem lần 1 không phụ đề, ghi 3 ý chính vào ô bên dưới.', 'Watch once without subtitles and note 3 main ideas below.')}</li><li>${trp('Xem lần 2 với phụ đề tiếng Anh (bật CC), ghi từ mới vào sổ.', 'Watch again with English subtitles (CC on); add new words to the notebook.')}</li><li>${trp('Chọn 1 đoạn 30 giây: nghe – dừng – nói đuổi 3 lần.', 'Pick 30 seconds: listen, pause and shadow it 3 times.')}</li><li>${trp('Tóm tắt video bằng 3–4 câu tiếng Anh và tự ghi âm.', 'Summarise the video in 3–4 English sentences and record yourself.')}</li></ol>
   <label for="ytn"><b>${trp('Ghi chú của bạn', 'Your notes')}</b></label><textarea class="inp" id="ytn" rows="5" placeholder="${trp('3 ý chính + tóm tắt…', '3 main ideas + summary…')}"></textarea></div>` + notebookHTML(lid);
}


/* ---------- Part 6: CEFR vocabulary cards ---------- */
const POSC = {'Danh từ': ['n', '#2340d8'], 'Động từ': ['v', '#d9411f'], 'Tính từ': ['adj', '#08807f'], 'Trạng từ': ['adv', '#a86a0c'], 'Giới từ': ['prep', '#6b3fc9'], 'Đại từ': ['pron', '#a8295f'], 'Liên từ': ['conj', '#5a6075'], 'Từ hạn định': ['det', '#5a6075'], 'Số từ': ['num', '#5a6075'], 'Mạo từ': ['art', '#5a6075'], 'Động từ khuyết thiếu': ['modal', '#d9411f']};
const CVW = {};
function loadLevel(lv, cb) {
  if (window.CV && window.CV[lv]) { cb(); return; }
  const sc = document.createElement('script'); sc.src = 'v-' + lv + '.js'; sc.onload = cb;
  sc.onerror = () => { $('#main').innerHTML = `<div class="inner"><p>${trp('Không tải được dữ liệu từ vựng.', 'Could not load the vocabulary data.')}</p></div>`; };
  document.head.appendChild(sc);
}
function indexLevel(lv) { (window.CV[lv] || []).forEach(r => { CVW[r[0].toLowerCase()] = [lv, r[8], r[9]]; }); }
function playWordPack(text) {
  const e = CVW[String(text).toLowerCase().trim()]; if (!e) return false;
  stopAll(); const a = new Audio('cvaudio/' + e[0] + '.mp3'); recAudio = a;
  a.addEventListener('loadedmetadata', () => { a.currentTime = e[1]; a.play().catch(() => {}); }, {once: true});
  a.addEventListener('timeupdate', () => { if (a.currentTime >= e[2] + .08) a.pause(); });
  a.load(); return true;
}
function cvocabHTML(it) {
  const rows = window.CV[it.m.lv].slice(it.li * 30, it.li * 30 + 30);
  inits.push(() => document.querySelectorAll('[data-svw]').forEach(b => b.onclick = () => { const r = rows[+b.dataset.svw]; saveWord(r[0], r[1], r[4]); }));
  const card = (r, i) => { const pc = POSC[r[2]] || ['', '#5a6075']; return `<article class="vc">
    <div class="vimg ${r[7] ? '' : 'tile'}" style="--tc:${pc[1]}">${r[7] ? `<span class="emo" role="img" aria-label="${esc(r[0])}">${r[7]}</span>` : `<span class="lt">${esc(r[0].slice(0, 2))}</span><small>${esc(pc[0] || r[2])}</small>`}</div>
    <div class="vbody"><div class="vw"><b>${esc(r[0])}</b><button class="say" data-say="${esc(r[0])}" aria-label="Nghe từ">▶</button><button class="say" data-say="${esc(r[0])}" data-rate="0.6" aria-label="Nghe chậm">${trp('chậm', 'slow')}</button></div>
    <div class="vph">/${esc(r[6])}/ · <span class="pos" style="color:${pc[1]}">${esc(r[2])}</span></div>
    <div class="vm">${esc(r[1])}</div>
    ${r[4] ? `<p class="vex">${esc(r[4])} <button class="say" data-say="${esc(r[4])}" aria-label="Nghe câu ví dụ">▶</button></p>` : ''}
    <details><summary>${trp('Cách dùng', 'Usage')}</summary><p>${esc(r[3])}</p>${r[5] ? `<p class="vex">${esc(r[5])} <button class="say" data-say="${esc(r[5])}">▶</button></p>` : ''}</details>
    <button class="btn sm" data-svw="${i}">${trp('+ Lưu vào sổ', '+ Save')}</button></div></article>`; };
  return `<div class="blk"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${tr('Thẻ từ', 'Word cards')} (${rows.length})</h2><button class="btn sm" data-say="${esc(rows.map(r => r[0]).join('. '))}" data-rate="0.8">▶ ${trp('Nghe cả bài', 'Play all')}</button></div>
   <p class="why">${trp('▶ nghe từ · “chậm” nghe chậm · ▶ cạnh câu để nghe câu ví dụ. Hình emoji chỉ có ở từ có biểu tượng rõ nghĩa; từ trừu tượng dùng thẻ màu theo từ loại.', '▶ word · “slow” slower · ▶ next to a sentence plays the example. Emoji pictures appear only where a clear icon exists; abstract words use a colour tile by part of speech.')}</p>
   <div class="vcards">${rows.map(card).join('')}</div></div>`
   + wordsHTML(rows.map(r => [r[0], `${(POSC[r[2]] || [r[2]])[0]} · /${r[6]}/`, r[1], r[4]]), null, {noTable: true});
}

/* ---------- lesson ---------- */
function showLesson(it) {
  activeTimers.forEach(t => t.pause()); activeTimers = []; inits = []; ANS = {}; try { stopRead(); } catch (e) {}
  curItem = it; store.set('last', it.id);
  const c = (T[it.m.id] || [])[it.li], kind = it.m.kind;
  let body = '';
  if (kind === 'vocab' && c) body = wordsHTML(c.words.slice(), c.col);
  else if (kind === 'sound' && c && c.sound) body = soundHTML(c.sound, it.li);
  else if ((kind === 'dictw' || kind === 'dicts') && c) body = secHTML(c) + dictHTML(c.dict, c.sent);
  else if (kind === 'testdict') body = `<div class="blk"><h2>Quy trình chép chính tả đề</h2><ol><li>Làm đề <b>${esc(it.title)}</b> trước như thi thật (dùng Phiếu trả lời ở mục Practice Zone nếu cần).</li><li>Nghe lại từng đoạn 1–2 câu, <b>dừng băng</b>, chép nguyên văn vào ô "Bản bạn chép". Một đoạn nghe tối đa 3 lần.</li><li>Dán transcript từ tài liệu của bạn và bấm So sánh.</li><li>Ghi các từ bị sót vào sổ: thường là từ chức năng đọc lướt, âm cuối, số, tên riêng.</li><li>Shadowing: phát lại và nói đuổi theo người đọc 2–3 lần.</li></ol><p class="note">Trang không chứa audio hay transcript của bộ đề này (đề có bản quyền). Hãy dùng sách/đề gốc bạn đang có.</p></div>` + compareHTML(it.id);
  else if (kind === 'practiceL') body = `<div class="blk"><h2>Cách luyện</h2><p>Mở một đề Listening bất kỳ (Cambridge, British Council, IDP…), bấm giờ 30 phút, ghi đáp án vào cột trái, sau đó dán đáp án và chấm. Bài thi giấy có thêm 10 phút chép đáp án; bài thi máy có 2 phút kiểm tra.</p></div>` + practiceTimerHTML(30, 'Listening: ~30 phút nghe + 10 phút chép (thi giấy).') + sheetHTML(it.id, 'L', false);
  else if (kind === 'practiceR') body = `<div class="blk"><h2>Cách luyện</h2><p>Làm trọn 3 passage trong 60 phút, không có thời gian chép thêm. Gợi ý: P1 17' · P2 20' · P3 23'.</p></div>` + practiceTimerHTML(60, 'Reading Academic: 60 phút cho 3 đoạn văn.') + sheetHTML(it.id, 'R', false);
  else if (kind === 'fixL' || kind === 'fixR') { const sk = kind === 'fixL' ? 'L' : 'R'; body = `<div class="blk"><h2>Chữa đề theo phân loại lỗi</h2><ol><li>Nhập câu trả lời bạn đã làm và đáp án của <b>${esc(it.title.replace('Chữa chi tiết ', ''))}</b>.</li><li>Chấm điểm, rồi gán <b>lý do sai</b> cho từng câu.</li><li>${sk === 'L' ? 'Nghe lại đoạn chứa câu sai với transcript, gạch chân cặp paraphrase và bẫy.' : 'Tìm lại câu chứa đáp án, gạch cặp paraphrase giữa câu hỏi và bài đọc.'}</li><li>Biểu đồ lỗi cho biết kỹ năng cần ôn: quay lại bài hướng dẫn tương ứng trong mục ${sk === 'L' ? 'Hướng dẫn Listening' : 'Phương pháp Reading'}.</li></ol></div>` + sheetHTML(it.id, sk, true); }
  else if (kind === 'notebook') body = `<div class="blk"><h2>Cách học từ vựng từ đoạn văn</h2><ol><li>Sau khi làm xong <b>${esc(it.title)}</b>, chọn 8–15 từ/cụm: từ khóa chủ đề, collocation học thuật, và <b>cặp paraphrase</b> giữa câu hỏi và bài.</li><li>Ghi kèm câu ngữ cảnh — học từ trong câu nhớ lâu hơn học từ đơn.</li><li>Đối chiếu Academic Word List; ưu tiên từ thuộc AWL.</li><li>Ôn lại sau 1 ngày, 3 ngày, 7 ngày.</li></ol></div>` + notebookHTML(it.id);
  else if (kind === 'p1') {
    const {q, gen, key} = p1Questions(it.title);
    const A = window.P1A[key] || window.P1A[window.P1ALIAS[key]];
    inits.push(() => {
      document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => say(q[+b.dataset.q]));
      let i = -1; const t = timer($('#p1t'), 25, () => { if (i < q.length - 1) next(); else { $('#p1now').textContent = 'Hoàn thành chủ đề!'; } });
      const next = () => { i++; $('#p1now').textContent = q[i]; say(q[i]); t.reset(25); setTimeout(() => t.start(), 1500); };
      $('#p1go').onclick = () => { i = -1; next(); };
      $('#p1next').onclick = () => { if (i < q.length - 1) next(); };
    });
    body = `<div class="blk"><h2>Cách trả lời Part 1</h2><div class="figbox">${ART.fig.are()}</div><p>Mỗi câu 2–4 câu nói, 15–25 giây. ${A ? 'Các câu trả lời mẫu dưới đây được tô màu theo 3 phần; từ <b>in đậm</b> là từ vựng nên học.' : 'Chủ đề này chưa có bài mẫu riêng — mỗi câu hỏi có khung A–R–E để bạn điền câu chuyện của mình.'}</p>${gen ? '<p class="why">Câu hỏi khung chung cho chủ đề này. Giám khảo có thể hỏi khác, nhưng các góc độ (thói quen, sở thích, quá khứ, tương lai) thường giống nhau.</p>' : ''}
     <div class="row" style="justify-content:space-between"><div class="legend"><span class="a">Answer</span><span class="r">Reason</span><span class="e">Example</span></div>${rateSel()}</div></div>
    <div class="blk"><h2>Câu hỏi & câu trả lời mẫu</h2>${q.map((x, i) => `<div class="qcard"><div class="qh"><button class="btn sm" data-q="${i}" aria-label="Nghe câu hỏi">▶</button><b>${i + 1}. ${esc(x)}</b></div>${A && A[i] ? ansHTML(A[i], 'p1-' + i) : builderHTML(x)}</div>`).join('')}
     <p class="why">“Luyện nói đuổi”: máy đọc từng câu, phần đang chờ bạn nhắc lại sẽ nhấp nháy viền — nói theo đúng nhịp và ngữ điệu.</p></div>
    <div class="blk cue"><h3>Mô phỏng phòng thi</h3><p>Máy đọc từng câu hỏi; bạn có 25 giây để trả lời bằng câu chuyện của mình, rồi chuyển câu tiếp.</p><div class="row" style="justify-content:space-between"><div class="timer" id="p1t"></div><div class="row"><button class="btn pri" id="p1go">Bắt đầu</button><button class="btn" id="p1next">Câu tiếp</button></div></div><p id="p1now" style="font-weight:600;font-size:18px;min-height:1.6em"></p></div>` + recorderHTML();
  }
  else if (kind === 'p2') {
    const card = p2Card(it.title);
    inits.push(() => {
      let phase = 0; const lab = $('#p2lab');
      const t = timer($('#p2t'), 60, () => { if (phase === 1) { phase = 2; lab.textContent = 'Nói (tối đa 2 phút)'; t.reset(120); t.start(); say('Please begin speaking now.'); } else { lab.textContent = 'Hết giờ — cảm ơn bạn!'; say('Thank you.'); } });
      $('#p2go').onclick = () => { phase = 1; lab.textContent = 'Chuẩn bị (1 phút)'; t.reset(60); t.start(); say(card.t); };
      $('#p2talk').onclick = () => { phase = 2; lab.textContent = 'Nói (tối đa 2 phút)'; t.reset(120); t.start(); };
      document.querySelectorAll('[data-p3]').forEach(b => b.onclick = () => say(card.p3[+b.dataset.p3]));
      const n = $('#p2n'); n.value = store.get('p2:' + it.id, ''); n.oninput = () => store.set('p2:' + it.id, n.value);
    });
    body = `<div class="blk cue"><h3>${esc(card.t)}</h3><p>You should say:</p><ul>${card.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="blk"><div class="row" style="justify-content:space-between"><div><div id="p2lab" class="why">Sẵn sàng</div><div class="timer" id="p2t"></div></div><div class="row"><button class="btn pri" id="p2go">Bắt đầu 1 phút chuẩn bị</button><button class="btn" id="p2talk">Nói ngay</button></div></div>
    <label for="p2n" style="display:block;margin-top:14px"><b>Ghi chú keyword</b> (như tờ nháp trong phòng thi)</label><textarea class="inp" id="p2n" rows="4" style="min-height:110px"></textarea></div>
    ${(() => { const own = window.P2M[card.t.toLowerCase()], mod = own || window.P2CAT[card.cat || 'thing'], CL = {person: 'người', place: 'địa điểm', event: 'sự việc/trải nghiệm', thing: 'đồ vật/điều gì đó'};
      return `<div class="blk"><h2>${own ? 'Bài nói mẫu' : 'Bài nói mẫu cùng dạng'}</h2>${own ? '' : `<p class="note">Đề này thuộc dạng <b>tả ${CL[card.cat || 'thing']}</b>. Bài mẫu dưới đây dùng đúng khung 4 phần của dạng đề này — giữ khung và cụm từ, thay nhân vật/chi tiết bằng câu chuyện khớp với đề của bạn.</p>`}
      <div class="row" style="justify-content:space-between"><div class="legend"><span class="a">Mở bài</span><span class="r">Gợi ý 1–2</span><span class="e">Gợi ý 3</span><span class="x">Explain + kết</span></div>${rateSel()}</div>${ansHTML(mod.m, 'p2')}</div>
      <div class="blk"><h2>Part 3 — câu hỏi & trả lời mẫu</h2><p class="why">Trả lời 30–60 giây theo O–R–E–C: Opinion → Reason → Example → Contrast/Consequence.</p>${card.p3.map((x, i) => `<div class="qcard"><div class="qh"><button class="btn sm" data-p3="${i}" aria-label="Nghe câu hỏi">▶</button><b>${esc(x)}</b></div>${mod.p3a && mod.p3a[i] ? ansHTML(mod.p3a[i], 'p3-' + i, true) : ''}</div>`).join('')}</div>`; })()}` + recorderHTML();
  }
  else if (kind === 'w2topic' && c) {
    inits.push(() => { const sel = $('#psel'); const upd = () => { $('#wpr').innerHTML = esc(c.prompts[+sel.value]); }; sel.onchange = upd; });
    body = `<div class="blk"><h2>Đề luyện</h2><ol>${c.prompts.map(p => `<li>${esc(p)}</li>`).join('')}</ol></div>${secHTML(c)}${c.words ? wordsHTML(c.words.slice()) : ''}
    <div class="blk"><h2>Chọn đề để viết</h2><select class="inp" id="psel">${c.prompts.map((p, i) => `<option value="${i}">Đề ${i + 1}</option>`).join('')}</select><div class="cue" style="margin-top:10px" id="wpr">${esc(c.prompts[0])}</div></div>` + writePad(it.id, '', 40, 250);
  }
  else if (kind === 'practiceW') {
    const prompts = [{t: 'Task 1 — The graph below shows the percentage of households with internet access in three countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', task: 1}, ...T.w2c.flatMap(x => x.prompts.map(p => ({t: 'Task 2 — ' + p, task: 2})))];
    inits.push(() => {
      const sel = $('#wsel');
      const upd = () => { const p = prompts[+sel.value]; $('#wpr').textContent = p.t; $('#wfig').hidden = p.task !== 1; if (p.task === 1) drawLine($('#chart'), T.w1t[1].chart); };
      sel.onchange = upd; upd();
    });
    body = `<div class="blk"><h2>Chọn đề</h2><select class="inp" id="wsel">${prompts.map((p, i) => `<option value="${i}">${esc(p.t.slice(0, 90))}${p.t.length > 90 ? '…' : ''}</option>`).join('')}</select><div class="cue" style="margin-top:10px" id="wpr"></div><div class="fig" id="wfig" style="min-height:300px;margin-top:12px"><svg id="chart"></svg></div><p class="why">Số liệu biểu đồ là minh họa. Task 1: 20 phút, ≥150 từ · Task 2: 40 phút, ≥250 từ.</p></div>` + writePad(it.id, '', 40, 250);
  }
  else if (kind === 'cvocab') {
    if (!(window.CV && window.CV[it.m.lv])) { $('#main').innerHTML = `<div class="inner"><h1 class="h1s">${itTitle(it)}</h1><p class="lead">${trp('Đang tải từ vựng…', 'Loading vocabulary…')}</p></div>`; loadLevel(it.m.lv, () => { if (curItem === it) { showLesson(it); biling($('#main')); } }); return; }
    indexLevel(it.m.lv); body = cvocabHTML(it);
  }
  else if (kind === 'xwrite') body = xwriteHTML(it.li, it.id);
  else if (kind === 'xlisten') body = xlistenHTML(it.li);
  else if (kind === 'xyt') body = xytHTML(it.li, it.id);
  else if (kind === 'tdict') { const [k, pi] = it.m.ref[it.li]; body = tdictHTML(k, pi); }
  else if (/^mix/.test(kind)) {
    const r = it.m.ref[it.li], sk = /L$/.test(kind) ? 'L' : 'R';
    if (r[0] === 'free') body = freeHTML(sk, it.id);
    else if (r[0] === 'sheet') body = `<div class="blk"><h2>${trp('Chữa đề chính thức theo phân loại lỗi', 'Error log for official tests')}</h2><ol><li>${trp('Làm đề chính thức miễn phí (xem Practice Zone).', 'Take a free official test (see the Practice Zone).')}</li><li>${trp('Nhập bài làm + answer key của đề đó, bấm Chấm điểm.', 'Enter your answers and the official key, then Score.')}</li><li>${trp('Gán lý do sai cho từng câu, xem biểu đồ lỗi.', 'Tag the reason for each wrong answer and check the chart.')}</li></ol></div>` + sheetHTML(it.id, sk, true);
    else body = testHTML(r[0], /Fix/.test(kind) ? 'fix' : 'run');
  }
  else if (kind === 'pvocab') { const r = it.m.ref[it.li]; body = (c && c.words.length ? `<div class="blk note">${trp('Từ vựng trích từ', 'Vocabulary from')} <a href="#l-rprac-${r[0] === 'R1' ? 1 : 2}">${esc(TST()[r[0]].title)} · ${esc(TST()[r[0]].parts[r[1]].title)}</a>.</div>` + wordsHTML(c.words.slice()) : '') + notebookHTML(it.id); }
  else if (c) body = secHTML(c) + (it.m.id === 'snd' ? phonSeq(it.li) + exWords(it.li) + recorderHTML() : '') + quizHTML(c.x);
  else body = `<div class="blk"><p>Nội dung bài này đang được cập nhật.</p></div>`;

  const items = it.m.items, prev = items[it.li - 1], next = items[it.li + 1];
  $('#main').innerHTML = `<div class="inner ${it.p.id}">
   <div class="crumb"><a href="#home">${trp('Trang chủ', 'Home')}</a> › <a href="#part-${it.p.id}">${esc(trp(it.p.short, it.p.shortEn))}</a> › <a href="#mod-${it.m.id}">${esc(trp(it.m.name, it.m.nameEn))}</a> · ${trp('Bài', 'Lesson')} ${it.li + 1}/${items.length}</div>
   <div class="lh"><h1 ${it.title.length > 55 ? 'style="font-size:clamp(24px,2.8vw,32px)"' : ''}>${itTitle(it)}${LANG === 'both' && itEn(it) !== it.title ? `<small class="sub">${esc(itEn(it))}</small>` : ''}</h1><div class="lhart">${(kind === 'vocab' && ART.topicIcon(it.m.id, it.li)) || ART.banner(it.p.id)}</div><div class="row">${it.trial ? `<span class="tag" style="font-size:13px;padding:4px 8px">${trp('Học thử', 'Trial')}</span>` : ''}<button class="btn ${done.has(it.id) ? '' : 'pri'}" id="mark">${done.has(it.id) ? '✓ Đã hoàn thành' : 'Đánh dấu hoàn thành'}</button></div></div>
   ${(() => { const g = mgOf(it.m.id); return g ? `<details class="guide" ${it.li === 0 ? 'open' : ''}><summary>Hướng dẫn học học phần này <span>${esc(g.time)}</span></summary><p><b>${trp('Mục tiêu', 'Goal')}:</b> ${esc(g.goal)}</p><ol>${g.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol><p><b>${trp('Hoàn thành khi', 'Done when')}:</b> ${esc(g.done)}</p></details>` : ''; })()}
   ${body}
   <div class="nav2">${prev ? `<a class="btn" href="#${prev.id}">← ${itTitle(prev).slice(0, 40)}</a>` : `<a class="btn" href="#mod-${it.m.id}">← ${trp('Danh sách bài', 'Lessons')}</a>`}${next ? `<a class="btn pri" href="#${next.id}">${itTitle(next).slice(0, 40)} →</a>` : `<a class="btn pri" href="#part-${it.p.id}">${trp('Về các học phần', 'Back to modules')} →</a>`}</div>
  </div>`;
  $('#mark').onclick = () => { done.has(it.id) ? done.delete(it.id) : done.add(it.id); saveDone(); showLesson(it); renderRail(); };
  if (LANG === 'en' && !store.get('enNote', 0)) { store.set('enNote', 1); toast(trp('', 'Lesson explanations are in Vietnamese; examples and model answers are in English.')); }
  inits.forEach(f => { try { f(); } catch (e) { console.error(e); } });
  if (['str', 'rhy', 'into', 'link'].includes(it.m.id)) document.querySelectorAll('#main .ex').forEach(ex => {
    const t = ex.textContent.replace(/\([^)]*\)/g, ' ').replace(/\/[^\/]*\//g, ' ').replace(/[↘↗·→✗✓]/g, ' ').replace(/[_]/g, ' ').replace(/(\w)-(\w)/g, '$1$2').replace(/\s+/g, ' ').trim().toLowerCase();
    if (/[a-z]/.test(t)) { const b = document.createElement('button'); b.className = 'say'; b.textContent = '▶ Nghe'; b.dataset.say = t; b.dataset.rate = '0.8'; ex.appendChild(b); }
  });
  if (c && c.chart && kind !== 'practiceW') drawLine($('#chart'), c.chart);
}

/* ---------- router ---------- */
function route() {
  const h = location.hash.slice(1), it = byId[h];
  activeTimers.forEach(t => t.pause()); try { stopRead(); } catch (e) {}
  document.querySelectorAll('.ptab').forEach(a => a.classList.remove('on'));
  if (it) { curItem = it; showLesson(it); }
  else {
    curItem = null;
    const mp = h.match(/^part-(p\d)$/), mm = h.match(/^mod-(\w+)$/);
    const part = mp && CUR.find(p => p.id === mp[1]);
    const mod = mm && ALL.find(x => x.m.id === mm[1]);
    if (part) showPart(part); else if (mod) showModule(mod.m); else showHome();
  }
  const pid = it ? it.p.id : (h.match(/^part-(p\d)$/) || [])[1] || (ALL.find(x => 'mod-' + x.m.id === h) || {p: {}}).p.id;
  document.querySelectorAll('.ptab').forEach(a => a.classList.toggle('on', a.dataset.p === pid));
  renderRail(); biling($('#main')); biling($('#rail')); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => { $('#q').value = ''; route(); });
drawLang(); drawPtabs(); document.documentElement.lang = LANG === 'en' ? 'en' : 'vi';
route();
}
