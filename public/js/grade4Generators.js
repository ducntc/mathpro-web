// public/js/grade4Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE4_TOPICS = [
    { code:'A', title:t('Số có nhiều chữ số (Lớp triệu)','Multi-Digit Numbers (Millions)'), skills:[
      {id:'g4-a-1',title:t('Giá trị chữ số theo hàng & lớp triệu','Place value in millions'),free:true,type:'place_mil',max:9},
      {id:'g4-a-2',title:t('So sánh số có nhiều chữ số','Compare multi-digit numbers'),free:false,type:'cmp',max:900000}
    ]},
    { code:'B', title:t('Làm tròn & Dãy số quy luật','Rounding & Number Sequences'), skills:[
      {id:'g4-b-1',title:t('Làm tròn đến hàng trăm nghìn','Round to the nearest hundred thousand'),free:true,type:'round100k',max:900000},
      {id:'g4-b-2',title:t('Tìm quy luật dãy số cách đều','Arithmetic number patterns'),free:false,type:'seq',max:50}
    ]},
    { code:'C', title:t('Cộng & Trừ số lớn','Add & Subtract Large Numbers'), skills:[
      {id:'g4-c-1',title:t('Cộng số có 5–6 chữ số','Add 5- and 6-digit numbers'),free:false,type:'add',max:80000},
      {id:'g4-c-2',title:t('Trừ số có 5–6 chữ số','Subtract 5- and 6-digit numbers'),free:false,type:'sub',max:80000}
    ]},
    { code:'D', title:t('Tính chất giao hoán, kết hợp & Biểu thức chữ','Addition Properties & Expressions'), skills:[
      {id:'g4-d-1',title:t('Tính nhanh bằng ghép cặp tròn trăm, tròn nghìn','Mental math using properties'),free:false,type:'fast_add',max:100},
      {id:'g4-d-2',title:t('Tính giá trị biểu thức chứa chữ (a, b, c)','Evaluate variable expressions'),free:false,type:'var_expr',max:30}
    ]},
    { code:'E', title:t('Nhân với 10, 100, 1000 & Số tròn chục','Multiply by Powers of 10'), skills:[
      {id:'g4-e-1',title:t('Nhân nhẩm với 10, 100, 1000','Multiply by 10, 100, 1000'),free:false,type:'mul10n',max:90},
      {id:'g4-e-2',title:t('Nhân với số tròn chục & Tính chất phân phối','Multiply by multiples of 10'),free:false,type:'mul20',max:50}
    ]},
    { code:'F', title:t('Nhân với số có 2 chữ số','2-Digit Multiplication'), skills:[
      {id:'g4-f-1',title:t('Nhân số 2 chữ số với 2 chữ số','Multiply 2-digit by 2-digit numbers'),free:false,type:'mul22',max:35},
      {id:'g4-f-2',title:t('Mẹo nhân nhẩm nhanh với 11','Mental multiplication by 11'),free:false,type:'mul11',max:80}
    ]},
    { code:'G', title:t('Chia cho số có 2 chữ số','2-Digit Division'), skills:[
      {id:'g4-g-1',title:t('Chia nhẩm cho 10, 100, 1000','Divide by 10, 100, 1000'),free:true,type:'div10n',max:90},
      {id:'g4-g-2',title:t('Chia cho số có 2 chữ số (Chia hết & Có dư)','Divide by 2-digit numbers'),free:false,type:'div22',max:30}
    ]},
    { code:'H', title:t('Dấu hiệu chia hết (2, 3, 5, 9)','Divisibility Rules'), skills:[
      {id:'g4-h-1',title:t('Dấu hiệu chia hết cho 2 và 5','Divisibility by 2 and 5'),free:false,type:'div25_rule',max:999},
      {id:'g4-h-2',title:t('Dấu hiệu chia hết cho 3 và 9','Divisibility by 3 and 9'),free:false,type:'div39_rule',max:999}
    ]},
    { code:'I', title:t('Tìm số trung bình cộng','Average (Mean)'), skills:[
      {id:'g4-i-1',title:t('Tính trung bình cộng của nhiều số','Find the average (mean)'),free:false,type:'avg',max:40},
      {id:'g4-i-2',title:t('Tìm tổng hoặc số còn thiếu từ trung bình cộng','Find total or missing number from mean'),free:false,type:'avg_sum',max:30}
    ]},
    { code:'J', title:t('Tìm hai số khi biết Tổng và Hiệu','Sum and Difference Problems'), skills:[
      {id:'g4-j-1',title:t('Tìm số lớn khi biết Tổng và Hiệu','Find the larger number'),free:false,type:'sum_diff',max:60},
      {id:'g4-j-2',title:t('Toán đố thực tế Tổng – Hiệu (Tìm số bé)','Word problems: sum & difference'),free:false,type:'sum_diff_min',max:60}
    ]},
    { code:'K', title:t('Đo lường khối lượng (Yến, Tạ, Tấn)','Metric Mass Units'), skills:[
      {id:'g4-k-1',title:t('Đổi Tấn, Tạ, Yến sang ki-lô-gam (kg)','Convert metric tons, quintals to kg'),free:false,type:'ton_kg',max:15},
      {id:'g4-k-2',title:t('Đổi đơn vị khối lượng kép (tấn & tạ sang kg)','Compound mass unit conversions'),free:false,type:'mass_mix',max:10}
    ]},
    { code:'L', title:t('Thời gian (Thế kỷ, Phút, Giây)','Time & Centuries'), skills:[
      {id:'g4-l-1',title:t('Xác định thế kỷ từ năm lịch sử','Identify the century'),free:false,type:'century',max:2026},
      {id:'g4-l-2',title:t('Đổi giờ, phút, giây','Convert hours, minutes & seconds'),free:false,type:'min_sec',max:10}
    ]},
    { code:'M', title:t('Đơn vị diện tích (mm², cm², dm², m²)','Area Units'), skills:[
      {id:'g4-m-1',title:t('Đổi m² sang dm² và cm²','Convert m² to dm² and cm²'),free:false,type:'m2_dm2',max:15},
      {id:'g4-m-2',title:t('Đổi đơn vị diện tích hỗn hợp (m² dm² → dm²)','Compound area unit conversions'),free:false,type:'area_mix',max:20}
    ]},
    { code:'N', title:t('Góc & Đường thẳng','Angles & Lines'), skills:[
      {id:'g4-n-1',title:t('Phân loại góc nhọn, vuông, tù, bẹt','Acute, right, obtuse, straight angles'),free:false,type:'angles',max:180},
      {id:'g4-n-2',title:t('Hai đường thẳng vuông góc & song song','Parallel & perpendicular lines'),free:false,type:'lines',max:2}
    ]},
    { code:'O', title:t('Hình bình hành & Hình thoi','Parallelograms & Rhombuses'), skills:[
      {id:'g4-o-1',title:t('Tính chất & Diện tích hình bình hành','Properties & area of parallelograms'),free:false,type:'area_para',max:20},
      {id:'g4-o-2',title:t('Tính chất & Diện tích hình thoi','Properties & area of rhombuses'),free:false,type:'area_rhom',max:20}
    ]},
    { code:'P', title:t('Phân số & Rút gọn phân số','Equivalent Fractions'), skills:[
      {id:'g4-p-1',title:t('Tìm phân số bằng nhau (Quy đồng cơ bản)','Find equivalent fractions'),free:false,type:'eq_frac',max:10},
      {id:'g4-p-2',title:t('Rút gọn về phân số tối giản','Write fractions in lowest terms'),free:false,type:'simp_frac',max:10}
    ]},
    { code:'Q', title:t('So sánh phân số','Comparing Fractions'), skills:[
      {id:'g4-q-1',title:t('So sánh hai phân số cùng mẫu hoặc khác mẫu','Compare fractions'),free:false,type:'cmp_frac',max:10},
      {id:'g4-q-2',title:t('So sánh phân số với 1','Compare fractions to 1'),free:false,type:'cmp_one',max:10}
    ]},
    { code:'R', title:t('Cộng phân số','Adding Fractions'), skills:[
      {id:'g4-r-1',title:t('Cộng hai phân số cùng mẫu số','Add fractions with like denominators'),free:false,type:'add_frac',max:12},
      {id:'g4-r-2',title:t('Cộng hai phân số khác mẫu số','Add fractions with unlike denominators'),free:false,type:'add_frac_diff',max:12}
    ]},
    { code:'S', title:t('Trừ phân số','Subtracting Fractions'), skills:[
      {id:'g4-s-1',title:t('Trừ phân số cùng mẫu & khác mẫu','Subtract fractions'),free:false,type:'sub_frac',max:12},
      {id:'g4-s-2',title:t('Số tự nhiên trừ đi phân số','Subtract a fraction from a whole number'),free:false,type:'one_sub_frac',max:10}
    ]},
    { code:'T', title:t('Nhân phân số & Tìm phân số của một số','Multiplying Fractions'), skills:[
      {id:'g4-t-1',title:t('Nhân hai phân số','Multiply two fractions'),free:true,type:'mul_frac',max:8},
      {id:'g4-t-2',title:t('Tìm phân số của một số (Toán có lời văn)','Find a fraction of a number'),free:false,type:'frac_of_num',max:50}
    ]},
    { code:'U', title:t('Chia phân số','Dividing Fractions'), skills:[
      {id:'g4-u-1',title:t('Chia hai phân số (Nhân phân số đảo ngược)','Divide two fractions'),free:false,type:'div_frac',max:8},
      {id:'g4-u-2',title:t('Tìm thừa số phân số chưa biết (Tìm x)','Solve fraction multiplication equations'),free:false,type:'find_x_frac',max:8}
    ]},
    { code:'V', title:t('Thống kê & Xác suất thực nghiệm','Data & Probability'), skills:[
      {id:'g4-v-1',title:t('Đọc biểu đồ cột & Phân tích số liệu','Interpret bar charts'),free:false,type:'bar_chart4',max:50},
      {id:'g4-v-2',title:t('Kiểm đếm số lần xuất hiện của sự kiện','Count outcomes & simple probability'),free:false,type:'event_prob4',max:20}
    ]}
  ];

  window.generateGrade4Question = function (type, max = 100) {
    const r = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
    const sh = a => [...a].sort(() => Math.random() - 0.5);
    const pick = arr => arr[r(0, arr.length - 1)];
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    const opts = (ans, cands) => {
      const s = new Set([String(ans)]);
      cands.forEach(c => { if (s.size < 4) s.add(String(c)); });
      let k = 1; while (s.size < 4) s.add(String(k++));
      return sh([...s]);
    };

    switch (type) {
      case 'place_mil': {
        const m = r(1, 9);
        const mode = r(0, 1);
        if (mode === 0) {
          const ans = t('Hàng triệu', 'Millions');
          return { q: t(`Trong số ${m}.450.200, chữ số ${m} thuộc hàng nào?`, `In ${m},450,200, what place is the digit ${m} in?`), opts: sh([ans, t('Hàng trăm nghìn', 'Hundred thousands'), t('Hàng chục triệu', 'Ten millions'), t('Hàng chục nghìn', 'Ten thousands')]), ans };
        }
        const ans = m * 1000000;
        return { q: t(`Giá trị của chữ số ${m} trong số 2${m}.305.000 là:`, `Value of the digit ${m} in 2${m},305,000:`), opts: opts(ans, [m * 100000, m * 10000000, m]), ans: String(ans) };
      }
      case 'cmp': { const a = r(100000, max), b = r(100000, max); return { q: t(`So sánh: ${a} ___ ${b}`, `Compare: ${a} ___ ${b}`), opts: ['<', '>', '='], ans: a < b ? '<' : (a > b ? '>' : '=') }; }
      case 'round100k': { const n = r(120000, max), ans = Math.round(n / 100000) * 100000; return { q: t(`Làm tròn số ${n} đến hàng trăm nghìn:`, `Round ${n} to the nearest hundred thousand:`), opts: opts(ans, [ans + 100000, Math.max(100000, ans - 100000), Math.floor(n / 100000) * 100000 + 50000]), ans: String(ans) }; }
      case 'seq': { const a = r(2, 12), d = r(3, 9), ans = a + d * 4; return { q: t(`Tìm số tiếp theo của dãy số quy luật: ${a}, ${a + d}, ${a + d * 2}, ${a + d * 3}, ___`, `Find the next number in the sequence: ${a}, ${a + d}, ${a + d * 2}, ${a + d * 3}, ___`), opts: opts(ans, [ans + d, ans - 1, ans + 2]), ans: String(ans) }; }
      case 'add': { const a = r(15000, max), b = r(12000, max), ans = a + b; return { q: t(`Tính: ${a} + ${b} = ?`, `Add: ${a} + ${b} = ?`), opts: opts(ans, [ans + 100, ans - 100, ans + 1000]), ans: String(ans) }; }
      case 'sub': { const a = r(40000, max), b = r(12000, a - 2000), ans = a - b; return { q: t(`Tính: ${a} - ${b} = ?`, `Subtract: ${a} - ${b} = ?`), opts: opts(ans, [ans + 100, ans - 100, ans + 1000]), ans: String(ans) }; }
      case 'fast_add': { const a = pick([25, 35, 125, 250, 360]), comp = a <= 100 ? 100 - a : 1000 - a, mid = r(18, 95), tot = (a <= 100 ? 100 : 1000) + mid; return { q: t(`Tính bằng cách thuận tiện nhất: ${a} + ${mid} + ${comp} = ?`, `Mental math: ${a} + ${mid} + ${comp} = ?`), opts: opts(tot, [tot + 10, tot - 10, tot + 100]), ans: String(tot) }; }
      case 'var_expr': { const m = r(4, 15), n = r(3, 12), p = r(2, 5), ans = m + n * p; return { q: t(`Với m = ${m}, n = ${n}, p = ${p}, giá trị biểu thức m + n × p là:`, `Evaluate m + n × p for m = ${m}, n = ${n}, p = ${p}:`), opts: opts(ans, [(m + n) * p, m + n + p, ans + 2]), ans: String(ans) }; }
      case 'mul10n': { const a = r(12, max), p = pick([10, 100, 1000]), ans = a * p; return { q: t(`Tính nhẩm: ${a} × ${p} = ?`, `Multiply: ${a} × ${p} = ?`), opts: opts(ans, [a * (p * 10), a * (p / 10), ans + 10]), ans: String(ans) }; }
      case 'mul20': {
        if (r(0, 1)) {
          const a = r(12, 35), b = r(2, 7), c = 10 - b, ans = a * 10;
          return { q: t(`Tính nhanh: ${a} × ${b} + ${a} × ${c} = ?`, `Mental math: ${a} × ${b} + ${a} × ${c} = ?`), opts: opts(ans, [a * b + c, ans * 10, ans + a]), ans: String(ans) };
        }
        const a = r(12, max), b = r(2, 9) * 10, ans = a * b;
        return { q: t(`Tính: ${a} × ${b} = ?`, `Multiply: ${a} × ${b} = ?`), opts: opts(ans, [ans + 10, ans - 10, ans + 100]), ans: String(ans) };
      }
      case 'mul22': { const a = r(12, max), b = r(11, 28), ans = a * b; return { q: t(`Tính: ${a} × ${b} = ?`, `Multiply: ${a} × ${b} = ?`), opts: opts(ans, [ans + 10, ans - 10, ans + b]), ans: String(ans) }; }
      case 'mul11': { const a = r(12, max), ans = a * 11; return { q: t(`Tính nhẩm nhanh với 11: ${a} × 11 = ?`, `Mental math: ${a} × 11 = ?`), opts: opts(ans, [ans + 10, ans - 10, a * 10 + 1]), ans: String(ans) }; }
      case 'div10n': { const a = r(12, max), p = pick([10, 100, 1000]), ans = a; return { q: t(`Tính nhẩm: ${a * p} : ${p} = ?`, `Divide: ${a * p} ÷ ${p} = ?`), opts: opts(ans, [a * 10, a + 1, Math.max(1, a - 1)]), ans: String(ans) }; }
      case 'div22': { const b = r(12, 25), q = r(4, 15), ans = q; return { q: t(`Tính thương: ${b * q} : ${b} = ?`, `Divide: ${b * q} ÷ ${b} = ?`), opts: opts(ans, [q + 1, q - 1, q + 2]), ans: String(ans) }; }
      case 'div25_rule': {
        const k = r(12, 85);
        if (r(0, 1)) {
          const n = k * 10, ans = t('Chia hết cho cả 2 và 5', 'Divisible by both 2 and 5');
          return { q: t(`Số ${n} có đặc điểm gì?`, `Which statement is true about ${n}?`), opts: [ans, t('Chỉ chia hết cho 2', 'Only divisible by 2'), t('Chỉ chia hết cho 5', 'Only divisible by 5')], ans };
        }
        const odd5 = k * 10 + 5, ev = k * 10 + 2, odd7 = k * 10 + 7;
        return { q: t('Số nào sau đây chia hết cho 5 nhưng KHÔNG chia hết cho 2?', 'Which number is divisible by 5 but NOT by 2?'), opts: sh([String(odd5), String(k * 10), String(ev), String(odd7)]), ans: String(odd5) };
      }
      case 'div39_rule': {
        const mult9 = r(12, 95) * 9, not9 = mult9 + 3, not3 = mult9 + 1, not3b = mult9 + 2;
        return { q: t('Số nào sau đây chia hết cho 9?', 'Which of the following numbers is divisible by 9?'), opts: sh([String(mult9), String(not9), String(not3), String(not3b)]), ans: String(mult9) };
      }
      case 'avg': { const m = r(15, 45), d = r(2, 9), a = m - d, b = m, c = m + d; return { q: t(`Số trung bình cộng của ba số ${a}, ${b} và ${c} là:`, `What is the average (mean) of ${a}, ${b}, and ${c}?`), opts: opts(m, [a + b + c, m + 2, m - 2]), ans: String(m) }; }
      case 'avg_sum': {
        const av = r(15, 35), a = av - r(2, 6), ans = 2 * av - a;
        return { q: t(`Trung bình cộng của hai số là ${av}. Biết một số bằng ${a}, tìm số kia:`, `The mean of two numbers is ${av}. One number is ${a}. Find the other:`), opts: opts(ans, [av - a, av + a, ans + 2]), ans: String(ans) };
      }
      case 'sum_diff': { const a = r(25, 65), b = r(8, a - 4); return { q: t(`Tổng của hai số là ${a + b}, hiệu của hai số là ${a - b}. Số LỚN là:`, `Sum of two numbers is ${a + b}, difference is ${a - b}. Find the LARGER number:`), opts: opts(a, [b, a + b, a + 2]), ans: String(a) }; }
      case 'sum_diff_min': { const boys = r(12, 20), girls = boys + r(2, 6); return { q: t(`Lớp 4A có ${boys + girls} học sinh, trong đó số nữ nhiều hơn số nam là ${girls - boys} bạn. Hỏi lớp 4A có bao nhiêu học sinh NAM?`, `Class 4A has ${boys + girls} students. There are ${girls - boys} more girls than boys. How many BOYS are in Class 4A?`), opts: opts(boys, [girls, boys + 2, boys - 1]), ans: String(boys) }; }
      case 'ton_kg': {
        const mode = r(0, 2), k = r(2, 12);
        if (mode === 0) return { q: t(`${k} tấn = ___ kg?`, `${k} metric tons = ___ kg?`), opts: sh([`${k * 1000} kg`, `${k * 100} kg`, `${k * 10} kg`, `${k + 1000} kg`]), ans: `${k * 1000} kg` };
        if (mode === 1) return { q: t(`${k} tạ = ___ kg?`, `${k} quintals (100 kg) = ___ kg?`), opts: sh([`${k * 100} kg`, `${k * 1000} kg`, `${k * 10} kg`, `${k + 100} kg`]), ans: `${k * 100} kg` };
        return { q: t(`${k} yến = ___ kg?`, `${k} tens of kg = ___ kg?`), opts: sh([`${k * 10} kg`, `${k * 100} kg`, `${k * 1000} kg`, `${k + 10} kg`]), ans: `${k * 10} kg` };
      }
      case 'mass_mix': {
        const tn = r(1, 5), ta = r(2, 8), ans = tn * 1000 + ta * 100;
        return { q: t(`Đổi đơn vị: ${tn} tấn ${ta} tạ = ___ kg?`, `Convert: ${tn} tons ${ta} quintals = ___ kg?`), opts: opts(ans, [tn * 100 + ta * 10, tn * 1000 + ta * 10, tn * 10000 + ta * 100]), ans: String(ans) };
      }
      case 'century': {
        const hist = pick([
          [938, 'X (10)', 'IX (9)', 'XI (11)'],
          [1010, 'XI (11)', 'X (10)', 'XII (12)'],
          [1288, 'XIII (13)', 'XII (12)', 'XIV (14)'],
          [1945, 'XX (20)', 'XIX (19)', 'XXI (21)'],
          [2025, 'XXI (21)', 'XX (20)', 'XXII (22)']
        ]);
        const ans = t(`Thế kỷ ${hist}`, `Century ${hist}`);
        return { q: t(`Năm ${hist[0]} thuộc thế kỷ thứ mấy?`, `Which century is the year ${hist[0]} in?`), opts: sh([ans, t(`Thế kỷ ${hist[2]}`, `Century ${hist[2]}`), t(`Thế kỷ ${hist[3]}`, `Century ${hist[3]}`)]), ans };
      }
      case 'min_sec': { const m = r(2, 6), s = r(10, 45), ans = m * 60 + s; return { q: t(`Đổi ${m} phút ${s} giây = ___ giây?`, `Convert ${m} minutes ${s} seconds to seconds:`), opts: opts(ans, [m * 100 + s, m * 60, ans + 20]), ans: String(ans) }; }
      case 'm2_dm2': { const m = r(2, max), ans = `${m * 100} dm²`; return { q: `${m} m² = ___ dm²?`, opts: sh([ans, `${m * 10} dm²`, `${m * 1000} dm²`, `${m * 10000} dm²`]), ans }; }
      case 'area_mix': { const m = r(2, 9), dm = r(3, 9), ans = m * 100 + dm; return { q: t(`Điền số thích hợp: ${m} m² ${dm} dm² = ___ dm²`, `Convert: ${m} m² ${dm} dm² = ___ dm²`), opts: opts(ans, [m * 10 + dm, m * 100 + dm * 10, m * 1000 + dm]), ans: String(ans) }; }
      case 'angles': {
        const mode = r(0, 3);
        const deg = mode === 0 ? r(20, 85) : (mode === 1 ? 90 : (mode === 2 ? r(95, 175) : 180));
        const labels = [t('Góc nhọn', 'Acute angle'), t('Góc vuông', 'Right angle'), t('Góc tù', 'Obtuse angle'), t('Góc bẹt', 'Straight angle')];
        return { q: t(`Góc có số đo ${deg}° là góc gì?`, `What type of angle measures ${deg}°?`), opts: labels, ans: labels[mode] };
      }
      case 'lines': {
        const bank = [
          { q: t('Hai cạnh đối diện của hình chữ nhật có quan hệ gì?', 'Opposite sides of a rectangle are:'), ans: t('Song song và bằng nhau', 'Parallel and equal'), opts: [t('Song song và bằng nhau', 'Parallel and equal'), t('Cắt nhau', 'Intersecting'), t('Vuông góc nhau', 'Perpendicular')] },
          { q: t('Hai cạnh kề nhau của hình vuông tạo với nhau góc bao nhiêu độ?', 'Adjacent sides of a square meet at what angle?'), ans: '90°', opts: ['90°', '60°', '180°', '45°'] },
          { q: t('Hai đường thẳng song song có bao nhiêu điểm chung?', 'How many common points do two parallel lines have?'), ans: t('Không có điểm chung nào (0)', '0 common points'), opts: [t('Không có điểm chung nào (0)', '0 common points'), t('1 điểm chung', '1 common point'), t('2 điểm chung', '2 common points')] }
        ];
        return pick(bank);
      }
      case 'area_para': { const a = r(5, max), h = r(3, 12), ans = `${a * h} cm²`; return { q: t(`Diện tích hình bình hành có độ dài đáy ${a} cm, chiều cao ${h} cm là:`, `Area of a parallelogram with base ${a} cm and height ${h} cm:`), opts: sh([ans, `${(a + h) * 2} cm²`, `${(a * h) / 2} cm²`, `${a + h} cm²`]), ans }; }
      case 'area_rhom': { const m = r(3, 10) * 2, n = r(3, 10), ans = `${(m * n) / 2} cm²`; return { q: t(`Diện tích hình thoi có độ dài hai đường chéo ${m} cm và ${n} cm là:`, `Area of a rhombus with diagonals ${m} cm and ${n} cm:`), opts: sh([ans, `${m * n} cm²`, `${(m + n) * 2} cm²`, `${m + n} cm²`]), ans }; }
      case 'eq_frac': { const a = r(1, 4), b = r(5, 9), k = r(2, 5), ans = `${a * k}/${b * k}`; return { q: t(`Phân số nào bằng phân số ${a}/${b}?`, `Which fraction is equivalent to ${a}/${b}?`), opts: sh([ans, `${a + k}/${b + k}`, `${a * k}/${b}`, `${b * k}/${a * k}`]), ans }; }
      case 'simp_frac': { const [a, b] = pick([, [2, 3], [3, 4], [2, 5], [3, 5], [4, 7]]), k = r(2, 6), ans = `${a}/${b}`; return { q: t(`Rút gọn phân số ${a * k}/${b * k} về phân số tối giản:`, `Simplify ${a * k}/${b * k} to lowest terms:`), opts: sh([ans, `${a * 2}/${b * 2}`, `${a}/${b * k}`, `${b}/${a}`]), ans }; }
      case 'cmp_frac': {
        if (r(0, 1)) {
          const d = r(7, 13), a = r(2, d - 3), b = a + r(1, 2);
          return { q: t(`So sánh hai phân số cùng mẫu: ${a}/${d} ___ ${b}/${d}`, `Compare: ${a}/${d} ___ ${b}/${d}`), opts: ['<', '>', '='], ans: '<' };
        }
        const a = r(2, 5), d1 = r(3, 6), d2 = d1 + r(2, 4);
        return { q: t(`So sánh hai phân số cùng tử số: ${a}/${d1} ___ ${a}/${d2}`, `Compare: ${a}/${d1} ___ ${a}/${d2}`), opts: ['>', '<', '='], ans: '>' };
      }
      case 'cmp_one': {
        const mode = r(0, 2), d = r(4, 11);
        const a = mode === 0 ? r(1, d - 1) : (mode === 1 ? d + r(1, 5) : d);
        const ans = mode === 0 ? '< 1' : (mode === 1 ? '> 1' : '= 1');
        return { q: t(`So sánh phân số ${a}/${d} với 1:`, `Compare ${a}/${d} to 1:`), opts: ['< 1', '> 1', '= 1'], ans };
      }
      case 'add_frac': { const d = pick([7, 9, 11, 13]), a = r(1, 3), b = r(2, 4), g = gcd(a + b, d), ans = `${(a + b) / g}/${d / g}`; return { q: t(`Tính: ${a}/${d} + ${b}/${d} = ?`, `Add: ${a}/${d} + ${b}/${d} = ?`), opts: sh([ans, `${a + b}/${d * 2}`, `${a * b}/${d}`, `${a + b + 1}/${d}`]), ans }; }
      case 'add_frac_diff': {
        const d1 = pick([2, 3, 4]), k = r(2, 3), d2 = d1 * k, a = 1, b = 1;
        const num = a * k + b, g = gcd(num, d2), ans = `${num / g}/${d2 / g}`;
        return { q: t(`Quy đồng và tính: ${a}/${d1} + ${b}/${d2} = ?`, `Add unlike fractions: ${a}/${d1} + ${b}/${d2} = ?`), opts: sh([ans, `${a + b}/${d1 + d2}`, `${a + b}/${d2}`, `${num + 1}/${d2}`]), ans };
      }
      case 'sub_frac': { const d = pick([7, 9, 11]), a = r(5, d - 1), b = r(1, 3), g = gcd(a - b, d), ans = `${(a - b) / g}/${d / g}`; return { q: t(`Tính: ${a}/${d} - ${b}/${d} = ?`, `Subtract: ${a}/${d} - ${b}/${d} = ?`), opts: sh([ans, `${a - b}/0`, `${a + b}/${d}`, `${a - b + 1}/${d}`]), ans }; }
      case 'one_sub_frac': { const w = r(1, 3), d = r(4, 9), a = r(1, d - 1), num = w * d - a, ans = `${num}/${d}`; return { q: t(`Tính: ${w} - ${a}/${d} = ?`, `Calculate: ${w} - ${a}/${d} = ?`), opts: sh([ans, `${Math.abs(w - a)}/${d}`, `${w * d + a}/${d}`, `${d - a}/${d + 1}`]), ans }; }
      case 'mul_frac': { const a = r(1, 3), b = r(4, 7), c = r(1, 3), d = r(5, 8), g = gcd(a * c, b * d), ans = `${(a * c) / g}/${(b * d) / g}`; return { q: t(`Tính (rút gọn nếu có): ${a}/${b} × ${c}/${d} = ?`, `Multiply: ${a}/${b} × ${c}/${d} = ?`), opts: sh([ans, `${a + c}/${b + d}`, `${a * d}/${b * c}`, `${(a * c) / g + 1}/${(b * d) / g}`]), ans }; }
      case 'frac_of_num': { const d = pick([3, 4, 5, 6]), k = r(4, 10), tot = d * k, a = r(2, d - 1), ans = a * k; return { q: t(`Một rổ cam có ${tot} quả. Tìm ${a}/${d} số cam trong rổ:`, `A basket has ${tot} oranges. Find ${a}/${d} of the oranges:`), opts: opts(ans, [k, tot - ans, ans + d]), ans: String(ans) }; }
      case 'div_frac': { const a = r(1, 3), b = r(4, 7), c = r(2, 3), d = r(5, 7), g = gcd(a * d, b * c), ans = `${(a * d) / g}/${(b * c) / g}`; return { q: t(`Tính: ${a}/${b} : ${c}/${d} = ?`, `Divide: ${a}/${b} ÷ ${c}/${d} = ?`), opts: sh([ans, `${a * c}/${b * d}`, `${(b * c) / g}/${(a * d) / g}`, `${a + d}/${b + c}`]), ans }; }
      case 'find_x_frac': {
        const d = pick([5, 7, 9]), a = 2, xNum = 3, prodNum = a * xNum, ans = `${xNum}/${d}`;
        return { q: t(`Tìm x biết: x × ${a} = ${prodNum}/${d}`, `Solve for x: x × ${a} = ${prodNum}/${d}`), opts: sh([ans, `${prodNum * a}/${d}`, `${prodNum}/${d * a + 1}`, `${a}/${d}`]), ans };
      }
      case 'bar_chart4': {
        const a = r(18, 35), b = r(15, 30), c = r(20, 40), tot = a + b + c;
        return { q: t(`Biểu đồ cột số sách quyên góp của 3 tổ: Tổ 1 góp ${a} quyển, Tổ 2 góp ${b} quyển, Tổ 3 góp ${c} quyển. Cả 3 tổ góp được bao nhiêu quyển?`, `Bar chart of books donated: Group 1 (${a}), Group 2 (${b}), Group 3 (${c}). Total books donated:`), opts: opts(tot, [tot + 5, tot - 5, a + c]), ans: String(tot) };
      }
      case 'event_prob4': {
        const tot = r(12, 20), heads = r(5, tot - 3), tails = tot - heads;
        return { q: t(`Nam tung đồng xu ${tot} lần liên tiếp, thấy mặt Sấp xuất hiện ${heads} lần. Hỏi mặt Ngửa xuất hiện mấy lần?`, `Nam flipped a coin ${tot} times and got Tails ${heads} times. How many times did Heads appear?`), opts: opts(tails, [heads, tot, tails + 2]), ans: String(tails) };
      }
      default: return { q: '25 × 11 = ?', opts: ['265', '275', '285', '255'], ans: '275' };
    }
  };
})();
