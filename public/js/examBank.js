// public/js/examBank.js
// HỆ THỐNG NGÂN HÀNG ĐỀ THI HỌC KÌ 1, HỌC KÌ 2 & ĐỀ THI CUỐI CẤP / CHẤT LƯỢNG CAO (LỚP 1 - LỚP 9)
(function (global) {
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function makeNumOpts(correct, step = 1, unit = '') {
    const cVal = Number(correct);
    const set = new Set([`${cVal}${unit}`]);
    const offsets = [-step * 2, -step, step, step * 2, step * 3];
    let idx = 0;
    while (set.size < 4 && idx < offsets.length) {
      const cand = cVal + offsets[idx++];
      if (cand >= 0) set.add(`${cand}${unit}`);
    }
    while (set.size < 4) {
      set.add(`${cVal + rand(1, 9)}${unit}`);
    }
    return shuffle(Array.from(set));
  }

  // ============================================================================
  // 1. KHO TÀI LIỆU ĐỀ THI GỐC (PDF / SCRIBD / VIETJACK / GOOGLE DRIVE)
  // ============================================================================
  const EXAM_PDF_RESOURCES = {
    1: [
      { term: 'hk1', title: 'Bộ 15 Đề kiểm tra Học kì 1 Toán Lớp 1 ( Tuyển chọn )', source: 'Scribd PDF', badge: '15 Đề HK1', url: 'https://www.scribd.com/document/850610373/1-15-%C4%90%E1%BB%80-KI%E1%BB%82M-TRA-HK1-L%E1%BB%9AP-1' },
      { term: 'hk1', title: '25 Đề thi Học kì 1 Toán Lớp 1 Kết nối tri thức (Có đáp án)', source: 'VietJack', badge: '25 Đề KNTT', url: 'https://vietjack.com/de-kiem-tra-lop-1/de-thi-hoc-ki-1-toan-lop-1-co-dap-an-ket-noi-tri-thuc.jsp' },
      { term: 'hk2', title: 'Đề thi Học kì 2 Môn Toán Lớp 1 - Đề số 1 (Sách Kết nối)', source: 'Scribd PDF', badge: 'Đề chuẩn HK2', url: 'https://www.scribd.com/document/648563060/de-thi-hoc-ki-2-mon-toan-lop-1-de-so-1-sach-ket-noi' },
      { term: 'hk2', title: '15 Đề thi Toán Lớp 1 Học kì 2 sách Kết Nối Tri Thức', source: 'Gia Sư Sư Phạm', badge: '15 Đề HK2', url: 'https://giasusupham.com.vn/tai-lieu/15-de-thi-toan-lop-1-hoc-ky-2-sach-ket-noi-tri-thuc' }
    ],
    2: [
      { term: 'hk1', title: 'Tuyển tập 37 Đề thi Học kì 1 Môn Toán Lớp 2', source: 'Scribd PDF', badge: '37 Đề HK1', url: 'https://www.scribd.com/document/425771322/Tuyen-Tap-37-de-Thi-Hoc-Ki-1-Mon-Toan-Lop-2' },
      { term: 'hk2', title: 'Trọn bộ Đề thi Học kì 2 Môn Toán Lớp 2', source: 'Scribd PDF', badge: 'Trọn bộ HK2', url: 'https://www.scribd.com/document/757196795/tron-bo-de-thi-hoc-ki-2-mon-toan-lop-2' },
      { term: 'hk2', title: 'Đề thi Toán Lớp 2 Học kì 2 Kết nối tri thức - Đề 4', source: 'Scribd PDF', badge: 'KNTT Đề 4', url: 'https://www.scribd.com/document/768478882/de-thi-toan-lop-2-hoc-ki-2-ket-noi-tri-thuc-de-4' }
    ],
    3: [
      { term: 'hk1', title: 'Đề thi Toán Lớp 3 Học kì 1 (Tổng hợp chuẩn kiến thức)', source: 'Scribd PDF', badge: 'Đề HK1', url: 'https://www.scribd.com/document/725812072/%C4%90%E1%BB%81-thi-Toan-l%E1%BB%9Bp-3-h%E1%BB%8Dc-ki-1' },
      { term: 'hk1', title: '20 Đề thi Học kì 1 Toán Lớp 3 Kết nối tri thức (Có đáp án)', source: 'Scribd PDF', badge: '20 Đề KNTT', url: 'https://www.scribd.com/document/920090848/20-%C4%90%E1%BB%81-thi-H%E1%BB%8Dc-ki-1-Toan-l%E1%BB%9Bp-3-K%E1%BA%BFt-n%E1%BB%91i-tri-th%E1%BB%A9c-n%C4%83m-2025-co-%C4%91ap-an' },
      { term: 'hk2', title: 'Bộ Đề thi Học kì 2 Lớp 3 Môn Toán', source: 'Scribd PDF', badge: 'Đề HK2', url: 'https://www.scribd.com/document/513739588/%C4%90%E1%BB%81-Thi-H%E1%BB%8Dc-Ki-2-L%E1%BB%9Bp-3-Mon-Toan' }
    ],
    4: [
      { term: 'hk1', title: 'Bộ Đề thi Học kì 1 Môn Toán Lớp 4 (Tập 1)', source: 'Scribd PDF', badge: 'Bộ Đề HK1', url: 'https://www.scribd.com/document/490401161/bo-de-thi-hoc-ki-1-mon-toan-lop-4' },
      { term: 'hk1', title: 'Bộ Đề thi Học kì 1 Môn Toán Lớp 4 (Tập 2 - Nâng cao & Cơ bản)', source: 'Scribd PDF', badge: 'Bộ Đề HK1', url: 'https://www.scribd.com/document/583461601/Bo-de-Thi-Hoc-Ki-1-Mon-Toan-Lop-4' },
      { term: 'hk2', title: 'Đề thi Giữa kì 2 Toán Lớp 4 sách Cánh Diều', source: 'Scribd PDF', badge: 'Cánh Diều HK2', url: 'https://www.scribd.com/document/726502590/%C4%90%E1%BB%81-thi-Gi%E1%BB%AFa-ki-2-Toan-l%E1%BB%9Bp-4-sach-Canh-di%E1%BB%81u-3' },
      { term: 'hk2', title: 'Đề thi Giữa Học kì 2 Môn Toán Lớp 4 - Đề số 2', source: 'Scribd PDF', badge: 'Đề Giữa HK2', url: 'https://www.scribd.com/document/615811331/De-thi-giua-hoc-ki-2-mon-toan-lop-4-de-2' }
    ],
    5: [
      { term: 'hk1', title: '20 Đề thi cuối Học kì 1 Toán Lớp 5 (Có đáp án chi tiết)', source: 'Scribd PDF', badge: '20 Đề HK1', url: 'https://www.scribd.com/document/768034418/20-%C4%91%E1%BB%81-thi-cu%E1%BB%91i-h%E1%BB%8Dc-ki-1-l%E1%BB%9Bp-5' },
      { term: 'hk2', title: '60 Đề kiểm tra cuối Học kì 2 Toán Lớp 5', source: 'Scribd PDF', badge: '60 Đề HK2', url: 'https://www.scribd.com/document/827885597/60-%C4%91%E1%BB%81-ki%E1%BB%83m-tra-cu%E1%BB%91i-h%E1%BB%8Dc-ki-2-toan-l%E1%BB%9Bp-5' },
      { term: 'hk2', title: 'Bộ Đề thi Học kì 2 Toán Lớp 5 chuẩn cấu trúc', source: 'Scribd PDF', badge: 'Đề HK2', url: 'https://www.scribd.com/document/857995942/%C4%90%E1%BB%81-thi-H%E1%BB%8Dc-ki-2-Toan-l%E1%BB%9Bp-5' },
      { term: 'final', title: 'Kho Chuyên đề & Đề thi vào Lớp 6 Chất lượng cao (Toàn bộ Chủ đề)', source: 'Google Drive', badge: '🏆 Kho CLC Lớp 5', url: 'https://drive.google.com/drive/u/0/folders/1SyvtvzyvQX13IlcqtNnSsYH5V6d1ET1p' }
    ]
  };

  // ============================================================================
  // 2. DANH MỤC CÁC BỘ ĐỀ THI TƯƠNG TÁC TRỰC TIẾP TRÊN WEB (LỚP 1 -> LỚP 9)
  // ============================================================================
  function getExamCatalog(grade) {
    const g = Number(grade);
    const pdfs = EXAM_PDF_RESOURCES[g] || [];
    const hk1Pdf = pdfs.find(p => p.term === 'hk1')?.url || '';
    const hk2Pdf = pdfs.find(p => p.term === 'hk2')?.url || '';
    const clcPdf = pdfs.find(p => p.term === 'final')?.url || '';

    const baseExams = [
      // HỌC KÌ 1
      {
        id: `g${g}-hk1-1`, term: 'hk1', order: 1, freeGuest: true, freeTrial: true,
        title: `Đề thi Học kì 1 Toán Lớp ${g} - Đề số 1 (Kết nối tri thức)`,
        titleEn: `Grade ${g} Semester 1 Exam - Test #1`,
        durationMin: g <= 3 ? 20 : 30, questionCount: 10, pdfUrl: hk1Pdf,
        topics: g === 1 ? 'Đếm đến 10, cộng trừ phạm vi 10, so sánh số, nhận biết hình phẳng'
              : g === 2 ? 'Cộng trừ có nhớ phạm vi 100, tia số, bài toán nhiều/ít hơn, kg & lít'
              : g === 3 ? 'Bảng nhân chia 3–9, gấp một số lên nhiều lần, chu vi hình tứ giác/chữ nhật'
              : g === 4 ? 'Số có nhiều chữ số, trung bình cộng, bài toán Tổng - Hiệu, góc nhọn/tù/bẹt'
              : g === 5 ? 'Số thập phân, 4 phép tính số thập phân, tỉ số phần trăm, diện tích tam giác'
              : `Tổng hợp kiến thức trọng tâm Học kì 1 Toán Lớp ${g}`
      },
      {
        id: `g${g}-hk1-2`, term: 'hk1', order: 2, freeGuest: false, freeTrial: true,
        title: `Đề thi Học kì 1 Toán Lớp ${g} - Đề số 2 (Cánh Diều / Chân trời sáng tạo)`,
        titleEn: `Grade ${g} Semester 1 Exam - Test #2`,
        durationMin: g <= 3 ? 20 : 30, questionCount: 10, pdfUrl: hk1Pdf,
        topics: `Tư duy số học, giải toán có lời văn và hình học trực quan Học kì 1 Lớp ${g}`
      },
      {
        id: `g${g}-hk1-3`, term: 'hk1', order: 3, freeGuest: false, freeTrial: false,
        title: `Đề thi Học kì 1 Toán Lớp ${g} - Đề số 3 (Đề phân loại Khá - Giỏi)`,
        titleEn: `Grade ${g} Semester 1 Exam - Test #3 (Advanced)`,
        durationMin: g <= 3 ? 25 : 35, questionCount: 10, pdfUrl: hk1Pdf,
        topics: `Các bài toán vận dụng cao lấy điểm 9–10 trong đề kiểm tra cuối Học kì 1 Lớp ${g}`
      },

      // HỌC KÌ 2
      {
        id: `g${g}-hk2-1`, term: 'hk2', order: 1, freeGuest: false, freeTrial: true,
        title: `Đề thi Học kì 2 Toán Lớp ${g} - Đề số 1 (Kết nối tri thức)`,
        titleEn: `Grade ${g} Semester 2 Exam - Test #1`,
        durationMin: g <= 3 ? 20 : 30, questionCount: 10, pdfUrl: hk2Pdf,
        topics: g === 1 ? 'Các số đến 100, cộng trừ không nhớ phạm vi 100, đo độ dài cm, xem giờ đúng'
              : g === 2 ? 'Bảng nhân chia 2 & 5, các số đến 1000, chu vi tam giác/tứ giác, xem đồng hồ'
              : g === 3 ? 'Các số đến 100.000, diện tích hình chữ nhật & hình vuông, rút về đơn vị'
              : g === 4 ? 'Phân số, rút gọn & quy đồng, 4 phép tính phân số, tìm phân số của một số'
              : g === 5 ? 'Chu vi & diện tích hình tròn, thể tích hình hộp/lập phương, Toán chuyển động đều'
              : `Tổng hợp kiến thức trọng tâm Học kì 2 Toán Lớp ${g}`
      },
      {
        id: `g${g}-hk2-2`, term: 'hk2', order: 2, freeGuest: false, freeTrial: true,
        title: `Đề thi Học kì 2 Toán Lớp ${g} - Đề số 2 (Đề tổng hợp cuối năm)`,
        titleEn: `Grade ${g} Semester 2 Exam - Test #2`,
        durationMin: g <= 3 ? 20 : 30, questionCount: 10, pdfUrl: hk2Pdf,
        topics: `Ôn tập toàn diện kiến thức cả năm học và vận dụng giải toán thực tế Lớp ${g}`
      },
      {
        id: `g${g}-hk2-3`, term: 'hk2', order: 3, freeGuest: false, freeTrial: false,
        title: `Đề thi Học kì 2 Toán Lớp ${g} - Đề số 3 (Đề nâng cao Điểm 10)`,
        titleEn: `Grade ${g} Semester 2 Exam - Test #3 (Honors)`,
        durationMin: g <= 3 ? 25 : 35, questionCount: 10, pdfUrl: hk2Pdf,
        topics: `Câu hỏi phân loại học sinh giỏi cuối năm học Toán Lớp ${g}`
      }
    ];

    // BỘ ĐỀ THI CUỐI CẤP & CHẤT LƯỢNG CAO CHO LỚP 5 (TỔNG HỢP TỪ GOOGLE DRIVE)
    if (g === 5) {
      baseExams.push(
        {
          id: 'g5-clc-1', term: 'final', order: 1, freeGuest: false, freeTrial: true,
          title: 'Chuyên đề CLC #1: Tính nhanh Dãy phân số quy luật & Dãy số cách đều',
          titleEn: 'Grade 6 Entrance Prep #1: Telescoping Fractions & Number Sequences',
          durationMin: 35, questionCount: 10, pdfUrl: clcPdf,
          topics: 'Phân số khử liên tiếp 1/(n×(n+1)), tổng dãy số cách đều, tìm số hạng thứ n, chữ số tận cùng'
        },
        {
          id: 'g5-clc-2', term: 'final', order: 2, freeGuest: false, freeTrial: false,
          title: 'Chuyên đề CLC #2: Tỉ số phần trăm nâng cao (Mua bán, Lãi lỗ, Dung dịch - Hạt tươi/khô)',
          titleEn: 'Grade 6 Entrance Prep #2: Advanced Percentages (Profit/Loss & Mixtures)',
          durationMin: 35, questionCount: 10, pdfUrl: clcPdf,
          topics: 'Giá vốn - giá bán, tăng giảm hai chiều, nồng độ muối trong nước biển, bài toán phơi hạt tươi - hạt khô'
        },
        {
          id: 'g5-clc-3', term: 'final', order: 3, freeGuest: false, freeTrial: false,
          title: 'Chuyên đề CLC #3: Toán Chuyển động nâng cao (Ngược chiều, Cùng chiều, Tàu qua cầu, Dòng nước)',
          titleEn: 'Grade 6 Entrance Prep #3: Advanced Motion Problems',
          durationMin: 40, questionCount: 10, pdfUrl: clcPdf,
          topics: 'Hai xe gặp nhau / đuổi kịp nhau, vận tốc xuôi dòng - ngược dòng, tàu hỏa vượt qua cây cầu, vận tốc trung bình'
        },
        {
          id: 'g5-clc-4', term: 'final', order: 4, freeGuest: false, freeTrial: false,
          title: 'Chuyên đề CLC #4: Toán Công việc chung (Vòi nước) & Giả thiết tạm - Tổng/Hiệu Tỉ',
          titleEn: 'Grade 6 Entrance Prep #4: Work Rate & Assumption Method',
          durationMin: 40, questionCount: 10, pdfUrl: clcPdf,
          topics: 'Hai người cùng làm việc, hai vòi nước cùng chảy vào bể, bài toán vừa gà vừa chó, cấu tạo số & chia hết'
        },
        {
          id: 'g5-clc-5', term: 'final', order: 5, freeGuest: false, freeTrial: false,
          title: 'Chuyên đề CLC #5: Hình học Tỉ số diện tích Tam giác, Hình thang & Cắt ghép hình',
          titleEn: 'Grade 6 Entrance Prep #5: Triangle Area Ratios & Composite Geometry',
          durationMin: 40, questionCount: 10, pdfUrl: clcPdf,
          topics: 'Tam giác chung chiều cao / chung đáy, tỉ số diện tích trong hình thang, diện tích phần tô đậm với hình tròn'
        },
        {
          id: 'g5-clc-6', term: 'final', order: 6, freeGuest: false, freeTrial: false,
          title: 'Đề thi thử Tuyển sinh vào Lớp 6 Chất lượng cao (Tổng hợp chuẩn Ams / Cầu Giấy / NTT)',
          titleEn: 'Full Mock Exam: High-Quality Grade 6 Entrance Test',
          durationMin: 45, questionCount: 10, pdfUrl: clcPdf,
          topics: 'Đề tổng hợp 10 câu phân hóa toàn diện tất cả các chuyên đề thi vào Lớp 6 Chất lượng cao'
        }
      );
    }

    // BỘ ĐỀ THI CUỐI CẤP / KHẢO SÁT ĐẦU CẤP CHO LỚP 6 VÀ TUYỂN SINH VÀO LỚP 10 CHO LỚP 9
    if (g === 6) {
      baseExams.push(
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
      );
    }

    if (g === 9) {
      baseExams.push(
        {
          id: 'g9-ts10-1', term: 'final', order: 1, freeGuest: false, freeTrial: true,
          title: 'Đề thi thử Tuyển sinh vào Lớp 10 THPT - Đề số 1 (Chuẩn cấu trúc Sở GD&ĐT)',
          titleEn: 'Grade 10 High School Entrance Mock Exam - Test #1',
          durationMin: 45, questionCount: 10, pdfUrl: '',
          topics: 'Rút gọn căn thức, hệ phương trình, Parabol & đường thẳng, định lý Vi-ét, tứ giác nội tiếp đường tròn'
        },
        {
          id: 'g9-ts10-2', term: 'final', order: 2, freeGuest: false, freeTrial: false,
          title: 'Đề thi thử Tuyển sinh vào Lớp 10 THPT - Đề số 2 (Phân loại Điểm 9 - 10)',
          titleEn: 'Grade 10 High School Entrance Mock Exam - Test #2 (Advanced)',
          durationMin: 45, questionCount: 10, pdfUrl: '',
          topics: 'Bài toán lập phương trình/hệ phương trình thực tế, lượng giác không gian, cực trị đại số & hình học đường tròn'
        }
      );
    }

    return baseExams;
  }

  // ============================================================================
  // 3. BỘ SINH CÂU HỎI ĐỀ THI CÓ LỜI GIẢI CHI TIẾT (STEP-BY-STEP EXPLANATION)
  // ============================================================================
  function generateExamQuestions(grade, examObj) {
    const g = Number(grade);
    const term = examObj.term;
    const id = examObj.id || '';
    const questions = [];

    // --- LỚP 1 ---
    if (g === 1) {
      if (term === 'hk1') {
        const a1 = rand(3, 6), b1 = rand(2, 10 - a1);
        questions.push({
          q: `Câu 1: Kết quả của phép tính ${a1} + ${b1} là bao nhiêu?`,
          opts: makeNumOpts(a1 + b1, 1), ans: `${a1 + b1}`,
          exp: `Ta đếm thêm ${b1} bắt đầu từ ${a1}: ${a1} + ${b1} = ${a1 + b1}.`
        });
        const a2 = rand(6, 10), b2 = rand(2, a2 - 1);
        questions.push({
          q: `Câu 2: Kết quả của phép trừ ${a2} - ${b2} là:`,
          opts: makeNumOpts(a2 - b2, 1), ans: `${a2 - b2}`,
          exp: `Có ${a2} bớt đi ${b2} còn lại ${a2 - b2}.`
        });
        const x3 = rand(2, 5), s3 = x3 + rand(3, 5);
        questions.push({
          q: `Câu 3: Số thích hợp điền vào ô trống: [ ? ] + ${s3 - x3} = ${s3}`,
          opts: makeNumOpts(x3, 1), ans: `${x3}`,
          exp: `Vì ${x3} + ${s3 - x3} = ${s3} nên số cần điền là ${x3}.`
        });
        const nums4 = shuffle([rand(1, 3), rand(4, 6), rand(7, 8), rand(9, 10)]);
        const max4 = Math.max(...nums4);
        questions.push({
          q: `Câu 4: Trong các số: ${nums4.join(', ')}, số nào LỚN NHẤT?`,
          opts: nums4.map(String), ans: `${max4}`,
          exp: `So sánh các số đã cho, số lớn nhất là ${max4}.`
        });
        const a5 = rand(2, 4), b5 = rand(2, 3), c5 = rand(1, 2);
        questions.push({
          q: `Câu 5: Tính giá trị dãy phép tính: ${a5} + ${b5} - ${c5} = ?`,
          opts: makeNumOpts(a5 + b5 - c5, 1), ans: `${a5 + b5 - c5}`,
          exp: `Thực hiện từ trái sang phải: ${a5} + ${b5} = ${a5 + b5}, sau đó ${a5 + b5} - ${c5} = ${a5 + b5 - c5}.`
        });
        const apples = rand(4, 6), more = rand(2, 4);
        questions.push({
          q: `Câu 6: Trên đĩa có ${apples} quả táo, mẹ bỏ thêm ${more} quả táo nữa. Hỏi trên đĩa có tất cả bao nhiêu quả táo?`,
          opts: makeNumOpts(apples + more, 1, ' quả'), ans: `${apples + more} quả`,
          exp: `Số quả táo có tất cả là: ${apples} + ${more} = ${apples + more} (quả).`
        });
        const birds = rand(7, 10), fly = rand(2, 5);
        questions.push({
          q: `Câu 7: Trên cành cây có ${birds} con chim, sau đó ${fly} con bay đi. Hỏi trên cành còn lại mấy con chim?`,
          opts: makeNumOpts(birds - fly, 1, ' con'), ans: `${birds - fly} con`,
          exp: `Số chim còn lại là: ${birds} - ${fly} = ${birds - fly} (con).`
        });
        questions.push({
          q: `Câu 8: Hình nào dưới đây có 3 cạnh và 3 góc?`,
          opts: ['Hình tam giác', 'Hình tròn', 'Hình vuông', 'Khối lập phương'], ans: 'Hình tam giác',
          exp: `Hình tam giác là hình phẳng có 3 cạnh và 3 góc.`
        });
        const n9 = rand(5, 8);
        questions.push({
          q: `Câu 9: Số liền sau của số ${n9} là số nào?`,
          opts: makeNumOpts(n9 + 1, 1), ans: `${n9 + 1}`,
          exp: `Muốn tìm số liền sau của ${n9}, ta lấy ${n9} + 1 = ${n9 + 1}.`
        });
        questions.push({
          q: `Câu 10: Dãy số nào dưới đây được sắp xếp theo thứ tự từ BÉ đến LỚN?`,
          opts: ['2, 5, 7, 9', '9, 7, 5, 2', '2, 8, 4, 9', '5, 2, 7, 10'], ans: '2, 5, 7, 9',
          exp: `Vì 2 < 5 < 7 < 9 nên dãy 2, 5, 7, 9 được xếp từ bé đến lớn.`
        });
      } else {
        // HK2 Lớp 1
        const t1 = rand(2, 8), o1 = rand(1, 9);
        const num1 = t1 * 10 + o1;
        questions.push({
          q: `Câu 1: Số gồm ${t1} chục và ${o1} đơn vị được viết là:`,
          opts: shuffle([`${num1}`, `${o1 * 10 + t1}`, `${t1}0${o1}`, `${num1 + 10}`]), ans: `${num1}`,
          exp: `${t1} chục là ${t1 * 10}, thêm ${o1} đơn vị là ${num1}.`
        });
        const a2 = rand(2, 5) * 10 + rand(1, 4), b2 = rand(1, 3) * 10 + rand(1, 4);
        questions.push({
          q: `Câu 2: Kết quả của phép cộng ${a2} + ${b2} là:`,
          opts: makeNumOpts(a2 + b2, 10), ans: `${a2 + b2}`,
          exp: `Cộng hàng đơn vị và hàng chục tương ứng: ${a2} + ${b2} = ${a2 + b2}.`
        });
        const a3 = rand(6, 9) * 10 + rand(5, 8), b3 = rand(2, 4) * 10 + rand(1, 4);
        questions.push({
          q: `Câu 3: Kết quả của phép trừ ${a3} - ${b3} là:`,
          opts: makeNumOpts(a3 - b3, 10), ans: `${a3 - b3}`,
          exp: `Trừ hàng đơn vị và hàng chục tương ứng: ${a3} - ${b3} = ${a3 - b3}.`
        });
        const cm1 = rand(10, 25), cm2 = rand(10, 20);
        questions.push({
          q: `Câu 4: Tính: ${cm1}cm + ${cm2}cm = ?`,
          opts: makeNumOpts(cm1 + cm2, 5, 'cm'), ans: `${cm1 + cm2}cm`,
          exp: `Ta lấy ${cm1} + ${cm2} = ${cm1 + cm2} và giữ nguyên đơn vị cm.`
        });
        const hr = rand(1, 11);
        questions.push({
          q: `Câu 5: Khi kim dài chỉ đúng số 12, kim ngắn chỉ đúng số ${hr} thì đồng hồ chỉ mấy giờ?`,
          opts: [`${hr} giờ`, `${hr + 1} giờ`, `12 giờ`, `${hr} giờ rưỡi`], ans: `${hr} giờ`,
          exp: `Kim dài chỉ số 12, kim ngắn chỉ số ${hr} là ${hr} giờ đúng.`
        });
        const n6 = rand(30, 89);
        questions.push({
          q: `Câu 6: Số liền trước của số ${n6} là:`,
          opts: makeNumOpts(n6 - 1, 1), ans: `${n6 - 1}`,
          exp: `Số liền trước của ${n6} là ${n6} - 1 = ${n6 - 1}.`
        });
        const total7 = 48, sold7 = 23;
        questions.push({
          q: `Câu 7: Nhà Lan có ${total7} quả trứng, mẹ đã đem bán ${sold7} quả. Hỏi nhà Lan còn lại bao nhiêu quả trứng?`,
          opts: makeNumOpts(total7 - sold7, 2, ' quả'), ans: `${total7 - sold7} quả`,
          exp: `Số trứng còn lại là: ${total7} - ${sold7} = ${total7 - sold7} (quả).`
        });
        questions.push({
          q: `Câu 8: Một tuần lễ có tất cả bao nhiêu ngày?`,
          opts: ['7 ngày', '5 ngày', '6 ngày', '10 ngày'], ans: '7 ngày',
          exp: `Một tuần lễ có 7 ngày (từ Thứ Hai đến Chủ Nhật).`
        });
        questions.push({
          q: `Câu 9: Số tròn chục lớn nhất có hai chữ số là số nào?`,
          opts: ['90', '99', '80', '100'], ans: '90',
          exp: `Các số tròn chục có 2 chữ số là 10, 20, ..., 90. Số lớn nhất là 90.`
        });
        const a10 = 30, b10 = 40, c10 = 20;
        questions.push({
          q: `Câu 10: Tính nhẩm: ${a10} + ${b10} - ${c10} = ?`,
          opts: makeNumOpts(a10 + b10 - c10, 10), ans: `${a10 + b10 - c10}`,
          exp: `${a10} + ${b10} = 70; 70 - ${c10} = 50.`
        });
      }
      return questions;
    }

    // --- LỚP 2 ---
    if (g === 2) {
      if (term === 'hk1') {
        const a1 = rand(26, 58), b1 = rand(15, 36);
        questions.push({
          q: `Câu 1: Kết quả của phép cộng có nhớ ${a1} + ${b1} là:`,
          opts: makeNumOpts(a1 + b1, 2), ans: `${a1 + b1}`,
          exp: `Đặt tính rồi tính: ${a1} + ${b1} = ${a1 + b1}.`
        });
        const a2 = rand(62, 95), b2 = rand(18, 47);
        questions.push({
          q: `Câu 2: Kết quả của phép trừ có nhớ ${a2} - ${b2} là:`,
          opts: makeNumOpts(a2 - b2, 2), ans: `${a2 - b2}`,
          exp: `Đặt tính rồi tính: ${a2} - ${b2} = ${a2 - b2}.`
        });
        const x3 = rand(18, 45), b3 = rand(15, 35);
        questions.push({
          q: `Câu 3: Tìm x, biết: x + ${b3} = ${x3 + b3}`,
          opts: makeNumOpts(x3, 2), ans: `${x3}`,
          exp: `Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng kia: x = ${x3 + b3} - ${b3} = ${x3}.`
        });
        const dm = rand(3, 9);
        questions.push({
          q: `Câu 4: Đổi đơn vị đo: ${dm} dm = ... cm?`,
          opts: [`${dm * 10} cm`, `${dm} cm`, `${dm * 100} cm`, `${dm + 10} cm`], ans: `${dm * 10} cm`,
          exp: `Vì 1 dm = 10 cm nên ${dm} dm = ${dm * 10} cm.`
        });
        const an = rand(24, 38), more = rand(7, 15);
        questions.push({
          q: `Câu 5: Bao gạo tẻ nặng ${an} kg, bao gạo nếp nhẹ hơn bao gạo tẻ ${more} kg. Hỏi bao gạo nếp nặng bao nhiêu ki-lô-gam?`,
          opts: makeNumOpts(an - more, 2, ' kg'), ans: `${an - more} kg`,
          exp: `Số kg bao gạo nếp nặng là: ${an} - ${more} = ${an - more} (kg).`
        });
        const l1 = rand(15, 28), l2 = rand(14, 25);
        questions.push({
          q: `Câu 6: Can thứ nhất đựng ${l1} lít dầu, can thứ hai đựng nhiều hơn can thứ nhất ${l2} lít dầu. Hỏi can thứ hai đựng bao nhiêu lít dầu?`,
          opts: makeNumOpts(l1 + l2, 2, ' lít'), ans: `${l1 + l2} lít`,
          exp: `Can thứ hai đựng: ${l1} + ${l2} = ${l1 + l2} (lít).`
        });
        questions.push({
          q: `Câu 7: Số liền trước của số lớn nhất có hai chữ số là:`,
          opts: ['98', '99', '90', '100'], ans: '98',
          exp: `Số lớn nhất có hai chữ số là 99. Số liền trước của 99 là 98.`
        });
        const a8 = rand(8, 9), b8 = rand(5, 8);
        questions.push({
          q: `Câu 8: Tính nhẩm qua 10: ${a8} + ${b8} = ?`,
          opts: makeNumOpts(a8 + b8, 1), ans: `${a8 + b8}`,
          exp: `Gộp cho đủ 10 rồi cộng phần còn lại: ${a8} + ${b8} = ${a8 + b8}.`
        });
        questions.push({
          q: `Câu 9: Ba điểm thẳng hàng là ba điểm cùng nằm trên:`,
          opts: ['Một đường thẳng', 'Một đường gấp khúc', 'Một hình tròn', 'Hai đường thẳng khác nhau'], ans: 'Một đường thẳng',
          exp: `Ba điểm cùng nằm trên một đường thẳng được gọi là ba điểm thẳng hàng.`
        });
        const s1 = rand(4, 7), s2 = rand(5, 8), s3 = rand(6, 9);
        questions.push({
          q: `Câu 10: Độ dài đường gấp khúc gồm 3 đoạn thẳng có độ dài ${s1}cm, ${s2}cm và ${s3}cm là:`,
          opts: makeNumOpts(s1 + s2 + s3, 2, 'cm'), ans: `${s1 + s2 + s3}cm`,
          exp: `Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng: ${s1} + ${s2} + ${s3} = ${s1 + s2 + s3} (cm).`
        });
      } else {
        // HK2 Lớp 2
        const f1 = pick([2, 5]), f2 = rand(4, 9);
        questions.push({
          q: `Câu 1: Kết quả của phép nhân ${f1} × ${f2} là:`,
          opts: makeNumOpts(f1 * f2, f1), ans: `${f1 * f2}`,
          exp: `Theo bảng nhân ${f1}: ${f1} × ${f2} = ${f1 * f2}.`
        });
        const d1 = pick([2, 5]), q2 = rand(3, 9);
        questions.push({
          q: `Câu 2: Kết quả của phép chia ${d1 * q2} : ${d1} là:`,
          opts: makeNumOpts(q2, 1), ans: `${q2}`,
          exp: `Vì ${d1} × ${q2} = ${d1 * q2} nên ${d1 * q2} : ${d1} = ${q2}.`
        });
        const h3 = rand(3, 8), t3 = rand(1, 9), u3 = rand(1, 9);
        const n3 = h3 * 100 + t3 * 10 + u3;
        questions.push({
          q: `Câu 3: Số gồm ${h3} trăm, ${t3} chục và ${u3} đơn vị được viết là:`,
          opts: makeNumOpts(n3, 10), ans: `${n3}`,
          exp: `Số gồm ${h3} trăm, ${t3} chục, ${u3} đơn vị là ${n3}.`
        });
        const c1 = rand(6, 12), c2 = rand(7, 13), c3 = rand(8, 14);
        questions.push({
          q: `Câu 4: Chu vi hình tam giác có độ dài 3 cạnh ${c1}cm, ${c2}cm, ${c3}cm là:`,
          opts: makeNumOpts(c1 + c2 + c3, 2, 'cm'), ans: `${c1 + c2 + c3}cm`,
          exp: `Chu vi tam giác = ${c1} + ${c2} + ${c3} = ${c1 + c2 + c3} (cm).`
        });
        const side = rand(5, 9);
        questions.push({
          q: `Câu 5: Một hình tứ giác có 4 cạnh đều bằng ${side}dm. Chu vi hình tứ giác đó là:`,
          opts: makeNumOpts(side * 4, 2, 'dm'), ans: `${side * 4}dm`,
          exp: `Chu vi hình tứ giác = ${side} × 4 = ${side * 4} (dm).`
        });
        const bags = rand(6, 9);
        questions.push({
          q: `Câu 6: Mỗi túi có 5 kg gạo. Hỏi ${bags} túi như thế có tất cả bao nhiêu ki-lô-gam gạo?`,
          opts: makeNumOpts(5 * bags, 5, ' kg'), ans: `${5 * bags} kg`,
          exp: `Số kg gạo có tất cả là: 5 × ${bags} = ${5 * bags} (kg).`
        });
        const candies = rand(4, 9) * 2;
        questions.push({
          q: `Câu 7: Chia đều ${candies} cái kẹo cho 2 bạn. Hỏi mỗi bạn được mấy cái kẹo?`,
          opts: makeNumOpts(candies / 2, 1, ' cái'), ans: `${candies / 2} cái`,
          exp: `Mỗi bạn nhận được: ${candies} : 2 = ${candies / 2} (cái kẹo).`
        });
        const a8 = rand(320, 580), b8 = rand(110, 310);
        questions.push({
          q: `Câu 8: Tính: ${a8} + ${b8} = ?`,
          opts: makeNumOpts(a8 + b8, 10), ans: `${a8 + b8}`,
          exp: `Cộng các số có 3 chữ số: ${a8} + ${b8} = ${a8 + b8}.`
        });
        questions.push({
          q: `Câu 9: Đổi đơn vị đo độ dài: 1 km = ... m?`,
          opts: ['1000 m', '100 m', '10 m', '500 m'], ans: '1000 m',
          exp: `1 ki-lô-mét bằng 1000 mét (1 km = 1000 m).`
        });
        questions.push({
          q: `Câu 10: Khi kim dài chỉ vào số 6, kim ngắn nằm giữa số 8 và số 9 thì đồng hồ chỉ:`,
          opts: ['8 giờ 30 phút (8 giờ rưỡi)', '8 giờ 15 phút', '9 giờ 30 phút', '6 giờ 8 phút'], ans: '8 giờ 30 phút (8 giờ rưỡi)',
          exp: `Kim dài chỉ số 6 tương ứng với 30 phút (rưỡi). Vậy đồng hồ chỉ 8 giờ 30 phút.`
        });
      }
      return questions;
    }

    // --- LỚP 3 ---
    if (g === 3) {
      if (term === 'hk1') {
        const a1 = rand(6, 9), b1 = rand(6, 9);
        questions.push({
          q: `Câu 1: Kết quả của phép nhân ${a1} × ${b1} là:`,
          opts: makeNumOpts(a1 * b1, 3), ans: `${a1 * b1}`,
          exp: `Theo bảng nhân ${a1}: ${a1} × ${b1} = ${a1 * b1}.`
        });
        const num2 = rand(12, 25), k2 = rand(4, 7);
        questions.push({
          q: `Câu 2: Gấp số ${num2} lên ${k2} lần ta được số nào?`,
          opts: makeNumOpts(num2 * k2, 4), ans: `${num2 * k2}`,
          exp: `Muốn gấp một số lên nhiều lần, ta lấy số đó nhân với số lần: ${num2} × ${k2} = ${num2 * k2}.`
        });
        const k3 = rand(4, 8), q3 = rand(7, 15);
        questions.push({
          q: `Câu 3: Giảm số ${k3 * q3} đi ${k3} lần ta được:`,
          opts: makeNumOpts(q3, 2), ans: `${q3}`,
          exp: `Muốn giảm một số đi nhiều lần, ta lấy số đó chia cho số lần: ${k3 * q3} : ${k3} = ${q3}.`
        });
        const a4 = rand(20, 50), b4 = rand(6, 9), c4 = rand(4, 8);
        questions.push({
          q: `Câu 4: Giá trị của biểu thức ${a4} + ${b4} × ${c4} là:`,
          opts: makeNumOpts(a4 + b4 * c4, 4), ans: `${a4 + b4 * c4}`,
          exp: `Thực hiện phép nhân trước, cộng sau: ${b4} × ${c4} = ${b4 * c4}, sau đó ${a4} + ${b4 * c4} = ${a4 + b4 * c4}.`
        });
        const w5 = rand(6, 12), l5 = rand(14, 24);
        questions.push({
          q: `Câu 5: Một hình chữ nhật có chiều dài ${l5}cm và chiều rộng ${w5}cm. Chu vi hình chữ nhật đó là:`,
          opts: makeNumOpts((l5 + w5) * 2, 4, 'cm'), ans: `${(l5 + w5) * 2}cm`,
          exp: `Chu vi hình chữ nhật = (Dài + Rộng) × 2 = (${l5} + ${w5}) × 2 = ${(l5 + w5) * 2} (cm).`
        });
        const side6 = rand(7, 15);
        questions.push({
          q: `Câu 6: Chu vi của hình vuông có cạnh ${side6}cm là:`,
          opts: makeNumOpts(side6 * 4, 4, 'cm'), ans: `${side6 * 4}cm`,
          exp: `Chu vi hình vuông = Cạnh × 4 = ${side6} × 4 = ${side6 * 4} (cm).`
        });
        const div7 = rand(5, 8), quo7 = rand(6, 9), rem7 = rand(1, div7 - 1);
        const total7 = div7 * quo7 + rem7;
        questions.push({
          q: `Câu 7: Trong phép chia có dư ${total7} : ${div7}, thương và số dư lần lượt là:`,
          opts: [`Thương ${quo7}, dư ${rem7}`, `Thương ${quo7 + 1}, dư ${rem7}`, `Thương ${quo7}, dư ${rem7 + 1}`, `Thương ${rem7}, dư ${quo7}`],
          ans: `Thương ${quo7}, dư ${rem7}`,
          exp: `Vì ${div7} × ${quo7} + ${rem7} = ${total7} (với số dư ${rem7} < ${div7}) nên thương là ${quo7} và dư ${rem7}.`
        });
        const n8 = rand(3, 7) * 6;
        questions.push({
          q: `Câu 8: Đàn gà có ${n8} con, số vịt bằng 1/6 số gà. Hỏi có tất cả bao nhiêu con gà và vịt?`,
          opts: makeNumOpts(n8 + n8 / 6, 2, ' con'), ans: `${n8 + n8 / 6} con`,
          exp: `Số con vịt là: ${n8} : 6 = ${n8 / 6} (con). Tổng số gà và vịt là: ${n8} + ${n8 / 6} = ${n8 + n8 / 6} (con).`
        });
        questions.push({
          q: `Câu 9: Đổi đơn vị khối lượng: 1 kg = ... g?`,
          opts: ['1000 g', '100 g', '10 g', '500 g'], ans: '1000 g',
          exp: `1 ki-lô-gam bằng 1000 gam.`
        });
        questions.push({
          q: `Câu 10:Một hình vuông có chu vi là 36cm. Độ dài cạnh của hình vuông đó là:`,
          opts: makeNumOpts(9, 2, 'cm'), ans: '9cm',
          exp: `Cạnh hình vuông = Chu vi : 4 = 36 : 4 = 9 (cm).`
        });
      } else {
        // HK2 Lớp 3
        const l1 = rand(9, 16), w1 = rand(5, 8);
        questions.push({
          q: `Câu 1: Một hình chữ nhật có chiều dài ${l1}cm, chiều rộng ${w1}cm. Diện tích hình chữ nhật đó là:`,
          opts: makeNumOpts(l1 * w1, 5, ' cm²'), ans: `${l1 * w1} cm²`,
          exp: `Diện tích hình chữ nhật = Dài × Rộng = ${l1} × ${w1} = ${l1 * w1} (cm²).`
        });
        const s2 = rand(6, 12);
        questions.push({
          q: `Câu 2: Diện tích của hình vuông có cạnh ${s2}cm là:`,
          opts: makeNumOpts(s2 * s2, 4, ' cm²'), ans: `${s2 * s2} cm²`,
          exp: `Diện tích hình vuông = Cạnh × Cạnh = ${s2} × ${s2} = ${s2 * s2} (cm²).`
        });
        const boxes = 4, perBox = rand(6, 9), askBoxes = rand(7, 11);
        questions.push({
          q: `Câu 3 (Rút về đơn vị): Có ${boxes * perBox} cái bánh xếp đều vào ${boxes} hộp. Hỏi ${askBoxes} hộp như thế có bao nhiêu cái bánh?`,
          opts: makeNumOpts(perBox * askBoxes, 4, ' cái'), ans: `${perBox * askBoxes} cái`,
          exp: `1 hộp có: ${boxes * perBox} : ${boxes} = ${perBox} (cái). Vậy ${askBoxes} hộp có: ${perBox} × ${askBoxes} = ${perBox * askBoxes} (cái).`
        });
        const a4 = rand(21500, 48200), b4 = rand(12300, 31400);
        questions.push({
          q: `Câu 4: Kết quả của phép cộng ${a4} + ${b4} là:`,
          opts: makeNumOpts(a4 + b4, 100), ans: `${a4 + b4}`,
          exp: `Đặt tính cộng các số trong phạm vi 100.000: ${a4} + ${b4} = ${a4 + b4}.`
        });
        const a5 = rand(54000, 89000), b5 = rand(18000, 39000);
        questions.push({
          q: `Câu 5: Kết quả của phép trừ ${a5} - ${b5} là:`,
          opts: makeNumOpts(a5 - b5, 100), ans: `${a5 - b5}`,
          exp: `${a5} - ${b5} = ${a5 - b5}.`
        });
        const m6 = rand(1210, 2340), k6 = rand(3, 4);
        questions.push({
          q: `Câu 6: Tính tích: ${m6} × ${k6} = ?`,
          opts: makeNumOpts(m6 * k6, 10), ans: `${m6 * k6}`,
          exp: `Thực hiện nhân số có 4 chữ số với số có 1 chữ số: ${m6} × ${k6} = ${m6 * k6}.`
        });
        questions.push({
          q: `Câu 7: Số La Mã XIV biểu diễn số tự nhiên nào?`,
          opts: ['14', '16', '15', '19'], ans: '14',
          exp: `X là 10, IV là 4. Vậy XIV = 10 + 4 = 14.`
        });
        const r8 = rand(6, 15);
        questions.push({
          q: `Câu 8: Một hình tròn có bán kính R = ${r8}cm. Đường kính của hình tròn đó dài bao nhiêu?`,
          opts: makeNumOpts(r8 * 2, 2, 'cm'), ans: `${r8 * 2}cm`,
          exp: `Đường kính gấp 2 lần bán kính: d = ${r8} × 2 = ${r8 * 2} (cm).`
        });
        questions.push({
          q: `Câu 9: Làm tròn số 67 420 đến hàng nghìn ta được số nào?`,
          opts: ['67 000', '68 000', '67 400', '70 000'], ans: '67 000',
          exp: `Chữ số hàng trăm là 4 (< 5) nên khi làm tròn đến hàng nghìn ta giữ nguyên 67 000.`
        });
        questions.push({
          q: `Câu 10: Một hình vuông có diện tích bằng 64 cm². Chu vi của hình vuông đó là:`,
          opts: ['32 cm', '16 cm', '24 cm', '64 cm'], ans: '32 cm',
          exp: `Vì 8 × 8 = 64 nên cạnh hình vuông là 8cm. Chu vi hình vuông = 8 × 4 = 32 (cm).`
        });
      }
      return questions;
    }

    // --- LỚP 4 ---
    if (g === 4) {
      if (term === 'hk1') {
        const a1 = rand(12, 24) * 2, b1 = rand(15, 29) * 2, c1 = rand(10, 20) * 2;
        const avg1 = (a1 + b1 + c1) / 3;
        const n3 = a1 + b1 + c1 - (a1 + b1 + c1) % 3;
        const cAdj = n3 - a1 - b1;
        const trueAvg = (a1 + b1 + cAdj) / 3;
        questions.push({
          q: `Câu 1: Trung bình cộng của ba số ${a1}, ${b1} và ${cAdj} là:`,
          opts: makeNumOpts(trueAvg, 2), ans: `${trueAvg}`,
          exp: `Trung bình cộng = (${a1} + ${b1} + ${cAdj}) : 3 = ${a1 + b1 + cAdj} : 3 = ${trueAvg}.`
        });
        const big2 = rand(28, 52), small2 = rand(14, big2 - 4);
        const sum2 = big2 + small2, diff2 = big2 - small2;
        questions.push({
          q: `Câu 2 (Tổng - Hiệu): Tổng của hai số là ${sum2}, hiệu của hai số là ${diff2}. Số lớn là:`,
          opts: makeNumOpts(big2, 2), ans: `${big2}`,
          exp: `Áp dụng công thức: Số lớn = (Tổng + Hiệu) : 2 = (${sum2} + ${diff2}) : 2 = ${big2}.`
        });
        questions.push({
          q: `Câu 3: Trong cùng một bài toán ở Câu 2 (Tổng = ${sum2}, Hiệu = ${diff2}), số bé là:`,
          opts: makeNumOpts(small2, 2), ans: `${small2}`,
          exp: `Số bé = (Tổng - Hiệu) : 2 = (${sum2} - ${diff2}) : 2 = ${small2}.`
        });
        const tons = rand(3, 8), kg = rand(25, 85);
        questions.push({
          q: `Câu 4: Đổi đơn vị khối lượng: ${tons} tấn ${kg} kg = ... kg?`,
          opts: [`${tons * 1000 + kg} kg`, `${tons * 100 + kg} kg`, `${tons * 10 + kg} kg`, `${tons * 1000 + kg * 10} kg`],
          ans: `${tons * 1000 + kg} kg`,
          exp: `Vì 1 tấn = 1000 kg nên ${tons} tấn ${kg} kg = ${tons * 1000 + kg} kg.`
        });
        const m2 = rand(4, 9), dm2 = rand(12, 65);
        questions.push({
          q: `Câu 5: Đổi đơn vị diện tích: ${m2} m² ${dm2} dm² = ... dm²?`,
          opts: [`${m2 * 100 + dm2} dm²`, `${m2 * 10 + dm2} dm²`, `${m2 * 1000 + dm2} dm²`, `${m2 + dm2} dm²`],
          ans: `${m2 * 100 + dm2} dm²`,
          exp: `Vì 1 m² = 100 dm² nên ${m2} m² ${dm2} dm² = ${m2 * 100 + dm2} dm².`
        });
        questions.push({
          q: `Câu 6: Góc có số đo bằng 120° được gọi là góc gì?`,
          opts: ['Góc tù', 'Góc nhọn', 'Góc vuông', 'Góc bẹt'], ans: 'Góc tù',
          exp: `Góc lớn hơn 90° và nhỏ hơn 180° là góc tù.`
        });
        const k7 = rand(15, 35);
        questions.push({
          q: `Câu 7: Tính nhanh bằng tính chất phân phối: ${k7} × 64 + ${k7} × 36 = ?`,
          opts: makeNumOpts(k7 * 100, 100), ans: `${k7 * 100}`,
          exp: `${k7} × 64 + ${k7} × 36 = ${k7} × (64 + 36) = ${k7} × 100 = ${k7 * 100}.`
        });
        questions.push({
          q: `Câu 8: Năm 1428 (Lê Lợi lên ngôi Hoàng đế) thuộc thế kỉ thứ mấy?`,
          opts: ['Thế kỉ XV (15)', 'Thế kỉ XIV (14)', 'Thế kỉ XVI (16)', 'Thế kỉ XIII (13)'], ans: 'Thế kỉ XV (15)',
          exp: `Từ năm 1401 đến năm 1500 thuộc thế kỉ thứ 15 (XV).`
        });
        const p9 = rand(12, 24) * 4;
        const diff9 = 4;
        const half9 = p9 / 2;
        const l9 = (half9 + diff9) / 2, w9 = (half9 - diff9) / 2;
        questions.push({
          q: `Câu 9: Một mảnh đất hình chữ nhật có nửa chu vi là ${half9}m, chiều dài hơn chiều rộng ${diff9}m. Diện tích mảnh đất đó là:`,
          opts: makeNumOpts(l9 * w9, 8, ' m²'), ans: `${l9 * w9} m²`,
          exp: `Chiều dài = (${half9} + ${diff9}) : 2 = ${l9}m; Chiều rộng = ${w9}m. Diện tích = ${l9} × ${w9} = ${l9 * w9} (m²).`
        });
        questions.push({
          q: `Câu 10: Trong số 45 832 109, chữ số 8 thuộc hàng nào, lớp nào?`,
          opts: ['Hàng trăm nghìn, lớp nghìn', 'Hàng chục nghìn, lớp nghìn', 'Hàng triệu, lớp triệu', 'Hàng trăm, lớp đơn vị'],
          ans: 'Hàng trăm nghìn, lớp nghìn',
          exp: `Lớp nghìn gồm các chữ số 832, trong đó chữ số 8 đứng ở hàng trăm nghìn.`
        });
      } else {
        // HK2 Lớp 4 (Phân số, Hình bình hành, Hình thoi)
        const fFactor = rand(4, 9);
        questions.push({
          q: `Câu 1: Rút gọn phân số ${3 * fFactor}/${5 * fFactor} về phân số tối giản ta được:`,
          opts: ['3/5', '6/10', '2/5', '3/4'], ans: '3/5',
          exp: `Chia cả tử số và mẫu số cho ${fFactor}, ta được phân số tối giản 3/5.`
        });
        questions.push({
          q: `Câu 2: Kết quả của phép cộng hai phân số 2/5 + 3/10 là:`,
          opts: ['7/10', '5/15', '1/2', '9/10'], ans: '7/10',
          exp: `Quy đồng mẫu số: 2/5 = 4/10. Ta có 4/10 + 3/10 = 7/10.`
        });
        questions.push({
          q: `Câu 3: Kết quả của phép trừ phân số 5/6 - 1/3 là:`,
          opts: ['1/2', '4/3', '2/3', '1/6'], ans: '1/2',
          exp: `5/6 - 1/3 = 5/6 - 2/6 = 3/6 = 1/2.`
        });
        questions.push({
          q: `Câu 4: Kết quả rút gọn của phép nhân phân số (3/4) × (8/9) là:`,
          opts: ['2/3', '24/36', '1/3', '3/2'], ans: '2/3',
          exp: `(3 × 8) / (4 × 9) = 24 / 36 = 2/3.`
        });
        questions.push({
          q: `Câu 5: Kết quả của phép chia phân số (2/5) : (4/15) là:`,
          opts: ['3/2', '8/75', '2/3', '5/6'], ans: '3/2',
          exp: `(2/5) : (4/15) = (2/5) × (15/4) = 30/20 = 3/2.`
        });
        const total6 = rand(5, 9) * 7;
        const ans6 = (total6 * 3) / 7;
        questions.push({
          q: `Câu 6: Tìm 3/7 của ${total6} kg:`,
          opts: makeNumOpts(ans6, 3, ' kg'), ans: `${ans6} kg`,
          exp: `Muốn tìm 3/7 của ${total6}, ta lấy ${total6} × 3 : 7 = ${ans6} (kg).`
        });
        const base7 = rand(12, 20), h7 = rand(6, 11);
        questions.push({
          q: `Câu 7: Một hình bình hành có độ dài đáy ${base7}cm và chiều cao ${h7}cm. Diện tích hình bình hành đó là:`,
          opts: makeNumOpts(base7 * h7, 10, ' cm²'), ans: `${base7 * h7} cm²`,
          exp: `Diện tích hình bình hành = Đáy × Chiều cao = ${base7} × ${h7} = ${base7 * h7} (cm²).`
        });
        const d1 = rand(6, 12) * 2, d2 = rand(5, 10);
        questions.push({
          q: `Câu 8: Một hình thoi có độ dài hai đường chéo là ${d1}cm và ${d2}cm. Diện tích hình thoi đó là:`,
          opts: makeNumOpts((d1 * d2) / 2, 6, ' cm²'), ans: `${(d1 * d2) / 2} cm²`,
          exp: `Diện tích hình thoi = (Tích hai đường chéo) : 2 = (${d1} × ${d2}) : 2 = ${(d1 * d2) / 2} (cm²).`
        });
        const students9 = 40;
        questions.push({
          q: `Câu 9: Lớp 4A có ${students9} học sinh, trong đó số học sinh nữ chiếm 3/5 cả lớp. Hỏi lớp 4A có bao nhiêu học sinh NAM?`,
          opts: ['16 học sinh', '24 học sinh', '18 học sinh', '20 học sinh'], ans: '16 học sinh',
          exp: `Số học sinh nữ là: 40 × 3/5 = 24 (bạn). Số học sinh nam là: 40 - 24 = 16 (bạn).`
        });
        questions.push({
          q: `Câu 10: Trong các phân số 4/5, 5/4, 3/3, 7/9 — phân số nào LỚN HƠN 1?`,
          opts: ['5/4', '4/5', '3/3', '7/9'], ans: '5/4',
          exp: `Phân số có tử số lớn hơn mẫu số thì lớn hơn 1. Vì 5 > 4 nên 5/4 > 1.`
        });
      }
      return questions;
    }

    // --- LỚP 5 (HK1, HK2 & 6 CHUYÊN ĐỀ THI VÀO LỚP 6 CHẤT LƯỢNG CAO TỪ GOOGLE DRIVE) ---
    if (g === 5) {
      if (term === 'hk1') {
        questions.push({
          q: `Câu 1: Số thập phân gồm 25 đơn vị, 4 phần mười và 8 phần nghìn được viết là:`,
          opts: ['25,408', '25,48', '25,048', '25,480'], ans: '25,408',
          exp: `Hàng phần mười là 4, hàng phần trăm là 0, hàng phần nghìn là 8 ⇒ 25,408.`
        });
        questions.push({
          q: `Câu 2: Kết quả của phép nhân nhẩm 34,56 × 100 là:`,
          opts: ['3456', '345,6', '3,456', '34560'], ans: '3456',
          exp: `Khi nhân một số thập phân với 100, ta dịch dấu phẩy sang bên phải 2 chữ số: 34,56 × 100 = 3456.`
        });
        questions.push({
          q: `Câu 3: Đổi đơn vị diện tích: 5 ha 24 m² = ... m²?`,
          opts: ['50 024 m²', '5 024 m²', '52 400 m²', '500 024 m²'], ans: '50 024 m²',
          exp: `Vì 1 ha = 10 000 m² nên 5 ha 24 m² = 50 000 + 24 = 50 024 m².`
        });
        questions.push({
          q: `Câu 4: Tỉ số phần trăm của 18 và 40 là:`,
          opts: ['45%', '40%', '42%', '36%'], ans: '45%',
          exp: `Ta lấy 18 : 40 = 0,45 = 45%.`
        });
        const price5 = 300, disc5 = 15;
        questions.push({
          q: `Câu 5: Một chiếc cặp sách giá ${price5}.000đ được giảm giá ${disc5}%. Hỏi sau khi giảm, giá chiếc cặp là bao nhiêu?`,
          opts: ['255.000đ', '245.000đ', '265.000đ', '270.000đ'], ans: '255.000đ',
          exp: `Số tiền được giảm: 300.000 × 15% = 45.000đ. Giá sau khi giảm: 300.000 - 45.000 = 255.000đ.`
        });
        const b6 = 16, h6 = 9;
        questions.push({
          q: `Câu 6: Một hình tam giác có độ dài đáy ${b6}cm và chiều cao ${h6}cm. Diện tích hình tam giác đó là:`,
          opts: makeNumOpts((b6 * h6) / 2, 6, ' cm²'), ans: `${(b6 * h6) / 2} cm²`,
          exp: `S = (Đáy × Chiều cao) : 2 = (${b6} × ${h6}) : 2 = ${(b6 * h6) / 2} (cm²).`
        });
        questions.push({
          q: `Câu 7: Một hình thang có đáy lớn 18cm, đáy bé 12cm và chiều cao 8cm. Diện tích hình thang đó là:`,
          opts: ['120 cm²', '240 cm²', '100 cm²', '140 cm²'], ans: '120 cm²',
          exp: `S = ((18 + 12) × 8) : 2 = (30 × 8) : 2 = 120 (cm²).`
        });
        questions.push({
          q: `Câu 8: Tìm x, biết: x × 2,5 = 15`,
          opts: ['6', '5', '7,5', '37,5'], ans: '6',
          exp: `x = 15 : 2,5 = 6.`
        });
        questions.push({
          q: `Câu 9: Tính nhanh: 12,5 × 4,8 + 12,5 × 5,2 = ?`,
          opts: ['125', '12,5', '100', '150'], ans: '125',
          exp: `12,5 × (4,8 + 5,2) = 12,5 × 10 = 125.`
        });
        questions.push({
          q: `Câu 10: Biết 25% của một số là 45. Số đó là:`,
          opts: ['180', '160', '150', '200'], ans: '180',
          exp: `Muốn tìm một số khi biết 25% của nó là 45, ta lấy 45 : 25 × 100 = 180.`
        });
        return questions;
      }

      if (term === 'hk2') {
        questions.push({
          q: `Câu 1: Chu vi của hình tròn có bán kính r = 5cm (lấy π = 3,14) là:`,
          opts: ['31,4 cm', '78,5 cm', '15,7 cm', '62,8 cm'], ans: '31,4 cm',
          exp: `Chu vi hình tròn C = 2 × r × 3,14 = 2 × 5 × 3,14 = 31,4 (cm).`
        });
        questions.push({
          q: `Câu 2: Diện tích của hình tròn có đường kính d = 10cm (lấy π = 3,14) là:`,
          opts: ['78,5 cm²', '314 cm²', '31,4 cm²', '157 cm²'], ans: '78,5 cm²',
          exp: `Bán kính r = 10 : 2 = 5cm. Diện tích S = 5 × 5 × 3,14 = 78,5 (cm²).`
        });
        questions.push({
          q: `Câu 3: Một hình lập phương có cạnh 4cm. Thể tích của hình lập phương đó là:`,
          opts: ['64 cm³', '96 cm³', '48 cm³', '16 cm³'], ans: '64 cm³',
          exp: `Thể tích hình lập phương V = a × a × a = 4 × 4 × 4 = 64 (cm³).`
        });
        questions.push({
          q: `Câu 4: Diện tích toàn phần của hình lập phương có cạnh 5cm là:`,
          opts: ['150 cm²', '100 cm²', '125 cm²', '25 cm²'], ans: '150 cm²',
          exp: `S_toàn_phần = (5 × 5) × 6 = 25 × 6 = 150 (cm²).`
        });
        questions.push({
          q: `Câu 5: Một hình hộp chữ nhật có chiều dài 8dm, chiều rộng 5dm, chiều cao 4dm. Thể tích của hình hộp đó là:`,
          opts: ['160 dm³', '104 dm³', '184 dm³', '80 dm³'], ans: '160 dm³',
          exp: `Thể tích hình hộp chữ nhật V = a × b × c = 8 × 5 × 4 = 160 (dm³).`
        });
        questions.push({
          q: `Câu 6: Đổi đơn vị thời gian: 2 giờ 15 phút = ... giờ (viết dưới dạng số thập phân)?`,
          opts: ['2,25 giờ', '2,15 giờ', '2,5 giờ', '2,75 giờ'], ans: '2,25 giờ',
          exp: `Vì 15 phút = 15/60 giờ = 0,25 giờ nên 2 giờ 15 phút = 2,25 giờ.`
        });
        questions.push({
          q: `Câu 7 (Toán chuyển động): Một ô tô đi quãng đường 135 km hết 2,5 giờ. Vận tốc của ô tô là:`,
          opts: ['54 km/giờ', '50 km/giờ', '52 km/giờ', '60 km/giờ'], ans: '54 km/giờ',
          exp: `Vận tốc v = s : t = 135 : 2,5 = 54 (km/giờ).`
        });
        questions.push({
          q: `Câu 8: Một người đi xe máy với vận tốc 40 km/giờ trong 1 giờ 30 phút. Quãng đường người đó đi được là:`,
          opts: ['60 km', '52 km', '70 km', '80 km'], ans: '60 km',
          exp: `Đổi 1 giờ 30 phút = 1,5 giờ. Quãng đường s = 40 × 1,5 = 60 (km).`
        });
        questions.push({
          q: `Câu 9: Hai tỉnh A và B cách nhau 90 km. Cùng lúc 7 giờ sáng, một xe máy đi từ A với vận tốc 38 km/giờ và một ô tô đi từ B ngược chiều về A với vận tốc 52 km/giờ. Hai xe gặp nhau lúc mấy giờ?`,
          opts: ['8 giờ sáng', '8 giờ 30 phút', '7 giờ 45 phút', '9 giờ sáng'], ans: '8 giờ sáng',
          exp: `Tổng vận tốc hai xe = 38 + 52 = 90 km/giờ. Thời gian đi để gặp nhau = 90 : 90 = 1 giờ. Vậy hai xe gặp nhau lúc 7 + 1 = 8 giờ sáng.`
        });
        questions.push({
          q: `Câu 10: Một bể cá dạng hình hộp chữ nhật có các kích thước trong lòng bể là: dài 1,2m; rộng 0,8m; cao 1m. Hiện 75% thể tích bể đang có nước. Hỏi trong bể có bao nhiêu lít nước (1 dm³ = 1 lít)?`,
          opts: ['720 lít', '960 lít', '640 lít', '800 lít'], ans: '720 lít',
          exp: `Thể tích bể V = 1,2 × 0,8 × 1 = 0,96 m³ = 960 dm³ (lít). Lượng nước trong bể = 960 × 75% = 720 (lít).`
        });
        return questions;
      }

      // --- CÁC CHUYÊN ĐỀ THI VÀO LỚP 6 CHẤT LƯỢNG CAO (TỪ KHO GOOGLE DRIVE) ---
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
          { q: 'Câu 5 (Chia hết): Tìm chữ số a và b để số 4a5b chia hết cho cả 2, 5 và 9:', opts: ['a = 9, b = 0', 'a = 0, b = 5', 'a = 8, b = 0', 'a = 4, b = 5'], ans: 'a = 9, b = 0', exp: 'Chia hết cho cả 2 và 5 nên b = 0. Để 4a50 chia hết cho 9 thì 4 + a + 5 + 0 = 9 + a chia hết cho 9 ⇒ a = 9 (hoặc a = 0; trong đáp án có a = 9, b = 0).' },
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
          { q: 'Câu 3: Cho hình thang ABCD có đáy bé AB = 1/2 đáy lớn CD. Hai đường chéo AC và BD cắt nhau tại O. Biết diện tích tam giác AOB bằng 8 cm². Diện tích tam giác DOC là:', opts: ['32 cm²', '16 cm²', '24 cm²', '64 cm²'], ans: '32 cm²', exp: 'Vì AB = 1/2 CD nên S_ABC = 1/2 S_ADC ⇒ Đường cao từ B xuống AC bằng 1/2 đường cao từ D xuống AC ⇒ OA = 1/2 OC. Suy ra S_AOD = S_BOC = 2 × 8 = 16 cm², và S_DOC = 2 × S_AOD = 32 cm².' },
          { q: 'Câu 4: Với hình thang ABCD ở Câu 3 (S_AOB = 8 cm², AB = 1/2 CD), diện tích cả hình thang ABCD là:', opts: ['72 cm²', '64 cm²', '48 cm²', '80 cm²'], ans: '72 cm²', exp: 'S_ABCD = S_AOB + S_AOD + S_BOC + S_DOC = 8 + 16 + 16 + 32 = 72 (cm²).' },
          { q: 'Câu 5: Một hình vuông ABCD có cạnh 10cm. Người ta vẽ một hình tròn nội tiếp vừa khít bên trong hình vuông đó. Diện tích phần nằm trong hình vuông nhưng nằm ngoài hình tròn là (lấy π = 3,14):', opts: ['21,5 cm²', '78,5 cm²', '25,5 cm²', '18,5 cm²'], ans: '21,5 cm²', exp: 'S_vuông = 10 × 10 = 100 cm². Hình tròn có đường kính 10cm ⇒ bán kính r = 5cm ⇒ S_tròn = 5 × 5 × 3,14 = 78,5 cm². Phần còn lại = 100 - 78,5 = 21,5 (cm²).' },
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

    // --- LỚP 6 ĐẾN LỚP 9 (TỔNG HỢP HK1, HK2 & THI CUỐI CẤP) ---
    if (g === 6) {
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

    if (g === 7) {
      return [
        { q: 'Câu 1: Kết quả của phép tính lũy thừa (1/2)³ × 2⁵ là:', opts: ['4', '2', '8', '16'], ans: '4', exp: '(1/8) × 32 = 4 (hoặc 2⁻³ × 2⁵ = 2² = 4).' },
        { q: 'Câu 2: Tìm x trong tỉ lệ thức x / 6 = 10 / 15:', opts: ['x = 4', 'x = 5', 'x = 9', 'x = 3'], ans: 'x = 4', exp: 'x = (6 × 10) : 15 = 60 : 15 = 4.' },
        { q: 'Câu 3: Tìm hai số x, y biết x/3 = y/5 và x + y = 32:', opts: ['x = 12; y = 20', 'x = 15; y = 17', 'x = 9; y = 23', 'x = 6; y = 10'], ans: 'x = 12; y = 20', exp: 'Áp dụng tính chất dãy tỉ số bằng nhau: x/3 = y/5 = (x+y)/(3+5) = 32/8 = 4 ⇒ x = 12, y = 20.' },
        { q: 'Câu 4: Giá trị của √81 - √25 bằng:', opts: ['4', '56', '14', '6'], ans: '4', exp: '√81 - √25 = 9 - 5 = 4.' },
        { q: 'Câu 5: Cho tam giác ABC có góc A = 50°, góc B = 65°. Số đo góc C là:', opts: ['65°', '75°', '55°', '60°'], ans: '65°', exp: 'Tổng 3 góc trong một tam giác bằng 180° ⇒ Góc C = 180° - (50° + 65°) = 65°.' },
        { q: 'Câu 6: Thu gọn đa thức P(x) = 3x² - 5x + 2 + x² + 5x - 6 ta được:', opts: ['4x² - 4', '4x² - 10x - 4', '2x² - 4', '4x² + 4'], ans: '4x² - 4', exp: '(3x² + x²) + (-5x + 5x) + (2 - 6) = 4x² - 4.' },
        { q: 'Câu 7: Nghiệm của đa thức F(x) = 2x - 8 là:', opts: ['x = 4', 'x = -4', 'x = 2', 'x = 8'], ans: 'x = 4', exp: 'Cho 2x - 8 = 0 ⇒ 2x = 8 ⇒ x = 4.' },
        { q: 'Câu 8: Hai góc đối đỉnh có tính chất nào sau đây?', opts: ['Bằng nhau', 'Bù nhau (tổng 180°)', 'Phụ nhau (tổng 90°)', 'Không bằng nhau'], ans: 'Bằng nhau', exp: 'Định lý: Hai góc đối đỉnh thì bằng nhau.' },
        { q: 'Câu 9: Gieo một con xúc xắc cân đối 6 mặt. Xác suất để gieo được mặt có số chấm là số nguyên tố (2, 3, 5) là:', opts: ['1/2', '1/3', '2/3', '1/6'], ans: '1/2', exp: 'Có 3 kết quả thuận lợi {2, 3, 5} trong 6 kết quả ⇒ P = 3/6 = 1/2.' },
        { q: 'Câu 10: Giao điểm của ba đường trung tuyến trong một tam giác được gọi là:', opts: ['Trọng tâm', 'Trực tâm', 'Tâm đường tròn ngoại tiếp', 'Tâm đường tròn nội tiếp'], ans: 'Trọng tâm', exp: 'Giao điểm 3 đường trung tuyến là Trọng tâm của tam giác.' }
      ];
    }

    if (g === 8) {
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

    // LỚP 9 (HK1, HK2 & TUYỂN SINH VÀO LỚP 10)
    return [
      { q: 'Câu 1: Điều kiện xác định của căn thức √(2x - 6) là:', opts: ['x ≥ 3', 'x > 3', 'x ≤ 3', 'x ≠ 3'], ans: 'x ≥ 3', exp: 'Biểu thức dưới dấu căn không âm: 2x - 6 ≥ 0 ⇔ x ≥ 3.' },
      { q: 'Câu 2: Rút gọn biểu thức A = √27 + √12 - √75 ta được:', opts: ['0', '√3', '2√3', '-√3'], ans: '0', exp: '√27 + √12 - √75 = 3√3 + 2√3 - 5√3 = 0.' },
      { q: 'Câu 3: Nghiệm của hệ phương trình { x + y = 7 ; 2x - y = 2 } là:', opts: ['(x; y) = (3; 4)', '(x; y) = (4; 3)', '(x; y) = (2; 5)', '(x; y) = (5; 2)'], ans: '(x; y) = (3; 4)', exp: 'Cộng hai vế: 3x = 9 ⇒ x = 3. Thay vào phương trình đầu: y = 7 - 3 = 4.' },
      { q: 'Câu 4: Cho Parabol (P): y = 2x². Điểm nào sau đây thuộc Parabol (P)?', opts: ['M(2; 8)', 'N(2; 4)', 'P(-2; -8)', 'Q(1; 4)'], ans: 'M(2; 8)', exp: 'Thay x = 2 vào y = 2x² ta được y = 2 × 2² = 8 ⇒ M(2; 8) thuộc (P).' },
      { q: 'Câu 5: Phương trình bậc hai x² - 5x + 6 = 0 có hai nghiệm là:', opts: ['x₁ = 2; x₂ = 3', 'x₁ = -2; x₂ = -3', 'x₁ = 1; x₂ = 6', 'x₁ = -1; x₂ = -6'], ans: 'x₁ = 2; x₂ = 3', exp: 'Ta có Δ = (-5)² - 4·1·6 = 1 > 0 ⇒ x₁ = 2, x₂ = 3.' },
      { q: 'Câu 6 (Định lý Vi-ét): Gọi x₁, x₂ là hai nghiệm của phương trình x² - 6x + 7 = 0. Giá trị của biểu thức S = x₁² + x₂² bằng:', opts: ['22', '36', '29', '50'], ans: '22', exp: 'Theo Vi-ét: x₁ + x₂ = 6; x₁x₂ = 7. Vậy x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂ = 6² - 2×7 = 22.' },
      { q: 'Câu 7 (Lượng giác): Cho tam giác ABC vuông tại A, biết AB = 6cm, AC = 8cm. Giá trị của sin(C) bằng:', opts: ['3/5 (0,6)', '4/5 (0,8)', '3/4 (0,75)', '4/3'], ans: '3/5 (0,6)', exp: 'Cạnh huyền BC = √(6² + 8²) = 10cm. sin(C) = Đối / Huyền = AB / BC = 6/10 = 3/5.' },
      { q: 'Câu 8 (Hình học Đường tròn): Trong một đường tròn, góc nội tiếp chắn nửa đường tròn có số đo bằng:', opts: ['90°', '180°', '60°', '45°'], ans: '90°', exp: 'Góc nội tiếp chắn nửa đường tròn là góc vuông (bằng 90°).' },
      { q: 'Câu 9: Một tứ giác ABCD nội tiếp đường tròn có góc A = 75°. Số đo của góc C đối diện với góc A là:', opts: ['105°', '75°', '115°', '95°'], ans: '105°', exp: 'Trong tứ giác nội tiếp, tổng hai góc đối diện bằng 180° ⇒ Góc C = 180° - 75° = 105°.' },
      { q: 'Câu 10: Thể tích của một hình trụ có bán kính đáy r = 3cm và chiều cao h = 10cm là:', opts: ['90π cm³', '30π cm³', '60π cm³', '120π cm³'], ans: '90π cm³', exp: 'V = π · r² · h = π · 3² · 10 = 90π (cm³).' }
    ];
  }

  // ============================================================================
  // 4. GIAO DIỆN RENDER PHÒNG THI ẢO & KHO ĐỀ THI TRONG GRADE ENGINE
  // ============================================================================
  let examTimer = null;

  function renderExamHub(grade, containerId, launchFireworksFn) {
    const box = document.getElementById(containerId);
    if (!box) return;
    if (examTimer) { clearInterval(examTimer); examTimer = null; }

    const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';
    const g = Number(grade);
    const catalog = getExamCatalog(g);
    const pdfResources = EXAM_PDF_RESOURCES[g] || [];
    const hasFinalTab = catalog.some(e => e.term === 'final');

    const urlTerm = new URLSearchParams(window.location.search).get('term');
    let activeFilter = (urlTerm && ['hk1', 'hk2', 'final', 'all'].includes(urlTerm)) ? urlTerm : 'all';

    const scoreStoreKey = `mathpro_g${g}_exam_scores`;
    let savedExamScores = JSON.parse(localStorage.getItem(scoreStoreKey) || '{}');

    function isExamUnlocked(exam) {
      if (window.MathProVIP?.isVipUser) return true;
      if (window.MathProVIP?.isTrialUser) return Boolean(exam.freeTrial);
      return Boolean(exam.freeGuest);
    }

    // Tiêm CSS cho Exam Hub (nếu chưa có)
    if (!document.getElementById('mp-exam-hub-css')) {
      const st = document.createElement('style');
      st.id = 'mp-exam-hub-css';
      st.textContent = `
        .exam-subtabs { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:20px; }
        .exam-subtab {
          padding:10px 18px; border-radius:999px; border:1.5px solid #cbd5e1;
          background:#fff; color:#475569; font-weight:700; font-size:14px; cursor:pointer; transition:0.2s;
        }
        .exam-subtab.active {
          background:#059669; color:#fff; border-color:#059669;
          box-shadow:0 4px 12px rgba(5,150,105,0.22);
        }
        .exam-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(310px, 1fr)); gap:18px; margin-bottom:28px; }
        .exam-card {
          background:#fff; border:1.5px solid #e2e8f0; border-radius:18px; padding:20px;
          display:flex; flex-direction:column; justify-content:space-between; gap:14px;
          box-shadow:0 4px 14px rgba(15,23,42,0.04); transition:transform 0.2s, box-shadow 0.2s; position:relative;
        }
        .exam-card:hover { transform:translateY(-3px); box-shadow:0 12px 24px rgba(15,23,42,0.08); }
        .exam-card.clc { border:2px solid #f59e0b; background:linear-gradient(180deg, #fffbeb 0%, #ffffff 35%); }
        .exam-badge-row { display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; }
        .exam-term-pill {
          font-size:11.5px; font-weight:800; padding:4px 10px; border-radius:999px;
          text-transform:uppercase; letter-spacing:0.4px;
        }
        .exam-term-pill.hk1 { background:#dbeafe; color:#1d4ed8; }
        .exam-term-pill.hk2 { background:#dcfce7; color:#15803d; }
        .exam-term-pill.final { background:#fef3c7; color:#b45309; border:1px solid #f59e0b; }
        .exam-actions { display:flex; gap:8px; flex-wrap:wrap; }
        .exam-btn-start {
          flex:1; padding:11px 14px; border:none; border-radius:12px;
          background:#059669; color:#fff; font-weight:700; font-size:14px; cursor:pointer; transition:0.2s;
        }
        .exam-btn-start:hover { opacity:0.92; }
        .exam-btn-pdf {
          padding:11px 13px; border:1.5px solid #cbd5e1; border-radius:12px;
          background:#f8fafc; color:#0284c7; font-weight:700; font-size:13px;
          text-decoration:none; display:inline-flex; align-items:center; gap:5px;
        }
        .exam-btn-pdf:hover { background:#e0f2fe; border-color:#0284c7; }
        .pdf-vault-box {
          background:#fff; border:1.5px solid #cbd5e1; border-radius:18px; padding:22px; margin-top:10px;
        }
        .pdf-list { display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:12px; margin-top:14px; }
        .pdf-item {
          display:flex; justify-content:space-between; align-items:center; gap:12px;
          padding:12px 14px; border-radius:12px; border:1px solid #e2e8f0; background:#f8fafc;
          text-decoration:none; color:#0f172a; transition:0.15s;
        }
        .pdf-item:hover { border-color:#0284c7; background:#f0f9ff; }
        /* Giao diện phòng thi */
        .exam-room { background:#fff; border:1.5px solid #e2e8f0; border-radius:20px; padding:24px; max-width:860px; margin:0 auto; }
        .exam-room-top {
          display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;
          padding-bottom:14px; border-bottom:1.5px solid #f1f5f9; margin-bottom:18px;
        }
        .exam-timer-pill {
          background:#fef2f2; color:#dc2626; border:1.5px solid #fecaca;
          padding:6px 14px; border-radius:999px; font-weight:800; font-size:15px;
        }
        .exam-q-dots { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px; }
        .exam-q-dot {
          width:36px; height:36px; border-radius:10px; border:1.5px solid #cbd5e1;
          background:#f8fafc; font-weight:700; cursor:pointer; display:grid; place-items:center;
        }
        .exam-q-dot.active { border-color:#059669; background:#ecfdf5; color:#059669; font-weight:800; }
        .exam-q-dot.done { background:#059669; color:#fff; border-color:#059669; }
        .exam-opt-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin:18px 0; }
        .exam-opt-choice {
          padding:14px 16px; border-radius:14px; border:2px solid #cbd5e1; background:#fff;
          font-size:16px; font-weight:700; text-align:left; cursor:pointer; transition:0.15s;
        }
        .exam-opt-choice:hover { border-color:#059669; background:#f0fdf4; }
        .exam-opt-choice.selected { border-color:#059669; background:#dcfce7; color:#065f46; }
        @media (max-width: 640px) { .exam-opt-grid { grid-template-columns:1fr; } }
      `;
      document.head.appendChild(st);
    }

    function renderCatalogView() {
      if (examTimer) { clearInterval(examTimer); examTimer = null; }
      const filtered = activeFilter === 'all' ? catalog : catalog.filter(e => e.term === activeFilter);
      const finalLabel = g === 5
        ? (isEn ? '🏆 Grade 6 Entrance (CLC)' : '🏆 Thi vào Lớp 6 Chất lượng cao')
        : g === 9
          ? (isEn ? '🎓 Grade 10 Entrance' : '🎓 Tuyển sinh vào Lớp 10')
          : (isEn ? '🏆 Final / Honors' : '🏆 Đề Cuối cấp & HSG');

      const pdfSectionHtml = pdfResources.length ? `
        <div class="pdf-vault-box">
          <h3 style="margin:0 0 6px; font-size:17px; color:#0f172a;">
            📂 ${isEn ? `Official Reference Exam PDFs & Drive (Grade ${g})` : `Kho Đề Thi PDF Gốc & Tài Liệu Tham Khảo (Lớp ${g})`}
          </h3>
          <p style="margin:0; font-size:13.5px; color:#64748b;">
            ${isEn ? 'Click to view or download original PDF exam sets from Scribd, VietJack & Google Drive.' : 'Bấm để xem hoặc tải về bộ đề PDF gốc từ Kết nối tri thức, Cánh diều, VietJack & Google Drive.'}
          </p>
          <div class="pdf-list">
            ${pdfResources.map(p => `
              <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="pdf-item">
                <div>
                  <div style="font-weight:700; font-size:14px; line-height:1.4;">📄 ${p.title}</div>
                  <div style="font-size:12px; color:#64748b; margin-top:3px;">${p.source} • <strong style="color:#0284c7;">${p.badge}</strong></div>
                </div>
                <span style="color:#0284c7; font-weight:800; font-size:18px;">↗</span>
              </a>
            `).join('')}
          </div>
        </div>
      ` : '';

      box.innerHTML = `
        <div class="exam-subtabs">
          <button class="exam-subtab ${activeFilter === 'all' ? 'active' : ''}" data-filter="all">
            ${isEn ? '📚 All Exams' : '📚 Tất cả đề thi'} (${catalog.length})
          </button>
          <button class="exam-subtab ${activeFilter === 'hk1' ? 'active' : ''}" data-filter="hk1">
            📘 ${isEn ? 'Semester 1 (HK1)' : 'Đề thi Học kì 1'}
          </button>
          <button class="exam-subtab ${activeFilter === 'hk2' ? 'active' : ''}" data-filter="hk2">
            📗 ${isEn ? 'Semester 2 (HK2)' : 'Đề thi Học kì 2'}
          </button>
          ${hasFinalTab ? `
            <button class="exam-subtab ${activeFilter === 'final' ? 'active' : ''}" data-filter="final">
              ${finalLabel}
            </button>` : ''}
        </div>

        <div class="exam-grid">
          ${filtered.map(ex => {
            const unlocked = isExamUnlocked(ex);
            const best = savedExamScores[ex.id];
            const termLabel = ex.term === 'hk1'
              ? (isEn ? 'Semester 1' : 'Học kì 1')
              : ex.term === 'hk2'
                ? (isEn ? 'Semester 2' : 'Học kì 2')
                : (g === 5 ? (isEn ? 'Grade 6 CLC' : 'Ôn vào Lớp 6 CLC') : (isEn ? 'Final Exam' : 'Đề Cuối cấp'));

            let rightBadge = '';
            if (!unlocked) rightBadge = `<span style="background:#f59e0b;color:#fff;font-size:11.5px;font-weight:800;padding:3px 10px;border-radius:999px;">🔒 VIP</span>`;
            else if (best !== undefined) rightBadge = `<span style="background:#dcfce7;color:#166534;font-size:12px;font-weight:800;padding:3px 10px;border-radius:999px;">🏆 ${best}/10đ</span>`;
            else if (window.MathProVIP?.isTrialUser && !ex.freeGuest) rightBadge = `<span style="background:#e0f2fe;color:#0284c7;font-size:11.5px;font-weight:800;padding:3px 10px;border-radius:999px;">🔓 Học thử</span>`;
            else rightBadge = `<span style="background:#d1fae5;color:#065f46;font-size:11.5px;font-weight:800;padding:3px 10px;border-radius:999px;">${isEn ? 'Free' : 'Miễn phí'}</span>`;

            return `
              <div class="exam-card ${ex.term === 'final' ? 'clc' : ''} ${!unlocked ? 'vip-locked-card' : ''}">
                <div>
                  <div class="exam-badge-row" style="margin-bottom:10px;">
                    <span class="exam-term-pill ${ex.term}">${termLabel}</span>
                    ${rightBadge}
                  </div>
                  <h3 style="margin:0 0 8px; font-size:16.5px; line-height:1.4; color:#0f172a;">
                    ${isEn ? ex.titleEn : ex.title}
                  </h3>
                  <p style="margin:0 0 10px; font-size:13.5px; color:#475569; line-height:1.5;">
                    📌 <strong>${isEn ? 'Topics:' : 'Trọng tâm:'}</strong> ${ex.topics}
                  </p>
                  <div style="font-size:12.5px; color:#64748b; font-weight:600;">
                    ⏱ ${ex.durationMin} ${isEn ? 'mins' : 'phút'} &nbsp;•&nbsp; 📝 ${ex.questionCount} ${isEn ? 'questions (10-pt scale)' : 'câu hỏi (Thang điểm 10)'}
                  </div>
                </div>
                <div class="exam-actions">
                  <button class="exam-btn-start" style="${!unlocked ? 'background:#f59e0b;' : ''}" data-exam-id="${ex.id}">
                    ${!unlocked
                      ? (isEn ? '🔒 Unlock VIP to Take Exam' : '🔒 Mở khóa VIP để làm đề')
                      : (best !== undefined ? (isEn ? '🔄 Retake Exam' : '🔄 Làm lại đề này') : (isEn ? '▶️ Start Exam' : '▶️ Bắt đầu làm bài'))}
                  </button>
                  ${ex.pdfUrl ? `
                    <a href="${ex.pdfUrl}" target="_blank" rel="noopener noreferrer" class="exam-btn-pdf" title="Xem đề PDF gốc">
                      📄 PDF
                    </a>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        ${pdfSectionHtml}
      `;

      box.querySelectorAll('.exam-subtab').forEach(btn => {
        btn.onclick = () => {
          activeFilter = btn.dataset.filter;
          renderCatalogView();
        };
      });

      box.querySelectorAll('.exam-btn-start').forEach(btn => {
        btn.onclick = () => {
          const ex = catalog.find(item => item.id === btn.dataset.examId);
          if (!ex) return;
          if (!isExamUnlocked(ex)) {
            window.MathProVIP?.openVipModal();
            return;
          }
          startInteractiveExam(ex);
        };
      });
    }

    function startInteractiveExam(examObj) {
      const questions = generateExamQuestions(g, examObj);
      const userAnswers = new Array(questions.length).fill(null);
      let currentIdx = 0;
      let remainingSec = (examObj.durationMin || 25) * 60;

      function formatTime(sec) {
        const m = String(Math.floor(sec / 60)).padStart(2, '0');
        const s = String(sec % 60).padStart(2, '0');
        return `${m}:${s}`;
      }

      function renderCurrentQuestion() {
        const qItem = questions[currentIdx];
        const answeredCount = userAnswers.filter(a => a !== null).length;

        box.innerHTML = `
          <div class="exam-room">
            <div class="exam-room-top">
              <div>
                <button type="button" id="exam-exit-btn" style="border:1px solid #cbd5e1;background:#f8fafc;padding:6px 12px;border-radius:8px;cursor:pointer;font-weight:700;margin-bottom:6px;">
                  ⬅ ${isEn ? 'Back to Exam List' : 'Quay lại danh sách đề'}
                </button>
                <h3 style="margin:0; font-size:18px; color:#0f172a;">${isEn ? examObj.titleEn : examObj.title}</h3>
              </div>
              <div class="exam-timer-pill" id="exam-timer-display">⏳ ${formatTime(remainingSec)}</div>
            </div>

            <div class="exam-q-dots">
              ${questions.map((_, idx) => `
                <button type="button" class="exam-q-dot ${idx === currentIdx ? 'active' : ''} ${userAnswers[idx] !== null ? 'done' : ''}" data-qidx="${idx}">
                  ${idx + 1}
                </button>
              `).join('')}
            </div>

            <div style="background:#f8fafc; border:1.5px solid #e2e8f0; border-radius:16px; padding:20px; margin-bottom:16px;">
              <div style="font-size:13px; font-weight:700; color:#059669; margin-bottom:6px;">
                ${isEn ? `Question ${currentIdx + 1} of ${questions.length}` : `Câu hỏi ${currentIdx + 1} / ${questions.length}`}
                (${isEn ? `Answered ${answeredCount}/${questions.length}` : `Đã làm ${answeredCount}/${questions.length} câu`})
              </div>
              <div style="font-size:19px; font-weight:800; color:#0f172a; line-height:1.5;">
                ${qItem.q}
              </div>
              <div class="exam-opt-grid">
                ${qItem.opts.map((opt, oIdx) => {
                  const prefix = ['A', 'B', 'C', 'D'][oIdx] || '';
                  const isSel = userAnswers[currentIdx] === opt;
                  return `
                    <button type="button" class="exam-opt-choice ${isSel ? 'selected' : ''}" data-opt="${String(opt).replace(/"/g, '&quot;')}">
                      <span style="color:#059669; margin-right:6px;">${prefix}.</span> ${opt}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <div style="display:flex; gap:8px;">
                <button type="button" class="exam-subtab" id="exam-prev-btn" ${currentIdx === 0 ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
                  ← ${isEn ? 'Previous' : 'Câu trước'}
                </button>
                <button type="button" class="exam-subtab" id="exam-next-btn" ${currentIdx === questions.length - 1 ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
                  ${isEn ? 'Next' : 'Câu tiếp'} →
                </button>
              </div>
              <button type="button" class="exam-btn-start" id="exam-submit-btn" style="flex:0 0 auto; padding:11px 24px; background:#0284c7;">
                ✅ ${isEn ? 'Submit Exam' : 'Nộp bài & Chấm điểm'}
              </button>
            </div>
          </div>
        `;

        document.getElementById('exam-exit-btn').onclick = () => {
          if (confirm(isEn ? 'Exit exam? Your current progress will not be saved.' : 'Bạn có chắc muốn thoát phòng thi? Bài đang làm sẽ chưa được lưu.')) {
            renderCatalogView();
          }
        };

        box.querySelectorAll('.exam-q-dot').forEach(d => {
          d.onclick = () => {
            currentIdx = Number(d.dataset.qidx);
            renderCurrentQuestion();
          };
        });

        box.querySelectorAll('.exam-opt-choice').forEach(btn => {
          btn.onclick = () => {
            userAnswers[currentIdx] = btn.getAttribute('data-opt');
            if (currentIdx < questions.length - 1) {
              currentIdx++;
            }
            renderCurrentQuestion();
          };
        });

        const prevBtn = document.getElementById('exam-prev-btn');
        const nextBtn = document.getElementById('exam-next-btn');
        if (prevBtn) prevBtn.onclick = () => { if (currentIdx > 0) { currentIdx--; renderCurrentQuestion(); } };
        if (nextBtn) nextBtn.onclick = () => { if (currentIdx < questions.length - 1) { currentIdx++; renderCurrentQuestion(); } };

        document.getElementById('exam-submit-btn').onclick = () => {
          const unanswered = userAnswers.filter(a => a === null).length;
          if (unanswered > 0) {
            const ok = confirm(isEn
              ? `You still have ${unanswered} unanswered question(s). Submit anyway?`
              : `Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài chứ?`);
            if (!ok) return;
          }
          finishAndGradeExam();
        };
      }

      function finishAndGradeExam() {
        if (examTimer) { clearInterval(examTimer); examTimer = null; }
        let correctCount = 0;
        questions.forEach((q, idx) => {
          if (String(userAnswers[idx]) === String(q.ans)) correctCount++;
        });
        const score10 = Math.round((correctCount / questions.length) * 100) / 10;
        savedExamScores[examObj.id] = Math.max(savedExamScores[examObj.id] || 0, score10);
        localStorage.setItem(scoreStoreKey, JSON.stringify(savedExamScores));

        if (score10 >= 8 && typeof launchFireworksFn === 'function') {
          launchFireworksFn();
        }

        box.innerHTML = `
          <div class="exam-room">
            <div style="text-align:center; padding:16px 10px 24px; border-bottom:1.5px solid #e2e8f0; margin-bottom:20px;">
              <div style="font-size:48px; margin-bottom:6px;">${score10 >= 8 ? '🏆🎉' : '📝👍'}</div>
              <h2 style="margin:0 0 6px; color:#059669; font-size:26px;">
                ${isEn ? `Exam Score: ${score10} / 10` : `Điểm bài thi: ${score10} / 10 điểm`}
              </h2>
              <p style="margin:0 0 16px; color:#475569; font-size:15px;">
                ${isEn
                  ? `You answered ${correctCount} out of ${questions.length} questions correctly.`
                  : `Bạn đã trả lời đúng ${correctCount} / ${questions.length} câu hỏi trong "${examObj.title}".`}
              </p>
              <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                <button type="button" class="exam-btn-start" id="exam-back-list" style="flex:0 0 auto; padding:10px 20px;">
                  ⬅ ${isEn ? 'Back to Exam List' : 'Danh sách đề thi'}
                </button>
                <button type="button" class="exam-subtab" id="exam-retry-btn">
                  🔄 ${isEn ? 'Retake Exam' : 'Làm lại đề này'}
                </button>
              </div>
            </div>

            <h3 style="margin:0 0 14px; font-size:17px; color:#0f172a;">
              📖 ${isEn ? 'Detailed Solutions & Explanations:' : 'Chi tiết Đáp án & Lời giải từng câu:'}
            </h3>
            <div style="display:flex; flex-direction:column; gap:12px;">
              ${questions.map((q, idx) => {
                const uAns = userAnswers[idx];
                const isOk = String(uAns) === String(q.ans);
                return `
                  <div style="padding:14px 16px; border-radius:14px; border:1.5px solid ${isOk ? '#86efac' : '#fca5a5'}; background:${isOk ? '#f0fdf4' : '#fef2f2'};">
                    <div style="font-weight:800; color:#0f172a; margin-bottom:6px;">${q.q}</div>
                    <div style="font-size:14px; margin-bottom:4px;">
                      ${isOk
                        ? `<span style="color:#16a34a; font-weight:700;">✅ ${isEn ? 'Your answer:' : 'Bạn chọn:'} ${uAns} (Chính xác)</span>`
                        : `<span style="color:#dc2626; font-weight:700;">❌ ${isEn ? 'Your answer:' : 'Bạn chọn:'} ${uAns ?? (isEn ? '(Skipped)' : '(Chưa chọn)')}</span> &nbsp;|&nbsp; <strong style="color:#16a34a;">${isEn ? 'Correct answer:' : 'Đáp án đúng:'} ${q.ans}</strong>`}
                    </div>
                    <div style="font-size:13.5px; color:#334155; background:rgba(255,255,255,0.75); padding:8px 12px; border-radius:8px; margin-top:6px;">
                      💡 <strong>${isEn ? 'Solution:' : 'Hướng dẫn giải:'}</strong> ${q.exp}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;

        document.getElementById('exam-back-list').onclick = renderCatalogView;
        document.getElementById('exam-retry-btn').onclick = () => startInteractiveExam(examObj);
      }

      renderCurrentQuestion();
      examTimer = setInterval(() => {
        remainingSec--;
        const tEl = document.getElementById('exam-timer-display');
        if (tEl) tEl.textContent = `⏳ ${formatTime(Math.max(0, remainingSec))}`;
        if (remainingSec <= 0) {
          clearInterval(examTimer);
          examTimer = null;
          alert(isEn ? 'Time is up! Submitting your exam...' : 'Đã hết thời gian làm bài! Hệ thống sẽ tự động chấm điểm.');
          finishAndGradeExam();
        }
      }, 1000);
    }

    renderCatalogView();
  }

  global.MathProExams = {
    EXAM_PDF_RESOURCES,
    getExamCatalog,
    generateExamQuestions,
    renderExamHub
  };
})(window);
