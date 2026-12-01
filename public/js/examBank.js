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
  // 1. KHO TÀI LIỆU ĐỀ THI GỐC (SLIDESHARE / PDF / SCRIBD / VIETJACK / GOOGLE DRIVE)
  // ============================================================================
  const EXAM_PDF_RESOURCES = {
    1: [
      { term: 'hk1', title: 'Bộ 15 Đề kiểm tra Học kì 1 Toán Lớp 1 ( Tuyển chọn )', source: 'Scribd PDF', badge: '15 Đề HK1', url: 'https://www.scribd.com/document/850610373/1-15-%C4%90%E1%BB%80-KI%E1%BB%82M-TRA-HK1-L%E1%BB%9AP-1' },
      { term: 'hk1', title: '25 Đề thi Học kì 1 Toán Lớp 1 Kết nối tri thức (Có đáp án)', source: 'VietJack', badge: '25 Đề KNTT', url: 'https://vietjack.com/de-kiem-tra-lop-1/de-thi-hoc-ki-1-toan-lop-1-co-dap-an-ket-noi-tri-thuc.jsp' },
      { term: 'hk2', title: 'Đề thi Học kì 2 Môn Toán Lớp 1 - Đề số 1 (Sách Kết nối)', source: 'Scribd PDF', badge: 'Đề chuẩn HK2', url: 'https://www.scribd.com/document/648563060/de-thi-hoc-ki-2-mon-toan-lop-1-de-so-1-sach-ket-noi' },
      { term: 'hk2', title: '15 Đề thi Toán Lớp 1 Học kì 2 sách Kết Nối Tri Thức', source: 'Gia Sư Sư Phạm', badge: '15 Đề HK2', url: 'https://giasusupham.com.vn/tai-lieu/15-de-thi-toan-lop-1-hoc-ky-2-sach-ket-noi-tri-thuc' }
    ],
    2: [
      {
        term: 'hk1',
        title: 'Tuyển tập 38 Đề thi Toán Học kì 1 Lớp 2 (toantieuhociq)',
        source: 'SlideShare Embed',
        badge: '38 Đề HK1',
        url: 'https://www.slideshare.net/slideshow/38-thi-ton-hc-k-lp-2/70993161',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/NBthhnIsZjC965',
        authorName: 'toantieuhociq',
        authorUrl: 'https://www.slideshare.net/toantieuhociq',
        slugTitle: '38-thi-ton-hc-k-lp-2'
      },
      { term: 'hk1', title: 'Tuyển tập 37 Đề thi Học kì 1 Môn Toán Lớp 2', source: 'Scribd PDF', badge: '37 Đề HK1', url: 'https://www.scribd.com/document/425771322/Tuyen-Tap-37-de-Thi-Hoc-Ki-1-Mon-Toan-Lop-2' },
      {
        term: 'hk2',
        title: 'Tuyển tập 49 Đề Toán Ôn tập Học kì 2 Lớp 2 (toantieuhociq)',
        source: 'SlideShare Embed',
        badge: '49 Đề HK2',
        url: 'https://www.slideshare.net/slideshow/49-ton-n-tp-hc-k-ii-lp-2/70993274',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/bPEmxnfxM7ELUG',
        authorName: 'toantieuhociq',
        authorUrl: 'https://www.slideshare.net/toantieuhociq',
        slugTitle: '49-ton-n-tp-hc-k-ii-lp-2'
      },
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
    ],
    6: [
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
    7: [
      {
        term: 'hk2',
        title: 'Đề thi Học kì 2 Toán 7 - Trường THCS Chi Lăng',
        source: 'SlideShare Embed',
        badge: 'THCS Chi Lăng',
        url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-7-thcs-chi-lng/245216340',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/4NU8LYqkP9XcjE',
        authorName: 'Trung Tâm Gia Sư Việt Trí',
        authorUrl: 'https://www.slideshare.net/VietTriEdu',
        slugTitle: 'thi-hk2-ton-7-thcs-chi-lng'
      },
      {
        term: 'hk2',
        title: 'Đề thi Học kì 2 Toán 7 - Trường THCS Tôn Thất Tùng',
        source: 'SlideShare Embed',
        badge: 'THCS Tôn Thất Tùng',
        url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-7-thcs-tn-tht-tng/245340721',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/5M74476RUltzjp',
        authorName: 'Trung Tâm Gia Sư Việt Trí',
        authorUrl: 'https://www.slideshare.net/VietTriEdu',
        slugTitle: 'thi-hk2-ton-7-thcs-tn-tht-tng'
      },
      {
        term: 'hk2',
        title: 'Đề thi Học kì 2 Toán 7 - Trường THCS Tân Bình',
        source: 'SlideShare Embed',
        badge: 'THCS Tân Bình',
        url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-7-thcs-tn-bnh/245722062',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/i5x8yhqvy3tuIA',
        authorName: 'Công Ty TNHH VIETTRIGROUP',
        authorUrl: 'https://www.slideshare.net/VYNguyn276',
        slugTitle: 'thi-hk2-ton-7-thcs-tn-bnh'
      },
      {
        term: 'hk2',
        title: 'Đề thi Học kì 2 Toán 7 - Trường THCS Lê Tấn Bê',
        source: 'SlideShare Embed',
        badge: 'THCS Lê Tấn Bê',
        url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-7-thcs-l-tn-b/245857145',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/CerBxlilfHCz5t',
        authorName: 'Trung Tâm Gia Sư Việt Trí',
        authorUrl: 'https://www.slideshare.net/VietTriEdu',
        slugTitle: 'thi-hk2-ton-7-thcs-l-tn-b'
      },
      {
        term: 'hk2',
        title: 'Đề thi Học kì 2 Toán 7 - Trường THCS Trần Quốc Toản',
        source: 'SlideShare Embed',
        badge: 'THCS Trần Quốc Toản',
        url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-7-thcs-trn-quc-ton/245216291',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/9pagC4zimTIvyS',
        authorName: 'Trung Tâm Gia Sư Việt Trí',
        authorUrl: 'https://www.slideshare.net/VietTriEdu',
        slugTitle: 'thi-hk2-ton-7-thcs-trn-quc-ton'
      }
    ],
    8: [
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
    9: [
      {
        term: 'hk2',
        title: 'Đề thi Học kì 2 Toán 9 - Trường THCS Bình Hưng Hoà',
        source: 'SlideShare Embed',
        badge: 'THCS Bình Hưng Hoà',
        url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-9-thcs-bnh-hng-ho-244995492/244995492',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/Hn0VVdD1YfEtlV',
        authorName: 'Trung Tâm Gia Sư Việt Trí',
        authorUrl: 'https://www.slideshare.net/VietTriEdu',
        slugTitle: 'thi-hk2-ton-9-thcs-bnh-hng-ho-244995492'
      },
      {
        term: 'hk2',
        title: 'Đề thi Học kì 2 Toán 9 - Trường THCS Chánh Hưng',
        source: 'SlideShare Embed',
        badge: 'THCS Chánh Hưng',
        url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-9-thcs-chnh-hng/244590590',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/dWWGwO6xoJneGS',
        authorName: 'Trung Tâm Gia Sư Việt Trí',
        authorUrl: 'https://www.slideshare.net/VietTriEdu',
        slugTitle: 'thi-hk2-ton-9-thcs-chnh-hng'
      },
      {
        term: 'hk2',
        title: 'Đề thi Học kì 2 Toán 9 - Trường THCS An Lạc',
        source: 'SlideShare Embed',
        badge: 'THCS An Lạc',
        url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-9-thcs-an-lc-244995472/244995472',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/FMTm2gP399tKDd',
        authorName: 'Trung Tâm Gia Sư Việt Trí',
        authorUrl: 'https://www.slideshare.net/VietTriEdu',
        slugTitle: 'thi-hk2-ton-9-thcs-an-lc-244995472'
      },
      {
        term: 'hk2',
        title: 'Đề thi Học kì 2 Toán 9 - Trường THCS Bình Chiểu',
        source: 'SlideShare Embed',
        badge: 'THCS Bình Chiểu',
        url: 'https://www.slideshare.net/slideshow/thi-hk2-ton-9-thcs-bnh-chiu-244995491/244995491',
        embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/lbOf4vnaHhsgT2',
        authorName: 'Trung Tâm Gia Sư Việt Trí',
        authorUrl: 'https://www.slideshare.net/VietTriEdu',
        slugTitle: 'thi-hk2-ton-9-thcs-bnh-chiu-244995491'
      }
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

    // MỞ RỘNG ĐỀ SỐ 4 & ĐỀ SỐ 5 CHO LỚP 1, LỚP 3, LỚP 4, LỚP 5
    if ([1, 3, 4, 5].includes(g)) {
      baseExams.push(
        {
          id: `g${g}-hk1-4`, term: 'hk1', order: 4, freeGuest: false, freeTrial: true,
          title: `Đề thi Học kì 1 Toán Lớp ${g} - Đề số 4 (Đề khảo sát thực tế & Tư duy)`,
          titleEn: `Grade ${g} Semester 1 Exam - Test #4 (Applied Math)`,
          durationMin: g <= 3 ? 25 : 35, questionCount: 10, pdfUrl: hk1Pdf,
          topics: g === 1 ? 'Tách gộp số trong phạm vi 10, điền dấu + / -, bài toán thêm bớt và đếm khối hộp chữ nhật / khối lập phương'
                : g === 3 ? 'Nhân chia số có 2–3 chữ số với số có 1 chữ số, tìm thành phần chưa biết, bài toán giải bằng hai bước tính & đổi đơn vị mm, g, ml'
                : g === 4 ? 'Chia cho số có hai chữ số, hai đường thẳng vuông góc & song song, hình bình hành, bài toán Trung bình cộng & Tổng - Hiệu nâng cao'
                : 'Nhân chia số thập phân nhẩm và đặt tính, giải toán tỉ số phần trăm mua bán - tiền gửi, diện tích hình thang & tam giác nâng cao'
        },
        {
          id: `g${g}-hk1-5`, term: 'hk1', order: 5, freeGuest: false, freeTrial: false,
          title: `Đề thi Học kì 1 Toán Lớp ${g} - Đề số 5 (Đề chinh phục Điểm 10 HK1)`,
          titleEn: `Grade ${g} Semester 1 Exam - Test #5 (Honors 10-pt)`,
          durationMin: g <= 3 ? 25 : 35, questionCount: 10, pdfUrl: hk1Pdf,
          topics: `Tuyển tập 10 bài toán tư duy phân loại và vận dụng cao cuối Học kì 1 Toán Lớp ${g}`
        },
        {
          id: `g${g}-hk2-4`, term: 'hk2', order: 4, freeGuest: false, freeTrial: true,
          title: `Đề thi Học kì 2 Toán Lớp ${g} - Đề số 4 (Đề kiểm tra cuối năm Chuẩn kiến thức)`,
          titleEn: `Grade ${g} Semester 2 Exam - Test #4 (Final Standard)`,
          durationMin: g <= 3 ? 25 : 35, questionCount: 10, pdfUrl: hk2Pdf,
          topics: g === 1 ? 'Cấu tạo số có hai chữ số, cộng trừ các số đến 100, ước lượng đo độ dài, ngày trong tuần & bài toán thực tế cuối năm'
                : g === 3 ? 'Cộng trừ nhân chia trong phạm vi 100.000, bài toán liên quan đến rút về đơn vị, diện tích hình chữ nhật - hình vuông & thống kê xác suất'
                : g === 4 ? 'Bốn phép tính phân số kết hợp, bài toán Tìm hai số khi biết Tổng - Tỉ / Hiệu - Tỉ, hình thoi & biểu đồ cột'
                : 'Toán chuyển động hai xe ngược chiều / cùng chiều, diện tích xung quanh & thể tích hình hộp chữ nhật - lập phương, biểu đồ hình quạt tròn'
        },
        {
          id: `g${g}-hk2-5`, term: 'hk2', order: 5, freeGuest: false, freeTrial: false,
          title: `Đề thi Học kì 2 Toán Lớp ${g} - Đề số 5 (Đề thi Học sinh giỏi & Nâng cao Cuối năm)`,
          titleEn: `Grade ${g} Semester 2 Exam - Test #5 (Olympiad & Honors)`,
          durationMin: g <= 3 ? 30 : 40, questionCount: 10, pdfUrl: hk2Pdf,
          topics: `Các dạng toán quy luật, suy luận logic, hình học cắt ghép và lời văn nâng cao cuối năm Toán Lớp ${g}`
        }
      );
    }

    // BỘ ĐỀ THI CUỐI CẤP & CHẤT LƯỢNG CAO CHO LỚP 5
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

    // BỘ ĐỀ THI HỌC KÌ 2 THEO CÁC TRƯỜNG THCS/THPT CHUYÊN & ĐỀ CUỐI CẤP (LỚP 6 - LỚP 9)
    if (g === 6) {
      baseExams.push(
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

    if (g === 7) {
      baseExams.push(
        {
          id: 'g7-hk2-chilang', term: 'hk2', order: 4, freeGuest: true, freeTrial: true,
          title: 'Đề thi Học kì 2 Toán 7 - Trường THCS Chi Lăng (Đề chính thức)',
          titleEn: 'Grade 7 Semester 2 Exam - Chi Lang Middle School',
          durationMin: 35, questionCount: 10,
          pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-7-thcs-chi-lng/245216340',
          embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/4NU8LYqkP9XcjE',
          topics: 'Tỉ lệ thức, dãy tỉ số bằng nhau, cộng trừ đa thức một biến, các trường hợp bằng nhau của tam giác & xác suất'
        },
        {
          id: 'g7-hk2-tonthattung', term: 'hk2', order: 5, freeGuest: false, freeTrial: true,
          title: 'Đề thi Học kì 2 Toán 7 - Trường THCS Tôn Thất Tùng',
          titleEn: 'Grade 7 Semester 2 Exam - Ton That Tung Middle School',
          durationMin: 35, questionCount: 10,
          pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-7-thcs-tn-tht-tng/245340721',
          embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/5M74476RUltzjp',
          topics: 'Đại lượng tỉ lệ thuận - tỉ lệ nghịch, nghiệm của đa thức một biến, bất đẳng thức tam giác & đường vuông góc - đường xiên'
        },
        {
          id: 'g7-hk2-tanbinh', term: 'hk2', order: 6, freeGuest: false, freeTrial: false,
          title: 'Đề thi Học kì 2 Toán 7 - Trường THCS Tân Bình',
          titleEn: 'Grade 7 Semester 2 Exam - Tan Binh Middle School',
          durationMin: 35, questionCount: 10,
          pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-7-thcs-tn-bnh/245722062',
          embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/i5x8yhqvy3tuIA',
          topics: 'Nhân chia đa thức một biến, bài toán chia tỉ lệ thực tế, tính chất ba đường trung tuyến & trọng tâm tam giác'
        },
        {
          id: 'g7-hk2-letanbe', term: 'hk2', order: 7, freeGuest: false, freeTrial: false,
          title: 'Đề thi Học kì 2 Toán 7 - Trường THCS Lê Tấn Bê',
          titleEn: 'Grade 7 Semester 2 Exam - Le Tan Be Middle School',
          durationMin: 40, questionCount: 10,
          pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-7-thcs-l-tn-b/245857145',
          embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/CerBxlilfHCz5t',
          topics: 'Bậc và hệ số của đa thức, đường phân giác - đường trung trực, hình hộp chữ nhật & hình lăng trụ đứng tam giác'
        },
        {
          id: 'g7-hk2-tranquoctoan', term: 'hk2', order: 8, freeGuest: false, freeTrial: false,
          title: 'Đề thi Học kì 2 Toán 7 - Trường THCS Trần Quốc Toản (Đề nâng cao)',
          titleEn: 'Grade 7 Semester 2 Exam - Tran Quoc Toan Middle School',
          durationMin: 40, questionCount: 10,
          pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-7-thcs-trn-quc-ton/245216291',
          embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/9pagC4zimTIvyS',
          topics: 'Tìm giá trị lớn nhất/nhỏ nhất của đa thức, chứng minh hình học tam giác cân - tam giác đều & bài toán thực tế nâng cao'
        }
      );
    }

    if (g === 8) {
      baseExams.push(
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
      );
    }

    if (g === 9) {
      baseExams.push(
        {
          id: 'g9-hk2-binhhunghoa', term: 'hk2', order: 4, freeGuest: true, freeTrial: true,
          title: 'Đề thi Học kì 2 Toán 9 - Trường THCS Bình Hưng Hoà (Đề chính thức)',
          titleEn: 'Grade 9 Semester 2 Exam - Binh Hung Hoa Middle School',
          durationMin: 45, questionCount: 10,
          pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-9-thcs-bnh-hng-ho-244995492/244995492',
          embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/Hn0VVdD1YfEtlV',
          topics: 'Hệ phương trình bậc nhất hai ẩn, Parabol (P) & đường thẳng (d), định lý Vi-ét, tứ giác nội tiếp & thể tích hình trụ'
        },
        {
          id: 'g9-hk2-chanhhung', term: 'hk2', order: 5, freeGuest: false, freeTrial: true,
          title: 'Đề thi Học kì 2 Toán 9 - Trường THCS Chánh Hưng',
          titleEn: 'Grade 9 Semester 2 Exam - Chanh Hung Middle School',
          durationMin: 45, questionCount: 10,
          pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-9-thcs-chnh-hng/244590590',
          embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/dWWGwO6xoJneGS',
          topics: 'Phương trình bậc hai một ẩn, biểu thức đối xứng nghiệm Vi-ét, bài toán thực tế lãi suất/tiền điện, góc nội tiếp & hình nón'
        },
        {
          id: 'g9-hk2-anlac', term: 'hk2', order: 6, freeGuest: false, freeTrial: false,
          title: 'Đề thi Học kì 2 Toán 9 - Trường THCS An Lạc',
          titleEn: 'Grade 9 Semester 2 Exam - An Lac Middle School',
          durationMin: 45, questionCount: 10,
          pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-9-thcs-an-lc-244995472/244995472',
          embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/FMTm2gP399tKDd',
          topics: 'Giải bài toán bằng cách lập hệ phương trình, hàm số bậc nhất thực tế, độ dài cung tròn - diện tích quạt tròn & hình cầu'
        },
        {
          id: 'g9-hk2-binhchieu', term: 'hk2', order: 7, freeGuest: false, freeTrial: false,
          title: 'Đề thi Học kì 2 Toán 9 - Trường THCS Bình Chiểu (Đề phân hóa Điểm 9 - 10)',
          titleEn: 'Grade 9 Semester 2 Exam - Binh Chieu Middle School',
          durationMin: 45, questionCount: 10,
          pdfUrl: 'https://www.slideshare.net/slideshow/thi-hk2-ton-9-thcs-bnh-chiu-244995491/244995491',
          embedUrl: 'https://www.slideshare.net/slideshow/embed_code/key/lbOf4vnaHhsgT2',
          topics: 'Tham số m trong định lý Vi-ét, phương trình quy về bậc hai, tiếp tuyến - cát tuyến đường tròn & cực trị hình học'
        },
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

    // --- LỚP 1 (MỞ RỘNG ĐA DẠNG ĐỀ SỐ 1 -> ĐỀ SỐ 5 CHO CẢ HK1 & HK2) ---
    if (g === 1) {
      if (term === 'hk1') {
        if (id === 'g1-hk1-2' || id === 'g1-hk1-4') {
          return [
            { q: 'Câu 1: Số 8 gồm 3 và mấy?', opts: ['5', '4', '6', '2'], ans: '5', exp: 'Vì 3 + 5 = 8 nên 8 gồm 3 và 5.' },
            { q: 'Câu 2: Điền dấu thích hợp vào chỗ chấm: 5 + 4 ... 10 - 2', opts: ['>', '<', '=', '+'], ans: '>', exp: 'Ta có 5 + 4 = 9 và 10 - 2 = 8. Vì 9 > 8 nên điền dấu >.' },
            { q: 'Câu 3: Kết quả của phép tính 10 - 6 + 3 là:', opts: ['7', '6', '8', '5'], ans: '7', exp: '10 - 6 = 4, sau đó 4 + 3 = 7.' },
            { q: 'Câu 4: Trong các số 0, 9, 4, 10, số BÉ NHẤT là:', opts: ['0', '4', '9', '10'], ans: '0', exp: 'Số 0 là số bé nhất trong các số đã cho.' },
            { q: 'Câu 5: Số nằm ngay giữa số 6 và số 8 trên tia số là:', opts: ['7', '5', '9', '6'], ans: '7', exp: 'Thứ tự trên tia số là 6, 7, 8 nên số ở giữa là 7.' },
            { q: 'Câu 6: Hoa có 5 cái kẹo, Lan có 4 cái kẹo. Hỏi hai bạn có tất cả bao nhiêu cái kẹo?', opts: ['9 cái kẹo', '8 cái kẹo', '10 cái kẹo', '7 cái kẹo'], ans: '9 cái kẹo', exp: 'Hai bạn có tất cả: 5 + 4 = 9 (cái kẹo).' },
            { q: 'Câu 7: Một hộp màu có 10 chiếc bút chì, bạn Minh lấy ra 3 chiếc để tô màu. Trong hộp còn lại mấy chiếc bút chì?', opts: ['7 chiếc', '6 chiếc', '8 chiếc', '5 chiếc'], ans: '7 chiếc', exp: 'Số bút chì còn lại là: 10 - 3 = 7 (chiếc).' },
            { q: 'Câu 8: Khối lập phương (như con xúc xắc) có các mặt đều là hình gì?', opts: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật dài'], ans: 'Hình vuông', exp: 'Mỗi mặt của khối lập phương đều là một hình vuông.' },
            { q: 'Câu 9: Tìm số thích hợp điền vào ô trống: 9 - [ ? ] = 4', opts: ['5', '4', '6', '3'], ans: '5', exp: 'Vì 9 - 5 = 4 nên số cần điền là 5.' },
            { q: 'Câu 10: Từ 1 đến 9 có tất cả bao nhiêu số lớn hơn 6?', opts: ['3 số (7, 8, 9)', '2 số (7, 8)', '4 số (6, 7, 8, 9)', '5 số'], ans: '3 số (7, 8, 9)', exp: 'Các số từ 1 đến 9 mà lớn hơn 6 gồm: 7, 8, 9 (có 3 số).' }
          ];
        }
        if (id === 'g1-hk1-3' || id === 'g1-hk1-5') {
          return [
            { q: 'Câu 1 (Nâng cao): Số thích hợp điền vào chỗ chấm: 3 + 4 = 10 - ...', opts: ['3', '7', '4', '2'], ans: '3', exp: 'Vế trái: 3 + 4 = 7. Để vế phải cũng bằng 7 thì 10 - 3 = 7.' },
            { q: 'Câu 2: Có bao nhiêu số tự nhiên lớn hơn 4 và nhỏ hơn 9?', opts: ['4 số', '3 số', '5 số', '6 số'], ans: '4 số', exp: 'Các số lớn hơn 4 và nhỏ hơn 9 là: 5, 6, 7, 8 (có 4 số).' },
            { q: 'Câu 3: Điền dấu (+ hoặc -) để được phép tính đúng: 8 ... 3 ... 2 = 7', opts: ['Dấu - rồi dấu +', 'Dấu + rồi dấu -', 'Hai dấu +', 'Hai dấu -'], ans: 'Dấu - rồi dấu +', exp: 'Ta có 8 - 3 + 2 = 5 + 2 = 7.' },
            { q: 'Câu 4: Anh có 8 viên bi, anh cho em 2 viên bi thì số bi của hai anh em bằng nhau. Hỏi sau khi được anh cho, em có mấy viên bi?', opts: ['6 viên bi', '4 viên bi', '8 viên bi', '10 viên bi'], ans: '6 viên bi', exp: 'Sau khi cho 2 viên, anh còn: 8 - 2 = 6 (viên). Lúc này số bi hai anh em bằng nhau nên em cũng có 6 viên bi.' },
            { q: 'Câu 5: Hình bên được ghép bởi 2 hình tam giác nhỏ sát nhau. Tổng số cạnh ngoài của hình tứ giác tạo thành là:', opts: ['4 cạnh', '6 cạnh', '5 cạnh', '3 cạnh'], ans: '4 cạnh', exp: 'Hình tứ giác luôn có 4 cạnh bao quanh.' },
            { q: 'Câu 6: Tiếp theo quy luật dãy số: 1, 3, 5, 7, ... là số nào?', opts: ['9', '8', '10', '6'], ans: '9', exp: 'Dãy các số lẻ tăng thêm 2 đơn vị: 7 + 2 = 9.' },
            { q: 'Câu 7: Tổng của số lớn nhất có 1 chữ số và số bé nhất có 1 chữ số là:', opts: ['9', '10', '8', '1'], ans: '9', exp: 'Số lớn nhất có 1 chữ số là 9, số bé nhất có 1 chữ số là 0. Tổng = 9 + 0 = 9.' },
            { q: 'Câu 8: Trên sân có 3 con gà và 2 con mèo. Hỏi có tất cả bao nhiêu con vật trên sân?', opts: ['5 con vật', '6 con vật', '4 con vật', '7 con vật'], ans: '5 con vật', exp: 'Tổng số con vật là: 3 + 2 = 5 (con).' },
            { q: 'Câu 9: Tổ 1 xếp hàng dọc: trước bạn An có 3 bạn, sau bạn An có 4 bạn. Hỏi hàng dọc đó có tất cả bao nhiêu bạn?', opts: ['8 bạn', '7 bạn', '6 bạn', '9 bạn'], ans: '8 bạn', exp: 'Gồm 3 bạn phía trước + bạn An (1) + 4 bạn phía sau = 3 + 1 + 4 = 8 (bạn).' },
            { q: 'Câu 10: Chọn phép tính có kết quả LỚN NHẤT:', opts: ['4 + 6', '10 - 1', '3 + 5', '9 - 2'], ans: '4 + 6', exp: '4 + 6 = 10 là kết quả lớn nhất trong các đáp án.' }
          ];
        }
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
        if (id === 'g1-hk2-2' || id === 'g1-hk2-4') {
          return [
            { q: 'Câu 1: Số "Bảy mươi lăm" được viết là:', opts: ['75', '57', '705', '74'], ans: '75', exp: 'Bảy mươi lăm gồm 7 chục và 5 đơn vị, viết là 75.' },
            { q: 'Câu 2: Kết quả của phép tính 42 + 36 là:', opts: ['78', '76', '68', '88'], ans: '78', exp: '2 + 6 = 8; 4 chục + 3 chục = 7 chục ⇒ 78.' },
            { q: 'Câu 3: Kết quả của phép tính 89 - 25 là:', opts: ['64', '54', '65', '74'], ans: '64', exp: '9 - 5 = 4; 8 chục - 2 chục = 6 chục ⇒ 64.' },
            { q: 'Câu 4: Hôm nay là Thứ Tư ngày 12. Vậy ngày mai là Thứ mấy, ngày bao nhiêu?', opts: ['Thứ Năm ngày 13', 'Thứ Ba ngày 11', 'Thứ Sáu ngày 14', 'Thứ Năm ngày 14'], ans: 'Thứ Năm ngày 13', exp: 'Sau Thứ Tư là Thứ Năm, ngày 12 cộng 1 là ngày 13.' },
            { q: 'Câu 5: Cây bút chì của em dài khoảng bao nhiêu xăng-ti-mét?', opts: ['15 cm', '1 cm', '95 cm', '2 cm'], ans: '15 cm', exp: 'Cây bút chì thông thường dài khoảng 15 cm (gần bằng 1 gang tay).' },
            { q: 'Câu 6: Điền số thích hợp vào chỗ chấm: 35 + ... = 65', opts: ['30', '20', '40', '25'], ans: '30', exp: 'Vì 35 + 30 = 65 nên số cần điền là 30.' },
            { q: 'Câu 7: Lớp 1A có 21 bạn nam và 17 bạn nữ. Hỏi lớp 1A có tất cả bao nhiêu học sinh?', opts: ['38 học sinh', '37 học sinh', '39 học sinh', '28 học sinh'], ans: '38 học sinh', exp: 'Tổng số học sinh lớp 1A là: 21 + 17 = 38 (học sinh).' },
            { q: 'Câu 8: Sợi dây màu đỏ dài 65cm, em cắt bớt đi 20cm. Sợi dây còn lại dài bao nhiêu xăng-ti-mét?', opts: ['45cm', '35cm', '85cm', '40cm'], ans: '45cm', exp: 'Độ dài còn lại là: 65 - 20 = 45 (cm).' },
            { q: 'Câu 9: Số có hai chữ số giống nhau lớn hơn 80 là số nào?', opts: ['88 và 99', '77', '80', '90'], ans: '88 và 99', exp: 'Các số có 2 chữ số giống nhau lớn hơn 80 là 88 và 99.' },
            { q: 'Câu 10: Tính: 90cm - 40cm + 15cm = ?', opts: ['65cm', '55cm', '75cm', '50cm'], ans: '65cm', exp: '90cm - 40cm = 50cm; 50cm + 15cm = 65cm.' }
          ];
        }
        if (id === 'g1-hk2-3' || id === 'g1-hk2-5') {
          return [
            { q: 'Câu 1 (Nâng cao): Hiệu của số lớn nhất có hai chữ số và số lớn nhất có một chữ số là:', opts: ['90', '99', '89', '98'], ans: '90', exp: 'Số lớn nhất có 2 chữ số là 99, số lớn nhất có 1 chữ số là 9. Hiệu = 99 - 9 = 90.' },
            { q: 'Câu 2: Có bao nhiêu số tròn chục có hai chữ số?', opts: ['9 số', '10 số', '8 số', '11 số'], ans: '9 số', exp: 'Gồm các số: 10, 20, 30, 40, 50, 60, 70, 80, 90 (có 9 số).' },
            { q: 'Câu 3: Tìm một số có hai chữ số biết chữ số hàng chục là số lớn nhất có 1 chữ số, chữ số hàng đơn vị kém chữ số hàng chục 6 đơn vị:', opts: ['93', '96', '39', '82'], ans: '93', exp: 'Chữ số hàng chục là 9. Chữ số hàng đơn vị là 9 - 6 = 3. Số đó là 93.' },
            { q: 'Câu 4: Điền số thích hợp vào ô trống: 24 + 32 < [ ? ] < 98 - 40', opts: ['57', '56', '58', '55'], ans: '57', exp: 'Ta có 24 + 32 = 56 và 98 - 40 = 58. Số tự nhiên nằm giữa 56 và 58 là 57.' },
            { q: 'Câu 5: Năm nay anh 12 tuổi, em 7 tuổi. Hỏi 5 năm nữa anh sẽ bao nhiêu tuổi?', opts: ['17 tuổi', '12 tuổi', '19 tuổi', '15 tuổi'], ans: '17 tuổi', exp: 'Sau 5 năm nữa, số tuổi của anh là: 12 + 5 = 17 (tuổi).' },
            { q: 'Câu 6: Nếu hôm qua là Thứ Bảy thì ngày kia (2 ngày sau hôm nay) là Thứ mấy?', opts: ['Thứ Ba', 'Thứ Hai', 'Chủ Nhật', 'Thứ Tư'], ans: 'Thứ Ba', exp: 'Hôm qua là Thứ Bảy ⇒ Hôm nay là Chủ Nhật ⇒ Ngày mai là Thứ Hai ⇒ Ngày kia là Thứ Ba.' },
            { q: 'Câu 7: Từ ba chữ số 2, 0, 5 ta lập được bao nhiêu số có hai chữ số khác nhau?', opts: ['4 số (20, 25, 50, 52)', '6 số', '3 số', '5 số'], ans: '4 số (20, 25, 50, 52)', exp: 'Hàng chục khác 0 nên chọn 2 hoặc 5. Các số lập được là: 20, 25, 50, 52 (4 số).' },
            { q: 'Câu 8: Lúc 9 giờ đúng, kim ngắn và kim dài trên mặt đồng hồ chỉ vào những số nào?', opts: ['Kim ngắn chỉ số 9, kim dài chỉ số 12', 'Kim ngắn chỉ số 12, kim dài chỉ số 9', 'Hai kim cùng chỉ số 9', 'Kim ngắn chỉ số 9, kim dài chỉ số 6'], ans: 'Kim ngắn chỉ số 9, kim dài chỉ số 12', exp: '9 giờ đúng thì kim giờ (ngắn) chỉ số 9, kim phút (dài) chỉ số 12.' },
            { q: 'Câu 9: Một băng giấy dài 86cm được cắt thành hai đoạn, đoạn thứ nhất dài 34cm. Hỏi đoạn thứ hai dài hơn đoạn thứ nhất bao nhiêu xăng-ti-mét?', opts: ['18cm', '52cm', '28cm', '16cm'], ans: '18cm', exp: 'Đoạn thứ hai dài: 86 - 34 = 52cm. Đoạn thứ hai dài hơn đoạn thứ nhất: 52 - 34 = 18 (cm).' },
            { q: 'Câu 10: Tìm quy luật và điền số tiếp theo vào dãy: 12, 23, 34, 45, ...', opts: ['56', '55', '65', '54'], ans: '56', exp: 'Mỗi số sau bằng số liền trước cộng thêm 11: 45 + 11 = 56.' }
          ];
        }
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

    // --- LỚP 3 (MỞ RỘNG ĐA DẠNG ĐỀ SỐ 1 -> ĐỀ SỐ 5 CHO CẢ HK1 & HK2) ---
    if (g === 3) {
      if (term === 'hk1') {
        if (id === 'g3-hk1-2' || id === 'g3-hk1-4') {
          return [
            { q: 'Câu 1: Kết quả của phép nhân 124 × 3 là:', opts: ['372', '362', '382', '342'], ans: '372', exp: '124 × 3 = 372.' },
            { q: 'Câu 2: Kết quả của phép chia 84 : 4 là:', opts: ['21', '24', '12', '22'], ans: '21', exp: '8 chục : 4 = 2 chục; 4 : 4 = 1 ⇒ 84 : 4 = 21.' },
            { q: 'Câu 3: Tìm x, biết: x : 6 = 15:', opts: ['x = 90', 'x = 80', 'x = 96', 'x = 75'], ans: 'x = 90', exp: 'Muốn tìm số bị chia, ta lấy thương nhân với số chia: x = 15 × 6 = 90.' },
            { q: 'Câu 4: Tính giá trị biểu thức: (135 - 45) : 9 = ?', opts: ['10', '15', '9', '12'], ans: '10', exp: 'Thực hiện trong ngoặc trước: 135 - 45 = 90, sau đó 90 : 9 = 10.' },
            { q: 'Câu 5: Đổi đơn vị đo độ dài: 5 m 6 cm = ... cm?', opts: ['506 cm', '56 cm', '560 cm', '5006 cm'], ans: '506 cm', exp: 'Vì 5 m = 500 cm nên 5 m 6 cm = 500 + 6 = 506 (cm).' },
            { q: 'Câu 6: Một bình nước chứa 1 lít nước. Rót ra 3 cốc, mỗi cốc 200 ml. Trong bình còn lại bao nhiêu mi-li-lít nước?', opts: ['400 ml', '600 ml', '800 ml', '300 ml'], ans: '400 ml', exp: '1 lít = 1000 ml. Đã rót ra: 200 × 3 = 600 ml. Còn lại: 1000 - 600 = 400 (ml).' },
            { q: 'Câu 7: Một cuộn dây dài 48m, người ta đã dùng 1/4 cuộn dây đó. Hỏi cuộn dây còn lại dài bao nhiêu mét?', opts: ['36 m', '12 m', '24 m', '40 m'], ans: '36 m', exp: 'Đã dùng: 48 : 4 = 12m. Còn lại: 48 - 12 = 36 (m).' },
            { q: 'Câu 8: Hình chữ nhật có chiều rộng 8cm, chiều dài gấp 3 lần chiều rộng. Chu vi hình chữ nhật đó là:', opts: ['64 cm', '32 cm', '48 cm', '72 cm'], ans: '64 cm', exp: 'Chiều dài = 8 × 3 = 24cm. Chu vi = (24 + 8) × 2 = 64 (cm).' },
            { q: 'Câu 9: Mỗi góc của hình chữ nhật đều là:', opts: ['Góc vuông', 'Góc không vuông', 'Góc nhọn', 'Góc tù'], ans: 'Góc vuông', exp: 'Hình chữ nhật có 4 góc vuông.' },
            { q: 'Câu 10: Trong một phép chia có số chia là 7, số dư lớn nhất có thể là bao nhiêu?', opts: ['6', '7', '8', '5'], ans: '6', exp: 'Số dư luôn nhỏ hơn số chia, nên khi chia cho 7 thì số dư lớn nhất là 7 - 1 = 6.' }
          ];
        }
        if (id === 'g3-hk1-3' || id === 'g3-hk1-5') {
          return [
            { q: 'Câu 1 (Nâng cao): Tìm một số biết rằng lấy số đó chia cho 8 thì được thương là 12 và số dư là số dư lớn nhất có thể:', opts: ['103', '96', '104', '102'], ans: '103', exp: 'Số chia là 8 nên số dư lớn nhất là 7. Số bị chia = 12 × 8 + 7 = 96 + 7 = 103.' },
            { q: 'Câu 2: Cần ít nhất bao nhiêu chuyến thuyền để chở hết 38 hành khách qua sông, biết mỗi chuyến thuyền chỉ chở được tối đa 6 hành khách (không kể người lái)?', opts: ['7 chuyến', '6 chuyến', '5 chuyến', '8 chuyến'], ans: '7 chuyến', exp: 'Ta có 38 : 6 = 6 (dư 2 khách). 2 hành khách còn lại cần thêm 1 chuyến thuyền nữa ⇒ Cần ít nhất 6 + 1 = 7 chuyến.' },
            { q: 'Câu 3: Tính nhanh: 24 × 5 + 24 × 4 + 24 = ?', opts: ['240', '216', '200', '264'], ans: '240', exp: '24 × (5 + 4 + 1) = 24 × 10 = 240.' },
            { q: 'Câu 4: Năm nay con 8 tuổi, tuổi bố gấp 5 lần tuổi con. Hỏi 4 năm trước bố bao nhiêu tuổi?', opts: ['36 tuổi', '40 tuổi', '44 tuổi', '32 tuổi'], ans: '36 tuổi', exp: 'Tuổi bố hiện nay = 8 × 5 = 40 tuổi. Cách đây 4 năm bố có số tuổi là: 40 - 4 = 36 (tuổi).' },
            { q: 'Câu 5: Một hình chữ nhật có chu vi bằng chu vi hình vuông cạnh 15cm. Biết chiều rộng hình chữ nhật là 12cm. Chiều dài hình chữ nhật đó là:', opts: ['18 cm', '30 cm', '20 cm', '16 cm'], ans: '18 cm', exp: 'Chu vi hình vuông = 15 × 4 = 60cm. Nửa chu vi HCN = 60 : 2 = 30cm. Chiều dài = 30 - 12 = 18 (cm).' },
            { q: 'Câu 6: Tìm x, biết: 148 - x × 4 = 100:', opts: ['x = 12', 'x = 14', 'x = 16', 'x = 62'], ans: 'x = 12', exp: 'x × 4 = 148 - 100 = 48 ⇒ x = 48 : 4 = 12.' },
            { q: 'Câu 7: Bao thứ nhất có 36 kg gạo. Nếu lấy 6 kg gạo từ bao thứ nhất đổ sang bao thứ hai thì hai bao nặng bằng nhau. Hỏi lúc đầu bao thứ hai có bao nhiêu ki-lô-gam gạo?', opts: ['24 kg', '30 kg', '18 kg', '42 kg'], ans: '24 kg', exp: 'Sau khi chuyển 6 kg, mỗi bao có: 36 - 6 = 30 (kg). Vậy lúc đầu bao thứ hai có: 30 - 6 = 24 (kg).' },
            { q: 'Câu 8: Có bao nhiêu số có 3 chữ số mà tích của ba chữ số bằng 3?', opts: ['3 số (113, 131, 311)', '1 số', '4 số', '6 số'], ans: '3 số (113, 131, 311)', exp: 'Vì 3 = 1 × 1 × 3 nên ba chữ số đó là 1, 1, 3. Lập được 3 số: 113, 131, 311.' },
            { q: 'Câu 9: Để cưa một khúc gỗ dài thành 6 đoạn bằng nhau cần mấy lần cưa (biết mỗi lần cưa mất 4 phút)?', opts: ['5 lần cưa (20 phút)', '6 lần cưa (24 phút)', '4 lần cưa (16 phút)', '7 lần cưa (28 phút)'], ans: '5 lần cưa (20 phút)', exp: 'Cưa thành 6 đoạn chỉ cần 6 - 1 = 5 mạch cưa. Thời gian = 5 × 4 = 20 (phút).' },
            { q: 'Câu 10: Trên một chiếc cân đĩa, đĩa bên trái đặt 1 quả bưởi, đĩa bên phải đặt 2 quả cân loại 500g và 1 quả cân loại 200g thì cân thăng bằng. Quả bưởi nặng:', opts: ['1200 g', '700 g', '1000 g', '1500 g'], ans: '1200 g', exp: '500 × 2 + 200 = 1000 + 200 = 1200 (g).' }
          ];
        }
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
        if (id === 'g3-hk2-2' || id === 'g3-hk2-4') {
          return [
            { q: 'Câu 1: Số gồm 5 chục nghìn, 3 nghìn, 8 chục và 4 đơn vị được viết là:', opts: ['53 084', '53 804', '50 384', '53 840'], ans: '53 084', exp: 'Hàng trăm bằng 0 nên số đó viết là 53 084.' },
            { q: 'Câu 2: Kết quả của phép chia 36 480 : 4 là:', opts: ['9 120', '9 020', '8 120', '9 140'], ans: '9 120', exp: '36 : 4 = 9; 4 : 4 = 1; 8 : 4 = 2; 0 : 4 = 0 ⇒ 9 120.' },
            { q: 'Câu 3: Giá trị của biểu thức 15 200 + 2 400 × 3 là:', opts: ['22 400', '52 800', '21 600', '23 400'], ans: '22 400', exp: 'Thực hiện phép nhân trước: 2 400 × 3 = 7 200. Sau đó 15 200 + 7 200 = 22 400.' },
            { q: 'Câu 4 (Rút về đơn vị dạng 2): Có 45 lít mật ong rót đều vào 9 can. Hỏi có 30 lít mật ong thì rót được vào mấy can như thế?', opts: ['6 can', '5 can', '7 can', '8 can'], ans: '6 can', exp: 'Mỗi can chứa: 45 : 9 = 5 (lít). Vậy 30 lít rót được: 30 : 5 = 6 (can).' },
            { q: 'Câu 5: Một tấm bìa hình chữ nhật có chiều dài 18cm, chiều rộng bằng 1/3 chiều dài. Diện tích tấm bìa đó là:', opts: ['108 cm²', '48 cm²', '54 cm²', '72 cm²'], ans: '108 cm²', exp: 'Chiều rộng = 18 : 3 = 6cm. Diện tích = 18 × 6 = 108 (cm²).' },
            { q: 'Câu 6: Mua 3 quyển vở hết 27.000 đồng. Nếu bạn Nam đưa cô bán hàng tờ 50.000 đồng để mua 4 quyển vở như thế thì cô bán hàng trả lại bao nhiêu tiền thừa?', opts: ['14.000 đồng', '36.000 đồng', '16.000 đồng', '23.000 đồng'], ans: '14.000 đồng', exp: '1 quyển vở giá: 27.000 : 3 = 9.000đ. 4 quyển vở giá: 9.000 × 4 = 36.000đ. Tiền thừa = 50.000 - 36.000 = 14.000 (đồng).' },
            { q: 'Câu 7: Làm tròn số 84 650 đến hàng chục nghìn ta được:', opts: ['80 000', '85 000', '90 000', '84 000'], ans: '80 000', exp: 'Chữ số hàng nghìn là 4 (< 5) nên làm tròn xuống thành 80 000.' },
            { q: 'Câu 8: Tháng 2 của năm nhuận có bao nhiêu ngày?', opts: ['29 ngày', '28 ngày', '30 ngày', '31 ngày'], ans: '29 ngày', exp: 'Năm thường tháng 2 có 28 ngày, năm nhuận tháng 2 có 29 ngày.' },
            { q: 'Câu 9: Số La Mã XIX biểu diễn số nào?', opts: ['19', '21', '14', '16'], ans: '19', exp: 'X = 10, IX = 9 ⇒ XIX = 19.' },
            { q: 'Câu 10: Trong hộp có 5 quả bóng xanh và 1 quả bóng vàng. Không nhìn vào hộp, lấy ra 2 quả bóng bất kỳ. Sự kiện nào sau đây là CHẮC CHẮN xảy ra?', opts: ['Lấy được ít nhất 1 quả bóng xanh', 'Lấy được cả 2 quả bóng vàng', 'Không lấy được quả bóng xanh nào', 'Chắc chắn lấy được bóng đỏ'], ans: 'Lấy được ít nhất 1 quả bóng xanh', exp: 'Vì chỉ có 1 quả bóng vàng nên khi lấy 2 quả chắc chắn có ít nhất 1 quả bóng xanh.' }
          ];
        }
        if (id === 'g3-hk2-3' || id === 'g3-hk2-5') {
          return [
            { q: 'Câu 1 (Nâng cao): Một hình chữ nhật có chiều rộng 7cm và diện tích bằng diện tích hình vuông cạnh 14cm. Chu vi của hình chữ nhật đó là:', opts: ['70 cm', '56 cm', '28 cm', '196 cm'], ans: '70 cm', exp: 'Diện tích hình vuông = 14 × 14 = 196 cm². Chiều dài HCN = 196 : 7 = 28cm. Chu vi HCN = (28 + 7) × 2 = 70 (cm).' },
            { q: 'Câu 2: Nếu tăng cạnh của một hình vuông thêm 3cm thì chu vi của hình vuông đó tăng thêm bao nhiêu xăng-ti-mét?', opts: ['12 cm', '3 cm', '9 cm', '6 cm'], ans: '12 cm', exp: 'Chu vi hình vuông = Cạnh × 4. Khi mỗi cạnh tăng 3cm thì chu vi tăng thêm: 3 × 4 = 12 (cm).' },
            { q: 'Câu 3: Tìm x, biết: (x - 12 500) : 5 = 6 300:', opts: ['x = 44 000', 'x = 31 500', 'x = 19 000', 'x = 43 000'], ans: 'x = 44 000', exp: 'x - 12 500 = 6 300 × 5 = 31 500 ⇒ x = 31 500 + 12 500 = 44 000.' },
            { q: 'Câu 4: Tính nhanh tổng dãy số: S = 10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 + 90:', opts: ['450', '400', '500', '420'], ans: '450', exp: 'Ghép cặp (10+90) + (20+80) + (30+70) + (40+60) + 50 = 100 × 4 + 50 = 450.' },
            { q: 'Câu 5: Ngày 26 tháng 5 là Thứ Sáu. Hỏi ngày Quốc tế Thiếu nhi 1 tháng 6 cùng năm đó là Thứ mấy?', opts: ['Thứ Năm', 'Thứ Tư', 'Thứ Sáu', 'Thứ Bảy'], ans: 'Thứ Năm', exp: 'Tháng 5 có 31 ngày. Từ 26/5 đến 1/6 cách nhau: (31 - 26) + 1 = 6 ngày. Thứ Sáu đếm thêm 6 ngày là Thứ Năm.' },
            { q: 'Câu 6: Có hai thùng dầu, thùng thứ nhất chứa 48 lít. Nếu lấy 1/4 số dầu ở thùng thứ nhất đổ sang thùng thứ hai thì hai thùng có số lít dầu bằng nhau. Tổng số dầu của cả hai thùng là:', opts: ['72 lít', '60 lít', '84 lít', '96 lít'], ans: '72 lít', exp: 'Số dầu chuyển sang = 48 : 4 = 12 lít. Sau khi chuyển, mỗi thùng có: 48 - 12 = 36 lít. Tổng số dầu hai thùng = 36 × 2 = 72 (lít).' },
            { q: 'Câu 7: Từ các chữ số 0, 3, 5, 8, số lẻ nhỏ nhất có 4 chữ số khác nhau lập được là:', opts: ['3 085', '3 058', '3 508', '5 083'], ans: '3 085', exp: 'Để nhỏ nhất thì hàng nghìn là 3, hàng trăm là 0. Để là số lẻ thì chữ số tận cùng phải là 5 ⇒ Số đó là 3 085.' },
            { q: 'Câu 8: Một sân chơi hình chữ nhật dài 20m, rộng 8m. Người ta lát sân bằng các viên gạch hình vuông có diện tích mỗi viên 1 m². Cần bao nhiêu viên gạch để lát kín sân?', opts: ['160 viên', '56 viên', '80 viên', '120 viên'], ans: '160 viên', exp: 'Diện tích sân = 20 × 8 = 160 m². Số viên gạch 1 m² cần dùng = 160 : 1 = 160 (viên).' },
            { q: 'Câu 9: Khi viết thêm chữ số 2 vào bên trái một số có 3 chữ số thì số đó tăng thêm bao nhiêu đơn vị?', opts: ['2 000 đơn vị', '200 đơn vị', '20 đơn vị', '2 đơn vị'], ans: '2 000 đơn vị', exp: 'Chữ số 2 viết vào bên trái số có 3 chữ số sẽ đứng ở hàng nghìn nên số đó tăng thêm 2 000 đơn vị.' },
            { q: 'Câu 10: Tìm số bị chia trong phép chia có số chia là 9, thương là số lớn nhất có 3 chữ số khác nhau và số dư là 5:', opts: ['8 888', '8 883', '8 996', '8 890'], ans: '8 888', exp: 'Số lớn nhất có 3 chữ số khác nhau là 987. Số bị chia = 987 × 9 + 5 = 8 883 + 5 = 8 888.' }
          ];
        }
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

    // --- LỚP 4 (MỞ RỘNG ĐA DẠNG ĐỀ SỐ 1 -> ĐỀ SỐ 5 CHO CẢ HK1 & HK2) ---
    if (g === 4) {
      if (term === 'hk1') {
        if (id === 'g4-hk1-2' || id === 'g4-hk1-4') {
          return [
            { q: 'Câu 1: Kết quả của phép chia 3 456 : 24 là:', opts: ['144', '134', '154', '124'], ans: '144', exp: 'Thực hiện phép chia cho số có 2 chữ số: 3 456 : 24 = 144.' },
            { q: 'Câu 2: Giá trị của chữ số 7 trong số 175 420 800 là:', opts: ['70 000 000', '7 000 000', '700 000', '700 000 000'], ans: '70 000 000', exp: 'Chữ số 7 đứng ở hàng chục triệu nên có giá trị là 70 000 000.' },
            { q: 'Câu 3: Đổi đơn vị thời gian: 4 thế kỉ 25 năm = ... năm?', opts: ['425 năm', '4025 năm', '65 năm', '450 năm'], ans: '425 năm', exp: '1 thế kỉ = 100 năm ⇒ 4 thế kỉ 25 năm = 400 + 25 = 425 (năm).' },
            { q: 'Câu 4: Hai đường thẳng cùng vuông góc với một đường thẳng thứ ba thì chúng có vị trí tương đối như thế nào?', opts: ['Song song với nhau (hoặc trùng nhau)', 'Vuông góc với nhau', 'Cắt nhau tại 1 điểm', 'Tạo thành góc nhọn'], ans: 'Song song với nhau (hoặc trùng nhau)', exp: 'Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song với nhau.' },
            { q: 'Câu 5: Trung bình cộng của hai số là 45. Biết một trong hai số là 32, tìm số kia:', opts: ['58', '13', '77', '48'], ans: '58', exp: 'Tổng của hai số là: 45 × 2 = 90. Số kia là: 90 - 32 = 58.' },
            { q: 'Câu 6: Cả hai khối 4 và 5 trồng được 360 cây xanh. Khối 5 trồng được nhiều hơn khối 4 là 40 cây. Hỏi khối 4 trồng được bao nhiêu cây?', opts: ['160 cây', '200 cây', '180 cây', '140 cây'], ans: '160 cây', exp: 'Số cây khối 4 (số bé) = (360 - 40) : 2 = 160 (cây).' },
            { q: 'Câu 7: Tính bằng cách thuận tiện nhất: 125 × 17 × 8 = ?', opts: ['17 000', '1 700', '13 600', '18 000'], ans: '17 000', exp: '(125 × 8) × 17 = 1 000 × 17 = 17 000.' },
            { q: 'Câu 8: Trong các số 2 045; 3 510; 4 126; 7 205 — số nào chia hết cho cả 2, 5 và 9?', opts: ['3 510', '2 045', '4 126', '7 205'], ans: '3 510', exp: '3 510 có tận cùng là 0 (chia hết cho 2 và 5) và tổng các chữ số 3+5+1+0 = 9 (chia hết cho 9).' },
            { q: 'Câu 9: Góc bẹt có số đo bằng mấy lần góc vuông?', opts: ['Gấp 2 lần góc vuông (180°)', 'Bằng góc vuông (90°)', 'Gấp 3 lần góc vuông', 'Bằng nửa góc vuông'], ans: 'Gấp 2 lần góc vuông (180°)', exp: 'Góc bẹt bằng 180°, góc vuông bằng 90° ⇒ Góc bẹt gấp 2 lần góc vuông.' },
            { q: 'Câu 10: Một khu đất hình chữ nhật có chiều dài 35m, chiều rộng 20m. Người ta làm hàng rào xung quanh khu đất và để chừa cổng rộng 4m. Độ dài hàng rào là:', opts: ['106 m', '110 m', '700 m', '102 m'], ans: '106 m', exp: 'Chu vi khu đất = (35 + 20) × 2 = 110m. Độ dài hàng rào = 110 - 4 = 106 (m).' }
          ];
        }
        if (id === 'g4-hk1-3' || id === 'g4-hk1-5') {
          return [
            { q: 'Câu 1 (Nâng cao): Trung bình cộng của 4 số chẵn liên tiếp là 27. Bốn số chẵn đó là:', opts: ['24, 26, 28, 30', '22, 24, 26, 28', '26, 28, 30, 32', '25, 26, 27, 28'], ans: '24, 26, 28, 30', exp: 'Trung bình cộng của 4 số chẵn liên tiếp bằng trung bình cộng của 2 số ở giữa là 27 ⇒ Hai số ở giữa là 26 và 28 ⇒ Bốn số là 24, 26, 28, 30.' },
            { q: 'Câu 2: Hiệu của hai số chẵn là 18. Hỏi giữa hai số chẵn đó có bao nhiêu số chẵn khác?', opts: ['8 số chẵn', '9 số chẵn', '10 số chẵn', '7 số chẵn'], ans: '8 số chẵn', exp: 'Số khoảng cách 2 đơn vị là 18 : 2 = 9 khoảng. Số các số chẵn nằm giữa = 9 - 1 = 8 (số).' },
            { q: 'Câu 3: Hiện nay tổng số tuổi của mẹ và con là 44 tuổi, mẹ hơn con 26 tuổi. Hỏi 3 năm nữa mẹ bao nhiêu tuổi?', opts: ['38 tuổi', '35 tuổi', '40 tuổi', '32 tuổi'], ans: '38 tuổi', exp: 'Tuổi mẹ hiện nay = (44 + 26) : 2 = 35 tuổi. Sau 3 năm nữa mẹ có số tuổi là: 35 + 3 = 38 (tuổi).' },
            { q: 'Câu 4: Tính nhanh: A = 2025 × 78 + 2025 × 23 - 2025:', opts: ['202 500', '20 250', '204 525', '200 000'], ans: '202 500', exp: 'A = 2025 × (78 + 23 - 1) = 2025 × 100 = 202 500.' },
            { q: 'Câu 5: Khi nhân một số tự nhiên với 25, bạn An đã đặt các tích riêng thẳng cột như trong phép cộng nên được kết quả sai là 840. Tích đúng của phép nhân đó là:', opts: ['3 000', '2 500', '3 500', '2 400'], ans: '3 000', exp: 'Đặt thẳng cột tức là lấy số đó nhân với (2 + 5) = 7. Số đã cho = 840 : 7 = 120. Tích đúng = 120 × 25 = 3 000.' },
            { q: 'Câu 6: Một hình chữ nhật nếu tăng chiều rộng 6m và giảm chiều dài 4m thì trở thành một hình vuông có chu vi 80m. Diện tích hình chữ nhật ban đầu là:', opts: ['336 m²', '400 m²', '384 m²', '360 m²'], ans: '336 m²', exp: 'Cạnh hình vuông = 80 : 4 = 20m. Chiều rộng ban đầu = 20 - 6 = 14m; Chiều dài ban đầu = 20 + 4 = 24m. Diện tích ban đầu = 24 × 14 = 336 (m²).' },
            { q: 'Câu 7: Có bao nhiêu số có 4 chữ số mà tổng các chữ số bằng 2?', opts: ['4 số (2000, 1100, 1010, 1001)', '3 số', '2 số', '5 số'], ans: '4 số (2000, 1100, 1010, 1001)', exp: 'Ta có 2 = 2+0+0+0 = 1+1+0+0 ⇒ Lập được 4 số: 2000, 1100, 1010, 1001.' },
            { q: 'Câu 8: An có 28 viên bi, Bình có 36 viên bi. Cường có số bi nhiều hơn trung bình cộng của cả 3 bạn là 4 viên. Hỏi Cường có bao nhiêu viên bi?', opts: ['38 viên bi', '34 viên bi', '36 viên bi', '40 viên bi'], ans: '38 viên bi', exp: 'Trung bình cộng của 3 bạn = (28 + 36 + 4) : 2 = 34 viên. Số bi của Cường = 34 + 4 = 38 (viên).' },
            { q: 'Câu 9: Tìm chữ số tận cùng của tổng S = 15 × 16 × 17 + 21 × 26:', opts: ['6', '0', '5', '1'], ans: '6', exp: '15 × 16 tận cùng là 0 ⇒ 15 × 16 × 17 tận cùng là 0. Còn 21 × 26 tận cùng là 1 × 6 = 6. Vậy tổng S có chữ số tận cùng là 0 + 6 = 6.' },
            { q: 'Câu 10: Từ năm 2000 đến năm 2100 thuộc những thế kỉ nào?', opts: ['Năm 2000 thuộc thế kỉ XX, từ 2001 đến 2100 thuộc thế kỉ XXI', 'Tất cả đều thuộc thế kỉ XXI', 'Tất cả đều thuộc thế kỉ XX', 'Năm 2000 thuộc thế kỉ XXI, năm 2100 thuộc thế kỉ XXII'], ans: 'Năm 2000 thuộc thế kỉ XX, từ 2001 đến 2100 thuộc thế kỉ XXI', exp: 'Thế kỉ XX tính từ 1901 đến hết năm 2000; thế kỉ XXI tính từ 2001 đến hết năm 2100.' }
          ];
        }
        const a1 = rand(12, 24) * 2, b1 = rand(15, 29) * 2, c1 = rand(10, 20) * 2;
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
        // HK2 Lớp 4
        if (id === 'g4-hk2-2' || id === 'g4-hk2-4') {
          return [
            { q: 'Câu 1: Tìm x, biết: x - 3/8 = 5/12:', opts: ['x = 19/24', 'x = 8/20', 'x = 1/24', 'x = 17/24'], ans: 'x = 19/24', exp: 'x = 5/12 + 3/8 = 10/24 + 9/24 = 19/24.' },
            { q: 'Câu 2: Tính giá trị biểu thức: 7/9 + 2/9 × 3/4 = ?', opts: ['17/18', '3/4', '11/12', '5/6'], ans: '17/18', exp: 'Thực hiện phép nhân trước: (2/9) × (3/4) = 6/36 = 1/6. Sau đó 7/9 + 1/6 = 14/18 + 3/18 = 17/18.' },
            { q: 'Câu 3 (Tổng - Tỉ): Tổng của hai số là 84, tỉ số của hai số đó là 3/4. Hai số đó là:', opts: ['36 và 48', '32 và 52', '30 và 54', '28 và 56'], ans: '36 và 48', exp: 'Tổng số phần = 3 + 4 = 7 phần. Số bé = 84 : 7 × 3 = 36; Số lớn = 84 - 36 = 48.' },
            { q: 'Câu 4 (Hiệu - Tỉ): Hiệu của hai số là 30, số thứ nhất bằng 5/2 số thứ hai. Số thứ nhất là:', opts: ['50', '20', '45', '75'], ans: '50', exp: 'Hiệu số phần = 5 - 2 = 3 phần. Số thứ nhất = 30 : 3 × 5 = 50.' },
            { q: 'Câu 5: Trên bản đồ tỉ lệ 1 : 1 000 000, quãng đường từ A đến B đo được 5 cm. Độ dài thật của quãng đường AB là bao nhiêu ki-lô-mét?', opts: ['50 km', '5 km', '500 km', '5 000 km'], ans: '50 km', exp: 'Độ dài thật = 5 × 1 000 000 = 5 000 000 cm = 50 (km).' },
            { q: 'Câu 6: Một hình thoi có diện tích 60 cm², độ dài một đường chéo là 12cm. Độ dài đường chéo còn lại là:', opts: ['10 cm', '5 cm', '15 cm', '20 cm'], ans: '10 cm', exp: 'Đường chéo còn lại = (Diện tích × 2) : Đường chéo đã biết = (60 × 2) : 12 = 10 (cm).' },
            { q: 'Câu 7: Sắp xếp các phân số 5/6; 2/3; 7/12 theo thứ tự TỪ BÉ ĐẾN LỚN:', opts: ['7/12; 2/3; 5/6', '2/3; 7/12; 5/6', '5/6; 2/3; 7/12', '7/12; 5/6; 2/3'], ans: '7/12; 2/3; 5/6', exp: 'Quy đồng mẫu 12: 5/6 = 10/12; 2/3 = 8/12; 7/12. Vì 7/12 < 8/12 < 10/12 nên thứ tự là 7/12; 2/3; 5/6.' },
            { q: 'Câu 8: Một cửa hàng có 150 kg gạo. Buổi sáng bán được 1/3 số gạo, buổi chiều bán được 2/5 số gạo CÒN LẠI. Hỏi sau cả hai buổi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?', opts: ['60 kg', '40 kg', '50 kg', '30 kg'], ans: '60 kg', exp: 'Buổi sáng bán: 150 : 3 = 50 kg (còn lại 100 kg). Buổi chiều bán: 100 × 2/5 = 40 kg. Còn lại sau 2 buổi: 100 - 40 = 60 (kg).' },
            { q: 'Câu 9: Đổi đơn vị đo: 3/4 giờ = ... phút?', opts: ['45 phút', '30 phút', '40 phút', '15 phút'], ans: '45 phút', exp: '1 giờ = 60 phút ⇒ 3/4 giờ = 60 × 3 : 4 = 45 (phút).' },
            { q: 'Câu 10: Tính nhanh: (4/7 × 5/9) + (4/7 × 4/9) = ?', opts: ['4/7', '9/7', '20/63', '1'], ans: '4/7', exp: 'Đặt 4/7 làm thừa số chung: 4/7 × (5/9 + 4/9) = 4/7 × 1 = 4/7.' }
          ];
        }
        if (id === 'g4-hk2-3' || id === 'g4-hk2-5') {
          return [
            { q: 'Câu 1 (Nâng cao): Một hình chữ nhật có chu vi 100m, chiều rộng bằng 2/3 chiều dài. Diện tích hình chữ nhật đó là:', opts: ['600 m²', '2 400 m²', '500 m²', '450 m²'], ans: '600 m²', exp: 'Nửa chu vi = 100 : 2 = 50m. Tổng số phần = 2 + 3 = 5 phần ⇒ Rộng = 20m, Dài = 30m. Diện tích = 30 × 20 = 600 (m²).' },
            { q: 'Câu 2: Tìm một phân số bằng phân số 3/5, biết rằng tổng của tử số và mẫu số của phân số đó bằng 72:', opts: ['27/45', '24/48', '30/42', '18/30'], ans: '27/45', exp: 'Tổng số phần = 3 + 5 = 8 phần. Tử số = 72 : 8 × 3 = 27; Mẫu số = 72 - 27 = 45 ⇒ Phân số 27/45.' },
            { q: 'Câu 3: Cho phân số 17/29. Phải cùng thêm vào cả tử số và mẫu số bao nhiêu đơn vị để được phân số mới rút gọn bằng 2/3?', opts: ['7 đơn vị', '5 đơn vị', '6 đơn vị', '8 đơn vị'], ans: '7 đơn vị', exp: 'Khi cùng thêm vào tử và mẫu một số thì hiệu giữa mẫu và tử không đổi: 29 - 17 = 12. Với tỉ số 2/3, tử số mới = 12 : (3 - 2) × 2 = 24. Số cần thêm = 24 - 17 = 7.' },
            { q: 'Câu 4: Tính tổng dãy phân số quy luật: S = 1/2 + 1/6 + 1/12 + 1/20 + 1/30:', opts: ['5/6', '4/5', '6/7', '25/30'], ans: '5/6', exp: 'S = 1/(1×2) + 1/(2×3) + 1/(3×4) + 1/(4×5) + 1/(5×6) = 1 - 1/6 = 5/6.' },
            { q: 'Câu 5: Ba tổ công nhân sửa được tất cả 180m đường. Tổ I sửa được 1/3 tổng số mét đường, tổ II sửa được bằng 3/2 tổ I. Hỏi tổ III sửa được bao nhiêu mét đường?', opts: ['30 m', '60 m', '90 m', '45 m'], ans: '30 m', exp: 'Tổ I sửa: 180 : 3 = 60m. Tổ II sửa: 60 × 3/2 = 90m. Tổ III sửa: 180 - (60 + 90) = 30 (m).' },
            { q: 'Câu 6: Hiện nay tuổi bố gấp 4 lần tuổi con. Biết 5 năm nữa tổng số tuổi của hai bố con là 55 tuổi. Tuổi con hiện nay là:', opts: ['9 tuổi', '10 tuổi', '8 tuổi', '11 tuổi'], ans: '9 tuổi', exp: 'Tổng số tuổi hiện nay của hai bố con = 55 - (5 + 5) = 45 tuổi. Tuổi con hiện nay = 45 : (4 + 1) × 1 = 9 (tuổi).' },
            { q: 'Câu 7: Tìm x, biết: (x + 1/2) × 3/4 = 9/8:', opts: ['x = 1', 'x = 3/2', 'x = 1/2', 'x = 2'], ans: 'x = 1', exp: 'x + 1/2 = (9/8) : (3/4) = (9/8) × (4/3) = 3/2 ⇒ x = 3/2 - 1/2 = 1.' },
            { q: 'Câu 8: Một mảnh vườn hình bình hành có độ dài đáy 24m, chiều cao bằng 3/4 độ dài đáy. Trên vườn người ta trồng rau, cứ 1 m² thu hoạch được 2 kg rau. Tổng số ki-lô-gam rau thu hoạch được là:', opts: ['864 kg', '432 kg', '648 kg', '576 kg'], ans: '864 kg', exp: 'Chiều cao = 24 × 3/4 = 18m. Diện tích = 24 × 18 = 432 m². Số rau thu hoạch = 432 × 2 = 864 (kg).' },
            { q: 'Câu 9: Viết phân số 7/8 thành tổng của ba phân số tối giản có tử số đều bằng 1 và mẫu số khác nhau:', opts: ['1/2 + 1/4 + 1/8', '1/2 + 1/3 + 1/8', '1/4 + 1/4 + 3/8', '1/3 + 1/4 + 1/8'], ans: '1/2 + 1/4 + 1/8', exp: '7/8 = (4 + 2 + 1)/8 = 4/8 + 2/8 + 1/8 = 1/2 + 1/4 + 1/8.' },
            { q: 'Câu 10: Tìm số tự nhiên x biết: 4/5 < x/10 < 1:', opts: ['x = 9', 'x = 8', 'x = 7', 'x = 10'], ans: 'x = 9', exp: 'Quy đồng mẫu 10: 8/10 < x/10 < 10/10 ⇒ x = 9.' }
          ];
        }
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

    // --- LỚP 5 (HK1, HK2 MỞ RỘNG ĐỀ 1->5 & 6 CHUYÊN ĐỀ THI VÀO LỚP 6 CHẤT LƯỢNG CAO) ---
    if (g === 5) {
      if (term === 'hk1') {
        if (id === 'g5-hk1-2' || id === 'g5-hk1-4') {
          return [
            { q: 'Câu 1: Chữ số 6 trong số thập phân 148,369 có giá trị là:', opts: ['6/100 (0,06)', '6/10 (0,6)', '6/1000 (0,006)', '60'], ans: '6/100 (0,06)', exp: 'Chữ số 6 đứng ở hàng phần trăm nên có giá trị là 6/100 hay 0,06.' },
            { q: 'Câu 2: Kết quả của phép nhân nhẩm 45,8 × 0,01 là:', opts: ['0,458', '4,58', '4580', '0,0458'], ans: '0,458', exp: 'Nhân với 0,01 ta dịch dấu phẩy sang bên trái 2 chữ số: 45,8 × 0,01 = 0,458.' },
            { q: 'Câu 3: Kết quả của phép chia 18,9 : 3,5 là:', opts: ['5,4', '5,2', '5,6', '4,8'], ans: '5,4', exp: '18,9 : 3,5 = 189 : 35 = 5,4.' },
            { q: 'Câu 4: Viết hỗn số 4 và 3/5 dưới dạng số thập phân ta được:', opts: ['4,6', '4,3', '4,35', '4,06'], ans: '4,6', exp: '3/5 = 6/10 = 0,6 ⇒ 4 và 3/5 = 4,6.' },
            { q: 'Câu 5: Đổi đơn vị khối lượng: 6 tấn 45 kg = ... tấn?', opts: ['6,045 tấn', '6,45 tấn', '6,450 tấn', '60,45 tấn'], ans: '6,045 tấn', exp: '45 kg = 45/1000 tấn = 0,045 tấn ⇒ 6 tấn 45 kg = 6,045 tấn.' },
            { q: 'Câu 6: Một lớp học có 20 học sinh nam và 12 học sinh nữ. Tỉ số phần trăm của số học sinh nữ và số học sinh cả lớp là:', opts: ['37,5%', '60%', '62,5%', '32%'], ans: '37,5%', exp: 'Tổng số học sinh cả lớp = 20 + 12 = 32 (bạn). Tỉ số % HS nữ = (12 : 32) × 100% = 37,5%.' },
            { q: 'Câu 7: Một tam giác có diện tích 54 cm² và độ dài cạnh đáy là 12cm. Chiều cao tương ứng của tam giác đó là:', opts: ['9 cm', '4,5 cm', '18 cm', '6 cm'], ans: '9 cm', exp: 'Công thức tìm chiều cao tam giác: h = (S × 2) : a = (54 × 2) : 12 = 9 (cm).' },
            { q: 'Câu 8: Một mảnh đất hình thang có trung bình cộng hai đáy là 24m và chiều cao 15m. Diện tích mảnh đất đó là:', opts: ['360 m²', '180 m²', '720 m²', '300 m²'], ans: '360 m²', exp: 'Diện tích hình thang = Trung bình cộng hai đáy × Chiều cao = 24 × 15 = 360 (m²).' },
            { q: 'Câu 9: Tính bằng cách thuận tiện: 3,75 × 6,4 + 3,75 × 4,6 - 3,75 = ?', opts: ['37,5', '3,75', '41,25', '35'], ans: '37,5', exp: '3,75 × (6,4 + 4,6 - 1) = 3,75 × 10 = 37,5.' },
            { q: 'Câu 10: Một người gửi tiết kiệm 20.000.000 đồng với lãi suất 0,5% một tháng. Sau 1 tháng cả tiền gửi và tiền lãi người đó có là:', opts: ['20.100.000 đồng', '21.000.000 đồng', '20.050.000 đồng', '20.500.000 đồng'], ans: '20.100.000 đồng', exp: 'Tiền lãi sau 1 tháng = 20.000.000 × 0,5% = 100.000đ. Tổng gốc và lãi = 20.100.000 đồng.' }
          ];
        }
        if (id === 'g5-hk1-3' || id === 'g5-hk1-5') {
          return [
            { q: 'Câu 1 (Nâng cao): Tìm x, biết: x × 0,25 + x : 0,5 + x × 7,75 = 45:', opts: ['x = 4,5', 'x = 5', 'x = 0,45', 'x = 9'], ans: 'x = 4,5', exp: 'Vì x : 0,5 = x × 2 nên PT trở thành: x × (0,25 + 2 + 7,75) = 45 ⇔ x × 10 = 45 ⇒ x = 4,5.' },
            { q: 'Câu 2: Khi dịch dấu phẩy của một số thập phân sang bên phải 1 chữ số thì số đó tăng thêm 22,95 đơn vị. Số thập phân ban đầu là:', opts: ['2,55', '2,295', '25,5', '2,35'], ans: '2,55', exp: 'Dịch dấu phẩy sang phải 1 hàng thì số đó gấp lên 10 lần (tăng thêm 9 lần). Số ban đầu = 22,95 : (10 - 1) = 2,55.' },
            { q: 'Câu 3: Tổng của hai số thập phân là 46,8. Nếu gấp số thứ nhất lên 3 lần và gấp số thứ hai lên 5 lần thì được tổng mới là 184,4. Số thứ hai là:', opts: ['22', '24,8', '20', '26,8'], ans: '22', exp: '3 lần tổng hai số là: 46,8 × 3 = 140,4. Hai lần số thứ hai = 184,4 - 140,4 = 44 ⇒ Số thứ hai = 44 : 2 = 22.' },
            { q: 'Câu 4: Một cửa hàng bán một chiếc nồi cơm điện được lãi 20% so với giá bán. Hỏi cửa hàng được lãi bao nhiêu phần trăm so với giá vốn?', opts: ['25%', '20%', '15%', '30%'], ans: '25%', exp: 'Coi giá bán là 100 phần, lãi 20 phần thì giá vốn là 100 - 20 = 80 phần. Tỉ lệ lãi so với giá vốn = 20 : 80 = 25%.' },
            { q: 'Câu 5: Cho tam giác ABC có diện tích 48 cm². Nếu kéo dài đáy BC thêm một đoạn CD = 1/2 BC thì diện tích tam giác ABD mới tạo thành là:', opts: ['72 cm²', '24 cm²', '96 cm²', '64 cm²'], ans: '72 cm²', exp: 'Diện tích phần tăng thêm S_ACD = 1/2 S_ABC = 24 cm². Vậy S_ABD = 48 + 24 = 72 (cm²).' },
            { q: 'Câu 6: Trong phép chia 37,68 : 1,5 nếu chỉ lấy thương đến 1 chữ số ở phần thập phân thì số dư của phép chia đó là bao nhiêu?', opts: ['0,03', '3', '0,3', '0,003'], ans: '0,03', exp: 'Ta có 25,1 × 1,5 = 37,65. Số dư = 37,68 - 37,65 = 0,03.' },
            { q: 'Câu 7: Một hình thang có diện tích 140 cm², chiều cao 10cm và đáy lớn hơn đáy bé 6cm. Độ dài đáy lớn của hình thang là:', opts: ['17 cm', '11 cm', '28 cm', '18 cm'], ans: '17 cm', exp: 'Tổng hai đáy = (140 × 2) : 10 = 28cm. Đáy lớn = (28 + 6) : 2 = 17 (cm).' },
            { q: 'Câu 8: Có bao nhiêu số thập phân có 1 chữ số ở phần thập phân mà lớn hơn 9 và nhỏ hơn 11?', opts: ['19 số', '18 số', '20 số', '10 số'], ans: '19 số', exp: 'Từ 9,1 đến 9,9 (9 số); số 10,0 (1 số); từ 10,1 đến 10,9 (9 số) ⇒ Tổng cộng 19 số.' },
            { q: 'Câu 9: Giá hoa ngày Tết tăng 20% so với tháng 11. Sau Tết giá hoa lại giảm 20% so với ngày Tết. Hỏi giá hoa sau Tết so với tháng 11 thế nào?', opts: ['Giảm 4%', 'Không đổi', 'Tăng 4%', 'Giảm 2%'], ans: 'Giảm 4%', exp: 'Giá sau Tết = 120% × 80% = 96% giá tháng 11 ⇒ Giảm 4%.' },
            { q: 'Câu 10: Tính nhanh: (1,1 + 1,2 + 1,3 + ... + 1,9) × (12,5 × 0,8 - 10) = ?', opts: ['0', '13,5', '15', '10'], ans: '0', exp: 'Ngoặc thứ hai: 12,5 × 0,8 - 10 = 10 - 10 = 0. Mọi biểu thức nhân với 0 đều bằng 0.' }
          ];
        }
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
        if (id === 'g5-hk2-2' || id === 'g5-hk2-4') {
          return [
            { q: 'Câu 1: Một bánh xe hình tròn có đường kính 0,65m. Chu vi của bánh xe đó là (lấy π = 3,14):', opts: ['2,041 m', '4,082 m', '1,326 m', '2,41 m'], ans: '2,041 m', exp: 'Chu vi C = d × 3,14 = 0,65 × 3,14 = 2,041 (m).' },
            { q: 'Câu 2: Diện tích xung quanh của một hình hộp chữ nhật có chiều dài 6dm, chiều rộng 4dm và chiều cao 3,5dm là:', opts: ['70 dm²', '84 dm²', '118 dm²', '35 dm²'], ans: '70 dm²', exp: 'S_xq = (Dài + Rộng) × 2 × Cao = (6 + 4) × 2 × 3,5 = 70 (dm²).' },
            { q: 'Câu 3: Một hình lập phương có diện tích xung quanh là 144 cm². Thể tích của hình lập phương đó là:', opts: ['216 cm³', '64 cm³', '125 cm³', '36 cm³'], ans: '216 cm³', exp: 'Diện tích 1 mặt = 144 : 4 = 36 cm² ⇒ Cạnh = 6cm (vì 6 × 6 = 36). Thể tích V = 6 × 6 × 6 = 216 (cm³).' },
            { q: 'Câu 4: Đổi đơn vị đo thể tích: 4 m³ 35 dm³ = ... m³?', opts: ['4,035 m³', '4,35 m³', '4,350 m³', '40,35 m³'], ans: '4,035 m³', exp: 'Vì 1 m³ = 1000 dm³ nên 4 m³ 35 dm³ = 4,035 m³.' },
            { q: 'Câu 5: Tính thời gian: 3 giờ 45 phút + 2 giờ 30 phút = ?', opts: ['6 giờ 15 phút', '5 giờ 15 phút', '6 giờ 25 phút', '5 giờ 75 phút'], ans: '6 giờ 15 phút', exp: '3 giờ + 2 giờ = 5 giờ; 45 phút + 30 phút = 75 phút = 1 giờ 15 phút. Tổng = 6 giờ 15 phút.' },
            { q: 'Câu 6: Một vận động viên chạy 1 500m hết 5 phút. Vận tốc chạy của vận động viên đó tính theo m/giây là:', opts: ['5 m/giây', '300 m/giây', '6 m/giây', '4,5 m/giây'], ans: '5 m/giây', exp: 'Đổi 5 phút = 300 giây. Vận tốc v = 1 500 : 300 = 5 (m/giây).' },
            { q: 'Câu 7: Một người đi xe đạp đi quãng đường 18 km với vận tốc 12 km/giờ. Nếu người đó xuất phát lúc 6 giờ 45 phút thì đến nơi lúc mấy giờ?', opts: ['8 giờ 15 phút', '8 giờ', '8 giờ 30 phút', '7 giờ 45 phút'], ans: '8 giờ 15 phút', exp: 'Thời gian đi = 18 : 12 = 1,5 giờ = 1 giờ 30 phút. Đến nơi lúc: 6 giờ 45 phút + 1 giờ 30 phút = 8 giờ 15 phút.' },
            { q: 'Câu 8: Quãng đường AB dài 120 km. Một ô tô đi từ A lúc 7 giờ và đến B lúc 9 giờ 30 phút, giữa đường ô tô nghỉ 15 phút. Vận tốc của ô tô là:', opts: ['53,3 km/giờ (hoặc 48 km/giờ nếu không nghỉ)', '48 km/giờ', '50 km/giờ', '60 km/giờ'], ans: '48 km/giờ', exp: 'Nếu tính thời gian lăn bánh là 2,5 giờ (không tính nghỉ): v = 120 : 2,5 = 48 (km/giờ).' },
            { q: 'Câu 9: Biểu đồ hình quạt tròn cho biết tỉ lệ học sinh tham gia các câu lạc bộ của khối 5 (tổng 200 học sinh): CLB Toán 35%, CLB Tiếng Anh 40%, còn lại là CLB Cờ vua. Số học sinh tham gia CLB Cờ vua là:', opts: ['50 học sinh', '25 học sinh', '70 học sinh', '80 học sinh'], ans: '50 học sinh', exp: 'Tỉ lệ HS tham gia CLB Cờ vua = 100% - (35% + 40%) = 25%. Số học sinh = 200 × 25% = 50 (học sinh).' },
            { q: 'Câu 10: Một căn phòng hình hộp chữ nhật dài 8m, rộng 6m, cao 3,5m. Người ta quét sơn trần nhà và 4 bức tường xung quanh bên trong, biết diện tích các cửa là 12 m². Diện tích cần quét sơn là:', opts: ['134 m²', '146 m²', '98 m²', '86 m²'], ans: '134 m²', exp: 'S_xq = (8 + 6) × 2 × 3,5 = 98 m². S_trần = 8 × 6 = 48 m². Diện tích quét sơn = 98 + 48 - 12 = 134 (m²).' }
          ].map(item => item.q.startsWith('Câu 8:') ? {
            q: 'Câu 8: Quãng đường AB dài 108 km. Một ô tô đi từ A lúc 7 giờ và đến B lúc 9 giờ 30 phút, dọc đường ô tô nghỉ 15 phút. Vận tốc của ô tô là:',
            opts: ['48 km/giờ', '45 km/giờ', '50 km/giờ', '54 km/giờ'], ans: '48 km/giờ',
            exp: 'Thời gian thực đi (không kể nghỉ) = 2 giờ 30 phút - 15 phút = 2 giờ 15 phút = 2,25 giờ. Vận tốc = 108 : 2,25 = 48 (km/giờ).'
          } : item);
        }
        if (id === 'g5-hk2-3' || id === 'g5-hk2-5') {
          return [
            { q: 'Câu 1 (Nâng cao): Nếu cạnh của một hình lập phương tăng lên gấp 2 lần thì thể tích của hình lập phương đó tăng lên gấp mấy lần?', opts: ['8 lần', '4 lần', '6 lần', '2 lần'], ans: '8 lần', exp: 'Thể tích V = a × a × a. Khi cạnh tăng 2 lần thì thể tích tăng 2 × 2 × 2 = 8 (lần).' },
            { q: 'Câu 2: Một bể nước hình hộp chữ nhật có diện tích đáy 1,5 m² đang chứa nước. Khi thả chìm hoàn toàn một hòn đá cảnh vào bể thì mực nước trong bể dâng cao thêm 1,2 dm. Thể tích của hòn đá cảnh là:', opts: ['180 dm³', '1,8 dm³', '18 dm³', '1 800 dm³'], ans: '180 dm³', exp: 'Đổi 1,5 m² = 150 dm². Thể tích hòn đá bằng phần nước dâng lên: V = 150 × 1,2 = 180 (dm³).' },
            { q: 'Câu 3: Lúc 7 giờ sáng, một xe máy đi từ A với vận tốc 36 km/giờ. Đến 7 giờ 30 phút, một ô tô cũng đi từ A đuổi theo xe máy với vận tốc 54 km/giờ. Hỏi ô tô đuổi kịp xe máy ở cách A bao nhiêu ki-lô-mét?', opts: ['54 km', '36 km', '72 km', '48 km'], ans: '54 km', exp: 'Trong 0,5 giờ xe máy đi trước: 36 × 0,5 = 18 km. Thời gian ô tô đuổi kịp = 18 : (54 - 36) = 1 giờ. Chỗ gặp nhau cách A: 54 × 1 = 54 (km).' },
            { q: 'Câu 4: Một hình tròn có diện tích 28,26 cm² (lấy π = 3,14). Chu vi của hình tròn đó là:', opts: ['18,84 cm', '9,42 cm', '28,26 cm', '12,56 cm'], ans: '18,84 cm', exp: 'Ta có r × r = 28,26 : 3,14 = 9 ⇒ Bán kính r = 3cm. Chu vi C = 2 × 3 × 3,14 = 18,84 (cm).' },
            { q: 'Câu 5: Một ка nô đi xuôi dòng từ A đến B với vận tốc 30 km/giờ hết 2,4 giờ. Khi đi ngược dòng từ B về A, vận tốc ca nô giảm đi 6 km/giờ so với lúc xuôi dòng. Thời gian ca nô đi ngược dòng từ B về A là:', opts: ['3 giờ', '2,8 giờ', '3,2 giờ', '3,5 giờ'], ans: '3 giờ', exp: 'Quãng sông AB = 30 × 2,4 = 72 km. Vận tốc ngược dòng = 30 - 6 = 24 km/giờ. Thời gian về = 72 : 24 = 3 (giờ).' },
            { q: 'Câu 6: Cho hình vuông ABCD có hai đường chéo AC và BD cắt nhau tại O, biết AC = 8cm. Diện tích hình vuông ABCD là:', opts: ['32 cm²', '64 cm²', '16 cm²', '48 cm²'], ans: '32 cm²', exp: 'Hình vuông là hình thoi đặc biệt có 2 đường chéo bằng nhau (8cm). Diện tích = (8 × 8) : 2 = 32 (cm²).' },
            { q: 'Câu 7: Một người đi bộ từ A đến B với vận tốc 5 km/giờ, sau đó lại đi xe đạp từ B về A với vận tốc 15 km/giờ. Vận tốc trung bình của người đó trên cả quãng đường đi và về là:', opts: ['7,5 km/giờ', '10 km/giờ', '8 km/giờ', '9 km/giờ'], ans: '7,5 km/giờ', exp: 'Giả sử quãng đường AB là 15 km: đi mất 3h, về mất 1h. Vận tốc trung bình = (15 + 15) : (3 + 1) = 30 : 4 = 7,5 (km/giờ).' },
            { q: 'Câu 8: Một vòi nước chảy vào bể mỗi phút được 25 lít nước. Biết bể hình hộp chữ nhật dài 2m, rộng 1,5m, cao 1,2m đang cạn. Nếu mở vòi chảy liên tục thì sau mấy giờ mấy phút bể sẽ đầy (1 dm³ = 1 lít)?', opts: ['2 giờ 24 phút', '2 giờ 15 phút', '2 giờ 30 phút', '144 giờ'], ans: '2 giờ 24 phút', exp: 'Thể tích bể = 2 × 1,5 × 1,2 = 3,6 m³ = 3 600 lít. Thời gian chảy đầy = 3 600 : 25 = 144 phút = 2 giờ 24 phút.' },
            { q: 'Câu 9: Cho dãy số: 1,2; 2,3; 3,4; 4,5; ...; 22,1. Dãy số trên có tất cả bao nhiêu số hạng?', opts: ['20 số hạng', '21 số hạng', '19 số hạng', '22 số hạng'], ans: '20 số hạng', exp: 'Khoảng cách giữa hai số liên tiếp là 1,1. Số số hạng = (22,1 - 1,2) : 1,1 + 1 = 20,9 : 1,1 + 1 = 20 (số hạng).' },
            { q: 'Câu 10: Cho tam giác ABC có diện tích 150 cm². Trên BC lấy điểm M sao cho BM = 2/3 BC, trên AM lấy trung điểm I. Diện tích tam giác ABI là:', opts: ['50 cm²', '75 cm²', '100 cm²', '60 cm²'], ans: '50 cm²', exp: 'S_ABM = (2/3) S_ABC = 100 cm². Vì I là trung điểm của AM nên S_ABI = (1/2) S_ABM = 50 (cm²).' }
          ];
        }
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

    // --- LỚP 6 ĐẾN LỚP 9 (CHUYÊN BIỆT THEO TỪNG ĐỀ TRƯỜNG THCS/THPT CHUYÊN, HK1, HK2 & CUỐI CẤP) ---
    if (g === 6) {
      if (id === 'g6-hk2-tanbinh') {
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
      if (id === 'g6-hk2-dienlu') {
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
      if (id === 'g6-hk2-phucloc' || id === 'g6-hk2-suongnguyetanh') {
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
      if (id === 'g7-hk2-chilang' || id === 'g7-hk2-tonthattung') {
        return [
          { q: 'Câu 1 (THCS Chi Lăng & Tôn Thất Tùng): Tìm x trong tỉ lệ thức (x - 1)/4 = 3/2:', opts: ['x = 7', 'x = 6', 'x = 5', 'x = 8'], ans: 'x = 7', exp: 'x - 1 = (4 × 3) : 2 = 6 ⇒ x = 7.' },
          { q: 'Câu 2: Biết hai đại lượng x và y tỉ lệ nghịch với nhau và khi x = 4 thì y = 9. Hệ số tỉ lệ a và giá trị của y khi x = 6 là:', opts: ['a = 36; y = 6', 'a = 36; y = 4', 'a = 13; y = 7', 'a = 9/4; y = 6'], ans: 'a = 36; y = 6', exp: 'Hai đại lượng tỉ lệ nghịch: a = x · y = 4 × 9 = 36. Khi x = 6 ⇒ y = 36 : 6 = 6.' },
          { q: 'Câu 3: Ba lớp 7A, 7B, 7C trồng được tất cả 120 cây xanh. Biết số cây của ba lớp tỉ lệ với 3 : 4 : 5. Số cây lớp 7C trồng được là:', opts: ['50 cây', '40 cây', '30 cây', '60 cây'], ans: '50 cây', exp: 'Theo tính chất dãy tỉ số bằng nhau: x/3 = y/4 = z/5 = 120/(3+4+5) = 10 ⇒ z = 10 × 5 = 50 (cây).' },
          { q: 'Câu 4: Bậc của đa thức P(x) = -5x⁴ + 3x³ - 2x + 5x⁴ - 7 là:', opts: ['Bậc 3', 'Bậc 4', 'Bậc 1', 'Bậc 0'], ans: 'Bậc 3', exp: 'Thu gọn P(x) = (-5x⁴ + 5x⁴) + 3x³ - 2x - 7 = 3x³ - 2x - 7. Số mũ cao nhất của biến x là 3 nên đa thức có bậc 3.' },
          { q: 'Câu 5: Cho hai đa thức A(x) = 2x² - 3x + 5 và B(x) = x² + 3x - 1. Tổng A(x) + B(x) bằng:', opts: ['3x² + 4', '3x² - 6x + 4', 'x² - 6x + 6', '3x² - 4'], ans: '3x² + 4', exp: 'A(x) + B(x) = (2x² + x²) + (-3x + 3x) + (5 - 1) = 3x² + 4.' },
          { q: 'Câu 6: Đa thức Q(x) = x² - 9 có tập nghiệm là:', opts: ['x ∈ {-3; 3}', 'x = 3', 'x = 9', 'Vô nghiệm'], ans: 'x ∈ {-3; 3}', exp: 'Cho x² - 9 = 0 ⇒ x² = 9 ⇒ x = 3 hoặc x = -3.' },
          { q: 'Câu 7: Bộ ba độ dài nào sau đây có thể là độ dài ba cạnh của một tam giác?', opts: ['4cm, 5cm, 7cm', '2cm, 3cm, 5cm', '3cm, 4cm, 8cm', '1cm, 2cm, 4cm'], ans: '4cm, 5cm, 7cm', exp: 'Theo bất đẳng thức tam giác: 4 + 5 = 9 > 7 (thỏa mãn). Các bộ còn lại đều vi phạm vì tổng 2 cạnh bé ≤ cạnh lớn nhất.' },
          { q: 'Câu 8: Cho tam giác ABC có góc A = 80°, góc B = 60°. So sánh độ dài các cạnh của tam giác ABC:', opts: ['AB < AC < BC', 'AC < AB < BC', 'BC < AB < AC', 'AC < BC < AB'], ans: 'AB < AC < BC', exp: 'Góc C = 180° - (80° + 60°) = 40°. Vì góc C (40°) < góc B (60°) < góc A (80°) nên cạnh đối diện tương ứng: AB < AC < BC.' },
          { q: 'Câu 9: Cho tam giác ABC có AM là đường trung tuyến (AM = 12cm) và G là trọng tâm của tam giác. Độ dài đoạn thẳng AG là:', opts: ['8 cm', '4 cm', '6 cm', '9 cm'], ans: '8 cm', exp: 'Trọng tâm G cách đỉnh A một khoảng bằng 2/3 độ dài đường trung tuyến: AG = (2/3) × 12 = 8 (cm).' },
          { q: 'Câu 10: Một hình hộp chữ nhật có đáy là hình vuông cạnh 5cm và chiều cao 8cm. Thể tích của hình hộp chữ nhật đó là:', opts: ['200 cm³', '160 cm³', '40 cm³', '100 cm³'], ans: '200 cm³', exp: 'V = S_đáy × h = (5 × 5) × 8 = 200 (cm³).' }
        ];
      }
      if (id === 'g7-hk2-tanbinh' || id === 'g7-hk2-letanbe' || id === 'g7-hk2-tranquoctoan') {
        return [
          { q: 'Câu 1 (THCS Tân Bình / Lê Tấn Bê / Trần Quốc Toản): Thực hiện phép nhân đơn thức với đa thức: 2x · (3x² - 4x + 1) ta được:', opts: ['6x³ - 8x² + 2x', '6x³ - 4x + 1', '5x³ - 6x² + 2x', '6x² - 8x + 2'], ans: '6x³ - 8x² + 2x', exp: '2x · 3x² - 2x · 4x + 2x · 1 = 6x³ - 8x² + 2x.' },
          { q: 'Câu 2: Kết quả của phép chia đa thức (x² - 5x + 6) cho (x - 2) là:', opts: ['x - 3', 'x + 3', 'x - 2', 'x + 2'], ans: 'x - 3', exp: 'Vì (x - 2)(x - 3) = x² - 5x + 6 nên (x² - 5x + 6) : (x - 2) = x - 3.' },
          { q: 'Câu 3: Tìm hệ số tự do của đa thức M(x) = 4x³ - 7x² + 5x - 9:', opts: ['-9', '4', '-7', '5'], ans: '-9', exp: 'Hệ số tự do (hạng tử bậc 0) của đa thức M(x) là -9.' },
          { q: 'Câu 4: Để hoàn thành một công đoạn sản xuất, 12 công nhân cần làm trong 5 giờ. Nếu tăng lên 15 công nhân (năng suất như nhau) thì hoàn thành công đoạn đó trong mấy giờ?', opts: ['4 giờ', '6 giờ', '3,5 giờ', '4,5 giờ'], ans: '4 giờ', exp: 'Số công nhân và thời gian là hai đại lượng tỉ lệ nghịch: 12 × 5 = 15 × t ⇒ t = 60 : 15 = 4 (giờ).' },
          { q: 'Câu 5: Cho tam giác ABC cân tại A có góc ở đỉnh A = 50°. Số đo mỗi góc ở đáy (góc B và góc C) là:', opts: ['65°', '50°', '80°', '70°'], ans: '65°', exp: 'Trong tam giác cân tại A: Góc B = Góc C = (180° - 50°) : 2 = 65°.' },
          { q: 'Câu 6: Giao điểm của ba đường trung trực trong một tam giác là điểm có tính chất gì?', opts: ['Cách đều 3 đỉnh của tam giác', 'Cách đều 3 cạnh của tam giác', 'Là trọng tâm tam giác', 'Là trực tâm tam giác'], ans: 'Cách đều 3 đỉnh của tam giác', exp: 'Giao điểm 3 đường trung trực cách đều 3 đỉnh của tam giác (tâm đường tròn ngoại tiếp).' },
          { q: 'Câu 7: Giao điểm của ba đường phân giác trong một tam giác có tính chất gì?', opts: ['Cách đều 3 cạnh của tam giác', 'Cách đều 3 đỉnh của tam giác', 'Cách mỗi đỉnh bằng 2/3 trung tuyến', 'Luôn nằm ngoài tam giác'], ans: 'Cách đều 3 cạnh của tam giác', exp: 'Giao điểm 3 đường phân giác trong cách đều 3 cạnh của tam giác.' },
          { q: 'Câu 8: Trong một hộp kín có 10 tấm thẻ đánh số từ 1 đến 10. Rút ngẫu nhiên 1 tấm thẻ, xác suất để rút được thẻ ghi số chia hết cho 3 là:', opts: ['3/10 (30%)', '1/3', '2/5 (40%)', '1/5 (20%)'], ans: '3/10 (30%)', exp: 'Các số chia hết cho 3 từ 1 đến 10 là {3; 6; 9} (có 3 số) ⇒ P = 3/10 = 30%.' },
          { q: 'Câu 9 (Câu vận dụng cao): Giá trị nhỏ nhất của đa thức P(x) = (x - 3)² + 2025 là:', opts: ['2025 (khi x = 3)', '0 (khi x = 3)', '2022', '2028'], ans: '2025 (khi x = 3)', exp: 'Vì (x - 3)² ≥ 0 với mọi x nên P(x) = (x - 3)² + 2025 ≥ 2025. Dấu "=" xảy ra khi x = 3.' },
          { q: 'Câu 10: Tìm đa thức f(x) = ax + b biết f(0) = 3 và f(2) = 11:', opts: ['f(x) = 4x + 3', 'f(x) = 3x + 4', 'f(x) = 4x - 3', 'f(x) = 2x + 3'], ans: 'f(x) = 4x + 3', exp: 'f(0) = b = 3; f(2) = 2a + 3 = 11 ⇒ 2a = 8 ⇒ a = 4. Vậy f(x) = 4x + 3.' }
        ];
      }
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

    // --- TIẾP TỤC TỪ KHỐI LỚP 8, LỚP 9 & GIAO DIỆN PHÒNG THI (PHẦN 2) ---
    if (g === 8) {
      if (id === 'g8-hk2-tonthattung' || id === 'g8-hk2-phutho') {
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
      if (id === 'g8-hk2-trandaiinghia') {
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

    // LỚP 9 (CHUYÊN BIỆT THEO CÁC TRƯỜNG THCS BÌNH HƯNG HOÀ, CHÁNH HƯNG, AN LẠC, BÌNH CHIỂU & TUYỂN SINH 10)
    if (id === 'g9-hk2-binhhunghoa' || id === 'g9-hk2-chanhhung') {
      return [
        { q: 'Câu 1 (THCS Bình Hưng Hoà & Chánh Hưng): Nghiệm của hệ phương trình { 2x + y = 9 ; 3x - 2y = 10 } là:', opts: ['(x; y) = (4; 1)', '(x; y) = (3; 3)', '(x; y) = (2; 5)', '(x; y) = (5; -1)'], ans: '(x; y) = (4; 1)', exp: 'Nhân phương trình đầu với 2: 4x + 2y = 18. Cộng với phương trình hai: 7x = 28 ⇒ x = 4 ⇒ y = 9 - 2×4 = 1.' },
        { q: 'Câu 2: Tìm tọa độ các giao điểm của Parabol (P): y = x² và đường thẳng (d): y = 2x + 3:', opts: ['(-1; 1) và (3; 9)', '(1; 1) và (-3; 9)', '(-1; -1) và (3; 9)', '(1; 1) và (3; 9)'], ans: '(-1; 1) và (3; 9)', exp: 'Phương trình hoành độ giao điểm: x² - 2x - 3 = 0 (a - b + c = 0) ⇒ x₁ = -1 (y₁ = 1); x₂ = 3 (y₂ = 9).' },
        { q: 'Câu 3 (Định lý Vi-ét): Cho phương trình x² - 7x + 10 = 0 có hai nghiệm x₁, x₂. Không giải phương trình, hãy tính giá trị của biểu thức A = 1/x₁ + 1/x₂:', opts: ['7/10', '10/7', '-7/10', '29/10'], ans: '7/10', exp: 'Theo định lý Vi-ét: x₁ + x₂ = 7; x₁x₂ = 10. Vậy A = (x₁ + x₂)/(x₁x₂) = 7/10.' },
        { q: 'Câu 4: Với phương trình x² - 7x + 10 = 0 ở Câu 3, giá trị của biểu thức B = x₁² + x₂² - 3x₁x₂ là:', opts: ['-1', '19', '29', '9'], ans: '-1', exp: 'B = (x₁ + x₂)² - 5x₁x₂ = 7² - 5 × 10 = 49 - 50 = -1.' },
        { q: 'Câu 5 (Toán thực tế hàm bậc nhất): Giá cước taxi của một hãng được tính theo công thức T = 15000 + 12000·(x - 1) (đồng) với x (km, x ≥ 1) là số km di chuyển. Nếu khách hàng đi 11 km thì phải trả bao nhiêu tiền?', opts: ['135.000 đồng', '147.000 đồng', '132.000 đồng', '120.000 đồng'], ans: '135.000 đồng', exp: 'Thay x = 11 vào công thức: T = 15000 + 12000 × (11 - 1) = 15000 + 120000 = 135.000 (đồng).' },
        { q: 'Câu 6 (Toán thực tế lập hệ PT): Hai tổ sản xuất trong tháng thứ nhất làm được 800 sản phẩm. Sang tháng thứ hai, tổ I vượt mức 15%, tổ II vượt mức 20% nên cả hai tổ làm được 945 sản phẩm. Trong tháng thứ nhất, tổ I làm được:', opts: ['300 sản phẩm', '500 sản phẩm', '400 sản phẩm', '350 sản phẩm'], ans: '300 sản phẩm', exp: 'Hệ PT: { x + y = 800 ; 1,15x + 1,2y = 945 } ⇒ x = 300 sản phẩm (tổ I), y = 500 sản phẩm (tổ II).' },
        { q: 'Câu 7: Trong đường tròn (O; 6cm), độ dài cung tròn 60° bằng bao nhiêu?', opts: ['2π cm', '4π cm', '6π cm', 'π cm'], ans: '2π cm', exp: 'Công thức độ dài cung tròn: l = (π · R · n) / 180 = (π · 6 · 60) / 180 = 2π (cm).' },
        { q: 'Câu 8: Diện tích hình quạt tròn có bán kính R = 6cm, số đo cung 60° là:', opts: ['6π cm²', '12π cm²', '36π cm²', '3π cm²'], ans: '6π cm²', exp: 'S_quạt = (π · R² · n) / 360 = (π · 36 · 60) / 360 = 6π (cm²).' },
        { q: 'Câu 9: Một lon nước ngọt hình trụ có bán kính đáy R = 3cm và chiều cao h = 12cm. Diện tích xung quanh của lon nước đó là:', opts: ['72π cm²', '36π cm²', '108π cm²', '90π cm²'], ans: '72π cm²', exp: 'Diện tích xung quanh hình trụ: S_xq = 2 · π · R · h = 2 · π · 3 · 12 = 72π (cm²).' },
        { q: 'Câu 10: Cho tam giác ABC nhọn nội tiếp đường tròn (O), hai đường cao BD và CE cắt nhau tại H. Tứ giác nào sau đây NỘI TIẾP được trong một đường tròn?', opts: ['Cả ADHE và BEDC đều nội tiếp', 'Chỉ ADHE nội tiếp', 'Chỉ BEDC nội tiếp', 'Không tứ giác nào nội tiếp'], ans: 'Cả ADHE và BEDC đều nội tiếp', exp: 'Tứ giác ADHE có góc ADH + góc AEH = 90° + 90° = 180° (nội tiếp đường tròn đường kính AH). Tứ giác BEDC có góc BDC = góc BEC = 90° cùng nhìn cạnh BC (nội tiếp đường tròn đường kính BC).' }
      ];
    }

    if (id === 'g9-hk2-anlac' || id === 'g9-hk2-binhchieu' || id === 'g9-ts10-2') {
      return [
        { q: 'Câu 1 (THCS An Lạc & Bình Chiểu): Với x ≥ 0, x ≠ 4, rút gọn biểu thức P = [√x/(√x - 2) - 2/(√x + 2)] : [(x + 4)/(x - 4)] ta được:', opts: ['1', '(√x - 2)/(√x + 2)', '√x/(√x + 2)', '2'], ans: '1', exp: 'Trong ngoặc thứ nhất: [√x(√x + 2) - 2(√x - 2)] / (x - 4) = (x + 4)/(x - 4). Khi chia cho (x + 4)/(x - 4) ta được kết quả P = 1.' },
        { q: 'Câu 2: Tìm giá trị của tham số m để phương trình x² - 2(m - 1)x + m² - 3 = 0 có hai nghiệm phân biệt:', opts: ['m < 2', 'm ≤ 2', 'm > 2', 'm ≥ 2'], ans: 'm < 2', exp: 'Ta có Δ\' = (m - 1)² - (m² - 3) = m² - 2m + 1 - m² + 3 = 4 - 2m. Để PT có 2 nghiệm phân biệt thì Δ\' > 0 ⇔ 4 - 2m > 0 ⇔ m < 2.' },
        { q: 'Câu 3: Cho phương trình x² - 2x + m - 1 = 0. Tìm m để phương trình có hai nghiệm x₁, x₂ thỏa mãn x₁² + x₂² = 10:', opts: ['m = -2', 'm = 2', 'm = -1', 'm = 4'], ans: 'm = -2', exp: 'Theo Vi-ét: x₁ + x₂ = 2; x₁x₂ = m - 1. Ta có x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂ = 4 - 2(m - 1) = 10 ⇔ 6 - 2m = 10 ⇔ m = -2 (thỏa Δ\' = 1 - (-3) = 4 > 0).' },
        { q: 'Câu 4: Giải phương trình trùng phương x⁴ - 5x² + 4 = 0:', opts: ['x ∈ {±1; ±2}', 'x ∈ {1; 4}', 'x ∈ {±1; ±4}', 'x ∈ {1; 2}'], ans: 'x ∈ {±1; ±2}', exp: 'Đặt t = x² (t ≥ 0), phương trình trở thành t² - 5t + 4 = 0 ⇒ t = 1 hoặc t = 4 ⇒ x = ±1 hoặc x = ±2.' },
        { q: 'Câu 5: Một bồn chứa nước hình cầu có bán kính R = 3m. Thể tích của bồn chứa đó là:', opts: ['36π m³', '27π m³', '108π m³', '12π m³'], ans: '36π m³', exp: 'Công thức thể tích hình cầu: V = (4/3) · π · R³ = (4/3) · π · 27 = 36π (m³).' },
        { q: 'Câu 6: Một chiếc nón lá có dạng hình nón với bán kính đáy R = 20cm và độ dài đường sinh l = 30cm. Diện tích xung quanh của chiếc nón là:', opts: ['600π cm²', '400π cm²', '1200π cm²', '300π cm²'], ans: '600π cm²', exp: 'Diện tích xung quanh hình nón: S_xq = π · R · l = π · 20 · 30 = 600π (cm²).' },
        { q: 'Câu 7 (Hình học Đường tròn - Tiếp tuyến & Cát tuyến): Từ điểm M nằm ngoài đường tròn (O; R), kẻ tiếp tuyến MA (A là tiếp điểm) và cát tuyến MBC với đường tròn (MB < MC). Hệ thức nào sau đây là ĐÚNG?', opts: ['MA² = MB · MC', 'MA² = MB · BC', 'MB² = MA · MC', 'MC² = MA · MB'], ans: 'MA² = MB · MC', exp: 'Chứng minh ΔMAB ∽ ΔMCA (g.g) vì chung góc M và góc MAB = góc MCA (góc tạo bởi tia tiếp tuyến và dây cung bằng góc nội tiếp cùng chắn cung AB) ⇒ MA/MC = MB/MA ⇒ MA² = MB · MC.' },
        { q: 'Câu 8: Từ điểm M cách tâm O của đường tròn (O; 5cm) một khoảng OM = 13cm, kẻ tiếp tuyến MA tới đường tròn (A là tiếp điểm). Độ dài đoạn tiếp tuyến MA bằng:', opts: ['12 cm', '8 cm', '10 cm', '14 cm'], ans: '12 cm', exp: 'Tam giác OAM vuông tại A (do tiếp tuyến vuông góc với bán kính tại tiếp điểm) ⇒ MA = √(OM² - OA²) = √(13² - 5²) = √144 = 12 (cm).' },
        { q: 'Câu 9 (Toán thực tế Mua sắm Khuyến mãi): Một siêu thị khuyến mãi giảm 20% cho mặt hàng A và giảm 15% cho mặt hàng B. Bác Lan mua 1 món hàng A và 1 món hàng B phải trả tổng cộng 670.000đ. Biết tổng giá niêm yết khi chưa giảm của hai món hàng là 800.000đ. Giá niêm yết của mặt hàng A là:', opts: ['200.000đ', '600.000đ', '300.000đ', '500.000đ'], ans: '200.000đ', exp: 'Hệ PT: { x + y = 800.000 ; 0,8x + 0,85y = 670.000 } ⇒ x = 200.000đ (mặt hàng A), y = 600.000đ (mặt hàng B).' },
        { q: 'Câu 10 (Câu điểm 10 Tuyển sinh 10): Cho hai số thực dương a, b thỏa mãn a + b ≤ 2. Giá trị nhỏ nhất của biểu thức P = a² + b² + 4/(a + b) là:', opts: ['4 (khi a = b = 1)', '3', '5', '6'], ans: '4 (khi a = b = 1)', exp: 'Với a = b = 1 (a + b = 2): a² + b² = 2 và 4/(a + b) = 2 ⇒ P đạt giá trị nhỏ nhất bằng 4.' }
      ];
    }

    // Mặc định Lớp 9 (HK1 & Đề số 1 Tuyển sinh vào Lớp 10)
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
    let selectedEmbedIdx = 0;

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

      const visiblePdfs = activeFilter === 'all'
        ? pdfResources
        : pdfResources.filter(p => p.term === activeFilter);
      const embedPdfs = visiblePdfs.filter(p => p.embedUrl);
      const curEmbedIdx = Math.min(selectedEmbedIdx, Math.max(0, embedPdfs.length - 1));
      const curEmbed = embedPdfs[curEmbedIdx] || null;

      const embedViewerHtml = curEmbed ? `
        <div class="pdf-vault-box" id="slideshare-embed-stage" style="margin-bottom:22px; background:linear-gradient(180deg, #f0f9ff 0%, #ffffff 100%); border-color:#bae6fd;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <div>
              <span class="exam-term-pill ${curEmbed.term}" style="margin-right:8px;">
                ${curEmbed.term === 'hk1' ? (isEn ? 'Semester 1' : 'Đề Học kì 1') : (isEn ? 'Semester 2' : 'Đề Học kì 2')}
              </span>
              <strong style="font-size:16.5px; color:#0f172a;">📑 ${curEmbed.title}</strong>
            </div>
            <span style="background:#0284c7; color:#fff; font-size:12px; font-weight:800; padding:4px 12px; border-radius:999px;">
              ${curEmbed.badge} (${curEmbedIdx + 1}/${embedPdfs.length})
            </span>
          </div>

          ${embedPdfs.length > 1 ? `
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
              ${embedPdfs.map((p, idx) => `
                <button type="button" class="exam-embed-tab" data-eidx="${idx}" style="padding:7px 13px; border-radius:10px; border:1.5px solid ${idx === curEmbedIdx ? '#0284c7' : '#cbd5e1'}; background:${idx === curEmbedIdx ? '#0284c7' : '#fff'}; color:${idx === curEmbedIdx ? '#fff' : '#334155'}; font-weight:700; font-size:13px; cursor:pointer; transition:0.15s;">
                  🏫 ${p.badge}
                </button>
              `).join('')}
            </div>
          ` : ''}

          <div style="display:flex; flex-direction:column; align-items:center;">
            <iframe
              src="${curEmbed.embedUrl}"
              width="610"
              height="515"
              frameborder="0"
              marginwidth="0"
              marginheight="0"
              scrolling="no"
              style="border: 1px solid #CCC; border-width:1px; margin-bottom:5px; max-width:100%; border-radius:12px; background:#fff;"
              allowfullscreen>
            </iframe>
            <div style="margin-bottom:5px; font-size:13.5px; color:#334155;">
              <strong>
                <a href="${curEmbed.url}" title="${curEmbed.slugTitle || curEmbed.title}" target="_blank" rel="noopener noreferrer" style="color:#0284c7; text-decoration:none;">
                  ${curEmbed.slugTitle || curEmbed.title}
                </a>
              </strong>
              from
              <strong>
                <a href="${curEmbed.authorUrl || 'https://www.slideshare.net/VietTriEdu'}" target="_blank" rel="noopener noreferrer" style="color:#059669; text-decoration:none;">
                  ${curEmbed.authorName || 'Trung Tâm Gia Sư Việt Trí'}
                </a>
              </strong>
            </div>
          </div>
        </div>
      ` : '';

      const pdfSectionHtml = visiblePdfs.length ? `
        ${embedViewerHtml}
        <div class="pdf-vault-box">
          <h3 style="margin:0 0 6px; font-size:17px; color:#0f172a;">
            📂 ${isEn ? `Official Reference Exam PDFs & SlideShare (Grade ${g})` : `Kho Đề Thi Gốc SlideShare, PDF & Tài Liệu Tham Khảo (Lớp ${g})`}
          </h3>
          <p style="margin:0; font-size:13.5px; color:#64748b;">
            ${isEn ? 'Click to view original exam sets from SlideShare, Scribd, VietJack & Google Drive.' : 'Bấm để xem trực tiếp trên khung trình chiếu hoặc mở bộ đề gốc từ SlideShare, Kết nối tri thức, Cánh diều, VietJack & Google Drive.'}
          </p>
          <div class="pdf-list">
            ${visiblePdfs.map(p => `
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
          selectedEmbedIdx = 0;
          renderCatalogView();
        };
      });

      box.querySelectorAll('.exam-embed-tab').forEach(btn => {
        btn.onclick = () => {
          selectedEmbedIdx = Number(btn.dataset.eidx) || 0;
          renderCatalogView();
          const stg = document.getElementById('slideshare-embed-stage');
          if (stg) stg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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