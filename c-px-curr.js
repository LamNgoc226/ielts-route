/* Thêm Phần 6 (Từ vựng A1–C2) và Phần 7 (Luyện viết & nghe) vào lộ trình. Video YouTube từ kênh chính thức. */
{
const CUR = window.CUR, T = window.T, MG = window.MG, MGE = window.MG_EN;

window.PXY = [
 {lv:'A1–A2', title:'VOA · Let\'s Learn English (playlist)', src:'VOA Learning English', list:'PLd9hCvj34W5it4a-RMzhlwNJ-edf5HU3Q', desc:'Khóa học 52 tuần cho người mới bắt đầu: các tình huống đời sống ngắn, nói chậm, rõ, có phụ đề.', site:'https://learningenglish.voanews.com/p/5644.html'},
 {lv:'A2', title:'BBC Real Easy English · Talking about jobs', src:'BBC Learning English', id:'qHWtJtRSYjc', desc:'Hai người dẫn trò chuyện về công việc bằng tiếng Anh đơn giản, có giải thích từ.', site:'https://www.youtube.com/playlist?list=PLcetZ6gSk96_IQnT7zKUjp7GtQeeGDI1a'},
 {lv:'A2', title:'BBC Real Easy English (playlist)', src:'BBC Learning English', list:'PLcetZ6gSk96_IQnT7zKUjp7GtQeeGDI1a', desc:'Hội thoại thật bằng tiếng Anh dễ, mỗi tập một chủ đề. Trang BBC có audio, transcript và bài tập tải miễn phí.', site:'https://www.bbc.co.uk/learningenglish'},
 {lv:'B1', title:'BBC English at Work · Episodes 26–30', src:'BBC Learning English', id:'3v912B6RJ9c', desc:'Tình huống công sở: giao tiếp trong văn phòng, họp, xử lý vấn đề với đồng nghiệp.', site:'https://www.youtube.com/playlist?list=PLcetZ6gSk969oGvAI0e4_PgVnlGbm64bp'},
 {lv:'B1', title:'BBC English at Work (playlist)', src:'BBC Learning English', list:'PLcetZ6gSk969oGvAI0e4_PgVnlGbm64bp', desc:'Chuỗi tập về tiếng Anh nơi làm việc: phỏng vấn, đề xuất, yêu cầu lịch sự, đi công tác.', site:'https://www.bbc.co.uk/learningenglish'},
 {lv:'B1–B2', title:'6 Minute English · Lifestyle (box set)', src:'BBC Learning English', id:'b5DOQ7iOzO4', desc:'Tuyển tập 10 tập về lối sống: cà phê có đạo đức, bucket list, rủi ro…', site:'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'},
 {lv:'B1–B2', title:'6 Minute English · Wellbeing (box set)', src:'BBC Learning English', id:'WMokf0EgTcA', desc:'Các tập về sức khỏe tinh thần và thể chất, 30 phút luyện nghe.', site:'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'},
 {lv:'B1–B2', title:'6 Minute English · The natural world (box set)', src:'BBC Learning English', id:'fAdLehyC-jo', desc:'Biển sâu, băng, biến đổi khí hậu và tiến hóa, cây cối có trí nhớ không?', site:'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'},
 {lv:'B1–B2', title:'6 Minute English · Business & Work 2 (box set)', src:'BBC Learning English', id:'m9LyXOBmQvo', desc:'Chủ đề kinh doanh và công việc, từ vựng hữu ích cho Writing Task 2.', site:'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'},
 {lv:'B2', title:'6 Minute English · All About Language (box set)', src:'BBC Learning English', id:'fcN0BXzK8bg', desc:'Học ngôn ngữ, nhắn tin thay vì nói chuyện… rất sát chủ đề IELTS Speaking.', site:'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'},
 {lv:'B2', title:'TED-Ed · 3 tips to boost your confidence', src:'TED-Ed', id:'l_NYrWqUR40', desc:'Bài giảng hoạt hình ngắn, tốc độ nói tự nhiên.', site:'https://ed.ted.com/lessons/3-tips-to-boost-your-confidence-ted-ed'},
 {lv:'B2–C1', title:'TED-Ed · How to practice effectively… for just about anything', src:'TED-Ed', id:'f2O6mQkFiiw', desc:'Khoa học về luyện tập hiệu quả, nhiều từ vựng học thuật (myelin, deliberate practice).', site:'https://ed.ted.com/lessons/how-to-practice-effectively-for-just-about-anything-annie-bosler-and-don-greene'},
 {lv:'C1', title:'TED-Ed · The language of lying', src:'TED-Ed', id:'H0-WkpmTPrM', desc:'Phân tích ngôn ngữ khi nói dối, tốc độ nhanh, nhiều thuật ngữ.', site:'https://ed.ted.com/lessons/the-language-of-lying-noah-zandan'}
];

const LV = [['A1','Beginner','Mới bắt đầu'],['A2','Elementary','Sơ cấp'],['B1','Intermediate','Trung cấp'],['B2','Upper-intermediate','Trung cao cấp'],['C1','Advanced','Cao cấp'],['C2','Proficiency','Thành thạo']];
const p6 = {id:'p6', short:'Từ vựng A1–C2', shortEn:'Vocab A1–C2', name:'Phần 6 · Từ vựng theo trình độ A1–C2', nameEn:'Part 6 · Vocabulary by level A1–C2', mods: LV.map(([L, en, vi]) => {
  const idx = (window.CVI || {})[L] || [];
  return {id:'c' + L, kind:'cvocab', lv:L, name:`Từ vựng ${L} · ${vi}`, nameEn:`${L} vocabulary · ${en}`, t: idx.map(([k, a, z]) => `Bài ${k + 1} · ${a} → ${z}`), tEn: idx.map(([k, a, z]) => `Lesson ${k + 1} · ${a} → ${z}`)};
})};
const p7 = {id:'p7', short:'Viết & Nghe', shortEn:'Writing & Listening', name:'Phần 7 · Luyện viết & luyện nghe', nameEn:'Part 7 · Writing & listening practice', mods:[
 {id:'xw', kind:'xwrite', name:'Luyện viết: dịch Việt → Anh', nameEn:'Writing: Vietnamese → English', t: window.PXW.map(x => `${x.vn} (${x.lv})`), tEn: window.PXW.map(x => `${x.t} (${x.lv})`)},
 {id:'xl', kind:'xlisten', name:'Luyện nghe: hội thoại & đoạn văn', nameEn:'Listening: conversations & passages', t: window.PXL.map(x => `${x.vn} (${x.lv})`), tEn: window.PXL.map(x => `${x.t} (${x.lv})`)},
 {id:'xy', kind:'xyt', name:'Video luyện nghe YouTube', nameEn:'YouTube listening videos', t: window.PXY.map(x => `[${x.lv}] ${x.title}`)}
]};
CUR.push(p6, p7);
const old = window.titleEn;
window.titleEn = (m, li, vi) => (m.tEn && m.tEn[li]) || old(m, li, vi);

LV.forEach(([L, en]) => {
  MG['c' + L] = {goal:`Nắm chắc từ vựng trình độ ${L}: nghĩa, phiên âm, cách dùng và câu ví dụ; 30 từ mỗi bài.`, time:'30–40 phút/bài', how:['Xem thẻ từ: hình, phiên âm, nghĩa; bấm ▶ nghe từ và câu ví dụ, nhại lại 2 lần.','Mở "Cách dùng" để xem cấu trúc và ví dụ thứ hai.','Flashcard đến khi nhớ ≥ 80%.','Làm 2 bài trắc nghiệm.','Viết 3 câu của riêng bạn với từ mới.','Ôn lại sau 1 – 3 – 7 ngày.'], done:'Đúng ≥ 90% trắc nghiệm.'};
  MGE['c' + L] = {goal:`Master ${L} vocabulary: meaning, pronunciation, usage and examples; 30 words per lesson.`, time:'30–40 min per lesson', how:['Study each card: picture, phonetics, meaning; press ▶ for the word and example and repeat twice.','Open "Usage" for patterns and a second example.','Use flashcards until you know 80%.','Do both quizzes.','Write 3 sentences of your own with new words.','Review after 1, 3 and 7 days.'], done:'90%+ on the quizzes.'};
});
MG.xw = {goal:'Dịch câu, hội thoại, đoạn văn tiếng Việt sang tiếng Anh tự nhiên; học từ mới ngay trong ngữ cảnh.', time:'30–40 phút/chủ đề', how:['Đọc câu tiếng Việt, tự dịch trước. Bí thì bấm "Gợi ý từ vựng".','Bấm Kiểm tra: hệ thống so ý chính với đáp án, chấp nhận từ đồng nghĩa/gần nghĩa.','Đọc đáp án mẫu, bấm ▶ để nghe và đọc theo.','Xem mục Từ vựng: từ bạn đã dùng (✓) và từ mới (★); lưu từ mới vào sổ.','Làm lại các câu "Chưa đúng" sau 1 ngày.'], done:'≥ 80% câu đạt "Đúng" hoặc "Gần đúng".'};
MGE.xw = {goal:'Translate Vietnamese sentences, dialogues and paragraphs into natural English and learn vocabulary in context.', time:'30–40 min per topic', how:['Read the Vietnamese and translate it yourself first. Stuck? Open the vocabulary hints.','Press Check: your answer is compared with the key ideas; synonyms and near-synonyms count.','Read the model answers and press ▶ to listen and repeat.','See the vocabulary notes: words you used (✓) and new words (★); save new words to your notebook.','Redo the "Not yet" items the next day.'], done:'80%+ of items rated Correct or Nearly.'};
MG.xl = {goal:'Nghe hiểu hội thoại và đoạn văn đời sống, bắt được từ khóa và chi tiết.', time:'25–30 phút/bài', how:['Nghe hội thoại một lần, không xem transcript.','Trả lời câu hỏi hiểu, đọc giải thích.','Làm bài điền từ, nghe lại từng câu nếu cần.','Mở transcript, shadowing (nói đuổi) cả bài.','Làm tương tự với đoạn văn.'], done:'Đúng ≥ 80% câu hỏi và điền đủ từ.'};
MGE.xl = {goal:'Understand everyday conversations and short talks, catching key words and details.', time:'25–30 min per lesson', how:['Listen to the conversation once without the transcript.','Answer the questions and read the explanations.','Do the gap fill, replaying lines if needed.','Open the transcript and shadow the whole recording.','Repeat with the passage.'], done:'80%+ correct and all gaps filled.'};
MG.xy = {goal:'Luyện nghe tiếng Anh thật từ các kênh uy tín theo trình độ.', time:'20–40 phút/video', how:['Xem lần 1 không phụ đề, ghi 3 ý chính.','Xem lần 2 với phụ đề tiếng Anh, ghi 5–10 từ mới vào sổ.','Chọn 1 đoạn 30 giây, nghe – dừng – nói đuổi.','Tóm tắt nội dung bằng 3–4 câu tiếng Anh (luyện Speaking).'], done:'Tóm tắt được video không cần xem lại.'};
MGE.xy = {goal:'Practise with real English from trusted channels at your level.', time:'20–40 min per video', how:['Watch once without subtitles; note 3 main ideas.','Watch again with English subtitles; add 5–10 new words to your notebook.','Pick a 30-second section: listen, pause, shadow.','Summarise the video in 3–4 English sentences (speaking practice).'], done:'You can summarise the video without rewatching.'};
}
