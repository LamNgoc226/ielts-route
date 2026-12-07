/* Tham số cấu âm cho hình minh họa phát âm (khóa = chỉ số bài trong học phần "Nguyên âm và phụ âm").
   Phụ âm: c:[vị trí, cách phát âm, hữu thanh, môi]. Nguyên âm: v:[độ cao 0 cao→3 thấp, độ lùi 0 trước→2 sau, môi], d: điểm cuối của nguyên âm đôi. */
window.PH = {
 1:{c:['bilabial','stop',1,'closed']}, 2:{c:['alveolar','stop',1,'neutral']}, 3:{c:['postalveolar','affricate',1,'round']},
 4:{c:['postalveolar','fricative',1,'round']}, 5:{c:['labiodental','fricative',0,'teeth']}, 6:{c:['velar','stop',1,'neutral']},
 7:{c:['glottal','fricative',0,'open']}, 8:{c:['velar','stop',0,'neutral']}, 9:{c:['alveolar','lateral',1,'neutral']},
 10:{c:['bilabial','nasal',1,'closed']}, 11:{c:['alveolar','nasal',1,'neutral']}, 12:{c:['velar','nasal',1,'neutral']},
 13:{c:['bilabial','stop',0,'closed']}, 14:{c:['retroflex','approximant',1,'round']}, 15:{c:['alveolar','fricative',0,'spread']},
 16:{c:['postalveolar','fricative',0,'round']}, 17:{c:['alveolar','stop',0,'neutral']}, 18:{c:['postalveolar','affricate',0,'round']},
 19:{c:['dental','fricative',0,'tongue']}, 20:{c:['dental','fricative',1,'tongue']}, 21:{c:['labiodental','fricative',1,'teeth']},
 22:{c:['labiovelar','approximant',1,'round']}, 23:{c:['palatal','approximant',1,'spread']}, 24:{c:['alveolar','fricative',1,'spread']},
 26:{v:[0,0,'spread']}, 27:{v:[0.7,0.35,'spread']}, 28:{v:[1.3,0.1,'spread'], d:[0.7,0.35]}, 29:{v:[2.7,0.15,'open']},
 30:{v:[1.8,0.1,'spread']}, 31:{v:[1.5,1,'neutral']}, 32:{v:[2.2,1.2,'neutral']}, 33:{v:[0,2,'round']}, 34:{v:[0.7,1.7,'round']},
 35:{v:[1.5,1,'neutral'], d:[0.7,1.7], r:1}, 36:{v:[3,2,'open']}, 37:{v:[3,0.8,'open'], d:[0.7,0.35]}, 38:{v:[3,0.8,'open'], d:[0.7,1.7], r:1},
 39:{v:[1.9,2,'round'], d:[0.7,0.35]}, 40:{v:[1.6,1,'neutral']},
 41:{seq:[8,22]}, 42:{seq:[15,17]}, 43:{seq:[15,8]}, 44:{seq:[8,15]}, 45:{seq:[15,13]}, 46:{seq:[15,9]},
 49:{seq:[15,24]}, 50:{seq:[17,2]}, 0:{seq:[15,24]}
};
window.PH_LABEL = {
 bilabial:'Hai môi', labiodental:'Môi dưới – răng trên', dental:'Lưỡi giữa hai hàm răng', alveolar:'Đầu lưỡi – lợi trên',
 postalveolar:'Lưỡi sau lợi (vòm–lợi)', retroflex:'Đầu lưỡi cong lên (không chạm)', palatal:'Mặt lưỡi – vòm cứng', velar:'Cuống lưỡi – ngạc mềm',
 labiovelar:'Tròn môi + cuống lưỡi nâng', glottal:'Thanh hầu (cổ họng)',
 stop:'Âm tắc: chặn hơi hoàn toàn rồi bật ra', fricative:'Âm xát: hơi thoát qua khe hẹp, nghe tiếng xì liên tục',
 affricate:'Âm tắc–xát: chặn rồi xả thành tiếng xát', nasal:'Âm mũi: ngạc mềm hạ, hơi đi qua mũi',
 lateral:'Âm bên: hơi thoát hai bên lưỡi', approximant:'Âm tiếp cận: hai bộ phận lại gần nhưng không tạo tiếng xát',
 closed:'Môi khép kín', teeth:'Răng trên chạm môi dưới', tongue:'Đầu lưỡi thò nhẹ giữa hai hàm răng', round:'Môi tròn, hơi chu ra',
 spread:'Môi dẹt, kéo sang hai bên', open:'Miệng mở rộng', neutral:'Môi thả lỏng tự nhiên'
};
