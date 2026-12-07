/* Phần 2 — Listening. Định dạng đề theo British Council / IELTS.org. Câu và từ luyện chính tả soạn mới, phát âm bằng giọng đọc của trình duyệt. */
{
const T = window.T;
const V = s => ({words: s.trim().split('\n').map(x => x.trim().split('|'))});
const D = (tip, items) => ({s: tip ? [['Mẹo', `<p>${tip}</p>`]] : [], dict: items.split(';').map(x => x.trim())});

T.lguide = [
{s:[['Cấu trúc đề',`<table><tr><th>Phần</th><th>Nội dung</th><th>Ví dụ</th></tr><tr><td>Part 1</td><td>Hội thoại 2 người, bối cảnh đời sống</td><td>đặt phòng, đăng ký khóa học</td></tr><tr><td>Part 2</td><td>Độc thoại, bối cảnh đời sống</td><td>giới thiệu cơ sở vật chất địa phương</td></tr><tr><td>Part 3</td><td>Hội thoại 2–4 người, học thuật</td><td>sinh viên bàn bài tập với giảng viên</td></tr><tr><td>Part 4</td><td>Độc thoại học thuật</td><td>bài giảng đại học</td></tr></table><p>40 câu, khoảng 30 phút. Bài giấy có thêm 10 phút chép đáp án; bài máy tính chỉ có 2 phút kiểm tra. Mỗi câu đúng 1 điểm, quy đổi sang band 0–9. Băng chỉ phát <b>một lần</b>.</p>`],
['Quy đổi band (tham khảo)',`<p>30/40 ≈ 7.0 · 35/40 ≈ 8.0 · 23/40 ≈ 6.0 · 16/40 ≈ 5.0. Bảng quy đổi chính xác thay đổi nhẹ giữa các đề.</p>`],
['Chiến lược chung',`<ol><li>Dùng thời gian đọc trước để gạch keyword và đoán loại từ cần điền.</li><li>Theo dõi thứ tự câu hỏi — đáp án xuất hiện theo thứ tự.</li><li>Nếu lỡ một câu, bỏ qua ngay và theo câu kế tiếp.</li><li>Kiểm tra giới hạn từ (NO MORE THAN TWO WORDS AND/OR A NUMBER), chính tả, số ít/số nhiều.</li></ol>`]],
x:[[`Băng IELTS Listening được phát mấy lần?`,`1|2|3`,0,``],[`Part 4 thường là:`,`hội thoại đặt hàng|bài giảng học thuật|phỏng vấn xin việc`,1,``]]},
{s:[['Paraphrase là gì',`<p>Đề hiếm khi lặp lại đúng từ trong băng. Câu hỏi dùng từ đồng nghĩa, đổi từ loại hoặc đổi cấu trúc.</p><div class="ex">Câu hỏi: <i>The course is <b>not suitable for beginners</b>.</i><br>Băng: <i>"…you'll need <b>some previous experience</b> before joining."</i></div>`],
['Luyện tập',`<p>Sau mỗi đề, đối chiếu transcript và ghi lại cặp paraphrase vào sổ: <i>cheap ↔ inexpensive ↔ affordable ↔ doesn't cost much</i>.</p>`]],
x:[[`"the cost is reasonable" paraphrase gần nhất:`,`it's very expensive|it's affordable|it's free`,1,``],[`"elderly residents" ≈`,`young people|older people living there|tourists`,1,``]]},
{s:[['Đoán trước đáp án',`<p>Với mỗi chỗ trống, hỏi: cần <b>loại từ</b> gì (danh từ/số/tính từ)? <b>số ít hay số nhiều</b>? thuộc <b>chủ đề</b> gì (ngày, giá, tên đường)?</p><div class="ex">Price per night: £____ → một con số<br>Bring a pair of ____ → danh từ số nhiều (boots, gloves…)</div>`]],
x:[[`"Members must bring their own ____" — đáp án nhiều khả năng là:`,`một con số|danh từ|động từ quá khứ`,1,``]]},
{s:[['Số và chữ cái',`<p>Bảng chữ cái dễ nhầm: <b>A/E/I</b>, <b>G/J</b>, <b>B/P/V</b>, <b>M/N</b>, <b>S/F</b>. Số dễ nhầm: <b>13/30, 14/40, 15/50…</b> (trọng âm: thirTEEN vs THIRty). "Double" = 2 chữ/số giống nhau (double-o). Số 0 có thể đọc "oh".</p>`],
['Ngày tháng, tiền',`<p>Ghi theo định dạng an toàn: <i>15 March</i> hoặc <i>March 15</i>. Tiền: <i>£12.50</i>. Giờ: <i>7.30 / 7:30 pm</i>.</p>`]],
x:[[`"thirteen" nhấn âm:`,`đầu (THIR-)|cuối (-TEEN)`,1,``],[`"double five, oh" là:`,`550|55O|5 5 0`,0,``]]},
{s:[['Bẫy (distractor)',`<p>Người nói đưa ra thông tin rồi <b>sửa lại</b>: "We meet on Tuesday… oh no, it was moved to <b>Thursday</b>." Hoặc nhắc nhiều phương án, chỉ một cái được chọn.</p>`],
['Tín hiệu sửa thông tin',`<p>actually, sorry, I mean, in fact, but, however, no wait, that's changed, it used to be…</p>`]],
x:[[`"The fee was £20, but it's gone up to £25 this year." Đáp án:`,`£20|£25`,1,``]]},
{s:[['Signposting',`<p>Từ báo hiệu chuyển ý — rất quan trọng ở Part 4: <i>First of all…, Moving on to…, Another point…, To sum up…, The main reason is…</i>. Nghe được tín hiệu giúp bạn biết đang ở câu nào.</p>`]],
x:[[`"Let's now turn to…" báo hiệu:`,`kết luận|chuyển sang ý mới|ví dụ`,1,``]]},
{s:[['Form/Note/Table/Flowchart/Summary',`<ol><li>Đọc tiêu đề và cấu trúc bảng để hiểu bối cảnh.</li><li>Đoán loại từ từng chỗ trống.</li><li>Chú ý giới hạn từ; gạch nối tính là 1 từ (well-known).</li><li>Kiểm tra ngữ pháp sau khi điền: câu phải đọc trôi.</li></ol>`],
['Lỗi mất điểm',`<p>Sai chính tả, thiếu -s số nhiều, viết thừa từ có sẵn trong đề.</p>`]],
x:[[`"NO MORE THAN TWO WORDS" — đáp án nào hợp lệ?`,`a large garden|large garden|the very large garden`,1,``]]},
{s:[['Sentence completion',`<p>Câu đã cho là paraphrase của băng. Điền từ <b>nghe được</b>, đúng ngữ pháp câu. Đọc cả câu để biết từ trước/sau chỗ trống.</p>`]],x:[]},
{s:[['Short answer',`<p>Câu hỏi Wh-: What/Where/Which… Gạch từ hỏi để biết cần thông tin gì. Không cần viết thành câu.</p>`]],x:[]},
{s:[['Map/Plan/Diagram',`<ol><li>Xác định điểm xuất phát (You are here, entrance) và hướng Bắc.</li><li>Ôn từ chỉ hướng: <i>opposite, next to, behind, on the corner of, at the far end, to the left of, straight ahead, go past, turn right</i>.</li><li>Theo dõi bằng bút chì đường đi người nói mô tả.</li></ol>`]],
x:[[`"opposite" nghĩa là:`,`bên cạnh|đối diện|phía sau`,1,``]]},
{s:[['Multiple choice',`<ol><li>Gạch keyword ở câu hỏi và khác biệt giữa các phương án.</li><li>Cả 3 phương án thường đều được nhắc — chọn cái khớp chính xác ý câu hỏi.</li><li>Dạng chọn 2/5: thứ tự đáp án không quan trọng.</li></ol>`]],x:[]},
{s:[['Matching',`<p>Nối người/địa điểm với đặc điểm. Đọc danh sách lựa chọn trước, nhớ rằng có lựa chọn thừa và có thể dùng lại (đọc kỹ đề). Đáp án theo thứ tự câu hỏi, không theo thứ tự lựa chọn.</p>`]],x:[]}
];

T.ldw = [
D(`Nghe từng từ, gõ lại. Chú ý âm cuối và chính tả.`,`library; government; environment; accommodation; equipment; colleague; schedule; museum; vegetable; temperature`),
D(`Động từ hay dùng trong bài nghe đời sống & học thuật.`,`register; cancel; recommend; organise; deliver; borrow; compare; investigate; reduce; participate`),
D(`Tính từ/trạng từ thường đi kèm mô tả.`,`convenient; expensive; comfortable; available; reliable; necessary; approximately; immediately; especially; separately`),
D(`Nghe kỹ âm cuối /s/ /z/ /ɪz/.`,`boxes; buses; facilities; activities; libraries; children; women; leaves; watches; businesses`),
D(`Gõ đúng dạng chữ hoặc số như bạn nghe.`,`BH7 2QT; 0161 496 0732; GX45 9RE; 13; 30; 40; 14; double three; 5 7 0 9; VLJ`),
D(`Gõ ký hiệu tiền và số thập phân, ví dụ £12.50.`,`£12.50; $350; £1,200; €9.99; £75; $18.25`),
D(`Địa chỉ thường gồm số nhà + tên đường + loại đường.`,`42 Station Road; 17 Bridge Street; 8 Hillside Avenue; 105 Garden Lane; 3 Oak Crescent`),
D(`Viết ngày theo dạng 15 March.`,`15 March; 3 November; 21 August; 30 January; 12 October`),
D(``,`accountant; receptionist; engineer; journalist; pharmacist; electrician; architect; librarian; surgeon; consultant`),
D(`Cụm 2–3 từ: chú ý từ chức năng đọc lướt.`,`a cup of tea; a pair of boots; in the afternoon; free of charge; first aid kit; car park; sports centre; part-time job`),
D(`Âm bị nuốt và âm đầu lặp.`,`next stop; last time; best friend; fresh fruit; big bag; whole hall; cold drink; fast train`),
D(`Từ dài: chia theo âm tiết rồi ghép.`,`responsibility; communication; environmental; refrigerator; international; transportation; unemployment; sophisticated`),
D(`Từ phát âm khác cách viết.`,`Wednesday; vegetable; comfortable; February; island; receipt; muscle; foreign`),
D(`Nuốt âm /t/, /d/ giữa các phụ âm.`,`handbag; postcard; mostly; friendship; exactly; grandmother; sandwich; government`),
D(`Từ chỉ hướng và vị trí trong dạng Map.`,`opposite; next to; behind; turn left; go straight ahead; on the corner; at the end of the corridor; in the north-east`)
];

const S = items => ({s:[['Cách luyện',`<p>Bấm ▶ nghe từng câu (có thể nghe chậm), gõ lại toàn bộ câu, rồi bấm Kiểm tra. Hệ thống so khớp từng từ và chỉ ra từ sai.</p>`]], dict: items.split('\n').map(x => x.trim()).filter(Boolean), sent:true});
T.ldt = [
S(`I usually get up at half past six on weekdays.
Could you remind me to call the dentist tomorrow?
We need to buy milk, bread and some eggs.
The bus was late again this morning.`),
S(`The flat has two bedrooms and a small balcony.
The rent includes water but not electricity.
There is a washing machine in the kitchen.
The landlord wants a deposit of one month's rent.`),
S(`She has been playing the piano since she was seven.
We often go cycling along the river at weekends.
The club meets every Thursday evening.
Board games have become popular again recently.`),
S(`We booked a room with a sea view for four nights.
The tour includes breakfast and a guided walk.
Please arrive at the airport two hours before departure.
Our flight was delayed because of bad weather.`),
S(`I'd like a table for three, please.
The soup of the day is tomato and basil.
Could we have the bill when you're ready?
Vegetarian options are marked on the menu.`),
S(`Take the second turning on the left after the bank.
The museum is opposite the main post office.
A weekly travel card costs fifteen pounds.
The car park is behind the shopping centre.`),
S(`The course lasts twelve weeks and starts in September.
Applicants must have at least two years of experience.
The training session will be held in room twenty-four.
She decided to change careers in her thirties.`),
S(`Doctors recommend at least seven hours of sleep a night.
Regular exercise reduces the risk of heart disease.
The clinic is open from nine until five.
Please bring your medical records to the appointment.`),
S(`Body language can reveal how people really feel.
He sent a short message to confirm the meeting.
Clear communication prevents misunderstandings.
Many children grow up speaking two languages.`),
S(`The experiment was repeated three times to check the results.
Solar panels convert sunlight into electricity.
Researchers collected data from over two thousand participants.
The new software will be released next month.`),
S(`My cousin is getting married in June.
We have a big family dinner every Sunday.
I met my best friend at primary school.
Grandparents often help look after young children.`),
S(`The library was built in the nineteenth century.
The town hall is in the centre of the square.
The stadium can hold forty thousand spectators.
The old factory has been turned into flats.`),
S(`Students must hand in their assignments by Friday.
The part-time job pays twelve pounds an hour.
The interview will take about thirty minutes.
Teachers are offered training during the holidays.`),
S(`The café serves fresh juice and homemade cakes.
Drinking enough water is important in hot weather.
The restaurant specialises in local seafood.
Coffee consumption has risen among young adults.`),
S(`The shop offers a ten percent discount for students.
I paid for the shoes by credit card.
The sale ends on the last day of the month.
Online shopping is convenient but harder to return.`),
S(`In my free time I enjoy reading and gardening.
The sports centre has a new swimming pool.
Many people spend their evenings watching series.
Joining a club is a good way to meet people.`),
S(`The singer announced a world tour last week.
The documentary was broadcast on national television.
Celebrities often use social media to promote products.
The film received excellent reviews from critics.`),
S(`The national park is home to rare birds.
Bees are essential for pollinating crops.
The forest has lost a third of its trees.
Volunteers help protect turtle nesting sites.`),
S(`The bridge was completed after five years of construction.
Skyscrapers dominate the city's skyline.
The architects used recycled materials.
The tunnel reduced travel time by twenty minutes.`),
S(`We spent the afternoon relaxing on the beach.
The children played football in the park.
Yoga helps me relax after a long day.
The festival had live music and food stalls.`),
S(`The government announced new environmental policies.
Reporters gathered outside the court building.
The story was first published online.
Local newspapers are struggling to survive.`),
S(`The train to the city centre leaves every fifteen minutes.
Cycling lanes have been added to the main roads.
Passengers should keep their tickets until the end of the journey.
Electric buses were introduced last year.`),
S(`The company employs around five hundred staff.
Profits fell slightly in the second quarter.
She was promoted to marketing manager.
The firm is expanding into Asian markets.`),
S(`Plastic waste is a serious threat to marine life.
Recycling rates have improved in recent years.
Carbon emissions must be cut by half.
Planting trees helps absorb carbon dioxide.`),
S(`The lecture has been moved to the main hall.
Students can borrow up to ten books at a time.
The seminar will focus on climate research.
Exams are held at the end of each semester.`),
S(`Lunar New Year is the most important holiday in Vietnam.
People decorate their homes with flowers and lanterns.
The ceremony takes place every spring.
Traditional costumes are worn during the festival.`)
];

T.lvoc = [
V(`appointment|n|cuộc hẹn|I'd like to make an appointment for Monday.
neighbourhood|n|khu dân cư|It's a quiet neighbourhood.
membership|n|tư cách hội viên|Annual membership costs £40.
volunteer|n/v|tình nguyện viên|We need volunteers for the event.
refund|n/v|hoàn tiền|You can get a full refund within 30 days.
deposit|n|tiền đặt cọc|A deposit of £100 is required.
venue|n|địa điểm tổ chức|The venue holds 200 people.
reservation|n|đặt chỗ|I have a reservation under the name Lee.`),
V(`vacancy|n|vị trí tuyển dụng|There's a vacancy in the sales team.
applicant|n|ứng viên|All applicants must send a CV.
reference|n|thư giới thiệu|Please provide two references.
shift|n|ca làm|Night shifts pay more.
salary|n|lương|The salary is paid monthly.
qualification|n|bằng cấp|A degree is not the only qualification needed.
induction|n|buổi định hướng nhân viên mới|New staff attend an induction day.
deadline|n|hạn chót|The deadline for applications is Friday.`),
V(`guided tour|n|tour có hướng dẫn|The guided tour lasts two hours.
souvenir|n|quà lưu niệm|The souvenir shop is near the exit.
admission|n|vé/phí vào cửa|Admission is free on Sundays.
brochure|n|tờ quảng cáo|Pick up a brochure at reception.
landmark|n|địa danh nổi bật|The tower is the city's best-known landmark.
excursion|n|chuyến tham quan ngắn|There's an optional excursion to the island.
cruise|n|du thuyền|The river cruise departs at noon.
cancellation|n|sự hủy|Cancellations must be made 48 hours ahead.`),
V(`pedestrian|n|người đi bộ|The street is now pedestrian-only.
roundabout|n|vòng xuyến|Turn left at the roundabout.
residential|adj|thuộc khu dân cư|The area is mainly residential.
construction|n|sự xây dựng|Construction will finish next year.
proposal|n|đề xuất|The council rejected the proposal.
facility|n|cơ sở vật chất|New sports facilities will be built.
zone|n|khu vực|The industrial zone is outside the city.
renovation|n|cải tạo|The station is under renovation.`),
V(`exhibition|n|triển lãm|The exhibition opens on 5 May.
ancestor|n|tổ tiên|They traced their ancestors to Scotland.
civilisation|n|nền văn minh|Ancient civilisations traded across the sea.
tradition|n|truyền thống|It's a tradition to give gifts.
craft|n|nghề thủ công|Local crafts are sold at the market.
exchange programme|n|chương trình trao đổi|She joined an exchange programme in Japan.
monument|n|đài tưởng niệm|The monument was built in 1920.
folk|adj|dân gian|Folk music is performed every evening.`),
V(`wildlife|n|động vật hoang dã|The reserve protects local wildlife.
endangered|adj|nguy cấp|Several endangered birds nest here.
recycling|n|tái chế|Recycling bins are collected weekly.
erosion|n|xói mòn|Coastal erosion is getting worse.
conservation|n|bảo tồn|Conservation volunteers plant trees.
litter|n|rác vứt bừa|Litter is a big problem on beaches.
species|n|loài|Over 300 species live in the wetland.
drought|n|hạn hán|The drought lasted two years.`),
V(`questionnaire|n|bảng hỏi|Participants completed a questionnaire.
survey|n|khảo sát|The survey covered 500 households.
literature review|n|tổng quan tài liệu|Start with a literature review.
statistics|n|thống kê|We used statistics to analyse results.
anthropology|n|nhân học|She studies social anthropology.
philosophy|n|triết học|Philosophy encourages critical thinking.
case study|n|nghiên cứu tình huống|The lecture used a case study from Kenya.
findings|n|kết quả nghiên cứu|The findings were surprising.`),
V(`tutor|n|gia sư, trợ giảng|My tutor checks my essays.
assignment|n|bài tập lớn|The assignment is due next week.
seminar|n|buổi thảo luận|We discussed the topic in a seminar.
lecture|n|bài giảng|The lecture starts at 10.
enrol|v|đăng ký nhập học|You must enrol before 1 September.
semester|n|học kỳ|The semester ends in December.
feedback|n|nhận xét|Teachers give feedback within a week.
presentation|n|bài thuyết trình|Each group gives a presentation.`),
V(`ingredient|n|nguyên liệu|Fresh ingredients make a difference.
nutrition|n|dinh dưỡng|Good nutrition supports growth.
allergy|n|dị ứng|Tell us about any food allergies.
dairy|n/adj|sản phẩm từ sữa|She avoids dairy products.
protein|n|chất đạm|Beans are a cheap source of protein.
vitamin|n|vitamin|Citrus fruit is rich in vitamin C.
portion|n|khẩu phần|Portions here are huge.
organic|adj|hữu cơ|Organic food costs more.`),
V(`laboratory|n|phòng thí nghiệm|Samples were tested in the laboratory.
microscope|n|kính hiển vi|Cells were examined under a microscope.
experiment|n|thí nghiệm|The experiment took six months.
device|n|thiết bị|The device measures heart rate.
sensor|n|cảm biến|Sensors detect movement.
molecule|n|phân tử|Water molecules expand when frozen.
battery|n|pin|The battery lasts ten hours.
prototype|n|nguyên mẫu|The prototype was tested outdoors.`)
];
}
