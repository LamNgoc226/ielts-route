/* Cập nhật lộ trình: thay các học phần dùng bộ đề có bản quyền bằng đề IELTS Route (soạn mới) + đề chính thức miễn phí; thêm tên tiếng Anh cho giao diện song ngữ. */
{
const CUR = window.CUR, T = window.T, MG = window.MG;
const find = id => { for (const p of CUR) for (const m of p.mods) if (m.id === id) return m; };
const L = window.TESTS;

/* ----- Parts (EN) ----- */
const PEN = {p1: ['Foundation', 'Part 1 · Vocabulary & Grammar'], p2: ['Listening', 'Part 2 · Listening'], p3: ['Speaking', 'Part 3 · Speaking'], p4: ['Reading', 'Part 4 · Reading'], p5: ['Writing', 'Part 5 · Writing']};
CUR.forEach(p => { p.shortEn = PEN[p.id][0]; p.nameEn = PEN[p.id][1]; });

/* ----- Test modules replaced ----- */
const parts = k => L[k].parts.map((p, i) => `${L[k].title.replace('IELTS Route ', '')} · ${p.title}`);
Object.assign(find('ltest'), {kind: 'tdict', name: 'Luyện nghe chính tả đề IELTS', t: [...parts('L1'), ...parts('L2')], ref: [['L1', 0], ['L1', 1], ['L1', 2], ['L1', 3], ['L2', 0], ['L2', 1], ['L2', 2], ['L2', 3]]});
Object.assign(find('lprac'), {kind: 'mixL', name: 'PRACTICE ZONE · Làm đề', t: ['*IELTS Route Listening Test 1 (40 câu)', 'IELTS Route Listening Test 2 (40 câu)', 'Đề chính thức miễn phí: British Council · IELTS.org · IDP'], ref: [['L1'], ['L2'], ['free', 'L']]});
Object.assign(find('lfix'), {kind: 'mixFixL', name: 'Chữa đề IELTS chi tiết', t: ['Chữa chi tiết Listening Test 1', 'Chữa chi tiết Listening Test 2', 'Tự chữa đề chính thức miễn phí (phân loại lỗi)'], ref: [['L1'], ['L2'], ['sheet', 'L']]});
Object.assign(find('rvoc'), {kind: 'pvocab', name: 'Từ vựng IELTS Academic Reading', t: [...parts('R1'), ...parts('R2'), 'Sổ từ vựng cho đề chính thức / đề khác'], ref: [['R1', 0], ['R1', 1], ['R1', 2], ['R2', 0], ['R2', 1], ['R2', 2], ['nb']]});
Object.assign(find('rprac'), {kind: 'mixR', name: 'PRACTICE ZONE · Làm đề', t: ['*IELTS Route Reading Test 1 (40 câu)', 'IELTS Route Reading Test 2 (40 câu)', 'Đề chính thức miễn phí: British Council · IELTS.org · IDP'], ref: [['R1'], ['R2'], ['free', 'R']]});
Object.assign(find('rfix'), {kind: 'mixFixR', name: 'Chữa đề IELTS chi tiết', t: ['Chữa chi tiết Reading Test 1', 'Chữa chi tiết Reading Test 2', 'Tự chữa đề chính thức miễn phí (phân loại lỗi)'], ref: [['R1'], ['R2'], ['sheet', 'R']]});

/* ----- Module names (EN) ----- */
const MEN = {vocab: '[Vocabulary] Topic vocabulary', pos: '[Grammar] Parts of speech', tense: '[Grammar] Tenses', clause: '[Grammar] Clauses', gw: '[Grammar] Grammar in writing',
 lguide: 'Listening question types & skills', ldw: 'Spelling dictation: words', ldt: 'Topic dictation (basic – advanced)', ltest: 'Full-test dictation', lprac: 'PRACTICE ZONE · Full tests', lfix: 'Answer keys & explanations', lvoc: 'Topic vocabulary for Listening',
 snd: 'Vowels & consonants', str: 'Word stress', rhy: 'Rhythm & thought groups', into: 'Intonation', link: 'Linking & connected speech', sguide: 'IELTS Speaking test guide', sp1: 'Part 1 topics', sp2: 'Part 2 + 3 topics',
 rguide: 'Reading question types & skills', rvoc: 'Academic Reading vocabulary', rprac: 'PRACTICE ZONE · Full tests', rfix: 'Answer keys & explanations', rtv: 'Topic vocabulary for Reading',
 w1g: 'Task 1 guide', w2g: 'Task 2 guide', w1t: 'Task 1 question types', w2t: 'Task 2 question types', w2c: 'Task 2 common topics', wprac: 'PRACTICE ZONE · Writing'};
CUR.forEach(p => p.mods.forEach(m => { m.nameEn = MEN[m.id] || m.name; }));

/* ----- Lesson titles (EN) for modules whose titles are Vietnamese ----- */
const TEN = {
 pos: ['Overview of parts of speech and phrases', 'Nouns', 'Determiners', 'Pronouns', 'Adjectives and adverbs', 'Comparative structures', 'Prepositions', 'Conjunctions'],
 tense: ['Verb overview', 'Present tenses', 'Past tenses', 'Present perfect', 'Past perfect', 'Future forms', 'Modal verbs', 'Verb patterns (to-V / V-ing)', 'Phrasal verbs'],
 clause: ['Clauses and sentences', 'Relative clauses', 'Conditionals', 'Reported speech', 'The passive'],
 gw: ['Organising a text', 'Linking ideas: conjunctions, adverbials, connectors', 'Showing the writer\'s position (stance)', 'Commonly confused verbs', 'Nominalisation', 'Commonly confused nouns', 'Punctuation', 'Common spelling mistakes'],
 str: ['Introduction to stress', 'Word stress and suffixes', 'Nouns and verbs', 'Can vs can\'t', 'Stress in numbers'],
 rhy: ['Thought groups and rhythm', 'Thought groups and pausing', 'Focus words and emphasis', 'Content words and function words', 'Reduced forms', 'Contrast and clarification', 'Introducing new information', 'Highlighting information', 'Style and tone', 'Speaking speed'],
 into: ['Introduction to intonation', 'Certainty and uncertainty', 'Yes/no questions', 'Asking for clarification', 'Open and closed choice questions', 'Tag questions', 'Wh- questions'],
 link: ['Introduction to linking and connected speech', 'Linking consonant to consonant', 'Linking consonant to vowel', 'Elision: simplifying consonant clusters', 'Assimilation: when sounds merge'],
 sguide: ['IELTS Speaking overview', 'How to answer Part 1', 'How to answer Part 2', 'How to answer Part 3'],
 w1g: ['Introduction to Writing Task 1', 'Marking criteria', 'General steps', 'Graphs with a trend', 'Comparative graphs', 'Mixed charts', 'Process diagrams', 'Maps'],
 w2g: ['Introduction to Writing Task 2', 'Main ideas and how to develop them', 'Writing a complete essay', 'Task Response mistakes', 'Coherence & Cohesion mistakes', 'Lexical Resource mistakes', 'Grammar mistakes', 'Step-by-step method', 'Opinion essays', 'Positive/negative essays', 'Discussion essays', 'Advantages/disadvantages essays', 'Two-part questions'],
 lprac: ['IELTS Route Listening Test 1 (40 questions)', 'IELTS Route Listening Test 2 (40 questions)', 'Free official tests: British Council · IELTS.org · IDP'],
 lfix: ['Explained answers: Listening Test 1', 'Explained answers: Listening Test 2', 'Self-review for free official tests (error log)'],
 rprac: ['IELTS Route Reading Test 1 (40 questions)', 'IELTS Route Reading Test 2 (40 questions)', 'Free official tests: British Council · IELTS.org · IDP'],
 rfix: ['Explained answers: Reading Test 1', 'Explained answers: Reading Test 2', 'Self-review for free official tests (error log)'],
 wprac: ['Mixed writing practice']
};
const SND_EN = {'Giới thiệu về âm hữu thanh và vô thanh trong tiếng anh': 'Voiced and voiceless sounds', 'Giới thiệu về nguyên âm': 'Introduction to vowels', 'Các cụm phụ âm khác': 'Other consonant clusters', 'Giới thiệu về âm đuôi của từ': 'Word endings', 'Âm đuôi -s': 'The -s ending', 'Âm đuôi -ed': 'The -ed ending'};
window.CUR_TEN = TEN;
window.titleEn = (m, li, vi) => {
  if (TEN[m.id] && TEN[m.id][li]) return TEN[m.id][li];
  if (m.id === 'snd') return SND_EN[vi] || vi.replace('Phụ âm', 'Consonant').replace('Nguyên âm có -r', 'R-coloured vowels').replace('Nguyên âm', 'Vowel').replace('Cụm phụ âm', 'Cluster').replace(' (và nguyên âm ', ' (and ').replace(')', ')');
  if (m.id === 'vocab') return vi.replace(/\s*\(.*\)\s*$/, '');
  if (['ltest', 'rvoc'].includes(m.id)) return vi.replace('Sổ từ vựng cho đề chính thức / đề khác', 'Notebook for official / other tests');
  return vi;
};

/* ----- Module guides for the new modules ----- */
MG.ltest = {goal: 'Chép chính tả toàn bộ một phần nghe để luyện tai, bắt từ chức năng, âm cuối, số và tên riêng.', time: '30–40 phút/phần', how: ['Bấm ▶ ở từng câu (nghe tối đa 3 lần), gõ lại nguyên câu.', 'Bấm Kiểm tra: từ gạch đỏ là từ bạn sót hoặc sai.', 'Sau khi xong cả phần, bấm "Hiện transcript" và đọc to theo audio (shadowing).', 'Ghi các từ hay sót vào sổ từ vựng.'], done: 'Mỗi câu sai tối đa 1 từ.'};
MG.lprac = {goal: 'Làm đề Listening đầy đủ 40 câu trong điều kiện như thi thật, chấm điểm và quy đổi band ngay.', time: '40 phút/đề', how: ['Đọc câu hỏi Part 1 trước khi bấm phát audio (như phần thời gian xem câu hỏi trong phòng thi).', 'Mỗi phần chỉ nghe MỘT lần, điền đáp án trực tiếp vào ô.', 'Làm hết 4 phần rồi bấm "Nộp bài" để chấm.', 'Xem giải thích từng câu sai, sau đó vào "Chữa đề chi tiết".', 'Với đề chính thức miễn phí: làm trên trang nguồn, rồi nhập đáp án vào phiếu chấm ở bài số 3.'], done: 'Band ổn định ở mức mục tiêu.'};
MG.lfix = {goal: 'Hiểu vì sao đúng/sai từng câu: paraphrase, bẫy sửa thông tin, chính tả.', time: '30–45 phút/đề', how: ['Đọc từng câu hỏi, đáp án và giải thích.', 'Bấm ▶ để nghe lại đúng câu chứa đáp án.', 'Gạch chân cặp paraphrase giữa câu hỏi và lời thoại.', 'Với đề chính thức: nhập bài làm và đáp án để phân loại lỗi.'], done: 'Giải thích lại được mọi câu sai.'};
MG.rvoc = {goal: 'Học từ vựng học thuật trực tiếp từ các bài đọc trong đề.', time: '20 phút/bài đọc', how: ['Học bảng từ (nghe, flashcard, trắc nghiệm).', 'Đọc lại bài đọc gốc trong Practice Zone để thấy từ trong ngữ cảnh.', 'Thêm từ mới của bạn vào sổ ở cuối trang.'], done: 'Đúng ≥ 90% trắc nghiệm.'};
MG.rprac = {goal: 'Làm đề Reading 40 câu trong 60 phút, chấm điểm và quy đổi band ngay.', time: '70 phút/đề', how: ['Bấm "Bắt đầu" để chạy đồng hồ 60 phút.', 'Đọc từng passage và trả lời trực tiếp bên dưới.', 'Bấm "Nộp bài": xem điểm, band, giải thích từng câu.', 'Với đề chính thức miễn phí: làm trên trang nguồn rồi chấm bằng phiếu ở bài số 3.'], done: 'Hoàn thành 40 câu trong 60 phút.'};
MG.rfix = {goal: 'Tìm đúng câu chứa đáp án và hiểu cách paraphrase trong bài đọc.', time: '40 phút/đề', how: ['Đọc câu hỏi, đáp án, giải thích.', 'Bấm "Xem trong bài" để đọc lại đoạn văn liên quan.', 'Ghi cặp paraphrase vào sổ từ vựng.'], done: 'Biết rõ dạng câu hỏi mình hay sai.'};

/* ----- Vocabulary for each reading passage ----- */
const V = s => ({words: s.trim().split('\n').map(x => x.trim().split('|'))});
T.rvoc = [
V(`coastline|n|đường bờ biển|Mangroves grow along tropical coastlines.
adaptation|n|sự thích nghi|Aerial roots are a remarkable adaptation.
excrete|v|bài tiết, thải ra|Some leaves excrete salt.
erosion|n|sự xói mòn|Roots reduce coastal erosion.
storm surge|n|nước dâng do bão|Mangroves weaken storm surges.
sediment|n|trầm tích|Roots trap sediment.
decomposition|n|sự phân hủy|Low oxygen slows decomposition.
conversion|n|sự chuyển đổi (mục đích sử dụng)|The conversion of land to shrimp farms destroyed forests.
seedling|n|cây con|Seedlings were planted on mudflats.
restoration|n|sự phục hồi|Restoration projects have multiplied.`),
V(`productivity|n|năng suất|Output depended on productivity.
trial|n|cuộc thử nghiệm|Hundreds of firms ran trials.
burnout|n|kiệt sức|Staff reported less burnout.
recruitment|n|tuyển dụng|Recruitment became easier.
self-selected|adj|tự chọn tham gia|The companies were self-selected.
early adopter|n|người áp dụng sớm|Results reflect early adopters.
outweigh|v|lớn hơn, nặng hơn|Costs may outweigh gains.
staggered|adj|so le, xen kẽ|Staggered schedules keep shops open.
labour shortage|n|thiếu hụt lao động|Labour shortages push employers to offer more.`),
V(`acquire|v|tiếp thu|Children acquire speech naturally.
recruit|v|huy động, sử dụng|Reading recruits other brain regions.
decode|v|giải mã (đọc âm)|Phonics teaches children to decode words.
immerse|v|đắm mình|Children were immersed in texts.
mutually exclusive|adj|loại trừ lẫn nhau|The approaches are not mutually exclusive.
sufficient|adj|đủ|Decoding is necessary but not sufficient.
comprehension|n|sự hiểu|Reading comprehension needs vocabulary.
explicitly|adv|một cách rõ ràng|Phonics should be taught explicitly.
recall|n/v|sự nhớ lại|Animations reduced recall of the plot.
motivation|n|động lực|Motivation drives practice.`),
V(`ancestor|n|tổ tiên, tiền thân|The running machine was its ancestor.
circumference|n|chu vi|One turn moved it the wheel's circumference.
diameter|n|đường kính|The wheel was 1.5 metres in diameter.
fashionable|adj|hợp thời|High-wheelers became fashionable.
breakthrough|n|bước đột phá|The safety bicycle was a breakthrough.
transfer|v|truyền, chuyển|A chain transfers power.
mobility|n|khả năng di chuyển|Women gained independent mobility.
impractical|adj|không thực tế|Long skirts were impractical.
overtake|v|vượt qua|Cars overtook bicycles.`),
V(`reshape|v|định hình lại|Rivers were reshaped for shipping.
weir|n|đập tràn nhỏ|A small weir blocked the fish.
migratory|adj|di cư|Migratory fish cannot pass dams.
upstream|adv/adj|thượng nguồn|Salmon breed upstream.
momentum|n|đà phát triển|Rewilding has gained momentum.
uncontroversial|adj|không gây tranh cãi|Removing old weirs is uncontroversial.
consultation|n|sự tham vấn|Early consultation builds support.
floodplain|n|vùng đồng bằng ngập lũ|The river reconnected with its floodplain.
advocate|n|người ủng hộ|Advocates point to wetlands.`),
V(`overload|n|sự quá tải|Choice overload reduces purchases.
postpone|v|trì hoãn|People postpone difficult decisions.
indefinitely|adv|vô thời hạn|They delayed indefinitely.
anticipated regret|n|sự hối tiếc dự đoán|Anticipated regret lowers satisfaction.
vulnerable|adj|dễ bị ảnh hưởng|Maximisers are more vulnerable.
contentment|n|sự hài lòng|Satisficers report more contentment.
reproduce|v|tái lập (kết quả)|The effect was hard to reproduce.
default|n|lựa chọn mặc định|A default pension plan helps savers.
transparent|adj|minh bạch|Defaults should be transparent.`),
{words: []}
];

/* ----- Free official resources ----- */
window.FREE = [
 {org: 'British Council', name: 'Listening sample tasks (7 dạng câu hỏi) + Listening sample test', url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests/listening', skill: 'L', has: 'Mỗi dạng câu hỏi có đáp án và transcript tải về; có thêm một bài nghe mẫu đầy đủ dạng thi trên máy.'},
 {org: 'British Council', name: 'Listening practice test 1 (đề đầy đủ 40 câu, dạng giấy)', url: 'https://takeielts.britishcouncil.org/prepare-test/free-ielts-practice-tests/listening-practice-test-1', skill: 'L', has: 'Đề đầy đủ 4 phần, 40 câu, có 10 phút chép đáp án như thi giấy.'},
 {org: 'British Council', name: 'Academic Reading practice tests', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/reading', skill: 'R', has: 'Bài mẫu theo từng dạng câu hỏi, có đáp án.'},
 {org: 'British Council', name: 'IELTS familiarisation test (đề làm quen đầy đủ 4 kỹ năng, giao diện thi máy)', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test', skill: 'LR', has: 'Chấm điểm Listening và Reading miễn phí; Writing/Speaking không chấm.'},
 {org: 'IELTS.org', name: 'Academic sample test questions', url: 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test', skill: 'LR', has: 'Từng dạng câu hỏi Listening & Reading, mỗi bài có answer key (PDF); Listening có transcript.'},
 {org: 'IDP', name: 'Free IELTS practice tests (IDP Việt Nam)', url: 'https://ielts.idp.com/vietnam/prepare/article-free-practice-tests/en-gb', skill: 'LR', has: 'Đề luyện miễn phí cho cả 4 kỹ năng, có bài mẫu để tự đối chiếu.'}
];
}
