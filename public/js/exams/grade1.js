
// public/js/exams/grade1.js
window.registerGradeExamBank(1, {
  pdfResources: [
    { term: 'hk1', title: 'Bộ 15 Đề kiểm tra Học kì 1 Toán Lớp 1 (Tuyển chọn)', source: 'Scribd PDF', badge: '15 Đề HK1', url: 'https://www.scribd.com/document/850610373/1-15-%C4%90%E1%BB%80-KI%E1%BB%82M-TRA-HK1-L%E1%BB%9AP-1' },
    { term: 'hk1', title: '25 Đề thi Học kì 1 Toán Lớp 1 Kết nối tri thức (Có đáp án)', source: 'VietJack', badge: '25 Đề KNTT', url: 'https://vietjack.com/de-kiem-tra-lop-1/de-thi-hoc-ki-1-toan-lop-1-co-dap-an-ket-noi-tri-thuc.jsp' },
    { term: 'hk2', title: 'Đề thi Học kì 2 Môn Toán Lớp 1 - Đề số 1 (Sách Kết nối)', source: 'Scribd PDF', badge: 'Đề chuẩn HK2', url: 'https://www.scribd.com/document/648563060/de-thi-hoc-ki-2-mon-toan-lop-1-de-so-1-sach-ket-noi' },
    { term: 'hk2', title: '15 Đề thi Toán Lớp 1 Học kì 2 sách Kết Nối Tri Thức', source: 'Gia Sư Sư Phạm', badge: '15 Đề HK2', url: 'https://giasusupham.com.vn/tai-lieu/15-de-thi-toan-lop-1-hoc-ky-2-sach-ket-noi-tri-thuc' }
  ],

  catalog: [
    {
      id: 'g1-hk1-1', term: 'hk1', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 1 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 1 Semester 1 Exam - Test #1',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/850610373/1-15-%C4%90%E1%BB%80-KI%E1%BB%82M-TRA-HK1-L%E1%BB%9AP-1',
      topics: 'Đếm đến 10, cộng trừ phạm vi 10, so sánh số, nhận biết hình phẳng cơ bản'
    },
    {
      id: 'g1-hk1-2', term: 'hk1', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 1 - Đề số 2 (Cánh Diều)',
      titleEn: 'Grade 1 Semester 1 Exam - Test #2',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://vietjack.com/de-kiem-tra-lop-1/de-thi-hoc-ki-1-toan-lop-1-co-dap-an-ket-noi-tri-thuc.jsp',
      topics: 'Tách gộp số phạm vi 10, điền dấu >, <, = và nhận diện khối lập phương - khối hộp chữ nhật'
    },
    {
      id: 'g1-hk1-3', term: 'hk1', order: 3, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 1 - Đề số 3 (Chân trời sáng tạo)',
      titleEn: 'Grade 1 Semester 1 Exam - Test #3',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/850610373/1-15-%C4%90%E1%BB%80-KI%E1%BB%82M-TRA-HK1-L%E1%BB%9AP-1',
      topics: 'Phép tính liên tiếp 3 số, bài toán thêm - bớt bằng hình ảnh, sắp xếp thứ tự số'
    },
    {
      id: 'g1-hk1-4', term: 'hk1', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 1 - Đề số 4 (Đề phát triển tư duy)',
      titleEn: 'Grade 1 Semester 1 Exam - Test #4 (Thinking Math)',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://vietjack.com/de-kiem-tra-lop-1/de-thi-hoc-ki-1-toan-lop-1-co-dap-an-ket-noi-tri-thuc.jsp',
      topics: 'Quy luật dãy số cách đều, tìm thành phần chưa biết trong phép cộng trừ, đếm hình'
    },
    {
      id: 'g1-hk1-5', term: 'hk1', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 1 - Đề số 5 (Đề phân loại Điểm 10)',
      titleEn: 'Grade 1 Semester 1 Exam - Test #5 (Honors)',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/850610373/1-15-%C4%90%E1%BB%80-KI%E1%BB%82M-TRA-HK1-L%E1%BB%9AP-1',
      topics: 'Cân bằng hai vế phép tính, toán đố thực tế có lời văn & tư duy ghép hình'
    },
    {
      id: 'g1-hk2-1', term: 'hk2', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 1 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 1 Semester 2 Exam - Test #1',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/648563060/de-thi-hoc-ki-2-mon-toan-lop-1-de-so-1-sach-ket-noi',
      topics: 'Các số đến 100, chục và đơn vị, cộng trừ không nhớ phạm vi 100, đo độ dài cm, xem giờ đúng'
    },
    {
      id: 'g1-hk2-2', term: 'hk2', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 1 - Đề số 2 (Cánh Diều)',
      titleEn: 'Grade 1 Semester 2 Exam - Test #2',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://giasusupham.com.vn/tai-lieu/15-de-thi-toan-lop-1-hoc-ky-2-sach-ket-noi-tri-thuc',
      topics: 'Phép tính số tròn chục, cộng trừ số có 2 chữ số với số có 1 chữ số, các ngày trong tuần'
    },
    {
      id: 'g1-hk2-3', term: 'hk2', order: 3, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 1 - Đề số 3 (Chân trời sáng tạo)',
      titleEn: 'Grade 1 Semester 2 Exam - Test #3',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/648563060/de-thi-hoc-ki-2-mon-toan-lop-1-de-so-1-sach-ket-noi',
      topics: 'So sánh số có 2 chữ số, toán có lời văn phạm vi 100, ước lượng và đo độ dài đoạn thẳng'
    },
    {
      id: 'g1-hk2-4', term: 'hk2', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 1 - Đề số 4 (Tổng hợp cuối năm)',
      titleEn: 'Grade 1 Semester 2 Exam - Test #4 (Final Review)',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://giasusupham.com.vn/tai-lieu/15-de-thi-toan-lop-1-hoc-ky-2-sach-ket-noi-tri-thuc',
      topics: 'Lập số có 2 chữ số, tìm số liền trước/liền sau, giải toán có lời văn & lịch tuần lễ'
    },
    {
      id: 'g1-hk2-5', term: 'hk2', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 1 - Đề số 5 (Đề nâng cao Điểm 10)',
      titleEn: 'Grade 1 Semester 2 Exam - Test #5 (Advanced)',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/648563060/de-thi-hoc-ki-2-mon-toan-lop-1-de-so-1-sach-ket-noi',
      topics: 'Cấu tạo số nâng cao, tìm số theo điều kiện, bài toán tuổi và đếm hình tam giác/vuông'
    }
  ],

  generateQuestions(examObj, { rand, shuffle, makeNumOpts }) {
    const id = examObj.id || '';
    const term = examObj.term;

    if (term === 'hk1') {
      if (id === 'g1-hk1-4' || id === 'g1-hk1-5') {
        const a1 = rand(3, 5), b1 = rand(2, 4);
        const s1 = a1 + b1;
        return [
          { q: `Câu 1: Điền số thích hợp vào chỗ chấm để hai vế bằng nhau: ${a1} + ${b1} = ${s1 + 2} - [ ? ]`, opts: ['2', '1', '3', '4'], ans: '2', exp: `Vế trái = ${a1} + ${b1} = ${s1}. Để vế phải cũng bằng ${s1} thì ${s1 + 2} - 2 = ${s1}.` },
          { q: `Câu 2: Cho dãy số theo quy luật: 1, 3, 5, 7, ... Số tiếp theo điền vào dấu ba chấm là:`, opts: ['9', '8', '10', '6'], ans: '9', exp: `Đây là dãy các số lẻ tăng thêm 2 đơn vị: 7 + 2 = 9.` },
          { q: `Câu 3: Có bao nhiêu số tự nhiên lớn hơn 4 và nhỏ hơn 9?`, opts: ['4 số', '3 số', '5 số', '6 số'], ans: '4 số', exp: `Các số lớn hơn 4 và nhỏ hơn 9 là: 5, 6, 7, 8 (có 4 số).` },
          { q: `Câu 4: An có 5 viên bi, Bình có nhiều hơn An 3 viên bi. Hỏi Bình có mấy viên bi?`, opts: ['8 viên bi', '2 viên bi', '7 viên bi', '9 viên bi'], ans: '8 viên bi', exp: `Số bi của Bình là: 5 + 3 = 8 (viên bi).` },
          { q: `Câu 5: Tìm số ở ô trống biết: 10 - [ ? ] + 2 = 6`, opts: ['6', '4', '5', '8'], ans: '6', exp: `Ta có 10 - [ ? ] = 6 - 2 = 4 ⇒ Số cần điền là 10 - 4 = 6.` },
          { q: `Câu 6: Mẹ mua 9 cái bánh, hai chị em đã ăn hết 4 cái bánh. Trên đĩa còn lại mấy cái bánh?`, opts: ['5 cái bánh', '6 cái bánh', '4 cái bánh', '3 cái bánh'], ans: '5 cái bánh', exp: `Số bánh còn lại là: 9 - 4 = 5 (cái bánh).` },
          { q: `Câu 7: Ghép hai hình vuông bằng nhau cạnh nhau ta được một hình gì?`, opts: ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác', 'Khối cầu'], ans: 'Hình chữ nhật', exp: `Ghép 2 hình vuông bằng nhau sát cạnh nhau sẽ tạo thành một hình chữ nhật.` },
          { q: `Câu 8: Số lớn nhất có một chữ số trừ đi số bé nhất có một chữ số (khác 0) bằng bao nhiêu?`, opts: ['8', '9', '7', '10'], ans: '8', exp: `Số lớn nhất có 1 chữ số là 9, số bé nhất khác 0 là 1. Ta có 9 - 1 = 8.` },
          { q: `Câu 9: Trên sân có 3 con gà trống và 6 con gà mái. Hỏi trên sân có tất cả bao nhiêu con gà?`, opts: ['9 con gà', '8 con gà', '7 con gà', '10 con gà'], ans: '9 con gà', exp: `Tổng số gà trên sân là: 3 + 6 = 9 (con gà).` },
          { q: `Câu 10: Một hình vuông khi kẻ thêm 1 đường chéo nối 2 đỉnh đối diện thì tạo thành mấy hình tam giác?`, opts: ['2 hình tam giác', '3 hình tam giác', '4 hình tam giác', '1 hình tam giác'], ans: '2 hình tam giác', exp: `Một đường chéo chia hình vuông thành 2 hình tam giác bằng nhau.` }
        ];
      }

      const a1 = rand(3, 6), b1 = rand(2, 10 - a1);
      const a2 = rand(6, 10), b2 = rand(2, a2 - 1);
      const x3 = rand(2, 5), s3 = x3 + rand(3, 5);
      const nums4 = shuffle([rand(1, 3), rand(4, 6), rand(7, 8), rand(9, 10)]);
      const max4 = Math.max(...nums4);
      const a5 = rand(2, 4), b5 = rand(2, 3), c5 = rand(1, 2);
      const apples = rand(4, 6), more = rand(2, 4);
      const birds = rand(7, 10), fly = rand(2, 5);
      const n9 = rand(5, 8);
      return [
        { q: `Câu 1: Kết quả của phép tính ${a1} + ${b1} là bao nhiêu?`, opts: makeNumOpts(a1 + b1, 1), ans: `${a1 + b1}`, exp: `Ta đếm thêm ${b1} bắt đầu từ ${a1}: ${a1} + ${b1} = ${a1 + b1}.` },
        { q: `Câu 2: Kết quả của phép trừ ${a2} - ${b2} là:`, opts: makeNumOpts(a2 - b2, 1), ans: `${a2 - b2}`, exp: `Có ${a2} bớt đi ${b2} còn lại ${a2 - b2}.` },
        { q: `Câu 3: Số thích hợp điền vào ô trống: [ ? ] + ${s3 - x3} = ${s3}`, opts: makeNumOpts(x3, 1), ans: `${x3}`, exp: `Vì ${x3} + ${s3 - x3} = ${s3} nên số cần điền là ${x3}.` },
        { q: `Câu 4: Trong các số: ${nums4.join(', ')}, số nào LỚN NHẤT?`, opts: nums4.map(String), ans: `${max4}`, exp: `So sánh các số đã cho, số lớn nhất là ${max4}.` },
        { q: `Câu 5: Tính giá trị dãy phép tính: ${a5} + ${b5} - ${c5} = ?`, opts: makeNumOpts(a5 + b5 - c5, 1), ans: `${a5 + b5 - c5}`, exp: `Thực hiện từ trái sang phải: ${a5} + ${b5} = ${a5 + b5}, sau đó ${a5 + b5} - ${c5} = ${a5 + b5 - c5}.` },
        { q: `Câu 6: Trên đĩa có ${apples} quả táo, mẹ bỏ thêm ${more} quả táo nữa. Hỏi trên đĩa có tất cả bao nhiêu quả táo?`, opts: makeNumOpts(apples + more, 1, ' quả'), ans: `${apples + more} quả`, exp: `Số quả táo có tất cả là: ${apples} + ${more} = ${apples + more} (quả).` },
        { q: `Câu 7: Trên cành cây có ${birds} con chim, sau đó ${fly} con bay đi. Hỏi trên cành còn lại mấy con chim?`, opts: makeNumOpts(birds - fly, 1, ' con'), ans: `${birds - fly} con`, exp: `Số chim còn lại là: ${birds} - ${fly} = ${birds - fly} (con).` },
        { q: `Câu 8: Hình nào dưới đây có 3 cạnh và 3 góc?`, opts: ['Hình tam giác', 'Hình tròn', 'Hình vuông', 'Khối lập phương'], ans: 'Hình tam giác', exp: `Hình tam giác là hình phẳng có 3 cạnh và 3 góc.` },
        { q: `Câu 9: Số liền sau của số ${n9} là số nào?`, opts: makeNumOpts(n9 + 1, 1), ans: `${n9 + 1}`, exp: `Muốn tìm số liền sau của ${n9}, ta lấy ${n9} + 1 = ${n9 + 1}.` },
        { q: `Câu 10: Dãy số nào dưới đây được sắp xếp theo thứ tự từ BÉ đến LỚN?`, opts: ['2, 5, 7, 9', '9, 7, 5, 2', '2, 8, 4, 9', '5, 2, 7, 10'], ans: '2, 5, 7, 9', exp: `Vì 2 < 5 < 7 < 9 nên dãy 2, 5, 7, 9 được xếp từ bé đến lớn.` }
      ];
    }

    // HK2 Lớp 1
    if (id === 'g1-hk2-4' || id === 'g1-hk2-5') {
      return [
        { q: 'Câu 1: Từ ba chữ số 2, 5, 8 có thể lập được bao nhiêu số có hai chữ số KHÁC NHAU?', opts: ['6 số', '4 số', '9 số', '8 số'], ans: '6 số', exp: 'Các số lập được là: 25, 28, 52, 58, 82, 85 (tất cả 6 số).' },
        { q: 'Câu 2: Số có hai chữ số giống nhau mà tổng hai chữ số bằng 8 là số nào?', opts: ['44', '88', '26', '62'], ans: '44', exp: 'Vì 4 + 4 = 8 và hai chữ số giống nhau nên số đó là 44.' },
        { q: 'Câu 3: Hôm nay là Thứ Tư ngày 12 tháng 5. Hỏi Thứ Năm tuần liền sau là ngày mấy tháng 5?', opts: ['Ngày 20', 'Ngày 19', 'Ngày 13', 'Ngày 18'], ans: 'Ngày 20', exp: 'Thứ Tư tuần sau là ngày 12 + 7 = 19. Vậy Thứ Năm tuần sau là ngày 20.' },
        { q: 'Câu 4: Tìm một số biết rằng lấy số đó cộng với 23 rồi trừ đi 11 thì được kết quả là 47:', opts: ['35', '59', '25', '45'], ans: '35', exp: 'Trước khi trừ 11 là 47 + 11 = 58. Số ban đầu là 58 - 23 = 35.' },
        { q: 'Câu 5: Năm nay anh 10 tuổi, em 6 tuổi. Hỏi 3 năm nữa anh hơn em mấy tuổi?', opts: ['4 tuổi', '7 tuổi', '3 tuổi', '5 tuổi'], ans: '4 tuổi', exp: 'Hiệu số tuổi của hai anh em không đổi theo thời gian: 10 - 6 = 4 (tuổi).' },
        { q: 'Câu 6: Băng giấy xanh dài 35cm, băng giấy đỏ dài hơn băng giấy xanh 14cm. Độ dài băng giấy đỏ là:', opts: ['49cm', '21cm', '45cm', '59cm'], ans: '49cm', exp: 'Độ dài băng giấy đỏ là: 35 + 14 = 49 (cm).' },
        { q: 'Câu 7: Số bé nhất có hai chữ số cộng với số lớn nhất có một chữ số bằng bao nhiêu?', opts: ['19', '18', '20', '99'], ans: '19', exp: 'Số bé nhất có 2 chữ số là 10, số lớn nhất có 1 chữ số là 9. Tổng = 10 + 9 = 19.' },
        { q: 'Câu 8: Lúc 9 giờ đúng, kim ngắn và kim dài trên mặt đồng hồ chỉ như thế nào?', opts: ['Kim ngắn chỉ số 9, kim dài chỉ số 12', 'Kim ngắn chỉ số 12, kim dài chỉ số 9', 'Hai kim cùng chỉ số 9', 'Kim ngắn chỉ số 9, kim dài chỉ số 6'], ans: 'Kim ngắn chỉ số 9, kim dài chỉ số 12', exp: '9 giờ đúng thì kim giờ (ngắn) chỉ số 9, kim phút (dài) chỉ số 12.' },
        { q: 'Câu 9: Tổ 1 trồng được 24 cây hoa, Tổ 2 trồng được 35 cây hoa. Cả hai tổ trồng được tất cả bao nhiêu cây hoa?', opts: ['59 cây hoa', '49 cây hoa', '58 cây hoa', '11 cây hoa'], ans: '59 cây hoa', exp: 'Tổng số cây hoa là: 24 + 35 = 59 (cây hoa).' },
        { q: 'Câu 10: Điền dấu thích hợp vào chỗ chấm: (42 + 16) ... (89 - 31)', opts: ['=', '>', '<', 'Không so sánh được'], ans: '=', exp: 'Vì 42 + 16 = 58 và 89 - 31 = 58 nên hai vế bằng nhau (=).' }
      ];
    }

    const t1 = rand(2, 8), o1 = rand(1, 9);
    const num1 = t1 * 10 + o1;
    const a2 = rand(2, 5) * 10 + rand(1, 4), b2 = rand(1, 3) * 10 + rand(1, 4);
    const a3 = rand(6, 9) * 10 + rand(5, 8), b3 = rand(2, 4) * 10 + rand(1, 4);
    const cm1 = rand(10, 25), cm2 = rand(10, 20);
    const hr = rand(1, 11);
    const n6 = rand(30, 89);
    const total7 = 48, sold7 = 23;
    const a10 = 30, b10 = 40, c10 = 20;
    return [
      { q: `Câu 1: Số gồm ${t1} chục và ${o1} đơn vị được viết là:`, opts: shuffle([`${num1}`, `${o1 * 10 + t1}`, `${t1}0${o1}`, `${num1 + 10}`]), ans: `${num1}`, exp: `${t1} chục là ${t1 * 10}, thêm ${o1} đơn vị là ${num1}.` },
      { q: `Câu 2: Kết quả của phép cộng ${a2} + ${b2} là:`, opts: makeNumOpts(a2 + b2, 10), ans: `${a2 + b2}`, exp: `Cộng hàng đơn vị và hàng chục tương ứng: ${a2} + ${b2} = ${a2 + b2}.` },
      { q: `Câu 3: Kết quả của phép trừ ${a3} - ${b3} là:`, opts: makeNumOpts(a3 - b3, 10), ans: `${a3 - b3}`, exp: `Trừ hàng đơn vị và hàng chục tương ứng: ${a3} - ${b3} = ${a3 - b3}.` },
      { q: `Câu 4: Tính: ${cm1}cm + ${cm2}cm = ?`, opts: makeNumOpts(cm1 + cm2, 5, 'cm'), ans: `${cm1 + cm2}cm`, exp: `Ta lấy ${cm1} + ${cm2} = ${cm1 + cm2} và giữ nguyên đơn vị cm.` },
      { q: `Câu 5: Khi kim dài chỉ đúng số 12, kim ngắn chỉ đúng số ${hr} thì đồng hồ chỉ mấy giờ?`, opts: [`${hr} giờ`, `${hr + 1} giờ`, `12 giờ`, `${hr} giờ rưỡi`], ans: `${hr} giờ`, exp: `Kim dài chỉ số 12, kim ngắn chỉ số ${hr} là ${hr} giờ đúng.` },
      { q: `Câu 6: Số liền trước của số ${n6} là:`, opts: makeNumOpts(n6 - 1, 1), ans: `${n6 - 1}`, exp: `Số liền trước của ${n6} là ${n6} - 1 = ${n6 - 1}.` },
      { q: `Câu 7: Nhà Lan có ${total7} quả trứng, mẹ đã đem bán ${sold7} quả. Hỏi nhà Lan còn lại bao nhiêu quả trứng?`, opts: makeNumOpts(total7 - sold7, 2, ' quả'), ans: `${total7 - sold7} quả`, exp: `Số trứng còn lại là: ${total7} - ${sold7} = ${total7 - sold7} (quả).` },
      { q: `Câu 8: Một tuần lễ có tất cả bao nhiêu ngày?`, opts: ['7 ngày', '5 ngày', '6 ngày', '10 ngày'], ans: '7 ngày', exp: `Một tuần lễ có 7 ngày (từ Thứ Hai đến Chủ Nhật).` },
      { q: `Câu 9: Số tròn chục lớn nhất có hai chữ số là số nào?`, opts: ['90', '99', '80', '100'], ans: '90', exp: `Các số tròn chục có 2 chữ số là 10, 20, ..., 90. Số lớn nhất là 90.` },
      { q: `Câu 10: Tính nhẩm: ${a10} + ${b10} - ${c10} = ?`, opts: makeNumOpts(a10 + b10 - c10, 10), ans: `${a10 + b10 - c10}`, exp: `${a10} + ${b10} = 70; 70 - ${c10} = 50.` }
    ];
  }
});
