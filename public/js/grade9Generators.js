// public/js/grade9Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE9_TOPICS = [
    { code:'A', title:t('Hệ hai phương trình bậc nhất hai ẩn','Systems of Linear Equations'), skills:[
      {id:'g9-a-1',title:t('Giải hệ phương trình bậc nhất hai ẩn','Solve systems of linear equations'),free:true,type:'sys_solve',max:8},
      {id:'g9-a-2',title:t('Biện luận số nghiệm của hệ phương trình','Number of solutions to a system'),free:false,type:'sys_num_sol',max:6}
    ]},
    { code:'B', title:t('Giải bài toán bằng cách lập hệ phương trình','Systems Word Problems'), skills:[
      {id:'g9-b-1',title:t('Bài toán tìm hai số','Word problems: finding two numbers'),free:false,type:'sys_word_num',max:20},
      {id:'g9-b-2',title:t('Bài toán mua sắm & giá cả thực tế','Word problems: cost & shopping'),free:false,type:'sys_word_cost',max:15}
    ]},
    { code:'C', title:t('Phương trình quy về phương trình bậc nhất','Equations Reducible to Linear'), skills:[
      {id:'g9-c-1',title:t('Phương trình tích (ax + b)(cx + d) = 0','Product equations (ax + b)(cx + d) = 0'),free:true,type:'eq_prod',max:9},
      {id:'g9-c-2',title:t('Phương trình chứa ẩn ở mẫu (ĐKXĐ & Nghiệm)','Rational equations & domain'),free:false,type:'eq_rat',max:10}
    ]},
    { code:'D', title:t('Bất đẳng thức & Bất phương trình bậc nhất một ẩn','Inequalities & Linear Inequalities'), skills:[
      {id:'g9-d-1',title:t('Liên hệ giữa thứ tự và phép cộng, phép nhân','Properties of inequalities'),free:false,type:'ineq_prop',max:12},
      {id:'g9-d-2',title:t('Giải bất phương trình bậc nhất một ẩn','Solve linear inequalities'),free:false,type:'ineq_lin',max:10}
    ]},
    { code:'E', title:t('Căn bậc hai & Căn thức bậc hai','Square Roots & Radicals'), skills:[
      {id:'g9-e-1',title:t('Điều kiện xác định của căn thức √(ax + b)','Domain of radical expressions'),free:false,type:'rad_domain',max:12},
      {id:'g9-e-2',title:t('Hằng đẳng thức √(A²) = |A|','Simplify √(A²) = |A|'),free:false,type:'rad_abs',max:15}
    ]},
    { code:'F', title:t('Biến đổi & Rút gọn biểu thức chứa căn','Simplifying Radical Expressions'), skills:[
      {id:'g9-f-1',title:t('Đưa thừa số ra ngoài dấu căn & Cộng trừ căn đồng dạng','Add & subtract like radicals'),free:false,type:'rad_add',max:7},
      {id:'g9-f-2',title:t('Trục căn thức ở mẫu bằng biểu thức liên hợp','Rationalize the denominator'),free:false,type:'rad_rat',max:10}
    ]},
    { code:'G', title:t('Căn bậc ba','Cube Roots'), skills:[
      {id:'g9-g-1',title:t('Tính giá trị biểu thức căn bậc ba','Evaluate cube root expressions'),free:false,type:'cbrt_eval',max:6},
      {id:'g9-g-2',title:t('Giải phương trình chứa căn bậc ba','Solve cube root equations'),free:false,type:'cbrt_eq',max:5}
    ]},
    { code:'H', title:t('Hàm số bậc hai y = ax² (a ≠ 0)','Quadratic Functions y = ax²'), skills:[
      {id:'g9-h-1',title:t('Tính giá trị & tính đối xứng của Parabol y = ax²','Evaluate y = ax² & symmetry'),free:true,type:'parab_eval',max:6},
      {id:'g9-h-2',title:t('Chiều biến thiên của hàm số y = ax²','Monotonicity of y = ax²'),free:false,type:'parab_prop',max:8}
    ]},
    { code:'I', title:t('Phương trình bậc hai một ẩn','Quadratic Equations'), skills:[
      {id:'g9-i-1',title:t('Tính biệt thức Δ = b² - 4ac','Calculate discriminant Δ'),free:false,type:'quad_delta',max:8},
      {id:'g9-i-2',title:t('Giải phương trình bậc hai ax² + bx + c = 0','Solve quadratic equations'),free:false,type:'quad_solve',max:7}
    ]},
    { code:'J', title:t('Định lý Viète và Ứng dụng','Vieta’s Formulas & Applications'), skills:[
      {id:'g9-j-1',title:t('Tính tổng S = x₁ + x₂ và tích P = x₁·x₂','Sum and product of roots'),free:false,type:'viete_sp',max:10},
      {id:'g9-j-2',title:t('Tính biểu thức đối xứng A = x₁² + x₂²','Symmetric expressions of roots'),free:false,type:'viete_sym',max:6}
    ]},
    { code:'K', title:t('Tương giao Parabol và Đường thẳng','Parabola & Line Intersections'), skills:[
      {id:'g9-k-1',title:t('Tìm tọa độ giao điểm của (P) và (d)','Find intersection points of (P) and (d)'),free:false,type:'parab_line',max:5},
      {id:'g9-k-2',title:t('Điều kiện tiếp xúc của đường thẳng và Parabol','Tangency condition Δ = 0'),free:false,type:'parab_tan',max:6}
    ]},
    { code:'L', title:t('Tỉ số lượng giác của góc nhọn','Trigonometric Ratios'), skills:[
      {id:'g9-l-1',title:t('Tính sin, cos, tan, cot trong tam giác vuông','Find sin, cos, tan, cot in right triangles'),free:true,type:'trig_ratio',max:5},
      {id:'g9-l-2',title:t('Giá trị lượng giác góc đặc biệt (30°, 45°, 60°) & Góc phụ nhau','Special angles & cofunctions'),free:false,type:'trig_spec',max:3}
    ]},
    { code:'M', title:t('Hệ thức cạnh và góc trong tam giác vuông','Solving Right Triangles'), skills:[
      {id:'g9-m-1',title:t('Tính cạnh góc vuông theo cạnh huyền và góc nhọn','Find side lengths using trigonometry'),free:false,type:'solve_rt',max:12},
      {id:'g9-m-2',title:t('Bài toán thực tế: Góc nâng & Chiều cao cột cờ/tháp','Angles of elevation word problems'),free:false,type:'trig_real',max:20}
    ]},
    { code:'N', title:t('Đường tròn, Dây cung & Vị trí tương đối','Circles & Chords'), skills:[
      {id:'g9-n-1',title:t('Khoảng cách từ tâm đến dây cung','Distance from center to chord'),free:false,type:'chord_dist',max:10},
      {id:'g9-n-2',title:t('Vị trí tương đối của đường thẳng và đường tròn','Relative positions of line & circle'),free:false,type:'circ_pos',max:12}
    ]},
    { code:'O', title:t('Tiếp tuyến của đường tròn','Tangents to a Circle'), skills:[
      {id:'g9-o-1',title:t('Tính độ dài đoạn tiếp tuyến kẻ từ điểm ngoài (O)','Length of tangent segments'),free:false,type:'tangent_len',max:5},
      {id:'g9-o-2',title:t('Tính chất hai tiếp tuyến cắt nhau','Intersecting tangents properties'),free:false,type:'two_tangents',max:70}
    ]},
    { code:'P', title:t('Góc ở tâm & Góc nội tiếp','Central & Inscribed Angles'), skills:[
      {id:'g9-p-1',title:t('Liên hệ góc ở tâm, số đo cung và góc nội tiếp','Central angles, arcs & inscribed angles'),free:false,type:'insc_ang',max:80},
      {id:'g9-p-2',title:t('Góc nội tiếp chắn nửa đường tròn (90°)','Inscribed angle in a semicircle'),free:false,type:'semi_circ',max:75}
    ]},
    { code:'Q', title:t('Độ dài cung tròn & Diện tích hình quạt tròn','Arc Length & Sector Area'), skills:[
      {id:'g9-q-1',title:t('Tính độ dài cung tròn n° (l = πRn/180)','Arc length of a sector'),free:false,type:'arc_len',max:12},
      {id:'g9-q-2',title:t('Tính diện tích hình quạt tròn (S = πR²n/360)','Area of circular sectors'),free:false,type:'sector_area',max:12}
    ]},
    { code:'R', title:t('Tứ giác nội tiếp & Đường tròn ngoại tiếp','Inscribed Quadrilaterals & Circumcircles'), skills:[
      {id:'g9-r-1',title:t('Tổng hai góc đối của tứ giác nội tiếp (180°)','Opposite angles of cyclic quadrilaterals'),free:false,type:'cyclic_quad',max:130},
      {id:'g9-r-2',title:t('Bán kính đường tròn ngoại tiếp tam giác vuông','Circumradius of right triangles'),free:false,type:'circum_r',max:10}
    ]},
    { code:'S', title:t('Hình trụ & Hình nón','Cylinders & Cones'), skills:[
      {id:'g9-s-1',title:t('Diện tích toàn phần & Thể tích hình trụ','Surface area & volume of cylinders'),free:false,type:'cyl_9',max:8},
      {id:'g9-s-2',title:t('Đường sinh, diện tích xung quanh & thể tích hình nón','Slant height, area & volume of cones'),free:false,type:'cone_9',max:5}
    ]},
    { code:'T', title:t('Hình cầu (Diện tích mặt cầu & Thể tích)','Spheres'), skills:[
      {id:'g9-t-1',title:t('Diện tích mặt cầu S = 4πR²','Surface area of spheres (S = 4πR²)'),free:true,type:'sph_area',max:10},
      {id:'g9-t-2',title:t('Thể tích hình cầu V = 4/3·πR³','Volume of spheres (V = 4/3·πR³)'),free:false,type:'sph_vol',max:9}
    ]},
    { code:'U', title:t('Thống kê: Tần số & Tần số tương đối ghép nhóm','Grouped Frequency Statistics'), skills:[
      {id:'g9-u-1',title:t('Tính tần số tương đối f = m/N (%)','Calculate relative frequency (%)'),free:false,type:'stat_rel',max:50},
      {id:'g9-u-2',title:t('Giá trị đại diện của nhóm số liệu ghép nhóm','Representative value of grouped intervals'),free:false,type:'stat_grp',max:20}
    ]},
    { code:'V', title:t('Xác suất của biến cố','Probability of Events'), skills:[
      {id:'g9-v-1',title:t('Không gian mẫu & Xác suất biến cố đồng khả năng','Sample space & classical probability'),free:false,type:'prob_9',max:12},
      {id:'g9-v-2',title:t('Bài toán xác suất gieo đồng thời hai xúc xắc','Two-dice classical probability'),free:false,type:'prob_dice9',max:6}
    ]}
  ];

  window.generateGrade9Question = function (type) {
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
      case 'sys_solve': { const x = r(-3, 6) || 2, y = r(1, 6), a = r(2, 4), c1 = a * x + y, c2 = x - y, ans = `(${x}; ${y})`; return { q: t(`Giải hệ phương trình: { ${a}x + y = ${c1} ; x - y = ${c2} }`, `Solve the system: { ${a}x + y = ${c1} ; x - y = ${c2} }`), opts: sh(Array.of(ans, `(${y}; ${x})`, `(${x + 1}; ${y - 1})`, `(${-x}; ${y})`)), ans }; }
      case 'sys_num_sol': { const mode = r(0, 2), a = r(2, 5), b = r(1, 4), c = r(3, 9), o1 = t('Nghiệm duy nhất', 'Unique solution'), o0 = t('Vô nghiệm', 'No solution'), oInf = t('Vô số nghiệm', 'Infinitely many solutions'); if (mode === 0) return { q: t(`Hệ phương trình { ${a}x + ${b}y = ${c} ; ${2 * a}x + ${2 * b}y = ${2 * c + 3} } có bao nhiêu nghiệm?`, `How many solutions does { ${a}x + ${b}y = ${c} ; ${2 * a}x + ${2 * b}y = ${2 * c + 3} } have?`), opts: Array.of(o0, o1, oInf), ans: o0 }; if (mode === 1) return { q: t(`Hệ phương trình { ${a}x - ${b}y = ${c} ; ${2 * a}x - ${2 * b}y = ${2 * c} } có bao nhiêu nghiệm?`, `How many solutions does { ${a}x - ${b}y = ${c} ; ${2 * a}x - ${2 * b}y = ${2 * c} } have?`), opts: Array.of(oInf, o1, o0), ans: oInf }; return { q: t(`Hệ phương trình { ${a}x + ${b}y = ${c} ; x - ${b}y = 1 } có bao nhiêu nghiệm?`, `How many solutions does { ${a}x + ${b}y = ${c} ; x - ${b}y = 1 } have?`), opts: Array.of(o1, o0, oInf), ans: o1 }; }
      case 'sys_word_num': { const x = r(12, 28), y = r(5, x - 3); return { q: t(`Hai số có tổng bằng ${x + y} và hai lần số lớn hơn ba lần số bé là ${2 * x - 3 * y}. Số LỚN là:`, `Two numbers have sum ${x + y}, and twice the larger minus 3 times the smaller is ${2 * x - 3 * y}. Larger number = ?`), opts: opts(x, Array.of(y, x + 2, x - 2)), ans: String(x) }; }
      case 'sys_word_cost': { const pen = r(4, 9), book = r(12, 22), c1 = 2 * book + 3 * pen, c2 = book + 2 * pen; return { q: t(`Mua 2 quyển vở và 3 cây bút hết ${c1} nghìn đồng; mua 1 quyển vở và 2 cây bút hết ${c2} nghìn đồng. Giá 1 quyển vở (nghìn đồng) là:`, `2 notebooks + 3 pens = $${c1}; 1 notebook + 2 pens = $${c2}. Price of 1 notebook = ?`), opts: opts(book, Array.of(pen, book + 2, book - 2)), ans: String(book) }; }
      case 'eq_prod': { const x1 = r(1, 7), x2 = -r(2, 8), ans = t(`x = ${x1} hoặc x = ${x2}`, `x = ${x1} or x = ${x2}`); return { q: t(`Nghiệm của phương trình tích (x - ${x1})(x + ${Math.abs(x2)}) = 0 là:`, `Solve the product equation (x - ${x1})(x + ${Math.abs(x2)}) = 0:`), opts: sh(Array.of(ans, t(`x = -${x1} hoặc x = ${Math.abs(x2)}`, `x = -${x1} or x = ${Math.abs(x2)}`), t(`x = ${x1}`, `x = ${x1}`), t(`x = ${x1} hoặc x = ${Math.abs(x2)}`, `x = ${x1} or x = ${Math.abs(x2)}`))), ans }; }
      case 'eq_rat': { const a = r(1, 6), k = r(2, 5); if (r(0, 1)) { const ans = `x ≠ ${a}`; return { q: t(`Điều kiện xác định (ĐKXĐ) của phương trình 5 / (x - ${a}) = 1 là:`, `Find the domain restriction of 5 / (x - ${a}) = 1:`), opts: sh(Array.of(ans, `x ≠ -${a}`, `x > ${a}`, 'x ≠ 0')), ans }; } const x = a + k; return { q: t(`Giải phương trình chứa ẩn ở mẫu: ${2 * k} / (x - ${a}) = 2`, `Solve the rational equation: ${2 * k} / (x - ${a}) = 2`), opts: opts(x, Array.of(a - k, k, x + 2)), ans: String(x) }; }
      case 'ineq_prop': { const m = r(2, 6), c = r(1, 9); if (r(0, 1)) return { q: t('Cho a < b. Khẳng định nào sau đây ĐÚNG?', 'Given a < b, which inequality is TRUE?'), opts: sh(Array.of(`-${m}a + ${c} > -${m}b + ${c}`, `-${m}a + ${c} < -${m}b + ${c}`, `${m}a > ${m}b`, `a - ${c} > b - ${c}`)), ans: `-${m}a + ${c} > -${m}b + ${c}` }; return { q: t('Cho a > b. Khẳng định nào sau đây ĐÚNG?', 'Given a > b, which inequality is TRUE?'), opts: sh(Array.of(`${m}a - ${c} > ${m}b - ${c}`, `${m}a - ${c} < ${m}b - ${c}`, `-${m}a > -${m}b`, `a + ${c} < b + ${c}`)), ans: `${m}a - ${c} > ${m}b - ${c}` }; }
      case 'ineq_lin': { const a = -r(2, 5), x0 = r(2, 8), b = r(3, 15), rhs = a * x0 + b, pair = pick(Array.of({sIn:'<',sOut:'>'},{sIn:'>',sOut:'<'},{sIn:'≤',sOut:'≥'},{sIn:'≥',sOut:'≤'})), ans = `x ${pair.sOut} ${x0}`; return { q: t(`Giải bất phương trình: ${a}x + ${b} ${pair.sIn} ${rhs}`, `Solve the inequality: ${a}x + ${b} ${pair.sIn} ${rhs}`), opts: sh(Array.of(`x > ${x0}`, `x < ${x0}`, `x ≥ ${x0}`, `x ≤ ${x0}`)), ans }; }
      case 'rad_domain': { const a = r(2, 5), k = r(1, 6), b = a * k; if (r(0, 1)) { const ans = `x ≤ ${k}`; return { q: t(`Điều kiện xác định của căn thức √(${b} - ${a}x) là:`, `Find the domain of √(${b} - ${a}x):`), opts: sh(Array.of(`x ≤ ${k}`, `x ≥ ${k}`, `x < ${k}`, `x ≥ -${k}`)), ans }; } const ans = `x ≥ ${k}`; return { q: t(`Điều kiện xác định của căn thức √(${a}x - ${b}) là:`, `Find the domain of √(${a}x - ${b}):`), opts: sh(Array.of(`x ≥ ${k}`, `x ≤ ${k}`, `x > ${k}`, `x ≥ -${k}`)), ans }; }
      case 'rad_abs': { const n = pick(Array.of(3, 5, 7, 10)); if (r(0, 1)) { const a = r(4, 9), ans = `${a} - √${n}`; return { q: t(`Rút gọn biểu thức: √((√${n} - ${a})²) = ?`, `Simplify: √((√${n} - ${a})²) = ?`), opts: sh(Array.of(ans, `√${n} - ${a}`, `${a} + √${n}`, `${n - a * a}`)), ans }; } const m = -r(4, 15); return { q: t(`Tính giá trị của √((${m})²):`, `Evaluate √((${m})²):`), opts: opts(Math.abs(m), Array.of(m, m * m, 0)), ans: String(Math.abs(m)) }; }
      case 'rad_add': { const rad = pick(Array.of(2, 3, 5)), k1 = r(2, 4), k2 = r(3, 5), k3 = r(1, 2), n1 = k1 * k1 * rad, n2 = k2 * k2 * rad, n3 = k3 * k3 * rad, coeff = k1 + k2 - k3, ans = `${coeff}√${rad}`; return { q: t(`Rút gọn: √${n1} + √${n2} - √${n3} = ?`, `Simplify: √${n1} + √${n2} - √${n3} = ?`), opts: sh(Array.of(ans, `${k1 + k2 + k3}√${rad}`, `√${n1 + n2 - n3}`, `${coeff + 1}√${rad}`)), ans }; }
      case 'rad_rat': { const item = pick(Array.of({a:5,b:2},{a:7,b:3},{a:6,b:2},{a:10,b:6})), diff = item.a - item.b, ans = `√${item.a} + √${item.b}`; return { q: t(`Trục căn thức ở mẫu: ${diff} / (√${item.a} - √${item.b}) = ?`, `Rationalize the denominator: ${diff} / (√${item.a} - √${item.b}) = ?`), opts: sh(Array.of(ans, `√${item.a} - √${item.b}`, `${diff}(√${item.a} - √${item.b})`, `√${diff}`)), ans }; }
      case 'cbrt_eval': { const a = r(2, 5), b = r(1, 4), ans = a - b; return { q: t(`Tính: ∛(${a * a * a}) + ∛(-${b * b * b}) = ?`, `Evaluate: ∛(${a * a * a}) + ∛(-${b * b * b}) = ?`), opts: opts(ans, Array.of(a + b, -ans, ans + 2)), ans: String(ans) }; }
      case 'cbrt_eq': { const k = r(-3, 4) || 2, c = r(1, 5), x = k * k * k + c; return { q: t(`Giải phương trình: ∛(x - ${c}) = ${k}`, `Solve for x: ∛(x - ${c}) = ${k}`), opts: opts(x, Array.of(k * 3 + c, k * k + c, x - 2 * c)), ans: String(x) }; }
      case 'parab_eval': { const a = pick(Array.of(-2, -1, 1, 2, 3)), x = r(2, 5), ans = a * x * x; return { q: t(`Cho Parabol (P): y = ${a === 1 ? '' : (a === -1 ? '-' : a)}x². Tung độ của điểm thuộc (P) có hoành độ x = -${x} là:`, `For parabola y = ${a === 1 ? '' : (a === -1 ? '-' : a)}x², find y when x = -${x}:`), opts: opts(ans, Array.of(-ans, a * 2 * x, ans + a)), ans: String(ans) }; }
      case 'parab_prop': { const aPos = r(0, 1) === 1, a = aPos ? r(2, 6) : -r(2, 6), oPos = t('Đồng biến khi x > 0, nghịch biến khi x < 0', 'Increasing for x > 0, decreasing for x < 0'), oNeg = t('Đồng biến khi x < 0, nghịch biến khi x > 0', 'Increasing for x < 0, decreasing for x > 0'); return { q: t(`Hàm số y = ${a}x² có tính chất biến thiên nào sau đây?`, `Describe the monotonicity of y = ${a}x²:`), opts: Array.of(oPos, oNeg, t('Luôn đồng biến trên ℝ', 'Always increasing on ℝ')), ans: aPos ? oPos : oNeg }; }
      case 'quad_delta': { const b = r(3, 7), c = r(-4, 6), delta = b * b - 4 * c; return { q: t(`Biệt thức Δ = b² - 4ac của phương trình x² - ${b}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)} = 0 bằng:`, `Find the discriminant Δ = b² - 4ac of x² - ${b}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)} = 0:`), opts: opts(delta, Array.of(b * b + 4 * c, -delta, b - 4 * c)), ans: String(delta) }; }
      case 'quad_solve': { const x1 = r(1, 4), x2 = r(x1 + 1, 7), S = x1 + x2, P = x1 * x2, ans = t(`x₁ = ${x1}; x₂ = ${x2}`, `x₁ = ${x1}, x₂ = ${x2}`); return { q: t(`Nghiệm của phương trình bậc hai x² - ${S}x + ${P} = 0 là:`, `Solve the quadratic equation x² - ${S}x + ${P} = 0:`), opts: sh(Array.of(ans, t(`x₁ = -${x1}; x₂ = -${x2}`, `x₁ = -${x1}, x₂ = -${x2}`), t(`x₁ = ${x1 - 1}; x₂ = ${x2 + 1}`, `x₁ = ${x1 - 1}, x₂ = ${x2 + 1}`), t(`x₁ = -${x1}; x₂ = ${x2}`, `x₁ = -${x1}, x₂ = ${x2}`))), ans }; }
      case 'viete_sp': { const x1 = r(-4, 2), x2 = r(3, 7), S = x1 + x2, P = x1 * x2, bTerm = -S >= 0 ? `+ ${-S}x` : `- ${Math.abs(S)}x`, cTerm = P >= 0 ? `+ ${P}` : `- ${Math.abs(P)}`, ans = `S = ${S}; P = ${P}`; return { q: t(`Theo định lý Viète, tổng S và tích P hai nghiệm của x² ${bTerm} ${cTerm} = 0 là:`, `By Vieta’s formulas, find sum S and product P of roots for x² ${bTerm} ${cTerm} = 0:`), opts: sh(Array.of(ans, `S = ${-S}; P = ${P}`, `S = ${S}; P = ${-P}`, `S = ${P}; P = ${S}`)), ans }; }
      case 'viete_sym': { const x1 = r(1, 4), x2 = r(2, 5), S = x1 + x2, P = x1 * x2, ans = S * S - 2 * P; return { q: t(`Gọi x₁, x₂ là hai nghiệm của x² - ${S}x + ${P} = 0. Tính A = x₁² + x₂²:`, `If x₁, x₂ are roots of x² - ${S}x + ${P} = 0, evaluate x₁² + x₂²:`), opts: opts(ans, Array.of(S * S, S * S - P, S * S + 2 * P)), ans: String(ans) }; }
      case 'parab_line': { const x2 = r(2, 4), m = 1 + x2, ans = `(1; 1) & (${x2}; ${x2 * x2})`; return { q: t(`Tọa độ giao điểm của Parabol (P): y = x² và đường thẳng (d): y = ${m}x - ${x2} là:`, `Find the intersections of y = x² and y = ${m}x - ${x2}:`), opts: sh(Array.of(ans, `(-1; 1) & (-${x2}; ${x2 * x2})`, `(1; 1) & (${x2}; ${x2})`, `(0; 0) & (${x2}; ${x2 * x2})`)), ans }; }
      case 'parab_tan': { const k = r(1, 5), b = 2 * k, mVal = -(k * k); return { q: t(`Tìm m để đường thẳng (d): y = ${b}x + m tiếp xúc với Parabol (P): y = x²:`, `Find m so that y = ${b}x + m is tangent to y = x²:`), opts: opts(mVal, Array.of(k * k, -2 * k, 0)), ans: String(mVal) }; }
      case 'trig_ratio': { const tr = pick(Array.of({a:3,b:4,c:5},{a:5,b:12,c:13},{a:6,b:8,c:10},{a:8,b:15,c:17})), fn = r(0, 2); if (fn === 0) { const g = gcd(tr.a, tr.c), ans = `${tr.a / g}/${tr.c / g}`; return { q: t(`Tam giác ABC vuông tại A có AB = ${tr.b}, AC = ${tr.a}, BC = ${tr.c}. Tính sin B:`, `Right ΔABC at A with AB = ${tr.b}, AC = ${tr.a}, BC = ${tr.c}. Find sin B:`), opts: sh(Array.of(ans, `${tr.b / gcd(tr.b, tr.c)}/${tr.c / gcd(tr.b, tr.c)}`, `${tr.a / gcd(tr.a, tr.b)}/${tr.b / gcd(tr.a, tr.b)}`, `${tr.c / g}/${tr.a / g}`)), ans }; } if (fn === 1) { const g = gcd(tr.b, tr.c), ans = `${tr.b / g}/${tr.c / g}`; return { q: t(`Tam giác ABC vuông tại A có AB = ${tr.b}, AC = ${tr.a}, BC = ${tr.c}. Tính cos B:`, `Right ΔABC at A with AB = ${tr.b}, AC = ${tr.a}, BC = ${tr.c}. Find cos B:`), opts: sh(Array.of(ans, `${tr.a / gcd(tr.a, tr.c)}/${tr.c / gcd(tr.a, tr.c)}`, `${tr.a / gcd(tr.a, tr.b)}/${tr.b / gcd(tr.a, tr.b)}`, `${tr.b / gcd(tr.b, tr.a)}/${tr.a / gcd(tr.b, tr.a)}`)), ans }; } const g = gcd(tr.a, tr.b), ans = `${tr.a / g}/${tr.b / g}`; return { q: t(`Tam giác ABC vuông tại A có AB = ${tr.b}, AC = ${tr.a}, BC = ${tr.c}. Tính tan B:`, `Right ΔABC at A with AB = ${tr.b}, AC = ${tr.a}, BC = ${tr.c}. Find tan B:`), opts: sh(Array.of(ans, `${tr.b / g}/${tr.a / g}`, `${tr.a / gcd(tr.a, tr.c)}/${tr.c / gcd(tr.a, tr.c)}`, `${tr.b / gcd(tr.b, tr.c)}/${tr.c / gcd(tr.b, tr.c)}`)), ans }; }
      case 'trig_spec': { return pick(Array.of({ q: t('Giá trị chính xác của sin 30° + cos 60° là:', 'Exact value of sin 30° + cos 60°:'), ans: '1', opts: sh(Array.of('1', '1/2', '√3', '0')) }, { q: t('Giá trị chính xác của tan 45° là:', 'Exact value of tan 45°:'), ans: '1', opts: sh(Array.of('1', '√3', '√3/3', '√2/2')) }, { q: t('Cho hai góc nhọn phụ nhau α + β = 90°. Biết sin α = 3/5, khi đó cos β bằng:', 'Given α + β = 90° and sin α = 3/5, find cos β:'), ans: '3/5', opts: sh(Array.of('3/5', '4/5', '3/4', '5/3')) }, { q: t('Giá trị chính xác của 2·sin 60° là:', 'Exact value of 2·sin 60°:'), ans: '√3', opts: sh(Array.of('√3', '1', '√2', '1/2')) })); }
      case 'solve_rt': { const hyp = r(4, 15) * 2, ans = hyp / 2; return { q: t(`Tam giác ABC vuông tại A có cạnh huyền BC = ${hyp} cm và ∠B = 30°. Độ dài cạnh đối AC là (cm):`, `Right ΔABC at A has hypotenuse BC = ${hyp} cm and ∠B = 30°. Find AC (cm):`), opts: opts(ans, Array.of(hyp, ans * 3, ans + 2)), ans: String(ans) }; }
      case 'trig_real': { const d = r(8, 25), ans = `${d} m`; return { q: t(`Tia nắng mặt trời tạo với mặt đất góc 45°. Một cột cờ có bóng trên mặt đất dài ${d} m thì chiều cao cột cờ là:`, `Sun rays make a 45° angle with the ground. A flagpole casts a ${d} m shadow. Height of flagpole:`), opts: sh(Array.of(ans, `${d * 2} m`, `${d / 2} m`, `${d + 5} m`)), ans }; }
      case 'chord_dist': { const tr = pick(Array.of({d:3,h:4,r:5},{d:6,h:8,r:10},{d:5,h:12,r:13},{d:8,h:15,r:17})), chord = tr.h * 2; return { q: t(`Cho đường tròn (O; ${tr.r} cm) và dây AB = ${chord} cm. Khoảng cách từ tâm O đến dây AB là (cm):`, `In circle (O; ${tr.r} cm), chord AB = ${chord} cm. Distance from center O to chord AB (cm):`), opts: opts(tr.d, Array.of(tr.h, tr.r - tr.d, tr.d + 2)), ans: String(tr.d) }; }
      case 'circ_pos': { const R = r(5, 12), mode = r(0, 2), oCut = t('Cắt nhau (2 điểm chung)', 'Secant (2 common points)'), oTan = t('Tiếp xúc nhau (1 điểm chung)', 'Tangent (1 common point)'), oOut = t('Không giao nhau (0 điểm chung)', 'Exterior (0 common points)'), d = mode === 0 ? R - 2 : (mode === 1 ? R : R + 3); return { q: t(`Đường tròn (O; ${R} cm) và đường thẳng a cách tâm O một khoảng d = ${d} cm. Vị trí tương đối là:`, `Circle radius R = ${R} cm and line at distance d = ${d} cm from O. Relationship:`), opts: Array.of(oCut, oTan, oOut), ans: mode === 0 ? oCut : (mode === 1 ? oTan : oOut) }; }
      case 'tangent_len': { const tr = pick(Array.of({r:3,l:4,oa:5},{r:6,l:8,oa:10},{r:5,l:12,oa:13},{r:9,l:12,oa:15})); return { q: t(`Từ điểm M cách tâm O khoảng OM = ${tr.oa} cm, kẻ tiếp tuyến MA đến đường tròn (O; ${tr.r} cm). Độ dài đoạn tiếp tuyến MA là (cm):`, `From M with OM = ${tr.oa} cm, draw tangent MA to circle (O; ${tr.r} cm). Find MA (cm):`), opts: opts(tr.l, Array.of(tr.oa - tr.r, tr.oa + tr.r, tr.l + 2)), ans: String(tr.l) }; }
      case 'two_tangents': { const angO = r(50, 70) * 2, ans = `${180 - angO}°`; return { q: t(`Từ M ngoài (O) kẻ hai tiếp tuyến MA, MB (A, B là tiếp điểm). Biết ∠AOB = ${angO}°, số đo ∠AMB bằng:`, `Two tangents MA, MB to circle (O) form ∠AOB = ${angO}°. Find ∠AMB:`), opts: sh(Array.of(ans, `${angO}°`, `${angO / 2}°`, `${90 - angO / 2}°`)), ans }; }
      case 'insc_ang': { const insc = r(25, 75); if (r(0, 1)) { const ans = `${insc * 2}°`; return { q: t(`Trong một đường tròn, góc nội tiếp chắn cung AB bằng ${insc}°. Góc ở tâm cùng chắn cung AB bằng:`, `An inscribed angle intercepting arc AB is ${insc}°. Central angle for arc AB = ?`), opts: sh(Array.of(ans, `${insc}°`, `${Math.round(insc / 2)}°`, `${180 - insc}°`)), ans }; } const ans = `${insc}°`; return { q: t(`Trong đường tròn (O), góc ở tâm ∠AOB = ${insc * 2}°. Góc nội tiếp ∠ACB cùng chắn cung nhỏ AB bằng:`, `Central angle ∠AOB = ${insc * 2}°. Inscribed angle ∠ACB intercepting minor arc AB = ?`), opts: sh(Array.of(ans, `${insc * 2}°`, `${180 - insc * 2}°`, `${90 - insc}°`)), ans }; }
      case 'semi_circ': { const bAng = r(25, 65), ans = `${90 - bAng}°`; return { q: t(`Điểm C thuộc đường tròn đường kính AB (C ≠ A, B). Biết ∠ABC = ${bAng}°, số đo ∠BAC là:`, `C lies on a circle with diameter AB. Given ∠ABC = ${bAng}°, find ∠BAC:`), opts: sh(Array.of(ans, `${180 - bAng}°`, `${bAng}°`, '90°')), ans }; }
      case 'arc_len': { const item = pick(Array.of({r:6,d:60},{r:9,d:40},{r:6,d:120},{r:12,d:90},{r:9,d:120})), val = (item.r * item.d) / 180, ans = `${val}π cm`; return { q: t(`Độ dài cung ${item.d}° của đường tròn bán kính R = ${item.r} cm (l = πRn/180) là:`, `Arc length of a ${item.d}° arc in a circle of radius R = ${item.r} cm:`), opts: sh(Array.of(ans, `${val * 2}π cm`, `${(item.r * item.r * item.d) / 360}π cm`, `${item.r}π cm`)), ans }; }
      case 'sector_area': { const item = pick(Array.of({r:6,d:60},{r:6,d:120},{r:4,d:90},{r:6,d:90},{r:12,d:30})), val = (item.r * item.r * item.d) / 360, ans = `${val}π cm²`; return { q: t(`Diện tích hình quạt tròn bán kính R = ${item.r} cm, cung ${item.d}° (S = πR²n/360) là:`, `Area of a circular sector with R = ${item.r} cm and central angle ${item.d}°:`), opts: sh(Array.of(ans, `${val * 2}π cm²`, `${item.r * item.r}π cm²`, `${(item.r * item.d) / 180}π cm²`)), ans }; }
      case 'cyclic_quad': { const a = r(65, 125), ans = `${180 - a}°`; return { q: t(`Tứ giác ABCD nội tiếp đường tròn có ∠A = ${a}°. Số đo góc đối ∠C bằng:`, `Cyclic quadrilateral ABCD has ∠A = ${a}°. Find opposite angle ∠C:`), opts: sh(Array.of(ans, `${a}°`, `${360 - a}°`, `${Math.abs(90 - a)}°`)), ans }; }
      case 'circum_r': { const tr = pick(Array.of({a:6,b:8,c:10},{a:5,b:12,c:13},{a:9,b:12,c:15},{a:8,b:15,c:17})), ans = tr.c / 2; return { q: t(`Tam giác vuông có hai cạnh góc vuông ${tr.a} cm và ${tr.b} cm. Bán kính đường tròn ngoại tiếp R bằng (cm):`, `Right triangle with legs ${tr.a} cm and ${tr.b} cm. Circumradius R (cm) = ?`), opts: opts(ans, Array.of(tr.c, (tr.a + tr.b) / 2, tr.a / 2)), ans: String(ans) }; }
      case 'cyl_9': { const R = r(2, 5), h = r(3, 8); if (r(0, 1)) { const stp = 2 * R * (R + h), ans = `${stp}π cm²`; return { q: t(`Diện tích toàn phần của hình trụ có bán kính đáy R = ${R} cm, chiều cao h = ${h} cm (S_tp = 2πR(R + h)) là:`, `Total surface area of a cylinder with R = ${R} cm and h = ${h} cm:`), opts: sh(Array.of(ans, `${2 * R * h}π cm²`, `${R * R * h}π cm²`, `${R * (R + h)}π cm²`)), ans }; } const vol = R * R * h, ans = `${vol}π cm³`; return { q: t(`Thể tích hình trụ có bán kính đáy R = ${R} cm và chiều cao h = ${h} cm là:`, `Volume of a cylinder with R = ${R} cm and h = ${h} cm:`), opts: sh(Array.of(ans, `${2 * R * h}π cm³`, `${vol * 2}π cm³`, `${2 * R * (R + h)}π cm³`)), ans }; }
      case 'cone_9': { const tr = pick(Array.of({r:3,h:4,l:5},{r:6,h:8,l:10},{r:5,h:12,l:13})); if (r(0, 1)) { const ans = `${tr.r * tr.l}π cm²`; return { q: t(`Hình nón có bán kính đáy R = ${tr.r} cm và chiều cao h = ${tr.h} cm. Diện tích xung quanh (S_xq = πRl) là:`, `Cone with radius R = ${tr.r} cm and height h = ${tr.h} cm. Lateral surface area (πRl) = ?`), opts: sh(Array.of(ans, `${tr.r * tr.h}π cm²`, `${2 * tr.r * tr.l}π cm²`, `${tr.r * tr.r}π cm²`)), ans }; } return { q: t(`Hình nón có bán kính đáy R = ${tr.r} cm và chiều cao h = ${tr.h} cm. Độ dài đường sinh l bằng (cm):`, `Cone with radius R = ${tr.r} cm and height h = ${tr.h} cm. Slant height l (cm) = ?`), opts: opts(tr.l, Array.of(tr.r + tr.h, tr.l + 2, tr.l - 1)), ans: String(tr.l) }; }
      case 'sph_area': { const R = r(2, 9), ans = `${4 * R * R}π cm²`; return { q: t(`Diện tích mặt cầu có bán kính R = ${R} cm (S = 4πR²) là:`, `Surface area of a sphere with radius R = ${R} cm (S = 4πR²):`), opts: sh(Array.of(ans, `${R * R}π cm²`, `${2 * R * R}π cm²`, `${8 * R}π cm²`)), ans }; }
      case 'sph_vol': { const R = pick(Array.of(3, 6, 9)), ans = `${(4 * Math.pow(R, 3)) / 3}π cm³`; return { q: t(`Thể tích hình cầu có bán kính R = ${R} cm (V = 4/3·πR³) là:`, `Volume of a sphere with radius R = ${R} cm (V = 4/3·πR³):`), opts: sh(Array.of(ans, `${4 * R * R}π cm³`, `${Math.pow(R, 3)}π cm³`, `${2 * R * R}π cm³`)), ans }; }
      case 'stat_rel': { const N = pick(Array.of(50, 100)), p = pick(Array.of(16, 20, 24, 30, 36, 40)), m = (N * p) / 100, ans = `${p}%`; return { q: t(`Mẫu số liệu kích thước N = ${N} có một nhóm xuất hiện m = ${m} lần. Tần số tương đối của nhóm đó là:`, `In a sample of size N = ${N}, a group has frequency m = ${m}. Relative frequency = ?`), opts: sh(Array.of(ans, `${m}%`, `${100 - p}%`, `${p + 10}%`)), ans }; }
      case 'stat_grp': { const a = r(2, 8) * 10, w = pick(Array.of(4, 6, 10, 20)), b = a + w, ans = (a + b) / 2; return { q: t(`Trong bảng tần số ghép nhóm, giá trị đại diện của nửa khoảng từ ${a} đến dưới ${b} là:`, `Find the class midpoint of the interval from ${a} up to ${b}:`), opts: opts(ans, Array.of(b - a, a + 1, b - 1)), ans: String(ans) }; }
      case 'prob_9': { const tot = 12, fav = pick(Array.of(3, 4, 6)), g = gcd(fav, tot), ans = `${fav / g}/${tot / g}`, mult = tot / fav; return { q: t(`Chọn ngẫu nhiên 1 thẻ từ 12 thẻ đánh số từ 1 đến 12. Xác suất chọn được thẻ ghi số chia hết cho ${mult} là:`, `Pick 1 card from 1 to 12. Probability of picking a multiple of ${mult}:`), opts: sh(Array.of(ans, '1/12', `${(tot - fav) / g}/${tot / g}`, `1/${fav}`)), ans }; }
      case 'prob_dice9': { return pick(Array.of({ q: t('Gieo đồng thời 2 xúc xắc cân đối. Xác suất để tổng số chấm trên hai mặt bằng 7 là:', 'Roll two fair dice. Probability that the sum of dots equals 7:'), ans: '1/6', opts: sh(Array.of('1/6', '7/36', '1/12', '5/36')) }, { q: t('Gieo đồng thời 2 xúc xắc cân đối. Xác suất để xuất hiện hai mặt có số chấm bằng nhau là:', 'Roll two fair dice. Probability of rolling doubles:'), ans: '1/6', opts: sh(Array.of('1/6', '1/36', '1/12', '1/3')) }, { q: t('Gieo đồng thời 2 xúc xắc cân đối. Xác suất để tổng số chấm bằng 12 là:', 'Roll two fair dice. Probability that the sum equals 12:'), ans: '1/36', opts: sh(Array.of('1/36', '1/6', '1/12', '2/36')) })); }
      default: return { q: 'x² - 5x + 6 = 0', opts: Array.of('x₁ = 2; x₂ = 3', 'x₁ = -2; x₂ = -3', 'x₁ = 1; x₂ = 6', 'Vô nghiệm'), ans: 'x₁ = 2; x₂ = 3' };
    }
  };
})();
