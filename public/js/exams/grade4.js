// public/js/exams/grade4.js
window.registerGradeExamBank(4, {
  pdfResources: [
    {
      term: 'hk1',
      title: 'Tuyển tập 19 Đề thi Học kì 1 Môn Toán Lớp 4 (Bồi Dưỡng HSG Toán Lớp 3)',
      source: 'SlideShare Embed',
      badge: '19 Đề HK1 Lớp 4',
      embedType: 'slideshare',
      url: 'https://www.slideshare.net/slideshow/tuyn-tp-19-thi-hc-k-1-mn-ton-lp-4/68192801',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/hzybEkSYTRXpkl',
      authorName: 'Bồi Dưỡng HSG Toán Lớp 3',
      authorUrl: 'https://www.slideshare.net/boiduonghsgtoan3',
      slugTitle: 'tuyn-tp-19-thi-hc-k-1-mn-ton-lp-4'
    },
    {
      term: 'hk1',
      title: 'Bộ Đề thi Học kì 1 Môn Toán Lớp 4 (Tập 1)',
      source: 'Scribd PDF',
      badge: 'Bộ Đề HK1',
      url: 'https://www.scribd.com/document/490401161/bo-de-thi-hoc-ki-1-mon-toan-lop-4'
    },
    {
      term: 'hk1',
      title: 'Bộ Đề thi Học kì 1 Môn Toán Lớp 4 (Tập 2 - Nâng cao & Cơ bản)',
      source: 'Scribd PDF',
      badge: 'Bộ Đề HK1',
      url: 'https://www.scribd.com/document/583461601/Bo-de-Thi-Hoc-Ki-1-Mon-Toan-Lop-4'
    },
    {
      term: 'hk2',
      title: 'Đề thi Giữa kì 2 Toán Lớp 4 sách Cánh Diều',
      source: 'Scribd PDF',
      badge: 'Cánh Diều HK2',
      url: 'https://www.scribd.com/document/726502590/%C4%90%E1%BB%81-thi-Gi%E1%BB%AFa-ki-2-Toan-l%E1%BB%9Bp-4-sach-Canh-di%E1%BB%81u-3'
    },
    {
      term: 'hk2',
      title: 'Đề thi Giữa Học kì 2 Môn Toán Lớp 4 - Đề số 2',
      source: 'Scribd PDF',
      badge: 'Đề Giữa HK2',
      url: 'https://www.scribd.com/document/615811331/De-thi-giua-hoc-ki-2-mon-toan-lop-4-de-2'
    }
  ],

  catalog: [
    // HỌC KÌ 1 (5 ĐỀ)
    {
      id: 'g4-hk1-1', term: 'hk1', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 4 - Đề số 1 (Tuyển tập 19 Đề HK1)',
      titleEn: 'Grade 4 Semester 1 Exam - Test #1 (19 Exam Collection)',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/tuyn-tp-19-thi-hc-k-1-mn-ton-lp-4/68192801',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/hzybEkSYTRXpkl',
      topics: 'Số có nhiều chữ số, trung bình cộng, bài toán tìm hai số khi biết Tổng và Hiệu, góc nhọn - góc tù - góc bẹt'
    },
    {
      id: 'g4-hk1-2', term: 'hk1', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 4 - Đề số 2 (Kết nối tri thức)',
      titleEn: 'Grade 4 Semester 1 Exam - Test #2',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/tuyn-tp-19-thi-hc-k-1-mn-ton-lp-4/68192801',
      topics: 'Đổi đơn vị tấn - tạ - yến, m² - dm², hai đường thẳng vuông góc & song song, tính bằng cách thuận tiện'
    },
    {
      id: 'g4-hk1-3', term: 'hk1', order: 3, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 4 - Đề số 3 (Cánh Diều / Chân trời sáng tạo)',
      titleEn: 'Grade 4 Semester 1 Exam - Test #3',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/490401161/bo-de-thi-hoc-ki-1-mon-toan-lop-4',
      topics: 'Nhân chia với số có hai chữ số, xác định thế kỉ, bài toán trung bình cộng kết hợp Tổng - Hiệu'
    },
    {
      id: 'g4-hk1-4', term: 'hk1', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 4 - Đề số 4 (Đề Ôn luyện Tổng hợp)',
      titleEn: 'Grade 4 Semester 1 Exam - Test #4 (Comprehensive)',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/583461601/Bo-de-Thi-Hoc-Ki-1-Mon-Toan-Lop-4',
      topics: 'Dấu hiệu chia hết cho 2, 3, 5, 9, tính chất phân phối của phép nhân và bài toán diện tích hình chữ nhật'
    },
    {
      id: 'g4-hk1-5', term: 'hk1', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 4 - Đề số 5 (Đề Phân loại Khá - Giỏi)',
      titleEn: 'Grade 4 Semester 1 Exam - Test #5 (Advanced)',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/tuyn-tp-19-thi-hc-k-1-mn-ton-lp-4/68192801',
      topics: 'Các bài toán trung bình cộng nâng cao, dãy số cách đều và tìm chữ số tận cùng lấy điểm 10 HK1 Lớp 4'
    },

    // HỌC KÌ 2 (5 ĐỀ)
    {
      id: 'g4-hk2-1', term: 'hk2', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 4 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 4 Semester 2 Exam - Test #1',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/726502590/%C4%90%E1%BB%81-thi-Gi%E1%BB%AFa-ki-2-Toan-l%E1%BB%9Bp-4-sach-Canh-di%E1%BB%81u-3',
      topics: 'Phân số, rút gọn & quy đồng mẫu số, 4 phép tính phân số, tìm phân số của một số'
    },
    {
      id: 'g4-hk2-2', term: 'hk2', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 4 - Đề số 2 (Cánh Diều)',
      titleEn: 'Grade 4 Semester 2 Exam - Test #2',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/615811331/De-thi-giua-hoc-ki-2-mon-toan-lop-4-de-2',
      topics: 'Diện tích hình bình hành, diện tích hình thoi, so sánh phân số và bài toán tìm hai số khi biết Tổng - Tỉ'
    },
    {
      id: 'g4-hk2-3', term: 'hk2', order: 3, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 4 - Đề số 3 (Chân trời sáng tạo)',
      titleEn: 'Grade 4 Semester 2 Exam - Test #3',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/615811331/De-thi-giua-hoc-ki-2-mon-toan-lop-4-de-2',
      topics: 'Bài toán tìm hai số khi biết Hiệu - Tỉ, tỉ lệ bản đồ, biểu đồ cột và tính giá trị biểu thức phân số'
    },
    {
      id: 'g4-hk2-4', term: 'hk2', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 4 - Đề số 4 (Đề Tổng hợp Cuối năm)',
      titleEn: 'Grade 4 Semester 2 Exam - Test #4 (Final Review)',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/726502590/%C4%90%E1%BB%81-thi-Gi%E1%BB%AFa-ki-2-Toan-l%E1%BB%9Bp-4-sach-Canh-di%E1%BB%81u-3',
      topics: 'Ôn tập toàn diện số tự nhiên, phân số, hình học và giải toán có lời văn Tổng/Hiệu - Tỉ'
    },
    {
      id: 'g4-hk2-5', term: 'hk2', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 4 - Đề số 5 (Đề Nâng cao Điểm 10)',
      titleEn: 'Grade 4 Semester 2 Exam - Test #5 (Honors)',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/615811331/De-thi-giua-hoc-ki-2-mon-toan-lop-4-de-2',
      topics: 'Tính nhanh dãy phân số, bài toán thêm bớt tử/mẫu số và hình học nâng cao cuối năm Lớp 4'
    }
  ],

  generateQuestions(examObj, utils) {
    const { rand, makeNumOpts } = utils;
    const term = examObj.term;
    const order = examObj.order || 1;

    if (term === 'hk1') {
      if (order === 4 || order === 5) {
        return [
          { q: 'Câu 1: Số nào trong các số sau chia hết cho cả 2, 3, 5 và 9?', opts: ['450', '360', 'Cả 450 và 360', '275'], ans: 'Cả 450 và 360', exp: 'Cả 450 và 360 đều tận cùng bằng 0 (chia hết cho 2 và 5) và có tổng các chữ số bằng 9 (chia hết cho 3 và 9).' },
          { q: 'Câu 2: Trung bình cộng của hai số là 45. Biết một trong hai số là 32, số kia là:', opts: ['58', '45', '13', '77'], ans: '58', exp: 'Tổng hai số là: 45 × 2 = 90. Số kia là: 90 - 32 = 58.' },
          { q: 'Câu 3: Tổng của 3 số tự nhiên liên tiếp bằng 84. Số lớn nhất trong 3 số đó là:', opts: ['29', '28', '27', '30'], ans: '29', exp: 'Số ở giữa (trung bình cộng) là 84 : 3 = 28. Ba số là 27, 28, 29 ⇒ Số lớn nhất là 29.' },
          { q: 'Câu 4: Tính bằng cách thuận tiện nhất: 125 × 25 × 8 × 4 = ?', opts: ['100 000', '10 000', '1 000 000', '50 000'], ans: '100 000', exp: '(125 × 8) × (25 × 4) = 1000 × 100 = 100 000.' },
          { q: 'Câu 5: Hiện nay tổng số tuổi của hai mẹ con là 44 tuổi, mẹ hơn con 26 tuổi. Tuổi của con hiện nay là:', opts: ['9 tuổi', '10 tuổi', '8 tuổi', '35 tuổi'], ans: '9 tuổi', exp: 'Tuổi con = (44 - 26) : 2 = 9 (tuổi).' },
          { q: 'Câu 6: Đổi đơn vị: 4 tấn 5 yến = ... kg?', opts: ['4050 kg', '4500 kg', '4005 kg', '450 kg'], ans: '4050 kg', exp: '4 tấn = 4000 kg; 5 yến = 50 kg ⇒ 4050 kg.' },
          { q: 'Câu 7: Đổi đơn vị thời gian: 3 thế kỉ = ... năm?', opts: ['300 năm', '30 năm', '3000 năm', '365 năm'], ans: '300 năm', exp: '1 thế kỉ = 100 năm ⇒ 3 thế kỉ = 300 năm.' },
          { q: 'Câu 8: Tìm x biết: x : 25 = 48 (dư 12)', opts: ['1212', '1200', '1188', '1224'], ans: '1212', exp: 'Số bị chia x = Thương × Số chia + Số dư = 48 × 25 + 12 = 1200 + 12 = 1212.' },
          { q: 'Câu 9: Một hình chữ nhật có chu vi 64m. Nếu tăng chiều rộng thêm 4m và giảm chiều dài đi 4m thì nó trở thành một hình vuông. Diện tích hình chữ nhật ban đầu là:', opts: ['240 m²', '256 m²', '220 m²', '200 m²'], ans: '240 m²', exp: 'Nửa chu vi = 32m. Chiều dài hơn chiều rộng: 4 + 4 = 8m. Dài = (32 + 8):2 = 20m; Rộng = 12m. Diện tích = 20 × 12 = 240 (m²).' },
          { q: 'Câu 10: Đại thi hào Nguyễn Du sinh năm 1765. Năm đó thuộc thế kỉ nào?', opts: ['Thế kỉ XVIII (18)', 'Thế kỉ XVII (17)', 'Thế kỉ XIX (19)', 'Thế kỉ XVI (16)'], ans: 'Thế kỉ XVIII (18)', exp: 'Từ năm 1701 đến năm 1800 thuộc thế kỉ thứ 18 (XVIII).' }
        ];
      }

      const a1 = rand(12, 24) * 2, b1 = rand(15, 29) * 2, c1 = rand(10, 20) * 2;
      const n3 = a1 + b1 + c1 - (a1 + b1 + c1) % 3, cAdj = n3 - a1 - b1, trueAvg = (a1 + b1 + cAdj) / 3;
      const big2 = rand(28, 52), small2 = rand(14, big2 - 4), sum2 = big2 + small2, diff2 = big2 - small2;
      const tons = rand(3, 8), kg = rand(25, 85);
      const m2 = rand(4, 9), dm2 = rand(12, 65);
      const k7 = rand(15, 35);
      const p9 = rand(12, 24) * 4, diff9 = 4, half9 = p9 / 2, l9 = (half9 + diff9) / 2, w9 = (half9 - diff9) / 2;

      return [
        { q: `Câu 1: Trung bình cộng của ba số ${a1}, ${b1} và ${cAdj} là:`, opts: makeNumOpts(trueAvg, 2), ans: `${trueAvg}`, exp: `Trung bình cộng = (${a1} + ${b1} + ${cAdj}) : 3 = ${a1 + b1 + cAdj} : 3 = ${trueAvg}.` },
        { q: `Câu 2 (Tổng - Hiệu): Tổng của hai số là ${sum2}, hiệu của hai số là ${diff2}. Số lớn là:`, opts: makeNumOpts(big2, 2), ans: `${big2}`, exp: `Áp dụng công thức: Số lớn = (Tổng + Hiệu) : 2 = (${sum2} + ${diff2}) : 2 = ${big2}.` },
        { q: `Câu 3: Trong cùng một bài toán ở Câu 2 (Tổng = ${sum2}, Hiệu = ${diff2}), số bé là:`, opts: makeNumOpts(small2, 2), ans: `${small2}`, exp: `Số bé = (Tổng - Hiệu) : 2 = (${sum2} - ${diff2}) : 2 = ${small2}.` },
        { q: `Câu 4: Đổi đơn vị khối lượng: ${tons} tấn ${kg} kg = ... kg?`, opts: [`${tons * 1000 + kg} kg`, `${tons * 100 + kg} kg`, `${tons * 10 + kg} kg`, `${tons * 1000 + kg * 10} kg`], ans: `${tons * 1000 + kg} kg`, exp: `Vì 1 tấn = 1000 kg nên ${tons} tấn ${kg} kg = ${tons * 1000 + kg} kg.` },
        { q: `Câu 5: Đổi đơn vị diện tích: ${m2} m² ${dm2} dm² = ... dm²?`, opts: [`${m2 * 100 + dm2} dm²`, `${m2 * 10 + dm2} dm²`, `${m2 * 1000 + dm2} dm²`, `${m2 + dm2} dm²`], ans: `${m2 * 100 + dm2} dm²`, exp: `Vì 1 m² = 100 dm² nên ${m2} m² ${dm2} dm² = ${m2 * 100 + dm2} dm².` },
        { q: `Câu 6: Góc có số đo bằng 120° được gọi là góc gì?`, opts: ['Góc tù', 'Góc nhọn', 'Góc vuông', 'Góc bẹt'], ans: 'Góc tù', exp: `Góc lớn hơn 90° và nhỏ hơn 180° là góc tù.` },
        { q: `Câu 7: Tính nhanh bằng tính chất phân phối: ${k7} × 64 + ${k7} × 36 = ?`, opts: makeNumOpts(k7 * 100, 100), ans: `${k7 * 100}`, exp: `${k7} × 64 + ${k7} × 36 = ${k7} × (64 + 36) = ${k7} × 100 = ${k7 * 100}.` },
        { q: `Câu 8: Năm 1428 (Lê Lợi lên ngôi Hoàng đế) thuộc thế kỉ thứ mấy?`, opts: ['Thế kỉ XV (15)', 'Thế kỉ XIV (14)', 'Thế kỉ XVI (16)', 'Thế kỉ XIII (13)'], ans: 'Thế kỉ XV (15)', exp: `Từ năm 1401 đến năm 1500 thuộc thế kỉ thứ 15 (XV).` },
        { q: `Câu 9: Một mảnh đất hình chữ nhật có nửa chu vi là ${half9}m, chiều dài hơn chiều rộng ${diff9}m. Diện tích mảnh đất đó là:`, opts: makeNumOpts(l9 * w9, 8, ' m²'), ans: `${l9 * w9} m²`, exp: `Chiều dài = (${half9} + ${diff9}) : 2 = ${l9}m; Chiều rộng = ${w9}m. Diện tích = ${l9} × ${w9} = ${l9 * w9} (m²).` },
        { q: `Câu 10: Trong số 45 832 109, chữ số 8 thuộc hàng nào, lớp nào?`, opts: ['Hàng trăm nghìn, lớp nghìn', 'Hàng chục nghìn, lớp nghìn', 'Hàng triệu, lớp triệu', 'Hàng trăm, lớp đơn vị'], ans: 'Hàng trăm nghìn, lớp nghìn', exp: `Lớp nghìn gồm các chữ số 832, trong đó chữ số 8 đứng ở hàng trăm nghìn.` }
      ];
    }

    // HK2 LỚP 4
    if (order === 4 || order === 5) {
      return [
        { q: 'Câu 1 (Tổng - Tỉ): Tổng của hai số là 135, tỉ số của hai số đó là 4/5. Hai số đó là:', opts: ['60 và 75', '50 và 85', '45 và 90', '55 và 80'], ans: '60 và 75', exp: 'Tổng số phần bằng nhau: 4 + 5 = 9 (phần). Số bé = 135 : 9 × 4 = 60; Số lớn = 135 - 60 = 75.' },
        { q: 'Câu 2 (Hiệu - Tỉ): Hiệu của hai số là 36, tỉ số của hai số là 7/4. Số lớn là:', opts: ['84', '48', '72', '96'], ans: '84', exp: 'Hiệu số phần bằng nhau: 7 - 4 = 3 (phần). Số lớn = 36 : 3 × 7 = 84.' },
        { q: 'Câu 3: Tính giá trị biểu thức phân số: 7/9 + 2/3 : 3/5 = ?', opts: ['17/9', '5/3', '15/9', '11/9'], ans: '17/9', exp: 'Thực hiện phép chia trước: (2/3) : (3/5) = 10/9. Sau đó 7/9 + 10/9 = 17/9.' },
        { q: 'Câu 4: Trên bản đồ tỉ lệ 1 : 1 000 000, quãng đường từ A đến B đo được 5cm. Độ dài thật của quãng đường AB là bao nhiêu ki-lô-mét?', opts: ['50 km', '5 km', '500 km', '5000 km'], ans: '50 km', exp: 'Độ dài thật = 5 × 1 000 000 = 5 000 000 cm = 50 km.' },
        { q: 'Câu 5: Một hình thoi có diện tích 120 cm², độ dài một đường chéo là 15cm. Độ dài đường chéo thứ hai là:', opts: ['16 cm', '8 cm', '24 cm', '12 cm'], ans: '16 cm', exp: 'Vì S = (d₁ × d₂) : 2 nên d₂ = (S × 2) : d₁ = (120 × 2) : 15 = 16 (cm).' },
        { q: 'Câu 6: Tìm x biết: x - 3/4 = 5/6', opts: ['19/12', '1/12', '8/10', '17/12'], ans: '19/12', exp: 'x = 5/6 + 3/4 = 10/12 + 9/12 = 19/12.' },
        { q: 'Câu 7: Một cửa hàng có 2 tấn gạo. Ngày đầu bán được 2/5 số gạo, ngày thứ hai bán được 1/4 số gạo ban đầu. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?', opts: ['700 kg', '1300 kg', '800 kg', '600 kg'], ans: '700 kg', exp: '2 tấn = 2000 kg. Phân số chỉ số gạo còn lại: 1 - (2/5 + 1/4) = 7/20. Số gạo còn lại: 2000 × 7/20 = 700 (kg).' },
        { q: 'Câu 8: Tính nhanh: (3/7 × 11/15) + (3/7 × 4/15) = ?', opts: ['3/7', '15/7', '1', '3/15'], ans: '3/7', exp: 'Đặt 3/7 làm thừa số chung: (3/7) × (11/15 + 4/15) = (3/7) × 1 = 3/7.' },
        { q: 'Câu 9: Cho phân số 13/27. Phải cùng thêm vào cả tử số và mẫu số của phân số đó một số tự nhiên bằng bao nhiêu để được phân số mới có giá trị bằng 3/5?', opts: ['8', '7', '5', '6'], ans: '8', exp: 'Hiệu giữa mẫu số và tử số không đổi: 27 - 13 = 14. Tử số mới = 14 : (5 - 3) × 3 = 21. Số cần thêm = 21 - 13 = 8.' },
        { q: 'Câu 10: Sắp xếp các phân số 5/6, 2/3, 7/12 theo thứ tự từ BÉ đến LỚN:', opts: ['7/12; 2/3; 5/6', '2/3; 7/12; 5/6', '5/6; 2/3; 7/12', '7/12; 5/6; 2/3'], ans: '7/12; 2/3; 5/6', exp: 'Quy đồng mẫu số 12: 7/12; 2/3 = 8/12; 5/6 = 10/12 ⇒ 7/12 < 2/3 < 5/6.' }
      ];
    }

    const fFactor = rand(4, 9);
    const total6 = rand(5, 9) * 7, ans6 = (total6 * 3) / 7;
    const base7 = rand(12, 20), h7 = rand(6, 11);
    const d1 = rand(6, 12) * 2, d2 = rand(5, 10);

    return [
      { q: `Câu 1: Rút gọn phân số ${3 * fFactor}/${5 * fFactor} về phân số tối giản ta được:`, opts: ['3/5', '6/10', '2/5', '3/4'], ans: '3/5', exp: `Chia cả tử số và mẫu số cho ${fFactor}, ta được phân số tối giản 3/5.` },
      { q: `Câu 2: Kết quả của phép cộng hai phân số 2/5 + 3/10 là:`, opts: ['7/10', '5/15', '1/2', '9/10'], ans: '7/10', exp: `Quy đồng mẫu số: 2/5 = 4/10. Ta có 4/10 + 3/10 = 7/10.` },
      { q: `Câu 3: Kết quả của phép trừ phân số 5/6 - 1/3 là:`, opts: ['1/2', '4/3', '2/3', '1/6'], ans: '1/2', exp: `5/6 - 1/3 = 5/6 - 2/6 = 3/6 = 1/2.` },
      { q: `Câu 4: Kết quả rút gọn của phép nhân phân số (3/4) × (8/9) là:`, opts: ['2/3', '24/36', '1/3', '3/2'], ans: '2/3', exp: `(3 × 8) / (4 × 9) = 24 / 36 = 2/3.` },
      { q: `Câu 5: Kết quả của phép chia phân số (2/5) : (4/15) là:`, opts: ['3/2', '8/75', '2/3', '5/6'], ans: '3/2', exp: `(2/5) : (4/15) = (2/5) × (15/4) = 30/20 = 3/2.` },
      { q: `Câu 6: Tìm 3/7 của ${total6} kg:`, opts: makeNumOpts(ans6, 3, ' kg'), ans: `${ans6} kg`, exp: `Muốn tìm 3/7 của ${total6}, ta lấy ${total6} × 3 : 7 = ${ans6} (kg).` },
      { q: `Câu 7: Một hình bình hành có độ dài đáy ${base7}cm và chiều cao ${h7}cm. Diện tích hình bình hành đó là:`, opts: makeNumOpts(base7 * h7, 10, ' cm²'), ans: `${base7 * h7} cm²`, exp: `Diện tích hình bình hành = Đáy × Chiều cao = ${base7} × ${h7} = ${base7 * h7} (cm²).` },
      { q: `Câu 8: Một hình thoi có độ dài hai đường chéo là ${d1}cm và ${d2}cm. Diện tích hình thoi đó là:`, opts: makeNumOpts((d1 * d2) / 2, 6, ' cm²'), ans: `${(d1 * d2) / 2} cm²`, exp: `Diện tích hình thoi = (Tích hai đường chéo) : 2 = (${d1} × ${d2}) : 2 = ${(d1 * d2) / 2} (cm²).` },
      { q: `Câu 9: Lớp 4A có 40 học sinh, trong đó số học sinh nữ chiếm 3/5 cả lớp. Hỏi lớp 4A có bao nhiêu học sinh NAM?`, opts: ['16 học sinh', '24 học sinh', '18 học sinh', '20 học sinh'], ans: '16 học sinh', exp: `Số học sinh nữ là: 40 × 3/5 = 24 (bạn). Số học sinh nam là: 40 - 24 = 16 (bạn).` },
      { q: `Câu 10: Trong các phân số 4/5, 5/4, 3/3, 7/9 — phân số nào LỚN HƠN 1?`, opts: ['5/4', '4/5', '3/3', '7/9'], ans: '5/4', exp: `Phân số có tử số lớn hơn mẫu số thì lớn hơn 1. Vì 5 > 4 nên 5/4 > 1.` }
    ];
  }
});
