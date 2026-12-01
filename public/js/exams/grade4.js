
// public/js/exams/grade4.js
window.registerGradeExamBank(4, {
  pdfResources: [
    { term: 'hk1', title: 'Bộ Đề thi Học kì 1 Môn Toán Lớp 4 (Tập 1)', source: 'Scribd PDF', badge: 'Bộ Đề HK1', url: 'https://www.scribd.com/document/490401161/bo-de-thi-hoc-ki-1-mon-toan-lop-4' },
    { term: 'hk1', title: 'Bộ Đề thi Học kì 1 Môn Toán Lớp 4 (Tập 2 - Nâng cao & Cơ bản)', source: 'Scribd PDF', badge: 'Bộ Đề HK1', url: 'https://www.scribd.com/document/583461601/Bo-de-Thi-Hoc-Ki-1-Mon-Toan-Lop-4' },
    { term: 'hk2', title: 'Đề thi Giữa kì 2 Toán Lớp 4 sách Cánh Diều', source: 'Scribd PDF', badge: 'Cánh Diều HK2', url: 'https://www.scribd.com/document/726502590/%C4%90%E1%BB%81-thi-Gi%E1%BB%AFa-ki-2-Toan-l%E1%BB%9Bp-4-sach-Canh-di%E1%BB%81u-3' },
    { term: 'hk2', title: 'Đề thi Giữa Học kì 2 Môn Toán Lớp 4 - Đề số 2', source: 'Scribd PDF', badge: 'Đề Giữa HK2', url: 'https://www.scribd.com/document/615811331/De-thi-giua-hoc-ki-2-mon-toan-lop-4-de-2' }
  ],

  catalog: [
    {
      id: 'g4-hk1-1', term: 'hk1', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 4 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 4 Semester 1 Exam - Test #1',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/490401161/bo-de-thi-hoc-ki-1-mon-toan-lop-4',
      topics: 'Số có nhiều chữ số, trung bình cộng, bài toán Tổng - Hiệu, góc nhọn - góc tù - góc bẹt'
    },
    {
      id: 'g4-hk1-2', term: 'hk1', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 4 - Đề số 2 (Cánh Diều)',
      titleEn: 'Grade 4 Semester 1 Exam - Test #2',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/583461601/Bo-de-Thi-Hoc-Ki-1-Mon-Toan-Lop-4',
      topics: 'Đổi đơn vị yến - tạ - tấn, giây - thế kỉ, m² - dm² - cm², hai đường thẳng vuông góc & song song'
    },
    {
      id: 'g4-hk1-3', term: 'hk1', order: 3, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 4 - Đề số 3 (Chân trời sáng tạo)',
      titleEn: 'Grade 4 Semester 1 Exam - Test #3',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/490401161/bo-de-thi-hoc-ki-1-mon-toan-lop-4',
      topics: 'Nhân chia với số có hai chữ số, tính chất giao hoán - kết hợp - phân phối, bài toán hình chữ nhật'
    },
    {
      id: 'g4-hk1-4', term: 'hk1', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 4 - Đề số 4 (Chuyên đề Trung bình cộng & Tổng Hiệu)',
      titleEn: 'Grade 4 Semester 1 Exam - Test #4 (Averages & Sum-Difference)',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/583461601/Bo-de-Thi-Hoc-Ki-1-Mon-Toan-Lop-4',
      topics: 'Dấu hiệu chia hết cho 2, 3, 5, 9, trung bình cộng nhiều số, bài toán Tổng - Hiệu ẩn'
    },
    {
      id: 'g4-hk1-5', term: 'hk1', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 4 - Đề số 5 (Đề phân loại Điểm 10)',
      titleEn: 'Grade 4 Semester 1 Exam - Test #5 (Honors)',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/583461601/Bo-de-Thi-Hoc-Ki-1-Mon-Toan-Lop-4',
      topics: 'Tính nhanh dãy số cách đều, bài toán thêm bớt cạnh hình chữ nhật & tìm số chia hết nâng cao'
    },
    {
      id: 'g4-hk2-1', term: 'hk2', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 4 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 4 Semester 2 Exam - Test #1',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/726502590/%C4%90%E1%BB%81-thi-Gi%E1%BB%AFa-ki-2-Toan-l%E1%BB%9Bp-4-sach-Canh-di%E1%BB%81u-3',
      topics: 'Phân số, rút gọn & quy đồng, 4 phép tính phân số, tìm phân số của một số, hình bình hành & hình thoi'
    },
    {
      id: 'g4-hk2-2', term: 'hk2', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 4 - Đề số 2 (Cánh Diều)',
      titleEn: 'Grade 4 Semester 2 Exam - Test #2',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/615811331/De-thi-giua-hoc-ki-2-mon-toan-lop-4-de-2',
      topics: 'So sánh phân số, tìm x với phân số, bài toán bán hàng nhiều bước, biểu đồ cột & thống kê'
    },
    {
      id: 'g4-hk2-3', term: 'hk2', order: 3, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 4 - Đề số 3 (Chân trời sáng tạo)',
      titleEn: 'Grade 4 Semester 2 Exam - Test #3',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/726502590/%C4%90%E1%BB%81-thi-Gi%E1%BB%AFa-ki-2-Toan-l%E1%BB%9Bp-4-sach-Canh-di%E1%BB%81u-3',
      topics: 'Bài toán Tổng - Tỉ và Hiệu - Tỉ cơ bản, tỉ lệ bản đồ, diện tích hình thoi & hình bình hành'
    },
    {
      id: 'g4-hk2-4', term: 'hk2', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 4 - Đề số 4 (Đề tổng hợp cuối năm)',
      titleEn: 'Grade 4 Semester 2 Exam - Test #4 (Final Review)',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/615811331/De-thi-giua-hoc-ki-2-mon-toan-lop-4-de-2',
      topics: 'Tính nhanh phân số, giải toán phân số 2 bước, bài toán Tổng - Tỉ thực tế và đổi đơn vị đo'
    },
    {
      id: 'g4-hk2-5', term: 'hk2', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 4 - Đề số 5 (Đề nâng cao Điểm 10)',
      titleEn: 'Grade 4 Semester 2 Exam - Test #5 (Honors)',
      durationMin: 35, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/615811331/De-thi-giua-hoc-ki-2-mon-toan-lop-4-de-2',
      topics: 'Dãy phân số có quy luật, thêm bớt tử số/mẫu số, bài toán năng suất & hình học nâng cao Lớp 4'
    }
  ],

  generateQuestions(examObj, { rand, makeNumOpts }) {
    const id = examObj.id || '';
    const term = examObj.term;

    if (term === 'hk1') {
      if (id === 'g4-hk1-4' || id === 'g4-hk1-5') {
        return [
          { q: 'Câu 1: Tìm chữ số x, y để số 27xy chia hết cho cả 2, 5 và 9:', opts: ['x = 9, y = 0', 'x = 0, y = 5', 'x = 8, y = 0', 'x = 9, y = 5'], ans: 'x = 9, y = 0', exp: 'Chia hết cho cả 2 và 5 nên y = 0. Tổng các chữ số 2 + 7 + x + 0 = 9 + x chia hết cho 9 ⇒ x = 0 hoặc x = 9. Trong đáp án có x = 9, y = 0.' },
          { q: 'Câu 2: Trung bình cộng của hai số là 45. Biết số lớn hơn số bé 16 đơn vị. Hai số đó là:', opts: ['53 và 37', '52 và 38', '55 và 35', '61 và 29'], ans: '53 và 37', exp: 'Tổng hai số = 45 × 2 = 90. Số lớn = (90 + 16) : 2 = 53; Số bé = 90 - 53 = 37.' },
          { q: 'Câu 3: An có 24 viên bi, Bình có 32 viên bi. Cường có số bi nhiều hơn trung bình cộng của cả ba bạn là 4 viên. Hỏi Cường có bao nhiêu viên bi?', opts: ['34 viên bi', '30 viên bi', '32 viên bi', '36 viên bi'], ans: '34 viên bi', exp: 'Trung bình cộng của 3 bạn = (24 + 32 + 4) : 2 = 30 (viên). Số bi của Cường = 30 + 4 = 34 (viên bi).' },
          { q: 'Câu 4: Tính nhanh biểu thức: A = 25 × 38 + 25 × 63 - 25:', opts: ['2500', '2525', '2475', '2600'], ans: '2500', exp: 'A = 25 × (38 + 63 - 1) = 25 × 100 = 2500.' },
          { q: 'Câu 5: Tổng của hai số chẵn mà giữa chúng có 4 số lẻ liên tiếp là 80. Tìm hai số chẵn đó:', opts: ['36 và 44', '38 và 42', '34 và 46', '32 và 48'], ans: '36 và 44', exp: 'Giữa hai số chẵn có 4 số lẻ nên hiệu của hai số chẵn đó là 4 × 2 = 8. Số bé = (80 - 8) : 2 = 36; Số lớn = 44.' },
          { q: 'Câu 6: Thực hiện phép chia 4370 : 19 ta được thương là bao nhiêu?', opts: ['230', '220', '240', '215'], ans: '230', exp: '4370 : 19 = 230.' },
          { q: 'Câu 7: Một hình chữ nhật nếu tăng chiều rộng thêm 6m và giữ nguyên chiều dài thì diện tích tăng thêm 108 m². Độ dài chiều dài của hình chữ nhật đó là:', opts: ['18 m', '16 m', '20 m', '15 m'], ans: '18 m', exp: 'Phần diện tích tăng thêm là một hình chữ nhật có một cạnh là 6m và cạnh kia chính là chiều dài ban đầu ⇒ Chiều dài = 108 : 6 = 18 (m).' },
          { q: 'Câu 8: Đổi đơn vị thời gian: 1/4 thế kỉ và 5 năm = ... năm?', opts: ['30 năm', '25 năm', '20 năm', '35 năm'], ans: '30 năm', exp: '1 thế kỉ = 100 năm ⇒ 1/4 thế kỉ = 25 năm. Cộng thêm 5 năm là 30 năm.' },
          { q: 'Câu 9: Tính tổng dãy số cách đều: S = 1 + 4 + 7 + 10 + ... + 31:', opts: ['176', '160', '192', '165'], ans: '176', exp: 'Số số hạng = (31 - 1) : 3 + 1 = 11 số. Tổng S = (31 + 1) × 11 : 2 = 176.' },
          { q: 'Câu 10: Hiện nay tổng số tuổi của hai mẹ con là 42 tuổi, biết mẹ sinh con khi mẹ 26 tuổi. Tuổi con hiện nay là:', opts: ['8 tuổi', '9 tuổi', '7 tuổi', '10 tuổi'], ans: '8 tuổi', exp: 'Mẹ sinh con khi 26 tuổi nghĩa là mẹ hơn con 26 tuổi (Hiệu = 26). Tuổi con hiện nay = (42 - 26) : 2 = 8 (tuổi).' }
        ];
      }

      const a1 = rand(12, 24) * 2, b1 = rand(15, 29) * 2, c1 = rand(10, 20) * 2;
      const n3 = a1 + b1 + c1 - (a1 + b1 + c1) % 3;
      const cAdj = n3 - a1 - b1;
      const trueAvg = (a1 + b1 + cAdj) / 3;
      const big2 = rand(28, 52), small2 = rand(14, big2 - 4);
      const sum2 = big2 + small2, diff2 = big2 - small2;
      const tons = rand(3, 8), kg = rand(25, 85);
      const m2 = rand(4, 9), dm2 = rand(12, 65);
      const k7 = rand(15, 35);
      const p9 = rand(12, 24) * 4;
      const diff9 = 4;
      const half9 = p9 / 2;
      const l9 = (half9 + diff9) / 2, w9 = (half9 - diff9) / 2;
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

    // HK2 Lớp 4
    if (id === 'g4-hk2-3' || id === 'g4-hk2-4' || id === 'g4-hk2-5') {
      return [
        { q: 'Câu 1 (Tổng - Tỉ): Tổng của hai số là 135. Biết số bé bằng 2/3 số lớn. Tìm hai số đó:', opts: ['Số bé 54; Số lớn 81', 'Số bé 45; Số lớn 90', 'Số bé 50; Số lớn 85', 'Số bé 60; Số lớn 75'], ans: 'Số bé 54; Số lớn 81', exp: 'Tổng số phần bằng nhau = 2 + 3 = 5 (phần). Số bé = 135 : 5 × 2 = 54; Số lớn = 135 - 54 = 81.' },
        { q: 'Câu 2 (Hiệu - Tỉ): Hiệu của hai số là 48. Biết tỉ số của hai số đó là 7/3. Số lớn là:', opts: ['84', '36', '72', '96'], ans: '84', exp: 'Hiệu số phần bằng nhau = 7 - 3 = 4 (phần). Số lớn = 48 : 4 × 7 = 84.' },
        { q: 'Câu 3: Tính bằng cách thuận tiện nhất: (4/9 × 5/11) + (4/9 × 6/11):', opts: ['4/9', '10/11', '4/11', '1'], ans: '4/9', exp: 'Đặt 4/9 ra ngoài: (4/9) × (5/11 + 6/11) = (4/9) × (11/11) = 4/9.' },
        { q: 'Câu 4: Tìm x, biết: x : (3/5) = 15/9 - 2/3:', opts: ['x = 3/5', 'x = 1', 'x = 5/3', 'x = 9/25'], ans: 'x = 3/5', exp: 'Vế phải = 15/9 - 6/9 = 9/9 = 1. Vậy x : (3/5) = 1 ⇒ x = 3/5.' },
        { q: 'Câu 5: Một cửa hàng có 120 kg gạo. Buổi sáng bán được 1/3 số gạo đó, buổi chiều bán được 3/5 số gạo CÒN LẠI. Hỏi sau cả hai buổi, cửa hàng còn lại bao nhiêu ki-lô-gam gạo?', opts: ['32 kg', '48 kg', '40 kg', '24 kg'], ans: '32 kg', exp: 'Buổi sáng bán: 120 × 1/3 = 40 kg (còn lại 80 kg). Buổi chiều bán: 80 × 3/5 = 48 kg. Số gạo còn lại cuối cùng = 80 - 48 = 32 (kg).' },
        { q: 'Câu 6: Một hình thoi có diện tích bằng 90 cm², độ dài một đường chéo là 15cm. Độ dài đường chéo thứ hai là:', opts: ['12 cm', '6 cm', '18 cm', '15 cm'], ans: '12 cm', exp: 'Vì S = (d₁ × d₂) : 2 nên d₂ = (2 × S) : d₁ = (2 × 90) : 15 = 12 (cm).' },
        { q: 'Câu 7: Trên bản đồ tỉ lệ 1 : 1 000 000, quãng đường từ A đến B đo được 5 cm. Độ dài thật của quãng đường AB là bao nhiêu ki-lô-mét?', opts: ['50 km', '5 km', '500 km', '5000 m'], ans: '50 km', exp: 'Độ dài thật = 5 × 1 000 000 = 5 000 000 cm = 50 km.' },
        { q: 'Câu 8: Cho phân số 13/21. Phải cùng thêm vào cả tử số và mẫu số của phân số đó bao nhiêu đơn vị để được phân số mới có giá trị bằng 3/4?', opts: ['11', '9', '7', '12'], ans: '11', exp: 'Khi cùng thêm vào tử và mẫu một số tự nhiên thì hiệu giữa mẫu và tử không đổi: 21 - 13 = 8. Với phân số mới bằng 3/4, hiệu số phần = 4 - 3 = 1 phần ⇒ Tử số mới = 8 × 3 = 24. Số cần thêm = 24 - 13 = 11.' },
        { q: 'Câu 9 (Dãy phân số quy luật): Tính tổng S = 1/(1×2) + 1/(2×3) + 1/(3×4) + 1/(4×5) + 1/(5×6):', opts: ['5/6', '1/6', '4/5', '6/7'], ans: '5/6', exp: 'S = 1 - 1/2 + 1/2 - 1/3 + ... + 1/5 - 1/6 = 1 - 1/6 = 5/6.' },
        { q: 'Câu 10: Một mảnh vườn hình chữ nhật có chu vi 160m, chiều rộng bằng 3/5 chiều dài. Diện tích mảnh vườn đó là:', opts: ['1500 m²', '6000 m²', '1200 m²', '1600 m²'], ans: '1500 m²', exp: 'Nửa chu vi = 160 : 2 = 80m. Tổng số phần = 3 + 5 = 8 phần ⇒ Rộng = 30m, Dài = 50m. Diện tích = 50 × 30 = 1500 (m²).' }
      ];
    }

    const fFactor = rand(4, 9);
    const total6 = rand(5, 9) * 7;
    const ans6 = (total6 * 3) / 7;
    const base7 = rand(12, 20), h7 = rand(6, 11);
    const d1 = rand(6, 12) * 2, d2 = rand(5, 10);
    const students9 = 40;
    return [
      { q: `Câu 1: Rút gọn phân số ${3 * fFactor}/${5 * fFactor} về phân số tối giản ta được:`, opts: ['3/5', '6/10', '2/5', '3/4'], ans: '3/5', exp: `Chia cả tử số và mẫu số cho ${fFactor}, ta được phân số tối giản 3/5.` },
      { q: `Câu 2: Kết quả của phép cộng hai phân số 2/5 + 3/10 là:`, opts: ['7/10', '5/15', '1/2', '9/10'], ans: '7/10', exp: `Quy đồng mẫu số: 2/5 = 4/10. Ta có 4/10 + 3/10 = 7/10.` },
      { q: `Câu 3: Kết quả của phép trừ phân số 5/6 - 1/3 là:`, opts: ['1/2', '4/3', '2/3', '1/6'], ans: '1/2', exp: `5/6 - 1/3 = 5/6 - 2/6 = 3/6 = 1/2.` },
      { q: `Câu 4: Kết quả rút gọn của phép nhân phân số (3/4) × (8/9) là:`, opts: ['2/3', '24/36', '1/3', '3/2'], ans: '2/3', exp: `(3 × 8) / (4 × 9) = 24 / 36 = 2/3.` },
      { q: `Câu 5: Kết quả của phép chia phân số (2/5) : (4/15) là:`, opts: ['3/2', '8/75', '2/3', '5/6'], ans: '3/2', exp: `(2/5) : (4/15) = (2/5) × (15/4) = 30/20 = 3/2.` },
      { q: `Câu 6: Tìm 3/7 của ${total6} kg:`, opts: makeNumOpts(ans6, 3, ' kg'), ans: `${ans6} kg`, exp: `Muốn tìm 3/7 của ${total6}, ta lấy ${total6} × 3 : 7 = ${ans6} (kg).` },
      { q: `Câu 7: Một hình bình hành có độ dài đáy ${base7}cm và chiều cao ${h7}cm. Diện tích hình bình hành đó là:`, opts: makeNumOpts(base7 * h7, 10, ' cm²'), ans: `${base7 * h7} cm²`, exp: `Diện tích hình bình hành = Đáy × Chiều cao = ${base7} × ${h7} = ${base7 * h7} (cm²).` },
      { q: `Câu 8: Một hình thoi có độ dài hai đường chéo là ${d1}cm và ${d2}cm. Diện tích hình thoi đó là:`, opts: makeNumOpts((d1 * d2) / 2, 6, ' cm²'), ans: `${(d1 * d2) / 2} cm²`, exp: `Diện tích hình thoi = (Tích hai đường chéo) : 2 = (${d1} × ${d2}) : 2 = ${(d1 * d2) / 2} (cm²).` },
      { q: `Câu 9: Lớp 4A có ${students9} học sinh, trong đó số học sinh nữ chiếm 3/5 cả lớp. Hỏi lớp 4A có bao nhiêu học sinh NAM?`, opts: ['16 học sinh', '24 học sinh', '18 học sinh', '20 học sinh'], ans: '16 học sinh', exp: `Số học sinh nữ là: 40 × 3/5 = 24 (bạn). Số học sinh nam là: 40 - 24 = 16 (bạn).` },
      { q: `Câu 10: Trong các phân số 4/5, 5/4, 3/3, 7/9 — phân số nào LỚN HƠN 1?`, opts: ['5/4', '4/5', '3/3', '7/9'], ans: '5/4', exp: `Phân số có tử số lớn hơn mẫu số thì lớn hơn 1. Vì 5 > 4 nên 5/4 > 1.` }
    ];
  }
});
