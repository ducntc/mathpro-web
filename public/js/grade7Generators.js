// public/js/grade7Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE7_TOPICS = [
    { code:'A', title:t('Số nguyên & Quy tắc dấu','Integers & Sign Rules'), skills:[
      {id:'g7-a-1',title:t('Nhân & chia số nguyên âm','Multiply & divide negative integers'),free:true,type:'int_mul',max:12},
      {id:'g7-a-2',title:t('Tính giá trị biểu thức số nguyên','Evaluate integer expressions'),free:false,type:'int_expr',max:10}
    ]},
    { code:'B', title:t('Số hữu tỉ','Rational Numbers'), skills:[
      {id:'g7-b-1',title:t('Cộng & trừ số hữu tỉ','Add & subtract rational numbers'),free:true,type:'rat_add',max:10},
      {id:'g7-b-2',title:t('Nhân & chia số hữu tỉ','Multiply & divide rational numbers'),free:false,type:'rat_mul',max:8}
    ]},
    { code:'C', title:t('Số thập phân & So sánh số hữu tỉ','Decimals & Comparing Rationals'), skills:[
      {id:'g7-c-1',title:t('Đổi phân số sang số thập phân','Convert fractions to decimals'),free:false,type:'frac_dec',max:10},
      {id:'g7-c-2',title:t('So sánh hai số hữu tỉ','Compare rational numbers'),free:false,type:'rat_cmp',max:10}
    ]},
    { code:'D', title:t('Tỉ lệ thức & Đại lượng tỉ lệ thuận','Proportions & Direct Variation'), skills:[
      {id:'g7-d-1',title:t('Tìm x trong tỉ lệ thức','Solve proportions'),free:false,type:'prop',max:10},
      {id:'g7-d-2',title:t('Tìm hệ số tỉ lệ thuận k = y/x','Constant of proportionality'),free:false,type:'const_prop',max:12}
    ]},
    { code:'E', title:t('Đại lượng tỉ lệ nghịch','Inverse Variation'), skills:[
      {id:'g7-e-1',title:t('Bài toán thực tế tỉ lệ nghịch','Inverse variation word problems'),free:false,type:'inv_prop',max:12},
      {id:'g7-e-2',title:t('Hệ số tỉ lệ nghịch a = x·y','Find inverse variation constant & values'),free:false,type:'inv_const',max:12}
    ]},
    { code:'F', title:t('Tỉ số phần trăm nâng cao','Percent Change & Error'), skills:[
      {id:'g7-f-1',title:t('Phần trăm tăng / giảm','Percent increase and decrease'),free:false,type:'pct_chg',max:100},
      {id:'g7-f-2',title:t('Tính sai số phần trăm','Percent error'),free:false,type:'pct_err',max:100}
    ]},
    { code:'G', title:t('Toán tài chính (Lãi suất & Giá gốc)','Consumer Math & Simple Interest'), skills:[
      {id:'g7-g-1',title:t('Tính lãi suất đơn I = P·r·t','Simple interest'),free:true,type:'interest',max:10},
      {id:'g7-g-2',title:t('Tìm giá gốc trước khi giảm giá','Find the original price'),free:false,type:'orig_price',max:100}
    ]},
    { code:'H', title:t('Biểu thức đại số tuyến tính','Linear Expressions'), skills:[
      {id:'g7-h-1',title:t('Cộng & trừ biểu thức tuyến tính','Add & subtract linear expressions'),free:false,type:'lin_add',max:15},
      {id:'g7-h-2',title:t('Đặt nhân tử chung biểu thức bậc nhất','Factor linear expressions'),free:false,type:'lin_fac',max:10}
    ]},
    { code:'I', title:t('Phương trình 2 bước','Two-Step Equations'), skills:[
      {id:'g7-i-1',title:t('Giải phương trình ax ± b = c','Solve two-step equations'),free:false,type:'eq2',max:10},
      {id:'g7-i-2',title:t('Giải phương trình a(x ± b) = c','Solve equations with parentheses'),free:false,type:'eq2_p',max:8}
    ]},
    { code:'J', title:t('Bất phương trình 2 bước','Two-Step Inequalities'), skills:[
      {id:'g7-j-1',title:t('Giải bất phương trình bậc nhất','Solve two-step inequalities'),free:false,type:'ineq2',max:10},
      {id:'g7-j-2',title:t('Bất phương trình có hệ số âm (Đổi chiều)','Inequalities with negative coefficients'),free:false,type:'ineq_neg',max:10}
    ]},
    { code:'K', title:t('Đồ thị hàm số y = kx','Proportional Graphs'), skills:[
      {id:'g7-k-1',title:t('Viết phương trình y = kx từ điểm trên đồ thị','Write equation y = kx from a point'),free:false,type:'graph_k',max:10},
      {id:'g7-k-2',title:t('Kiểm tra điểm thuộc đồ thị y = kx','Identify points on y = kx'),free:false,type:'pt_on_line',max:10}
    ]},
    { code:'L', title:t('Quan hệ giữa các góc','Angle Relationships'), skills:[
      {id:'g7-l-1',title:t('Góc kề bù & Góc đối đỉnh','Supplementary & vertical angles'),free:false,type:'supp',max:170},
      {id:'g7-l-2',title:t('Hai góc phụ nhau (tổng 90°)','Complementary angles'),free:false,type:'comp',max:85}
    ]},
    { code:'M', title:t('Tam giác & Bất đẳng thức tam giác','Triangles'), skills:[
      {id:'g7-m-1',title:t('Tìm số đo góc trong tam giác','Find missing angles in triangles'),free:false,type:'tri_ang',max:180},
      {id:'g7-m-2',title:t('Bất đẳng thức tam giác','Triangle inequality theorem'),free:false,type:'tri_ineq',max:15}
    ]},
    { code:'N', title:t('Hai tam giác bằng nhau','Congruent Triangles'), skills:[
      {id:'g7-n-1',title:t('Nhận biết trường hợp bằng nhau (c.c.c, c.g.c, g.c.g)','SSS, SAS, ASA congruence'),free:false,type:'cong',max:3},
      {id:'g7-n-2',title:t('Tìm cạnh và góc tương ứng','Corresponding parts of congruent triangles'),free:false,type:'cong_parts',max:30}
    ]},
    { code:'O', title:t('Đường tròn (Chu vi & Diện tích)','Circles'), skills:[
      {id:'g7-o-1',title:t('Chu vi hình tròn (C = 2πr)','Circumference of circles'),free:false,type:'circ_c',max:10},
      {id:'g7-o-2',title:t('Diện tích hình tròn (S = πr²)','Area of circles'),free:false,type:'circ_s',max:8}
    ]},
    { code:'P', title:t('Hình vẽ theo tỉ lệ','Scale Drawings'), skills:[
      {id:'g7-p-1',title:t('Tính khoảng cách thực tế theo tỉ lệ bản đồ','Scale drawings: word problems'),free:false,type:'scale',max:20},
      {id:'g7-p-2',title:t('Tỉ lệ chu vi & diện tích khi phóng đại','Scale factor and area'),free:false,type:'scale_area',max:5}
    ]},
    { code:'Q', title:t('Hình lăng trụ đứng','Prisms'), skills:[
      {id:'g7-q-1',title:t('Thể tích hình lăng trụ đứng','Volume of prisms'),free:false,type:'prism_v',max:10},
      {id:'g7-q-2',title:t('Diện tích xung quanh lăng trụ đứng','Lateral surface area of prisms'),free:false,type:'prism_sa',max:10}
    ]},
    { code:'R', title:t('Hình chóp & Hình hộp','Pyramids & Rectangular Prisms'), skills:[
      {id:'g7-r-1',title:t('Thể tích hình chóp V = 1/3·S·h','Volume of pyramids'),free:false,type:'pyr_v',max:10},
      {id:'g7-r-2',title:t('Diện tích xung quanh hình hộp chữ nhật','Lateral area of rectangular prisms'),free:false,type:'box_sa',max:10}
    ]},
    { code:'S', title:t('Thống kê & Chọn mẫu','Statistics & Sampling'), skills:[
      {id:'g7-s-1',title:t('Tính giá trị trung bình & trung vị','Mean and median'),free:false,type:'mean',max:30},
      {id:'g7-s-2',title:t('Nhận biết mẫu khảo sát đại diện / thiên lệch','Representative vs. biased samples'),free:false,type:'sample',max:3}
    ]},
    { code:'T', title:t('Xác suất lý thuyết & Thực nghiệm','Probability'), skills:[
      {id:'g7-t-1',title:t('Tính xác suất lý thuyết','Theoretical probability'),free:true,type:'prob',max:10},
      {id:'g7-t-2',title:t('Dự đoán số lần xuất hiện','Make predictions using probability'),free:false,type:'prob_pred',max:100}
    ]},
    { code:'U', title:t('Xác suất biến cố kép','Compound Events'), skills:[
      {id:'g7-u-1',title:t('Không gian mẫu khi tung đồng xu / xúc xắc','Sample spaces of compound events'),free:false,type:'coin_dice',max:6},
      {id:'g7-u-2',title:t('Quy tắc nhân xác suất hai biến cố','Probability of independent events'),free:false,type:'mul_prob',max:6}
    ]},
    { code:'V', title:t('Lũy thừa của số hữu tỉ','Laws of Exponents'), skills:[
      {id:'g7-v-1',title:t('Nhân hai lũy thừa cùng cơ số','Multiplication with exponents'),free:false,type:'exp_mul',max:6},
      {id:'g7-v-2',title:t('Chia hai lũy thừa cùng cơ số','Division with exponents'),free:false,type:'exp_div',max:8}
    ]}
  ];

  window.generateGrade7Question = function (type, max = 20) {
    const r = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
    const sh = a => [...a].sort(() => Math.random() - 0.5);
    const pick = arr => arr[r(0, arr.length - 1)];
    const opts = (ans, cands) => {
      const s = new Set([String(ans)]);
      cands.forEach(c => { if (s.size < 4) s.add(String(c)); });
      let k = 1; while (s.size < 4) s.add(String(k++));
      return sh([...s]);
    };

    switch (type) {
      case 'int_mul': {
        const a = -r(2, max), b = r(2, 9) * (r(0, 1) ? -1 : 1);
        if (r(0, 1)) { const ans = a * b; return { q: t(`Tính: (${a}) × (${b}) = ?`, `Multiply: (${a}) × (${b}) = ?`), opts: opts(ans, [-ans, ans + a, ans - b]), ans: String(ans) }; }
        const prod = a * b; return { q: t(`Tính: (${prod}) : (${a}) = ?`, `Divide: (${prod}) ÷ (${a}) = ?`), opts: opts(b, [-b, b + 1, b - 2]), ans: String(b) };
      }
      case 'int_expr': { const a = -r(2, 6), b = r(2, 7), c = -r(2, 8), ans = a * b - c; return { q: t(`Tính: (${a}) × ${b} - (${c}) = ?`, `Evaluate: (${a}) × ${b} - (${c}) = ?`), opts: opts(ans, [a * b + c, -ans, ans + 3]), ans: String(ans) }; }
      case 'rat_add': { const d = r(3, 9), a = -r(1, d - 1), b = r(1, d + 2), isSub = r(0, 1), num = isSub ? a - b : a + b, ans = `${num}/${d}`; return { q: t(`Tính: (${a}/${d}) ${isSub ? '-' : '+'} (${b}/${d}) = ?`, `Calculate: (${a}/${d}) ${isSub ? '-' : '+'} (${b}/${d}) = ?`), opts: sh([ans, `${-num}/${d}`, `${a + b + 1}/${d}`, `${num}/${d * 2}`]), ans }; }
      case 'rat_mul': { const a = -r(1, 3), b = r(4, 7), c = r(2, 5), d = r(6, 9), isDiv = r(0, 1), ans = isDiv ? `${a * d}/${b * c}` : `${a * c}/${b * d}`; return { q: isDiv ? t(`Tính: (${a}/${b}) : (${c}/${d}) = ?`, `Divide: (${a}/${b}) ÷ (${c}/${d}) = ?`) : t(`Tính: (${a}/${b}) × (${c}/${d}) = ?`, `Multiply: (${a}/${b}) × (${c}/${d}) = ?`), opts: sh([ans, `${-a * c}/${b * d}`, `${-a * d}/${b * c}`, `${a + c}/${b + d}`]), ans }; }
      case 'frac_dec': { const [f, dec, w1, w2] = pick([['3/4','0.75','0.34','0.25'],['2/5','0.4','0.25','0.04'],['3/8','0.375','0.38','0.625'],['7/20','0.35','0.7','0.14'],['1/3','0.(3)','0.3','0.33']]); return { q: t(`Phân số ${f} viết dưới dạng số thập phân là:`, `Write ${f} as a decimal:`), opts: sh([dec, w1, w2, '1.25']), ans: dec }; }
      case 'rat_cmp': {
        const m = r(0, 2), d = r(3, 8), n1 = -r(1, 9), n2 = m === 2 ? n1 : -r(1, 9);
        const ans = n1 < n2 ? '<' : (n1 > n2 ? '>' : '=');
        const left = m === 2 ? `${n1 * 2}/${d * 2}` : `${n1}/${d}`, right = `${n2}/${d}`;
        return { q: t(`So sánh: ${left} ___ ${right}`, `Compare: ${left} ___ ${right}`), opts: ['<', '>', '='], ans };
      }
      case 'prop': { const a = r(2, 6), b = r(3, 8), k = r(2, 5), ans = b * k; return { q: t(`Tìm x trong tỉ lệ thức: ${a}/${b} = ${a * k}/x`, `Solve the proportion: ${a}/${b} = ${a * k}/x`), opts: opts(ans, [a * k, ans + b, ans - 2]), ans: String(ans) }; }
      case 'const_prop': { const k = r(3, 12), x = r(2, 7); return { q: t(`Đại lượng y tỉ lệ thuận với x. Khi x = ${x} thì y = ${k * x}. Hệ số tỉ lệ k là:`, `y varies directly with x. When x = ${x}, y = ${k * x}. Find k:`), opts: opts(k, [k * x, x, k + 2]), ans: String(k) }; }
      case 'inv_prop': { const w1 = pick([2, 3, 4, 6]), d1 = r(3, 8) * 2, w2 = w1 * 2, ans = (w1 * d1) / w2; return { q: t(`${w1} máy cày xong cánh đồng trong ${d1} giờ. Hỏi ${w2} máy (cùng năng suất) cày xong trong mấy giờ?`, `${w1} machines finish a job in ${d1} hours. How many hours for ${w2} machines?`), opts: opts(ans, [d1 * 2, ans + 2, Math.max(1, ans - 1)]), ans: String(ans) }; }
      case 'inv_const': { const x1 = r(2, 6), y1 = r(4, 9), a = x1 * y1; if (r(0, 1)) return { q: t(`Hai đại lượng x và y tỉ lệ nghịch. Biết x = ${x1} thì y = ${y1}. Hệ số tỉ lệ a = x·y là:`, `x and y vary inversely. If x = ${x1} when y = ${y1}, find the constant a = x·y:`), opts: opts(a, [x1 + y1, Math.abs(y1 - x1), a + x1]), ans: String(a) }; return { q: t(`Cho x và y tỉ lệ nghịch theo hệ số a = ${a}. Khi x = ${y1} thì y bằng:`, `x and y vary inversely with x·y = ${a}. Find y when x = ${y1}:`), opts: opts(x1, [y1, a - y1, x1 + 2]), ans: String(x1) }; }
      case 'pct_chg': {
        const base = pick([50, 80, 100, 200]), pct = pick([10, 15, 20, 25, 30]), isInc = r(0, 1) === 1;
        const nextVal = isInc ? base + (base * pct) / 100 : base - (base * pct) / 100, ans = `${pct}%`;
        return { q: isInc ? t(`Giá tăng từ ${base}k lên ${nextVal}k. Tỉ lệ phần trăm tăng là:`, `Value increases from ${base} to ${nextVal}. Percent increase:`) : t(`Giá giảm từ ${base}k xuống ${nextVal}k. Tỉ lệ phần trăm giảm là:`, `Value decreases from ${base} to ${nextVal}. Percent decrease:`), opts: sh([ans, `${Math.abs(nextVal - base) + 5}%`, `${pct + 10}%`, `${pct / 2}%`]), ans };
      }
      case 'pct_err': { const actual = pick([50, 100, 200]), errPct = pick([5, 10, 15, 20]), est = r(0, 1) ? actual + (actual * errPct) / 100 : actual - (actual * errPct) / 100, ans = `${errPct}%`; return { q: t(`Ước lượng là ${est} nhưng thực tế là ${actual}. Sai số phần trăm so với thực tế là:`, `Estimated value is ${est}; actual value is ${actual}. What is the percent error?`), opts: sh([ans, `${Math.abs(actual - est) + 2}%`, `${errPct * 2}%`, `${errPct + 5}%`]), ans }; }
      case 'interest': { const P = pick([1000, 2000, 5000]), rate = pick([4, 5, 6, 8]), yrs = r(2, 5), ans = (P * rate * yrs) / 100; return { q: t(`Gửi ${P}$ với lãi suất đơn ${rate}%/năm trong ${yrs} năm. Tiền lãi nhận được là:`, `$${P} at ${rate}% simple annual interest for ${yrs} years earns how much interest?`), opts: opts(ans, [(P * rate) / 100, P + ans, ans + 50]), ans: String(ans) }; }
      case 'orig_price': { const d = pick([10, 20, 25, 50]), orig = r(2, 8) * 100, sale = (orig * (100 - d)) / 100; return { q: t(`Sau khi giảm giá ${d}%, một chiếc balo còn ${sale}k. Giá gốc ban đầu là (nghìn đồng):`, `After a ${d}% discount, a backpack costs $${sale}. Original price:`), opts: opts(orig, [sale + d, orig + 50, orig - 50]), ans: String(orig) }; }
      case 'lin_add': { const a = r(3, 8), b = r(2, 9), c = r(1, a - 1), d = r(1, 7), isSub = r(0, 1), nx = isSub ? a - c : a + c, nc = isSub ? b - d : b + d, ans = `${nx}x ${nc >= 0 ? '+ ' + nc : '- ' + Math.abs(nc)}`; return { q: t(`Rút gọn: (${a}x + ${b}) ${isSub ? '-' : '+'} (${c}x + ${d})`, `Simplify: (${a}x + ${b}) ${isSub ? '-' : '+'} (${c}x + ${d})`), opts: sh([ans, `${nx}x + ${b + d + 2}`, `${a + c}x - ${Math.abs(b - d) + 1}`, `${a * c}x + ${b}`]), ans }; }
      case 'lin_fac': { const k = r(2, 7), b = r(2, 8), s = r(0, 1) ? '+' : '-', ans = `${k}(x ${s} ${b})`; return { q: t(`Đặt nhân tử chung: ${k}x ${s} ${k * b}`, `Factor completely: ${k}x ${s} ${k * b}`), opts: sh([ans, `${k}(x ${s} ${k * b})`, `${b}(x ${s} ${k})`, `${k}x(1 ${s} ${b})`]), ans }; }
      case 'eq2': { const a = r(2, 6), x = r(-5, 9) || 3, b = r(1, 12), c = a * x + b; return { q: t(`Giải phương trình: ${a}x + ${b} = ${c}`, `Solve for x: ${a}x + ${b} = ${c}`), opts: opts(x, [x + 1, x - 1, c - b]), ans: String(x) }; }
      case 'eq2_p': { const a = r(2, 5), b = r(1, 6), x = r(2, 9), isSub = r(0, 1), c = isSub ? a * (x - b) : a * (x + b); return { q: t(`Giải phương trình: ${a}(x ${isSub ? '-' : '+'} ${b}) = ${c}`, `Solve for x: ${a}(x ${isSub ? '-' : '+'} ${b}) = ${c}`), opts: opts(x, [x + b, x + 1, x - 1]), ans: String(x) }; }
      case 'ineq2': {
        const a = r(2, 5), b = r(1, 9), x = r(2, 8), sign = pick(['>', '<', '≥', '≤']), rhs = a * x + b, ans = `x ${sign} ${x}`;
        return { q: t(`Giải bất phương trình: ${a}x + ${b} ${sign} ${rhs}`, `Solve the inequality: ${a}x + ${b} ${sign} ${rhs}`), opts: sh([`x > ${x}`, `x < ${x}`, `x ≥ ${x}`, `x ≤ ${x}`]), ans };
      }
      case 'ineq_neg': {
        const a = -r(2, 6), x = r(2, 7), [sIn, sOut] = pick([['<', '>'], ['>', '<'], ['≤', '≥'], ['≥', '≤']]), rhs = a * x, ans = `x ${sOut} ${x}`;
        return { q: t(`Giải bất phương trình: ${a}x ${sIn} ${rhs}`, `Solve the inequality: ${a}x ${sIn} ${rhs}`), opts: sh([`x > ${x}`, `x < ${x}`, `x ≥ ${x}`, `x ≤ ${x}`]), ans };
      }
      case 'graph_k': { const k = r(2, 8) * (r(0, 1) ? 1 : -1), x = r(2, 5), ans = `y = ${k}x`; return { q: t(`Đồ thị hàm số tỉ lệ thuận đi qua gốc O và điểm A(${x}; ${k * x}) có phương trình là:`, `Write the equation of the proportional line through (0, 0) and (${x}, ${k * x}):`), opts: sh([ans, `y = ${-k}x`, `y = x + ${k * x - x}`, `y = ${k * x}x`]), ans }; }
      case 'pt_on_line': { const k = r(2, 6), x = r(2, 6), y = k * x, ans = `(${x}, ${y})`; return { q: t(`Điểm nào sau đây thuộc đồ thị hàm số y = ${k}x?`, `Which point lies on the graph of y = ${k}x?`), opts: sh([ans, `(${x}, ${y + 2})`, `(${y}, ${x})`, `(${x + 1}, ${y})`]), ans }; }
      case 'supp': { const a = r(35, 145); if (r(0, 1)) return { q: t(`Hai góc đối đỉnh, biết một góc bằng ${a}°. Góc kia bằng:`, `Two vertical angles: one measures ${a}°. The other measures:`), opts: sh([`${a}°`, `${180 - a}°`, `${Math.abs(90 - a)}°`, '90°']), ans: `${a}°` }; return { q: t(`Hai góc kề bù, biết một góc bằng ${a}°. Góc còn lại bằng:`, `Two supplementary angles: one is ${a}°. The other is:`), opts: sh([`${180 - a}°`, `${a}°`, `${Math.abs(90 - a)}°`, `${190 - a}°`]), ans: `${180 - a}°` }; }
      case 'comp': { const a = r(15, 75), ans = `${90 - a}°`; return { q: t(`Hai góc phụ nhau (tổng 90°), một góc bằng ${a}°. Góc kia bằng:`, `Two complementary angles: one is ${a}°. The other is:`), opts: sh([ans, `${180 - a}°`, `${a}°`, `${100 - a}°`]), ans }; }
      case 'tri_ang': { const a = r(35, 75), b = r(35, 75), ans = `${180 - a - b}°`; return { q: t(`Tam giác ABC có ∠A = ${a}°, ∠B = ${b}°. Số đo ∠C là:`, `In ΔABC, ∠A = ${a}° and ∠B = ${b}°. Find ∠C:`), opts: sh([ans, `${90 - a}°`, `${a + b}°`, `${190 - a - b}°`]), ans }; }
      case 'tri_ineq': { const a = r(4, 9), b = r(5, 9), good = a + b - 2, bad1 = a + b, bad2 = a + b + 3, bad3 = Math.max(1, Math.abs(a - b) - 1), ans = `${a}, ${b}, ${good}`; return { q: t('Bộ ba độ dài nào sau đây CÓ THỂ là ba cạnh của một tam giác?', 'Which set of lengths CAN form a triangle?'), opts: sh([ans, `${a}, ${b}, ${bad1}`, `${a}, ${b}, ${bad2}`, `1, 2, ${a + b}`]), ans }; }
      case 'cong': {
        const sc = r(0, 2), oSSS = t('c.c.c (Cạnh-Cạnh-Cạnh)', 'SSS'), oSAS = t('c.g.c (Cạnh-Góc-Cạnh)', 'SAS'), oASA = t('g.c.g (Góc-Cạnh-Góc)', 'ASA');
        if (sc === 0) return { q: t('Hai tam giác có 3 cặp cạnh tương ứng bằng nhau thì bằng nhau theo trường hợp:', 'Two triangles with 3 pairs of equal sides are congruent by:'), opts: [oSSS, oSAS, oASA], ans: oSSS };
        if (sc === 1) return { q: t('Hai tam giác có 2 cạnh và góc xen giữa bằng nhau thì bằng nhau theo trường hợp:', 'Two triangles with 2 sides and the included angle equal are congruent by:'), opts: [oSAS, oSSS, oASA], ans: oSAS };
        return { q: t('Hai tam giác có 1 cạnh và 2 góc kề cạnh đó bằng nhau thì bằng nhau theo trường hợp:', 'Two triangles with 2 angles and the included side equal are congruent by:'), opts: [oASA, oSAS, oSSS], ans: oASA };
      }
      case 'cong_parts': { const ab = r(5, 14), bc = ab + r(2, 5), ac = ab + r(6, 9); return { q: t(`Cho ΔABC = ΔDEF. Biết AB = ${ab} cm, BC = ${bc} cm, AC = ${ac} cm. Độ dài cạnh EF là (cm):`, `Given ΔABC ≅ ΔDEF with AB = ${ab}, BC = ${bc}, AC = ${ac}. Find EF:`), opts: opts(bc, [ab, ac, ab + bc]), ans: String(bc) }; }
      case 'circ_c': { const rad = r(2, max), ans = (2 * 3.14 * rad).toFixed(2); return { q: t(`Chu vi hình tròn có bán kính r = ${rad} cm (lấy π = 3.14) là:`, `Circumference of a circle with radius r = ${rad} cm (π = 3.14):`), opts: sh([ans, (3.14 * rad).toFixed(2), (3.14 * rad * rad).toFixed(2), (4 * 3.14 * rad).toFixed(2)]), ans }; }
      case 'circ_s': { const rad = r(2, max), ans = (3.14 * rad * rad).toFixed(2); return { q: t(`Diện tích hình tròn có bán kính r = ${rad} cm (lấy π = 3.14) là:`, `Area of a circle with radius r = ${rad} cm (π = 3.14):`), opts: sh([ans, (2 * 3.14 * rad).toFixed(2), (3.14 * rad).toFixed(2), (3.14 * rad * 4).toFixed(2)]), ans }; }
      case 'scale': { const k = r(2, 6) * 10, d = r(2, 9), ans = `${k * d} m`; return { q: t(`Trên bản đồ tỉ lệ 1:${k * 100}, đoạn thẳng dài ${d} cm ứng với độ dài thực tế là:`, `On a 1:${k * 100} map, ${d} cm represents an actual distance of:`), opts: sh([ans, `${k * d * 10} m`, `${d * 10} m`, `${k + d} m`]), ans }; }
      case 'scale_area': { const k = r(2, 5), ans = t(`${k * k} lần`, `${k * k} times`); return { q: t(`Khi phóng đại các cạnh của một hình đa giác lên ${k} lần thì diện tích tăng lên:`, `If side lengths of a figure are multiplied by ${k}, its area becomes:`), opts: sh([ans, t(`${k} lần`, `${k} times`), t(`${k * 2} lần`, `${k * 2} times`), t(`${k * k * k} lần`, `${k * k * k} times`)]), ans }; }
      case 'prism_v': { const s = r(10, 30), h = r(3, 9), ans = `${s * h} cm³`; return { q: t(`Lăng trụ đứng có diện tích đáy ${s} cm² và chiều cao ${h} cm. Thể tích là:`, `Volume of a prism with base area ${s} cm² and height ${h} cm:`), opts: sh([ans, `${s + h} cm³`, `${(s * h) / 2} cm³`, `${2 * s * h} cm³`]), ans }; }
      case 'prism_sa': { const a = r(3, 7), b = r(4, 8), c = r(5, 9), h = r(4, 10), p = a + b + c, ans = `${p * h} cm²`; return { q: t(`Lăng trụ đứng tam giác có 3 cạnh đáy ${a}, ${b}, ${c} cm và chiều cao ${h} cm. Diện tích xung quanh là:`, `Triangular prism with base sides ${a}, ${b}, ${c} cm and height ${h} cm. Lateral surface area:`), opts: sh([ans, `${p + h} cm²`, `${a * b * h} cm²`, `${(p * h) / 2} cm²`]), ans }; }
      case 'pyr_v': { const s = r(3, 10) * 3, h = r(2, 9), ans = `${(s * h) / 3} cm³`; return { q: t(`Hình chóp có diện tích đáy ${s} cm² và chiều cao ${h} cm. Thể tích là:`, `Volume of a pyramid with base area ${s} cm² and height ${h} cm:`), opts: sh([ans, `${s * h} cm³`, `${(s * h) / 2} cm³`, `${s + h} cm³`]), ans }; }
      case 'box_sa': { const a = r(3, 8), b = r(2, 6), h = r(3, 7), ans = `${2 * (a + b) * h} cm²`; return { q: t(`Diện tích xung quanh hình hộp chữ nhật có đáy ${a} cm × ${b} cm, chiều cao ${h} cm là:`, `Lateral area of a rectangular prism with base ${a} cm × ${b} cm and height ${h} cm:`), opts: sh([ans, `${a * b * h} cm²`, `${(a + b) * h} cm²`, `${2 * (a * b + b * h + a * h)} cm²`]), ans }; }
      case 'mean': { const a = r(4, 10), b = r(10, 20), m = r(8, 16), c = 3 * m - a - b; return { q: t(`Trung bình cộng của ba số ${a}, ${b}, ${c} là:`, `What is the mean of ${a}, ${b}, ${c}?`), opts: opts(m, [m + 1, m - 1, a + b + c]), ans: String(m) }; }
      case 'sample': {
        const sc = r(0, 1);
        const good = sc ? t('Chọn ngẫu nhiên 100 học sinh từ danh sách toàn trường', 'Randomly pick 100 students from the school roster') : t('Khảo sát ngẫu nhiên khách hàng ở mọi khung giờ trong tuần', 'Randomly survey customers across all days and hours');
        const bad1 = sc ? t('Chỉ hỏi các bạn trong đội tuyển Toán', 'Only ask students in the Math Club') : t('Chỉ hỏi người quen của nhân viên', 'Only ask friends of the staff');
        const bad2 = sc ? t('Chỉ hỏi học sinh lớp 7A', 'Only ask Class 7A') : t('Chỉ hỏi 3 khách đầu tiên lúc mở cửa', 'Only ask the first 3 morning customers');
        return { q: t('Cách chọn mẫu nào sau đây có tính ĐẠI DIỆN (khách quan) nhất?', 'Which sampling method is the most REPRESENTATIVE (unbiased)?'), opts: sh([good, bad1, bad2]), ans: good };
      }
      case 'prob': { const n = r(1, 4) * 2 + 1; return { q: t(`Rút ngẫu nhiên 1 thẻ từ 10 thẻ đánh số 1–10. Xác suất rút được số ≤ ${n} là:`, `Pick a card from 1–10. What is P(number ≤ ${n})?`), opts: sh([`${n}/10`, `${10 - n}/10`, '1/10', `${n}/20`]), ans: `${n}/10` }; }
      case 'prob_pred': { const tot = r(2, 6) * 30, ans = tot / 6; return { q: t(`Gieo một xúc xắc cân đối ${tot} lần. Dự đoán mặt 6 chấm xuất hiện khoảng bao nhiêu lần?`, `Roll a fair 6-sided die ${tot} times. Best prediction for rolling a 6:`), opts: opts(ans, [tot / 2, tot / 3, ans + 5]), ans: String(ans) }; }
      case 'coin_dice': {
        const m = r(0, 2);
        if (m === 0) return { q: t('Tung 2 đồng xu cân đối. Xác suất để cả 2 đồng xu đều ra mặt ngửa (NN) là:', 'Flip 2 fair coins. What is P(both Heads)?'), opts: sh(['1/4', '1/2', '1/3', '3/4']), ans: '1/4' };
        if (m === 1) return { q: t('Tung 2 đồng xu cân đối. Xác suất có đúng 1 mặt sấp và 1 mặt ngửa là:', 'Flip 2 fair coins. What is P(one Head and one Tail)?'), opts: sh(['1/2', '1/4', '1/3', '2/3']), ans: '1/2' };
        return { q: t('Tung 2 xúc xắc 6 mặt. Không gian mẫu có tất cả bao nhiêu kết quả đồng khả năng?', 'Roll two 6-sided dice. How many total outcomes are in the sample space?'), opts: opts(36, [12, 18, 24]), ans: '36' };
      }
      case 'mul_prob': { const d1 = pick([2, 3, 4]), d2 = pick([3, 5]), ans = `1/${d1 * d2}`; return { q: t(`Biến cố A có xác suất 1/${d1}, biến cố B độc lập có xác suất 1/${d2}. Xác suất cả A và B cùng xảy ra là:`, `Independent events: P(A) = 1/${d1} and P(B) = 1/${d2}. Find P(A and B):`), opts: sh([ans, `2/${d1 + d2}`, `${d1 + d2}/${d1 * d2}`, `1/${d1 + d2}`]), ans }; }
      case 'exp_mul': { const a = r(2, 6), m = r(2, 5), n = r(2, 5); return { q: t(`Viết gọn dưới dạng một lũy thừa: ${a}^${m} × ${a}^${n}`, `Simplify as a single power: ${a}^${m} × ${a}^${n}`), opts: sh([`${a}^${m + n}`, `${a}^${m * n}`, `${a * 2}^${m + n}`, `${a}^${Math.abs(m - n)}`]), ans: `${a}^${m + n}` }; }
      case 'exp_div': { const a = r(2, 6), m = r(5, 9), n = r(2, 4); return { q: t(`Viết gọn dưới dạng một lũy thừa: ${a}^${m} : ${a}^${n}`, `Simplify as a single power: ${a}^${m} ÷ ${a}^${n}`), opts: sh([`${a}^${m - n}`, `${a}^${m + n}`, `${a}^${m * n}`, `1^${m - n}`]), ans: `${a}^${m - n}` }; }
      default: return { q: '(-3) × (-4) = ?', opts: ['-12', '12', '7', '-7'], ans: '12' };
    }
  };
})();
