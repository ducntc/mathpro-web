// public/js/exams/grade5.js
window.registerGradeExamBank(5, {
  pdfResources: [
    { term: 'hk1', title: '20 Đề thi cuối Học kì 1 Toán Lớp 5 (Có đáp án chi tiết)', source: 'Scribd PDF', badge: '20 Đề HK1', url: 'https://www.scribd.com/document/768034418/20-%C4%91%E1%BB%81-thi-cu%E1%BB%91i-h%E1%BB%8Dc-ki-1-l%E1%BB%9Bp-5' },
    { term: 'hk2', title: '60 Đề kiểm tra cuối Học kì 2 Toán Lớp 5', source: 'Scribd PDF', badge: '60 Đề HK2', url: 'https://www.scribd.com/document/827885597/60-%C4%91%E1%BB%81-ki%E1%BB%83m-tra-cu%E1%BB%91i-h%E1%BB%8Dc-ki-2-toan-l%E1%BB%9Bp-5' },
    { term: 'hk2', title: 'Bộ Đề thi Học kì 2 Toán Lớp 5 chuẩn cấu trúc', source: 'Scribd PDF', badge: 'Đề HK2', url: 'https://www.scribd.com/document/857995942/%C4%90%E1%BB%81-thi-H%E1%BB%8Dc-ki-2-Toan-l%E1%BB%9Bp-5' },
    { term: 'final', title: 'Kho Chuyên đề & Đề thi vào Lớp 6 Chất lượng cao (Toàn bộ Chủ đề)', source: 'Google Drive', badge: '🏆 Kho CLC Lớp 5', url: 'https://drive.google.com/drive/u/0/folders/1SyvtvzyvQX13IlcqtNnSsYH5V6d1ET1p' }
  ],

  catalog: [
    // HỌC KÌ 1 (5 ĐỀ)
    {
      id: 'g5-hk1-1', term: 'hk1', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 5 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 5 Semester 1 Exam - Test #1',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/768034418/20-%C4%91%E1%BB%81-thi-cu%E1%BB%91i-h%E1%BB%8Dc-ki-1-l%E1%BB%9Bp-5',
      topics: 'Số thập phân, 4 phép tính số thập phân, tỉ số phần trăm, diện tích tam giác & hình thang'
    },
    {
      id: 'g5-hk1-2', term: 'hk1', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 5 - Đề số 2 (Cánh Diều)',
      titleEn: 'Grade 5 Semester 1 Exam - Test #2',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/768034418/20-%C4%91%E1%BB%81-thi-cu%E1%BB%91i-h%E1%BB%8Dc-ki-1-l%E1%BB%9Bp-5',
      topics: 'Đổi đơn vị đo diện tích ha - km², nhân chia nhẩm số thập phân với 10, 100, 0,1, 0,01'
    },
    {
      id: 'g5-hk1-3', term: 'hk1', order: 3, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 5 - Đề số 3 (Chân trời sáng tạo)',
      titleEn: 'Grade 5 Semester 1 Exam - Test #3',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/768034418/20-%C4%91%E1%BB%81-thi-cu%E1%BB%91i-h%E1%BB%8Dc-ki-1-l%E1%BB%9Bp-5',
      topics: 'Ba dạng bài toán về Tỉ số phần trăm, toán mua bán - lãi suất ngân hàng & chu vi diện tích hình tròn'
    },
    {
      id: 'g5-hk1-4', term: 'hk1', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 5 - Đề số 4 (Chuyên đề Số thập phân & Tỉ lệ thuận/nghịch)',
      titleEn: 'Grade 5 Semester 1 Exam - Test #4 (Decimals & Proportions)',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/768034418/20-%C4%91%E1%BB%81-thi-cu%E1%BB%91i-h%E1%BB%8Dc-ki-1-l%E1%BB%9Bp-5',
      topics: 'Bài toán tỉ lệ thuận - tỉ lệ nghịch, dịch dấu phẩy số thập phân, tính nhanh số thập phân'
    },
    {
      id: 'g5-hk1-5', term: 'hk1', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 5 - Đề số 5 (Đề phân loại Điểm 10)',
      titleEn: 'Grade 5 Semester 1 Exam - Test #5 (Honors)',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/768034418/20-%C4%91%E1%BB%81-thi-cu%E1%BB%91i-h%E1%BB%8Dc-ki-1-l%E1%BB%9Bp-5',
      topics: 'Các bài toán vận dụng cao lấy điểm 10 cuối Học kì 1 Lớp 5'
    },

    // HỌC KÌ 2 (5 ĐỀ)
    {
      id: 'g5-hk2-1', term: 'hk2', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 5 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 5 Semester 2 Exam - Test #1',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/827885597/60-%C4%91%E1%BB%81-ki%E1%BB%83m-tra-cu%E1%BB%91i-h%E1%BB%8Dc-ki-2-toan-l%E1%BB%9Bp-5',
      topics: 'Chu vi & diện tích hình tròn, thể tích hình hộp chữ nhật/lập phương, Toán chuyển động đều'
    },
    {
      id: 'g5-hk2-2', term: 'hk2', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 5 - Đề số 2 (Cánh Diều)',
      titleEn: 'Grade 5 Semester 2 Exam - Test #2',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/857995942/%C4%90%E1%BB%81-thi-H%E1%BB%8Dc-ki-2-Toan-l%E1%BB%9Bp-5',
      topics: 'Cộng trừ nhân chia số đo thời gian, diện tích xung quanh - toàn phần hình khối, biểu đồ hình quạt tròn'
    },
    {
      id: 'g5-hk2-3', term: 'hk2', order: 3, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 5 - Đề số 3 (Chân trời sáng tạo)',
      titleEn: 'Grade 5 Semester 2 Exam - Test #3',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/827885597/60-%C4%91%E1%BB%81-ki%E1%BB%83m-tra-cu%E1%BB%91i-h%E1%BB%8Dc-ki-2-toan-l%E1%BB%9Bp-5',
      topics: 'Hai xe chuyển động ngược chiều gặp nhau, cùng chiều đuổi kịp nhau, bài toán bể nước hình hộp'
    },
    {
      id: 'g5-hk2-4', term: 'hk2', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 5 - Đề số 4 (Đề tổng hợp hoàn thành Tiểu học)',
      titleEn: 'Grade 5 Semester 2 Exam - Test #4 (Primary Graduation Mock)',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/857995942/%C4%90%E1%BB%81-thi-H%E1%BB%8Dc-ki-2-Toan-l%E1%BB%9Bp-5',
      topics: 'Tổng ôn số học, phân số, số thập phân, tỉ số phần trăm, hình học không gian & toán chuyển động'
    },
    {
      id: 'g5-hk2-5', term: 'hk2', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 5 - Đề số 5 (Đề nâng cao Điểm 10)',
      titleEn: 'Grade 5 Semester 2 Exam - Test #5 (Honors)',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/827885597/60-%C4%91%E1%BB%81-ki%E1%BB%83m-tra-cu%E1%BB%91i-h%E1%BB%8Dc-ki-2-toan-l%E1%BB%9Bp-5',
      topics: 'Câu hỏi phân loại học sinh giỏi cuối cấp Tiểu học & bước đệm thi vào Lớp 6'
    },

    // CHUYÊN ĐỀ THI VÀO LỚP 6 CHẤT LƯỢNG CAO (6 CHUYÊN ĐỀ)
    {
      id: 'g5-clc-1', term: 'final', order: 1, freeGuest: false, freeTrial: true,
      title: 'Chuyên đề CLC #1: Tính nhanh Dãy phân số quy luật & Dãy số cách đều',
      titleEn: 'Grade 6 Entrance Prep #1: Telescoping Fractions & Number Sequences',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://drive.google.com/drive/u/0/folders/1SyvtvzyvQX13IlcqtNnSsYH5V6d1ET1p',
      topics: 'Phân số khử liên tiếp 1/(n×(n+1)), tổng dãy số cách đều, tìm số hạng thứ n, chữ số tận cùng'
    },
    {
      id: 'g5-clc-2', term: 'final', order: 2, freeGuest: false, freeTrial: false,
      title: 'Chuyên đề CLC #2: Tỉ số phần trăm nâng cao (Mua bán, Lãi lỗ, Dung dịch - Hạt tươi/khô)',
      titleEn: 'Grade 6 Entrance Prep #2: Advanced Percentages (Profit/Loss & Mixtures)',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://drive.google.com/drive/u/0/folders/1SyvtvzyvQX13IlcqtNnSsYH5V6d1ET1p',
      topics: 'Giá vốn - giá bán, tăng giảm hai chiều, nồng độ muối trong nước biển, bài toán phơi hạt tươi - hạt khô'
    },
    {
      id: 'g5-clc-3', term: 'final', order: 3, freeGuest: false, freeTrial: false,
      title: 'Chuyên đề CLC #3: Toán Chuyển động nâng cao (Ngược chiều, Cùng chiều, Tàu qua cầu, Dòng nước)',
      titleEn: 'Grade 6 Entrance Prep #3: Advanced Motion Problems',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://drive.google.com/drive/u/0/folders/1SyvtvzyvQX13IlcqtNnSsYH5V6d1ET1p',
      topics: 'Hai xe gặp nhau / đuổi kịp nhau, vận tốc xuôi dòng - ngược dòng, tàu hỏa vượt qua cây cầu, vận tốc trung bình'
    },
    {
      id: 'g5-clc-4', term: 'final', order: 4, freeGuest: false, freeTrial: false,
      title: 'Chuyên đề CLC #4: Toán Công việc chung (Vòi nước) & Giả thiết tạm - Tổng/Hiệu Tỉ',
      titleEn: 'Grade 6 Entrance Prep #4: Work Rate & Assumption Method',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://drive.google.com/drive/u/0/folders/1SyvtvzyvQX13IlcqtNnSsYH5V6d1ET1p',
      topics: 'Hai người cùng làm việc, hai vòi nước cùng chảy vào bể, bài toán vừa gà vừa chó, cấu tạo số & chia hết'
    },
    {
      id: 'g5-clc-5', term: 'final', order: 5, freeGuest: false, freeTrial: false,
      title: 'Chuyên đề CLC #5: Hình học Tỉ số diện tích Tam giác, Hình thang & Cắt ghép hình',
      titleEn: 'Grade 6 Entrance Prep #5: Triangle Area Ratios & Composite Geometry',
      durationMin: 40, questionCount: 10,
      pdfUrl: 'https://drive.google.com/drive/u/0/folders/1SyvtvzyvQX13IlcqtNnSsYH5V6d1ET1p',
      topics: 'Tam giác chung chiều cao / chung đáy, tỉ số diện tích trong hình thang, diện tích phần tô đậm với hình tròn'
    },
    {
      id: 'g5-clc-6', term: 'final', order: 6, freeGuest: false, freeTrial: false,
      title: 'Đề thi thử Tuyển sinh vào Lớp 6 Chất lượng cao (Tổng hợp chuẩn Ams / Cầu Giấy / NTT)',
      titleEn: 'Full Mock Exam: High-Quality Grade 6 Entrance Test',
      durationMin: 45, questionCount: 10,
      pdfUrl: 'https://drive.google.com/drive/u/0/folders/1SyvtvzyvQX13IlcqtNnSsYH5V6d1ET1p',
      topics: 'Đề tổng hợp 10 câu phân hóa toàn diện tất cả các chuyên đề thi vào Lớp 6 Chất lượng cao'
    }
  ],

  generateQuestions(examObj, { makeNumOpts }) {
    const id = examObj.id || '';
    const term = examObj.term;

    if (term === 'hk1') {
      if (id === 'g5-hk1-4' || id === 'g5-hk1-5') {
        return [
          { q: 'Câu 1: Khi dịch chuyển dấu phẩy của một số thập phân sang bên phải một hàng thì số đó tăng thêm 41,58 đơn vị. Số thập phân ban đầu là:', opts: ['4,62', '46,2', '4,158', '5,12'], ans: '4,62', exp: 'Dịch dấu phẩy sang phải 1 hàng thì số mới gấp 10 lần số cũ (tăng thêm 9 lần số cũ). Số ban đầu = 41,58 : (10 - 1) = 4,62.' },
          { q: 'Câu 2: Tính bằng cách thuận tiện nhất: 3,5 × 4,5 + 3,5 × 4,5 + 3,5:', opts: ['35', '31,5', '38,5', '70'], ans: '35', exp: '3,5 × (4,5 + 4,5 + 1) = 3,5 × 10 = 35.' },
          { q: 'Câu 3: Một đội công nhân có 15 người dự định sửa xong một đoạn đường trong 12 ngày. Nếu bổ sung thêm 5 người nữa (mức làm như nhau) thì đội đó sửa xong đoạn đường trong bao nhiêu ngày?', opts: ['9 ngày', '8 ngày', '10 ngày', '16 ngày'], ans: '9 ngày', exp: 'Tổng số người sau khi thêm = 15 + 5 = 20 (người). Số ngày làm xong = (15 × 12) : 20 = 9 (ngày).' },
          { q: 'Câu 4: Giá một chiếc xe đạp là 1.600.000đ. Nhân dịp khai trương cửa hàng giảm giá 10%, và thẻ thành viên được giảm thêm 5% trên giá đã giảm. Số tiền khách phải trả là:', opts: ['1.368.000đ', '1.360.000đ', '1.440.000đ', '1.380.000đ'], ans: '1.368.000đ', exp: 'Giá sau khi giảm 10% là: 1.600.000 × 90% = 1.440.000đ. Giảm tiếp 5% trên giá đã giảm: 1.440.000 × 95% = 1.368.000đ.' },
          { q: 'Câu 5: Tìm số dư trong phép chia 43,19 : 21 nếu chỉ lấy thương đến 2 chữ số ở phần thập phân:', opts: ['0,14', '14', '1,4', '0,014'], ans: '0,14', exp: 'Ta có 43,19 : 21 = 2,05 và dư: 43,19 - (2,05 × 21) = 43,19 - 43,05 = 0,14.' },
          { q: 'Câu 6: Đổi đơn vị đo diện tích: 3 km² 15 ha = ... km²?', opts: ['3,15 km²', '3,015 km²', '31,5 km²', '315 km²'], ans: '3,15 km²', exp: 'Vì 1 km² = 100 ha nên 15 ha = 0,15 km². Vậy 3 km² 15 ha = 3,15 km².' },
          { q: 'Câu 7: Một hình tam giác có diện tích 54 cm² và độ dài đáy 12 cm. Chiều cao tương ứng của hình tam giác đó là:', opts: ['9 cm', '4,5 cm', '6 cm', '12 cm'], ans: '9 cm', exp: 'Chiều cao h = (S × 2) : a = (54 × 2) : 12 = 108 : 12 = 9 (cm).' },
          { q: 'Câu 8: Một hình thang có diện tích 140 m², chiều cao 8 m và đáy lớn hơn đáy bé 7 m. Độ dài đáy lớn của hình thang là:', opts: ['21 m', '14 m', '35 m', '24 m'], ans: '21 m', exp: 'Tổng hai đáy = (140 × 2) : 8 = 35 (m). Đáy lớn = (35 + 7) : 2 = 21 (m).' },
          { q: 'Câu 9: Tìm x, biết: x : 0,25 + x × 6 = 50:', opts: ['x = 5', 'x = 8', 'x = 10', 'x = 4'], ans: 'x = 5', exp: 'Vì x : 0,25 = x × 4 nên biểu thức trở thành: x × 4 + x × 6 = 50 ⇒ x × 10 = 50 ⇒ x = 5.' },
          { q: 'Câu 10: Trong một lớp học, số học sinh nữ bằng 3/5 số học sinh nam. Hỏi số học sinh nữ chiếm bao nhiêu phần trăm tổng số học sinh cả lớp?', opts: ['37,5%', '60%', '40%', '35%'], ans: '37,5%', exp: 'Coi nữ là 3 phần, nam là 5 phần thì cả lớp là 8 phần. Tỉ số phần trăm của nữ so với cả lớp = (3 : 8) × 100% = 37,5%.' }
        ];
      }

      const b6 = 16, h6 = 9;
      return [
        { q: 'Câu 1: Số thập phân gồm 25 đơn vị, 4 phần mười và 8 phần nghìn được viết là:', opts: ['25,408', '25,48', '25,048', '25,480'], ans: '25,408', exp: 'Hàng phần mười là 4, hàng phần trăm là 0, hàng phần nghìn là 8 ⇒ 25,408.' },
        { q: 'Câu 2: Kết quả của phép nhân nhẩm 34,56 × 100 là:', opts: ['3456', '345,6', '3,456', '34560'], ans: '3456', exp: 'Khi nhân một số thập phân với 100, ta dịch dấu phẩy sang bên phải 2 chữ số: 34,56 × 100 = 3456.' },
        { q: 'Câu 3: Đổi đơn vị diện tích: 5 ha 24 m² = ... m²?', opts: ['50 024 m²', '5 024 m²', '52 400 m²', '500 024 m²'], ans: '50 024 m²', exp: 'Vì 1 ha = 10 000 m² nên 5 ha 24 m² = 50 000 + 24 = 50 024 m².' },
        { q: 'Câu 4: Tỉ số phần trăm của 18 và 40 là:', opts: ['45%', '40%', '42%', '36%'], ans: '45%', exp: 'Ta lấy 18 : 40 = 0,45 = 45%.' },
        { q: 'Câu 5: Một chiếc cặp sách giá 300.000đ được giảm giá 15%. Hỏi sau khi giảm, giá chiếc cặp là bao nhiêu?', opts: ['255.000đ', '245.000đ', '265.000đ', '270.000đ'], ans: '255.000đ', exp: 'Số tiền được giảm: 300.000 × 15% = 45.000đ. Giá sau khi giảm: 300.000 - 45.000 = 255.000đ.' },
        { q: `Câu 6: Một hình tam giác có độ dài đáy ${b6}cm và chiều cao ${h6}cm. Diện tích hình tam giác đó là:`, opts: makeNumOpts((b6 * h6) / 2, 6, ' cm²'), ans: `${(b6 * h6) / 2} cm²`, exp: `S = (Đáy × Chiều cao) : 2 = (${b6} × ${h6}) : 2 = ${(b6 * h6) / 2} (cm²).` },
        { q: 'Câu 7: Một hình thang có đáy lớn 18cm, đáy bé 12cm và chiều cao 8cm. Diện tích hình thang đó là:', opts: ['120 cm²', '240 cm²', '100 cm²', '140 cm²'], ans: '120 cm²', exp: 'S = ((18 + 12) × 8) : 2 = (30 × 8) : 2 = 120 (cm²).' },
        { q: 'Câu 8: Tìm x, biết: x × 2,5 = 15', opts: ['6', '5', '7,5', '37,5'], ans: '6', exp: 'x = 15 : 2,5 = 6.' },
        { q: 'Câu 9: Tính nhanh: 12,5 × 4,8 + 12,5 × 5,2 = ?', opts: ['125', '12,5', '100', '150'], ans: '125', exp: '12,5 × (4,8 + 5,2) = 12,5 × 10 = 125.' },
        { q: 'Câu 10: Biết 25% của một số là 45. Số đó là:', opts: ['180', '160', '150', '200'], ans: '180', exp: 'Muốn tìm một số khi biết 25% của nó là 45, ta lấy 45 : 25 × 100 = 180.' }
      ];
    }

    if (term === 'hk2') {
      if (id === 'g5-hk2-4' || id === 'g5-hk2-5') {
        return [
          { q: 'Câu 1: Một căn phòng dạng hình hộp chữ nhật có chiều dài 6m, chiều rộng 4,5m và chiều cao 4m. Người ta quét vôi trần nhà và 4 bức tường xung quanh, biết diện tích các cửa là 8,5 m². Diện tích cần quét vôi là:', opts: ['102,5 m²', '111 m²', '84 m²', '75,5 m²'], ans: '102,5 m²', exp: 'S_xung_quanh = (6 + 4,5) × 2 × 4 = 84 m². S_trần = 6 × 4,5 = 27 m². Diện tích cần quét vôi = 84 + 27 - 8,5 = 102,5 (m²).' },
          { q: 'Câu 2: Thực hiện phép cộng số đo thời gian: 3 giờ 45 phút + 2 giờ 35 phút = ?', opts: ['6 giờ 20 phút', '5 giờ 20 phút', '6 giờ 15 phút', '5 giờ 80 phút'], ans: '6 giờ 20 phút', exp: '3 giờ 45 phút + 2 giờ 35 phút = 5 giờ 80 phút = 6 giờ 20 phút.' },
          { q: 'Câu 3: Một người đi xe đạp từ A lúc 6 giờ 30 phút với vận tốc 15 km/giờ và đến B lúc 8 giờ 18 phút. Quãng đường AB dài là:', opts: ['27 km', '25 km', '30 km', '24 km'], ans: '27 km', exp: 'Thời gian đi = 8 giờ 18 phút - 6 giờ 30 phút = 1 giờ 48 phút = 1,8 giờ. Quãng đường AB = 15 × 1,8 = 27 (km).' },
          { q: 'Câu 4: Khi cạnh của một hình lập phương gấp lên 2 lần thì thể tích của hình lập phương đó gấp lên mấy lần?', opts: ['8 lần', '4 lần', '6 lần', '2 lần'], ans: '8 lần', exp: 'Vì V = a × a × a nên khi cạnh gấp 2 lần thì thể tích gấp 2 × 2 × 2 = 8 (lần).' },
          { q: 'Câu 5: Một bán nguyệt (nửa hình tròn) có đường kính d = 10 cm. Chu vi của hình bán nguyệt đó (gồm nửa đường tròn và đường kính) là:', opts: ['25,7 cm', '15,7 cm', '31,4 cm', '20,7 cm'], ans: '25,7 cm', exp: 'Độ dài nửa đường tròn = (10 × 3,14) : 2 = 15,7 cm. Chu vi hình bán nguyệt = 15,7 + 10 = 25,7 (cm).' },
          { q: 'Câu 6: Cùng lúc 7 giờ, một xe máy đi từ A với vận tốc 36 km/giờ và một ô tô đi từ B (cùng chiều, A cách B 27 km) đuổi theo xe máy từ phía sau với vận tốc 54 km/giờ. Ô tô đuổi kịp xe máy lúc mấy giờ?', opts: ['8 giờ 30 phút', '8 giờ 15 phút', '8 giờ', '9 giờ'], ans: '8 giờ 30 phút', exp: 'Hiệu vận tốc = 54 - 36 = 18 km/giờ. Thời gian đuổi kịp = 27 : 18 = 1,5 giờ = 1 giờ 30 phút ⇒ Đuổi kịp lúc 7 giờ + 1 giờ 30 phút = 8 giờ 30 phút.' },
          { q: 'Câu 7: Một bể nước hình lập phương cạnh 1,5 m đang chứa nước cao đến 3/5 chiều cao của bể. Số lít nước đang có trong bể là (1 dm³ = 1 lít):', opts: ['2025 lít', '3375 lít', '1350 lít', '2250 lít'], ans: '2025 lít', exp: 'Thể tích cả bể = 1,5 × 1,5 × 1,5 = 3,375 m³ = 3375 lít. Số lít nước đang có = 3375 × 3/5 = 2025 (lít).' },
          { q: 'Câu 8: Tìm x, biết: x × 3,7 + x × 6,3 - x = 45:', opts: ['x = 5', 'x = 4,5', 'x = 5,5', 'x = 9'], ans: 'x = 5', exp: 'x × (3,7 + 6,3 - 1) = 45 ⇒ x × 9 = 45 ⇒ x = 5.' },
          { q: 'Câu 9: Biểu đồ hình quạt tròn cho biết tỉ lệ học sinh tham gia các câu lạc bộ của khối 5 (tổng 200 học sinh): Cờ vua 25%, Bơi lội 40%, còn lại là Vẽ. Số học sinh tham gia CLB Vẽ là:', opts: ['70 học sinh', '65 học sinh', '80 học sinh', '50 học sinh'], ans: '70 học sinh', exp: 'Tỉ lệ học sinh CLB Vẽ = 100% - (25% + 40%) = 35%. Số học sinh CLB Vẽ = 200 × 35% = 70 (học sinh).' },
          { q: 'Câu 10: Một chiếc thuyền đi xuôi dòng với vận tốc 18 km/giờ, vận tốc dòng nước là 2,5 km/giờ. Vận tốc của thuyền khi đi ngược dòng là:', opts: ['13 km/giờ', '15,5 km/giờ', '20,5 km/giờ', '14 km/giờ'], ans: '13 km/giờ', exp: 'Vận tốc riêng của thuyền = 18 - 2,5 = 15,5 km/giờ. Vận tốc ngược dòng = 15,5 - 2,5 = 13 (km/giờ).' }
        ];
      }

      return [
        { q: 'Câu 1: Chu vi của hình tròn có bán kính r = 5cm (lấy π = 3,14) là:', opts: ['31,4 cm', '78,5 cm', '15,7 cm', '62,8 cm'], ans: '31,4 cm', exp: 'Chu vi hình tròn C = 2 × r × 3,14 = 2 × 5 × 3,14 = 31,4 (cm).' },
        { q: 'Câu 2: Diện tích của hình tròn có đường kính d = 10cm (lấy π = 3,14) là:', opts: ['78,5 cm²', '314 cm²', '31,4 cm²', '157 cm²'], ans: '78,5 cm²', exp: 'Bán kính r = 10 : 2 = 5cm. Diện tích S = 5 × 5 × 3,14 = 78,5 (cm²).' },
        { q: 'Câu 3: Một hình lập phương có cạnh 4cm. Thể tích của hình lập phương đó là:', opts: ['64 cm³', '96 cm³', '48 cm³', '16 cm³'], ans: '64 cm³', exp: 'Thể tích hình lập phương V = a × a × a = 4 × 4 × 4 = 64 (cm³).' },
        { q: 'Câu 4: Diện tích toàn phần của hình lập phương có cạnh 5cm là:', opts: ['150 cm²', '100 cm²', '125 cm²', '25 cm²'], ans: '150 cm²', exp: 'S_toàn_phần = (5 × 5) × 6 = 25 × 6 = 150 (cm²).' },
        { q: 'Câu 5: Một hình hộp chữ nhật có chiều dài 8dm, chiều rộng 5dm, chiều cao 4dm. Thể tích của hình hộp đó là:', opts: ['160 dm³', '104 dm³', '184 dm³', '80 dm³'], ans: '160 dm³', exp: 'Thể tích hình hộp chữ nhật V = a × b × c = 8 × 5 × 4 = 160 (dm³).' },
        { q: 'Câu 6: Đổi đơn vị thời gian: 2 giờ 15 phút = ... giờ (viết dưới dạng số thập phân)?', opts: ['2,25 giờ', '2,15 giờ', '2,5 giờ', '2,75 giờ'], ans: '2,25 giờ', exp: 'Vì 15 phút = 15/60 giờ = 0,25 giờ nên 2 giờ 15 phút = 2,25 giờ.' },
        { q: 'Câu 7 (Toán chuyển động): Một ô tô đi quãng đường 135 km hết 2,5 giờ. Vận tốc của ô tô là:', opts: ['54 km/giờ', '50 km/giờ', '52 km/giờ', '60 km/giờ'], ans: '54 km/giờ', exp: 'Vận tốc v = s : t = 135 : 2,5 = 54 (km/giờ).' },
        { q: 'Câu 8: Một người đi xe máy với vận tốc 40 km/giờ trong 1 giờ 30 phút. Quãng đường người đó đi được là:', opts: ['60 km', '52 km', '70 km', '80 km'], ans: '60 km', exp: 'Đổi 1 giờ 30 phút = 1,5 giờ. Quãng đường s = 40 × 1,5 = 60 (km).' },
        { q: 'Câu 9: Hai tỉnh A và B cách nhau 90 km. Cùng lúc 7 giờ sáng, một xe máy đi từ A với vận tốc 38 km/giờ và một ô tô đi từ B ngược chiều về A với vận tốc 52 km/giờ. Hai xe gặp nhau lúc mấy giờ?', opts: ['8 giờ sáng', '8 giờ 30 phút', '7 giờ 45 phút', '9 giờ sáng'], ans: '8 giờ sáng', exp: 'Tổng vận tốc hai xe = 38 + 52 = 90 km/giờ. Thời gian đi để gặp nhau = 90 : 90 = 1 giờ. Vậy hai xe gặp nhau lúc 7 + 1 = 8 giờ sáng.' },
        { q: 'Câu 10: Một bể cá dạng hình hộp chữ nhật có các kích thước trong lòng bể là: dài 1,2m; rộng 0,8m; cao 1m. Hiện 75% thể tích bể đang có nước. Hỏi trong bể có bao nhiêu lít nước (1 dm³ = 1 lít)?', opts: ['720 lít', '960 lít', '640 lít', '800 lít'], ans: '720 lít', exp: 'Thể tích bể V = 1,2 × 0,8 × 1 = 0,96 m³ = 960 dm³ (lít). Lượng nước trong bể = 960 × 75% = 720 (lít).' }
      ];
    }

    // --- 6 CHUYÊN ĐỀ THI VÀO LỚP 6 CHẤT LƯỢNG CAO ---
    if (id === 'g5-clc-1') {
      return [
        { q: 'Câu 1 (Dãy phân số quy luật): Tính tổng S = 1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(9×10):', opts: ['9/10', '10/11', '8/9', '1/10'], ans: '9/10', exp: 'Khử liên tiếp: S = (1 - 1/2) + (1/2 - 1/3) + ... + (1/9 - 1/10) = 1 - 1/10 = 9/10.' },
        { q: 'Câu 2: Tính giá trị biểu thức A = 2/(1×3) + 2/(3×5) + 2/(5×7) + ... + 2/(19×21):', opts: ['20/21', '19/21', '10/21', '1/21'], ans: '20/21', exp: 'Vì 2/(n×(n+2)) = 1/n - 1/(n+2) nên A = 1 - 1/21 = 20/21.' },
        { q: 'Câu 3: Tính tổng của dãy số cách đều: S = 2 + 5 + 8 + 11 + ... + 62:', opts: ['672', '640', '704', '650'], ans: '672', exp: 'Số số hạng = (62 - 2) : 3 + 1 = 21 số. Tổng S = (62 + 2) × 21 : 2 = 672.' },
        { q: 'Câu 4: Cho dãy số: 3; 7; 11; 15; ... Tìm số hạng thứ 50 của dãy số trên:', opts: ['199', '203', '195', '200'], ans: '199', exp: 'Số hạng thứ 50 = Số đầu + (50 - 1) × khoảng cách = 3 + 49 × 4 = 199.' },
        { q: 'Câu 5: Tính tổng T = 1/2 + 1/4 + 1/8 + 1/16 + 1/32 + 1/64:', opts: ['63/64', '31/32', '65/64', '1'], ans: '63/64', exp: 'Nhân 2T - T hoặc dùng quy luật: 1 - 1/64 = 63/64.' },
        { q: 'Câu 6: Tìm x, biết: (x + 1) + (x + 3) + (x + 5) + ... + (x + 19) = 150:', opts: ['x = 5', 'x = 6', 'x = 4', 'x = 10'], ans: 'x = 5', exp: 'Có 10 ngoặc: 10 × x + (1 + 3 + ... + 19) = 150 ⇒ 10 × x + 100 = 150 ⇒ x = 5.' },
        { q: 'Câu 7: Chữ số tận cùng của tích A = 3 × 13 × 23 × 33 × ... × 2023 (có 203 thừa số) là chữ số nào?', opts: ['7', '9', '3', '1'], ans: '7', exp: 'Chu kỳ chữ số tận cùng của lũy thừa cơ số 3 là (3, 9, 7, 1) gồm 4 số. Vì 203 chia 4 dư 3 nên chữ số tận cùng là 7.' },
        { q: 'Câu 8: Để đánh số trang một cuốn sách dày 120 trang (từ trang 1 đến 120), cần dùng tất cả bao nhiêu chữ số?', opts: ['252 chữ số', '240 chữ số', '264 chữ số', '360 chữ số'], ans: '252 chữ số', exp: 'Từ 1–9: 9 chữ số; Từ 10–99: 90 × 2 = 180 chữ số; Từ 100–120: 21 × 3 = 63 chữ số. Tổng = 9 + 180 + 63 = 252 chữ số.' },
        { q: 'Câu 9: Tính nhanh: B = (1 - 1/2) × (1 - 1/3) × (1 - 1/4) × ... × (1 - 1/20):', opts: ['1/20', '19/20', '1/10', '2/20'], ans: '1/20', exp: 'B = (1/2) × (2/3) × (3/4) × ... × (19/20) = 1/20 (rút gọn chéo).' },
        { q: 'Câu 10: Tìm số tự nhiên n biết: 1 + 2 + 3 + ... + n = 210:', opts: ['n = 20', 'n = 21', 'n = 19', 'n = 15'], ans: 'n = 20', exp: 'Ta có n × (n + 1) : 2 = 210 ⇒ n × (n + 1) = 420 = 20 × 21 ⇒ n = 20.' }
      ];
    }

    if (id === 'g5-clc-2') {
      return [
        { q: 'Câu 1 (Mua bán - Lãi lỗ): Một cửa hàng bán một chiếc quạt giá 480.000đ thì lãi 20% so với giá vốn. Hỏi giá vốn của chiếc quạt là bao nhiêu?', opts: ['400.000đ', '384.000đ', '420.000đ', '360.000đ'], ans: '400.000đ', exp: 'Giá bán ứng với 100% + 20% = 120% giá vốn. Giá vốn = 480.000 : 120 × 100 = 400.000đ.' },
        { q: 'Câu 2 (Hạt tươi - Hạt khô): Hạt tươi có tỉ lệ nước là 20%, hạt khô có tỉ lệ nước là 10%. Hỏi phơi 450 kg hạt tươi sẽ thu được bao nhiêu kg hạt khô?', opts: ['400 kg', '405 kg', '360 kg', '420 kg'], ans: '400 kg', exp: 'Lượng thuần hạt (không đổi) = 450 × (100% - 20%) = 360 kg. Trong hạt khô, thuần hạt chiếm 90% ⇒ Khối lượng hạt khô = 360 : 90% = 400 kg.' },
        { q: 'Câu 3 (Nồng độ dung dịch): Có 400g dung dịch nước muối chứa 5% muối. Cần đổ thêm bao nhiêu gam nước lọc để được dung dịch chứa 4% muối?', opts: ['100 g', '80 g', '120 g', '50 g'], ans: '100 g', exp: 'Khối lượng muối nguyên chất = 400 × 5% = 20g. Khi muối chiếm 4%, tổng khối lượng dung dịch mới = 20 : 4% = 500g. Lượng nước cần thêm = 500 - 400 = 100g.' },
        { q: 'Câu 4 (Tăng giảm 2 chiều): Nếu chiều dài hình chữ nhật tăng 20% và chiều rộng giảm 10% thì diện tích hình chữ nhật thay đổi như thế nào?', opts: ['Tăng 8%', 'Tăng 10%', 'Giảm 2%', 'Không đổi'], ans: 'Tăng 8%', exp: 'Diện tích mới = 120% × 90% = 108% diện tích ban đầu ⇒ Tăng 8%.' },
        { q: 'Câu 5: Giá xăng tháng này tăng 25% so với tháng trước. Hỏi tháng sau giá xăng phải giảm bao nhiêu phần trăm để quay về đúng bằng giá tháng trước?', opts: ['Giảm 20%', 'Giảm 25%', 'Giảm 15%', 'Giảm 18%'], ans: 'Giảm 20%', exp: 'Giá mới bằng 125% = 5/4 giá cũ. Để về giá cũ cần giảm đi 1/5 giá mới, tức là 1/5 = 20%.' },
        { q: 'Câu 6: Một người gửi tiết kiệm 50.000.000đ với lãi suất 0,6%/tháng (không tính lãi kép). Sau 5 tháng người đó nhận được bao nhiêu tiền lãi?', opts: ['1.500.000đ', '300.000đ', '1.200.000đ', '1.800.000đ'], ans: '1.500.000đ', exp: 'Tiền lãi 1 tháng = 50.000.000 × 0,6% = 300.000đ. Sau 5 tháng lãi = 300.000 × 5 = 1.500.000đ.' },
        { q: 'Câu 7: Số học sinh giỏi của khối 5 đầu năm bằng 1/4 số học sinh còn lại. Cuối năm có thêm 12 bạn đạt loại giỏi nên số HS giỏi bằng 1/3 số học sinh toàn khối. Hỏi khối 5 có bao nhiêu học sinh?', opts: ['90 học sinh', '120 học sinh', '80 học sinh', '100 học sinh'], ans: '90 học sinh', exp: 'Đầu năm HS giỏi chiếm 1/(1+4) = 1/5 toàn khối. Cuối năm chiếm 1/3 toàn khối. Phân số ứng với 12 bạn là 1/3 - 1/5 = 2/15. Tổng số HS = 12 : (2/15) = 90 (học sinh).' },
        { q: 'Câu 8: Nước biển chứa 4% muối. Cần bay hơi bao nhiêu ki-lô-gam nước từ 250 kg nước biển để nhận được dung dịch chứa 10% muối?', opts: ['150 kg', '100 kg', '125 kg', '160 kg'], ans: '150 kg', exp: 'Lượng muối = 250 × 4% = 10 kg. Dung dịch 10% muối nặng: 10 : 10% = 100 kg. Lượng nước cần bay hơi = 250 - 100 = 150 kg.' },
        { q: 'Câu 9: Nhân dịp 1/6, giá vé xem phim giảm 20% nên số lượng khán giả tăng 50%. Hỏi doanh thu bán vé tăng bao nhiêu phần trăm?', opts: ['Tăng 20%', 'Tăng 30%', 'Tăng 25%', 'Tăng 15%'], ans: 'Tăng 20%', exp: 'Doanh thu mới = 80% × 150% = 120% doanh thu cũ ⇒ Tăng 20%.' },
        { q: 'Câu 10: Bán một món hàng được lãi 25% so với giá mua thì tương đương với lãi bao nhiêu phần trăm so với giá bán?', opts: ['20%', '25%', '15%', '30%'], ans: '20%', exp: 'Coi giá mua là 100 phần, lãi 25 phần thì giá bán là 125 phần. Tỉ lệ lãi so với giá bán = 25 : 125 = 20%.' }
      ];
    }

    if (id === 'g5-clc-3') {
      return [
        { q: 'Câu 1 (Đuổi kịp - Cùng chiều): Lúc 6 giờ, một người đi xe đạp từ A với vận tốc 15 km/giờ. Đến 8 giờ, một người đi xe máy cũng từ A đuổi theo với vận tốc 45 km/giờ. Hỏi xe máy đuổi kịp xe đạp lúc mấy giờ?', opts: ['9 giờ', '9 giờ 30 phút', '8 giờ 45 phút', '10 giờ'], ans: '9 giờ', exp: 'Trong 2 giờ đầu xe đạp đi trước: 15 × 2 = 30 km. Hiệu vận tốc = 45 - 15 = 30 km/giờ. Thời gian đuổi kịp = 30 : 30 = 1 giờ ⇒ Lúc 8 + 1 = 9 giờ.' },
        { q: 'Câu 2 (Tàu hỏa qua cầu): Một đoàn tàu dài 150m chạy với vận tốc 54 km/giờ (tức 15 m/giây) vượt qua một cây cầu dài 300m. Hỏi đoàn tàu đi qua hết cây cầu trong bao nhiêu giây?', opts: ['30 giây', '20 giây', '10 giây', '25 giây'], ans: '30 giây', exp: 'Tổng quãng đường tàu phải đi = Chiều dài cầu + Chiều dài tàu = 300 + 150 = 450m. Thời gian = 450 : 15 = 30 (giây).' },
        { q: 'Câu 3 (Chuyển động dòng nước): Một ca nô đi xuôi dòng với vận tốc 32 km/giờ và đi ngược dòng với vận tốc 24 km/giờ. Vận tốc của dòng nước là bao nhiêu?', opts: ['4 km/giờ', '8 km/giờ', '28 km/giờ', '6 km/giờ'], ans: '4 km/giờ', exp: 'V_nước = (V_xuôi - V_ngược) : 2 = (32 - 24) : 2 = 4 (km/giờ).' },
        { q: 'Câu 4: Với ca nô ở Câu 3 (V_xuôi = 32 km/giờ, V_ngược = 24 km/giờ), vận tốc riêng của ca nô khi nước lặng là:', opts: ['28 km/giờ', '26 km/giờ', '30 km/giờ', '25 km/giờ'], ans: '28 km/giờ', exp: 'V_riêng = (V_xuôi + V_ngược) : 2 = (32 + 24) : 2 = 28 (km/giờ).' },
        { q: 'Câu 5 (Vận tốc trung bình): Một ô tô đi từ A đến B với vận tốc 40 km/giờ rồi quay về từ B về A với vận tốc 60 km/giờ. Vận tốc trung bình của ô tô trên cả quãng đường đi và về là:', opts: ['48 km/giờ', '50 km/giờ', '45 km/giờ', '52 km/giờ'], ans: '48 km/giờ', exp: 'Giả sử quãng đường AB là 120km. Thời gian đi = 3h, thời gian về = 2h. V_tb = (120 + 120) : (3 + 2) = 240 : 5 = 48 (km/giờ).' },
        { q: 'Câu 6: Một ca nô đi xuôi dòng từ bến A đến bến B mất 3 giờ, đi ngược dòng từ B về A mất 5 giờ. Hỏi một cụm bèo trôi tự do theo dòng nước từ A đến B mất bao nhiêu giờ?', opts: ['15 giờ', '8 giờ', '12 giờ', '10 giờ'], ans: '15 giờ', exp: '1 giờ xuôi đi được 1/3 AB, 1 giờ ngược đi được 1/5 AB. Vận tốc dòng nước (cụm bèo) = (1/3 - 1/5) : 2 = 1/15 (quãng đường/giờ) ⇒ Mất 15 giờ.' },
        { q: 'Câu 7: Trên cùng một quãng đường AB, tỉ số vận tốc lúc đi và lúc về là 4/5. Biết thời gian lúc đi nhiều hơn lúc về là 30 phút. Thời gian lúc đi là:', opts: ['2,5 giờ (150 phút)', '2 giờ (120 phút)', '3 giờ', '1,5 giờ'], ans: '2,5 giờ (150 phút)', exp: 'Trên cùng quãng đường, vận tốc và thời gian tỉ lệ nghịch ⇒ Tỉ số thời gian đi và về là 5/4. Hiệu số phần = 1 phần = 30 phút ⇒ Thời gian đi = 30 × 5 = 150 phút = 2,5 giờ.' },
        { q: 'Câu 8: Một đoàn tàu dài 120m đi qua một cột điện bên đường hết 8 giây. Vận tốc của đoàn tàu đó tính theo km/giờ là:', opts: ['54 km/giờ', '45 km/giờ', '60 km/giờ', '15 km/giờ'], ans: '54 km/giờ', exp: 'Vận tốc = 120 : 8 = 15 m/giây. Đổi sang km/giờ: 15 × 3,6 = 54 (km/giờ).' },
        { q: 'Câu 9: Hai thành phố A và B cách nhau 140 km. Cùng lúc 7 giờ 30 phút, xe thứ nhất đi từ A với vận tốc 42 km/giờ, xe thứ hai đi từ B ngược chiều về A với vận tốc 28 km/giờ. Hai xe gặp nhau lúc:', opts: ['9 giờ 30 phút', '9 giờ', '10 giờ', '8 giờ 30 phút'], ans: '9 giờ 30 phút', exp: 'Thời gian gặp nhau = 140 : (42 + 28) = 140 : 70 = 2 giờ. Hai xe gặp nhau lúc 7 giờ 30 phút + 2 giờ = 9 giờ 30 phút.' },
        { q: 'Câu 10: An đi học từ nhà đến trường với vận tốc 12 km/giờ thì sớm 5 phút, nếu đi với vận tốc 10 km/giờ thì muộn 5 phút so với giờ vào lớp. Quãng đường từ nhà An đến trường dài:', opts: ['10 km', '12 km', '8 km', '15 km'], ans: '10 km', exp: 'Chênh lệch thời gian = 5 + 5 = 10 phút = 1/6 giờ. Tỉ số vận tốc 12/10 = 6/5 ⇒ Tỉ số thời gian 5/6. Thời gian đi với v=12 là 5/6 giờ ⇒ Quãng đường = 12 × 5/6 = 10 (km).' }
      ];
    }

    if (id === 'g5-clc-4') {
      return [
        { q: 'Câu 1 (Công việc chung - Vòi nước): Vòi thứ nhất chảy riêng đầy bể trong 6 giờ, vòi thứ hai chảy riêng đầy bể trong 12 giờ. Nếu mở cả hai vòi cùng chảy vào bể cạn thì sau mấy giờ sẽ đầy bể?', opts: ['4 giờ', '3 giờ', '5 giờ', '4,5 giờ'], ans: '4 giờ', exp: '1 giờ hai vòi chảy được: 1/6 + 1/12 = 3/12 = 1/4 (bể). Thời gian đầy bể = 1 : (1/4) = 4 (giờ).' },
        { q: 'Câu 2: Hai người thợ cùng làm một công việc thì sau 8 giờ sẽ xong. Nếu người thứ nhất làm một mình thì mất 12 giờ mới xong. Hỏi người thứ hai làm một mình thì mất bao lâu?', opts: ['24 giờ', '20 giờ', '16 giờ', '18 giờ'], ans: '24 giờ', exp: '1 giờ người thứ hai làm được: 1/8 - 1/12 = 1/24 (công việc). Vậy người thứ hai làm riêng mất 24 giờ.' },
        { q: 'Câu 3 (Giả thiết tạm): Vừa gà vừa chó bó lại cho tròn, 36 con và 100 chân chẵn. Hỏi có bao nhiêu con gà và bao nhiêu con chó?', opts: ['22 con gà, 14 con chó', '14 con gà, 22 con chó', '20 con gà, 16 con chó', '18 con gà, 18 con chó'], ans: '22 con gà, 14 con chó', exp: 'Giả sử cả 36 con đều là gà thì có 36 × 2 = 72 chân. Số chân hụt đi = 100 - 72 = 28 chân. Số chó = 28 : (4 - 2) = 14 con. Số gà = 36 - 14 = 22 con.' },
        { q: 'Câu 4 (Cấu tạo số): Khi viết thêm chữ số 3 vào bên trái một số tự nhiên có hai chữ số thì số đó gấp lên 7 lần. Tìm số có hai chữ số đó:', opts: ['50', '45', '60', '25'], ans: '50', exp: 'Viết thêm chữ số 3 vào bên trái số có 2 chữ số tức là số đó tăng thêm 300 đơn vị. Hiệu số phần = 7 - 1 = 6 phần. Số cần tìm = 300 : 6 = 50.' },
        { q: 'Câu 5 (Chia hết): Tìm chữ số a và b để số 4a5b chia hết cho cả 2, 5 và 9:', opts: ['a = 9, b = 0', 'a = 0, b = 5', 'a = 8, b = 0', 'a = 4, b = 5'], ans: 'a = 9, b = 0', exp: 'Chia hết cho cả 2 và 5 nên b = 0. Để 4a50 chia hết cho 9 thì 4 + a + 5 + 0 = 9 + a chia hết cho 9 ⇒ a = 9, b = 0.' },
        { q: 'Câu 6: Một bài kiểm tra có 20 câu hỏi. Mỗi câu trả lời đúng được cộng 5 điểm, mỗi câu sai bị trừ 2 điểm. An trả lời hết 20 câu và đạt 72 điểm. Hỏi An trả lời đúng bao nhiêu câu?', opts: ['16 câu', '15 câu', '17 câu', '14 câu'], ans: '16 câu', exp: 'Nếu đúng cả 20 câu được 100 điểm. Mỗi câu sai mất 5 + 2 = 7 điểm. Số câu sai = (100 - 72) : 7 = 4 câu. Số câu đúng = 20 - 4 = 16 câu.' },
        { q: 'Câu 7: Tổng của một số tự nhiên và một số thập phân là 62,42. Khi cộng hai số này, một bạn quên mất dấu phẩy ở số thập phân nên cộng như hai số tự nhiên và được kết quả là 3569. Số tự nhiên đó là:', opts: ['27', '35', '42', '15'], ans: '27', exp: 'Số thập phân có 2 chữ số phần thập phân, khi bỏ dấu phẩy thì gấp lên 100 lần (tăng 99 lần). 99 lần số thập phân = 3569 - 62,42 = 3506,58 ⇒ Số thập phân = 35,42 ⇒ Số tự nhiên = 62,42 - 35,42 = 27.' },
        { q: 'Câu 8: Một vòi nước chảy vào bể thì 4 giờ đầy bể, một vòi tháo nước ra ở đáy bể thì 6 giờ cạn bể đầy. Nếu bể đang cạn mà mở cả hai vòi cùng lúc thì sau mấy giờ bể đầy?', opts: ['12 giờ', '10 giờ', '8 giờ', '15 giờ'], ans: '12 giờ', exp: 'Mỗi giờ lượng nước thực sự giữ lại trong bể là: 1/4 - 1/6 = 1/12 (bể). Vậy sau 12 giờ bể sẽ đầy.' },
        { q: 'Câu 9: Hiện nay mẹ hơn con 28 tuổi. Sau 3 năm nữa, tuổi mẹ gấp 5 lần tuổi con. Tuổi con hiện nay là:', opts: ['4 tuổi', '5 tuổi', '7 tuổi', '6 tuổi'], ans: '4 tuổi', exp: 'Hiệu số tuổi không đổi = 28 tuổi. Tuổi con sau 3 năm nữa = 28 : (5 - 1) × 1 = 7 tuổi. Tuổi con hiện nay = 7 - 3 = 4 tuổi.' },
        { q: 'Câu 10: Tìm số tự nhiên nhỏ nhất khi chia cho 3, 4, 5 đều dư 1:', opts: ['61', '31', '121', '59'], ans: '61', exp: 'Số nhỏ nhất khác 1 chia hết cho 3, 4, 5 là 60. Vậy số chia cho 3, 4, 5 đều dư 1 là 60 + 1 = 61.' }
      ];
    }

    if (id === 'g5-clc-5') {
      return [
        { q: 'Câu 1 (Tỉ số diện tích Tam giác): Cho tam giác ABC có diện tích 60 cm². Trên cạnh BC lấy điểm M sao cho BM = 1/3 BC. Diện tích tam giác ABM là:', opts: ['20 cm²', '30 cm²', '15 cm²', '40 cm²'], ans: '20 cm²', exp: 'Tam giác ABM và ABC có chung đường cao hạ từ A xuống BC, đáy BM = 1/3 BC nên S_ABM = 1/3 S_ABC = 60 : 3 = 20 (cm²).' },
        { q: 'Câu 2: Một tam giác có diện tích 45 cm². Nếu kéo dài đáy thêm một đoạn bằng 1/3 độ dài đáy ban đầu thì diện tích tam giác tăng thêm bao nhiêu?', opts: ['15 cm²', '60 cm²', '20 cm²', '12 cm²'], ans: '15 cm²', exp: 'Phần tăng thêm có cùng chiều cao với tam giác ban đầu và đáy bằng 1/3 đáy ban đầu ⇒ S_tăng = 45 : 3 = 15 (cm²).' },
        { q: 'Câu 3: Cho hình thang ABCD có đáy bé AB = 1/2 đáy lớn CD. Hai đường chéo AC và BD cắt nhau tại O. Biết diện tích tam giác AOB bằng 8 cm². Diện tích tam giác DOC là:', opts: ['32 cm²', '16 cm²', '24 cm²', '64 cm²'], ans: '32 cm²', exp: 'Vì AB = 1/2 CD nên S_ABC = 1/2 S_ADC ⇒ OA = 1/2 OC. Suy ra S_AOD = S_BOC = 2 × 8 = 16 cm², và S_DOC = 2 × S_AOD = 32 cm².' },
        { q: 'Câu 4: Với hình thang ABCD ở Câu 3 (S_AOB = 8 cm², AB = 1/2 CD), diện tích cả hình thang ABCD là:', opts: ['72 cm²', '64 cm²', '48 cm²', '80 cm²'], ans: '72 cm²', exp: 'S_ABCD = S_AOB + S_AOD + S_BOC + S_DOC = 8 + 16 + 16 + 32 = 72 (cm²).' },
        { q: 'Câu 5: Một hình vuông ABCD có cạnh 10cm. Người ta vẽ một hình tròn nội tiếp vừa khít bên trong hình vuông đó. Diện tích phần nằm trong hình vuông nhưng nằm ngoài hình tròn là (lấy π = 3,14):', opts: ['21,5 cm²', '78,5 cm²', '25,5 cm²', '18,5 cm²'], ans: '21,5 cm²', exp: 'S_vuông = 10 × 10 = 100 cm². Hình tròn có r = 5cm ⇒ S_tròn = 5 × 5 × 3,14 = 78,5 cm². Phần còn lại = 100 - 78,5 = 21,5 (cm²).' },
        { q: 'Câu 6: Nếu bán kính của một hình tròn tăng gấp 3 lần thì diện tích của hình tròn đó tăng gấp mấy lần?', opts: ['9 lần', '3 lần', '6 lần', '12 lần'], ans: '9 lần', exp: 'Vì S = r × r × 3,14 nên khi r tăng 3 lần thì diện tích tăng 3 × 3 = 9 lần.' },
        { q: 'Câu 7: Người ta xếp các khối lập phương nhỏ cạnh 1cm thành một khối lập phương lớn cạnh 4cm rồi sơn toàn bộ 6 mặt ngoài. Hỏi có bao nhiêu khối lập phương nhỏ được sơn ĐÚNG 2 MẶT?', opts: ['24 khối', '16 khối', '8 khối', '32 khối'], ans: '24 khối', exp: 'Khối lập phương có 12 cạnh. Trên mỗi cạnh (trừ 2 đỉnh góc) có 4 - 2 = 2 khối được sơn 2 mặt. Tổng số khối sơn 2 mặt = 12 × 2 = 24 (khối).' },
        { q: 'Câu 8: Trong bài toán sơn khối lập phương lớn cạnh 4cm ở Câu 7, có bao nhiêu khối lập phương nhỏ KHÔNG được sơn mặt nào?', opts: ['8 khối', '4 khối', '16 khối', '6 khối'], ans: '8 khối', exp: 'Số khối nằm hoàn toàn bên trong lõi = (4 - 2) × (4 - 2) × (4 - 2) = 2 × 2 × 2 = 8 (khối).' },
        { q: 'Câu 9: Cho tam giác ABC có diện tích 120 cm². Gọi M là trung điểm của AB, N là trung điểm của AC. Diện tích tứ giác BMNC là:', opts: ['90 cm²', '60 cm²', '80 cm²', '100 cm²'], ans: '90 cm²', exp: 'S_AMN = (1/2) × (1/2) S_ABC = 1/4 S_ABC = 30 cm². Vậy S_BMNC = 120 - 30 = 90 (cm²).' },
        { q: 'Câu 10: Một mảnh vườn hình chữ nhật có chiều dài gấp 3 lần chiều rộng. Nếu tăng chiều rộng thêm 5m và giảm chiều dài đi 5m thì diện tích tăng thêm 75 m². Diện tích ban đầu của mảnh vườn là:', opts: ['300 m²', '243 m²', '192 m²', '432 m²'], ans: '300 m²', exp: 'Gọi chiều rộng là r, chiều dài là 3r. Ta có (3r - 5)(r + 5) - 3r² = 75 ⇒ 10r - 25 = 75 ⇒ r = 10m, dài = 30m. Diện tích ban đầu = 30 × 10 = 300 (m²).' }
      ];
    }

    // Đề tổng hợp thi thử vào Lớp 6 CLC (g5-clc-6)
    return [
      { q: 'Câu 1: Tính nhanh: A = (2025 × 2026 - 1) / (2024 × 2026 + 2025):', opts: ['1', '2', '2025/2026', '0'], ans: '1', exp: 'Tử số = (2024 + 1) × 2026 - 1 = 2024 × 2026 + 2025 = Mẫu số ⇒ A = 1.' },
      { q: 'Câu 2: Tính tổng S = 1/(2×4) + 1/(4×6) + 1/(6×8) + ... + 1/(18×20):', opts: ['9/40', '9/20', '19/40', '1/20'], ans: '9/40', exp: 'S = (1/2) × (1/2 - 1/4 + 1/4 - 1/6 + ... + 1/18 - 1/20) = (1/2) × (1/2 - 1/20) = (1/2) × (9/20) = 9/40.' },
      { q: 'Câu 3: Giá vé vào cổng khu vui chơi giảm 25% nên lượng khách tăng 40%. Hỏi tổng doanh thu thay đổi thế nào?', opts: ['Tăng 5%', 'Tăng 15%', 'Giảm 5%', 'Không đổi'], ans: 'Tăng 5%', exp: 'Doanh thu mới = 75% × 140% = 105% doanh thu cũ ⇒ Tăng 5%.' },
      { q: 'Câu 4: Hai vòi nước cùng chảy vào bể cạn thì sau 3 giờ đầy bể. Nếu vòi I chảy riêng thì mất 5 giờ đầy bể. Hỏi vòi II chảy riêng mất bao lâu?', opts: ['7,5 giờ', '6 giờ', '8 giờ', '10 giờ'], ans: '7,5 giờ', exp: '1 giờ vòi II chảy được: 1/3 - 1/5 = 2/15 (bể). Thời gian vòi II chảy riêng đầy bể = 1 : (2/15) = 7,5 (giờ).' },
      { q: 'Câu 5: Một tàu hỏa dài 180m chạy qua một đường hầm dài 420m với vận tốc 72 km/giờ (20 m/giây). Thời gian từ lúc đầu tàu vào hầm đến lúc toa cuối ra khỏi hầm là:', opts: ['30 giây', '21 giây', '25 giây', '35 giây'], ans: '30 giây', exp: 'Tổng quãng đường = 180 + 420 = 600m. Thời gian = 600 : 20 = 30 (giây).' },
      { q: 'Câu 6: Tìm số tự nhiên có hai chữ số, biết rằng nếu viết thêm chữ số 0 vào giữa hai chữ số của nó thì được số mới gấp 9 lần số ban đầu:', opts: ['45', '35', '54', '25'], ans: '45', exp: 'Ta có a0b = 9 × ab ⇒ 100a + b = 90a + 9b ⇒ 10a = 8b ⇒ 5a = 4b ⇒ a = 4, b = 5. Số đó là 45.' },
      { q: 'Câu 7: Cho tam giác ABC có diện tích 90 cm². Trên AB lấy điểm D sao cho AD = 2/3 AB, trên AC lấy điểm E sao cho AE = 2/3 AC. Diện tích tam giác ADE là:', opts: ['40 cm²', '60 cm²', '30 cm²', '45 cm²'], ans: '40 cm²', exp: 'S_ADE / S_ABC = (AD/AB) × (AE/AC) = (2/3) × (2/3) = 4/9 ⇒ S_ADE = 90 × 4/9 = 40 (cm²).' },
      { q: 'Câu 8: Trung bình cộng của 5 số lẻ liên tiếp bằng 25. Số lớn nhất trong 5 số đó là:', opts: ['29', '27', '31', '25'], ans: '29', exp: 'Số chính giữa (số thứ 3) bằng trung bình cộng là 25. Năm số lẻ đó là 21, 23, 25, 27, 29 ⇒ Số lớn nhất là 29.' },
      { q: 'Câu 9: Tích N = 1 × 2 × 3 × 4 × ... × 25 tận cùng bằng bao nhiêu chữ số 0?', opts: ['6 chữ số 0', '5 chữ số 0', '4 chữ số 0', '7 chữ số 0'], ans: '6 chữ số 0', exp: 'Các thừa số chia hết cho 5 là 5, 10, 15, 20, 25 (trong đó 25 = 5 × 5 cho 2 thừa số 5). Tổng cộng có 6 thừa số 5 nên tích tận cùng có 6 chữ số 0.' },
      { q: 'Câu 10: Một ca nô xuôi dòng một khúc sông hết 2 giờ và ngược dòng khúc sông đó hết 3 giờ. Biết vận tốc dòng nước là 3 km/giờ. Chiều dài khúc sông đó là:', opts: ['36 km', '30 km', '24 km', '45 km'], ans: '36 km', exp: 'Hiệu vận tốc xuôi và ngược = 2 × V_nước = 6 km/giờ. Tỉ số vận tốc xuôi và ngược = 3/2 ⇒ V_xuôi = 18 km/giờ ⇒ Quãng sông = 18 × 2 = 36 (km).' }
    ];
  }
});
