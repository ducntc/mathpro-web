// public/js/grade6Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE6_TOPICS = [
    { code:'A', title:t('Tập hợp & Thứ tự thực hiện phép tính','Sets & Order of Operations'), skills:[
      {id:'g6-a-1',title:t('Thứ tự thực hiện phép tính','Order of operations'),free:true,type:'pemdas',max:15},
      {id:'g6-a-2',title:t('Biểu thức có dấu ngoặc & lũy thừa','Expressions with parentheses & powers'),free:false,type:'pemdas_parens',max:12}
    ]},
    { code:'B', title:t('Lũy thừa với số mũ tự nhiên','Whole Number Exponents'), skills:[
      {id:'g6-b-1',title:t('Tính giá trị lũy thừa','Evaluate exponents'),free:true,type:'exp',max:5},
      {id:'g6-b-2',title:t('Nhân, chia hai lũy thừa cùng cơ số','Multiply & divide powers with same base'),free:false,type:'exp_ops',max:6}
    ]},
    { code:'C', title:t('Số nguyên tố & Hợp số','Prime & Composite Numbers'), skills:[
      {id:'g6-c-1',title:t('Nhận biết số nguyên tố & hợp số','Identify prime & composite numbers'),free:false,type:'prime',max:50},
      {id:'g6-c-2',title:t('Phân tích một số ra thừa số nguyên tố','Prime factorization'),free:false,type:'prime_f',max:60}
    ]},
    { code:'D', title:t('Ước chung lớn nhất & Bội chung nhỏ nhất','GCF & LCM'), skills:[
      {id:'g6-d-1',title:t('Tìm ƯCLN của hai số','Greatest common factor (GCF)'),free:false,type:'gcf',max:48},
      {id:'g6-d-2',title:t('Tìm BCNN của hai số & Bài toán chia nhóm','Least common multiple (LCM)'),free:false,type:'lcm',max:20}
    ]},
    { code:'E', title:t('Số nguyên âm & Tập hợp số nguyên ℤ','Integers'), skills:[
      {id:'g6-e-1',title:t('Thứ tự & So sánh hai số nguyên','Compare integers'),free:false,type:'int_cmp',max:30},
      {id:'g6-e-2',title:t('Số đối của một số nguyên','Opposites of integers'),free:false,type:'int_opp',max:50}
    ]},
    { code:'F', title:t('Cộng, Trừ, Nhân, Chia số nguyên','Integer Operations'), skills:[
      {id:'g6-f-1',title:t('Cộng & Trừ hai số nguyên','Add & subtract integers'),free:false,type:'int_add_sub',max:30},
      {id:'g6-f-2',title:t('Nhân, Chia số nguyên & Quy tắc dấu','Multiply & divide integers'),free:false,type:'int_mul_div',max:15}
    ]},
    { code:'G', title:t('Phân số (Có tử và mẫu là số nguyên)','Fractions with Integers'), skills:[
      {id:'g6-g-1',title:t('Phân số bằng nhau & Rút gọn phân số','Equivalent & simplified fractions'),free:true,type:'eq_simp_frac',max:9},
      {id:'g6-g-2',title:t('Cộng & Trừ phân số','Add & subtract fractions'),free:false,type:'add_sub_frac',max:9}
    ]},
    { code:'H', title:t('Phép nhân & Phép chia phân số','Multiply & Divide Fractions'), skills:[
      {id:'g6-h-1',title:t('Nhân hai phân số','Multiply fractions'),free:false,type:'mul_frac',max:8},
      {id:'g6-h-2',title:t('Chia hai phân số','Divide fractions'),free:false,type:'div_frac',max:8}
    ]},
    { code:'I', title:t('Hai bài toán cơ bản về Phân số','Two Fundamental Fraction Problems'), skills:[
      {id:'g6-i-1',title:t('Tìm giá trị phân số của một số cho trước','Find a fraction of a number'),free:false,type:'frac_of_num6',max:60},
      {id:'g6-i-2',title:t('Tìm một số biết giá trị phân số của nó','Find a number given its fractional part'),free:false,type:'num_from_frac6',max:60}
    ]},
    { code:'J', title:t('Số thập phân (Âm & Dương)','Decimals (Positive & Negative)'), skills:[
      {id:'g6-j-1',title:t('Cộng, trừ, nhân, chia số thập phân','Operations with decimals'),free:false,type:'dec_ops6',max:20},
      {id:'g6-j-2',title:t('Làm tròn và ước lượng số thập phân','Round & estimate decimals'),free:false,type:'dec_round6',max:20}
    ]},
    { code:'K', title:t('Tỉ số & Tỉ số phần trăm','Ratios & Percentages'), skills:[
      {id:'g6-k-1',title:t('Tỉ số của hai đại lượng (rút gọn tối giản)','Ratios in simplest form'),free:false,type:'ratio',max:10},
      {id:'g6-k-2',title:t('Tỉ số phần trăm của hai số','Percentage of two numbers'),free:false,type:'pct_of',max:200}
    ]},
    { code:'L', title:t('Bài toán thực tế Phần trăm (Giảm giá, VAT)','Consumer Math'), skills:[
      {id:'g6-l-1',title:t('Tính giá sau khuyến mãi giảm %','Sale prices & discounts'),free:false,type:'sale',max:200},
      {id:'g6-l-2',title:t('Tính tiền hóa đơn gồm thuế VAT','VAT tax calculations'),free:false,type:'tax_tip',max:100}
    ]},
    { code:'M', title:t('Tính nhanh & Quy tắc dấu ngoặc','Distributive Property & Bracket Rules'), skills:[
      {id:'g6-m-1',title:t('Tính nhanh bằng a·b + a·c = a·(b + c)','Mental math with distributive property'),free:false,type:'distrib_num',max:20},
      {id:'g6-m-2',title:t('Quy tắc dấu ngoặc trong tổng đại số','Bracket rules in algebraic sums'),free:false,type:'bracket_rule',max:30}
    ]},
    { code:'N', title:t('Tìm số chưa biết x (Trong ℕ và ℤ)','Find Unknown x (in ℕ & ℤ)'), skills:[
      {id:'g6-n-1',title:t('Tìm x trong phép cộng, trừ số nguyên','Find x in integer add/sub'),free:false,type:'find_x_add',max:40},
      {id:'g6-n-2',title:t('Tìm x trong phép nhân, chia & lũy thừa','Find x in mul/div & powers'),free:false,type:'find_x_mul',max:12}
    ]},
    { code:'O', title:t('Hình trực quan: Tam giác đều, Hình vuông, Lục giác đều','Regular Polygons'), skills:[
      {id:'g6-o-1',title:t('Đặc điểm Tam giác đều & Lục giác đều','Equilateral triangles & regular hexagons'),free:false,type:'reg_poly',max:15},
      {id:'g6-o-2',title:t('Hình chữ nhật, Hình thoi, Hình bình hành, Hình thang cân','Properties of special quadrilaterals'),free:false,type:'quad_props6',max:15}
    ]},
    { code:'P', title:t('Tính đối xứng của hình phẳng trong tự nhiên','Symmetry in Plane Figures'), skills:[
      {id:'g6-p-1',title:t('Hình có trục đối xứng & Số trục đối xứng','Line symmetry & axes of symmetry'),free:false,type:'line_sym',max:10},
      {id:'g6-p-2',title:t('Hình có tâm đối xứng','Point (rotational) symmetry'),free:false,type:'point_sym',max:10}
    ]},
    { code:'Q', title:t('Chu vi & Diện tích các tứ giác đặc biệt','Perimeter & Area of Quadrilaterals'), skills:[
      {id:'g6-q-1',title:t('Diện tích Hình bình hành & Hình thoi','Area of parallelograms & rhombuses'),free:false,type:'area_para_rhom',max:20},
      {id:'g6-q-2',title:t('Diện tích Hình thang cân & Hình ghép','Area of trapezoids'),free:false,type:'area_trap',max:15}
    ]},
    { code:'R', title:t('Điểm, Đường thẳng, Tia & Đoạn thẳng','Points, Lines, Rays & Segments'), skills:[
      {id:'g6-r-1',title:t('Điểm nằm giữa & Độ dài đoạn thẳng','Collinear points & segment length'),free:false,type:'seg_len',max:25},
      {id:'g6-r-2',title:t('Trung điểm của đoạn thẳng','Midpoint of a line segment'),free:false,type:'midpoint6',max:30}
    ]},
    { code:'S', title:t('Góc & Số đo góc','Angles & Angle Measures'), skills:[
      {id:'g6-s-1',title:t('Phân loại góc: Nhọn, Vuông, Tù, Bẹt','Classify acute, right, obtuse, straight angles'),free:false,type:'angle_type6',max:180},
      {id:'g6-s-2',title:t('Cộng số đo góc khi tia nằm giữa hai tia','Angle addition'),free:false,type:'angle_sum6',max:150}
    ]},
    { code:'T', title:t('Thu thập dữ liệu, Bảng thống kê & Biểu đồ','Data, Tables & Charts'), skills:[
      {id:'g6-t-1',title:t('Đọc Biểu đồ tranh & Biểu đồ cột','Read pictographs & bar charts'),free:true,type:'bar_chart6',max:40},
      {id:'g6-t-2',title:t('Phân tích Biểu đồ cột kép','Interpret double bar charts'),free:false,type:'double_bar6',max:40}
    ]},
    { code:'U', title:t('Kết quả có thể & Sự kiện trong trò chơi, thí nghiệm','Outcomes & Events'), skills:[
      {id:'g6-u-1',title:t('Tập hợp các kết quả có thể xảy ra','List possible outcomes'),free:false,type:'outcomes6',max:12},
      {id:'g6-u-2',title:t('Kết quả thuận lợi cho một sự kiện','Identify favorable outcomes of an event'),free:false,type:'event_check6',max:12}
    ]},
    { code:'V', title:t('Xác suất thực nghiệm','Experimental Probability'), skills:[
      {id:'g6-v-1',title:t('Tính xác suất thực nghiệm khi tung đồng xu / xúc xắc','Experimental probability (coins & dice)'),free:false,type:'exp_prob6',max:30},
      {id:'g6-v-2',title:t('Dự đoán từ dữ liệu thực nghiệm nhiều lần','Predictions from repeated trials'),free:false,type:'exp_pred6',max:50}
    ]}
  ];

  window.generateGrade6Question = function (type, max = 50) {
    const r = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
    const sh = a => [...a].sort(() => Math.random() - 0.5);
    const pick = arr => arr.at(r(0, arr.length - 1));
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    const opts = (ans, cands) => {
      const s = new Set();
      s.add(String(ans));
      cands.forEach(c => { if (s.size < 4) s.add(String(c)); });
      let k = 1; while (s.size < 4) s.add(String(k++));
      return sh([...s]);
    };

    switch (type) {
      case 'pemdas': { const a = r(6, 18), b = r(2, 6), c = r(2, 5); if (r(0, 1)) { const v = a + b * c; return { q: t(`Tính: ${a} + ${b} · ${c} = ?`, `Evaluate: ${a} + ${b} · ${c} = ?`), opts: opts(v, Array.of((a + b) * c, v + 2, v - 2)), ans: String(v) }; } const top = b * c + a; return { q: t(`Tính: ${top} - ${b} · ${c} = ?`, `Evaluate: ${top} - ${b} · ${c} = ?`), opts: opts(a, Array.of((top - b) * c, a + b, a + 2)), ans: String(a) }; }
      case 'pemdas_parens': { const a = r(2, 6), b = r(2, 5), c = r(2, 4), ans = (a + b) * c * c; return { q: t(`Tính giá trị biểu thức: (${a} + ${b}) · ${c}² = ?`, `Evaluate: (${a} + ${b}) · ${c}² = ?`), opts: opts(ans, Array.of((a + b) * c * 2, a + b * c * c, ans + c)), ans: String(ans) }; }
      case 'exp': { const b = r(2, 5), e = r(2, 4), ans = Math.pow(b, e); return { q: t(`Tính giá trị lũy thừa: ${b}^${e} = ?`, `Evaluate: ${b}^${e} = ?`), opts: opts(ans, Array.of(b * e, ans + b, Math.max(1, ans - b))), ans: String(ans) }; }
      case 'exp_ops': { const a = r(2, 7), m = r(4, 7), n = r(2, 3), isMul = r(0, 1) === 1, ans = isMul ? `${a}^${m + n}` : `${a}^${m - n}`; return { q: isMul ? t(`Viết kết quả dưới dạng một lũy thừa: ${a}^${m} · ${a}^${n}`, `Write as a single power: ${a}^${m} · ${a}^${n}`) : t(`Viết kết quả dưới dạng một lũy thừa: ${a}^${m} : ${a}^${n}`, `Write as a single power: ${a}^${m} ÷ ${a}^${n}`), opts: sh(Array.of(ans, `${a}^${m * n}`, `${a}^${isMul ? m - n : m + n}`, `${a * 2}^${m}`)), ans }; }
      case 'prime': { const ps = sh(Array.of(2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)), cs = sh(Array.of(4, 6, 8, 9, 10, 12, 14, 15, 21, 25, 27)); if (r(0, 1)) return { q: t('Số nào sau đây là SỐ NGUYÊN TỐ?', 'Which of the following is a PRIME number?'), opts: sh(Array.of(String(ps.at(0)), String(cs.at(0)), String(cs.at(1)), '1')), ans: String(ps.at(0)) }; return { q: t('Số nào sau đây là HỢP SỐ?', 'Which of the following is a COMPOSITE number?'), opts: sh(Array.of(String(cs.at(0)), String(ps.at(0)), String(ps.at(1)), String(ps.at(2)))), ans: String(cs.at(0)) }; }
      case 'prime_f': { const p = pick(Array.of(2, 3, 5)), q = pick(Array.of(7, 11, 13)); if (r(0, 1)) return { q: t(`Phân tích số ${p * p * q} ra thừa số nguyên tố:`, `Prime factorization of ${p * p * q}:`), opts: sh(Array.of(`${p}² · ${q}`, `${p} · ${q}²`, `${p * 2} · ${q}`, `1 · ${p * p * q}`)), ans: `${p}² · ${q}` }; return { q: t(`Phân tích số ${p * q} ra thừa số nguyên tố:`, `Prime factorization of ${p * q}:`), opts: sh(Array.of(`${p} · ${q}`, `${p} · ${q + 2}`, `${p + 1} · ${q}`, `1 · ${p * q}`)), ans: `${p} · ${q}` }; }
      case 'gcf': { const g = r(2, 8), a = g * r(2, 5), b = g * r(2, 5), ans = gcd(a, b); return { q: t(`ƯCLN(${a}, ${b}) bằng:`, `What is GCF(${a}, ${b})?`), opts: opts(ans, Array.of(ans * 2, ans + 1, Math.max(1, ans - 1))), ans: String(ans) }; }
      case 'lcm': { const a = r(3, 9), b = r(4, 10), ans = (a * b) / gcd(a, b); return { q: t(`BCNN(${a}, ${b}) bằng:`, `What is LCM(${a}, ${b})?`), opts: opts(ans, Array.of(a * b + a, ans * 2, gcd(a, b))), ans: String(ans) }; }
      case 'int_cmp': { const m = r(0, 2), a = m === 2 ? -r(2, 20) : -r(1, max), b = m === 2 ? a : (r(0, 1) ? -r(1, max) : r(0, 10)); return { q: t(`So sánh hai số nguyên: ${a} ___ ${b}`, `Compare: ${a} ___ ${b}`), opts: Array.of('<', '>', '='), ans: a < b ? '<' : (a > b ? '>' : '=') }; }
      case 'int_opp': { const n = r(2, max) * (r(0, 1) ? -1 : 1), ans = -n; return { q: t(`Số đối của số nguyên ${n} là:`, `What is the opposite of ${n}?`), opts: opts(ans, Array.of(n, 0, Math.abs(n) + 1)), ans: String(ans) }; }
      case 'int_add_sub': { const a = -r(5, 25), b = r(4, 25), isSub = r(0, 1) === 1, ans = isSub ? a - b : a + b; return { q: t(`Tính: (${a}) ${isSub ? '-' : '+'} ${b} = ?`, `Calculate: (${a}) ${isSub ? '-' : '+'} ${b} = ?`), opts: opts(ans, Array.of(-ans, isSub ? a + b : a - b, ans + 2)), ans: String(ans) }; }
      case 'int_mul_div': { const a = -r(2, 9), b = r(3, 8) * (r(0, 1) ? -1 : 1); if (r(0, 1)) { const ans = a * b; return { q: t(`Tính: (${a}) · (${b}) = ?`, `Multiply: (${a}) · (${b}) = ?`), opts: opts(ans, Array.of(-ans, a + b, ans + a)), ans: String(ans) }; } const prod = a * b; return { q: t(`Tính: (${prod}) : (${a}) = ?`, `Divide: (${prod}) ÷ (${a}) = ?`), opts: opts(b, Array.of(-b, b + 1, b - 2)), ans: String(b) }; }
      case 'eq_simp_frac': { const item = pick(Array.of({a:-2,b:3},{a:-3,b:4},{a:3,b:5},{a:-4,b:7})), k = r(2, 5), ans = `${item.a}/${item.b}`; return { q: t(`Rút gọn phân số ${item.a * k}/${item.b * k} về phân số tối giản (mẫu dương):`, `Simplify ${item.a * k}/${item.b * k} to lowest terms:`), opts: sh(Array.of(ans, `${-item.a}/${item.b}`, `${item.a}/${item.b * k}`, `${item.b}/${item.a}`)), ans }; }
      case 'add_sub_frac': { const d = pick(Array.of(5, 7, 9, 11)), a = -r(1, 4), b = r(2, 6), num = a + b, g = gcd(Math.abs(num), d), ans = num === 0 ? '0' : `${num / g}/${d / g}`; return { q: t(`Tính tổng phân số: (${a}/${d}) + ${b}/${d} = ?`, `Add: (${a}/${d}) + ${b}/${d} = ?`), opts: sh(Array.of(ans, `${-num / g}/${d / g}`, `${Math.abs(a) + b}/${d * 2}`, `${a * b}/${d}`)), ans }; }
      case 'mul_frac': { const a = r(1, 3), b = r(4, 7), c = r(1, 3), d = r(4, 7), g = gcd(a * c, b * d), ans = `${(a * c) / g}/${(b * d) / g}`; return { q: t(`Tính (tối giản): ${a}/${b} · ${c}/${d} = ?`, `Multiply (simplify): ${a}/${b} · ${c}/${d} = ?`), opts: sh(Array.of(ans, `${a + c}/${b + d}`, `${a * d}/${b * c}`, `${(a * c) / g + 1}/${(b * d) / g}`)), ans }; }
      case 'div_frac': { const a = r(1, 3), b = r(4, 7), c = r(2, 3), d = r(5, 8), g = gcd(a * d, b * c), ans = `${(a * d) / g}/${(b * c) / g}`; return { q: t(`Tính (tối giản): ${a}/${b} : ${c}/${d} = ?`, `Divide (simplify): ${a}/${b} ÷ ${c}/${d} = ?`), opts: sh(Array.of(ans, `${a * c}/${b * d}`, `${(b * c) / g}/${(a * d) / g}`, `${a + d}/${b + c}`)), ans }; }
      case 'frac_of_num6': { const d = pick(Array.of(3, 4, 5, 6)), k = r(5, 12), tot = d * k, a = r(2, d - 1), ans = a * k; return { q: t(`Tìm ${a}/${d} của ${tot}:`, `Find ${a}/${d} of ${tot}:`), opts: opts(ans, Array.of(k, tot - ans, Math.round((tot * d) / a))), ans: String(ans) }; }
      case 'num_from_frac6': { const d = pick(Array.of(3, 4, 5)), a = r(2, d - 1), k = r(4, 12), val = a * k, ans = d * k; return { q: t(`Tìm một số biết ${a}/${d} của số đó bằng ${val}:`, `${a}/${d} of a number is ${val}. Find the number:`), opts: opts(ans, Array.of(val, Math.round((val * a) / d), ans + d)), ans: String(ans) }; }
      case 'dec_ops6': { const a = -r(12, 45) / 10, b = r(15, 50) / 10, ans = Number((a + b).toFixed(1)); return { q: t(`Tính số thập phân: (${a}) + ${b} = ?`, `Calculate: (${a}) + ${b} = ?`), opts: opts(ans, Array.of(Number((-ans).toFixed(1)), Number((a - b).toFixed(1)), Number((ans + 1).toFixed(1)))), ans: String(ans) }; }
      case 'dec_round6': { const n = r(12, 45), t1 = r(2, 8), h1 = r(5, 9), ans = `${n}.${t1 + 1}`; return { q: t(`Làm tròn số thập phân ${n}.${t1}${h1} đến hàng phần mười:`, `Round ${n}.${t1}${h1} to the nearest tenth:`), opts: sh(Array.of(ans, `${n}.${t1}`, `${n + 1}.0`, `${n}.${t1}${h1 - 1}`)), ans }; }
      case 'ratio': { const pair = pick(Array.of({x:2,y:3},{x:3,y:4},{x:2,y:5},{x:3,y:5},{x:4,y:7})), k = r(2, 6), a = pair.x * k, b = pair.y * k, ans = `${pair.x} : ${pair.y}`; return { q: t(`Rút gọn tỉ số ${a} : ${b} về tối giản:`, `Simplify the ratio ${a} : ${b}:`), opts: sh(Array.of(ans, `${pair.y} : ${pair.x}`, `${pair.x} : ${b}`, `${a} : ${pair.y}`)), ans }; }
      case 'pct_of': { const item = pick(Array.of({a:15,b:60,p:25},{a:12,b:40,p:30},{a:18,b:45,p:40},{a:36,b:48,p:75},{a:9,b:45,p:20})), ans = `${item.p}%`; return { q: t(`Tỉ số phần trăm của ${item.a} và ${item.b} là:`, `What percentage is ${item.a} of ${item.b}?`), opts: sh(Array.of(ans, `${100 - item.p}%`, `${item.a}%`, `${item.p + 10}%`)), ans }; }
      case 'sale': { const d = pick(Array.of(10, 20, 25, 30)), pr = r(2, 10) * 40, ans = (pr * (100 - d)) / 100; return { q: t(`Một cuốn sách giá niêm yết ${pr} nghìn đồng được giảm giá ${d}%. Giá sau khi giảm là (nghìn đồng):`, `A $${pr} book is ${d}% off. Sale price:`), opts: opts(ans, Array.of((pr * d) / 100, ans + 10, ans - 10)), ans: String(ans) }; }
      case 'tax_tip': { const tx = pick(Array.of(8, 10)), bill = r(2, 8) * 50, ans = bill + (bill * tx) / 100; return { q: t(`Hóa đơn chưa thuế là ${bill} nghìn đồng, cộng thêm ${tx}% thuế VAT. Tổng tiền thanh toán là (nghìn đồng):`, `A $${bill} bill plus ${tx}% VAT tax equals:`), opts: opts(ans, Array.of((bill * tx) / 100, bill - tx, ans + 10)), ans: String(ans) }; }
      case 'distrib_num': { const a = r(13, 39), b = r(25, 75), c = 100 - b, ans = a * 100; return { q: t(`Tính nhanh: ${a} · ${b} + ${a} · ${c} = ?`, `Mental math: ${a} · ${b} + ${a} · ${c} = ?`), opts: opts(ans, Array.of(a * 10, ans + a, a + 100)), ans: String(ans) }; }
      case 'bracket_rule': { const a = r(25, 85), b = r(12, 40), ans = b; return { q: t(`Bỏ dấu ngoặc rồi tính nhanh: (${a} + ${b}) - ${a} = ?`, `Simplify using bracket rules: (${a} + ${b}) - ${a} = ?`), opts: opts(ans, Array.of(-b, 2 * a + b, a - b)), ans: String(ans) }; }
      case 'find_x_add': { const a = r(8, 25), x = -r(3, 18), rhs = x + a; return { q: t(`Tìm số nguyên x biết: x + ${a} = ${rhs}`, `Find integer x: x + ${a} = ${rhs}`), opts: opts(x, Array.of(-x, rhs + a, x - 2)), ans: String(x) }; }
      case 'find_x_mul': { if (r(0, 1)) { const a = -r(2, 7), x = r(3, 9) * (r(0, 1) ? -1 : 1); return { q: t(`Tìm số nguyên x biết: (${a}) · x = ${a * x}`, `Find integer x: (${a}) · x = ${a * x}`), opts: opts(x, Array.of(-x, x + 1, a + x)), ans: String(x) }; } const x = r(2, 5), val = x * x * x; return { q: t(`Tìm số tự nhiên x biết: x³ = ${val}`, `Find natural number x: x³ = ${val}`), opts: opts(x, Array.of(x + 1, Math.round(val / 3), x * x)), ans: String(x) }; }
      case 'reg_poly': { return pick(Array.of({ q: t('Mỗi góc trong của một TAM GIÁC ĐỀU có số đo bằng bao nhiêu độ?', 'Each interior angle of an equilateral triangle measures:'), ans: '60°', opts: Array.of('60°', '90°', '120°', '45°') }, { q: t('Hình LỤC GIÁC ĐỀU được ghép bởi mấy tam giác đều chung đỉnh ở tâm?', 'A regular hexagon can be divided into how many equilateral triangles meeting at its center?'), ans: t('6 tam giác đều', '6 equilateral triangles'), opts: Array.of(t('6 tam giác đều', '6 equilateral triangles'), t('4 tam giác đều', '4 equilateral triangles'), t('8 tam giác đều', '8 equilateral triangles')) }, { q: t('Hình lục giác đều có cạnh bằng 5 cm thì chu vi bằng:', 'Perimeter of a regular hexagon with side 5 cm:'), ans: '30 cm', opts: sh(Array.of('30 cm', '25 cm', '20 cm', '36 cm')) })); }
      case 'quad_props6': { return pick(Array.of({ q: t('Trong HÌNH THOI, hai đường chéo có tính chất đặc biệt nào?', 'In a rhombus, the two diagonals are:'), ans: t('Vuông góc với nhau', 'Perpendicular to each other'), opts: Array.of(t('Vuông góc với nhau', 'Perpendicular to each other'), t('Song song với nhau', 'Parallel to each other'), t('Luôn bằng độ dài cạnh', 'Equal to the side length')) }, { q: t('Trong HÌNH THANG CÂN, hai đường chéo có tính chất gì?', 'In an isosceles trapezoid, the two diagonals are:'), ans: t('Bằng nhau', 'Equal in length'), opts: Array.of(t('Bằng nhau', 'Equal in length'), t('Song song với hai đáy', 'Parallel to the bases'), t('Không cắt nhau', 'Non-intersecting')) })); }
      case 'line_sym': { return pick(Array.of({ q: t('HÌNH VUÔNG có tất cả bao nhiêu trục đối xứng?', 'How many lines of symmetry does a SQUARE have?'), ans: t('4 trục đối xứng', '4 lines of symmetry'), opts: Array.of(t('2 trục đối xứng', '2 lines of symmetry'), t('4 trục đối xứng', '4 lines of symmetry'), t('1 trục đối xứng', '1 line of symmetry'), t('Vô số', 'Infinitely many')) }, { q: t('HÌNH TRÒN có bao nhiêu trục đối xứng?', 'How many lines of symmetry does a CIRCLE have?'), ans: t('Vô số trục đối xứng', 'Infinitely many'), opts: Array.of(t('Vô số trục đối xứng', 'Infinitely many'), t('1 trục đối xứng', '1'), t('2 trục đối xứng', '2'), t('4 trục đối xứng', '4')) }, { q: t('TAM GIÁC ĐỀU có bao nhiêu trục đối xứng?', 'How many lines of symmetry does an equilateral triangle have?'), ans: t('3 trục đối xứng', '3 lines of symmetry'), opts: Array.of(t('3 trục đối xứng', '3 lines of symmetry'), t('1 trục đối xứng', '1'), t('2 trục đối xứng', '2'), t('6 trục đối xứng', '6')) })); }
      case 'point_sym': { return pick(Array.of({ q: t('Hình nào sau đây KHÔNG có tâm đối xứng?', 'Which shape does NOT have point symmetry?'), ans: t('Tam giác đều', 'Equilateral triangle'), opts: sh(Array.of(t('Tam giác đều', 'Equilateral triangle'), t('Hình bình hành', 'Parallelogram'), t('Hình chữ nhật', 'Rectangle'), t('Hình lục giác đều', 'Regular hexagon'))) }, { q: t('Tâm đối xứng của hình bình hành ABCD là điểm nào?', 'What is the center of symmetry of parallelogram ABCD?'), ans: t('Giao điểm của hai đường chéo', 'Intersection of the two diagonals'), opts: Array.of(t('Giao điểm của hai đường chéo', 'Intersection of the two diagonals'), t('Đỉnh A', 'Vertex A'), t('Trung điểm cạnh AB', 'Midpoint of AB')) })); }
      case 'area_para_rhom': { if (r(0, 1)) { const a = r(5, 14), h = r(4, 10), ans = `${a * h} cm²`; return { q: t(`Diện tích hình bình hành có độ dài đáy ${a} cm và chiều cao ${h} cm là:`, `Area of a parallelogram with base ${a} cm and height ${h} cm:`), opts: sh(Array.of(ans, `${(a + h) * 2} cm²`, `${(a * h) / 2} cm²`, `${a + h} cm²`)), ans }; } const d1 = r(3, 9) * 2, d2 = r(4, 10), ans = `${(d1 * d2) / 2} cm²`; return { q: t(`Diện tích hình thoi có độ dài hai đường chéo ${d1} cm và ${d2} cm là:`, `Area of a rhombus with diagonals ${d1} cm and ${d2} cm:`), opts: sh(Array.of(ans, `${d1 * d2} cm²`, `${(d1 + d2) * 2} cm²`, `${d1 + d2} cm²`)), ans }; }
      case 'area_trap': { const a = r(4, 10), b = r(6, 14), h = r(2, 6) * 2, ans = `${((a + b) * h) / 2} cm²`; return { q: t(`Diện tích hình thang cân có hai đáy ${a} cm, ${b} cm và chiều cao ${h} cm là:`, `Area of an isosceles trapezoid with bases ${a} cm, ${b} cm and height ${h} cm:`), opts: sh(Array.of(ans, `${(a + b) * h} cm²`, `${a + b + h} cm²`, `${a * b} cm²`)), ans }; }
      case 'seg_len': { const am = r(3, 12), mb = r(4, 15), ab = am + mb; return { q: t(`Điểm M nằm giữa hai điểm A và B. Biết AB = ${ab} cm và AM = ${am} cm. Độ dài đoạn thẳng MB là (cm):`, `M lies between A and B. Given AB = ${ab} cm and AM = ${am} cm, find MB (cm):`), opts: opts(mb, Array.of(ab + am, Math.abs(am - mb), mb + 2)), ans: String(mb) }; }
      case 'midpoint6': { const half = r(4, 18), ab = half * 2; return { q: t(`I là trung điểm của đoạn thẳng AB dài ${ab} cm. Độ dài đoạn IA bằng (cm):`, `I is the midpoint of segment AB (${ab} cm). Find IA (cm):`), opts: opts(half, Array.of(ab, ab * 2, half + 2)), ans: String(half) }; }
      case 'angle_type6': { const mode = r(0, 3), deg = mode === 0 ? r(15, 85) : (mode === 1 ? 90 : (mode === 2 ? r(95, 175) : 180)), labels = Array.of(t('Góc nhọn', 'Acute angle'), t('Góc vuông', 'Right angle'), t('Góc tù', 'Obtuse angle'), t('Góc bẹt', 'Straight angle')); return { q: t(`Góc có số đo bằng ${deg}° là góc gì?`, `Classify an angle measuring ${deg}°:`), opts: labels, ans: labels.at(mode) }; }
      case 'angle_sum6': { const a = r(25, 65), b = r(30, 75), ans = `${a + b}°`; return { q: t(`Tia Oy nằm giữa hai tia Ox và Oz. Biết ∠xOy = ${a}° và ∠yOz = ${b}°. Số đo ∠xOz bằng:`, `Ray Oy is between Ox and Oz. Given ∠xOy = ${a}° and ∠yOz = ${b}°, find ∠xOz:`), opts: sh(Array.of(ans, `${Math.abs(a - b)}°`, `${180 - a - b}°`, `${a + b + 10}°`)), ans }; }
      case 'bar_chart6': { const starVal = pick(Array.of(5, 10)), stars = r(3, 7), ans = starVal * stars; return { q: t(`Trong biểu đồ tranh, mỗi biểu tượng ⭐ ứng với ${starVal} học sinh Giỏi. Tổ 1 có ${'⭐'.repeat(stars)} thì có bao nhiêu học sinh Giỏi?`, `In a pictograph, each ⭐ = ${starVal} students. How many students do ${stars} stars represent?`), opts: opts(ans, Array.of(stars + starVal, ans + starVal, stars)), ans: String(ans) }; }
      case 'double_bar6': { const g6a = r(15, 28), diff = r(3, 9), bVal = g6a + diff; return { q: t(`Biểu đồ cột kép số cây trồng: Lớp 6A trồng ${g6a} cây hoa, Lớp 6B trồng ${bVal} cây hoa. Cả hai lớp trồng được bao nhiêu cây hoa?`, `Double bar chart: Class 6A planted ${g6a} flowers, Class 6B planted ${bVal}. Total flowers:`), opts: opts(g6a + bVal, Array.of(diff, g6a + bVal + 4, g6a * 2)), ans: String(g6a + bVal) }; }
      case 'outcomes6': { return { q: t('Gieo một con xúc xắc 6 mặt cân đối. Tập hợp tất cả các kết quả có thể xảy ra đối với mặt xuất hiện là:', 'Roll a standard 6-sided die. The set of possible outcomes is:'), opts: Array.of('{1; 2; 3; 4; 5; 6}', '{0; 1; 2; 3; 4; 5}', '{1; 3; 5}', '{2; 4; 6}'), ans: '{1; 2; 3; 4; 5; 6}' }; }
      case 'event_check6': { const n = pick(Array.of(2, 4, 6)); return { q: t('Rút 1 thẻ từ hộp có các thẻ ghi số 1, 2, 3, 4, 5, 6. Kết quả nào làm cho sự kiện "Rút được số CHẴN" xảy ra?', 'Pick a card from 1–6. Which outcome satisfies "Picking an EVEN number"?'), opts: sh(Array.of(String(n), '1', '3', '5')), ans: String(n) }; }
      case 'exp_prob6': { const tot = pick(Array.of(20, 25, 50)), k = r(7, tot - 5), g = gcd(k, tot), ans = `${k / g}/${tot / g}`; return { q: t(`Tung đồng xu ${tot} lần liên tiếp, thấy mặt Ngửa (N) xuất hiện ${k} lần. Xác suất thực nghiệm xuất hiện mặt Ngửa là:`, `Flip a coin ${tot} times and get ${k} Heads. Experimental probability of Heads:`), opts: sh(Array.of(ans, `${(tot - k) / g}/${tot / g}`, `${tot / g}/${k / g}`, '1/2')), ans }; }
      case 'exp_pred6': { const trials = 20, red = pick(Array.of(6, 8, 10)), nextTrials = 100, ans = (red * nextTrials) / trials; return { q: t(`Lấy bóng từ hộp có hoàn lại ${trials} lần thì có ${red} lần được bóng đỏ. Nếu thực hiện ${nextTrials} lần như thế thì dự đoán khoảng bao nhiêu lần được bóng đỏ?`, `In ${trials} draws with replacement, red appeared ${red} times. Predict how many reds in ${nextTrials} draws:`), opts: opts(ans, Array.of(red, nextTrials - ans, ans + 10)), ans: String(ans) }; }
      default: return { q: '2^3 = ?', opts: Array.of('6', '8', '9', '12'), ans: '8' };
    }
  };
})();
