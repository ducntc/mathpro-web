// public/js/fluencyZone.js
window.renderFluencyZone = function (grade, launchFireworks) {
  const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';
  const container = document.getElementById('tab-fluency');
  if (!container) return;

  // Dọn sạch mọi bộ đếm thời gian cũ nếu có
  if (window._fzActiveTimer) {
    clearInterval(window._fzActiveTimer);
    window._fzActiveTimer = null;
  }

  const g = Number(grade) || 1;
  const GOAL_QUESTIONS = 20; // Đạt 20 câu đúng (100% đường đua) sẽ tự động về đích & dừng lại
  const RACE_DURATION = 60;  // Thời gian tối đa: 60 giây

  function r(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
  }

  // Ngân hàng câu hỏi phản xạ đầy đủ cho cả Lớp 1, 2, 3, 4, 5
  const FACT_SETS = {
    1: [
      { id: 'add10', label: isEn ? '➕ Add within 10' : '➕ Cộng phạm vi 10', gen: () => { const a = r(1, 9), b = r(0, 10 - a); return { q: `${a} + ${b}`, ans: a + b }; } },
      { id: 'sub10', label: isEn ? '➖ Subtract within 10' : '➖ Trừ phạm vi 10', gen: () => { const a = r(2, 10), b = r(0, a); return { q: `${a} - ${b}`, ans: a - b }; } },
      { id: 'mix10', label: isEn ? '⚡ Add & Sub within 10' : '⚡ Cộng & Trừ phạm vi 10', gen: () => r(0, 1) ? FACT_SETS[1][0].gen() : FACT_SETS[1][1].gen() },
      { id: 'add20', label: isEn ? '🚀 Add within 20' : '🚀 Cộng phạm vi 20', gen: () => { const a = r(2, 12), b = r(1, 20 - a); return { q: `${a} + ${b}`, ans: a + b }; } }
    ],
    2: [
      { id: 'add20', label: isEn ? '➕ Add within 20 (Regrouping)' : '➕ Cộng qua 10 (Phạm vi 20)', gen: () => { const a = r(5, 9), b = r(11 - a, 9); return { q: `${a} + ${b}`, ans: a + b }; } },
      { id: 'sub20', label: isEn ? '➖ Subtract within 20' : '➖ Trừ qua 10 (Phạm vi 20)', gen: () => { const a = r(11, 18), b = r(a - 9, 9); return { q: `${a} - ${b}`, ans: a - b }; } },
      { id: 'mul25', label: isEn ? '✖️ Multiply by 2 & 5' : '✖️ Bảng nhân 2 & 5', gen: () => { const a = r(0, 1) ? 2 : 5, b = r(1, 10); return { q: `${a} × ${b}`, ans: a * b }; } },
      { id: 'mix100', label: isEn ? '⚡ Mental Add/Sub within 100' : '⚡ Cộng & Trừ nhẩm phạm vi 100', gen: () => {
        if (r(0, 1)) { const a = r(10, 60), b = r(5, 35); return { q: `${a} + ${b}`, ans: a + b }; }
        const a = r(30, 95), b = r(5, a - 10); return { q: `${a} - ${b}`, ans: a - b };
      } }
    ],
    3: [
      { id: 'mul_easy', label: isEn ? '✖️ Multiply 2, 3, 4, 5, 10' : '✖️ Nhân 2, 3, 4, 5, 10', gen: () => { const a = [2, 3, 4, 5, 10][r(0, 4)], b = r(1, 10); return { q: `${a} × ${b}`, ans: a * b }; } },
      { id: 'mul_hard', label: isEn ? '🔥 Multiply 6, 7, 8, 9' : '🔥 Nhân 6, 7, 8, 9', gen: () => { const a = [6, 7, 8, 9][r(0, 3)], b = r(2, 10); return { q: `${a} × ${b}`, ans: a * b }; } },
      { id: 'div_all', label: isEn ? '➗ Division Tables 2–9' : '➗ Bảng chia 2 đến 9', gen: () => { const b = r(2, 9), q = r(2, 10); return { q: `${b * q} : ${b}`, ans: q }; } },
      { id: 'mix_md', label: isEn ? '⚡ Mixed Mul & Div' : '⚡ Nhân & Chia tổng hợp', gen: () => r(0, 1) ? FACT_SETS[3][1].gen() : FACT_SETS[3][2].gen() }
    ],
    4: [
      { id: 'mul_12', label: isEn ? '✖️ Multiply up to 12×10' : '✖️ Nhân nhẩm đến 12×10', gen: () => { const a = r(3, 12), b = r(2, 10); return { q: `${a} × ${b}`, ans: a * b }; } },
      { id: 'div_12', label: isEn ? '➗ Division up to 12' : '➗ Chia nhẩm đến 12', gen: () => { const b = r(2, 12), q = r(2, 10); return { q: `${b * q} : ${b}`, ans: q }; } },
      { id: 'round_add', label: isEn ? '🚀 Add/Sub Multiples of 10' : '🚀 Cộng trừ tròn chục, tròn trăm', gen: () => {
        if (r(0, 1)) { const a = r(1, 9) * 10, b = r(1, 9) * 10; return { q: `${a} + ${b}`, ans: a + b }; }
        const a = r(5, 15) * 10, b = r(1, 4) * 10; return { q: `${a} - ${b}`, ans: a - b };
      } },
      { id: 'all_ops', label: isEn ? '🏎️ All 4 Operations' : '🏎️ Hỗn hợp 4 phép tính', gen: () => { const idx = r(0, 2); return FACT_SETS[4][idx].gen(); } }
    ],
    5: [
      { id: 'mul_div_5', label: isEn ? '⚡ Fast Mul & Div' : '⚡ Nhân & Chia nhẩm nhanh', gen: () => {
        if (r(0, 1)) { const a = r(4, 15), b = r(3, 9); return { q: `${a} × ${b}`, ans: a * b }; }
        const b = r(3, 12), q = r(4, 15); return { q: `${b * q} : ${b}`, ans: q };
      } },
      { id: 'pow10', label: isEn ? '🔟 Multiply Decimals by 10, 100' : '🔟 Nhân số thập phân với 10, 100', gen: () => {
        const whole = r(1, 25), dec = r(1, 9);
        if (r(0, 1)) return { q: `${whole},${dec} × 10`, ans: whole * 10 + dec };
        return { q: `${whole},${dec} × 100`, ans: (whole * 10 + dec) * 10 };
      } },
      { id: 'pct_5', label: isEn ? '💯 Mental Percentages' : '💯 Tính nhẩm Phần trăm (%)', gen: () => {
        const cases = [
          { q: '10% của 120', ans: 12 }, { q: '10% của 250', ans: 25 },
          { q: '20% của 50', ans: 10 },  { q: '25% của 40', ans: 10 },
          { q: '25% của 80', ans: 20 },  { q: '50% của 64', ans: 32 },
          { q: '50% của 90', ans: 45 },  { q: '75% của 40', ans: 30 }
        ];
        return cases[r(0, cases.length - 1)];
      } },
      { id: 'mix_g5', label: isEn ? '🏆 Grade 5 Speed Mix' : '🏆 Tổng hợp Phản xạ Lớp 5', gen: () => {
        const idx = r(0, 2);
        return FACT_SETS[5][idx].gen();
      } }
    ]
  };

  const sets = FACT_SETS[g] || FACT_SETS[4];
  let currentSet = sets[0];
  let playing = false;
  let timeLeft = RACE_DURATION;
  let startTimeMs = 0;
  let correctCount = 0;
  let totalAttempts = 0;
  let typed = '';
  let currentQ = null;
  const bestKey = `mathpro_fz_best_g${g}`;

  container.innerHTML = `
    <style>
      .fz-wrap { max-width: 680px; margin: 0 auto; }
      .fz-sets { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 18px; }
      .fz-set-btn {
        padding: 9px 15px; border-radius: 12px; border: 1.5px solid #cbd5e1;
        background: #fff; font-weight: 700; font-size: 13.5px; cursor: pointer; transition: 0.15s;
      }
      .fz-set-btn.active, .fz-set-btn:hover { border-color: #f59e0b; background: #fef3c7; color: #b45309; }
      .fz-set-btn.vip-locked { opacity: 0.72; border-style: dashed; background: #f8fafc; color: #64748b; }
      .fz-card {
        background: linear-gradient(180deg, #fffbeb 0%, #ffffff 100%);
        border: 2px solid #fbbf24; border-radius: 22px; padding: 26px; text-align: center;
        box-shadow: 0 10px 26px rgba(245, 158, 11, 0.12);
      }
      .fz-hud { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 14px; }
      .fz-pill { background: #fff; border: 1px solid #fde68a; padding: 6px 14px; border-radius: 99px; font-weight: 800; font-size: 14px; color: #92400e; }
      .fz-track { background: #e2e8f0; height: 14px; border-radius: 99px; position: relative; margin: 12px 0 22px; overflow: hidden; }
      .fz-fill { background: linear-gradient(90deg, #f59e0b, #10b981); height: 100%; width: 0%; transition: width 0.25s; }
      .fz-q-row { display: flex; justify-content: center; align-items: center; gap: 14px; margin: 16px 0; font-size: 36px; font-weight: 800; color: #0f172a; flex-wrap: wrap; }
      .fz-ans-box {
        min-width: 110px; height: 56px; padding: 0 14px; border: 2.5px solid #f59e0b; border-radius: 14px;
        background: #fff; display: inline-grid; place-items: center; font-size: 32px; color: #059669;
      }
      .fz-ans-box.err { border-color: #ef4444; background: #fef2f2; color: #dc2626; }
      .fz-pad { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; max-width: 280px; margin: 18px auto 0; }
      .fz-key {
        padding: 13px; font-size: 20px; font-weight: 800; border-radius: 12px; border: 1.5px solid #e2e8f0;
        background: #fff; cursor: pointer; transition: 0.1s;
      }
      .fz-key:hover { background: #f8fafc; border-color: #cbd5e1; }
      .fz-key:active { transform: scale(0.95); }
      .fz-key-ok { background: #10b981; color: #fff; border-color: #10b981; }
      .fz-key-del { background: #fee2e2; color: #b91c1c; border-color: #fecaca; }
      .fz-stop-btn {
        margin-top: 14px; padding: 7px 16px; border-radius: 99px; border: 1px solid #cbd5e1;
        background: #f8fafc; color: #64748b; font-weight: 700; font-size: 13px; cursor: pointer;
      }
      .fz-stop-btn:hover { background: #fee2e2; color: #dc2626; border-color: #fca5a5; }
    </style>
    <div class="fz-wrap">
      <div class="fz-sets" id="fz-sets-bar"></div>
      <div class="fz-card">
        <div class="fz-hud">
          <span class="fz-pill">⏱ <span id="fz-t">${RACE_DURATION}</span>s</span>
          <span class="fz-pill">🎯 ${isEn ? 'Progress:' : 'Đường đua:'} <span id="fz-c">0</span> / ${GOAL_QUESTIONS}</span>
          <span class="fz-pill">🏆 ${isEn ? 'Best:' : 'Kỷ lục:'} <span id="fz-b">${localStorage.getItem(bestKey) || 0}</span></span>
        </div>
        <div class="fz-track"><div class="fz-fill" id="fz-bar"></div></div>
        <div id="fz-stage"></div>
      </div>
    </div>
  `;

  const setsBar = document.getElementById('fz-sets-bar');
  sets.forEach((s, idx) => {
    const locked = window.MathProVIP ? window.MathProVIP.isLocked(idx, sets.length) : idx > 0;
    const b = document.createElement('button');
    b.className = 'fz-set-btn' + (idx === 0 ? ' active' : '') + (locked ? ' vip-locked' : '');
    b.innerText = locked ? `🔒 ${s.label}` : s.label;
    b.onclick = () => {
      if (locked) {
        if (window.MathProVIP) window.MathProVIP.openVipModal();
        return;
      }
      currentSet = s;
      setsBar.querySelectorAll('.fz-set-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      showReadyScreen();
    };
    setsBar.appendChild(b);
  });

  function stopTimer() {
    if (window._fzActiveTimer) {
      clearInterval(window._fzActiveTimer);
      window._fzActiveTimer = null;
    }
  }

  function showReadyScreen() {
    stopTimer();
    playing = false;
    const tEl = document.getElementById('fz-t');
    const cEl = document.getElementById('fz-c');
    const barEl = document.getElementById('fz-bar');
    const stageEl = document.getElementById('fz-stage');
    if (tEl) tEl.innerText = String(RACE_DURATION);
    if (cEl) cEl.innerText = '0';
    if (barEl) barEl.style.width = '0%';
    if (!stageEl) return;

    stageEl.innerHTML = `
      <h2 style="margin-bottom:8px; color:#b45309;">🏎️ ${isEn ? '60s Math Raceway' : 'Đường Đua Phản Xạ (20 Câu / 60 Giây)'}</h2>
      <p style="color:#475569; margin-bottom:18px; line-height:1.5;">
        ${isEn ? 'Topic:' : 'Chủ đề:'} <strong>${currentSet.label}</strong><br>
        ${isEn
          ? `Complete <strong>${GOAL_QUESTIONS} questions</strong> to reach the finish line, or score as high as you can within <strong>${RACE_DURATION} seconds</strong>!`
          : `Giải đúng <strong>${GOAL_QUESTIONS} câu</strong> để về đích sớm (100% đường đua) hoặc ghi điểm tối đa trong <strong>${RACE_DURATION} giây</strong>!`}
      </p>
      <button class="btn-primary" style="font-size:17px; padding:14px 32px;" id="fz-go-btn">🚀 ${isEn ? 'Start Race!' : 'Bắt đầu đua!'}</button>
    `;
    document.getElementById('fz-go-btn').onclick = startRace;
  }

  function startRace() {
    stopTimer();
    playing = true;
    timeLeft = RACE_DURATION;
    startTimeMs = Date.now();
    correctCount = 0;
    totalAttempts = 0;
    typed = '';

    const tEl = document.getElementById('fz-t');
    const cEl = document.getElementById('fz-c');
    const barEl = document.getElementById('fz-bar');
    if (tEl) tEl.innerText = String(timeLeft);
    if (cEl) cEl.innerText = '0';
    if (barEl) barEl.style.width = '0%';

    const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    document.getElementById('fz-stage').innerHTML = `
      <div class="fz-q-row">
        <span id="fz-q-text"></span>
        <span>=</span>
        <span class="fz-ans-box" id="fz-ans-box">?</span>
      </div>
      <div class="fz-pad">
        ${digits.map(n => `<button type="button" class="fz-key" data-k="${n}">${n}</button>`).join('')}
        <button type="button" class="fz-key fz-key-del" data-k="del">⌫</button>
        <button type="button" class="fz-key" data-k="0">0</button>
        <button type="button" class="fz-key fz-key-ok" data-k="ok">OK</button>
      </div>
      <div>
        <button type="button" class="fz-stop-btn" id="fz-stop-early">⏹ ${isEn ? 'Finish & View Score' : 'Dừng & Xem kết quả'}</button>
      </div>
    `;

    document.querySelectorAll('#fz-stage .fz-key').forEach(btn => {
      btn.onclick = () => handleKey(btn.dataset.k);
    });

    const stopBtn = document.getElementById('fz-stop-early');
    if (stopBtn) stopBtn.onclick = () => finishRace('stopped');

    nextQ();

    window._fzActiveTimer = setInterval(() => {
      if (!playing) {
        stopTimer();
        return;
      }
      const elapsedSec = Math.floor((Date.now() - startTimeMs) / 1000);
      timeLeft = Math.max(0, RACE_DURATION - elapsedSec);
      const timerEl = document.getElementById('fz-t');
      if (timerEl) timerEl.innerText = String(timeLeft);

      if (timeLeft <= 0) {
        finishRace('timeout');
      }
    }, 250);
  }

  function nextQ() {
    if (!playing) return;
    currentQ = currentSet.gen();
    typed = '';
    const qEl = document.getElementById('fz-q-text');
    const aEl = document.getElementById('fz-ans-box');
    if (qEl) qEl.innerText = currentQ.q;
    if (aEl) {
      aEl.innerText = '?';
      aEl.classList.remove('err');
    }
  }

  function handleKey(k) {
    if (!playing || !currentQ) return;
    const aEl = document.getElementById('fz-ans-box');
    if (!aEl) return;
    aEl.classList.remove('err');

    if (k === 'del') {
      typed = typed.slice(0, -1);
      aEl.innerText = typed || '?';
      return;
    }
    if (k === 'ok') {
      if (!typed) return;
      totalAttempts++;
      if (Number(typed) === currentQ.ans) {
        onCorrect();
      } else {
        aEl.classList.add('err');
        typed = '';
        setTimeout(() => {
          if (playing && aEl) aEl.innerText = '?';
        }, 350);
      }
      return;
    }

    const ansStr = String(currentQ.ans);
    if (typed.length < 4) {
      typed += k;
      aEl.innerText = typed;
      if (Number(typed) === currentQ.ans && typed.length === ansStr.length) {
        totalAttempts++;
        onCorrect();
      } else if (typed.length >= ansStr.length) {
        totalAttempts++;
        aEl.classList.add('err');
        typed = '';
        setTimeout(() => {
          if (playing && aEl) aEl.innerText = '?';
        }, 350);
      }
    }
  }

  function onCorrect() {
    if (!playing) return;
    correctCount++;
    const cEl = document.getElementById('fz-c');
    const barEl = document.getElementById('fz-bar');
    if (cEl) cEl.innerText = String(correctCount);

    const pct = Math.min(100, Math.round((correctCount / GOAL_QUESTIONS) * 100));
    if (barEl) barEl.style.width = pct + '%';

    // KHI ĐẠT ĐỦ 20/20 CÂU (100% ĐƯỜNG ĐUA) -> TỰ ĐỘNG DỪNG NGAY LẬP TỨC!
    if (correctCount >= GOAL_QUESTIONS) {
      finishRace('goal');
      return;
    }
    nextQ();
  }

  function finishRace(reason) {
    stopTimer();
    playing = false;
    const usedSec = Math.min(RACE_DURATION, Math.max(1, Math.round((Date.now() - startTimeMs) / 1000)));
    const oldBest = Number(localStorage.getItem(bestKey) || 0);
    const isNewBest = correctCount > oldBest;

    if (isNewBest) {
      localStorage.setItem(bestKey, correctCount);
      const bEl = document.getElementById('fz-b');
      if (bEl) bEl.innerText = String(correctCount);
    }

    if ((reason === 'goal' || isNewBest) && typeof launchFireworks === 'function') {
      launchFireworks();
    }

    const acc = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;
    const stageEl = document.getElementById('fz-stage');
    if (!stageEl) return;

    let headingHtml = '';
    if (reason === 'goal') {
      headingHtml = `<h2 style="color:#059669; margin-bottom:8px;">🏆 ${isEn ? `Goal Reached! (${GOAL_QUESTIONS}/${GOAL_QUESTIONS} Solved)` : `Về Đích Xuất Sắc! (Hoàn thành ${GOAL_QUESTIONS}/${GOAL_QUESTIONS} câu)`}</h2>`;
    } else if (reason === 'timeout') {
      headingHtml = `<h2 style="color:#0284c7; margin-bottom:8px;">⏰ ${isEn ? 'Time is Up! (60s Finished)' : 'Hết giờ! Hoàn thành chặng đua 60 giây'}</h2>`;
    } else {
      headingHtml = `<h2 style="color:#059669; margin-bottom:8px;">🏁 ${isEn ? 'Race Finished!' : 'Kết quả Đường đua Phản xạ'}</h2>`;
    }

    stageEl.innerHTML = `
      ${headingHtml}
      ${isNewBest ? `<div style="color:#d97706; font-weight:800; margin-bottom:10px;">🎉 ${isEn ? `NEW RECORD: ${correctCount} solved!` : `KỶ LỤC MỚI: ${correctCount} câu đúng!`}</div>` : ''}
      <p style="font-size:17px; margin-bottom:18px; color:#334155; line-height:1.6;">
        ✅ ${isEn ? 'Correct:' : 'Số câu đúng:'} <strong>${correctCount} / ${GOAL_QUESTIONS} ${isEn ? 'questions' : 'câu'}</strong>
        &nbsp;|&nbsp; 🎯 ${isEn ? 'Accuracy:' : 'Độ chính xác:'} <strong>${acc}%</strong>
        &nbsp;|&nbsp; ⏱ ${isEn ? 'Time:' : 'Thời gian:'} <strong>${usedSec}s</strong>
      </p>
      <button class="btn-primary" style="font-size:16px; padding:12px 28px;" id="fz-again-btn">🔄 ${isEn ? 'Play Again' : 'Đua lại chặng mới'}</button>
    `;
    document.getElementById('fz-again-btn').onclick = startRace;
  }

  if (!window._fzKeyBound) {
    window._fzKeyBound = true;
    document.addEventListener('keydown', (e) => {
      const tab = document.getElementById('tab-fluency');
      if (!tab || !tab.classList.contains('active')) return;
      if (e.key >= '0' && e.key <= '9') {
        if (window._fzHandleKey) window._fzHandleKey(e.key);
      } else if (e.key === 'Backspace') {
        if (window._fzHandleKey) window._fzHandleKey('del');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (window._fzHandleKey) window._fzHandleKey('ok');
      }
    });
  }
  window._fzHandleKey = handleKey;

  showReadyScreen();
};
