// public/js/examBank.js
// HỆ THỐNG CORE ĐIỀU kHIỂN PHÒNG THI ẢO & NẠP ĐỘNG NGÂN HÀNG ĐỀ (LỚP 1 - LỚP 9)
// ĐÃ TÍCH HỢP THUẬT TOÁN XÁO TRỘN & CÂN BẰNG ĐÁP ÁN A-B-C-D (ANTI-STREAK BALANCED SHUFFLER)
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
  // THUẬT TOÁN CHUẨN HÓA KHẢO THÍ: XÁO TRỘN & CÂN BẰNG ĐÁP ÁN A, B, C, D (LỚP 1 - 9)
  // Đảm bảo đáp án đúng KHÔNG BAO GIỜ nằm cố định ở câu A và phân bổ đều A-B-C-D
  // ============================================================================
  function normalizeAndShuffleQuestions(rawQuestions) {
    if (!Array.isArray(rawQuestions) || rawQuestions.length === 0) return [];

    // Tạo danh sách vị trí đích (0=A, 1=B, 2=C, 3=D) cân bằng cho toàn bộ đề thi
    const total = rawQuestions.length;
    const targetPositions = [];
    while (targetPositions.length < total) {
      const block = shuffle([0, 1, 2, 3]);
      // Tránh việc phần tử cuối của block trước trùng với phần tử đầu của block sau
      if (targetPositions.length > 0 && block[0] === targetPositions[targetPositions.length - 1]) {
        [block[0], block[1]] = [block[1], block[0]];
      }
      targetPositions.push(...block);
    }

    return rawQuestions.map((item, qIdx) => {
      if (!item || !Array.isArray(item.opts) || item.opts.length < 2) return item;

      const ansStr = String(item.ans).trim();
      // Lọc ra các phương án nhiễu (khác đáp án đúng) và loại bỏ trùng lặp
      const distractors = [];
      const seen = new Set([ansStr]);

      item.opts.forEach(opt => {
        const s = String(opt).trim();
        if (!seen.has(s)) {
          seen.add(s);
          distractors.push(opt);
        }
      });

      // Nếu vì lý do nào đó câu hỏi chưa tìm thấy ans trong opts, chỉ cần shuffle(item.opts)
      const hasExactAns = item.opts.some(opt => String(opt).trim() === ansStr);
      if (!hasExactAns) {
        return { ...item, opts: shuffle(item.opts) };
      }

      // Trộn ngẫu nhiên các phương án nhiễu
      const shuffledDistractors = shuffle(distractors);
      const totalChoices = Math.min(4, shuffledDistractors.length + 1);
      const targetPos = targetPositions[qIdx] % totalChoices;

      // Ghép đáp án đúng vào đúng vị trí targetPos (A, B, C hoặc D) đã cân bằng
      const finalOpts = [];
      let dIdx = 0;
      for (let i = 0; i < totalChoices; i++) {
        if (i === targetPos) {
          finalOpts.push(item.ans);
        } else {
          finalOpts.push(shuffledDistractors[dIdx++]);
        }
      }

      return {
        ...item,
        opts: finalOpts
      };
    });
  }

  const utils = { rand, pick, shuffle, makeNumOpts, normalizeAndShuffleQuestions };

  // Kho lưu trữ dữ liệu của từng khối lớp (được đăng ký từ /js/exams/grade{1..9}.js)
  const GRADE_REGISTRY = {};
  const EXAM_PDF_RESOURCES = {};

  // Hàm để các file /js/exams/grade{1..9}.js đăng ký dữ liệu vào Core
  global.registerGradeExamBank = function (grade, config) {
    const g = Number(grade);
    GRADE_REGISTRY[g] = config || {};
    if (Array.isArray(config?.pdfResources)) {
      EXAM_PDF_RESOURCES[g] = config.pdfResources;
    }
  };

  // Tự động nạp động (Lazy-Load) file /js/exams/grade{g}.js khi học sinh mở khối lớp đó
  function ensureGradeExamDataLoaded(grade) {
    const g = Number(grade);
    if (GRADE_REGISTRY[g]) return Promise.resolve(GRADE_REGISTRY[g]);

    return new Promise((resolve) => {
      const scriptId = `mp-exam-data-g${g}`;
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.addEventListener('load', () => resolve(GRADE_REGISTRY[g] || null));
        existing.addEventListener('error', () => resolve(null));
        return;
      }
      const sc = document.createElement('script');
      sc.id = scriptId;
      sc.src = `/js/exams/grade${g}.js`;
      sc.onload = () => resolve(GRADE_REGISTRY[g] || null);
      sc.onerror = () => resolve(null);
      document.head.appendChild(sc);
    });
  }

  // Fallback danh mục đề mặc định nếu chưa tạo file /js/exams/grade{g}.js
  function getDefaultCatalog(g) {
    const pdfs = EXAM_PDF_RESOURCES[g] || [];
    const hk1Pdf = pdfs.find(p => p.term === 'hk1')?.url || '';
    const hk2Pdf = pdfs.find(p => p.term === 'hk2')?.url || '';
    return [
      {
        id: `g${g}-hk1-1`, term: 'hk1', order: 1, freeGuest: true, freeTrial: true,
        title: `Đề thi Học kì 1 Toán Lớp ${g} - Đề số 1 (Kết nối tri thức)`,
        titleEn: `Grade ${g} Semester 1 Exam - Test #1`,
        durationMin: g <= 3 ? 20 : 30, questionCount: 10, pdfUrl: hk1Pdf,
        topics: `Tổng hợp kiến thức trọng tâm Học kì 1 Toán Lớp ${g}`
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
      {
        id: `g${g}-hk2-1`, term: 'hk2', order: 1, freeGuest: true, freeTrial: true,
        title: `Đề thi Học kì 2 Toán Lớp ${g} - Đề số 1 (Kết nối tri thức)`,
        titleEn: `Grade ${g} Semester 2 Exam - Test #1`,
        durationMin: g <= 3 ? 20 : 30, questionCount: 10, pdfUrl: hk2Pdf,
        topics: `Tổng hợp kiến thức trọng tâm Học kì 2 Toán Lớp ${g}`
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
  }

  function getExamCatalog(grade) {
    const g = Number(grade);
    const mod = GRADE_REGISTRY[g];
    if (mod) {
      if (typeof mod.getCatalog === 'function') return mod.getCatalog(utils);
      if (Array.isArray(mod.catalog)) return mod.catalog;
    }
    return getDefaultCatalog(g);
  }

  // MỌI ĐỀ THI TỪ LỚP 1 -> LỚP 9 ĐỀU ĐI QUA normalizeAndShuffleQuestions() TRƯỚC KHI HIỂN THỊ
  function generateExamQuestions(grade, examObj) {
    const g = Number(grade);
    const mod = GRADE_REGISTRY[g];
    let rawList = [];

    if (mod && typeof mod.generateQuestions === 'function') {
      rawList = mod.generateQuestions(examObj, utils) || [];
    } else {
      for (let i = 1; i <= 10; i++) {
        const a = rand(10 * g, 25 * g), b = rand(5 * g, 15 * g);
        rawList.push({
          q: `Câu ${i}: Tính giá trị của biểu thức ${a} + ${b}:`,
          opts: makeNumOpts(a + b, g),
          ans: `${a + b}`,
          exp: `Thực hiện phép cộng: ${a} + ${b} = ${a + b}.`
        });
      }
    }

    return normalizeAndShuffleQuestions(rawList);
  }

  // ============================================================================
  // GIAO DIỆN RENDER PHÒNG THI ẢO & KHO ĐỀ THI TRONG GRADE ENGINE
  // ============================================================================
  let examTimer = null;

  async function renderExamHub(grade, containerId, launchFireworksFn) {
    const box = document.getElementById(containerId);
    if (!box) return;
    if (examTimer) { clearInterval(examTimer); examTimer = null; }

    const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';
    const g = Number(grade);

    box.innerHTML = `
      <div style="text-align:center; padding:36px; color:#64748b; font-weight:700;">
        ⏳ ${isEn ? `Loading Grade ${g} Exam Bank...` : `Đang tải Ngân hàng Đề thi Lớp ${g}...`}
      </div>
    `;

    await ensureGradeExamDataLoaded(g);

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
              class="${curEmbed.embedType === 'scribd' ? 'scribd_iframe_embed' : ''}"
              title="${curEmbed.slugTitle || curEmbed.title}"
              src="${curEmbed.embedUrl}"
              width="${curEmbed.embedType === 'scribd' ? '640' : '610'}"
              height="${curEmbed.embedType === 'scribd' ? '600' : (curEmbed.embedType === 'gdrive' ? '560' : '515')}"
              frameborder="0"
              marginwidth="0"
              marginheight="0"
              scrolling="${curEmbed.embedType === 'scribd' ? 'yes' : 'no'}"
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
      // MỌI BỘ CÂU HỎI KHI BẮT ĐẦU LÀM BÀI ĐỀU ĐƯỢC XÁO TRỘN & CÂN BẰNG VỊ TRÍ A-B-C-D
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
          if (String(userAnswers[idx]).trim() === String(q.ans).trim()) correctCount++;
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
                const isOk = String(uAns).trim() === String(q.ans).trim();
                const ansIdx = (q.opts || []).findIndex(o => String(o).trim() === String(q.ans).trim());
                const ansLetter = ['A', 'B', 'C', 'D'][ansIdx] || '';
                const uIdx = (q.opts || []).findIndex(o => String(o).trim() === String(uAns).trim());
                const uLetter = uIdx >= 0 ? `${['A', 'B', 'C', 'D'][uIdx]}. ` : '';

                return `
                  <div style="padding:14px 16px; border-radius:14px; border:1.5px solid ${isOk ? '#86efac' : '#fca5a5'}; background:${isOk ? '#f0fdf4' : '#fef2f2'};">
                    <div style="font-weight:800; color:#0f172a; margin-bottom:6px;">${q.q}</div>
                    <div style="font-size:14px; margin-bottom:4px;">
                      ${isOk
                        ? `<span style="color:#16a34a; font-weight:700;">✅ ${isEn ? 'Your answer:' : 'Bạn chọn:'} ${uLetter}${uAns} (Chính xác)</span>`
                        : `<span style="color:#dc2626; font-weight:700;">❌ ${isEn ? 'Your answer:' : 'Bạn chọn:'} ${uAns !== null ? `${uLetter}${uAns}` : (isEn ? '(Skipped)' : '(Chưa chọn)')}</span> &nbsp;|&nbsp; <strong style="color:#16a34a;">${isEn ? 'Correct answer:' : 'Đáp án đúng:'} ${ansLetter ? `${ansLetter}. ` : ''}${q.ans}</strong>`}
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
    normalizeAndShuffleQuestions,
    renderExamHub
  };
})(window);