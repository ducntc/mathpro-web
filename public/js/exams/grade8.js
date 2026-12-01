// public/js/exams/grade8.js
window.registerGradeExamBank(8, {
  pdfResources: [
    {
      term: 'hk2',
      title: 'Đề thi Học kì 2 Toán 8 - Trường THCS Tôn Thất Tùng',
      source: 'SlideShare Embed',
      badge: 'THCS Tôn Thất Tùng',
      url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-8-thcs-tn-tht-tng-245851330/245851330',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/LUtJNfTIwkeKmC',
      authorName: 'Trung Tâm Gia Sư Việt Trí',
      authorUrl: 'https://www.slideshare.net/VietTriEdu',
      slugTitle: 'thi-hk2-ton-8-thcs-tn-tht-tng-245851330'
    },
    {
      term: 'hk2',
      title: 'Đề thi Học kì 2 Toán 8 - Trường THCS Phú Thọ',
      source: 'SlideShare Embed',
      badge: 'THCS Phú Thọ',
      url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-8-thcs-ph-th/246015681',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/GFnz9jVKWvwp1v',
      authorName: 'Trung Tâm Gia Sư Việt Trí',
      authorUrl: 'https://www.slideshare.net/VietTriEdu',
      slugTitle: 'thi-hk2-ton-8-thcs-ph-th'
    },
    {
      term: 'hk2',
      title: 'Đề thi Học kì 2 Toán 8 - Trường THPT Chuyên Trần Đại Nghĩa',
      source: 'SlideShare Embed',
      badge: 'Chuyên Trần Đại Nghĩa',
      url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-8-thpt-chuyn-trn-i-ngha/246015933',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/lxExUTdKQSh2ww',
      authorName: 'Trung Tâm Gia Sư Việt Trí',
      authorUrl: 'https://www.slideshare.net/VietTriEdu',
      slugTitle: 'thi-hk2-ton-8-thpt-chuyn-trn-i-ngha'
    }
  ],

  catalog: [
    // HỌC KÌ 1
    {
      id: 'g8-hk1-1', term: 'hk1', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 8 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 8 Semester 1 Exam - Test #1',
      durationMin: 40, questionCount: 10, pdfUrl: '',
      topics: 'Đa thức nhiều biến, 7 hằng đẳng thức đáng nhớ, phân tích đa thức thành nhân tử, tứ giác & định lý Thalès'
    },
    {
      id: 'g8-hk1-2', term: 'hk1', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 8 - Đề số 2 (Cánh Diều / Chân trời sáng tạo)',
      titleEn: 'Grade 8 Semester 1 Exam - Test #2',
      durationMin: 40, questionCount: 10, pdfUrl: '',
      topics: 'Phân thức đại số, rút gọn biểu thức, hình bình hành - hình chữ nhật - hình thoi - hình vuông & đường trung bình'
    },
    {
      id: 'g8-hk1-3', term: 'hk1', order: 3, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 8 - Đề số 3 (Đề phân loại Khá - Giỏi)',
      titleEn: 'Grade 8 Semester 1 Exam - Test #3 (Advanced)',
      durationMin: 45, questionCount: 10, pdfUrl: '',
      topics: 'Các bài toán vận dụng cao lấy điểm 9–10 Học kì 1 Toán Lớp 8'
    },

    // HỌC KÌ 2 (CHUẨN + 3 TRƯỜNG THCS/THPT CHUYÊN)
    {
      id: 'g8-hk2-1', term: 'hk2', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 8 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 8 Semester 2 Exam - Test #1',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-8-thcs-tn-tht-tng-245851330/245851330',
      topics: 'Phương trình bậc nhất một ẩn, hàm số y = ax + b, tam giác đồng dạng, định lý Pythagore & hình chóp đều'
    },
    {
      id: 'g8-hk2-2', term: 'hk2', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 8 - Đề số 2 (Đề tổng hợp cuối năm)',
      titleEn: 'Grade 8 Semester 2 Exam - Test #2',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-8-thcs-ph-th/246015681',
      topics: 'Giải bài toán bằng cách lập phương trình, hệ số góc đường thẳng, các trường hợp đồng dạng của tam giác vuông & xác suất'
    },
    {
      id: 'g8-hk2-3', term: 'hk2', order: 3, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 8 - Đề số 3 (Đề nâng cao Điểm 10)',
      titleEn: 'Grade 8 Semester 2 Exam - Test #3 (Honors)',
      durationMin: 45, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-8-thpt-chuyn-trn-i-ngha/246015933',
      topics: 'Câu hỏi phân loại học sinh giỏi cuối năm học Toán Lớp 8'
    },
    {
      id: 'g8-hk2-tonthattung', term: 'hk2', order: 4, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán 8 - Trường THCS Tôn Thất Tùng (Đề chính thức)',
      titleEn: 'Grade 8 Semester 2 Exam - Ton That Tung Middle School',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-8-thcs-tn-tht-tng-245851330/245851330',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/LUtJNfTIwkeKmC',
      topics: 'Phương trình bậc nhất một ẩn, hàm số bậc nhất y = ax + b, định lý Thalès, tam giác đồng dạng & xác suất'
    },
    {
      id: 'g8-hk2-phutho', term: 'hk2', order: 5, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán 8 - Trường THCS Phú Thọ',
      titleEn: 'Grade 8 Semester 2 Exam - Phu Tho Middle School',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-8-thcs-ph-th/246015681',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/GFnz9jVKWvwp1v',
      topics: 'Rút gọn phân thức đại số, giải bài toán bằng cách lập phương trình chuyển động/năng suất, tính chất đường phân giác & định lý Pythagore'
    },
    {
      id: 'g8-hk2-trandaiinghia', term: 'hk2', order: 6, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán 8 - Trường THPT Chuyên Trần Đại Nghĩa (Đề Chuyên & Phân loại Giỏi)',
      titleEn: 'Grade 8 Semester 2 Honors Exam - Tran Dai Nghia High School for the Gifted',
      durationMin: 45, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-8-thpt-chuyn-trn-i-ngha/246015933',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/lxExUTdKQSh2ww',
      topics: 'Phương trình chứa ẩn ở mẫu & giá trị tuyệt đối, bất đẳng thức Cauchy/bình phương, tỉ số diện tích tam giác đồng dạng & hình chóp đều'
    }
  ],

  generateQuestions(examObj) {
    const id = examObj.id || '';

    if (id === 'g8-hk2-tonthattung' || id === 'g8-hk2-phutho' || id === 'g8-hk2-1' || id === 'g8-hk2-2') {
      return [
        { q: 'Câu 1 (THCS Tôn Thất Tùng & Phú Thọ): Nghiệm của phương trình (2x - 1)/3 - (x + 2)/2 = 1 là:', opts: ['x = 14', 'x = 10', 'x = -14', 'x = 8'], ans: 'x = 14', exp: 'Quy đồng mẫu chung 6: 2(2x - 1) - 3(x + 2) = 6 ⇔ 4x - 2 - 3x - 6 = 6 ⇔ x - 8 = 6 ⇔ x = 14.' },
        { q: 'Câu 2: Rút gọn phân thức P = (x² - 9) / (x² + 6x + 9) với x ≠ -3 ta được:', opts: ['(x - 3)/(x + 3)', '(x + 3)/(x - 3)', 'x - 3', '-1'], ans: '(x - 3)/(x + 3)', exp: 'P = (x - 3)(x + 3) / (x + 3)² = (x - 3)/(x + 3).' },
        { q: 'Câu 3: Cho hàm số bậc nhất y = (m - 2)x + 5. Tìm m để đồ thị hàm số đi qua điểm A(1; 6):', opts: ['m = 3', 'm = 1', 'm = -3', 'm = 4'], ans: 'm = 3', exp: 'Thay x = 1, y = 6 vào hàm số: 6 = (m - 2)·1 + 5 ⇒ m - 2 = 1 ⇒ m = 3.' },
        { q: 'Câu 4 (Bài toán lập phương trình): Một ô tô đi từ A đến B với vận tốc 50 km/giờ rồi đi từ B về A với vận tốc 40 km/giờ. Tổng thời gian cả đi và về là 4,5 giờ. Quãng đường AB dài:', opts: ['100 km', '90 km', '120 km', '80 km'], ans: '100 km', exp: 'Gọi quãng đường AB là x (km, x > 0). Phương trình: x/50 + x/40 = 4,5 ⇔ 9x/200 = 9/2 ⇒ x = 100 (km).' },
        { q: 'Câu 5 (Định lý Thalès): Cho tam giác ABC có DE // BC (D ∈ AB, E ∈ AC). Biết AD = 4cm, DB = 6cm, AE = 5cm. Độ dài đoạn thẳng EC là:', opts: ['7,5 cm', '6,5 cm', '8 cm', '12,5 cm'], ans: '7,5 cm', exp: 'Theo định lý Thalès: AD/DB = AE/EC ⇒ 4/6 = 5/EC ⇒ EC = (6 × 5) : 4 = 7,5 (cm).' },
        { q: 'Câu 6 (Tính chất đường phân giác): Cho tam giác ABC có AD là tia phân giác của góc A (D ∈ BC). Biết AB = 6cm, AC = 9cm và BD = 4cm. Độ dài cạnh BC là:', opts: ['10 cm', '6 cm', '12 cm', '8 cm'], ans: '10 cm', exp: 'Theo tính chất đường phân giác: BD/DC = AB/AC = 6/9 = 2/3 ⇒ DC = 4 × 3 : 2 = 6cm. Vậy BC = BD + DC = 4 + 6 = 10 (cm).' },
        { q: 'Câu 7: Cho ΔABC ∽ ΔDEF theo tỉ số đồng dạng k = 3/5. Nếu chu vi ΔABC bằng 24cm thì chu vi ΔDEF bằng:', opts: ['40 cm', '14,4 cm', '36 cm', '45 cm'], ans: '40 cm', exp: 'Tỉ số chu vi bằng tỉ số đồng dạng: P_ABC / P_DEF = 3/5 ⇒ P_DEF = 24 × 5 : 3 = 40 (cm).' },
        { q: 'Câu 8: Cho tam giác ABC vuông tại A, đường cao AH. Hệ thức nào sau đây là ĐÚNG (do ΔHBA ∽ ΔABC)?', opts: ['AB² = BH · BC', 'AB² = CH · BC', 'AH² = AB · AC', 'AC² = BH · CH'], ans: 'AB² = BH · BC', exp: 'Vì ΔHBA ∽ ΔABC (g.g) nên AB/BC = BH/AB ⇒ AB² = BH · BC.' },
        { q: 'Câu 9: Một hình chóp tứ giác đều có cạnh đáy bằng 6cm và chiều cao bằng 8cm. Thể tích của hình chóp đó là:', opts: ['96 cm³', '288 cm³', '48 cm³', '144 cm³'], ans: '96 cm³', exp: 'Diện tích đáy S = 6² = 36 cm². Thể tích V = (1/3) × 36 × 8 = 96 (cm³).' },
        { q: 'Câu 10: Trong túi có 4 viên bi đỏ, 5 viên bi xanh và 6 viên bi vàng. Lấy ngẫu nhiên 1 viên bi, xác suất lấy được viên bi màu xanh là:', opts: ['1/3', '1/5', '4/15', '2/5'], ans: '1/3', exp: 'Tổng số viên bi = 4 + 5 + 6 = 15. Xác suất lấy được bi xanh = 5/15 = 1/3.' }
      ];
    }

    if (id === 'g8-hk2-trandaiinghia' || id === 'g8-hk2-3') {
      return [
        { q: 'Câu 1 (THPT Chuyên Trần Đại Nghĩa): Giải phương trình chứa ẩn ở mẫu: (x + 1)/(x - 2) - 5/(x + 2) = 12/(x² - 4):', opts: ['x = 0', 'x = 2', 'x = 0 hoặc x = 2', 'Vô nghiệm'], ans: 'x = 0', exp: 'ĐKXĐ: x ≠ ±2. Quy đồng khử mẫu: (x + 1)(x + 2) - 5(x - 2) = 12 ⇔ x² - 2x = 0 ⇔ x = 0 (nhận) hoặc x = 2 (loại do ĐKXĐ).' },
        { q: 'Câu 2: Tìm tập nghiệm của phương trình giá trị tuyệt đối |2x - 3| = x + 3:', opts: ['S = {0; 6}', 'S = {6}', 'S = {0; -6}', 'S = {3; 6}'], ans: 'S = {0; 6}', exp: 'Với x ≥ -3: 2x - 3 = x + 3 (⇔ x = 6) hoặc 2x - 3 = -(x + 3) (⇔ 3x = 0 ⇔ x = 0). Cả hai đều thỏa mãn.' },
        { q: 'Câu 3: Cho a + b = 5 và a·b = 6. Giá trị của biểu thức P = a³ + b³ là:', opts: ['35', '125', '65', '45'], ans: '35', exp: 'a³ + b³ = (a + b)³ - 3ab(a + b) = 5³ - 3 × 6 × 5 = 125 - 90 = 35.' },
        { q: 'Câu 4: Một ca nô đi xuôi dòng từ bến A đến bến B dài 48 km rồi lập tức quay về A. Biết vận tốc ca nô khi nước yên lặng là 20 km/giờ và vận tốc dòng nước là 4 km/giờ. Tổng thời gian cả đi và về là:', opts: ['5 giờ', '4,5 giờ', '5,5 giờ', '6 giờ'], ans: '5 giờ', exp: 'V_xuôi = 20 + 4 = 24 km/h; V_ngược = 20 - 4 = 16 km/h. Tổng thời gian = 48/24 + 48/16 = 2 + 3 = 5 (giờ).' },
        { q: 'Câu 5: Tìm giá trị nhỏ nhất của biểu thức A = x² - 4x + 11:', opts: ['7 (khi x = 2)', '11 (khi x = 0)', '9 (khi x = 2)', '5 (khi x = 4)'], ans: '7 (khi x = 2)', exp: 'A = (x² - 4x + 4) + 7 = (x - 2)² + 7 ≥ 7 với mọi x. Dấu "=" xảy ra khi x = 2.' },
        { q: 'Câu 6: Cho hình thang ABCD (AB // CD) có AB = 4cm, CD = 10cm. Hai đường chéo AC và BD cắt nhau tại O. Biết diện tích tam giác AOB bằng 8 cm². Diện tích tam giác COD là:', opts: ['50 cm²', '20 cm²', '40 cm²', '25 cm²'], ans: '50 cm²', exp: 'Vì AB // CD nên ΔAOB ∽ ΔCOD theo tỉ số k = AB/CD = 4/10 = 2/5. Tỉ số diện tích S_AOB / S_COD = k² = 4/25 ⇒ S_COD = 8 × 25 : 4 = 50 (cm²).' },
        { q: 'Câu 7: Cho tam giác ABC vuông tại A có AB = 6cm, AC = 8cm. Độ dài đường cao AH hạ từ đỉnh A xuống cạnh huyền BC là:', opts: ['4,8 cm', '5 cm', '4,5 cm', '3,6 cm'], ans: '4,8 cm', exp: 'Cạnh huyền BC = √(6² + 8²) = 10cm. Ta có AH · BC = AB · AC ⇒ AH = (6 × 8) : 10 = 4,8 (cm).' },
        { q: 'Câu 8: Tìm giá trị lớn nhất của phân thức M = 6 / (x² + 2x + 4):', opts: ['2 (khi x = -1)', '3/2 (khi x = 0)', '6 (khi x = -1)', '3 (khi x = 1)'], ans: '2 (khi x = -1)', exp: 'Mẫu thức x² + 2x + 4 = (x + 1)² + 3 ≥ 3 ⇒ M = 6 / [(x + 1)² + 3] ≤ 6/3 = 2. Đạt GTLN bằng 2 khi x = -1.' },
        { q: 'Câu 9: Đa thức f(x) khi chia cho (x - 1) dư 4, khi chia cho (x - 3) dư 10. Phần dư khi chia f(x) cho (x - 1)(x - 3) là:', opts: ['3x + 1', '2x + 2', '3x - 1', '4x'], ans: '3x + 1', exp: 'Gọi dư là ax + b. Ta có f(1) = a + b = 4 và f(3) = 3a + b = 10 ⇒ 2a = 6 ⇒ a = 3, b = 1. Vậy dư là 3x + 1.' },
        { q: 'Câu 10: Cho các số dương x, y thỏa mãn x + y = 4. Giá trị nhỏ nhất của biểu thức S = 1/x + 1/y là:', opts: ['1 (khi x = y = 2)', '2', '1/2', '4'], ans: '1 (khi x = y = 2)', exp: 'Theo BĐT Schwarz (hoặc Cauchy): 1/x + 1/y ≥ 4/(x + y) = 4/4 = 1. Dấu "=" xảy ra khi x = y = 2.' }
      ];
    }

    // Mặc định Lớp 8 (HK1)
    return [
      { q: 'Câu 1: Khai triển hằng đẳng thức (x + 3)² ta được:', opts: ['x² + 6x + 9', 'x² + 3x + 9', 'x² + 9', 'x² - 6x + 9'], ans: 'x² + 6x + 9', exp: '(a + b)² = a² + 2ab + b² = x² + 6x + 9.' },
      { q: 'Câu 2: Phân tích đa thức x² - 16 thành nhân tử ta được:', opts: ['(x - 4)(x + 4)', '(x - 4)²', '(x - 8)(x + 2)', '(x + 4)²'], ans: '(x - 4)(x + 4)', exp: 'x² - 4² = (x - 4)(x + 4).' },
      { q: 'Câu 3: Nghiệm của phương trình bậc nhất 3(x - 2) = x + 4 là:', opts: ['x = 5', 'x = 3', 'x = 1', 'x = 2'], ans: 'x = 5', exp: '3x - 6 = x + 4 ⇒ 2x = 10 ⇒ x = 5.' },
      { q: 'Câu 4: Đồ thị hàm số bậc nhất y = 2x - 3 cắt trục tung Oy tại điểm có tọa độ:', opts: ['(0; -3)', '(0; 2)', '(3/2; 0)', '(-3; 0)'], ans: '(0; -3)', exp: 'Cho x = 0 ⇒ y = -3. Vậy giao điểm với Oy là (0; -3).' },
      { q: 'Câu 5: Đường thẳng nào sau đây song song với đường thẳng y = -3x + 1?', opts: ['y = -3x + 5', 'y = 3x + 1', 'y = (1/3)x + 1', 'y = -3x + 1'], ans: 'y = -3x + 5', exp: 'Hai đường thẳng song song khi có cùng hệ số góc a = -3 và tung độ gốc khác nhau (5 ≠ 1).' },
      { q: 'Câu 6: Một tam giác vuông có hai cạnh góc vuông lần lượt là 6cm và 8cm. Độ dài cạnh huyền là:', opts: ['10 cm', '14 cm', '12 cm', '9 cm'], ans: '10 cm', exp: 'Theo định lý Pythagore: c = √(6² + 8²) = √(36 + 64) = √100 = 10 (cm).' },
      { q: 'Câu 7: Cho tam giác ABC có M, N lần lượt là trung điểm của AB và AC. Biết BC = 18cm, độ dài đường trung bình MN là:', opts: ['9 cm', '36 cm', '6 cm', '12 cm'], ans: '9 cm', exp: 'Đường trung bình của tam giác bằng nửa cạnh thứ ba: MN = BC : 2 = 9 (cm).' },
      { q: 'Câu 8: Điều kiện xác định của phân thức (x + 1) / (x - 3) là:', opts: ['x ≠ 3', 'x ≠ -1', 'x ≠ 0', 'x > 3'], ans: 'x ≠ 3', exp: 'Mẫu thức khác 0 ⇔ x - 3 ≠ 0 ⇔ x ≠ 3.' },
      { q: 'Câu 9: Hai tam giác đồng dạng theo tỉ số đồng dạng k = 2/3 thì tỉ số diện tích của hai tam giác đó bằng:', opts: ['4/9', '2/3', '8/27', '3/2'], ans: '4/9', exp: 'Tỉ số diện tích của hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng: k² = (2/3)² = 4/9.' },
      { q: 'Câu 10: Một hình chóp tứ giác đều có diện tích đáy 30 cm² và chiều cao 7cm. Thể tích của hình chóp đó là:', opts: ['70 cm³', '210 cm³', '105 cm³', '37 cm³'], ans: '70 cm³', exp: 'V = (1/3) × S_đáy × h = (1/3) × 30 × 7 = 70 (cm³).' }
    ];
  }
});
