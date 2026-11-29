// public/js/mathGamesArcade.js
window.renderMathArcade = function (grade, launchFireworks) {
  const container = document.getElementById('tab-games');
  if (!container) return;

  let arcadeScore = 0;
  let activeGame = 'balloon';
  const r = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const sh = arr => [...arr].sort(() => Math.random() - 0.5);
  const isVip = window.MathProVIP && window.MathProVIP.isVipUser;
  const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';

  container.innerHTML = `
    <style>
      .arcade-wrap { max-width: 780px; margin: 0 auto; }
      .arcade-menu { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-bottom: 20px; }
      .arcade-btn {
        padding: 10px 18px; border-radius: 14px; border: 2px solid #cbd5e1;
        background: #fff; font-weight: 700; font-size: 14px; cursor: pointer; transition: 0.2s;
      }
      .arcade-btn.active, .arcade-btn:hover { border-color: #0284c7; background: #e0f2fe; color: #0369a1; }
      .arcade-btn.vip-locked { opacity: 0.75; border-style: dashed; background: #f8fafc; color: #64748b; }
      .arcade-stage {
        background: linear-gradient(180deg, #eff6ff 0%, #f0fdf4 100%);
        border: 2px solid #93c5fd; border-radius: 22px; padding: 26px; text-align: center;
        box-shadow: 0 10px 28px rgba(59,130,246,0.1);
      }
      .arcade-hud { display: flex; justify-content: center; gap: 14px; margin-bottom: 16px; font-weight: 800; color: #1e40af; }
      .hud-pill { background: #fff; padding: 5px 14px; border-radius: 99px; border: 1px solid #bfdbfe; font-size: 14px; }
      .match-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; max-width: 520px; margin: 16px auto; }
      .match-card {
        height: 76px; border-radius: 14px; border: 2px solid #93c5fd; background: #1d4ed8; color: #fff;
        font-size: 16px; font-weight: 800; cursor: pointer; display: grid; place-items: center; transition: 0.2s;
      }
      .match-card.flipped { background: #fff; color: #0f172a; border-color: #059669; }
      .match-card.matched { background: #dcfce7; color: #15803d; border-color: #10b981; cursor: default; }
      .ninja-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; max-width: 420px; margin: 16px auto; }
      .ninja-tile {
        padding: 18px; border-radius: 16px; border: 2px solid #fdba74; background: #fff7ed;
        font-size: 20px; font-weight: 800; color: #9a3412; cursor: pointer; transition: 0.15s;
      }
      .ninja-tile:hover { transform: scale(1.05); background: #ffedd5; }
      .ninja-tile.hit { background: #dcfce7; border-color: #10b981; color: #15803d; }
      .ninja-tile.miss { background: #fee2e2; border-color: #ef4444; color: #b91c1c; }
      .bingo-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; max-width: 360px; margin: 16px auto; }
      .bingo-cell {
        height: 74px; border-radius: 14px; border: 2px solid #c4b5fd; background: #fff;
        font-size: 20px; font-weight: 800; color: #4c1d95; cursor: pointer; transition: 0.15s;
      }
      .bingo-cell.won { background: #7c3aed; color: #fff; border-color: #5b21b6; }
      @media (max-width: 540px) { .match-grid { grid-template-columns: repeat(2, 1fr); } }
    </style>
    <div class="arcade-wrap">
      <div class="arcade-menu">
        <button class="arcade-btn active" onclick="selectArcadeGame('balloon', this)">🎈 ${isEn ? 'Balloon Pop (Free)' : 'Bắn Bóng (Miễn phí)'}</button>
        <button class="arcade-btn ${isVip ? '' : 'vip-locked'}" onclick="selectArcadeGame('match', this)">${isVip ? '🎯' : '🔒'} ${isEn ? 'Math Match' : 'Lật Thẻ Ghép Cặp'}</button>
        <button class="arcade-btn ${isVip ? '' : 'vip-locked'}" onclick="selectArcadeGame('ninja', this)">${isVip ? '🥷' : '🔒'} ${isEn ? 'Number Ninja' : 'Ninja Chặt Số'}</button>
        <button class="arcade-btn ${isVip ? '' : 'vip-locked'}" onclick="selectArcadeGame('bingo', this)">${isVip ? '🏆' : '🔒'} Math BINGO 3×3</button>
      </div>
      <div class="arcade-stage">
        <div class="arcade-hud">
          <span class="hud-pill">🎮 ${isEn ? `Grade ${grade}` : `Lớp ${grade}`}</span>
          <span class="hud-pill">🏆 ${isEn ? 'Arcade Score:' : 'Tổng điểm Arcade:'} <span id="arc-score">0</span></span>
        </div>
        <div id="arcade-body"></div>
      </div>
    </div>
  `;

  function addScore(pts) {
    arcadeScore += pts;
    const el = document.getElementById('arc-score');
    if (el) el.innerText = arcadeScore;
  }

  window.selectArcadeGame = function (name, btn) {
    if (name !== 'balloon' && !(window.MathProVIP && window.MathProVIP.isVipUser)) {
      if (window.MathProVIP) window.MathProVIP.openVipModal();
      return;
    }

    activeGame = name;
    container.querySelectorAll('.arcade-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    if (name === 'balloon') startBalloon();
    else if (name === 'match') startMatch();
    else if (name === 'ninja') startNinja();
    else if (name === 'bingo') startBingo();
  };

  // 1. Bắn bóng phép tính
  function startBalloon() {
    const a = r(2, grade * 6 + 4), b = r(2, grade >= 3 ? 9 : 10);
    const isMul = grade >= 3;
    const target = isMul ? a * b : a + b;
    const op = isMul ? '×' : '+';
    const opts = sh([
      { l: `🎈 ${a} ${op} ${b}`, ok: true },
      { l: `🎈 ${a + 1} ${op} ${b}`, ok: false },
      { l: `🎈 ${a} ${op} ${b + 1}`, ok: false }
    ]);
    document.getElementById('arcade-body').innerHTML = `
      <h3 style="color:#1e3a8a;">${isEn ? 'Pop the balloon equal to' : 'Tìm bóng có kết quả bằng'} <span style="font-size:26px;color:#059669;">${target}</span></h3>
      <div class="options-grid" style="margin-top:18px;" id="b-opts"></div>
      <div id="b-fb" class="feedback-msg"></div>
    `;
    opts.forEach((o, i) => {
      const btn = document.createElement('button');
      btn.className = `balloon-btn b-c${i % 3}`;
      btn.innerText = o.l;
      btn.onclick = () => {
        const fb = document.getElementById('b-fb');
        if (o.ok) {
          addScore(10);
          fb.innerText = isEn ? '💥 Pop! Correct (+10 pts)' : '💥 Bùm! Chính xác (+10đ)';
          fb.className = 'feedback-msg fb-ok';
          setTimeout(startBalloon, 750);
        } else {
          fb.innerText = isEn ? '😅 Missed! Try again!' : '😅 Trượt rồi, chọn lại nhé!';
          fb.className = 'feedback-msg fb-err';
        }
      };
      document.getElementById('b-opts').appendChild(btn);
    });
  }

  // 2. Lật thẻ ghép cặp
  function startMatch() {
    const pairs = [];
    const usedAns = new Set();
    while (pairs.length < 4) {
      const a = r(2, grade * 4 + 5), b = r(2, grade >= 3 ? 9 : 10);
      const ans = grade >= 3 ? a * b : a + b;
      if (!usedAns.has(ans)) {
        usedAns.add(ans);
        pairs.push({ id: pairs.length, text: `${a} ${grade >= 3 ? '×' : '+'} ${b}` });
        pairs.push({ id: pairs.length - 1, text: String(ans) });
      }
    }
    const cards = sh(pairs);
    let flipped = [], matchedCount = 0;

    document.getElementById('arcade-body').innerHTML = `
      <h3 style="color:#1e3a8a;">${isEn ? 'Match 4 pairs of Expressions ↔ Answers' : 'Lật thẻ ghép 4 cặp Phép tính ↔ Kết quả'}</h3>
      <div class="match-grid" id="m-grid"></div>
      <div id="m-fb" class="feedback-msg"></div>
    `;
    const grid = document.getElementById('m-grid');
    cards.forEach((c) => {
      const btn = document.createElement('button');
      btn.className = 'match-card';
      btn.innerText = '❓';
      btn.onclick = () => {
        if (btn.classList.contains('flipped') || btn.classList.contains('matched') || flipped.length === 2) return;
        btn.classList.add('flipped');
        btn.innerText = c.text;
        flipped.push({ btn, id: c.id });
        if (flipped.length === 2) {
          const [f1, f2] = flipped;
          if (f1.id === f2.id) {
            f1.btn.classList.add('matched'); f2.btn.classList.add('matched');
            flipped = []; matchedCount++; addScore(15);
            if (matchedCount === 4) {
              document.getElementById('m-fb').innerText = isEn ? '🏆 Awesome! All 4 pairs matched!' : '🏆 Hoàn hảo! Bé đã ghép hết 4 cặp!';
              document.getElementById('m-fb').className = 'feedback-msg fb-ok';
              if (launchFireworks) launchFireworks();
              setTimeout(startMatch, 1500);
            }
          } else {
            setTimeout(() => {
              f1.btn.classList.remove('flipped'); f1.btn.innerText = '❓';
              f2.btn.classList.remove('flipped'); f2.btn.innerText = '❓';
              flipped = [];
            }, 650);
          }
        }
      };
      grid.appendChild(btn);
    });
  }

  // 3. Ninja Chặt Số (Chuẩn SGK Lớp 1 - 5, đa dạng quy luật & không trùng số)
  function startNinja() {
    const rulesByGrade = {
      1: [
        { vi: 'Chặt các số LỚN HƠN 10!', en: 'Slice numbers GREATER THAN 10!', min: 1, max: 20, fn: n => n > 10 },
        { vi: 'Chặt các số BÉ HƠN 10!', en: 'Slice numbers LESS THAN 10!', min: 1, max: 19, fn: n => n < 10 },
        { vi: 'Chặt các số TRÒN CHỤC (10, 20, 30...)', en: 'Slice MULTIPLES OF 10!', min: 5, max: 60, fn: n => n % 10 === 0 }
      ],
      2: [
        { vi: 'Chặt tất cả SỐ CHẴN!', en: 'Slice all EVEN numbers!', min: 2, max: 40, fn: n => n % 2 === 0 },
        { vi: 'Chặt tất cả SỐ LẺ!', en: 'Slice all ODD numbers!', min: 1, max: 39, fn: n => n % 2 !== 0 },
        { vi: 'Chặt các số LỚN HƠN 50!', en: 'Slice numbers GREATER THAN 50!', min: 20, max: 90, fn: n => n > 50 },
        { vi: 'Chặt các số có tận cùng là 5!', en: 'Slice numbers ending in 5!', min: 5, max: 65, fn: n => n % 10 === 5 }
      ],
      3: [
        { vi: 'Chặt các tích trong BẢNG NHÂN 3!', en: 'Slice MULTIPLES OF 3!', min: 3, max: 30, fn: n => n % 3 === 0 },
        { vi: 'Chặt các tích trong BẢNG NHÂN 4!', en: 'Slice MULTIPLES OF 4!', min: 4, max: 40, fn: n => n % 4 === 0 },
        { vi: 'Chặt các tích trong BẢNG NHÂN 5!', en: 'Slice MULTIPLES OF 5!', min: 5, max: 50, fn: n => n % 5 === 0 },
        { vi: 'Chặt các tích trong BẢNG NHÂN 6!', en: 'Slice MULTIPLES OF 6!', min: 6, max: 54, fn: n => n % 6 === 0 }
      ],
      4: [
        { vi: 'Chặt các số CHIA HẾT CHO 2!', en: 'Slice numbers DIVISIBLE BY 2!', min: 10, max: 60, fn: n => n % 2 === 0 },
        { vi: 'Chặt các số CHIA HẾT CHO 3!', en: 'Slice numbers DIVISIBLE BY 3!', min: 9, max: 54, fn: n => n % 3 === 0 },
        { vi: 'Chặt các số CHIA HẾT CHO 5!', en: 'Slice numbers DIVISIBLE BY 5!', min: 10, max: 75, fn: n => n % 5 === 0 },
        { vi: 'Chặt các số CHIA HẾT CHO 9!', en: 'Slice numbers DIVISIBLE BY 9!', min: 9, max: 81, fn: n => n % 9 === 0 },
        { vi: 'Chặt số chia hết cho CẢ 2 VÀ 5!', en: 'Slice numbers divisible by BOTH 2 AND 5!', min: 10, max: 90, fn: n => n % 10 === 0 }
      ],
      5: [
        { vi: 'Chặt các số CHIA HẾT CHO 9!', en: 'Slice numbers DIVISIBLE BY 9!', min: 12, max: 90, fn: n => n % 9 === 0 },
        { vi: 'Chặt các số CHIA HẾT CHO 4!', en: 'Slice numbers DIVISIBLE BY 4!', min: 8, max: 64, fn: n => n % 4 === 0 },
        { vi: 'Chặt các số chia hết cho CẢ 2 VÀ 3!', en: 'Slice numbers divisible by BOTH 2 AND 3!', min: 6, max: 60, fn: n => n % 6 === 0 },
        { vi: 'Chặt các số mà 24 CHIA HẾT cho nó!', en: 'Slice FACTORS of 24!', min: 2, max: 24, fn: n => 24 % n === 0 },
        { vi: 'Chặt các số mà 36 CHIA HẾT cho nó!', en: 'Slice FACTORS of 36!', min: 2, max: 36, fn: n => 36 % n === 0 }
      ]
    };

    const bank = rulesByGrade[grade] || rulesByGrade[5];
    const picked = bank[r(0, bank.length - 1)];
    const ruleText = isEn ? picked.en : picked.vi;
    const checkFn = picked.fn;

    // Tạo danh sách ứng viên đúng và sai tách biệt để luôn đảm bảo có 3–4 đáp án đúng & không bao giờ trùng số
    const validPool = [], wrongPool = [];
    for (let x = picked.min; x <= picked.max; x++) {
      if (checkFn(x)) validPool.push(x);
      else wrongPool.push(x);
    }
    // Nếu pool nhỏ (như tròn chục), bổ sung thêm số nhiễu tự nhiên
    let extra = picked.min;
    while (wrongPool.length < 7) {
      if (!checkFn(extra) && !wrongPool.includes(extra)) wrongPool.push(extra);
      extra++;
    }

    const wantHits = Math.min(r(3, 4), validPool.length);
    const chosenHits = sh(validPool).slice(0, wantHits);
    const chosenMisses = sh(wrongPool).slice(0, 9 - chosenHits.length);
    const nums = sh([...chosenHits, ...chosenMisses]);
    const targetTotal = chosenHits.length;
    let hits = 0;

    document.getElementById('arcade-body').innerHTML = `
      <h3 style="color:#9a3412;">🥷 ${ruleText}</h3>
      <div class="ninja-grid" id="n-grid"></div>
      <div id="n-fb" class="feedback-msg"></div>
    `;
    const grid = document.getElementById('n-grid');
    nums.forEach(n => {
      const btn = document.createElement('button');
      btn.className = 'ninja-tile';
      btn.innerText = n;
      btn.onclick = () => {
        if (btn.classList.contains('hit') || btn.classList.contains('miss')) return;
        if (checkFn(n)) {
          btn.classList.add('hit'); hits++; addScore(10);
          if (hits === targetTotal) {
            document.getElementById('n-fb').innerText = isEn ? '🥷 Great! All targets cleared!' : '🥷 Xuất sắc! Chặt sạch mục tiêu!';
            document.getElementById('n-fb').className = 'feedback-msg fb-ok';
            setTimeout(startNinja, 1100);
          }
        } else {
          btn.classList.add('miss');
          document.getElementById('n-fb').innerText = isEn ? '💥 Oops! Wrong number!' : '💥 Ôi nhầm rồi!';
          document.getElementById('n-fb').className = 'feedback-msg fb-err';
        }
      };
      grid.appendChild(btn);
    });
  }

  // 4. Math BINGO 3x3
  function startBingo() {
    const cells = [];
    const used = new Set();
    let guard = 0;
    while (cells.length < 9 && guard++ < 200) {
      const a = r(2, grade * 3 + 5), b = r(2, 12);
      const ans = grade >= 3 ? a * b : a + b;
      const q = grade >= 4 ? `${a} × x = ${ans} (x=?)` : `${a} ${grade >= 3 ? '×' : '+'} ${b} = ?`;
      const val = grade >= 4 ? b : ans;
      if (!used.has(val)) { used.add(val); cells.push({ q, val, won: false }); }
    }
    let queue = sh([...cells]), current = queue.pop();

    document.getElementById('arcade-body').innerHTML = `
      <h3 style="color:#4c1d95;">🏆 ${isEn ? 'Solve & get 3 in a row for BINGO!' : 'Giải câu hỏi & ghép 3 ô thẳng hàng để BINGO!'}</h3>
      <div id="bingo-q" style="font-size:24px;font-weight:800;margin:12px 0;color:#059669;">${current.q}</div>
      <div class="bingo-grid" id="bg-grid"></div>
      <div id="bg-fb" class="feedback-msg"></div>
    `;
    const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const grid = document.getElementById('bg-grid');
    cells.forEach((c) => {
      const btn = document.createElement('button');
      btn.className = 'bingo-cell';
      btn.innerText = c.val;
      btn.onclick = () => {
        if (c.won) return;
        const fb = document.getElementById('bg-fb');
        if (c.val === current.val) {
          c.won = true; btn.classList.add('won'); addScore(15);
          if (wins.some(w => w.every(i => cells[i].won))) {
            fb.innerText = isEn ? '🎉 BINGO!! Amazing job!' : '🎉 BINGO!! Tuyệt vời quá!';
            fb.className = 'feedback-msg fb-ok';
            if (launchFireworks) launchFireworks();
            setTimeout(startBingo, 1600);
            return;
          }
          current = queue.pop();
          if (current) document.getElementById('bingo-q').innerText = current.q;
          fb.innerText = isEn ? '✅ Spot on!' : '✅ Chuẩn rồi!';
          fb.className = 'feedback-msg fb-ok';
        } else {
          fb.innerText = isEn ? '❌ Not quite, try another cell!' : '❌ Chưa đúng, thử ô khác nhé!';
          fb.className = 'feedback-msg fb-err';
        }
      };
      grid.appendChild(btn);
    });
  }

  startBalloon();
};
