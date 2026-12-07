/* Mở rộng từ vựng: thêm từ + collocation cho mỗi chủ đề. */
{
const T = window.T;
const add = (arr, i, s, col) => { const w = s.trim().split('\n').map(x => x.trim().split('|')); arr[i].words.push(...w); if (col) arr[i].col = col.trim().split('\n').map(x => x.trim().split('|')); };

add(T.vocab,0,`adolescence|n|tuổi vị thành niên|Adolescence is a period of rapid change.
generation gap|n|khoảng cách thế hệ|The generation gap shows in attitudes to technology.
single-parent family|n|gia đình đơn thân|Single-parent families often need extra support.
discipline|n/v|kỷ luật; rèn kỷ luật|Consistent discipline helps children feel secure.
childcare|n|việc chăm sóc trẻ|The cost of childcare keeps many mothers at home.
upbringing|n|sự giáo dục trong gia đình|Her upbringing taught her to value hard work.
socialise|v|hòa nhập, giao tiếp xã hội|Nursery helps toddlers learn to socialise.
milestone|n|cột mốc phát triển|Walking is an important developmental milestone.
attachment|n|sự gắn bó|Secure attachment in infancy supports later wellbeing.
interpersonal|adj|giữa các cá nhân|Teamwork requires strong interpersonal skills.
compromise|n/v|thỏa hiệp|Healthy relationships depend on compromise.
estranged|adj|bị ghẻ lạnh, không còn liên lạc|He has been estranged from his brother for years.`,`raise / bring up children|nuôi dạy con cái
a close-knit family|gia đình gắn bó
form a bond with|tạo sự gắn kết với
set a good example|làm gương tốt
have a lasting impact on|có ảnh hưởng lâu dài đến
spend quality time with|dành thời gian chất lượng cho`);
add(T.vocab,1,`memory retention|n|khả năng ghi nhớ|Sleep improves memory retention.
neuron|n|tế bào thần kinh|Neurons transmit signals through the brain.
intuition|n|trực giác|Experienced doctors often rely on intuition.
stamina|n|sức bền|Running builds stamina.
coordination|n|sự phối hợp|Dancing improves hand-eye coordination.
introvert|n|người hướng nội|Introverts recharge by spending time alone.
extrovert|n|người hướng ngoại|Extroverts enjoy busy social settings.
temperament|n|tính khí|The twins have very different temperaments.
concentration|n|sự tập trung|Noise reduces concentration.
burnout|n|kiệt sức vì công việc|Long hours led to burnout.
therapeutic|adj|có tác dụng chữa lành|Gardening can be therapeutic.
self-esteem|n|lòng tự trọng|Praise can boost a child's self-esteem.`,`boost brain power|tăng cường trí não
suffer from stress|bị căng thẳng
a sharp mind|đầu óc nhạy bén
mental health problems|các vấn đề sức khỏe tinh thần
keep your mind active|giữ đầu óc hoạt động
physical and mental well-being|sức khỏe thể chất và tinh thần`);
add(T.vocab,2,`processed food|n|thực phẩm chế biến sẵn|Processed food often contains hidden sugar.
calorie|n|ca-lo|Sugary drinks are full of empty calories.
cardiovascular|adj|tim mạch|Swimming is good cardiovascular exercise.
malnutrition|n|suy dinh dưỡng|Malnutrition remains a problem in poor regions.
wholegrain|adj|nguyên cám|Wholegrain bread contains more fibre.
fitness|n|thể lực|Fitness apps track your daily steps.
metabolism|n|sự trao đổi chất|Metabolism slows with age.
nutritious|adj|bổ dưỡng|School meals should be nutritious.
vegan|n/adj|người ăn thuần chay|Vegan diets exclude all animal products.
deficiency|n|sự thiếu hụt|Vitamin D deficiency is common in winter.
well-being|n|sức khỏe, hạnh phúc|Exercise improves overall well-being.
portion size|n|khẩu phần|Portion sizes have grown over the decades.`,`follow a healthy diet|ăn theo chế độ lành mạnh
cut down on sugar|giảm đường
stay in shape|giữ dáng
a sedentary lifestyle|lối sống ít vận động
take regular exercise|tập thể dục đều đặn
health risks|nguy cơ sức khỏe`);
add(T.vocab,3,`hobby|n|sở thích|Photography became her hobby.
leisure activity|n|hoạt động giải trí|Hiking is a popular leisure activity.
downtime|n|thời gian nghỉ ngơi|Everyone needs some downtime.
spontaneous|adj|tự phát, ngẫu hứng|We took a spontaneous trip to the coast.
fulfilling|adj|mang lại sự thỏa mãn|Volunteering is a fulfilling experience.
lifestyle|n|lối sống|City lifestyles are fast-paced.
hectic|adj|bận rộn, náo nhiệt|My schedule is hectic this month.
outdoor pursuits|n|hoạt động ngoài trời|Outdoor pursuits like camping are growing in popularity.
amateur|adj/n|nghiệp dư|He plays in an amateur football team.
socialise|v|giao lưu|I socialise with colleagues after work.
indulge in|v|tận hưởng, cho phép mình|I indulge in a long bath on Sundays.
recharge one's batteries|idiom|nạp lại năng lượng|A weekend away helps me recharge my batteries.`,`have time on my hands|có nhiều thời gian rảnh
kill time|giết thời gian
a fast-paced lifestyle|lối sống nhịp độ nhanh
take up a hobby|bắt đầu một sở thích
let off steam|xả stress
a healthy work-life balance|cân bằng công việc – cuộc sống`);
add(T.vocab,4,`academic performance|n|kết quả học tập|Sleep affects academic performance.
critical thinking|n|tư duy phản biện|Universities should develop critical thinking.
distance learning|n|học từ xa|Distance learning suits working adults.
scholarship|n|học bổng|She won a scholarship to study in Australia.
tuition fees|n|học phí|Tuition fees have risen sharply.
peer review|n|bình duyệt đồng cấp|The paper passed peer review.
qualitative|adj|định tính|Interviews provide qualitative data.
quantitative|adj|định lượng|Surveys produce quantitative data.
literacy|n|khả năng đọc viết|Adult literacy rates have improved.
compulsory|adj|bắt buộc|Education is compulsory until 15.
extracurricular|adj|ngoại khóa|Extracurricular activities build soft skills.
graduate|n/v|người tốt nghiệp; tốt nghiệp|Graduates face a competitive job market.
lifelong learning|n|học tập suốt đời|Technology makes lifelong learning essential.
assessment|n|sự đánh giá|Continuous assessment reduces exam stress.
findings|n|kết quả nghiên cứu|The findings were published in a journal.`,`conduct research|tiến hành nghiên cứu
gain a qualification|đạt bằng cấp
drop out of school|bỏ học
a well-rounded education|nền giáo dục toàn diện
academic achievement|thành tích học tập
meet a deadline|kịp hạn chót`);
add(T.vocab,5,`accent|n|giọng (vùng miền)|She speaks with a northern accent.
vocabulary|n|vốn từ|Reading widely expands your vocabulary.
pronunciation|n|cách phát âm|Pronunciation is hard to change after childhood.
lingua franca|n|ngôn ngữ chung|English is a global lingua franca.
native speaker|n|người bản ngữ|Native speakers often speak quickly.
translation|n|bản dịch|Machine translation is improving fast.
slang|n|tiếng lóng|Teenagers use a lot of slang.
etymology|n|từ nguyên học|The etymology of the word is Latin.
immersion|n|học bằng cách đắm mình|Immersion is the fastest way to learn.
articulate|adj/v|lưu loát; diễn đạt rõ|She is an articulate speaker.
miscommunication|n|hiểu lầm khi giao tiếp|Miscommunication caused the delay.
non-verbal communication|n|giao tiếp phi ngôn ngữ|Gestures are a form of non-verbal communication.`,`pick up a language|học lỏm một ngôn ngữ
have a good command of|thành thạo
a working knowledge of|hiểu biết đủ dùng
lose a language|mất dần một ngôn ngữ
language barrier|rào cản ngôn ngữ
speak fluently|nói lưu loát`);
add(T.vocab,6,`package holiday|n|tour trọn gói|Package holidays include flights and hotels.
backpacking|n|du lịch bụi|Backpacking is popular with students.
tourist trap|n|nơi bẫy du khách|The old market has become a tourist trap.
breathtaking|adj|ngoạn mục|The view from the summit was breathtaking.
hospitality|n|sự hiếu khách; ngành dịch vụ khách sạn|Vietnamese hospitality impressed the visitors.
overtourism|n|quá tải du lịch|Venice suffers from overtourism.
sightseeing|n|tham quan|We spent the day sightseeing.
budget airline|n|hãng bay giá rẻ|Budget airlines made travel cheaper.
cultural exchange|n|giao lưu văn hóa|Tourism encourages cultural exchange.
picturesque|adj|đẹp như tranh|It's a picturesque fishing village.
homestay|n|ở nhà dân|We stayed in a homestay in Sa Pa.
souvenir|n|quà lưu niệm|I bought a souvenir for my mother.`,`go on a trip|đi một chuyến
broaden your horizons|mở rộng tầm nhìn
travel on a shoestring|đi du lịch tiết kiệm
a once-in-a-lifetime experience|trải nghiệm có một không hai
explore the local culture|khám phá văn hóa địa phương
boost tourism|thúc đẩy du lịch`);
add(T.vocab,7,`historian|n|nhà sử học|Historians disagree about the date.
medieval|adj|thời trung cổ|The castle is medieval.
dynasty|n|triều đại|The Ly dynasty moved the capital to Thang Long.
colonial|adj|thuộc địa|The city has colonial architecture.
civilisation|n|nền văn minh|Ancient civilisations developed writing.
preserve|v|bảo tồn|We must preserve historic sites.
restoration|n|sự trùng tu|The temple's restoration took ten years.
in retrospect|phrase|nhìn lại|In retrospect, it was a turning point.
punctual|adj|đúng giờ|Germans are known for being punctual.
time-consuming|adj|tốn thời gian|Research is time-consuming.
nostalgic|adj|hoài niệm|Old songs make me nostalgic.
landmark|adj/n|mang tính bước ngoặt; địa danh|It was a landmark decision.`,`a turning point in history|bước ngoặt lịch sử
learn from the past|học từ quá khứ
historical significance|ý nghĩa lịch sử
pass down from generation to generation|truyền từ đời này sang đời khác
time flies|thời gian trôi nhanh
make the most of your time|tận dụng thời gian`);
add(T.vocab,8,`irrigation|n|thủy lợi, tưới tiêu|Irrigation allows farming in dry areas.
harvest|n/v|vụ thu hoạch; thu hoạch|The rice harvest begins in October.
organic farming|n|nông nghiệp hữu cơ|Organic farming avoids synthetic chemicals.
genetically modified|adj|biến đổi gen|Genetically modified crops resist pests.
soil erosion|n|xói mòn đất|Trees prevent soil erosion.
predator|n|kẻ săn mồi|Owls are natural predators of mice.
native species|n|loài bản địa|Native species are threatened by invaders.
extinct|adj|tuyệt chủng|The dodo became extinct in the 17th century.
food security|n|an ninh lương thực|Climate change threatens food security.
monoculture|n|độc canh|Monoculture reduces biodiversity.
vegetation|n|thảm thực vật|Dense vegetation covers the hills.
fertile|adj|màu mỡ|The delta has fertile soil.`,`grow crops|trồng trọt
raise livestock|chăn nuôi
protect endangered species|bảo vệ loài nguy cấp
the food chain|chuỗi thức ăn
on the brink of extinction|bên bờ tuyệt chủng
natural habitat|môi trường sống tự nhiên`);
add(T.vocab,9,`solar system|n|hệ mặt trời|There are eight planets in the solar system.
asteroid|n|tiểu hành tinh|An asteroid may have killed the dinosaurs.
launch|n/v|phóng|The rocket launch was delayed.
mission|n|sứ mệnh|The mission will study Jupiter's moons.
extraterrestrial|adj|ngoài Trái Đất|Scientists search for extraterrestrial life.
space debris|n|rác vũ trụ|Space debris threatens satellites.
habitable|adj|có thể sinh sống|Few planets are habitable.
lunar|adj|thuộc mặt trăng|A lunar eclipse happened last night.
observatory|n|đài thiên văn|The observatory is on a mountain top.
light year|n|năm ánh sáng|The star is ten light years away.
commercial spaceflight|n|bay vào vũ trụ thương mại|Commercial spaceflight is still very expensive.
colonise|v|định cư, chiếm làm thuộc địa|Some want to colonise Mars.`,`explore outer space|khám phá vũ trụ
launch a satellite|phóng vệ tinh
a manned mission|sứ mệnh có người lái
space race|cuộc đua không gian
the vastness of space|sự bao la của vũ trụ
a waste of resources|lãng phí tài nguyên`);
add(T.vocab,10,`streamline|v|tinh gọn|The new design streamlines production.
durable|adj|bền|The bag is made of durable fabric.
inventor|n|nhà phát minh|The inventor sold the idea to a big firm.
sleek|adj|thanh lịch, bóng bẩy|The phone has a sleek design.
practicality|n|tính thực dụng|Buyers value practicality over looks.
mass production|n|sản xuất hàng loạt|Mass production lowered prices.
trial and error|n|thử và sai|The design improved through trial and error.
revolutionise|v|cách mạng hóa|The smartphone revolutionised communication.
sustainable design|n|thiết kế bền vững|Sustainable design uses recycled materials.
blueprint|n|bản thiết kế|The architect showed us the blueprint.
intuitive|adj|trực quan, dễ hiểu|The app has an intuitive layout.
obsolete|adj|lỗi thời|New models make old ones obsolete.`,`come up with an idea|nghĩ ra ý tưởng
a groundbreaking invention|phát minh mang tính đột phá
form and function|hình thức và công năng
bring a product to market|đưa sản phẩm ra thị trường
state-of-the-art technology|công nghệ hiện đại nhất
push the boundaries|vượt qua giới hạn`);
add(T.vocab,11,`algorithm|n|thuật toán|Social media algorithms decide what we see.
cloud computing|n|điện toán đám mây|Cloud computing reduces IT costs.
wearable|adj/n|thiết bị đeo|Wearables track sleep and heart rate.
virtual reality|n|thực tế ảo|Virtual reality is used in training pilots.
tech-savvy|adj|thành thạo công nghệ|Young people are generally tech-savvy.
user interface|n|giao diện người dùng|A clean user interface improves usability.
hacker|n|tin tặc|Hackers stole millions of passwords.
gadget|n|thiết bị công nghệ nhỏ|He loves the latest gadgets.
connectivity|n|khả năng kết nối|Rural areas lack good connectivity.
digital divide|n|khoảng cách số|The digital divide affects poorer families.
upgrade|n/v|nâng cấp|I need to upgrade my laptop.
addictive|adj|gây nghiện|Some apps are designed to be addictive.`,`keep up with technology|theo kịp công nghệ
technological advances|tiến bộ công nghệ
rely heavily on|phụ thuộc nhiều vào
be glued to the screen|dán mắt vào màn hình
cutting-edge technology|công nghệ tiên tiến
privacy concerns|lo ngại về quyền riêng tư`);
add(T.vocab,12,`emerging economy|n|nền kinh tế mới nổi|Vietnam is an emerging economy.
foreign investment|n|đầu tư nước ngoài|Foreign investment created new jobs.
cultural identity|n|bản sắc văn hóa|Globalisation can weaken cultural identity.
supply chain|n|chuỗi cung ứng|The pandemic disrupted global supply chains.
brain drain|n|chảy máu chất xám|Brain drain hurts developing countries.
standardisation|n|tiêu chuẩn hóa|Standardisation makes trade easier.
protectionism|n|chủ nghĩa bảo hộ|Protectionism raises prices for consumers.
cosmopolitan|adj|mang tính quốc tế|Singapore is a cosmopolitan city.
interconnected|adj|liên kết với nhau|Economies are deeply interconnected.
westernisation|n|phương Tây hóa|Some fear the westernisation of local culture.
expatriate|n|người sống ở nước ngoài|Many expatriates work in tech.
fair trade|n|thương mại công bằng|Fair trade coffee pays farmers more.`,`break down barriers|phá bỏ rào cản
a global marketplace|thị trường toàn cầu
lose traditional values|mất giá trị truyền thống
promote international cooperation|thúc đẩy hợp tác quốc tế
the free flow of goods|dòng hàng hóa tự do
local businesses struggle to compete|doanh nghiệp địa phương khó cạnh tranh`);
add(T.vocab,13,`metropolis|n|đô thị lớn|Ho Chi Minh City is a busy metropolis.
commute|n/v|quãng đường đi làm; đi làm|My commute takes an hour.
suburb|n|ngoại ô|Families move to the suburbs for space.
gentrification|n|quá trình "quý tộc hóa" khu dân cư|Gentrification pushes out poorer residents.
density|n|mật độ|Population density is very high in Hanoi.
public transport|n|giao thông công cộng|Public transport reduces congestion.
housing shortage|n|thiếu nhà ở|There is a severe housing shortage.
skyline|n|đường chân trời (nhà cao tầng)|The city's skyline changed rapidly.
pedestrianise|v|biến thành phố đi bộ|The old quarter was partly pedestrianised.
urban planning|n|quy hoạch đô thị|Good urban planning includes parks.
smart city|n|thành phố thông minh|Smart cities use data to manage traffic.
air quality|n|chất lượng không khí|Air quality is poor in winter.
noise pollution|n|ô nhiễm tiếng ồn|Noise pollution affects sleep.
affordable housing|n|nhà ở giá phải chăng|The government promised more affordable housing.
liveable|adj|đáng sống|Vienna is ranked among the most liveable cities.`,`move to the city|chuyển ra thành phố
the cost of living|chi phí sinh hoạt
ease traffic congestion|giảm ùn tắc
build infrastructure|xây dựng hạ tầng
the hustle and bustle of city life|sự hối hả của cuộc sống đô thị
a sense of community|ý thức cộng đồng`);
add(T.vocab,14,`stakeholder|n|bên liên quan|The plan was discussed with all stakeholders.
competitor|n|đối thủ cạnh tranh|Our main competitor cut prices.
loss|n|khoản lỗ|The firm reported a loss this year.
investment|n|khoản đầu tư|The project needs a large investment.
brand loyalty|n|lòng trung thành với thương hiệu|Apple enjoys strong brand loyalty.
supplier|n|nhà cung cấp|We changed suppliers to cut costs.
negotiate|v|đàm phán|They negotiated a better deal.
workforce|n|lực lượng lao động|The workforce is ageing.
headquarters|n|trụ sở chính|The headquarters is in Seoul.
bankrupt|adj|phá sản|The company went bankrupt in 2020.
e-commerce|n|thương mại điện tử|E-commerce is growing fast in Vietnam.
target market|n|thị trường mục tiêu|Young adults are our target market.`,`run a business|điều hành doanh nghiệp
make a profit|có lãi
go out of business|đóng cửa, phá sản
launch a product|ra mắt sản phẩm
a competitive market|thị trường cạnh tranh
increase productivity|tăng năng suất`);
add(T.vocab,15,`gallery|n|phòng trưng bày|The gallery is free to visit.
artistic|adj|có tính nghệ thuật|She comes from an artistic family.
portrait|n|chân dung|The portrait hangs in the museum.
landscape|n|tranh phong cảnh|He paints landscapes of the countryside.
craftsmanship|n|tay nghề thủ công|The vase shows fine craftsmanship.
performance|n|buổi biểu diễn|The performance received a standing ovation.
critic|n|nhà phê bình|Critics praised the new play.
imagination|n|trí tưởng tượng|Art encourages imagination.
traditional art|n|nghệ thuật truyền thống|Water puppetry is a traditional art.
self-expression|n|sự thể hiện bản thân|Art is a form of self-expression.
patron|n|người bảo trợ|Wealthy patrons supported artists.
subsidise|v|trợ cấp|The government subsidises the national theatre.`,`appreciate art|thưởng thức nghệ thuật
an art lover|người yêu nghệ thuật
express emotions|thể hiện cảm xúc
a work of art|một tác phẩm nghệ thuật
preserve cultural heritage|bảo tồn di sản văn hóa
public funding for the arts|ngân sách công cho nghệ thuật`);
add(T.vocab,16,`global warming|n|sự nóng lên toàn cầu|Global warming melts polar ice.
greenhouse gas|n|khí nhà kính|Methane is a powerful greenhouse gas.
single-use plastic|n|nhựa dùng một lần|Single-use plastics are being banned.
endangered|adj|có nguy cơ tuyệt chủng|Many coral species are endangered.
natural disaster|n|thiên tai|Floods are the most common natural disaster here.
biodegradable|adj|có thể phân hủy sinh học|Biodegradable bags break down faster.
toxic|adj|độc hại|Factories released toxic waste.
reforestation|n|tái trồng rừng|Reforestation helps absorb carbon.
sea level rise|n|nước biển dâng|Sea level rise threatens the Mekong Delta.
environmentally conscious|adj|có ý thức môi trường|Young consumers are more environmentally conscious.
waste management|n|quản lý chất thải|Better waste management is urgently needed.
drought|n|hạn hán|The drought ruined the harvest.`,`reduce carbon emissions|giảm khí thải carbon
tackle climate change|giải quyết biến đổi khí hậu
raise awareness of|nâng cao nhận thức về
go green|sống xanh
take drastic measures|có biện pháp quyết liệt
irreversible damage|thiệt hại không thể đảo ngược`);
add(T.vocab,17,`non-renewable|adj|không tái tạo được|Coal is non-renewable.
geothermal|adj|địa nhiệt|Iceland uses geothermal energy.
nuclear power|n|năng lượng hạt nhân|Nuclear power produces little carbon.
power plant|n|nhà máy điện|The coal power plant will close.
electric vehicle|n|xe điện|Electric vehicles are becoming cheaper.
energy consumption|n|lượng tiêu thụ năng lượng|Energy consumption peaks in summer.
scarcity|n|sự khan hiếm|Water scarcity affects millions.
reserve|n|trữ lượng|Oil reserves are running out.
generate|v|tạo ra (điện)|Wind farms generate clean electricity.
carbon-neutral|adj|trung hòa carbon|The company aims to be carbon-neutral by 2040.
tidal energy|n|năng lượng thủy triều|Tidal energy is predictable.
grid|n|lưới điện|Solar power is fed into the grid.`,`run out of|cạn kiệt
switch to renewable energy|chuyển sang năng lượng tái tạo
harness solar power|khai thác năng lượng mặt trời
reduce dependence on fossil fuels|giảm phụ thuộc vào nhiên liệu hóa thạch
a clean energy source|nguồn năng lượng sạch
meet energy demand|đáp ứng nhu cầu năng lượng`);
add(T.vocab,18,`petty crime|n|tội phạm vặt|Petty crime is common in tourist areas.
theft|n|trộm cắp|Phone theft has increased.
vandalism|n|phá hoại tài sản công|Vandalism costs the city millions.
prison sentence|n|án tù|He received a two-year prison sentence.
victim|n|nạn nhân|Victims of crime need support.
witness|n/v|nhân chứng; chứng kiến|The witness identified the thief.
fine|n/v|tiền phạt; phạt tiền|Drivers were fined for speeding.
surveillance|n|giám sát|CCTV surveillance deters crime.
crime rate|n|tỉ lệ tội phạm|The crime rate fell last year.
penalty|n|hình phạt|Penalties for drink-driving are strict.
inmate|n|tù nhân|Inmates can study in prison.
first-time offender|n|người phạm tội lần đầu|First-time offenders may get a warning.`,`commit a crime|phạm tội
serve a sentence|chấp hành án
break the law|phạm luật
a deterrent to crime|biện pháp răn đe tội phạm
reduce reoffending|giảm tái phạm
tougher penalties|hình phạt nặng hơn`);
add(T.vocab,19,`headline|n|tiêu đề báo|The headline was misleading.
editor|n|biên tập viên|The editor checks every article.
influencer|n|người có tầm ảnh hưởng|Influencers promote products online.
viral|adj|lan truyền nhanh|The video went viral overnight.
fake news|n|tin giả|Fake news spreads faster than the truth.
press freedom|n|tự do báo chí|Press freedom is essential in a democracy.
paparazzi|n|thợ săn ảnh|The paparazzi followed the singer.
documentary|n|phim tài liệu|The documentary exposed pollution.
subscribe|v|đăng ký theo dõi|I subscribe to a news podcast.
reliable source|n|nguồn đáng tin cậy|Always check a reliable source.
advertising revenue|n|doanh thu quảng cáo|Newspapers depend on advertising revenue.
invasion of privacy|n|xâm phạm đời tư|Photos taken secretly are an invasion of privacy.`,`keep up with the news|cập nhật tin tức
hit the headlines|lên trang nhất
a biased report|bản tin thiên vị
spread misinformation|lan truyền thông tin sai
shape public opinion|định hướng dư luận
in the public eye|được công chúng chú ý`);

const add6 = (arr, i, s) => arr[i].words.push(...s.trim().split('\n').map(x => x.trim().split('|')));
add6(T.lvoc,0,`receptionist|n|lễ tân|The receptionist will give you a key.
schedule|n|lịch trình|The schedule is on the website.
discount|n|giảm giá|Students get a 10% discount.
newsletter|n|bản tin|Sign up for our monthly newsletter.
community centre|n|nhà văn hóa cộng đồng|Classes are held at the community centre.
availability|n|tình trạng còn chỗ|Check availability before you book.`);
add6(T.lvoc,1,`interview|n|phỏng vấn|The interview lasts 30 minutes.
employer|n|nhà tuyển dụng|Employers value teamwork.
overtime|n|làm thêm giờ|Overtime is paid at a higher rate.
promotion|n|sự thăng chức|She got a promotion last year.
probation|n|thời gian thử việc|There is a three-month probation period.
colleague|n|đồng nghiệp|My colleagues are very friendly.`);
add6(T.lvoc,2,`departure|n|khởi hành|Departure is at 7 a.m.
luggage|n|hành lý|Leave your luggage at the hotel.
itinerary|n|lịch trình|The itinerary includes a boat trip.
guidebook|n|sách hướng dẫn du lịch|The guidebook recommends this café.
viewpoint|n|điểm ngắm cảnh|There's a viewpoint at the top.
entrance fee|n|phí vào cửa|The entrance fee is £8.`);
add6(T.lvoc,3,`council|n|hội đồng thành phố|The council approved the plan.
residents|n|cư dân|Residents complained about noise.
cycle lane|n|làn xe đạp|A new cycle lane opens next month.
car park|n|bãi đỗ xe|The car park is behind the library.
demolish|v|phá dỡ|The old cinema will be demolished.
layout|n|bố cục|The layout of the park has changed.`);
add6(T.lvoc,4,`ceremony|n|nghi lễ|The opening ceremony starts at noon.
pottery|n|đồ gốm|Pottery from the region is famous.
archive|n|kho lưu trữ|The archive holds old maps.
costume|n|trang phục|Dancers wore traditional costumes.
heritage site|n|di sản|The town is a heritage site.
textile|n|hàng dệt|Textiles were traded along the river.`);
add6(T.lvoc,5,`habitat|n|môi trường sống|The wetland is a habitat for birds.
pollution|n|ô nhiễm|Pollution harms fish.
climate|n|khí hậu|The climate is getting warmer.
coastline|n|bờ biển|The coastline is protected.
recycle|v|tái chế|Please recycle glass.
nature reserve|n|khu bảo tồn|The nature reserve opens at dawn.`);
add6(T.lvoc,6,`economics|n|kinh tế học|She is studying economics.
marketing|n|tiếp thị|The marketing module is optional.
psychology|n|tâm lý học|Psychology is a popular subject.
sample|n|mẫu|We need a larger sample.
analysis|n|phân tích|The analysis took two weeks.
bibliography|n|thư mục tài liệu|Include a bibliography at the end.`);
add6(T.lvoc,7,`timetable|n|thời khóa biểu|The timetable changes each term.
module|n|học phần|This module is assessed by exam.
handout|n|tài liệu phát tay|The lecturer gave us a handout.
campus|n|khuôn viên trường|The library is in the centre of campus.
attendance|n|sự chuyên cần|Attendance is compulsory.
dissertation|n|luận văn|My dissertation is due in May.`);
add6(T.lvoc,8,`recipe|n|công thức nấu ăn|This recipe is easy.
diet|n|chế độ ăn|A balanced diet is important.
carbohydrate|n|tinh bột|Rice is rich in carbohydrates.
fibre|n|chất xơ|Vegetables contain fibre.
supplement|n|thực phẩm bổ sung|Some people take vitamin supplements.
cuisine|n|ẩm thực|Thai cuisine is spicy.`);
add6(T.lvoc,9,`software|n|phần mềm|Install the software first.
data|n|dữ liệu|The data shows a clear trend.
chemical|n/adj|hóa chất|The chemical is dangerous.
engineering|n|kỹ thuật|He studies mechanical engineering.
renewable|adj|tái tạo|Renewable energy is growing.
artificial|adj|nhân tạo|Artificial sweeteners are controversial.`);
add6(T.rtv,0,`antiquity|n|thời cổ đại|The vase dates from antiquity.
pottery shard|n|mảnh gốm|Pottery shards reveal ancient trade.
carbon dating|n|định tuổi bằng carbon|Carbon dating showed the bones were 5,000 years old.
nomadic|adj|du mục|Nomadic tribes moved with the seasons.
tomb|n|lăng mộ|The tomb was full of treasure.
empire|n|đế chế|The empire collapsed in 476.`);
add6(T.rtv,1,`digitalisation|n|số hóa|Digitalisation changed banking.
patent|n|bằng sáng chế|The patent expired in 2010.
productivity|n|năng suất|Automation raises productivity.
robotics|n|người máy học|Robotics is used in surgery.
adoption|n|sự áp dụng|Adoption of the technology was slow.
innovation hub|n|trung tâm đổi mới|The city became an innovation hub.`);
add6(T.rtv,2,`bilingualism|n|song ngữ|Bilingualism may delay dementia.
syntax|n|cú pháp|Children master syntax early.
phonetics|n|ngữ âm học|Phonetics studies speech sounds.
illiterate|adj|mù chữ|Many adults were illiterate in 1900.
lecture|n|bài giảng|Lectures were recorded online.
comprehension|n|sự hiểu|Reading comprehension improved.`);
add6(T.rtv,3,`GDP|n|tổng sản phẩm quốc nội|GDP grew by 6%.
consumer spending|n|chi tiêu tiêu dùng|Consumer spending drives growth.
tax|n|thuế|The tax was abolished.
trade deficit|n|thâm hụt thương mại|The trade deficit widened.
entrepreneurship|n|tinh thần khởi nghiệp|Entrepreneurship is encouraged.
revenue|n|doanh thu|Tourism revenue fell.`);
add6(T.rtv,4,`root system|n|hệ rễ|Deep root systems survive drought.
seedling|n|cây con|Seedlings need sunlight.
canopy|n|tán rừng|The canopy blocks most light.
botanist|n|nhà thực vật học|Botanists catalogued the species.
chlorophyll|n|chất diệp lục|Chlorophyll makes leaves green.
herbicide|n|thuốc diệt cỏ|Herbicides kill weeds.`);
add6(T.rtv,5,`vertebrate|n|động vật có xương sống|Fish are vertebrates.
nocturnal|adj|hoạt động về đêm|Bats are nocturnal.
herbivore|n|động vật ăn cỏ|Cows are herbivores.
colony|n|bầy, đàn|Ants live in colonies.
offspring|n|con non|The female protects her offspring.
evolve|v|tiến hóa|Birds evolved from dinosaurs.`);
add6(T.rtv,6,`carbon sink|n|bể hấp thụ carbon|Forests act as carbon sinks.
wetland|n|vùng đất ngập nước|Wetlands prevent flooding.
desertification|n|sa mạc hóa|Overgrazing causes desertification.
pollutant|n|chất gây ô nhiễm|Pollutants entered the river.
renewable|adj|tái tạo được|Wind is renewable.
conservationist|n|nhà bảo tồn|Conservationists protect the reef.`);
add6(T.rtv,7,`antibiotic|n|kháng sinh|Antibiotics do not kill viruses.
infection|n|sự nhiễm trùng|The infection spread quickly.
surgery|n|phẫu thuật|The surgery was successful.
obesity|n|béo phì|Obesity raises disease risk.
life expectancy|n|tuổi thọ|Life expectancy has increased.
placebo|n|giả dược|Patients received a placebo.`);
add6(T.rtv,8,`peer pressure|n|áp lực bạn bè|Peer pressure affects teenagers.
reward|n|phần thưởng|Rewards motivate behaviour.
cognitive dissonance|n|bất hòa nhận thức|Smokers experience cognitive dissonance.
altruism|n|lòng vị tha|Altruism exists in many species.
habit|n|thói quen|Habits form through repetition.
social norm|n|chuẩn mực xã hội|Social norms differ across cultures.`);
add6(T.rtv,9,`folklore|n|văn hóa dân gian|Folklore is passed down orally.
mural|n|tranh tường|The mural covers the whole wall.
choreography|n|biên đạo múa|The choreography was stunning.
calligraphy|n|thư pháp|Calligraphy is popular at Tet.
museum|n|bảo tàng|The museum reopened last year.
symbolism|n|tính biểu tượng|The painting is full of symbolism.`);
}
