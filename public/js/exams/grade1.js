// public/js/exams/grade1.js
window.registerGradeExamBank(1, {
  pdfResources: [
    {
      term: 'hk1',
      title: 'Bộ đề ôn tập & kiểm tra Toán Lớp 1 (Ly Li - Scribd Embed)',
      source: 'Scribd Embed',
      badge: 'Bộ Đề Toán 1 (Scribd)',
      embedType: 'scribd',
      url: 'https://www.scribd.com/document/531654378/Bo-de-toan-lop-1#from_embed',
      embedUrl: 'https://www.scribd.com/embeds/531654378/content?start_page=1&view_mode=scroll&access_key=key-aAkuKEAY36brPGjmPzSc',
      authorName: 'Ly Li',
      authorUrl: 'https://www.scribd.com/user/402368366/Ly-Li#from_embed',
      slugTitle: 'Bo-de-toan-lop-1'
    },
    {
      term: 'hk1',
      title: 'Bộ 15 Đề kiểm tra Học kì 1 Toán Lớp 1 (Tuyển chọn)',
      source: 'Scribd PDF',
      badge: '15 Đề HK1',
      url: 'https://www.scribd.com/document/850610373/1-15-%C4%90%E1%BB%80-KI%E1%BB%82M-TRA-HK1-L%E1%BB%9AP-1'
    },
    {
      term: 'hk1',
      title: '25 Đề thi Học kì 1 Toán Lớp 1 Kết nối tri thức (Có đáp án)',
      source: 'VietJack',
      badge: '25 Đề KNTT',
      url: 'https://vietjack.com/de-kiem-tra-lop-1/de-thi-hoc-ki-1-toan-lop-1-co-dap-an-ket-noi-tri-thuc.jsp'
    },
    {
      term: 'hk2',
      title: 'Bộ 10 Đề thi Toán Lớp 1 Học kì 2 sách Cánh Diều (Có đáp án - Trần Hân)',
      source: 'Scribd Embed',
      badge: '10 Đề Cánh Diều HK2',
      embedType: 'scribd',
      url: 'https://www.scribd.com/document/729782301/bo-10-de-thi-toan-lop-1-hoc-ki-2-sach-canh-dieu-co-dap-an-D5XFTksN3YCVp4-020212#from_embed',
      embedUrl: 'https://www.scribd.com/embeds/729782301/content?start_page=1&view_mode=scroll&access_key=key-eIzJ222Gz8rxVby7pN1k',
      authorName: 'Trần Hân',
      authorUrl: 'https://www.scribd.com/user/554006440/Tr%E1%BA%A7n-Han#from_embed',
      slugTitle: 'bo_10_de_thi_toan_lop_1_hoc_ki_2_sach_canh_dieu_co_dap_an'
    },
    {
      term: 'hk2',
      title: 'Tuyển tập Đề thi Học kì 2 môn Toán - Tiếng Việt Lớp 1 (Bồi dưỡng Toán tiểu học)',
      source: 'SlideShare Embed',
      badge: 'Tuyển tập HK2 Lớp 1',
      embedType: 'slideshare',
      url: 'https://www.slideshare.net/slideshow/tuyn-tp-thi-hc-k-2-mn-ton-ting-vit-lp-1/73643724',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/p95w1ge3DNw25M',
      authorName: 'Bồi dưỡng Toán tiểu học',
      authorUrl: 'https://www.slideshare.net/boiduongtoantieuhoc',
      slugTitle: 'tuyn-tp-thi-hc-k-2-mn-ton-ting-vit-lp-1'
    },
    {
      term: 'hk2',
      title: 'Đề thi Học kì 2 Môn Toán Lớp 1 - Đề số 1 (Sách Kết nối)',
      source: 'Scribd PDF',
      badge: 'Đề chuẩn HK2',
      url: 'https://www.scribd.com/document/648563060/de-thi-hoc-ki-2-mon-toan-lop-1-de-so-1-sach-ket-noi'
    },
    {
      term: 'hk2',
      title: '15 Đề thi Toán Lớp 1 Học kì 2 sách Kết Nối Tri Thức',
      source: 'Gia Sư Sư Phạm',
      badge: '15 Đề HK2',
      url: 'https://giasusupham.com.vn/tai-lieu/15-de-thi-toan-lop-1-hoc-ky-2-sach-ket-noi-tri-thuc'
    }
  ],

  catalog: [
    // HỌC KÌ 1 (5 ĐỀ)
    {
      id: 'g1-hk1-1', term: 'hk1', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 1 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 1 Semester 1 Exam - Test #1',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/531654378/Bo-de-toan-lop-1#from_embed',
      topics: 'Đếm đến 10, cộng trừ trong phạm vi 10, so sánh số, nhận biết hình phẳng (vuông, tròn, tam giác)'
    },
    {
      id: 'g1-hk1-2', term: 'hk1', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 1 - Đề số 2 (Cánh Diều)',
      titleEn: 'Grade 1 Semester 1 Exam - Test #2',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/850610373/1-15-%C4%90%E1%BB%80-KI%E1%BB%82M-TRA-HK1-L%E1%BB%9AP-1',
      topics: 'Phép cộng trừ phạm vi 10, điền dấu >, <, =, số liền trước - liền sau và khối lập phương, khối hộp chữ nhật'
    },
    {
      id: 'g1-hk1-3', term: 'hk1', order: 3, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 1 - Đề số 3 (Chân trời sáng tạo)',
      titleEn: 'Grade 1 Semester 1 Exam - Test #3',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://vietjack.com/de-kiem-tra-lop-1/de-thi-hoc-ki-1-toan-lop-1-co-dap-an-ket-noi-tri-thuc.jsp',
      topics: 'Tách - gộp số trong phạm vi 10, dãy phép tính 2 bước, bài toán có lời văn thêm/bớt và quy luật hình'
    },
    {
      id: 'g1-hk1-4', term: 'hk1', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 1 - Đề số 4 (Đề Ôn luyện Tổng hợp)',
      titleEn: 'Grade 1 Semester 1 Exam - Test #4 (Comprehensive)',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/531654378/Bo-de-toan-lop-1#from_embed',
      topics: 'Tìm thành phần chưa biết trong phép cộng trừ phạm vi 10, sắp xếp dãy số và đếm hình trực quan'
    },
    {
      id: 'g1-hk1-5', term: 'hk1', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 1 - Đề số 5 (Đề Phân loại Khá - Giỏi)',
      titleEn: 'Grade 1 Semester 1 Exam - Test #5 (Advanced)',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/850610373/1-15-%C4%90%E1%BB%80-KI%E1%BB%82M-TRA-HK1-L%E1%BB%9AP-1',
      topics: 'Các bài toán tư duy điền số cân bằng hai vế, đếm hình ghép và toán đố suy luận lấy điểm 10'
    },

    // HỌC KÌ 2 (5 ĐỀ)
    {
      id: 'g1-hk2-1', term: 'hk2', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 1 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 1 Semester 2 Exam - Test #1',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/648563060/de-thi-hoc-ki-2-mon-toan-lop-1-de-so-1-sach-ket-noi',
      topics: 'Chục và đơn vị, các số đến 100, cộng trừ không nhớ phạm vi 100, đo độ dài cm & xem giờ đúng'
    },
    {
      id: 'g1-hk2-2', term: 'hk2', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 1 - Đề số 2 (Bộ 10 Đề Cánh Diều - Trần Hân)',
      titleEn: 'Grade 1 Semester 2 Exam - Test #2 (Canh Dieu)',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/729782301/bo-10-de-thi-toan-lop-1-hoc-ki-2-sach-canh-dieu-co-dap-an-D5XFTksN3YCVp4-020212#from_embed',
      topics: 'So sánh các số có hai chữ số, cộng trừ số tròn chục, các ngày trong tuần lễ & bài toán có lời văn'
    },
    {
      id: 'g1-hk2-3', term: 'hk2', order: 3, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 1 - Đề số 3 (Tuyển tập Bồi dưỡng Toán Tiểu học)',
      titleEn: 'Grade 1 Semester 2 Exam - Test #3',
      durationMin: 20, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/tuyn-tp-thi-hc-k-2-mn-ton-ting-vit-lp-1/73643724',
      topics: 'Cộng trừ số có hai chữ số với số có một/hai chữ số (không nhớ), độ dài đoạn thẳng cm & xem lịch'
    },
    {
      id: 'g1-hk2-4', term: 'hk2', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 1 - Đề số 4 (Đề Tổng hợp Cuối năm)',
      titleEn: 'Grade 1 Semester 2 Exam - Test #4 (Final Review)',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://giasusupham.com.vn/tai-lieu/15-de-thi-toan-lop-1-hoc-ky-2-sach-ket-noi-tri-thuc',
      topics: 'Ôn tập toàn diện số học trong phạm vi 100, dãy phép tính cộng trừ kết hợp và hình học phẳng'
    },
    {
      id: 'g1-hk2-5', term: 'hk2', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 1 - Đề số 5 (Đề Nâng cao Điểm 10)',
      titleEn: 'Grade 1 Semester 2 Exam - Test #5 (Honors)',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/tuyn-tp-thi-hc-k-2-mn-ton-ting-vit-lp-1/73643724',
      topics: 'Bài toán lập số có hai chữ số, tìm số theo điều kiện chục - đơn vị và toán tư duy cuối năm Lớp 1'
    }
  ],

  generateQuestions(examObj, utils) {
    const { rand, shuffle, makeNumOpts } = utils;
    const term = examObj.term;
    const order = examObj.order || 1;

    if (term === 'hk1') {
      if (order === 4 || order === 5) {
        return [
          { q: 'Câu 1: Số nào điền vào chỗ chấm để hai vế bằng nhau: 4 + 5 = 10 - [ ? ]', opts: ['1', '2', '3', '0'], ans: '1', exp: 'Vì 4 + 5 = 9, mà 10 - 1 = 9 nên số cần điền là 1.' },
          { q: 'Câu 2: Trong các số 0, 4, 7, 10, hiệu của số lớn nhất và số bé nhất là:', opts: ['10', '6', '7', '3'], ans: '10', exp: 'Số lớn nhất là 10, số bé nhất là 0. Hiệu là 10 - 0 = 10.' },
          { q: 'Câu 3: Tính giá trị dãy phép tính: 10 - 4 + 3 - 2 = ?', opts: ['7', '6', '8', '5'], ans: '7', exp: '10 - 4 = 6; 6 + 3 = 9; 9 - 2 = 7.' },
          { q: 'Câu 4: An có 5 viên bi, Bình có nhiều hơn An 3 viên bi. Hỏi Bình có mấy viên bi?', opts: ['8 viên bi', '2 viên bi', '7 viên bi', '9 viên bi'], ans: '8 viên bi', exp: 'Số viên bi của Bình là: 5 + 3 = 8 (viên bi).' },
          { q: 'Câu 5: Số vừa lớn hơn 6 vừa bé hơn 9 mà là số chẵn là số nào?', opts: ['8', '7', '6', '10'], ans: '8', exp: 'Các số lớn hơn 6 và bé hơn 9 là 7 và 8. Trong đó số chẵn là 8.' },
          { q: 'Câu 6: Một khối lập phương (như con xúc xắc) có tất cả bao nhiêu mặt phẳng?', opts: ['6 mặt', '4 mặt', '8 mặt', '5 mặt'], ans: '6 mặt', exp: 'Khối lập phương có 6 mặt đều là các hình vuông.' },
          { q: 'Câu 7: Điền số tiếp theo vào dãy quy luật: 1, 3, 5, 7, [ ? ]', opts: ['9', '8', '10', '6'], ans: '9', exp: 'Dãy các số lẻ tăng thêm 2 đơn vị: 7 + 2 = 9.' },
          { q: 'Câu 8: Mẹ mua 9 cái bánh, hai anh em ăn hết 4 cái bánh. Hỏi còn lại mấy cái bánh?', opts: ['5 cái bánh', '6 cái bánh', '4 cái bánh', '3 cái bánh'], ans: '5 cái bánh', exp: 'Số bánh còn lại: 9 - 4 = 5 (cái bánh).' },
          { q: 'Câu 9: Có bao nhiêu số tự nhiên từ 0 đến 9?', opts: ['10 số', '9 số', '8 số', '11 số'], ans: '10 số', exp: 'Từ 0 đến 9 có tất cả 10 số.' },
          { q: 'Câu 10: Ghép 2 hình tam giác vuông giống hệt nhau sát cạnh nhau có thể tạo thành hình gì?', opts: ['Hình vuông hoặc hình tam giác lớn', 'Hình tròn', 'Khối cầu', 'Không ghép được'], ans: 'Hình vuông hoặc hình tam giác lớn', exp: 'Ghép 2 hình tam giác vuông cân bằng nhau theo cạnh dài nhất sẽ tạo thành hình vuông (hoặc ghép cạnh góc vuông tạo thành tam giác lớn).' }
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

    // HK2 LỚP 1
    if (order === 4 || order === 5) {
      return [
        { q: 'Câu 1: Số có hai chữ số mà chữ số hàng chục là 7 và chữ số hàng đơn vị bằng chữ số hàng chục là:', opts: ['77', '70', '71', '17'], ans: '77', exp: 'Hàng chục là 7, hàng đơn vị cũng là 7 nên số đó là 77.' },
        { q: 'Câu 2: Hiệu của số lớn nhất có hai chữ số (99) và số lớn nhất có một chữ số (9) là:', opts: ['90', '89', '99', '80'], ans: '90', exp: '99 - 9 = 90.' },
        { q: 'Câu 3: Tìm số điền vào ô trống: [ ? ] - 24 = 51', opts: ['75', '27', '74', '65'], ans: '75', exp: 'Ta lấy 51 + 24 = 75.' },
        { q: 'Câu 4: Hôm nay là Thứ Năm ngày 12 tháng 5. Hỏi ngày mai là Thứ mấy, ngày bao nhiêu?', opts: ['Thứ Sáu ngày 13 tháng 5', 'Thứ Tư ngày 11 tháng 5', 'Thứ Bảy ngày 14 tháng 5', 'Thứ Sáu ngày 12 tháng 5'], ans: 'Thứ Sáu ngày 13 tháng 5', exp: 'Sau Thứ Năm ngày 12 là Thứ Sáu ngày 13.' },
        { q: 'Câu 5: Đoạn thẳng AB dài 15cm, đoạn thẳng BC dài 12cm. Tổng độ dài hai đoạn thẳng đó là:', opts: ['27 cm', '3 cm', '25 cm', '28 cm'], ans: '27 cm', exp: '15cm + 12cm = 27cm.' },
        { q: 'Câu 6: Lớp 1A có 35 bạn, trong đó có 15 bạn nữ. Hỏi lớp 1A có bao nhiêu bạn nam?', opts: ['20 bạn nam', '50 bạn nam', '15 bạn nam', '25 bạn nam'], ans: '20 bạn nam', exp: 'Số bạn nam = 35 - 15 = 20 (bạn).' },
        { q: 'Câu 7: Từ ba chữ số 2, 0, 5 có thể lập được bao nhiêu số có hai chữ số khác nhau?', opts: ['4 số (20, 25, 50, 52)', '6 số', '3 số', '5 số'], ans: '4 số (20, 25, 50, 52)', exp: 'Chữ số hàng chục khác 0 nên có 4 số: 20, 25, 50, 52.' },
        { q: 'Câu 8: Tính: 86 - 36 + 25 = ?', opts: ['75', '65', '50', '85'], ans: '75', exp: '86 - 36 = 50; 50 + 25 = 75.' },
        { q: 'Câu 9: Số tròn chục liền sau của 60 là số nào?', opts: ['70', '61', '50', '80'], ans: '70', exp: 'Các số tròn chục: 50, 60, 70, 80. Số tròn chục liền sau 60 là 70.' },
        { q: 'Câu 10: Bố đi công tác 1 tuần lễ và 2 ngày. Hỏi bố đi công tác tất cả bao nhiêu ngày?', opts: ['9 ngày', '7 ngày', '8 ngày', '12 ngày'], ans: '9 ngày', exp: '1 tuần lễ = 7 ngày. Vậy 7 + 2 = 9 (ngày).' }
      ];
    }

    const t1 = rand(2, 8), o1 = rand(1, 9), num1 = t1 * 10 + o1;
    const a2 = rand(2, 5) * 10 + rand(1, 4), b2 = rand(1, 3) * 10 + rand(1, 4);
    const a3 = rand(6, 9) * 10 + rand(5, 8), b3 = rand(2, 4) * 10 + rand(1, 4);
    const cm1 = rand(10, 25), cm2 = rand(10, 20);
    const hr = rand(1, 11);
    const n6 = rand(30, 89);

    return [
      { q: `Câu 1: Số gồm ${t1} chục và ${o1} đơn vị được viết là:`, opts: shuffle([`${num1}`, `${o1 * 10 + t1}`, `${t1}0${o1}`, `${num1 + 10}`]), ans: `${num1}`, exp: `${t1} chục là ${t1 * 10}, thêm ${o1} đơn vị là ${num1}.` },
      { q: `Câu 2: Kết quả của phép cộng ${a2} + ${b2} là:`, opts: makeNumOpts(a2 + b2, 10), ans: `${a2 + b2}`, exp: `Cộng hàng đơn vị và hàng chục tương ứng: ${a2} + ${b2} = ${a2 + b2}.` },
      { q: `Câu 3: Kết quả của phép trừ ${a3} - ${b3} là:`, opts: makeNumOpts(a3 - b3, 10), ans: `${a3 - b3}`, exp: `Trừ hàng đơn vị và hàng chục tương ứng: ${a3} - ${b3} = ${a3 - b3}.` },
      { q: `Câu 4: Tính: ${cm1}cm + ${cm2}cm = ?`, opts: makeNumOpts(cm1 + cm2, 5, 'cm'), ans: `${cm1 + cm2}cm`, exp: `Ta lấy ${cm1} + ${cm2} = ${cm1 + cm2} và giữ nguyên đơn vị cm.` },
      { q: `Câu 5: Khi kim dài chỉ đúng số 12, kim ngắn chỉ đúng số ${hr} thì đồng hồ chỉ mấy giờ?`, opts: [`${hr} giờ`, `${hr + 1} giờ`, `12 giờ`, `${hr} giờ rưỡi`], ans: `${hr} giờ`, exp: `Kim dài chỉ số 12, kim ngắn chỉ số ${hr} là ${hr} giờ đúng.` },
      { q: `Câu 6: Số liền trước của số ${n6} là:`, opts: makeNumOpts(n6 - 1, 1), ans: `${n6 - 1}`, exp: `Số liền trước của ${n6} là ${n6} - 1 = ${n6 - 1}.` },
      { q: `Câu 7: Nhà Lan có 48 quả trứng, mẹ đã đem bán 23 quả. Hỏi nhà Lan còn lại bao nhiêu quả trứng?`, opts: makeNumOpts(25, 2, ' quả'), ans: `25 quả`, exp: `Số trứng còn lại là: 48 - 23 = 25 (quả).` },
      { q: `Câu 8: Một tuần lễ có tất cả bao nhiêu ngày?`, opts: ['7 ngày', '5 ngày', '6 ngày', '10 ngày'], ans: '7 ngày', exp: `Một tuần lễ có 7 ngày (từ Thứ Hai đến Chủ Nhật).` },
      { q: `Câu 9: Số tròn chục lớn nhất có hai chữ số là số nào?`, opts: ['90', '99', '80', '100'], ans: '90', exp: `Các số tròn chục có 2 chữ số là 10, 20, ..., 90. Số lớn nhất là 90.` },
      { q: `Câu 10: Tính nhẩm: 30 + 40 - 20 = ?`, opts: ['50', '60', '40', '70'], ans: '50', exp: `30 + 40 = 70; 70 - 20 = 50.` }
    ];
  }
});