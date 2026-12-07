/* Phần 4 Reading + Phần 5 Writing. Theo định dạng đề và Writing band descriptors công bố trên IELTS.org / British Council. Bài mẫu, đề luyện và số liệu biểu đồ là nội dung soạn mới. */
{
const T = window.T;
const V = s => s.trim().split('\n').map(x => x.trim().split('|'));
const X = (secs, x, extra) => Object.assign({s: secs, x: x || []}, extra || {});

T.rguide = [
X([['Cấu trúc đề Academic',`<p>3 đoạn văn (tổng ~2.150–2.750 từ) từ sách, tạp chí, báo khoa học phổ thông; 40 câu; 60 phút, <b>không có thời gian chép thêm</b>. Độ khó tăng dần từ Passage 1 đến 3.</p>`],['Phân bổ thời gian',`<p>Passage 1: 17 phút · Passage 2: 20 phút · Passage 3: 23 phút. Đừng mắc kẹt quá 2 phút ở một câu.</p>`],['Quy đổi band (tham khảo Academic)',`<p>30/40 ≈ 7.0 · 35/40 ≈ 8.0 · 23/40 ≈ 6.0 · 15/40 ≈ 5.0.</p>`]],[[`Reading Academic có bao nhiêu phút?`,`40|60|70`,1,``]]),
X([['Skimming',`<p>Đọc lướt để nắm <b>ý chính</b>: tiêu đề, câu đầu và câu cuối mỗi đoạn, từ lặp lại. 2–3 phút/bài. Dùng cho Matching headings và câu hỏi ý chính.</p>`]]),
X([['Scanning',`<p>Dò tìm <b>thông tin cụ thể</b>: tên riêng, số, năm, thuật ngữ in nghiêng. Mắt di chuyển nhanh, không đọc từng chữ. Khi tìm thấy, đọc kỹ 1–2 câu xung quanh.</p>`]]),
X([['Keyword',`<p>Gạch 2 loại: <b>keyword khó paraphrase</b> (tên riêng, số, thuật ngữ) để scan, và <b>keyword nội dung</b> (động từ, tính từ chính) để đối chiếu nghĩa. Chú ý từ giới hạn: <i>only, all, some, never, always</i> — quyết định True/False.</p>`]]),
X([['Paraphrase trong Reading',`<div class="ex">Đề: <i>Early farmers <b>relied on</b> rainfall.</i><br>Bài: <i>The first agricultural communities <b>depended entirely on</b> seasonal rains.</i></div><p>Ghi sổ các cặp đồng nghĩa sau mỗi đề — đây là cách tăng band Reading hiệu quả nhất.</p>`]],[[`"diminish" ≈`,`increase|decrease|remain`,1,``]]),
X([['Đoán đáp án',`<p>Trước khi đọc, xác định từ loại và nghĩa có thể có của chỗ trống dựa vào ngữ pháp câu. Với summary, đọc toàn bộ đoạn tóm tắt để hiểu mạch.</p>`]]),
X([['Completion',`<ol><li>Đọc hướng dẫn giới hạn từ.</li><li>Xác định vị trí đoạn văn liên quan (summary thường chỉ nằm trong 1–2 đoạn).</li><li>Lấy từ <b>nguyên văn</b> trong bài, đúng chính tả.</li><li>Nếu có hộp từ (word box) — chọn theo nghĩa và ngữ pháp, thường phải paraphrase.</li></ol>`]]),
X([['Diagram labelling',`<p>Tìm đoạn mô tả cấu tạo/quy trình; nhãn theo thứ tự xuất hiện trong bài. Chú ý giới từ vị trí (above, beneath, attached to).</p>`]]),
X([['Sentence completion',`<p>Câu trả lời theo thứ tự bài. Điền xong phải đọc lại để câu đúng ngữ pháp.</p>`]]),
X([['Short-answer',`<p>Gạch từ hỏi; trả lời bằng từ trong bài, không quá giới hạn từ.</p>`]]),
X([['T/F/NG vs Y/N/NG',`<p><b>TRUE/YES</b>: bài khẳng định cùng ý. <b>FALSE/NO</b>: bài nói ngược lại. <b>NOT GIVEN</b>: bài không đề cập hoặc không đủ thông tin để kết luận. T/F/NG hỏi về <i>thông tin</i>; Y/N/NG hỏi về <i>quan điểm tác giả</i>.</p>`],['Bẫy thường gặp',`<ul><li>Từ chỉ mức độ: <i>all vs some, always vs often</i>.</li><li>So sánh: đề so sánh A với B nhưng bài chỉ nói về A → NG.</li><li>Dùng kiến thức bên ngoài để suy luận → sai.</li></ul>`]],[[`Bài: "Some scientists believe X." Đề: "All scientists believe X."`,`TRUE|FALSE|NOT GIVEN`,1,`some ≠ all → mâu thuẫn.`],[`Bài: "The bridge opened in 1932." Đề: "The bridge was expensive to build."`,`TRUE|FALSE|NOT GIVEN`,2,``]]),
X([['Multiple choice',`<p>Đọc câu hỏi (không đọc đáp án trước khi tìm vị trí), xác định đoạn, rồi loại trừ: phương án đúng một phần, sai chi tiết, không được nhắc đến.</p>`]]),
X([['Matching sentence endings',`<p>Có nhiều đuôi hơn đầu câu. Kết hợp cả ngữ pháp (phải khớp cấu trúc) và nghĩa. Câu hỏi theo thứ tự bài.</p>`]]),
X([['Matching features',`<p>Nối ý kiến/phát hiện với người/nhóm. Scan tên người trước, gạch chân tất cả vị trí họ xuất hiện (có thể nhiều lần, hoặc gọi bằng họ). Một tên có thể dùng nhiều lần.</p>`]]),
X([['Matching information',`<p>Tìm đoạn chứa thông tin cụ thể (ví dụ, định nghĩa, lý do). Câu hỏi <b>không</b> theo thứ tự; một đoạn có thể chứa nhiều đáp án. Làm dạng này cuối cùng vì bạn đã quen bài.</p>`]]),
X([['Matching headings',`<ol><li>Đọc câu chủ đề + câu cuối mỗi đoạn.</li><li>Tóm tắt ý chính đoạn trong 3–5 từ của bạn.</li><li>Heading phải bao quát <b>cả đoạn</b>, không phải một chi tiết.</li><li>Loại heading đã dùng/ví dụ mẫu.</li></ol>`]])
];

T.rtv = [
V(`excavation|n|cuộc khai quật|The excavation revealed Roman coins.
archaeologist|n|nhà khảo cổ|Archaeologists dated the site to 3000 BC.
settlement|n|khu định cư|Early settlements grew near rivers.
dynasty|n|triều đại|The dynasty ruled for 300 years.
inscription|n|chữ khắc|The inscription was in an ancient script.
remains|n|di tích, di cốt|Human remains were found in the cave.
prehistoric|adj|thời tiền sử|Prehistoric tools were made of stone.
decipher|v|giải mã|Scholars finally deciphered the text.`),
V(`innovation|n|đổi mới|Innovation depends on research funding.
prototype|n|nguyên mẫu|The prototype failed the first test.
mechanism|n|cơ chế|The mechanism is surprisingly simple.
efficiency|n|hiệu suất|The new engine improves fuel efficiency.
infrastructure|n|hạ tầng|Digital infrastructure is uneven.
implement|v|triển khai|The system was implemented nationwide.
obsolete|adj|lỗi thời|Older models quickly became obsolete.
breakthrough|n|đột phá|The discovery was a scientific breakthrough.`),
V(`literacy|n|khả năng đọc viết|Literacy rates rose sharply.
acquisition|n|sự tiếp thu|Language acquisition begins at birth.
pedagogy|n|phương pháp sư phạm|Modern pedagogy values active learning.
curriculum|n|chương trình học|The curriculum was reformed in 2018.
cognitive|adj|nhận thức|Bilingualism may have cognitive benefits.
assessment|n|sự đánh giá|Continuous assessment reduces exam stress.
dialect|n|phương ngữ|The dialect has no written form.
proficiency|n|độ thành thạo|Proficiency was measured by tests.`),
V(`commodity|n|hàng hóa cơ bản|Coffee is a traded commodity.
inflation|n|lạm phát|Inflation reduced real wages.
subsidy|n|trợ cấp|Farm subsidies distort trade.
recession|n|suy thoái|The recession lasted two years.
monopoly|n|độc quyền|The firm held a monopoly on salt.
fiscal|adj|thuộc tài chính công|Fiscal policy affects demand.
incentive|n|động lực, ưu đãi|Tax incentives attract investors.
consumption|n|sự tiêu dùng|Household consumption fell.`),
V(`photosynthesis|n|quang hợp|Leaves capture light for photosynthesis.
germinate|v|nảy mầm|Seeds germinate in warm soil.
foliage|n|tán lá|Dense foliage blocks sunlight.
nutrient|n|chất dinh dưỡng|Roots absorb nutrients.
species|n|loài|Many plant species are endemic.
cultivate|v|trồng trọt|Farmers cultivate rice in terraces.
pollen|n|phấn hoa|Wind carries pollen long distances.
invasive|adj|xâm lấn|Invasive plants threaten native flora.`),
V(`predator|n|kẻ săn mồi|Predators keep prey populations stable.
prey|n|con mồi|Mice are prey for owls.
migration|n|sự di cư|Bird migration follows the seasons.
mammal|n|động vật có vú|Whales are marine mammals.
camouflage|n|ngụy trang|Camouflage helps animals hide.
hibernate|v|ngủ đông|Bears hibernate in winter.
breed|v/n|sinh sản; giống|Pandas rarely breed in captivity.
instinct|n|bản năng|Nest-building is an instinct.`),
V(`ecosystem|n|hệ sinh thái|Wetland ecosystems filter water.
degradation|n|sự suy thoái|Soil degradation reduces yields.
emission|n|khí thải|Emissions peaked in 2019.
sustainable|adj|bền vững|Sustainable fishing protects stocks.
contaminate|v|làm ô nhiễm|Chemicals contaminated the river.
mitigate|v|giảm thiểu|Trees mitigate urban heat.
habitat loss|n|mất môi trường sống|Habitat loss is the main threat.
reforestation|n|tái trồng rừng|Reforestation restored the hillside.`),
V(`diagnosis|n|chẩn đoán|Early diagnosis saves lives.
symptom|n|triệu chứng|Fever is a common symptom.
epidemic|n|dịch bệnh|The epidemic spread quickly.
vaccine|n|vắc-xin|The vaccine was tested on volunteers.
chronic|adj|mãn tính|Chronic diseases need long-term care.
immune|adj|miễn dịch|Some people are immune to the virus.
clinical trial|n|thử nghiệm lâm sàng|The drug passed clinical trials.
side effect|n|tác dụng phụ|Side effects were mild.`),
V(`perception|n|nhận thức|Perception is shaped by experience.
conformity|n|sự tuân theo số đông|Group conformity affects decisions.
motivation|n|động lực|Intrinsic motivation lasts longer.
bias|n|thiên kiến|Confirmation bias distorts judgement.
empathy|n|sự đồng cảm|Empathy develops in childhood.
behaviour|n|hành vi|Behaviour changes in crowds.
stimulus|n|tác nhân kích thích|Subjects responded to each stimulus.
cognition|n|nhận thức|Sleep supports cognition.`),
V(`heritage|n|di sản|Intangible heritage includes festivals.
indigenous|adj|bản địa|Indigenous art uses natural pigments.
artisan|n|thợ thủ công|Artisans pass skills to apprentices.
ritual|n|nghi lễ|The ritual marks the new year.
aesthetic|adj|thẩm mỹ|The building has aesthetic value.
patron|n|nhà bảo trợ|Wealthy patrons funded artists.
genre|n|thể loại|The novel created a new genre.
depict|v|mô tả, khắc họa|The mural depicts village life.`)
].map(w => ({words: w}));

/* ---------------- WRITING ---------------- */
const LINE = {chart:{title:'Tỉ lệ hộ gia đình có internet (%) — số liệu minh họa', years:['2000','2005','2010','2015','2020'], series:[['Country A',[20,38,62,80,92]],['Country B',[5,12,30,58,75]],['Country C',[2,4,9,21,48]]]}};

T.w1g = [
X([['Task 1 là gì',`<p>Mô tả thông tin từ biểu đồ đường, cột, tròn, bảng, quy trình hoặc bản đồ. Tối thiểu <b>150 từ</b>, nên dành <b>20 phút</b>. Chiếm 1/3 điểm Writing (Task 2 gấp đôi Task 1).</p>`],['Không làm',`<p>Không nêu ý kiến cá nhân, không giải thích nguyên nhân không có trong biểu đồ, không liệt kê mọi con số.</p>`]]),
X([['4 tiêu chí',`<table><tr><th>Tiêu chí</th><th>Band 7 cần</th></tr><tr><td><b>Task Achievement</b></td><td>Overview rõ ràng về xu hướng/đặc điểm chính; làm nổi bật và minh họa key features</td></tr><tr><td><b>Coherence & Cohesion</b></td><td>Sắp xếp logic, chia đoạn hợp lý, từ nối đa dạng không máy móc</td></tr><tr><td><b>Lexical Resource</b></td><td>Từ vựng mô tả xu hướng, so sánh chính xác và đa dạng</td></tr><tr><td><b>Grammatical Range & Accuracy</b></td><td>Nhiều câu phức, phần lớn câu không lỗi</td></tr></table><p>Thiếu overview gần như không thể đạt band 6+ ở Task Achievement.</p>`]]),
X([['5 bước',`<ol><li><b>Phân tích</b> (2–3 phút): đơn vị, thời gian, đối tượng, xu hướng/điểm nổi bật.</li><li><b>Introduction</b>: paraphrase đề (1 câu).</li><li><b>Overview</b>: 2 đặc điểm lớn nhất, không số liệu.</li><li><b>Body 1–2</b>: nhóm số liệu theo logic, so sánh.</li><li><b>Kiểm tra</b> (2 phút): thì, giới từ, số liệu, số từ.</li></ol>`]]),
X([['Graph with a trend',`<p>Biểu đồ có trục thời gian → mô tả <b>xu hướng</b>: tăng, giảm, dao động, ổn định, đỉnh, đáy.</p><table><tr><th>Động từ</th><th>Danh từ</th><th>Mức độ</th></tr><tr><td>rise, increase, climb, grow</td><td>a rise, an increase, growth</td><td>dramatically, sharply, significantly</td></tr><tr><td>fall, decrease, decline, drop</td><td>a fall, a decline, a drop</td><td>steadily, gradually, moderately</td></tr><tr><td>fluctuate, level off, peak, bottom out</td><td>a fluctuation, a peak</td><td>slightly, marginally</td></tr></table>`]]),
X([['Comparative graph',`<p>Không có thời gian (hoặc một năm) → <b>so sánh</b>: cao nhất/thấp nhất, gấp đôi, tương đương. Nhóm đối tượng có đặc điểm giống nhau vào cùng đoạn.</p><div class="ex">Spending on food was <b>roughly twice as high as</b> that on transport. / <b>By contrast</b>, leisure accounted for <b>the smallest proportion</b>, at just 5%.</div>`]]),
X([['Mixed charts',`<p>Hai biểu đồ khác loại. Overview phải nói về <b>cả hai</b> và (nếu có) mối liên hệ. Thường mỗi body paragraph mô tả một biểu đồ.</p>`]]),
X([['Process',`<p>Mô tả các bước: dùng <b>bị động</b> và từ chỉ trình tự (first, next, after this, once, finally). Overview: số bước, điểm bắt đầu và kết thúc, quy trình tự nhiên hay nhân tạo, tuyến tính hay chu trình.</p><div class="ex">The process consists of <b>seven stages</b>, beginning with the collection of used bottles and ending with the production of new glass items.</div>`]]),
X([['Map',`<p>So sánh bản đồ trước–sau: dùng quá khứ đơn, hiện tại hoàn thành, bị động. Từ vựng: <i>was demolished, was replaced by, was converted into, was extended, a new road was constructed, to the north of</i>. Overview: thay đổi tổng thể (đô thị hóa, thêm tiện ích, mất không gian xanh).</p>`]])
];

T.w2g = [
X([['Task 2',`<p>Viết luận trả lời một quan điểm/vấn đề. Tối thiểu <b>250 từ</b>, nên dành <b>40 phút</b>, chiếm 2/3 điểm Writing. Văn phong trang trọng, học thuật.</p>`],['Cấu trúc 4 đoạn',`<p>Introduction (2 câu: paraphrase + thesis) → Body 1 → Body 2 → Conclusion.</p>`]]),
X([['Luận điểm',`<p>Mỗi body paragraph: <b>Topic sentence</b> (ý chính) → <b>Explanation</b> (vì sao, cơ chế) → <b>Example</b> (cụ thể, hợp lý) → <b>Link</b> (kết lại với câu hỏi). Một ý được phát triển sâu tốt hơn ba ý hời hợt.</p><div class="ex"><b>TS</b>: Public transport investment is the most effective way to ease congestion. <b>E</b>: A single metro line can replace thousands of private journeys a day… <b>Ex</b>: Since Hanoi's Cat Linh line opened, … <b>L</b>: Therefore…</div>`]]),
X([['Bài mẫu hoàn chỉnh',`<p><b>Đề:</b> Some people think that children should start school at a very early age, while others believe they should start at seven or older. Discuss both views and give your opinion.</p><div class="ex">It is often argued that sending children to school as early as possible gives them an academic advantage, whereas others maintain that formal education should wait until around the age of seven. In my view, while early learning has value, a later start to formal schooling is more beneficial.<br><br>Those in favour of an early start point out that young children absorb information remarkably quickly. Between the ages of three and five, the brain is highly receptive to language and number patterns, so a structured setting can build literacy foundations sooner. In addition, early schooling allows working parents to return to employment, which can raise household incomes and, indirectly, children's living standards.<br><br>However, I believe the case for starting later is more convincing. Children of four or five generally lack the attention span and fine motor skills that classroom tasks demand, and pushing them into formal lessons can create anxiety and a lasting dislike of school. Finland, which begins compulsory schooling at seven, consistently performs well in international assessments, suggesting that a delayed start does not harm achievement. Before seven, children arguably gain more from play-based activities that develop social and emotional skills.<br><br>In conclusion, although early school entry may accelerate basic literacy and support working families, I would argue that formal education should begin around seven, with high-quality, play-centred care beforehand.</div><p class="note">Bài mẫu do trang soạn để minh họa cấu trúc; số liệu và ví dụ là phổ biến, nên tự kiểm tra trước khi dùng trong bài thật.</p>`]]),
X([['Lỗi Task Response',`<ul><li>Không trả lời <b>tất cả</b> các phần của đề.</li><li>Lập trường không rõ hoặc thay đổi giữa bài.</li><li>Lạc đề: viết về "technology" chung khi đề hỏi "technology in education".</li><li>Ý không được phát triển, ví dụ chung chung.</li><li>Dưới 250 từ.</li></ul>`]]),
X([['Lỗi Coherence & Cohesion',`<ul><li>Mỗi câu một từ nối (Firstly, Moreover…) — máy móc.</li><li>Đoạn văn có nhiều ý chính.</li><li>Đại từ không rõ tham chiếu.</li><li>Không chia đoạn hoặc chia đoạn quá nhỏ.</li></ul>`]]),
X([['Lỗi Lexical Resource',`<ul><li>Lặp từ khóa đề nhiều lần.</li><li>Collocation sai: ✗ <i>do a crime</i> → ✓ <i>commit a crime</i>.</li><li>Dùng từ "hay" sai ngữ cảnh, idiom thân mật.</li><li>Sai chính tả, sai dạng từ.</li></ul>`]]),
X([['Lỗi Grammar',`<ul><li>Chỉ dùng câu đơn.</li><li>Sai hòa hợp chủ–vị, mạo từ, số ít/nhiều.</li><li>Comma splice, câu cụt.</li><li>Sai thì khi nói về xu hướng (dùng hiện tại hoàn thành).</li></ul><p>Band 7 yêu cầu: nhiều câu không lỗi, dùng linh hoạt câu phức.</p>`]]),
X([['Quy trình 40 phút',`<ol><li><b>5 phút</b>: phân tích đề (dạng bài, keyword, giới hạn), brainstorm, chọn lập trường, lập dàn ý.</li><li><b>30 phút</b>: viết (mở 3', mỗi thân 11', kết 3').</li><li><b>5 phút</b>: soát lỗi mạo từ, -s, thì, chính tả.</li></ol>`]]),
X([['Opinion (agree/disagree)',`<p>Đề: <i>To what extent do you agree or disagree?</i> Chọn: đồng ý hoàn toàn / phản đối hoàn toàn / đồng ý một phần. Thesis nêu rõ ngay ở mở bài và nhắc lại ở kết bài.</p><div class="ex">I <b>completely agree</b> that… / I <b>agree to a large extent</b>, although…</div>`]]),
X([['Positive/Negative development',`<p>Đề: <i>Is this a positive or negative development?</i> Phải kết luận rõ tích cực hay tiêu cực (hoặc lợi lớn hơn hại). Body 1: mặt yếu hơn; Body 2: mặt bạn chọn.</p>`]]),
X([['Discussion',`<p>Đề: <i>Discuss both views and give your opinion.</i> Body 1: quan điểm A; Body 2: quan điểm B (thường là quan điểm bạn ủng hộ). Ý kiến cá nhân xuất hiện ở mở bài và kết bài.</p>`]]),
X([['Advantages/Disadvantages',`<p>Dạng 1: <i>What are the advantages and disadvantages?</i> → trình bày cả hai. Dạng 2: <i>Do the advantages outweigh the disadvantages?</i> → phải chọn bên.</p>`]]),
X([['Two-part question',`<p>Hai câu hỏi riêng biệt → trả lời trực tiếp từng câu, mỗi câu một body. Mở bài nêu ngắn gọn cả hai câu trả lời.</p><div class="ex">Why do people…? What can be done…? → Body 1: lý do. Body 2: giải pháp.</div>`]])
];

T.w1t = [
X([['Table',`<p>Chọn số liệu nổi bật (cao/thấp nhất, thay đổi lớn nhất). Nhóm theo hàng hoặc cột tùy logic. Không liệt kê tất cả ô.</p>`],['Câu mẫu',`<div class="ex">The table <b>compares</b> the number of international students in five countries in 2010 and 2020. <b>Overall</b>, the USA attracted the most students in both years, while Canada saw the most rapid growth.</div>`]]),
X([['Line graph — bài mẫu',`<p><b>Đề:</b> The graph below shows the percentage of households with internet access in three countries between 2000 and 2020.</p>`,'chart'],['Model answer',`<div class="ex">The line graph illustrates the proportion of households with internet access in Countries A, B and C from 2000 to 2020.<br><br>Overall, internet access rose considerably in all three countries over the period, with Country A remaining the most connected throughout, while Country C, despite starting from the lowest base, saw the most dramatic growth towards the end.<br><br>In 2000, a fifth of households in Country A had internet access, compared with only 5% in Country B and a mere 2% in Country C. Over the next decade, the figure for Country A climbed steadily to 62%, while Country B's rose more slowly to 30%. Country C, by contrast, remained below 10% in 2010.<br><br>From 2010 onwards, all three countries recorded faster growth. Country A reached 92% by 2020, and Country B more than doubled to 75%. The most striking change, however, was in Country C, where access jumped from 21% in 2015 to 48% in 2020, more than doubling in just five years.</div><p class="note">Số liệu minh họa do trang tạo ra để luyện tập.</p>`]],[],LINE),
X([['Bar graph',`<p>Nếu cột theo thời gian → viết như line graph. Nếu so sánh hạng mục → viết như comparative. Dùng <i>respectively</i> để gọn số liệu.</p>`]]),
X([['Pie chart',`<p>Ngôn ngữ tỉ lệ: <i>accounted for, made up, constituted, a quarter, the majority, a minority, just under a third</i>. Với 2 năm: so sánh phần nào tăng/giảm tỉ trọng.</p>`]]),
X([['Multiple charts',`<p>Overview phải bao quát tất cả biểu đồ. Tìm mối liên hệ (ví dụ: biểu đồ cột về thu nhập, biểu đồ tròn về chi tiêu).</p>`]]),
X([['Process/Diagram',`<p>Đếm số bước, xác định đầu–cuối. Bị động + trình tự. Với diagram cấu tạo: mô tả từ tổng thể đến chi tiết, dùng giới từ vị trí.</p><div class="ex">First, raw materials <b>are mixed</b>. <b>Once</b> the mixture <b>has been heated</b>, it <b>is poured</b> into moulds. <b>Finally</b>, the products <b>are packaged</b> and <b>delivered</b>.</div>`]]),
X([['Map',`<div class="ex">Between 1995 and the present, the village <b>has been transformed</b> into a small town. The farmland to the east <b>was replaced by</b> housing, and a supermarket <b>was built</b> where the school once stood.</div>`]])
];

T.w2t = [
X([['Opinion',`<p>Mở bài nêu rõ mức độ đồng ý. Mỗi body một lý do ủng hộ lập trường (hoặc body 1 nhượng bộ nếu đồng ý một phần).</p>`]]),
X([['Cause/Solution — khung bài',`<p>Đề hỏi <i>What are the causes/problems? What solutions can you suggest?</i> → Body 1: 2 nguyên nhân phát triển kỹ. Body 2: giải pháp tương ứng <b>từng</b> nguyên nhân (giải pháp phải khớp vấn đề).</p><table><tr><th>Đoạn</th><th>Nội dung</th></tr><tr><td>Mở</td><td>Paraphrase + "This essay will examine the main causes and propose…"</td></tr><tr><td>Body 1</td><td>Nguyên nhân 1 → giải thích → ví dụ; Nguyên nhân 2 → giải thích</td></tr><tr><td>Body 2</td><td>Giải pháp cho NN1 (ai làm, làm gì, hiệu quả ra sao); giải pháp cho NN2</td></tr><tr><td>Kết</td><td>Tóm tắt nguyên nhân + giải pháp</td></tr></table>`],
['Ngôn ngữ',`<p><b>Nguyên nhân</b>: stem from, be attributed to, the root cause of, is largely due to. <b>Giải pháp</b>: tackle, address, alleviate, curb, a viable solution would be to, governments could…</p>`],
['Bài mẫu',`<p><b>Đề:</b> In many cities, the number of people who are overweight is increasing. What are the causes of this problem, and what measures could be taken to solve it?</p><div class="ex">Obesity rates have risen steadily in urban areas across the world. This essay argues that the problem stems mainly from sedentary lifestyles and the easy availability of processed food, and that it can be tackled through better urban design and stronger food regulation.<br><br>The first cause is that city life has become increasingly inactive. Many office workers spend eight or more hours sitting at a desk, commute by car or motorbike, and relax in front of screens in the evening, leaving little opportunity for physical exercise. The second cause is diet. Fast food and sugary drinks are cheap, heavily advertised and available on almost every street corner, so busy residents often choose them over home-cooked meals.<br><br>To address inactivity, city authorities should make physical activity part of daily life rather than an extra task. Building safe cycle lanes, pedestrian streets and accessible parks would encourage people to walk or cycle for short journeys, as cities such as Copenhagen have shown. Regarding diet, governments could introduce a tax on sugary drinks and require clear nutritional labels, while using the revenue to subsidise fresh produce. Such measures make the healthy choice the easier and cheaper one.<br><br>In conclusion, rising obesity in cities is largely the result of inactive routines and poor diets. Redesigning urban spaces to promote movement and regulating unhealthy food are practical steps that could reverse this trend.</div><p class="note">Bài mẫu khoảng 290 từ, soạn để minh họa cấu trúc Cause/Solution.</p>`]],
[[`Trong bài Cause/Solution, giải pháp tốt nhất là:`,`giải pháp chung chung cho mọi vấn đề|giải pháp khớp trực tiếp với từng nguyên nhân|liệt kê thật nhiều giải pháp`,1,``],[`"The problem ___ a lack of exercise."`,`stems from|results to|leads from`,0,``]]),
X([['Positive/Negative',`<p>Thesis: <i>I believe this is largely a positive development because…</i> Body 1 thừa nhận mặt tiêu cực; Body 2 lập luận mặt tích cực vượt trội.</p>`]]),
X([['Multi-part',`<p>Gạch từng câu hỏi và đánh số. Kiểm tra cuối bài: đã trả lời đủ chưa. Thiếu một phần → Task Response tối đa band 5.</p>`]]),
X([['Discussion',`<p>Tránh dùng "I" trong body trình bày quan điểm A: <i>Proponents of… argue that…</i>. Quan điểm của bạn: <i>I would side with…</i></p>`]]),
X([['Advantage/Disadvantage',`<p>Với "outweigh": nêu rõ ngay mở bài bên nào lớn hơn và vì sao. Body ủng hộ bên bạn chọn nên dài và mạnh hơn.</p>`]])
];

const W = (prompts, ideas, words) => ({prompts, s:[['Ý tưởng chính', ideas]], words: words ? V(words) : undefined});
T.w2c = [
W(['Some people believe that animals should not be kept in zoos. To what extent do you agree or disagree?','Testing medicines on animals is necessary for human safety. Discuss both views and give your opinion.'],`<ul><li>Zoos: bảo tồn loài nguy cấp, giáo dục ↔ không gian sống hạn chế, căng thẳng.</li><li>Thử nghiệm: an toàn y học ↔ đạo đức, phương pháp thay thế (in vitro, mô phỏng máy tính).</li></ul>`,`captivity|n|sự nuôi nhốt|Animals in captivity may show signs of stress.
conservation|n|bảo tồn|Zoos support conservation programmes.
animal welfare|n|phúc lợi động vật|Animal welfare laws vary widely.`),
W(['Governments should spend money on public art rather than other public services. To what extent do you agree?','Art should be a compulsory subject at secondary school. Do you agree?'],`<ul><li>Nghệ thuật: bản sắc văn hóa, du lịch, sức khỏe tinh thần ↔ ưu tiên y tế, giáo dục.</li><li>Ở trường: sáng tạo, tư duy ↔ áp lực môn chính.</li></ul>`),
W(['Some people think that a successful business should focus on profit, while others believe it should also contribute to society. Discuss both views.','Working from home is becoming more common. Do the advantages outweigh the disadvantages?'],`<ul><li>CSR: danh tiếng, nhân viên gắn bó ↔ chi phí.</li><li>Remote work: tiết kiệm thời gian, linh hoạt ↔ cô lập, khó hợp tác.</li></ul>`),
W(['Some people believe personality is determined by genes, while others think it is shaped by upbringing. Discuss both views.'],`<ul><li>Bẩm sinh: nghiên cứu sinh đôi ↔ nuôi dưỡng: môi trường gia đình, giáo dục, văn hóa.</li></ul>`),
W(['Some people think that the best way to reduce crime is to give longer prison sentences. Others believe there are better alternative ways. Discuss both views.','Why do young people commit crimes, and what can be done?'],`<ul><li>Răn đe ↔ cải tạo, giáo dục, việc làm; tỉ lệ tái phạm.</li><li>Nguyên nhân: nghèo đói, bạn xấu, thiếu giám sát → chương trình thanh thiếu niên, hỗ trợ gia đình.</li></ul>`),
W(['The gap between the rich and the poor is increasing. What are the causes and solutions?','Some people think it is better to save money for the future than to spend it now. Discuss.'],`<ul><li>Bất bình đẳng: tự động hóa, thuế, giáo dục → thuế lũy tiến, giáo dục miễn phí.</li></ul>`),
W(['Some people think university education should be free for everyone. To what extent do you agree?','Online learning will replace traditional classrooms. Do you agree?'],`<ul><li>Miễn phí: bình đẳng cơ hội ↔ gánh nặng ngân sách, chất lượng.</li><li>Online: linh hoạt, rẻ ↔ thiếu tương tác, kỷ luật.</li></ul>`),
W(['In many countries, people are living alone more than ever before. Is this a positive or negative development?','Parents should be responsible for teaching children good behaviour, not schools. Discuss.'],`<ul><li>Sống một mình: tự lập ↔ cô đơn, chi phí nhà ở.</li></ul>`),
W(['Environmental problems are too big for individuals to solve. To what extent do you agree?','Some people believe that the best way to protect the environment is to increase the price of fuel. Do you agree?'],`<ul><li>Vai trò chính phủ, doanh nghiệp ↔ hành động cá nhân tạo áp lực thị trường.</li></ul>`),
W(['Rich countries should help poorer countries. To what extent do you agree?'],`<ul><li>Viện trợ: nhân đạo, ổn định toàn cầu ↔ phụ thuộc, tham nhũng; nên hỗ trợ giáo dục, hạ tầng.</li></ul>`),
W(['Prevention is better than cure. Governments should spend more on preventing illness than treating it. Discuss.','Some people think that sports facilities should be free. Do you agree?'],`<ul><li>Phòng bệnh: rẻ hơn dài hạn, giáo dục sức khỏe ↔ bệnh nhân hiện tại cần điều trị.</li></ul>`),
W(['Children spend too much time on computers and the internet. What are the problems and solutions?','Social media has more negative effects than positive ones. Do you agree?'],`<ul><li>Vấn đề: sức khỏe mắt, ít vận động, kỹ năng xã hội → giới hạn thời gian, hoạt động ngoài trời.</li></ul>`),
W(['Learning English is essential nowadays, so other languages are less important. To what extent do you agree?','Many minority languages are disappearing. Is this a problem?'],`<ul><li>Lingua franca ↔ bản sắc, đa dạng ngôn ngữ, lợi ích nhận thức của đa ngữ.</li></ul>`),
W(['People today have less leisure time than in the past. Why? What are the effects?'],`<ul><li>Áp lực công việc, công nghệ kết nối 24/7 → căng thẳng, sức khỏe, quan hệ gia đình.</li></ul>`),
W(['News media has too much influence on people. Is this a positive or negative development?','Television has a negative effect on children. Do you agree?'],`<ul><li>Định hướng dư luận, thông tin sai lệch ↔ giám sát quyền lực, giáo dục cộng đồng.</li></ul>`),
W(['Music can bring people of different cultures and ages together. To what extent do you agree?','Some people believe traditional music should be protected more than international music. Discuss.'],`<ul><li>Ngôn ngữ chung của cảm xúc, lễ hội ↔ khác biệt thị hiếu thế hệ.</li></ul>`),
W(['In many countries, the population is ageing. What are the problems and solutions?'],`<ul><li>Gánh nặng y tế, lương hưu, thiếu lao động → tăng tuổi nghỉ hưu, nhập cư lao động, tự động hóa.</li></ul>`),
W(['Space exploration is a waste of money. To what extent do you agree?'],`<ul><li>Lợi ích: công nghệ vệ tinh, GPS, khoa học ↔ nghèo đói, khí hậu cần ưu tiên.</li></ul>`),
W(['Artificial intelligence will do more harm than good. Do you agree?','Technology has made people more isolated. Discuss.'],`<ul><li>AI: năng suất, y học ↔ mất việc, thiên kiến, quyền riêng tư; cần quy định.</li></ul>`,`automation|n|tự động hóa|Automation threatens routine jobs.
job displacement|n|mất việc do thay thế|AI may cause job displacement.
regulation|n|quy định|Clear regulation is needed.`),
W(['International tourism has brought enormous benefits to many places but also problems. Discuss.'],`<ul><li>Thu nhập, việc làm, giao lưu ↔ quá tải, giá cả, thương mại hóa văn hóa, môi trường.</li></ul>`),
W(['Traffic congestion is becoming a major problem in cities. What are the causes and solutions?','Governments should invest in public transport rather than roads. Do you agree?'],`<ul><li>Xe cá nhân tăng, đô thị hóa, quy hoạch kém → metro, xe buýt nhanh, phí vào trung tâm.</li></ul>`),
W(['Clean water is becoming scarce in many parts of the world. What are the causes and solutions?'],`<ul><li>Ô nhiễm, nông nghiệp tiêu thụ nước, biến đổi khí hậu → tưới tiết kiệm, xử lý nước thải, giá nước.</li></ul>`),
W(['Some people prefer to work for a large company, others for a small company. Discuss both and give your opinion.','Job satisfaction is more important than salary. Do you agree?'],`<ul><li>Công ty lớn: ổn định, đào tạo ↔ nhỏ: linh hoạt, trách nhiệm rộng.</li></ul>`),
W(['Advertising encourages people to buy things they do not need. To what extent do you agree?','Advertisements aimed at children should be banned. Do you agree or disagree?'],`<ul><li>Quảng cáo khai thác tâm lý, tạo nhu cầu giả ↔ cung cấp thông tin, cạnh tranh, tài trợ truyền thông miễn phí.</li><li>Trẻ em chưa phân biệt được ý đồ thương mại → hạn chế giờ phát sóng, cấm quảng cáo đồ ăn vặt.</li></ul>`,`consumerism|n|chủ nghĩa tiêu dùng|Advertising fuels consumerism.
persuasive|adj|có sức thuyết phục|Adverts use persuasive techniques.
impulse buying|n|mua sắm bốc đồng|Online adverts encourage impulse buying.
target audience|n|đối tượng mục tiêu|Children are a key target audience.
misleading|adj|gây hiểu lầm|Misleading claims should be fined.`),
W(['Housing in cities is becoming too expensive. What are the causes and solutions?','Should new buildings be built in a modern style or follow traditional local styles?'],`<ul><li>Đầu cơ, dân số tăng, thiếu đất → nhà ở xã hội, thuế nhà bỏ trống, phát triển vệ tinh.</li></ul>`),
W(['Fast food is becoming more popular. Is this a positive or negative development?','Should governments control what people eat?'],`<ul><li>Tiện lợi ↔ béo phì, mất văn hóa ẩm thực truyền thống; thuế đường, nhãn dinh dưỡng.</li></ul>`)
];
}
