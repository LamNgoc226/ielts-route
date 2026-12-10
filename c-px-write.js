/* Phần 7 — Luyện viết: dịch Việt → Anh (soạn mới).
   Mỗi câu: "tiếng Việt | đáp án 1 / đáp án 2 | ý chính (nhóm đồng nghĩa ngăn bởi ';', từ đồng nghĩa ngăn bởi ',') | gợi ý từ vựng (từ=nghĩa, ngăn bởi ',')" */
{
const U = s => s.trim().split('\n').map(x => { const [vi, en, keys, hints] = x.trim().split('|'); return {vi, en: en.split(' / ').map(e => e.trim()), keys: (keys || '').split(';').filter(Boolean).map(g => g.split(',').map(w => w.trim())), hints: (hints || '').split(',').filter(Boolean).map(h => h.split('=').map(z => z.trim()))}; });
window.PXW = [
{t:'Daily routine', vn:'Buổi sáng & sinh hoạt hằng ngày', lv:'A2',
 sent:U(`Tôi thường thức dậy lúc 6 giờ sáng.|I usually get up at 6 a.m. / I normally wake up at six in the morning.|usually,normally,often,generally;get up,wake up,got up,woke up;6,six|get up=thức dậy, usually=thường xuyên
Sau khi đánh răng, tôi uống một cốc nước ấm.|After brushing my teeth, I drink a glass of warm water. / After I brush my teeth, I have a glass of warm water.|after;brush,clean;teeth;drink,have;glass,cup;warm|brush my teeth=đánh răng, a glass of=một cốc
Tôi hay ăn sáng ở quán gần nhà.|I often have breakfast at a café near my house. / I usually eat breakfast at a shop near my home.|often,usually,normally;breakfast;near,close to,next to;house,home|have breakfast=ăn sáng, near=gần
Tôi mất khoảng 30 phút để đến chỗ làm.|It takes me about 30 minutes to get to work. / I spend about half an hour getting to work.|take,spend;about,around,approximately;30,thirty,half an hour;work,office|it takes me=tôi mất (thời gian), get to work=đến chỗ làm
Buổi tối tôi thường nấu ăn và xem phim.|In the evening, I usually cook and watch films. / I often cook dinner and watch movies in the evening.|evening,night;cook;watch;film,movie|cook dinner=nấu bữa tối, watch a film=xem phim
Tôi cố gắng đi ngủ trước 11 giờ.|I try to go to bed before 11. / I try to sleep before eleven o'clock.|try;bed,sleep;before;11,eleven|go to bed=đi ngủ, try to=cố gắng`),
 dlg:U(`A: Sáng nay bạn dậy muộn à?|A: Did you wake up late this morning? / A: Did you get up late this morning?|wake up,get up,oversleep,overslept;late,oversleep,overslept;this morning|oversleep=ngủ quên
B: Ừ, tôi quên đặt báo thức.|B: Yes, I forgot to set my alarm. / B: Yeah, I forgot to set the alarm.|forgot,forget;set;alarm|set an alarm=đặt báo thức
A: Vậy bạn có kịp ăn sáng không?|A: So did you have time for breakfast? / A: Did you have time to eat breakfast?|time;breakfast|have time for=có thời gian để
B: Không, tôi chỉ uống một cốc cà phê thôi.|B: No, I only had a cup of coffee. / B: No, I just drank a cup of coffee.|only,just;had,drank,drink,have;cup;coffee|a cup of=một tách
A: Bạn nên ăn chút gì đi, còn cả buổi sáng dài nữa.|A: You should eat something; it's a long morning. / A: You should eat something, there's still a long morning ahead.|should;eat;something;long;morning|ahead=phía trước
B: Ừ, để tôi mua một ổ bánh mì.|B: OK, let me buy a bánh mì. / B: Yeah, I'll get a sandwich.|let me,I'll,I will;buy,get;banh mi,bánh mì,sandwich,bread|let me=để tôi`),
 para:U(`Cuối tuần, tôi không đặt báo thức.|At the weekend, I don't set an alarm. / On weekends, I don't set my alarm.|weekend;not,don't,do not;set;alarm|at the weekend=vào cuối tuần (BrE)
Tôi thường ngủ đến khoảng 8 giờ.|I usually sleep until about 8. / I often sleep in until around eight o'clock.|usually,often;sleep;until,till;8,eight|sleep in=ngủ nướng
Sau đó, tôi đi chợ và dọn dẹp nhà cửa.|After that, I go to the market and clean the house. / Then I go shopping at the market and tidy up the house.|after that,then,afterwards;market;clean,tidy|tidy up=dọn dẹp
Buổi chiều là thời gian tôi đọc sách và nghỉ ngơi.|The afternoon is my time to read and relax. / In the afternoon, I read books and rest.|afternoon;read;relax,rest|relax=thư giãn`)},
{t:'At work', vn:'Công sở', lv:'B1',
 sent:U(`Cuộc họp sẽ bắt đầu lúc 9 giờ rưỡi.|The meeting will start at 9.30. / The meeting starts at half past nine.|meeting;start,begin;9.30,half past nine,nine thirty,9:30|meeting=cuộc họp
Bạn có thể gửi báo cáo cho tôi trước thứ Sáu không?|Can you send me the report before Friday? / Could you send the report to me by Friday?|can,could;send;report;before,by;Friday|by Friday=trước/hạn chót thứ Sáu, report=báo cáo
Tôi đang làm một dự án mới với nhóm marketing.|I'm working on a new project with the marketing team. / I am working on a new project with the marketing department.|work on,working on;new;project;marketing;team,department|work on=làm (dự án), project=dự án
Sếp tôi đang đi công tác ở Hàn Quốc.|My boss is on a business trip in Korea. / My manager is away on business in Korea.|boss,manager;business trip,on business;Korea|business trip=chuyến công tác
Hạn chót của dự án đã được lùi sang tuần sau.|The project deadline has been moved to next week. / The deadline for the project has been postponed until next week.|deadline;moved,postponed,pushed back,delayed;next week|postpone=hoãn, deadline=hạn chót
Tôi thường làm việc ở nhà vào thứ Tư.|I usually work from home on Wednesdays. / I often work at home on Wednesday.|usually,often,normally;work from home,work at home,work remotely;Wednesday|work from home=làm việc tại nhà`),
 dlg:U(`A: Chào chị, em có thể hỏi về kế hoạch quý này không?|A: Hi, can I ask about this quarter's plan? / A: Hello, could I ask you about the plan for this quarter?|can,could,may;ask;quarter;plan|quarter=quý
B: Được chứ. Em muốn biết điều gì?|B: Sure. What would you like to know? / B: Of course. What do you want to know?|sure,of course,yes;what;want,like;know|of course=tất nhiên
A: Nhóm mình có được tuyển thêm người không ạ?|A: Will our team be able to hire more people? / A: Can our team recruit more staff?|team;hire,recruit,employ;more;people,staff,members|recruit=tuyển dụng
B: Có, chúng ta sẽ tuyển thêm hai người vào tháng sau.|B: Yes, we will hire two more people next month. / B: Yes, we're recruiting two more staff next month.|hire,recruit;two;more;next month|next month=tháng sau
A: Tuyệt quá, khối lượng công việc dạo này nhiều quá.|A: Great, the workload has been very heavy recently. / A: That's great, we've had too much work lately.|great;workload,work;heavy,too much,a lot;recently,lately|workload=khối lượng công việc
B: Chị hiểu. Cố gắng thêm vài tuần nữa nhé.|B: I understand. Hang in there for a few more weeks. / B: I know. Please keep going for a few more weeks.|understand,know;few;more;weeks|hang in there=cố lên`),
 para:U(`Công ty tôi có khoảng 200 nhân viên.|My company has about 200 employees. / There are around 200 staff in my company.|company;about,around,approximately;200;employees,staff,workers|employee=nhân viên
Chúng tôi làm việc từ 8 giờ sáng đến 5 giờ chiều.|We work from 8 a.m. to 5 p.m. / We work from eight in the morning until five in the afternoon.|work;8,eight;5,five|from… to…=từ… đến…
Mỗi sáng thứ Hai, cả nhóm có một cuộc họp ngắn.|Every Monday morning, the whole team has a short meeting. / The team has a brief meeting every Monday morning.|every;Monday;morning;team;short,brief,quick;meeting|brief=ngắn gọn
Tôi thích công việc vì đồng nghiệp rất thân thiện.|I like my job because my colleagues are very friendly. / I enjoy my work because my co-workers are really friendly.|like,enjoy,love;job,work;because,since;colleagues,co-workers,coworkers;friendly,nice|colleague=đồng nghiệp`)},
{t:'Shopping', vn:'Mua sắm', lv:'A2',
 sent:U(`Cái áo này giá bao nhiêu?|How much is this shirt? / How much does this shirt cost?|how much;this;shirt,top,T-shirt;cost,is|How much is…?=… giá bao nhiêu?
Bạn có cỡ nhỏ hơn không?|Do you have a smaller size? / Have you got this in a smaller size?|have,got;smaller;size|size=cỡ
Tôi có thể trả bằng thẻ không?|Can I pay by card? / Can I pay with a card?|can,could,may;pay;card|pay by card=trả bằng thẻ
Cửa hàng này đang giảm giá 30%.|This shop has a 30% discount. / This store is having a 30 per cent off sale.|shop,store;30;discount,off,sale|discount=giảm giá
Tôi muốn đổi đôi giày này.|I would like to exchange these shoes. / I want to change these shoes.|would like,want,'d like;exchange,change,swap,return;shoes|exchange=đổi hàng
Tôi thường mua sắm trên mạng vì tiện hơn.|I often shop online because it's more convenient. / I usually buy things online since it is more convenient.|often,usually;shop,buy;online,on the internet;because,since,as;convenient,easier|convenient=tiện lợi`),
 dlg:U(`A: Em chào anh, anh cần tìm gì ạ?|A: Hello, what are you looking for? / A: Hi, can I help you find something?|hello,hi;looking for,find,help|look for=tìm
B: Tôi muốn mua một món quà cho mẹ.|B: I want to buy a present for my mother. / B: I'd like to buy a gift for my mum.|want,would like,'d like;buy,get;present,gift;mother,mum,mom|present/gift=món quà
A: Anh tham khảo chiếc khăn lụa này nhé.|A: How about this silk scarf? / A: You could take a look at this silk scarf.|how about,what about,take a look,look at,could;silk;scarf|silk scarf=khăn lụa
B: Đẹp quá. Nó có màu khác không?|B: It's beautiful. Does it come in other colours? / B: Very nice. Do you have it in another colour?|beautiful,nice,lovely,pretty;other,another,different;colour,color|come in=có (màu/cỡ)
A: Có màu xanh và màu đỏ ạ.|A: It comes in blue and red. / A: We have blue and red.|blue,green;red|blue=xanh dương
B: Tôi lấy cái màu xanh. Gói quà giúp tôi nhé.|B: I'll take the blue one. Could you gift-wrap it? / B: I'll have the blue one. Please wrap it for me.|take,have,get;blue,green;wrap,gift-wrap|gift-wrap=gói quà`),
 para:U(`Chợ gần nhà tôi mở cửa từ sáng sớm.|The market near my house opens early in the morning. / The market near my home is open from early morning.|market;near,close to;house,home;open,opens;early;morning|open early=mở cửa sớm
Ở đó, rau và trái cây rất tươi và rẻ.|There, the vegetables and fruit are very fresh and cheap. / The vegetables and fruit there are really fresh and inexpensive.|vegetables;fruit;fresh;cheap,inexpensive,affordable|fresh=tươi
Người bán thường cho khách mặc cả.|The sellers often let customers bargain. / Vendors usually allow customers to haggle.|sellers,vendors,stallholders;let,allow;customers,buyers;bargain,haggle,negotiate|haggle/bargain=mặc cả
Tuy nhiên, siêu thị thì sạch sẽ và tiện hơn.|However, supermarkets are cleaner and more convenient. / But the supermarket is cleaner and more convenient.|however,but;supermarket;cleaner,clean;convenient|however=tuy nhiên`)},
{t:'Eating out', vn:'Ăn uống & nhà hàng', lv:'A2',
 sent:U(`Cho tôi xem thực đơn được không?|Could I see the menu, please? / Can I have the menu, please?|could,can,may;see,have,look at;menu|menu=thực đơn
Tôi muốn đặt bàn cho bốn người vào tối nay.|I'd like to book a table for four tonight. / I want to reserve a table for four people this evening.|would like,'d like,want;book,reserve;table;four,4;tonight,this evening|book a table=đặt bàn
Món này có cay không?|Is this dish spicy? / Is this dish hot?|dish,food,this;spicy,hot|spicy=cay
Tôi bị dị ứng với hải sản.|I'm allergic to seafood. / I have a seafood allergy.|allergic,allergy;seafood,shellfish|allergic to=dị ứng với
Cho tôi xin hóa đơn.|Can I have the bill, please? / Could we get the check, please?|can,could;have,get;bill,check|bill (BrE) / check (AmE)=hóa đơn
Đồ ăn ở đây ngon và giá cả hợp lý.|The food here is delicious and reasonably priced. / The food here is tasty and the prices are reasonable.|food;here;delicious,tasty,good;reasonable,reasonably,affordable,cheap;price,priced|reasonably priced=giá hợp lý`),
 dlg:U(`A: Anh chị đã sẵn sàng gọi món chưa ạ?|A: Are you ready to order? / A: Are you ready to order now?|ready;order|order=gọi món
B: Rồi, cho tôi một bát phở bò.|B: Yes, I'll have a bowl of beef pho. / B: Yes, one bowl of beef noodle soup, please.|have,get,one;bowl;beef;pho,phở,noodle soup|a bowl of=một bát
A: Anh có muốn thêm trứng không ạ?|A: Would you like an extra egg? / A: Do you want to add an egg?|would like,want;extra,add,more;egg|extra=thêm
B: Không, cảm ơn. Cho tôi thêm một ly trà đá.|B: No, thanks. And an iced tea, please. / B: No thank you. Can I also have a glass of iced tea?|no;thanks,thank you;iced tea,ice tea|iced tea=trà đá
A: Vâng, món ăn sẽ có trong 10 phút.|A: OK, your food will be ready in 10 minutes. / A: Sure, the food will be here in ten minutes.|food,meal,dish;ready,here,come;10,ten;minutes|in 10 minutes=trong 10 phút nữa
B: Cảm ơn. Nhà vệ sinh ở đâu vậy?|B: Thank you. Where is the toilet? / B: Thanks. Where's the restroom?|thank,thanks;where;toilet,restroom,bathroom,loo|restroom=nhà vệ sinh`),
 para:U(`Ẩm thực đường phố là một phần quan trọng của văn hóa Việt Nam.|Street food is an important part of Vietnamese culture. / Street food plays an important role in Vietnamese culture.|street food;important;part,role;Vietnamese;culture|street food=đồ ăn đường phố
Người ta có thể ăn sáng ngay trên vỉa hè.|People can have breakfast right on the pavement. / You can eat breakfast on the sidewalk.|people,you;breakfast;pavement,sidewalk,street|pavement (BrE)/sidewalk (AmE)=vỉa hè
Món ăn thường rẻ nhưng rất ngon.|The food is usually cheap but very tasty. / Dishes are often inexpensive but delicious.|food,dishes;usually,often;cheap,inexpensive;tasty,delicious,good|tasty=ngon
Nhiều du khách đến Việt Nam chỉ để thưởng thức ẩm thực.|Many tourists come to Vietnam just to enjoy the food. / A lot of visitors travel to Vietnam only to try the cuisine.|many,a lot of,lots of;tourists,visitors,travellers;Vietnam;just,only,simply;enjoy,try,taste;food,cuisine|cuisine=ẩm thực`)},
{t:'Health', vn:'Sức khỏe & đi khám', lv:'B1',
 sent:U(`Tôi bị đau đầu từ hôm qua.|I've had a headache since yesterday. / I have had a headache since yesterday.|have had,'ve had,had,have;headache;since;yesterday|have had… since=bị… từ (hiện tại hoàn thành)
Bác sĩ khuyên tôi nên nghỉ ngơi nhiều hơn.|The doctor advised me to rest more. / My doctor told me I should get more rest.|doctor;advised,told,recommended,suggested;rest|advise sb to=khuyên ai đó
Bạn nên uống thuốc này sau bữa ăn.|You should take this medicine after meals. / You should take this medication after eating.|should;take;medicine,medication,tablets,pills;after;meals,eating,food|take medicine=uống thuốc
Tôi muốn đặt lịch khám vào sáng mai.|I'd like to make an appointment for tomorrow morning. / I want to book an appointment tomorrow morning.|would like,'d like,want;make,book;appointment;tomorrow;morning|appointment=lịch hẹn
Tập thể dục đều đặn giúp giảm căng thẳng.|Regular exercise helps reduce stress. / Exercising regularly helps to lower stress.|regular,regularly;exercise,exercising,working out;help,helps;reduce,lower,relieve;stress|reduce stress=giảm căng thẳng
Anh ấy bị cảm vì dầm mưa.|He caught a cold because he got caught in the rain. / He got a cold from walking in the rain.|caught,got,catch;cold;because,from,after;rain|catch a cold=bị cảm`),
 dlg:U(`A: Bạn thấy không khỏe ở đâu?|A: What's wrong? / A: Where do you feel unwell?|wrong,unwell,problem,matter|What's wrong?=Bạn bị sao vậy?
B: Tôi bị đau họng và hơi sốt.|B: I have a sore throat and a slight fever. / B: My throat hurts and I have a bit of a temperature.|sore throat,throat hurts;slight,bit,little,mild;fever,temperature|sore throat=đau họng
A: Bạn bị như vậy bao lâu rồi?|A: How long have you had these symptoms? / A: How long have you been like this?|how long;have,had,been;symptoms,like this|symptom=triệu chứng
B: Khoảng ba ngày rồi.|B: About three days. / B: For around three days.|about,around,roughly;three,3;days|about=khoảng
A: Tôi sẽ kê cho bạn ít thuốc. Nhớ uống nhiều nước nhé.|A: I'll prescribe some medicine. Remember to drink plenty of water. / A: I will give you some medication. Make sure you drink lots of water.|prescribe,give;medicine,medication;remember,make sure;drink;plenty,lots,a lot;water|prescribe=kê đơn
B: Cảm ơn bác sĩ.|B: Thank you, doctor. / B: Thanks, doctor.|thank,thanks;doctor|`),
 para:U(`Giấc ngủ rất quan trọng đối với sức khỏe.|Sleep is very important for health. / Sleep is essential for good health.|sleep;important,essential,vital;health|essential=thiết yếu
Người lớn nên ngủ từ bảy đến chín tiếng mỗi đêm.|Adults should sleep seven to nine hours a night. / Adults need between seven and nine hours of sleep every night.|adults;should,need;sleep;seven,7;nine,9;hours;night|adult=người lớn
Thiếu ngủ có thể làm giảm khả năng tập trung.|Lack of sleep can reduce concentration. / Not getting enough sleep can make it harder to concentrate.|lack,not enough,not getting enough;sleep;reduce,lower,affect,harder;concentration,concentrate,focus|lack of=thiếu
Vì vậy, hãy hạn chế dùng điện thoại trước khi ngủ.|So, try to limit phone use before bed. / Therefore, avoid using your phone before going to sleep.|so,therefore,that's why;limit,avoid,reduce;phone;before;bed,sleep,sleeping|limit=hạn chế`)},
{t:'Travel', vn:'Du lịch', lv:'B1',
 sent:U(`Tôi đã đặt vé máy bay đi Đà Nẵng.|I've booked a flight to Da Nang. / I have booked a plane ticket to Da Nang.|booked,bought,reserved;flight,plane ticket,ticket;Da Nang|book a flight=đặt vé máy bay
Chuyến bay bị hoãn hai tiếng vì thời tiết xấu.|The flight was delayed for two hours because of bad weather. / The flight was delayed by two hours due to bad weather.|flight;delayed,postponed;two,2;hours;because of,due to;bad,poor,terrible;weather|be delayed=bị hoãn, due to=do
Khách sạn nằm ngay cạnh bãi biển.|The hotel is right next to the beach. / The hotel is located right by the beach.|hotel;next to,by,near,beside,on;beach|located=nằm ở
Bạn có thể chỉ đường đến ga tàu không?|Can you tell me the way to the train station? / Could you give me directions to the railway station?|can,could;tell,give,show;way,directions;train station,railway station,station|directions=chỉ đường
Tôi thích du lịch một mình vì được tự do.|I like travelling alone because I feel free. / I enjoy travelling solo because it gives me freedom.|like,enjoy,love;travelling,traveling,travel;alone,solo,by myself;because,since;free,freedom|travel solo=du lịch một mình
Đừng quên mang theo hộ chiếu.|Don't forget to bring your passport. / Remember to take your passport.|forget,remember;bring,take;passport|passport=hộ chiếu`),
 dlg:U(`A: Tôi muốn nhận phòng. Tôi đã đặt trước.|A: I'd like to check in. I have a reservation. / A: I want to check in. I booked in advance.|would like,'d like,want;check in;reservation,booking,booked|check in=nhận phòng
B: Vâng, cho tôi xin tên và hộ chiếu ạ.|B: Sure, can I have your name and passport, please? / B: Of course, may I see your name and passport?|can,may,could;name;passport|
A: Phòng có bao gồm bữa sáng không?|A: Does the room include breakfast? / A: Is breakfast included?|include,included;breakfast|include=bao gồm
B: Có ạ, bữa sáng phục vụ từ 6 đến 10 giờ.|B: Yes, breakfast is served from 6 to 10. / B: Yes, breakfast is from six to ten a.m.|breakfast;served,from;6,six;10,ten|serve=phục vụ
A: Mấy giờ tôi phải trả phòng?|A: What time do I have to check out? / A: When is check-out?|what time,when;check out,check-out|check out=trả phòng
B: Trước 12 giờ trưa ạ. Chúc anh nghỉ ngơi vui vẻ.|B: Before 12 noon. Enjoy your stay. / B: By midday. Have a pleasant stay.|before,by;12,noon,midday;enjoy,have;stay|Enjoy your stay=Chúc nghỉ ngơi vui vẻ`),
 para:U(`Hội An là một phố cổ nổi tiếng ở miền Trung Việt Nam.|Hoi An is a famous ancient town in central Vietnam. / Hoi An is a well-known old town in the centre of Vietnam.|Hoi An;famous,well-known;ancient,old;town;central,centre,center|ancient town=phố cổ
Vào buổi tối, phố cổ được thắp sáng bằng hàng nghìn chiếc đèn lồng.|In the evening, the old town is lit up by thousands of lanterns. / At night, thousands of lanterns light up the ancient town.|evening,night;lit,light,lights;thousands;lanterns|lantern=đèn lồng
Du khách có thể đi thuyền trên sông và thả đèn hoa đăng.|Visitors can take a boat on the river and release floating lanterns. / Tourists can ride a boat on the river and float lanterns.|visitors,tourists;boat;river;release,float,floating;lanterns,lantern|release=thả
Tuy nhiên, nơi này rất đông vào mùa cao điểm.|However, it is very crowded in the peak season. / But it gets very busy during high season.|however,but;crowded,busy;peak season,high season|peak season=mùa cao điểm`)},
{t:'Technology', vn:'Công nghệ & điện thoại', lv:'B1',
 sent:U(`Điện thoại của tôi hết pin rất nhanh.|My phone's battery runs out very quickly. / My phone runs out of battery really fast.|phone;battery;run out,runs out,dies,drains;quickly,fast|run out=hết
Bạn đã cập nhật ứng dụng chưa?|Have you updated the app? / Did you update the application?|updated,update;app,application|update=cập nhật
Tôi quên mật khẩu email rồi.|I've forgotten my email password. / I forgot the password for my email.|forgotten,forgot,forget;email;password|password=mật khẩu
Mạng wifi ở đây rất yếu.|The wifi here is very weak. / The Wi-Fi connection here is really poor.|wifi,wi-fi,internet;here;weak,poor,slow,bad|weak signal=sóng yếu
Trẻ em dùng điện thoại quá nhiều có thể bị ảnh hưởng đến mắt.|Children who use phones too much may have eye problems. / Using phones too much can affect children's eyes.|children,kids;phone,phones,screens;too much;affect,harm,damage,problems;eye,eyes,eyesight|affect=ảnh hưởng
Tôi thường sao lưu ảnh lên đám mây.|I usually back up my photos to the cloud. / I often save my pictures to cloud storage.|usually,often,regularly;back up,save,upload,store;photos,pictures;cloud|back up=sao lưu`),
 dlg:U(`A: Máy tính của tôi chạy chậm quá.|A: My computer is running so slowly. / A: My laptop is really slow.|computer,laptop,PC;slow,slowly|run slowly=chạy chậm
B: Bạn đã thử khởi động lại chưa?|B: Have you tried restarting it? / B: Did you try turning it off and on again?|tried,try;restart,restarting,reboot,turning it off and on|restart=khởi động lại
A: Rồi, nhưng vẫn không khá hơn.|A: Yes, but it's still not better. / A: I did, but it didn't help.|yes,did;still,but;not better,didn't help,no better|still=vẫn
B: Có thể ổ cứng bị đầy. Bạn nên xóa bớt file.|B: Maybe the hard drive is full. You should delete some files. / B: The disk might be full, so you should remove some files.|maybe,might,perhaps;hard drive,disk,storage;full;should;delete,remove;files|delete=xóa
A: Ý hay. Tôi sẽ thử ngay.|A: Good idea. I'll try it now. / A: That's a good idea. I'll try right away.|good idea;try;now,right away,straight away|right away=ngay lập tức
B: Nếu vẫn chậm thì mang ra tiệm sửa nhé.|B: If it's still slow, take it to a repair shop. / B: If it's still slow, get it repaired at a shop.|if;still;slow;repair,fix;shop|repair shop=tiệm sửa chữa`),
 para:U(`Trí tuệ nhân tạo đang thay đổi cách chúng ta làm việc.|Artificial intelligence is changing the way we work. / AI is changing how we work.|artificial intelligence,AI;changing,transforming;way,how;work|artificial intelligence=trí tuệ nhân tạo
Nhiều công việc lặp đi lặp lại có thể được tự động hóa.|Many repetitive tasks can be automated. / A lot of repetitive jobs can be done automatically.|many,a lot of;repetitive;tasks,jobs,work;automated,automatically|automate=tự động hóa
Tuy nhiên, con người vẫn cần thiết cho các công việc sáng tạo.|However, humans are still needed for creative work. / But people are still essential for creative jobs.|however,but;humans,people;still;needed,necessary,essential;creative;work,jobs,tasks|creative=sáng tạo
Vì vậy, học kỹ năng mới là điều rất quan trọng.|Therefore, learning new skills is very important. / That's why it is very important to learn new skills.|therefore,so,that's why;learn,learning;new;skills;important,essential|skill=kỹ năng`)},
{t:'Study', vn:'Học tập', lv:'B1',
 sent:U(`Tôi đang học tiếng Anh để thi IELTS.|I'm studying English for the IELTS exam. / I am learning English to take the IELTS test.|studying,learning;English;IELTS;exam,test|take a test=dự thi
Mỗi ngày tôi dành một tiếng để học từ vựng.|I spend an hour every day learning vocabulary. / Every day I spend one hour studying vocabulary.|spend;hour,one hour,an hour;every day,each day,daily;learning,studying;vocabulary,words|spend time doing=dành thời gian làm
Kỹ năng khó nhất với tôi là nghe.|The most difficult skill for me is listening. / Listening is the hardest skill for me.|most difficult,hardest;skill;listening|the most difficult=khó nhất
Giáo viên của tôi luôn khuyến khích chúng tôi nói nhiều hơn.|My teacher always encourages us to speak more. / Our teacher always encourages us to talk more.|teacher;always;encourage,encourages;speak,talk;more|encourage=khuyến khích
Tôi đã đạt 6.5 trong kỳ thi trước.|I got 6.5 in my last exam. / I scored 6.5 in the previous test.|got,scored,achieved;6.5;last,previous;exam,test|score=đạt điểm
Học nhóm giúp tôi có thêm động lực.|Studying in a group gives me more motivation. / Group study helps me stay motivated.|group;study,studying;motivation,motivated|motivation=động lực`),
 dlg:U(`A: Bạn có muốn học nhóm vào tối thứ Năm không?|A: Do you want to study together on Thursday evening? / A: Would you like to have a study group on Thursday night?|want,would like;study;together,group;Thursday;evening,night|study together=học cùng nhau
B: Được đấy. Mình sẽ ôn phần Reading nhé.|B: Sounds good. Let's review Reading. / B: OK. We can revise the Reading section.|sounds good,ok,sure,great;review,revise,practise,practice;Reading|revise=ôn tập
A: Mình hay bị hết giờ khi làm Reading.|A: I often run out of time in Reading. / A: I usually don't have enough time for Reading.|often,usually,always;run out of time,not enough time,don't have enough time;Reading|run out of time=hết giờ
B: Bạn thử đọc lướt câu hỏi trước xem.|B: Try skimming the questions first. / B: You could try reading the questions quickly first.|try,could;skim,skimming,reading quickly;questions;first|skim=đọc lướt
A: Cảm ơn, mình sẽ áp dụng.|A: Thanks, I'll try that. / A: Thank you, I'll apply that.|thanks,thank you;try,apply,use|apply=áp dụng
B: Hẹn gặp ở thư viện lúc 7 giờ nhé.|B: See you at the library at 7. / B: Let's meet at the library at seven.|see,meet;library;7,seven|library=thư viện`),
 para:U(`Học ngoại ngữ cần sự kiên nhẫn.|Learning a foreign language requires patience. / Learning a foreign language takes patience.|learning,studying;foreign;language;requires,needs,takes;patience|patience=sự kiên nhẫn
Bạn không thể giỏi chỉ sau vài tuần.|You can't become fluent after just a few weeks. / You won't be good in only a few weeks.|can't,cannot,won't;fluent,good;after,in;just,only;few;weeks|fluent=lưu loát
Hãy luyện tập một chút mỗi ngày thay vì học dồn.|Practise a little every day instead of cramming. / Practice a bit each day rather than studying everything at once.|practise,practice;little,bit;every day,each day,daily;instead of,rather than;cramming,cram,at once|cram=học dồn
Sau vài tháng, bạn sẽ thấy sự tiến bộ rõ rệt.|After a few months, you will see clear progress. / In a few months, you'll notice significant improvement.|after,in;few;months;see,notice;clear,significant,obvious;progress,improvement|progress=sự tiến bộ`)},
{t:'Family & weekend', vn:'Gia đình & cuối tuần', lv:'A2',
 sent:U(`Gia đình tôi có bốn người.|There are four people in my family. / My family has four members.|four,4;people,members;family|member=thành viên
Bố mẹ tôi sống ở quê.|My parents live in the countryside. / My parents live in my hometown.|parents;live;countryside,hometown,village|hometown=quê
Cuối tuần này chúng tôi sẽ đi dã ngoại.|This weekend we are going on a picnic. / We're going to have a picnic this weekend.|this weekend;going,will;picnic|go on a picnic=đi dã ngoại
Em gái tôi đang học năm cuối đại học.|My younger sister is in her final year at university. / My little sister is a final-year university student.|younger,little;sister;final,last;year;university,college|final year=năm cuối
Chúng tôi thường ăn tối cùng nhau.|We usually have dinner together. / We often eat dinner together.|usually,often;have,eat;dinner;together|have dinner=ăn tối
Tết là dịp cả gia đình sum họp.|Tet is when the whole family gets together. / Lunar New Year is an occasion for family reunions.|Tet,Lunar New Year;whole,all;family;together,reunion,reunions|get together=sum họp
`),
 dlg:U(`A: Cuối tuần bạn thường làm gì?|A: What do you usually do at the weekend? / A: What do you normally do on weekends?|what;usually,normally,often;weekend,weekends|
B: Mình về thăm bố mẹ.|B: I go back to visit my parents. / B: I visit my parents.|visit,see;parents|visit=thăm
A: Nhà bạn có xa không?|A: Is your home far away? / A: Do your parents live far from here?|far,far away;home,house,live|far=xa
B: Khoảng hai tiếng đi xe máy.|B: About two hours by motorbike. / B: It's around two hours on a motorbike.|about,around;two,2;hours;motorbike,motorcycle|by motorbike=bằng xe máy
A: Chắc bố mẹ bạn vui lắm.|A: Your parents must be very happy. / A: I'm sure your parents are really happy.|parents;must,sure;happy,glad,pleased|must be=chắc hẳn
B: Ừ, mẹ mình luôn nấu món mình thích.|B: Yes, my mum always cooks my favourite food. / B: Yeah, my mother always makes my favourite dishes.|mum,mother,mom;always;cook,cooks,makes;favourite,favorite;food,dishes,dish|favourite=yêu thích`),
 para:U(`Ông bà tôi đã hơn 80 tuổi.|My grandparents are over 80 years old. / My grandparents are more than eighty.|grandparents;over,more than;80,eighty|grandparents=ông bà
Ông tôi thích trồng cây và nuôi cá.|My grandfather likes growing plants and keeping fish. / My grandpa enjoys gardening and raising fish.|grandfather,grandpa;like,likes,enjoy,enjoys;grow,growing,gardening,plants;keep,keeping,raise,raising;fish|keep fish=nuôi cá
Bà tôi thì hay kể chuyện ngày xưa.|My grandmother often tells stories about the old days. / My grandma usually tells stories from the past.|grandmother,grandma;often,usually;tell,tells;stories;old days,past|the old days=ngày xưa
Mỗi lần về quê, tôi cảm thấy rất bình yên.|Every time I go back to my hometown, I feel very peaceful. / Whenever I return to my hometown, I feel at peace.|every time,whenever;go back,return,visit;hometown,countryside;feel;peaceful,at peace,calm|peaceful=bình yên`)},
{t:'Weather & environment', vn:'Thời tiết & môi trường', lv:'B1',
 sent:U(`Hôm nay trời nóng và ẩm.|It's hot and humid today. / Today the weather is hot and humid.|hot;humid;today|humid=ẩm
Dự báo nói chiều nay sẽ có mưa to.|The forecast says there will be heavy rain this afternoon. / According to the forecast, it will rain heavily this afternoon.|forecast;heavy,heavily;rain;this afternoon|forecast=dự báo
Không khí ở Hà Nội bị ô nhiễm vào mùa đông.|The air in Hanoi is polluted in winter. / Hanoi has air pollution in the winter.|air;Hanoi;polluted,pollution;winter|polluted=bị ô nhiễm
Chúng ta nên hạn chế dùng túi ni-lông.|We should limit the use of plastic bags. / We should use fewer plastic bags.|should;limit,reduce,use fewer,use less;plastic bags|plastic bag=túi ni-lông
Nhiều người bắt đầu đi xe đạp để bảo vệ môi trường.|Many people have started cycling to protect the environment. / A lot of people are starting to ride bikes to protect the environment.|many,a lot of;started,start,starting;cycling,cycle,bike,bikes,bicycles;protect,save;environment|protect the environment=bảo vệ môi trường
Biến đổi khí hậu gây ra nhiều thiên tai hơn.|Climate change causes more natural disasters. / Climate change is leading to more natural disasters.|climate change;cause,causes,leading to,lead to;more;natural disasters,disasters|natural disaster=thiên tai`),
 dlg:U(`A: Trời có vẻ sắp mưa.|A: It looks like it's going to rain. / A: It seems like it will rain soon.|looks like,seems;going to,will;rain|It looks like=có vẻ như
B: Ừ, bạn có mang ô không?|B: Yeah, did you bring an umbrella? / B: Yes, have you got an umbrella?|bring,brought,got,have;umbrella|umbrella=cái ô
A: Không, mình quên ở nhà rồi.|A: No, I left it at home. / A: No, I forgot it at home.|left,forgot;home|leave sth at home=để quên ở nhà
B: Vậy đi chung ô với mình nhé.|B: Then let's share my umbrella. / B: You can share mine, then.|share;umbrella,mine|share=dùng chung
A: Cảm ơn nhé. Mùa này mưa suốt.|A: Thanks. It rains all the time in this season. / A: Thank you. It's always raining this time of year.|thanks,thank you;rain,rains,raining;all the time,always;season,time of year|all the time=suốt
B: Ừ, nhưng mưa giúp không khí mát hơn.|B: Yes, but the rain makes the air cooler. / B: True, but the rain cools the air down.|but;rain;cooler,cool,cools;air|cool down=làm mát`),
 para:U(`Việt Nam là một trong những nước bị ảnh hưởng nặng nề bởi biến đổi khí hậu.|Vietnam is one of the countries most affected by climate change. / Vietnam is among the countries hit hardest by climate change.|Vietnam;one of,among;countries;most affected,hardest,severely affected;climate change|be affected by=bị ảnh hưởng bởi
Mực nước biển dâng đe dọa đồng bằng sông Cửu Long.|Rising sea levels threaten the Mekong Delta. / Sea level rise is a threat to the Mekong Delta.|rising,rise;sea level,sea levels;threaten,threat;Mekong Delta|threaten=đe dọa
Nhiều nông dân đã chuyển sang trồng các loại cây chịu mặn.|Many farmers have switched to growing salt-tolerant crops. / A lot of farmers now grow crops that can tolerate salt.|many,a lot of;farmers;switched,changed,now;grow,growing;salt-tolerant,tolerate salt;crops,plants|switch to=chuyển sang, salt-tolerant=chịu mặn
Đây là một cách thích nghi với hoàn cảnh mới.|This is one way of adapting to the new situation. / It is a way to adapt to new conditions.|way;adapt,adapting;new;situation,conditions,circumstances|adapt to=thích nghi với`)}
];
}
