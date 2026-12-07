/* Phần 1 — Từ vựng theo chủ đề + Ngữ pháp. Nội dung soạn mới, đối chiếu chuẩn Cambridge/Oxford Learner's Dictionaries và Academic Word List (Coxhead). */
{
const V = s => ({words: s.trim().split('\n').map(x => x.trim().split('|'))});
const T = window.T;

T.vocab = [
V(`nuclear family|n|gia đình hạt nhân (bố mẹ và con)|Most young couples in cities now live in a nuclear family.
extended family|n|đại gia đình nhiều thế hệ|Living with an extended family means grandparents often help with childcare.
upbringing|n|sự nuôi dạy|A strict upbringing does not always produce disciplined adults.
sibling|n|anh chị em ruột|Sibling rivalry is common when children are close in age.
bond|n/v|mối gắn kết; gắn bó|Reading together helps parents bond with their children.
role model|n|tấm gương|Older siblings often act as role models for younger ones.
cognitive development|n|sự phát triển nhận thức|Play is essential for cognitive development in the early years.
early childhood education|n|giáo dục mầm non|Investment in early childhood education pays off later in life.
peer pressure|n|áp lực từ bạn bè đồng trang lứa|Teenagers are particularly vulnerable to peer pressure.
nurture|v/n|nuôi dưỡng; sự nuôi dưỡng|The debate over nature versus nurture is still unresolved.`),
V(`cognitive|adj|thuộc về nhận thức|Regular exercise may slow cognitive decline in old age.
perception|n|sự nhận thức, cảm nhận|Our perception of time changes as we get older.
subconscious|adj/n|tiềm thức|Advertisers try to influence our subconscious decisions.
anxiety|n|sự lo âu|Exam anxiety can affect performance significantly.
resilience|n|khả năng phục hồi, kiên cường|Children develop resilience by facing small challenges.
posture|n|tư thế|Poor posture at a desk can lead to back pain.
immune system|n|hệ miễn dịch|Lack of sleep weakens the immune system.
mental well-being|n|sức khỏe tinh thần|Spending time outdoors improves mental well-being.
reflex|n|phản xạ|Athletes train to sharpen their reflexes.
fatigue|n|sự mệt mỏi|Mental fatigue reduces concentration.`),
V(`balanced diet|n|chế độ ăn cân bằng|A balanced diet includes plenty of fruit and vegetables.
nutrient|n|chất dinh dưỡng|Processed food is often low in essential nutrients.
sedentary|adj|ít vận động|A sedentary lifestyle is linked to heart disease.
obesity|n|béo phì|Childhood obesity has risen sharply in many countries.
moderation|n|sự điều độ|Sugar is fine in moderation.
work out|phr v|tập thể dục|She works out three times a week.
life expectancy|n|tuổi thọ trung bình|Life expectancy has increased thanks to better healthcare.
preventive|adj|phòng ngừa|Preventive medicine is cheaper than treatment.
intake|n|lượng tiêu thụ|Doctors advise reducing salt intake.
chronic|adj|mãn tính|Chronic stress can damage long-term health.`),
V(`leisure|n|thời gian rảnh, giải trí|People have more leisure time than previous generations.
pastime|n|thú tiêu khiển|Gardening is a popular pastime among retirees.
work-life balance|n|cân bằng công việc – cuộc sống|Flexible hours can improve work-life balance.
unwind|v|thư giãn|I unwind by listening to music after work.
recreational|adj|mang tính giải trí|The city needs more recreational facilities.
quality of life|n|chất lượng cuộc sống|Green spaces improve residents' quality of life.
routine|n|thói quen hằng ngày|Breaking your routine can be refreshing.
take up|phr v|bắt đầu (một sở thích)|He took up photography last year.
sociable|adj|hòa đồng|Team sports suit sociable people.
spare time|n|thời gian rảnh|In my spare time, I read novels.`),
V(`curriculum|n|chương trình giảng dạy|The national curriculum should include practical life skills.
tertiary education|n|giáo dục đại học/sau phổ thông|Access to tertiary education has widened.
undergraduate|n|sinh viên đại học (chưa tốt nghiệp)|Undergraduates often struggle with academic writing.
dissertation|n|luận văn|She is writing her dissertation on urban migration.
methodology|n|phương pháp luận|The study was criticised for its weak methodology.
hypothesis|n|giả thuyết|The data did not support the original hypothesis.
empirical|adj|dựa trên thực nghiệm|There is little empirical evidence for this claim.
plagiarism|n|đạo văn|Universities use software to detect plagiarism.
rote learning|n|học vẹt|Rote learning does little to develop critical thinking.
vocational|adj|thuộc dạy nghề|Vocational courses prepare students for specific jobs.`),
V(`mother tongue|n|tiếng mẹ đẻ|Children learn best in their mother tongue first.
bilingual|adj|song ngữ|Bilingual children may switch languages easily.
fluency|n|sự lưu loát|Fluency comes from regular speaking practice.
dialect|n|phương ngữ|Each region has its own dialect.
acquire|v|tiếp thu (ngôn ngữ)|Young children acquire languages naturally.
endangered language|n|ngôn ngữ có nguy cơ biến mất|Many endangered languages have no written form.
grammar|n|ngữ pháp|English grammar is relatively simple in morphology.
idiom|n|thành ngữ|Idioms are hard to translate literally.
proficiency|n|trình độ thành thạo|IELTS measures English proficiency.
linguistic diversity|n|sự đa dạng ngôn ngữ|Globalisation threatens linguistic diversity.`),
V(`destination|n|điểm đến|Da Nang has become a popular tourist destination.
itinerary|n|lịch trình chuyến đi|Our itinerary includes three cities in five days.
mass tourism|n|du lịch đại trà|Mass tourism can damage fragile ecosystems.
ecotourism|n|du lịch sinh thái|Ecotourism aims to benefit local communities.
off the beaten track|idiom|nơi ít người qua lại|We prefer places off the beaten track.
accommodation|n|chỗ ở|Accommodation prices rise in peak season.
peak season|n|mùa cao điểm|Flights are expensive in peak season.
cultural heritage|n|di sản văn hóa|Tourism revenue helps preserve cultural heritage.
jet lag|n|mệt mỏi do lệch múi giờ|I suffered from jet lag for days.
local economy|n|kinh tế địa phương|Tourists spending money boosts the local economy.`),
V(`era|n|kỷ nguyên, thời đại|The digital era has changed how we communicate.
ancient|adj|cổ đại|Ancient civilisations built remarkable monuments.
artefact|n|hiện vật|The museum displays artefacts from the Bronze Age.
chronological|adj|theo trình tự thời gian|Events are listed in chronological order.
decade|n|thập kỷ|Prices have doubled over the past decade.
heritage|n|di sản|Historic buildings are part of our heritage.
contemporary|adj|đương đại|Contemporary historians disagree on the causes.
archive|n|kho lưu trữ|Old newspapers are kept in the city archive.
milestone|n|cột mốc|The invention of printing was a milestone.
obsolete|adj|lỗi thời|Fax machines are now largely obsolete.`),
V(`species|n|loài|Thousands of species are at risk of extinction.
habitat|n|môi trường sống|Deforestation destroys animal habitats.
biodiversity|n|đa dạng sinh học|Rainforests have the highest biodiversity.
crop|n|cây trồng, vụ mùa|Rice is the main crop in the Mekong Delta.
fertiliser|n|phân bón|Overuse of fertiliser pollutes rivers.
livestock|n|gia súc|Livestock farming produces greenhouse gases.
pesticide|n|thuốc trừ sâu|Organic farms avoid chemical pesticides.
yield|n|sản lượng|New varieties have increased crop yields.
pollination|n|sự thụ phấn|Bees play a vital role in pollination.
endangered|adj|có nguy cơ tuyệt chủng|The tiger is an endangered species.`),
V(`orbit|n/v|quỹ đạo; bay quanh|The Moon orbits the Earth every 27 days.
galaxy|n|thiên hà|Our solar system lies in the Milky Way galaxy.
satellite|n|vệ tinh|Satellites provide data for weather forecasts.
spacecraft|n|tàu vũ trụ|The spacecraft landed safely on Mars.
gravity|n|trọng lực|Gravity on the Moon is about one-sixth of Earth's.
atmosphere|n|khí quyển|Mars has a very thin atmosphere.
astronaut|n|phi hành gia|Astronauts train for years before a mission.
telescope|n|kính thiên văn|Space telescopes avoid distortion from the atmosphere.
space exploration|n|thám hiểm không gian|Space exploration is extremely expensive.
celestial body|n|thiên thể|Planets and moons are celestial bodies.`),
V(`prototype|n|nguyên mẫu|Engineers tested the prototype for months.
innovation|n|sự đổi mới, cải tiến|Innovation drives economic growth.
ergonomic|adj|công thái học, tiện dụng cho cơ thể|Ergonomic chairs reduce back strain.
functional|adj|thực dụng, có công năng|The design is simple but functional.
aesthetic|adj/n|thẩm mỹ|Buyers care about aesthetic appeal as well as function.
patent|n/v|bằng sáng chế; cấp bằng|The company holds a patent for the battery design.
cutting-edge|adj|tiên tiến nhất|The lab uses cutting-edge equipment.
breakthrough|n|bước đột phá|The vaccine was a major breakthrough.
user-friendly|adj|dễ sử dụng|The app has a user-friendly interface.
ingenious|adj|khéo léo, tài tình|It is an ingenious solution to an old problem.`),
V(`artificial intelligence|n|trí tuệ nhân tạo|Artificial intelligence is transforming many industries.
automation|n|tự động hóa|Automation may replace routine jobs.
device|n|thiết bị|Most teenagers own at least one digital device.
data privacy|n|quyền riêng tư dữ liệu|Data privacy is a growing public concern.
digital literacy|n|kỹ năng số|Schools should teach digital literacy.
cybersecurity|n|an ninh mạng|Banks invest heavily in cybersecurity.
obsolete|adj|lỗi thời|Smartphones become obsolete within a few years.
innovation|n|sự đổi mới|Technological innovation improves productivity.
screen time|n|thời gian dùng màn hình|Parents worry about children's screen time.
breakthrough|n|đột phá|Breakthroughs in battery technology support electric cars.`),
V(`multinational|adj/n|đa quốc gia; tập đoàn đa quốc gia|Multinationals often move production to cheaper countries.
free trade|n|thương mại tự do|Free trade agreements reduce tariffs.
cultural homogenisation|n|sự đồng nhất văn hóa|Critics fear cultural homogenisation.
outsourcing|n|thuê ngoài|Outsourcing creates jobs in developing countries.
interdependence|n|sự phụ thuộc lẫn nhau|Economic interdependence links nations closely.
tariff|n|thuế quan|The government raised tariffs on imports.
migration|n|di cư|Labour migration has increased worldwide.
integration|n|sự hội nhập|Vietnam's integration into the global economy accelerated after 2007.
exploitation|n|sự bóc lột|Cheap labour can lead to exploitation.
global village|n|ngôi làng toàn cầu|The internet has made the world a global village.`),
V(`urbanisation|n|đô thị hóa|Rapid urbanisation puts pressure on housing.
infrastructure|n|cơ sở hạ tầng|Cities must invest in transport infrastructure.
urban sprawl|n|đô thị lan rộng tự phát|Urban sprawl increases commuting times.
congestion|n|ùn tắc|Traffic congestion costs the economy billions.
overcrowding|n|quá tải dân số|Overcrowding leads to poor living conditions.
amenities|n|tiện ích|New suburbs often lack basic amenities.
high-rise|adj/n|nhà cao tầng|High-rise apartments save land.
slum|n|khu ổ chuột|Millions still live in urban slums.
rural-urban migration|n|di cư từ nông thôn ra thành thị|Rural-urban migration drives urban growth.
green space|n|không gian xanh|Parks and green spaces improve air quality.`),
V(`revenue|n|doanh thu|The company's revenue rose by 12%.
profit margin|n|biên lợi nhuận|Supermarkets operate on thin profit margins.
start-up|n|công ty khởi nghiệp|Many start-ups fail within five years.
entrepreneur|n|doanh nhân khởi nghiệp|Young entrepreneurs need access to finance.
market share|n|thị phần|The brand lost market share to cheaper rivals.
merger|n|sự sáp nhập|The merger created the largest bank in the region.
consumer|n|người tiêu dùng|Consumers demand faster delivery.
recruit|v|tuyển dụng|Firms struggle to recruit skilled staff.
turnover|n|doanh số; tỉ lệ nghỉ việc|High staff turnover is costly.
corporate social responsibility|n|trách nhiệm xã hội doanh nghiệp|CSR projects can improve a firm's reputation.`),
V(`exhibition|n|triển lãm|The gallery is holding an exhibition of local artists.
performing arts|n|nghệ thuật biểu diễn|Theatre and dance are performing arts.
creativity|n|sự sáng tạo|Art education fosters creativity.
masterpiece|n|kiệt tác|The painting is considered a masterpiece.
funding|n|nguồn tài trợ|Government funding for the arts has been cut.
abstract|adj|trừu tượng|Abstract art is often hard to interpret.
sculpture|n|điêu khắc, tác phẩm điêu khắc|A bronze sculpture stands in the square.
audience|n|khán giả|The play attracted a young audience.
cultural identity|n|bản sắc văn hóa|Traditional music strengthens cultural identity.
commercialised|adj|bị thương mại hóa|Some festivals have become highly commercialised.`),
V(`pollution|n|sự ô nhiễm|Air pollution is a major health risk in big cities.
emissions|n|khí thải|Carbon emissions must be cut sharply.
climate change|n|biến đổi khí hậu|Climate change causes more extreme weather.
deforestation|n|nạn phá rừng|Deforestation contributes to global warming.
sustainable|adj|bền vững|We need sustainable ways of producing food.
carbon footprint|n|lượng khí thải carbon cá nhân|Flying increases your carbon footprint.
landfill|n|bãi chôn lấp rác|Most plastic ends up in landfill.
conservation|n|sự bảo tồn|Conservation projects protect wildlife.
ecosystem|n|hệ sinh thái|Coral reefs are fragile ecosystems.
eco-friendly|adj|thân thiện với môi trường|Eco-friendly packaging is becoming common.`),
V(`fossil fuel|n|nhiên liệu hóa thạch|Coal and oil are fossil fuels.
renewable energy|n|năng lượng tái tạo|Solar and wind are forms of renewable energy.
finite|adj|có hạn|Oil is a finite resource.
deplete|v|làm cạn kiệt|Overfishing has depleted fish stocks.
solar panel|n|tấm pin mặt trời|Many homes now have solar panels.
wind turbine|n|tua-bin gió|Offshore wind turbines generate more power.
biofuel|n|nhiên liệu sinh học|Biofuels can compete with food crops for land.
hydroelectric|adj|thủy điện|Hydroelectric dams change river ecosystems.
energy efficiency|n|hiệu suất năng lượng|LED lights improve energy efficiency.
extraction|n|sự khai thác|Mineral extraction can damage the landscape.`),
V(`offender|n|người phạm tội|Young offenders need rehabilitation, not just punishment.
rehabilitation|n|sự cải tạo, phục hồi|Rehabilitation programmes reduce reoffending.
deterrent|n|biện pháp răn đe|Harsh sentences may act as a deterrent.
sentence|n/v|bản án; tuyên án|He was sentenced to five years in prison.
reoffend|v|tái phạm|Many prisoners reoffend after release.
community service|n|lao động công ích|Minor offenders may do community service.
juvenile delinquency|n|tội phạm vị thành niên|Poverty is linked to juvenile delinquency.
law enforcement|n|thực thi pháp luật|Law enforcement agencies use new technology.
cybercrime|n|tội phạm mạng|Cybercrime is rising rapidly.
capital punishment|n|án tử hình|Capital punishment remains controversial.`),
V(`mass media|n|truyền thông đại chúng|Mass media shapes public opinion.
journalism|n|nghề báo|Investigative journalism exposes corruption.
coverage|n|sự đưa tin|The event received wide media coverage.
bias|n|sự thiên vị|Readers should be aware of media bias.
censorship|n|sự kiểm duyệt|Strict censorship limits free expression.
misinformation|n|thông tin sai lệch|Misinformation spreads quickly online.
tabloid|n|báo lá cải|Tabloids focus on celebrity gossip.
broadcast|v/n|phát sóng|The match was broadcast live.
social media platform|n|nền tảng mạng xã hội|Young people get news from social media platforms.
sensationalism|n|giật gân hóa|Sensationalism attracts readers but distorts facts.`)
];

/* ---- Grammar ---- */
T.pos = [
{s:[['8 từ loại cốt lõi',`<p>Tiếng Anh có 8 từ loại chính: <b>danh từ</b> (noun), <b>động từ</b> (verb), <b>tính từ</b> (adjective), <b>trạng từ</b> (adverb), <b>đại từ</b> (pronoun), <b>giới từ</b> (preposition), <b>liên từ</b> (conjunction) và <b>thán từ</b> (interjection). Từ hạn định (determiner: a, the, this, some…) thường được tách riêng.</p>`],
['Cụm từ (phrase)',`<p>Một cụm có <b>từ chính</b> (head) và các từ bổ nghĩa: <i>a <u>rapid</u> <b>increase</b> in prices</i> là cụm danh từ, head = increase. IELTS Writing đánh giá cao cụm danh từ dài, chính xác.</p><div class="ex">noun phrase: <b>the sharp rise in house prices</b><br>verb phrase: <b>has risen sharply</b><br>adjective phrase: <b>extremely difficult to measure</b></div>`],
['Nhận diện bằng hậu tố',`<table><tr><th>Từ loại</th><th>Hậu tố thường gặp</th></tr><tr><td>Danh từ</td><td>-tion, -ment, -ness, -ity, -ance/-ence, -ship</td></tr><tr><td>Tính từ</td><td>-ful, -less, -ous, -ive, -able, -al, -ic</td></tr><tr><td>Động từ</td><td>-ise/-ize, -ify, -en, -ate</td></tr><tr><td>Trạng từ</td><td>-ly</td></tr></table>`]],
x:[[`Trong câu "Pollution has <u>significantly</u> increased", từ gạch chân là:`,`danh từ|tính từ|trạng từ|động từ`,2,`Bổ nghĩa cho động từ "increased" → trạng từ.`],[`Head của cụm "a growing demand for housing" là:`,`growing|demand|housing|for`,1,`Danh từ chính là "demand".`],[`Hậu tố nào tạo danh từ?`,`-ous|-ify|-ment|-ly`,2,`-ment: development, improvement.`]]},
{s:[['Danh từ đếm được / không đếm được',`<p>Đếm được có số nhiều (a book → books). Không đếm được không có "a" và không thêm -s: <b>information, advice, research, equipment, furniture, evidence, knowledge, traffic, news</b>.</p><div class="ex">✗ many informations → ✓ <b>much information / a piece of information</b></div>`],
['Số nhiều bất quy tắc',`<p>child → children, person → people, phenomenon → phenomena, criterion → criteria, analysis → analyses, datum → data.</p>`],
['Danh từ ghép & sở hữu',`<p>Dùng danh từ làm tính từ: <i>a <b>university</b> degree, <b>energy</b> consumption</i>. Sở hữu: người/động vật dùng <b>'s</b> (the government's policy); vật thường dùng <b>of</b> (the cost of living).</p>`]],
x:[[`Chọn câu đúng:`,`She gave me many advices.|She gave me some useful advice.|She gave me an advice.`,1,`advice không đếm được.`],[`Số nhiều của "criterion":`,`criterions|criteria|criterias`,1,``],[`"There ___ a lot of evidence for this."`,`is|are`,0,`evidence không đếm được → is.`]]},
{s:[['Mạo từ a/an/the',`<p><b>a/an</b>: danh từ đếm được số ít, nhắc lần đầu hoặc chung chung. <b>the</b>: đã xác định, duy nhất (the sun), so sánh nhất, tên sông/biển (the Mekong). Không dùng mạo từ khi nói chung về danh từ số nhiều/không đếm được: <i>Children need love.</i></p><div class="ex">✗ The pollution is serious problem. → ✓ <b>Pollution is a serious problem.</b></div>`],
['Lượng từ',`<table><tr><th>Đếm được</th><th>Không đếm được</th><th>Cả hai</th></tr><tr><td>many, few, a few, a number of, several</td><td>much, little, a little, a great deal of, an amount of</td><td>some, any, a lot of, plenty of, most, all, no</td></tr></table><p><b>few/little</b> = ít (tiêu cực); <b>a few/a little</b> = một vài (tích cực).</p>`],
['Chỉ định từ',`<p>this/these (gần), that/those (xa). Trong Writing, <b>this + danh từ</b> giúp nối ý: <i>This trend…, These figures…</i></p>`]],
x:[[`"___ number of students has risen."`,`A|The`,1,`"The number of + N số nhiều" + động từ số ít.`],[`"There is ___ time left, so hurry."`,`a little|little|few`,1,`little = gần như không có (tiêu cực).`],[`"___ amount of plastic waste is increasing."`,`The|A number of|Many`,0,`The amount of + N không đếm được.`]]},
{s:[['Các loại đại từ',`<p>Nhân xưng (I, me), sở hữu (mine), phản thân (myself), chỉ định (this, those), bất định (someone, everyone), quan hệ (who, which).</p>`],
['Đại từ trong Writing',`<p>Tránh "you/I" lặp nhiều trong Task 2. Dùng <b>one, people, individuals, this, such</b> để tham chiếu. Đảm bảo đại từ có tiền ngữ rõ ràng.</p><div class="ex">✗ Governments should fund schools because it is important. (it = ?)<br>✓ Governments should fund schools because <b>education</b> underpins economic growth.</div>`],
['Hòa hợp',`<p>everyone/someone/each + động từ số ít; dùng <b>they</b> trung tính về giới: <i>Each student must bring their ID.</i></p>`]],
x:[[`"Everyone ___ the right to education."`,`have|has`,1,``],[`"Children should learn to look after ___."`,`themself|themselves|theirselves`,1,``],[`Đại từ thay thế phù hợp để nối ý trong Writing:`,`you|this trend|me`,1,``]]},
{s:[['Vị trí',`<p>Tính từ đứng trước danh từ hoặc sau động từ liên kết (be, seem, become, look). Trạng từ bổ nghĩa cho động từ, tính từ, trạng từ khác hoặc cả câu.</p><div class="ex">The population grew <b>rapidly</b>. (adv) / There was a <b>rapid</b> growth. (adj)</div>`],
['Biến đổi trong Task 1',`<p>Biến "verb + adverb" thành "adjective + noun" để đa dạng câu: <i>rose sharply → a sharp rise; fell slightly → a slight fall.</i></p>`],
['Thứ tự tính từ',`<p>opinion – size – age – shape – colour – origin – material – purpose: <i>a beautiful old French wooden table</i>.</p>`],
['Tính từ -ed / -ing',`<p>-ed: cảm xúc của người (I am bored). -ing: tính chất gây ra cảm xúc (The lecture is boring).</p>`]],
x:[[`"Sales increased ___ in 2020."`,`dramatic|dramatically`,1,``],[`"There was a ___ decline."`,`gradual|gradually`,0,``],[`"I was ___ by the results."`,`surprising|surprised`,1,``]]},
{s:[['So sánh hơn / nhất',`<p>Ngắn: -er/-est (cheaper, the cheapest). Dài: more/most. Bất quy tắc: good–better–best, bad–worse–worst, far–further.</p>`],
['So sánh bằng & bội số',`<div class="ex">as + adj + as: <i>Rail is <b>as fast as</b> air travel on short routes.</i><br>twice / three times as … as: <i>Prices were <b>twice as high as</b> in 2010.</i></div>`],
['Ngôn ngữ so sánh cho Task 1',`<p><b>considerably / significantly / slightly / marginally</b> + higher. <b>The … the …</b>: <i>The higher the income, the more people spend on leisure.</i> <b>whereas / while</b> để đối chiếu hai đối tượng.</p>`]],
x:[[`"Coffee consumption was ___ than tea consumption."`,`more high|higher|highest`,1,``],[`"The figure for A was three times ___ that for B."`,`as large as|larger as|as larger than`,0,``],[`"___ you practise, the better you get."`,`More|The more|Most`,1,``]]},
{s:[['Giới từ chỉ thời gian',`<p><b>in</b> + tháng/năm/thế kỷ; <b>on</b> + ngày; <b>at</b> + giờ. Task 1: <i>between 2000 and 2010, from … to …, over the period, by 2030</i> (trước hoặc vào lúc).</p>`],
['Giới từ với số liệu',`<div class="ex">rose <b>by</b> 10% (mức thay đổi) / rose <b>to</b> 50% (mức đạt được) / stood <b>at</b> 40% / a rise <b>of</b> 10% / a rise <b>in</b> sales</div>`],
['Collocation cần nhớ',`<p>responsible for, depend on, contribute to, result in, lead to, impact on, interested in, aware of, access to, solution to.</p>`]],
x:[[`"Unemployment fell ___ 8% ___ 5%."`,`from / to|by / at|in / on`,0,``],[`"A rise ___ crime rates."`,`of|in|at`,1,``],[`"This could lead ___ serious problems."`,`for|to|in`,1,``]]},
{s:[['Liên từ kết hợp (FANBOYS)',`<p>for, and, nor, but, or, yet, so — nối hai mệnh đề ngang hàng, thường có dấu phẩy trước.</p>`],
['Liên từ phụ thuộc',`<p>because, although, while, whereas, if, unless, since, so that, even though. Mệnh đề phụ đứng đầu câu → dấu phẩy.</p><div class="ex"><b>Although</b> tourism brings income, it can harm local culture.</div>`],
['Phân biệt với giới từ',`<p><b>because / although</b> + mệnh đề; <b>because of / despite</b> + danh từ/V-ing.</p><div class="ex">✗ Despite it was raining → ✓ <b>Despite the rain</b> / <b>Although it was raining</b></div>`]],
x:[[`"___ the high cost, many people still buy cars."`,`Although|Despite|Because`,1,``],[`"He failed ___ he did not prepare."`,`because|because of|despite`,0,``],[`"Cities are crowded, ___ villages are emptying."`,`whereas|despite|because of`,0,``]]}
];

T.tense = [
{s:[['Động từ trong tiếng Anh',`<p>Mỗi động từ có các dạng: nguyên mẫu (go), quá khứ (went), quá khứ phân từ (gone), V-ing (going), ngôi 3 số ít (goes). Thì = thời gian (hiện tại/quá khứ) + thể (đơn, tiếp diễn, hoàn thành).</p>`],
['Động từ trạng thái',`<p>know, believe, belong, own, prefer, seem, understand… thường không chia tiếp diễn.</p><div class="ex">✗ I am knowing → ✓ I <b>know</b></div>`],
['Ngoại động / nội động',`<p>Ngoại động từ cần tân ngữ (raise prices); nội động từ thì không (prices rose). Lỗi phổ biến: <i>✗ The figure was risen.</i></p>`]],
x:[[`Chọn câu đúng:`,`The price was risen.|The price rose.|The price rised.`,1,``],[`"I ___ this answer is correct."`,`am believing|believe`,1,``]]},
{s:[['Hiện tại đơn',`<p>Thói quen, sự thật, lịch trình. <i>Water <b>boils</b> at 100°C. The train <b>leaves</b> at 8.</i> Speaking Part 1 dùng nhiều nhất.</p>`],
['Hiện tại tiếp diễn',`<p>Đang xảy ra, tạm thời, xu hướng đang diễn ra: <i>More people <b>are working</b> from home these days.</i></p>`],
['Ứng dụng IELTS',`<div class="ex">Part 1 – "What do you do?" → I <b>work</b> as a designer, but at the moment I'<b>m studying</b> for a master's degree.</div><p>Task 1 dùng hiện tại đơn để mô tả biểu đồ: <i>The chart <b>shows</b>…</i></p>`],
['Lỗi thường gặp',`<p>Quên -s ngôi 3 số ít: <i>✗ My sister work → ✓ works</i>. Đọc đúng âm đuôi -s (xem phần Phát âm).</p>`]],
x:[[`"Nowadays, more young people ___ online."`,`shop|are shopping|shopped`,1,`xu hướng đang diễn ra.`],[`"The diagram ___ how glass is recycled."`,`is showing|shows`,1,``],[`"She usually ___ to work by bus."`,`go|goes|is going`,1,``]]},
{s:[['Quá khứ đơn',`<p>Hành động đã kết thúc tại thời điểm xác định trong quá khứ (yesterday, in 2010, ago). Task 1 với năm đã qua: <i>Sales <b>peaked</b> in 2015.</i></p>`],
['Quá khứ tiếp diễn',`<p>Đang xảy ra tại một thời điểm trong quá khứ hoặc bị một hành động khác cắt ngang: <i>I <b>was walking</b> home when it started to rain.</i></p>`],
['Speaking Part 2',`<p>Phần lớn đề "Describe a time…" kể chuyện quá khứ: dùng quá khứ đơn làm khung, tiếp diễn làm bối cảnh, quá khứ hoàn thành cho sự việc xảy ra trước.</p>`],
['Động từ bất quy tắc hay sai',`<p>rise–rose–risen, fall–fell–fallen, grow–grew–grown, lead–led–led, spend–spent, choose–chose–chosen.</p>`]],
x:[[`"In 2005, the figure ___ to 30%."`,`rised|rose|has risen`,1,``],[`"While I ___ TV, the power went off."`,`watched|was watching`,1,``],[`"Quá khứ phân từ của grow:"`,`growed|grew|grown`,2,``]]},
{s:[['Cách dùng',`<p>have/has + V3. Hành động bắt đầu trong quá khứ và kéo dài đến hiện tại, hoặc kinh nghiệm không rõ thời điểm, hoặc kết quả còn ảnh hưởng.</p><div class="ex">I <b>have lived</b> here <b>for</b> ten years / <b>since</b> 2016.<br>Have you ever <b>been</b> abroad?</div>`],
['Hiện tại hoàn thành tiếp diễn',`<p>Nhấn mạnh quá trình: <i>I've been learning English for three years.</i></p>`],
['Phân biệt với quá khứ đơn',`<p>Có mốc thời gian đã kết thúc → quá khứ đơn. <i>✗ I have visited Hue last year → ✓ I visited Hue last year.</i> Task 2: <i>Technology <b>has changed</b> the way we work.</i></p>`]],
x:[[`"I ___ to Japan twice."`,`went|have been|have gone`,1,`kinh nghiệm, không thời điểm.`],[`"She ___ here since 2019."`,`works|has worked|worked`,1,``],[`"I ___ him yesterday."`,`have seen|saw`,1,``]]},
{s:[['Cách dùng',`<p>had + V3: hành động xảy ra trước một hành động/mốc khác trong quá khứ. <i>By the time I arrived, the film <b>had started</b>.</i></p>`],
['Task 1',`<p>"By + mốc quá khứ": <i>By 2010, the number <b>had doubled</b>.</i></p>`]],
x:[[`"When we got there, the shop ___."`,`closed|had closed|has closed`,1,``],[`"By 1990, the population ___ 10 million."`,`had reached|has reached`,0,``]]},
{s:[['Các cách nói tương lai',`<p><b>will</b>: dự đoán, quyết định tức thì. <b>be going to</b>: kế hoạch, dự đoán có bằng chứng. <b>hiện tại tiếp diễn</b>: lịch hẹn. <b>will be V-ing</b>: đang xảy ra lúc tương lai. <b>will have V3</b>: hoàn thành trước mốc tương lai.</p>`],
['Task 1 dự báo',`<div class="ex">The figure <b>is projected/expected/predicted to</b> reach 60% by 2040.<br>It <b>is estimated that</b> sales <b>will have doubled</b> by 2030.</div>`]],
x:[[`"Look at those clouds. It ___ rain."`,`will|is going to`,1,``],[`"By 2050, the population ___ ."`,`will have doubled|will double by itself|doubles`,0,``]]},
{s:[['Modal verbs',`<p>can/could (khả năng), may/might (có thể), must/have to (bắt buộc), should/ought to (lời khuyên), need not (không cần).</p>`],
['Hedging trong Task 2',`<p>Dùng modal để tránh khẳng định tuyệt đối — dấu hiệu văn học thuật: <i>This policy <b>could</b> reduce traffic. Stricter laws <b>might</b> deter offenders.</i></p>`],
['Modal + have V3',`<p>should have done (đáng lẽ), might have done (có lẽ đã), must have done (chắc hẳn đã).</p>`]],
x:[[`"Governments ___ invest more in public transport." (lời khuyên)`,`should|must have|might have`,0,``],[`"He ___ forgotten—he's never late."`,`must have|should|can`,0,``]]},
{s:[['To-V hay V-ing',`<p>+ to V: want, decide, hope, plan, afford, refuse, manage. + V-ing: enjoy, avoid, consider, suggest, mind, finish, deny. Cả hai (nghĩa khác): remember, stop, try, forget.</p><div class="ex">I stopped <b>smoking</b> (bỏ hút) / I stopped <b>to smoke</b> (dừng lại để hút)</div>`],
['Sau giới từ',`<p>Luôn V-ing: <i>interested in <b>learning</b>, look forward to <b>meeting</b>, be used to <b>living</b>.</i></p>`]],
x:[[`"I'm looking forward to ___ you."`,`see|seeing`,1,``],[`"They decided ___ the project."`,`cancelling|to cancel`,1,``],[`"I enjoy ___ new places."`,`visiting|to visit`,0,``]]},
{s:[['Phrasal verbs',`<p>Động từ + tiểu từ (up, out, off…) tạo nghĩa mới. Dùng tự nhiên trong Speaking; trong Writing nên thay bằng từ trang trọng hơn khi cần.</p><table><tr><th>Phrasal verb</th><th>Nghĩa</th><th>Trang trọng</th></tr><tr><td>cut down on</td><td>cắt giảm</td><td>reduce</td></tr><tr><td>look into</td><td>xem xét</td><td>investigate</td></tr><tr><td>set up</td><td>thành lập</td><td>establish</td></tr><tr><td>bring up</td><td>nuôi dạy</td><td>raise</td></tr><tr><td>carry out</td><td>tiến hành</td><td>conduct</td></tr><tr><td>give up</td><td>từ bỏ</td><td>abandon</td></tr></table>`]],
x:[[`"Scientists ___ an experiment." (trang trọng)`,`carried out|conducted|both are correct`,2,``],[`"I'm trying to cut down ___ sugar."`,`in|on|off`,1,``]]}
];

T.clause = [
{s:[['Mệnh đề & câu',`<p>Mệnh đề có chủ ngữ + động từ chia. Câu đơn (1 mệnh đề), ghép (2 mệnh đề độc lập), phức (có mệnh đề phụ). Band 7+ cần dùng linh hoạt câu phức — tiêu chí <i>Grammatical Range</i>.</p>`],
['Lỗi câu cụt & câu nối dài',`<div class="ex">✗ Because many people drive. (fragment)<br>✗ Cities are crowded, people move there anyway. (comma splice)<br>✓ Cities are crowded, <b>but</b> people move there anyway.</div>`]],
x:[[`Câu nào là câu hoàn chỉnh?`,`Although prices rose.|Although prices rose, demand stayed high.|Prices rose, demand stayed high.`,1,``]]},
{s:[['Who, which, that, whose, where, when',`<p><b>who</b> người, <b>which</b> vật, <b>that</b> người/vật (chỉ trong mệnh đề xác định), <b>whose</b> sở hữu, <b>where</b> nơi chốn, <b>when</b> thời gian.</p>`],
['Xác định vs không xác định',`<div class="ex">Students <b>who study abroad</b> become independent. (xác định – không phẩy)<br>Hanoi, <b>which is the capital</b>, has many lakes. (bổ sung – có phẩy, không dùng that)</div>`],
['Rút gọn',`<p>Bỏ đại từ + be: <i>people <b>living</b> in cities</i>, <i>the data <b>collected</b> in 2020</i>.</p>`]],
x:[[`"Hanoi, ___ is the capital, is old."`,`that|which|who`,1,``],[`"A person ___ car was stolen."`,`who|whose|which`,1,``],[`Rút gọn: "people who live in cities"`,`people lived in cities|people living in cities`,1,``]]},
{s:[['Loại 0, 1, 2, 3',`<table><tr><th>Loại</th><th>Cấu trúc</th><th>Dùng khi</th></tr><tr><td>0</td><td>If + hiện tại, hiện tại</td><td>sự thật</td></tr><tr><td>1</td><td>If + hiện tại, will V</td><td>có thể xảy ra</td></tr><tr><td>2</td><td>If + quá khứ, would V</td><td>giả định hiện tại</td></tr><tr><td>3</td><td>If + had V3, would have V3</td><td>giả định quá khứ</td></tr></table>`],
['Nâng cao',`<p>Hỗn hợp: <i>If I had studied harder, I would be a doctor now.</i> Đảo ngữ: <i><b>Were</b> governments to ban cars…, <b>Had</b> I known…</i> <b>Unless</b> = if not. <b>Provided that / as long as</b>.</p>`]],
x:[[`"If I ___ rich, I would travel the world."`,`am|were|had been`,1,``],[`"If it rains, we ___ stay home."`,`would|will|would have`,1,``],[`"___ I known, I would have helped."`,`If|Had|Were`,1,``]]},
{s:[['Lùi thì',`<p>Hiện tại → quá khứ, quá khứ → quá khứ hoàn thành, will → would, can → could. Đổi trạng từ: now → then, today → that day, here → there.</p><div class="ex">"I am tired." → She said (that) she <b>was</b> tired.</div>`],
['Câu hỏi gián tiếp',`<p>Không đảo trợ động từ: <i>Can you tell me where <b>the station is</b>?</i> (✗ where is the station). Rất hữu ích khi xin làm rõ trong Speaking.</p>`]],
x:[[`"Could you tell me what time ___?"`,`does it start|it starts`,1,``],[`He said, "I will come." → He said he ___ come.`,`will|would`,1,``]]},
{s:[['Cấu trúc',`<p>be + V3. Dùng khi tác nhân không quan trọng/không rõ, hoặc văn phong khoa học. Bắt buộc trong Task 1 Process.</p><div class="ex">The leaves <b>are picked</b>, then they <b>are dried</b> in the sun.</div>`],
['Bị động khách quan',`<p><i>It is believed/argued/estimated that…</i> ; <i>X is said to be…</i> — dùng tốt trong Task 2.</p>`],
['Lỗi thường gặp',`<p>Nội động từ không có bị động: ✗ <i>was happened, was risen</i>.</p>`]],
x:[[`Process: "The clay ___ into shape."`,`moulds|is moulded|is moulding`,1,``],[`"It ___ that the economy will grow."`,`expects|is expected`,1,``],[`Câu đúng:`,`The accident was happened.|The accident happened.`,1,``]]}
];

T.gw = [
{s:[['Cấu trúc bài viết',`<p>Mở bài → thân bài (mỗi đoạn 1 ý chính + giải thích + ví dụ) → kết bài. Mỗi đoạn mở bằng <b>câu chủ đề</b>.</p>`],
['Các kiểu tổ chức',`<p><b>Theo trình tự thời gian</b> (Task 1 line graph, process), <b>so sánh – đối chiếu</b> (comparative charts, map), <b>nguyên nhân – kết quả</b>, <b>vấn đề – giải pháp</b>, <b>chung → riêng</b>.</p>`]],
x:[[`Task 1 Process nên tổ chức theo:`,`nguyên nhân – kết quả|trình tự các bước|ý kiến cá nhân`,1,``]]},
{s:[['Ba nhóm công cụ liên kết',`<table><tr><th>Loại</th><th>Ví dụ</th><th>Dấu câu</th></tr><tr><td>Liên từ</td><td>and, but, because, although</td><td>trong câu</td></tr><tr><td>Trạng từ liên kết</td><td>However, Moreover, Therefore, Consequently</td><td>đầu câu + phẩy</td></tr><tr><td>Cụm giới từ</td><td>In addition to, Due to, Despite, As a result of</td><td>+ danh từ</td></tr></table>`],
['Cảnh báo',`<p>Lạm dụng từ nối máy móc (Firstly, Secondly, Moreover ở mọi câu) bị trừ điểm Coherence. Liên kết tốt còn đến từ đại từ, từ đồng nghĩa và "this + noun".</p>`]],
x:[[`"Prices rose. ___, demand fell."`,`Although|Consequently|Because`,1,``],[`"___ the cost, the project went ahead."`,`However|Despite|Although`,1,``]]},
{s:[['Thể hiện quan điểm',`<p>Động từ: <i>argue, claim, suggest, maintain</i>. Trạng từ: <i>arguably, undoubtedly, clearly, admittedly</i>. Tính từ: <i>it is essential/undeniable that…</i></p>`],
['Hedging & boosting',`<p>Giảm nhẹ: <i>tend to, may, it seems that, to some extent</i>. Tăng mạnh: <i>clearly, certainly, there is no doubt that</i>. Task 2 cần lập trường rõ xuyên suốt bài.</p>`]],
x:[[`Cách nào thể hiện ý kiến thận trọng nhất?`,`This will certainly fail.|This may, to some extent, fail.|This fails.`,1,``]]},
{s:[['Cặp động từ dễ nhầm',`<table><tr><th>Cặp</th><th>Phân biệt</th></tr><tr><td>raise / rise</td><td>raise sth (ngoại) / sth rises (nội)</td></tr><tr><td>affect / effect</td><td>affect (v) / effect (n)</td></tr><tr><td>lie / lay</td><td>lie (nằm) / lay sth (đặt)</td></tr><tr><td>lend / borrow</td><td>cho mượn / mượn</td></tr><tr><td>say / tell</td><td>say sth / tell sb sth</td></tr><tr><td>prevent / avoid</td><td>prevent sb from V-ing / avoid V-ing</td></tr></table>`]],
x:[[`"Stress can ___ your health."`,`effect|affect`,1,``],[`"The government ___ taxes."`,`rose|raised`,1,``],[`"Can you ___ me your pen?"`,`borrow|lend`,1,``]]},
{s:[['Danh từ hóa',`<p>Biến động từ/tính từ thành danh từ giúp câu trang trọng, cô đọng — đặc trưng văn học thuật.</p><div class="ex">People consume more energy, so emissions increase.<br>→ <b>Higher energy consumption leads to an increase in emissions.</b></div>`],
['Hậu tố',`<p>develop → development, decide → decision, fail → failure, able → ability, important → importance, grow → growth.</p>`]],
x:[[`Danh từ của "analyse":`,`analysation|analysis|analyse`,1,``],[`Danh từ của "fail":`,`failness|failure|failment`,1,``]]},
{s:[['Danh từ dễ nhầm',`<table><tr><th>Cặp</th><th>Phân biệt</th></tr><tr><td>economy / economics</td><td>nền kinh tế / môn kinh tế học</td></tr><tr><td>job / work</td><td>đếm được / không đếm được</td></tr><tr><td>advice / advise</td><td>n / v</td></tr><tr><td>practice / practise (BrE)</td><td>n / v</td></tr><tr><td>percent / percentage</td><td>sau số / không có số</td></tr><tr><td>people / peoples</td><td>người / các dân tộc</td></tr></table>`]],
x:[[`"The ___ of students rose to 40%."`,`percent|percentage`,1,``],[`"I'm looking for ___."`,`a work|a job`,1,``]]},
{s:[['Dấu câu thiết yếu',`<p><b>Dấu phẩy</b>: sau trạng ngữ/từ nối đầu câu, trước FANBOYS nối hai mệnh đề, trong mệnh đề quan hệ không xác định. <b>Chấm phẩy</b>: nối hai mệnh đề độc lập liên quan (…; however, …). <b>Dấu hai chấm</b>: trước danh sách/giải thích. <b>Apostrophe</b>: sở hữu (the country's), không dùng rút gọn trong Writing.</p>`],
['Lỗi phổ biến',`<div class="ex">✗ However the plan failed. → ✓ However, the plan failed.<br>✗ It's population → ✓ Its population<br>✗ don't, can't → ✓ do not, cannot (Writing)</div>`]],
x:[[`Câu đúng dấu câu:`,`The plan was cheap however it failed.|The plan was cheap; however, it failed.`,1,``],[`"The city and ___ population"`,`it's|its`,1,``]]},
{s:[['Từ hay viết sai trong IELTS',`<p>accommodation, government, environment, necessary, beginning, separate, definitely, receive, believe, occurred, business, Wednesday, February, restaurant, library, achievement, independent, recommend, opportunity, committee.</p>`],
['Anh–Anh vs Anh–Mỹ',`<p>Đều được chấp nhận nhưng nên nhất quán: colour/color, organise/organize, centre/center, programme/program, travelling/traveling.</p>`],
['Mẹo',`<p>Listening: sai chính tả = sai câu. Hãy luyện module "Luyện nghe chính tả từ vựng" ở Phần 2.</p>`]],
x:[[`Viết đúng:`,`accomodation|accommodation|acommodation`,1,``],[`Viết đúng:`,`goverment|government|govermant`,1,``],[`Viết đúng:`,`neccessary|necessary|necesary`,1,``]]}
];
}
