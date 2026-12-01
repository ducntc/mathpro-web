// public/js/exams/grade3.js
window.registerGradeExamBank(3, {
  pdfResources: [
    {
      term: 'hk1',
      title: 'Bộ đề ôn tập cuối Học kì 1 - Toán Lớp 3 (Bồi Dưỡng HSG Toán Lớp 3)',
      source: 'SlideShare Embed',
      badge: 'Bộ Đề Ôn HK1 Lớp 3',
      embedType: 'slideshare',
      url: 'https://www.slideshare.net/slideshow/b-n-tp-cui-hc-k-1-ton-lp-3/55839542',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/15gMQTtgNcID9e',
      authorName: 'Bồi Dưỡng HSG Toán Lớp 3',
      authorUrl: 'https://www.slideshare.net/boiduonghsgtoan3',
      slugTitle: 'b-n-tp-cui-hc-k-1-ton-lp-3'
    },
    {
      term: 'hk1',
      title: 'Tuyển tập 21 Đề thi cuối Học kì 1 Môn Toán Lớp 3 (Bồi Dưỡng HSG)',
      source: 'SlideShare Embed',
      badge: '21 Đề Cuối HK1',
      embedType: 'slideshare',
      url: 'https://www.slideshare.net/slideshow/tuyn-tp-21-thi-cui-hc-k-i-mn-ton-lp-3/55129575',
      embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/27HmnMUnDtPJ0I',
      authorName: 'Bồi Dưỡng HSG Toán Lớp 3',
      authorUrl: 'https://www.slideshare.net/boiduonghsgtoan3',
      slugTitle: 'tuyn-tp-21-thi-cui-hc-k-i-mn-ton-lp-3'
    },
    {
      term: 'hk1',
      title: 'Đề thi Toán Lớp 3 Học kì 1 (Tổng hợp chuẩn kiến thức)',
      source: 'Scribd PDF',
      badge: 'Đề HK1',
      url: 'https://www.scribd.com/document/725812072/%C4%90%E1%BB%81-thi-Toan-l%E1%BB%9Bp-3-h%E1%BB%8Dc-ki-1'
    },
    {
      term: 'hk1',
      title: '20 Đề thi Học kì 1 Toán Lớp 3 Kết nối tri thức (Có đáp án)',
      source: 'Scribd PDF',
      badge: '20 Đề KNTT',
      url: 'https://www.scribd.com/document/920090848/20-%C4%90%E1%BB%81-thi-H%E1%BB%8Dc-ki-1-Toan-l%E1%BB%9Bp-3-K%E1%BA%BFt-n%E1%BB%91i-tri-th%E1%BB%A9c-n%C4%83m-2025-co-%C4%91ap-an'
    },
    {
      term: 'hk2',
      title: 'Bộ Đề thi Học kì 2 Lớp 3 Môn Toán',
      source: 'Scribd PDF',
      badge: 'Đề HK2',
      url: 'https://www.scribd.com/document/513739588/%C4%90%E1%BB%81-Thi-H%E1%BB%8Dc-Ki-2-L%E1%BB%9Bp-3-Mon-Toan'
    }
  ],

  catalog: [
    // HỌC KÌ 1 (5 ĐỀ)
    {
      id: 'g3-hk1-1', term: 'hk1', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 3 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 3 Semester 1 Exam - Test #1',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/b-n-tp-cui-hc-k-1-ton-lp-3/55839542',
      topics: 'Bảng nhân chia 3–9, gấp một số lên nhiều lần, giảm một số đi nhiều lần, chu vi hình chữ nhật & hình vuông'
    },
    {
      id: 'g3-hk1-2', term: 'hk1', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 3 - Đề số 2 (Tuyển tập 21 Đề Cuối HK1)',
      titleEn: 'Grade 3 Semester 1 Exam - Test #2',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/tuyn-tp-21-thi-cui-hc-k-i-mn-ton-lp-3/55129575',
      topics: 'Tính giá trị biểu thức, phép chia có dư, một phần mấy của một số, đổi đơn vị đo khối lượng gam & ml'
    },
    {
      id: 'g3-hk1-3', term: 'hk1', order: 3, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 1 Toán Lớp 3 - Đề số 3 (Chân trời sáng tạo)',
      titleEn: 'Grade 3 Semester 1 Exam - Test #3',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/920090848/20-%C4%90%E1%BB%81-thi-H%E1%BB%8Dc-ki-1-Toan-l%E1%BB%9Bp-3-K%E1%BA%BFt-n%E1%BB%91i-tri-th%E1%BB%A9c-n%C4%83m-2025-co-%C4%91ap-an',
      topics: 'Nhân chia số có 2–3 chữ số với số có 1 chữ số, bài toán giải bằng hai bước tính, góc vuông & góc không vuông'
    },
    {
      id: 'g3-hk1-4', term: 'hk1', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 3 - Đề số 4 (Đề Ôn luyện Tổng hợp)',
      titleEn: 'Grade 3 Semester 1 Exam - Test #4 (Comprehensive)',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/b-n-tp-cui-hc-k-1-ton-lp-3/55839542',
      topics: 'Biểu thức có dấu ngoặc, tìm thành phần chưa biết trong phép nhân chia, chu vi hình tứ giác và toán có lời văn'
    },
    {
      id: 'g3-hk1-5', term: 'hk1', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 1 Toán Lớp 3 - Đề số 5 (Đề Phân loại Khá - Giỏi)',
      titleEn: 'Grade 3 Semester 1 Exam - Test #5 (Advanced)',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.slideshare.net/slideshow/tuyn-tp-21-thi-cui-hc-k-i-mn-ton-lp-3/55129575',
      topics: 'Bài toán phép chia có số dư lớn nhất, trồng cây trên đường thẳng và ghép hình chữ nhật lấy điểm 10'
    },

    // HỌC KÌ 2 (5 ĐỀ)
    {
      id: 'g3-hk2-1', term: 'hk2', order: 1, freeGuest: true, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 3 - Đề số 1 (Kết nối tri thức)',
      titleEn: 'Grade 3 Semester 2 Exam - Test #1',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/513739588/%C4%90%E1%BB%81-Thi-H%E1%BB%8Dc-Ki-2-L%E1%BB%9Bp-3-Mon-Toan',
      topics: 'Các số đến 100.000, diện tích hình chữ nhật & hình vuông, bài toán rút về đơn vị'
    },
    {
      id: 'g3-hk2-2', term: 'hk2', order: 2, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 3 - Đề số 2 (Cánh Diều)',
      titleEn: 'Grade 3 Semester 2 Exam - Test #2',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/513739588/%C4%90%E1%BB%81-Thi-H%E1%BB%8Dc-Ki-2-L%E1%BB%9Bp-3-Mon-Toan',
      topics: 'Nhân chia số có 4–5 chữ số với số có 1 chữ số, chữ số La Mã, làm tròn số đến hàng nghìn / chục nghìn'
    },
    {
      id: 'g3-hk2-3', term: 'hk2', order: 3, freeGuest: false, freeTrial: true,
      title: 'Đề thi Học kì 2 Toán Lớp 3 - Đề số 3 (Chân trời sáng tạo)',
      titleEn: 'Grade 3 Semester 2 Exam - Test #3',
      durationMin: 25, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/513739588/%C4%90%E1%BB%81-Thi-H%E1%BB%8Dc-Ki-2-L%E1%BB%9Bp-3-Mon-Toan',
      topics: 'Tâm, bán kính, đường kính hình tròn, tiền Việt Nam, thu thập thống kê số liệu và giải toán thực tế'
    },
    {
      id: 'g3-hk2-4', term: 'hk2', order: 4, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 3 - Đề số 4 (Đề Tổng hợp Cuối năm)',
      titleEn: 'Grade 3 Semester 2 Exam - Test #4 (Final Review)',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/513739588/%C4%90%E1%BB%81-Thi-H%E1%BB%8Dc-Ki-2-L%E1%BB%9Bp-3-Mon-Toan',
      topics: 'Ôn tập tổng hợp 4 phép tính trong phạm vi 100.000, bài toán liên quan đến chu vi & diện tích'
    },
    {
      id: 'g3-hk2-5', term: 'hk2', order: 5, freeGuest: false, freeTrial: false,
      title: 'Đề thi Học kì 2 Toán Lớp 3 - Đề số 5 (Đề Nâng cao Điểm 10)',
      titleEn: 'Grade 3 Semester 2 Exam - Test #5 (Honors)',
      durationMin: 30, questionCount: 10,
      pdfUrl: 'https://www.scribd.com/document/513739588/%C4%90%E1%BB%81-Thi-H%E1%BB%8Dc-Ki-2-L%E1%BB%9Bp-3-Mon-Toan',
      topics: 'Câu hỏi phân loại học sinh giỏi cuối năm học Toán Lớp 3: tính nhanh, dãy số và cắt ghép hình vuông'
    }
  ],

  generateQuestions(examObj, utils) {
    const { rand, makeNumOpts } = utils;
    const term = examObj.term;
    const order = examObj.order || 1;

    if (term === 'hk1') {
      if (order === 4 || order === 5) {
        return [
          { q: 'Câu 1: Trong một phép chia cho 8, số dư lớn nhất có thể là bao nhiêu?', opts: ['7', '8', '9', '6'], ans: '7', exp: 'Số dư luôn nhỏ hơn số chia. Số chia là 8 nên số dư lớn nhất là 8 - 1 = 7.' },
          { q: 'Câu 2: Một số chia cho 7 được thương là 12 và số dư là số dư lớn nhất có thể. Số bị chia đó là:', opts: ['90', '84', '91', '89'], ans: '90', exp: 'Số dư lớn nhất khi chia cho 7 là 6. Số bị chia = 12 × 7 + 6 = 90.' },
          { q: 'Câu 3: Giá trị của biểu thức (145 - 89) : 8 + 125 là:', opts: ['132', '130', '142', '128'], ans: '132', exp: '145 - 89 = 56; 56 : 8 = 7; 7 + 125 = 132.' },
          { q: 'Câu 4: Một hình chữ nhật có chiều rộng 8cm, chiều dài gấp 3 lần chiều rộng. Chu vi hình chữ nhật đó là:', opts: ['64 cm', '48 cm', '32 cm', '56 cm'], ans: '64 cm', exp: 'Chiều dài = 8 × 3 = 24cm. Chu vi = (24 + 8) × 2 = 64 (cm).' },
          { q: 'Câu 5: Bao gạo nặng 45 kg, bao ngô nhẹ hơn bao gạo 9 kg. Hỏi cả hai bao nặng bao nhiêu ki-lô-gam?', opts: ['81 kg', '36 kg', '54 kg', '90 kg'], ans: '81 kg', exp: 'Bao ngô nặng: 45 - 9 = 36 kg. Cả hai bao nặng: 45 + 36 = 81 (kg).' },
          { q: 'Câu 6: Tìm x biết: x : 6 = 108 - 89', opts: ['x = 114', 'x = 19', 'x = 104', 'x = 124'], ans: 'x = 114', exp: 'x : 6 = 19 ⇒ x = 19 × 6 = 114.' },
          { q: 'Câu 7: Đổi đơn vị: 3 m 5 cm = ... cm?', opts: ['305 cm', '35 cm', '350 cm', '3005 cm'], ans: '305 cm', exp: '3 m = 300 cm ⇒ 300 + 5 = 305 cm.' },
          { q: 'Câu 8: Có 68 lít mật ong rót vào các can, mỗi can chứa tối đa 5 lít. Hỏi cần ít nhất bao nhiêu can để chứa hết số mật ong đó?', opts: ['14 can', '13 can', '15 can', '12 can'], ans: '14 can', exp: 'Ta có 68 : 5 = 13 (dư 3 lít). Cần thêm 1 can để đựng 3 lít còn dư ⇒ Cần ít nhất 13 + 1 = 14 (can).' },
          { q: 'Câu 9: Ghép hai hình vuông có cạnh 6cm sát cạnh nhau tạo thành một hình chữ nhật. Chu vi của hình chữ nhật mới là:', opts: ['36 cm', '48 cm', '24 cm', '30 cm'], ans: '36 cm', exp: 'Hình chữ nhật mới có chiều dài = 6 + 6 = 12cm, chiều rộng = 6cm. Chu vi = (12 + 6) × 2 = 36 (cm).' },
          { q: 'Câu 10: Tính nhanh: 24 × 5 + 24 × 4 + 24 = ?', opts: ['240', '216', '200', '264'], ans: '240', exp: '24 × (5 + 4 + 1) = 24 × 10 = 240.' }
        ];
      }

      const a1 = rand(6, 9), b1 = rand(6, 9);
      const num2 = rand(12, 25), k2 = rand(4, 7);
      const k3 = rand(4, 8), q3 = rand(7, 15);
      const a4 = rand(20, 50), b4 = rand(6, 9), c4 = rand(4, 8);
      const w5 = rand(6, 12), l5 = rand(14, 24);
      const side6 = rand(7, 15);
      const div7 = rand(5, 8), quo7 = rand(6, 9), rem7 = rand(1, div7 - 1), total7 = div7 * quo7 + rem7;
      const n8 = rand(3, 7) * 6;

      return [
        { q: `Câu 1: Kết quả của phép nhân ${a1} × ${b1} là:`, opts: makeNumOpts(a1 * b1, 3), ans: `${a1 * b1}`, exp: `Theo bảng nhân ${a1}: ${a1} × ${b1} = ${a1 * b1}.` },
        { q: `Câu 2: Gấp số ${num2} lên ${k2} lần ta được số nào?`, opts: makeNumOpts(num2 * k2, 4), ans: `${num2 * k2}`, exp: `Muốn gấp một số lên nhiều lần, ta lấy số đó nhân với số lần: ${num2} × ${k2} = ${num2 * k2}.` },
        { q: `Câu 3: Giảm số ${k3 * q3} đi ${k3} lần ta được:`, opts: makeNumOpts(q3, 2), ans: `${q3}`, exp: `Muốn giảm một số đi nhiều lần, ta lấy số đó chia cho số lần: ${k3 * q3} : ${k3} = ${q3}.` },
        { q: `Câu 4: Giá trị của biểu thức ${a4} + ${b4} × ${c4} là:`, opts: makeNumOpts(a4 + b4 * c4, 4), ans: `${a4 + b4 * c4}`, exp: `Thực hiện phép nhân trước, cộng sau: ${b4} × ${c4} = ${b4 * c4}, sau đó ${a4} + ${b4 * c4} = ${a4 + b4 * c4}.` },
        { q: `Câu 5: Một hình chữ nhật có chiều dài ${l5}cm và chiều rộng ${w5}cm. Chu vi hình chữ nhật đó là:`, opts: makeNumOpts((l5 + w5) * 2, 4, 'cm'), ans: `${(l5 + w5) * 2}cm`, exp: `Chu vi hình chữ nhật = (Dài + Rộng) × 2 = (${l5} + ${w5}) × 2 = ${(l5 + w5) * 2} (cm).` },
        { q: `Câu 6: Chu vi của hình vuông có cạnh ${side6}cm là:`, opts: makeNumOpts(side6 * 4, 4, 'cm'), ans: `${side6 * 4}cm`, exp: `Chu vi hình vuông = Cạnh × 4 = ${side6} × 4 = ${side6 * 4} (cm).` },
        { q: `Câu 7: Trong phép chia có dư ${total7} : ${div7}, thương và số dư lần lượt là:`, opts: [`Thương ${quo7}, dư ${rem7}`, `Thương ${quo7 + 1}, dư ${rem7}`, `Thương ${quo7}, dư ${rem7 + 1}`, `Thương ${rem7}, dư ${quo7}`], ans: `Thương ${quo7}, dư ${rem7}`, exp: `Vì ${div7} × ${quo7} + ${rem7} = ${total7} (với số dư ${rem7} < ${div7}) nên thương là ${quo7} và dư ${rem7}.` },
        { q: `Câu 8: Đàn gà có ${n8} con, số vịt bằng 1/6 số gà. Hỏi có tất cả bao nhiêu con gà và vịt?`, opts: makeNumOpts(n8 + n8 / 6, 2, ' con'), ans: `${n8 + n8 / 6} con`, exp: `Số con vịt là: ${n8} : 6 = ${n8 / 6} (con). Tổng số gà và vịt là: ${n8} + ${n8 / 6} = ${n8 + n8 / 6} (con).` },
        { q: `Câu 9: Đổi đơn vị khối lượng: 1 kg = ... g?`, opts: ['1000 g', '100 g', '10 g', '500 g'], ans: '1000 g', exp: `1 ki-lô-gam bằng 1000 gam.` },
        { q: `Câu 10: Một hình vuông có chu vi là 36cm. Độ dài cạnh của hình vuông đó là:`, opts: makeNumOpts(9, 2, 'cm'), ans: '9cm', exp: `Cạnh hình vuông = Chu vi : 4 = 36 : 4 = 9 (cm).` }
      ];
    }

    // HK2 LỚP 3
    if (order === 4 || order === 5) {
      return [
        { q: 'Câu 1: Một hình chữ nhật có chu vi là 48cm, chiều rộng là 8cm. Diện tích của hình chữ nhật đó là:', opts: ['128 cm²', '96 cm²', '144 cm²', '64 cm²'], ans: '128 cm²', exp: 'Nửa chu vi = 48 : 2 = 24cm. Chiều dài = 24 - 8 = 16cm. Diện tích = 16 × 8 = 128 (cm²).' },
        { q: 'Câu 2: Mua 5 quyển vở cùng loại hết 45.000 đồng. Hỏi mua 8 quyển vở như thế hết bao nhiêu tiền?', opts: ['72.000 đồng', '64.000 đồng', '80.000 đồng', '90.000 đồng'], ans: '72.000 đồng', exp: 'Giá 1 quyển vở: 45.000 : 5 = 9.000đ. Giá 8 quyển vở: 9.000 × 8 = 72.000 (đồng).' },
        { q: 'Câu 3: Tìm x biết: x × 4 = 84 620 - 20 620', opts: ['16 000', '15 000', '14 000', '64 000'], ans: '16 000', exp: 'x × 4 = 64 000 ⇒ x = 64 000 : 4 = 16 000.' },
        { q: 'Câu 4: Số gồm 8 chục nghìn, 5 trăm và 4 đơn vị được viết là:', opts: ['80 504', '85 004', '80 540', '8 504'], ans: '80 504', exp: 'Hàng nghìn và hàng chục bằng 0 ⇒ Số đó là 80 504.' },
        { q: 'Câu 5: Các số La Mã IX, XIV, XIX, XXI có giá trị lần lượt là:', opts: ['9, 14, 19, 21', '9, 16, 19, 21', '11, 14, 19, 21', '9, 14, 21, 19'], ans: '9, 14, 19, 21', exp: 'IX = 9; XIV = 14; XIX = 19; XXI = 21.' },
        { q: 'Câu 6: Làm tròn số 45 680 đến hàng chục nghìn ta được số nào?', opts: ['50 000', '40 000', '46 000', '45 000'], ans: '50 000', exp: 'Chữ số hàng nghìn là 5 (≥ 5) nên làm tròn lên thành 50 000.' },
        { q: 'Câu 7: Một mảnh vườn hình vuông có cạnh 9m. Người ta làm hàng rào xung quanh vườn và chừa lối đi rộng 2m. Chiều dài hàng rào là:', opts: ['34 m', '36 m', '79 m', '32 m'], ans: '34 m', exp: 'Chu vi mảnh vườn = 9 × 4 = 36m. Trừ lối đi 2m còn: 36 - 2 = 34 (m).' },
        { q: 'Câu 8: Có 72 kg gạo chia đều vào 8 túi. Hỏi cần bao nhiêu túi như thế để đựng hết 135 kg gạo?', opts: ['15 túi', '14 túi', '16 túi', '12 túi'], ans: '15 túi', exp: 'Mỗi túi đựng: 72 : 8 = 9 (kg). Số túi cần dùng để đựng 135 kg gạo là: 135 : 9 = 15 (túi).' },
        { q: 'Câu 9: Tính nhanh: 125 × 8 + 2025 = ?', opts: ['3025', '2825', '3000', '3125'], ans: '3025', exp: '125 × 8 = 1000; 1000 + 2025 = 3025.' },
        { q: 'Câu 10: Nếu tăng cạnh của một hình vuông thêm 3cm thì chu vi của hình vuông đó tăng thêm bao nhiêu xăng-ti-mét?', opts: ['12 cm', '9 cm', '6 cm', '15 cm'], ans: '12 cm', exp: 'Vì hình vuông có 4 cạnh bằng nhau nên mỗi cạnh tăng 3cm thì chu vi tăng 3 × 4 = 12 (cm).' }
      ];
    }

    const l1 = rand(9, 16), w1 = rand(5, 8);
    const s2 = rand(6, 12);
    const boxes = 4, perBox = rand(6, 9), askBoxes = rand(7, 11);
    const a4 = rand(21500, 48200), b4 = rand(12300, 31400);
    const a5 = rand(54000, 89000), b5 = rand(18000, 39000);
    const m6 = rand(1210, 2340), k6 = rand(3, 4);
    const r8 = rand(6, 15);

    return [
      { q: `Câu 1: Một hình chữ nhật có chiều dài ${l1}cm, chiều rộng ${w1}cm. Diện tích hình chữ nhật đó là:`, opts: makeNumOpts(l1 * w1, 5, ' cm²'), ans: `${l1 * w1} cm²`, exp: `Diện tích hình chữ nhật = Dài × Rộng = ${l1} × ${w1} = ${l1 * w1} (cm²).` },
      { q: `Câu 2: Diện tích của hình vuông có cạnh ${s2}cm là:`, opts: makeNumOpts(s2 * s2, 4, ' cm²'), ans: `${s2 * s2} cm²`, exp: `Diện tích hình vuông = Cạnh × Cạnh = ${s2} × ${s2} = ${s2 * s2} (cm²).` },
      { q: `Câu 3 (Rút về đơn vị): Có ${boxes * perBox} cái bánh xếp đều vào ${boxes} hộp. Hỏi ${askBoxes} hộp như thế có bao nhiêu cái bánh?`, opts: makeNumOpts(perBox * askBoxes, 4, ' cái'), ans: `${perBox * askBoxes} cái`, exp: `1 hộp có: ${boxes * perBox} : ${boxes} = ${perBox} (cái). Vậy ${askBoxes} hộp có: ${perBox} × ${askBoxes} = ${perBox * askBoxes} (cái).` },
      { q: `Câu 4: Kết quả của phép cộng ${a4} + ${b4} là:`, opts: makeNumOpts(a4 + b4, 100), ans: `${a4 + b4}`, exp: `Đặt tính cộng các số trong phạm vi 100.000: ${a4} + ${b4} = ${a4 + b4}.` },
      { q: `Câu 5: Kết quả của phép trừ ${a5} - ${b5} là:`, opts: makeNumOpts(a5 - b5, 100), ans: `${a5 - b5}`, exp: `${a5} - ${b5} = ${a5 - b5}.` },
      { q: `Câu 6: Tính tích: ${m6} × ${k6} = ?`, opts: makeNumOpts(m6 * k6, 10), ans: `${m6 * k6}`, exp: `Thực hiện nhân số có 4 chữ số với số có 1 chữ số: ${m6} × ${k6} = ${m6 * k6}.` },
      { q: `Câu 7: Số La Mã XIV biểu diễn số tự nhiên nào?`, opts: ['14', '16', '15', '19'], ans: '14', exp: `X là 10, IV là 4. Vậy XIV = 10 + 4 = 14.` },
      { q: `Câu 8: Một hình tròn có bán kính R = ${r8}cm. Đường kính của hình tròn đó dài bao nhiêu?`, opts: makeNumOpts(r8 * 2, 2, 'cm'), ans: `${r8 * 2}cm`, exp: `Đường kính gấp 2 lần bán kính: d = ${r8} × 2 = ${r8 * 2} (cm).` },
      { q: `Câu 9: Làm tròn số 67 420 đến hàng nghìn ta được số nào?`, opts: ['67 000', '68 000', '67 400', '70 000'], ans: '67 000', exp: `Chữ số hàng trăm là 4 (< 5) nên khi làm tròn đến hàng nghìn ta giữ nguyên 67 000.` },
      { q: `Câu 10: Một hình vuông có diện tích bằng 64 cm². Chu vi của hình vuông đó là:`, opts: ['32 cm', '16 cm', '24 cm', '64 cm'], ans: '32 cm', exp: `Vì 8 × 8 = 64 nên cạnh hình vuông là 8cm. Chu vi hình vuông = 8 × 4 = 32 (cm).` }
    ];
  }
});
