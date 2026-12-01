// public/js/exams/grade6.js
window.registerGradeExamBank(6, {
  pdfResources: [
    {
      term: 'hk2',
      title: 'Đề thi Học kì 2 Toán 6 - Trường THCS Tân Bình',
      source: 'SlideShare Embed',
      badge: 'THCS Tân Bình',
      url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-tn-bnh/245778722',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/ndHLP8kOyZ7tjO',
      authorName: 'Trung Tâm Gia Sư Việt Trí',
      authorUrl: 'https://www.slideshare.net/VietTriEdu',
      slugTitle: 'thi-hk2-ton-6-thcs-tn-bnh'
    },
    {
      term: 'hk2',
      title: 'Đề thi Học kì 2 Toán 6 - Trường THCS Điền Lư',
      source: 'SlideShare Embed',
      badge: 'THCS Điền Lư',
      url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-di-lu/245462337',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/8ElwK5ilc69E0Q',
      authorName: 'Trung Tâm Gia Sư Việt Trí',
      authorUrl: 'https://www.slideshare.net/VietTriEdu',
      slugTitle: 'thi-hk2-ton-6-thcs-di-lu'
    },
    {
      term: 'hk2',
      title: 'Đề thi Học kì 2 Toán 6 - Trường THCS Phúc Lộc',
      source: 'SlideShare Embed',
      badge: 'THCS Phúc Lộc',
      url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-phc-lc/245680582',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/nNRkjfBjwnHZI5',
      authorName: 'Trung Tâm Gia Sư Việt Trí',
      authorUrl: 'https://www.slideshare.net/VietTriEdu',
      slugTitle: 'thi-hk2-ton-6-thcs-phc-lc'
    },
    {
      term: 'hk2',
      title: 'Đề thi Học kì 2 Toán 6 - Trường THCS Sương Nguyệt Anh',
      source: 'SlideShare Embed',
      badge: 'THCS Sương Nguyệt Anh',
      url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-sng-nguyt-anh/245679558',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/vjT0pPxgUyV2Ho',
      authorName: 'Trung Tâm Gia Sư Việt Trí',
      authorUrl: 'https://www.slideshare.net/VietTriEdu',
      slugTitle: 'thi-hk2-ton-6-thcs-sng-nguyt-anh'
    }
  ],

  catalog: [
    // HỌC KÌ 1
    {
      id: 'g6-hk1-1', term: 'hk1', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 6 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 6 Semester 1 Exam - Test #1',
      durationMin: 35, questionCount: 10, pdfUrl: '',
      topics: 'Tập hợp số tự nhiên, lũy thừa, dấu hiệu chia hết, ƯCLN - BCNN, số nguyên âm & hình học trực quan'
    },
    {
      id: 'g6-hk1-2', term: 'hk1', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 6 - Đề số 2 (Cánh Diều / Chân trời sáng tạo)',
      titleEn: 'Grade 6 Semester 1 Exam - Test #2',
      durationMin: 35, questionCount: 10, pdfUrl: '',
      topics: 'Thực hiện phép tính trên tập số nguyên ℤ, quy tắc dấu ngoặc, bài toán ƯCLN - BCNN thực tế, chu vi & diện tích tứ giác'
    },
    {
      id: 'g6-hk1-3', term: 'hk1', order: 3, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 6 - Đề số 3 (Đề phân loại Khá - Giỏi)',
      titleEn: 'Grade 6 Semester 1 Exam - Test #3 (Advanced)',
      durationMin: 40, questionCount: 10, pdfUrl: '',
      topics: 'Các bài toán vận dụng cao lấy điểm 9–10: dãy lũy thừa, chứng minh chia hết và tìm số nguyên x'
    },

    // HỌC KÌ 2 (CHUẨN + 4 TRƯỜNG THCS)
    {
      id: 'g6-hk2-1', term: 'hk2', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 6 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 6 Semester 2 Exam - Test #1',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-tn-bnh/245778722',
      topics: 'Phân số, số thập phân, hai bài toán về phân số, trung điểm đoạn thẳng, góc & xác suất thực nghiệm'
    },
    {
      id: 'g6-hk2-2', term: 'hk2', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 6 - Đề số 2 (Đề tổng hợp cuối năm)',
      titleEn: 'Grade 6 Semester 2 Exam - Test #2',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-di-lu/245462337',
      topics: 'Ôn tập toàn diện phân số, tỉ số phần trăm, bài toán thực tế & hình học phẳng Lớp 6'
    },
    {
      id: 'g6-hk2-3', term: 'hk2', order: 3, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 6 - Đề số 3 (Đề nâng cao Điểm 10)',
      titleEn: 'Grade 6 Semester 2 Exam - Test #3 (Honors)',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-sng-nguyt-anh/245679558',
      topics: 'Câu hỏi phân loại học sinh giỏi cuối năm học Toán Lớp 6'
    },
    {
      id: 'g6-hk2-tanbinh', term: 'hk2', order: 4, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán 6 - Trường THCS Tân Bình (Đề chính thức)',
      titleEn: 'Grade 6 Semester 2 Exam - Tan Binh Middle School',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-tn-bnh/245778722',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/ndHLP8kOyZ7tjO',
      topics: 'Thực hiện phép tính phân số, tìm x, bài toán tỉ số phần trăm giảm giá, trung điểm đoạn thẳng & xác suất thực nghiệm'
    },
    {
      id: 'g6-hk2-dienlu', term: 'hk2', order: 5, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán 6 - Trường THCS Điền Lư',
      titleEn: 'Grade 6 Semester 2 Exam - Dien Lu Middle School',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-di-lu/245462337',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/8ElwK5ilc69E0Q',
      topics: 'Số thập phân âm, hai bài toán về phân số, góc nhọn - góc vuông - góc tù, trục đối xứng & tâm đối xứng'
    },
    {
      id: 'g6-hk2-phucloc', term: 'hk2', order: 6, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán 6 - Trường THCS Phúc Lộc',
      titleEn: 'Grade 6 Semester 2 Exam - Phuc Loc Middle School',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-phc-lc/245680582',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/nNRkjfBjwnHZI5',
      topics: 'Hỗn số, quy đồng & so sánh phân số, bài toán năng suất / khối lượng, tia nằm giữa hai tia & thống kê biểu đồ'
    },
    {
      id: 'g6-hk2-suongnguyetanh', term: 'hk2', order: 7, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán 6 - Trường THCS Sương Nguyệt Anh (Phân loại Khá - Giỏi)',
      titleEn: 'Grade 6 Semester 2 Exam - Suong Nguyet Anh Middle School',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-6-thcs-sng-nguyt-anh/245679558',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/vjT0pPxgUyV2Ho',
      topics: 'Tính hợp lý dãy phân số quy luật, bài toán lãi suất & khuyến mãi thực tế, hình học đoạn thẳng nâng cao'
    },

    // ĐỀ CUỐI CẤP & BỒI DƯỠNG HSG LỚP 6
    {
      id: 'g6-clc-1', term: 'final', order: 1, freeGuest: false, freeTrial: true,
      title: 'Đề khảo sát Chất lượng đầu năm & Toán Chuyên Lớp 6 - Đề số 1',
      titleEn: 'Grade 6 Placement & Honors Exam - Test #1',
      durationMin: 40, questionCount: 10, pdfUrl: '',
      topics: 'Lũy thừa, ƯCLN - BCNN, dấu hiệu chia hết, dãy phân số quy luật và hình học trực quan'
    },
    {
      id: 'g6-clc-2', term: 'final', order: 2, freeGuest: false, freeTrial: false,
      title: 'Đề tổng hợp Cuối năm & Bồi dưỡng Học sinh giỏi Toán 6 - Đề số 2',
      titleEn: 'Grade 6 Final & Olympiad Prep Exam - Test #2',
      durationMin: 45, questionCount: 10, pdfUrl: '',
      topics: 'Số nguyên âm, phương trình tìm x, bài toán tỉ số phần trăm thực tế và xác suất thống kê'
    }
  ],

  generateQuestions(examObj) {
    const id = examObj.id || '';

    if (id === 'g6-hk2-tanbinh' || id === 'g6-hk2-1') {
      return [
        { q: 'Câu 1 (THCS Tân Bình): Kết quả rút gọn của phép tính phân số (-3/7) + (5/14) là:', opts: ['-1/14', '1/14', '-11/14', '2/21'], ans: '-1/14', exp: 'Quy đồng mẫu số 14: (-6/14) + (5/14) = -1/14.' },
        { q: 'Câu 2: Tính hợp lý biểu thức A = (5/9) × (7/13) + (5/9) × (9/13) - (5/9) × (3/13):', opts: ['5/9', '13/9', '5/13', '1'], ans: '5/9', exp: 'Đặt 5/9 làm thừa số chung: A = (5/9) × (7/13 + 9/13 - 3/13) = (5/9) × (13/13) = 5/9.' },
        { q: 'Câu 3: Tìm x, biết: x - 2/5 = 3/10:', opts: ['x = 7/10', 'x = 1/10', 'x = 5/15', 'x = -1/10'], ans: 'x = 7/10', exp: 'x = 3/10 + 2/5 = 3/10 + 4/10 = 7/10.' },
        { q: 'Câu 4: Tìm x, biết: (3/4)x + 1/2 = -1/4:', opts: ['x = -1', 'x = 1', 'x = -3/4', 'x = -9/16'], ans: 'x = -1', exp: '(3/4)x = -1/4 - 1/2 = -3/4 ⇒ x = (-3/4) : (3/4) = -1.' },
        { q: 'Câu 5: Một quyển sách giá 120.000đ được giảm giá 15% nhân dịp Quốc tế Thiếu nhi. Số tiền phải trả sau khi giảm là:', opts: ['102.000đ', '105.000đ', '98.000đ', '18.000đ'], ans: '102.000đ', exp: 'Giá sau khi giảm = 120.000 × (100% - 15%) = 120.000 × 85% = 102.000đ.' },
        { q: 'Câu 6: Lớp 6A có 40 học sinh. Cuối năm học có 30% số học sinh đạt loại Giỏi, 1/2 số học sinh cả lớp đạt loại Khá, còn lại là Đạt. Số học sinh xếp loại Đạt là:', opts: ['8 học sinh', '12 học sinh', '20 học sinh', '6 học sinh'], ans: '8 học sinh', exp: 'Số HS Giỏi = 40 × 30% = 12; Số HS Khá = 40 × 1/2 = 20. Số HS Đạt = 40 - (12 + 20) = 8 (học sinh).' },
        { q: 'Câu 7: Làm tròn số thập phân -45,678 đến hàng phần mười ta được:', opts: ['-45,7', '-45,6', '-45,68', '-46'], ans: '-45,7', exp: 'Chữ số hàng phần trăm là 7 (≥ 5) nên làm tròn hàng phần mười được -45,7.' },
        { q: 'Câu 8: Trên tia Ox lấy hai điểm A và B sao cho OA = 4cm, OB = 8cm. Khẳng định nào sau đây là ĐÚNG?', opts: ['A là trung điểm của đoạn thẳng OB', 'O là trung điểm của AB', 'B là trung điểm của OA', 'AB = 12cm'], ans: 'A là trung điểm của đoạn thẳng OB', exp: 'A nằm giữa O và B (vì 4cm < 8cm) và AB = 8 - 4 = 4cm = OA nên A là trung điểm của OB.' },
        { q: 'Câu 9: Góc có số đo bằng 90° là góc gì?', opts: ['Góc vuông', 'Góc nhọn', 'Góc tù', 'Góc bẹt'], ans: 'Góc vuông', exp: 'Góc vuông có số đo đúng bằng 90°.' },
        { q: 'Câu 10: Gieo một con xúc xắc 6 mặt 30 lần thì thấy mặt 6 chấm xuất hiện 5 lần. Xác suất thực nghiệm xuất hiện mặt 6 chấm là:', opts: ['1/6', '5/6', '1/5', '1/30'], ans: '1/6', exp: 'Xác suất thực nghiệm = 5/30 = 1/6.' }
      ];
    }

    if (id === 'g6-hk2-dienlu' || id === 'g6-hk2-2') {
      return [
        { q: 'Câu 1 (THCS Điền Lư): Phân số nghịch đảo của phân số -4/9 là:', opts: ['-9/4', '4/9', '9/4', '-4/9'], ans: '-9/4', exp: 'Tích hai số nghịch đảo bằng 1 nên nghịch đảo của -4/9 là -9/4.' },
        { q: 'Câu 2: Viết hỗn số 3 và 2/5 dưới dạng phân số ta được:', opts: ['17/5', '11/5', '6/5', '15/5'], ans: '17/5', exp: '3 + 2/5 = (3 × 5 + 2)/5 = 17/5.' },
        { q: 'Câu 3: Tính giá trị biểu thức: (-2,5) × 4 + 13,5 : 1,5:', opts: ['-1', '19', '1', '-19'], ans: '-1', exp: '(-2,5) × 4 = -10; 13,5 : 1,5 = 9. Vậy -10 + 9 = -1.' },
        { q: 'Câu 4: Biết 3/5 quả dưa hấu nặng 2,4 kg. Hỏi cả quả dưa hấu đó nặng bao nhiêu ki-lô-gam?', opts: ['4 kg', '1,44 kg', '3,6 kg', '4,5 kg'], ans: '4 kg', exp: 'Khối lượng quả dưa hấu = 2,4 : (3/5) = 2,4 × 5 : 3 = 4 (kg).' },
        { q: 'Câu 5: Tỉ số phần trăm của 1,2 giờ và 3 giờ là:', opts: ['40%', '30%', '25%', '60%'], ans: '40%', exp: '(1,2 : 3) × 100% = 0,4 × 100% = 40%.' },
        { q: 'Câu 6: Trong các hình sau: Hình chữ nhật, Hình bình hành, Hình thang cân, Hình tam giác đều — hình nào có TÂM ĐỐI XỨNG nhưng không có trục đối xứng?', opts: ['Hình bình hành', 'Hình chữ nhật', 'Hình thang cân', 'Hình tam giác đều'], ans: 'Hình bình hành', exp: 'Hình bình hành nhận giao điểm hai đường chéo làm tâm đối xứng nhưng không có trục đối xứng.' },
        { q: 'Câu 7: Cho đoạn thẳng MN = 10cm, điểm I là trung điểm của MN. Điểm K là trung điểm của MI. Độ dài đoạn thẳng MK là:', opts: ['2,5 cm', '5 cm', '7,5 cm', '4 cm'], ans: '2,5 cm', exp: 'MI = MN : 2 = 5cm. Vì K là trung điểm MI nên MK = MI : 2 = 2,5 (cm).' },
        { q: 'Câu 8: Cho góc xOy = 115°. Góc xOy thuộc loại góc nào?', opts: ['Góc tù', 'Góc nhọn', 'Góc vuông', 'Góc bẹt'], ans: 'Góc tù', exp: '90° < 115° < 180° nên góc xOy là góc tù.' },
        { q: 'Câu 9: Trong hộp có 1 quả bóng xanh, 1 quả bóng đỏ và 1 quả bóng vàng. Lấy ngẫu nhiên 1 quả bóng, tập hợp các kết quả có thể xảy ra là:', opts: ['{Xanh; Đỏ; Vàng}', '{Xanh; Đỏ}', '{Đỏ; Vàng}', '{Xanh}'], ans: '{Xanh; Đỏ; Vàng}', exp: 'Có 3 màu bóng trong hộp nên tập hợp kết quả có thể là {Xanh; Đỏ; Vàng}.' },
        { q: 'Câu 10: Tính tổng dãy phân số: S = 1/(2×3) + 1/(3×4) + 1/(4×5) + 1/(5×6):', opts: ['1/3', '1/2', '5/6', '2/3'], ans: '1/3', exp: 'S = 1/2 - 1/3 + 1/3 - 1/4 + 1/4 - 1/5 + 1/5 - 1/6 = 1/2 - 1/6 = 2/6 = 1/3.' }
      ];
    }

    if (id === 'g6-hk2-phucloc' || id === 'g6-hk2-suongnguyetanh' || id === 'g6-hk2-3' || id === 'g6-clc-2') {
      return [
        { q: 'Câu 1 (THCS Phúc Lộc & Sương Nguyệt Anh): Kết quả của phép tính (7/12 - 5/8) : (1/6) là:', opts: ['-1/4', '1/4', '-1/24', '1/6'], ans: '-1/4', exp: '7/12 - 5/8 = 14/24 - 15/24 = -1/24. Chia cho 1/6 tức nhân 6: (-1/24) × 6 = -1/4.' },
        { q: 'Câu 2: Tìm x, biết: (2x - 1)/6 = -3/2:', opts: ['x = -4', 'x = 4', 'x = -5', 'x = -8'], ans: 'x = -4', exp: '2x - 1 = (-3/2) × 6 = -9 ⇒ 2x = -8 ⇒ x = -4.' },
        { q: 'Câu 3: Một cửa hàng bán một chiếc áo với giá sau khi giảm 20% là 240.000đ. Giá niêm yết ban đầu của chiếc áo đó là:', opts: ['300.000đ', '288.000đ', '260.000đ', '320.000đ'], ans: '300.000đ', exp: '240.000đ ứng với 80% giá niêm yết ⇒ Giá ban đầu = 240.000 : 80% = 300.000đ.' },
        { q: 'Câu 4: Một người đọc một cuốn sách dày 180 trang trong 3 ngày. Ngày thứ nhất đọc 1/3 cuốn sách, ngày thứ hai đọc 40% số trang còn lại. Ngày thứ ba người đó đọc bao nhiêu trang?', opts: ['72 trang', '60 trang', '48 trang', '80 trang'], ans: '72 trang', exp: 'Ngày 1 đọc: 180 × 1/3 = 60 trang (còn 120 trang). Ngày 2 đọc: 120 × 40% = 48 trang. Ngày 3 đọc: 120 - 48 = 72 (trang).' },
        { q: 'Câu 5: Cho 5 điểm phân biệt trong đó không có 3 điểm nào thẳng hàng. Cứ qua 2 điểm ta vẽ được 1 đường thẳng. Số đường thẳng vẽ được là:', opts: ['10 đường thẳng', '5 đường thẳng', '20 đường thẳng', '8 đường thẳng'], ans: '10 đường thẳng', exp: 'Số đường thẳng = n(n - 1)/2 = 5 × 4 : 2 = 10 (đường thẳng).' },
        { q: 'Câu 6: Trên tia Ox lấy OA = 3cm, OB = 7cm. Gọi M là trung điểm của đoạn thẳng AB. Độ dài đoạn thẳng OM là:', opts: ['5 cm', '4 cm', '2 cm', '6 cm'], ans: '5 cm', exp: 'AB = 7 - 3 = 4cm ⇒ AM = 4 : 2 = 2cm. Vì A nằm giữa O và M nên OM = OA + AM = 3 + 2 = 5 (cm).' },
        { q: 'Câu 7: Sắp xếp các số thập phân -3,05; -3,5; 0; 2,15 theo thứ tự TĂNG DẦN:', opts: ['-3,5 < -3,05 < 0 < 2,15', '-3,05 < -3,5 < 0 < 2,15', '0 < -3,05 < -3,5 < 2,15', '2,15 < 0 < -3,05 < -3,5'], ans: '-3,5 < -3,05 < 0 < 2,15', exp: 'Trong hai số âm, số có phần số lớn hơn thì nhỏ hơn: -3,5 < -3,05 < 0 < 2,15.' },
        { q: 'Câu 8: Gieo một xúc xắc 50 lần, số lần xuất hiện mặt số chấm chẵn là 28 lần. Xác suất thực nghiệm xuất hiện mặt số chấm LẺ là:', opts: ['11/25 (44%)', '14/25 (56%)', '1/2 (50%)', '12/25 (48%)'], ans: '11/25 (44%)', exp: 'Số lần xuất hiện mặt lẻ = 50 - 28 = 22 lần. Xác suất = 22/50 = 11/25 = 44%.' },
        { q: 'Câu 9 (Câu điểm 10): Tính tổng A = 3/(1×4) + 3/(4×7) + 3/(7×10) + ... + 3/(28×31):', opts: ['30/31', '10/31', '27/31', '1'], ans: '30/31', exp: 'A = 1 - 1/4 + 1/4 - 1/7 + ... + 1/28 - 1/31 = 1 - 1/31 = 30/31.' },
        { q: 'Câu 10: Tìm số nguyên n để phân số P = (n + 5)/(n + 1) nhận giá trị là số nguyên:', opts: ['n ∈ {-5; -3; -2; 0; 1; 3}', 'n ∈ {0; 1; 3; 5}', 'n ∈ {-1; 0; 1; 3}', 'n ∈ {-4; -2; 0; 2}'], ans: 'n ∈ {-5; -3; -2; 0; 1; 3}', exp: 'P = 1 + 4/(n + 1) ∈ ℤ ⇔ (n + 1) ∈ Ư(4) = {±1; ±2; ±4} ⇒ n ∈ {-5; -3; -2; 0; 1; 3}.' }
      ];
    }

    // Mặc định Lớp 6 (HK1 & Khảo sát chất lượng đầu năm)
    return [
      { q: 'Câu 1: Giá trị của biểu thức 2⁴ + 3² × 2 là:', opts: ['34', '50', '28', '32'], ans: '34', exp: '2⁴ = 16; 3² = 9. Vậy 16 + 9 × 2 = 16 + 18 = 34.' },
      { q: 'Câu 2: Ước chung lớn nhất ƯCLN(24, 36) bằng:', opts: ['12', '6', '72', '8'], ans: '12', exp: '24 = 2³ × 3; 36 = 2² × 3² ⇒ ƯCLN(24, 36) = 2² × 3 = 12.' },
      { q: 'Câu 3: Bội chung nhỏ nhất BCNN(12, 15, 20) là:', opts: ['60', '30', '120', '90'], ans: '60', exp: '60 là số nhỏ nhất khác 0 chia hết cho cả 12, 15 và 20.' },
      { q: 'Câu 4: Kết quả của phép tính số nguyên (-18) + (-25) + 18 là:', opts: ['-25', '25', '-61', '0'], ans: '-25', exp: 'Nhóm [(-18) + 18] + (-25) = 0 + (-25) = -25.' },
      { q: 'Câu 5: Tìm số nguyên x biết: 2x - (-7) = 15:', opts: ['x = 4', 'x = 11', 'x = -4', 'x = 8'], ans: 'x = 4', exp: '2x + 7 = 15 ⇒ 2x = 8 ⇒ x = 4.' },
      { q: 'Câu 6: Tính tổng phân số: -2/5 + 3/10:', opts: ['-1/10', '1/10', '-5/15', '-7/10'], ans: '-1/10', exp: '-2/5 + 3/10 = -4/10 + 3/10 = -1/10.' },
      { q: 'Câu 7: Một lớp học có 45 học sinh, trong đó 60% đạt học lực Giỏi. Số học sinh Giỏi của lớp là:', opts: ['27 học sinh', '25 học sinh', '30 học sinh', '24 học sinh'], ans: '27 học sinh', exp: '45 × 60% = 27 (học sinh).' },
      { q: 'Câu 8: Cho đoạn thẳng AB = 12cm, M là trung điểm của AB. Độ dài đoạn thẳng AM là:', opts: ['6 cm', '24 cm', '4 cm', '8 cm'], ans: '6 cm', exp: 'M là trung điểm của AB nên AM = AB : 2 = 12 : 2 = 6 (cm).' },
      { q: 'Câu 9: Một hình thoi có hai đường chéo dài 10cm và 16cm. Diện tích hình thoi đó là:', opts: ['80 cm²', '160 cm²', '52 cm²', '40 cm²'], ans: '80 cm²', exp: 'S = (10 × 16) : 2 = 80 (cm²).' },
      { q: 'Câu 10: Tung một đồng xu cân đối 20 lần thấy có 12 lần xuất hiện mặt Ngửa (N). Xác suất thực nghiệm xuất hiện mặt Ngửa là:', opts: ['3/5 (60%)', '2/5 (40%)', '1/2 (50%)', '3/4 (75%)'], ans: '3/5 (60%)', exp: 'Xác suất thực nghiệm = 12/20 = 3/5 = 60%.' }
    ];
  }
});
