// public/js/grade8Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE8_TOPICS = [
    { code:'A', title:t('Đơn thức & Đa thức nhiều biến','Monomials & Multivariable Polynomials'), skills:[
      {id:'g8-a-1',title:t('Bậc, hệ số & Thu gọn đơn thức nhiều biến','Degree & simplifying monomials'),free:true,type:'mono_deg',max:10},
      {id:'g8-a-2',title:t('Cộng, trừ đa thức nhiều biến','Add & subtract polynomials'),free:false,type:'poly_add',max:12}
    ]},
    { code:'B', title:t('Phép nhân & Phép chia Đa thức','Multiplying & Dividing Polynomials'), skills:[
      {id:'g8-b-1',title:t('Nhân đơn thức với đa thức & Nhân hai đa thức','Multiply monomials & polynomials'),free:true,type:'poly_mul',max:10},
      {id:'g8-b-2',title:t('Chia đa thức cho đơn thức','Divide polynomials by monomials'),free:false,type:'poly_div',max:10}
    ]},
    { code:'C', title:t('Hằng đẳng thức đáng nhớ (Bậc hai)','Quadratic Algebraic Identities'), skills:[
      {id:'g8-c-1',title:t('Bình phương của một tổng / hiệu (A ± B)²','Square of a binomial (A ± B)²'),free:false,type:'id_sq',max:8},
      {id:'g8-c-2',title:t('Hiệu hai bình phương A² - B² & Tính nhanh','Difference of squares A² - B²'),free:false,type:'id_diff',max:12}
    ]},
    { code:'D', title:t('Hằng đẳng thức đáng nhớ (Bậc ba)','Cubic Algebraic Identities'), skills:[
      {id:'g8-d-1',title:t('Lập phương của một tổng / hiệu (A ± B)³','Cube of a binomial (A ± B)³'),free:false,type:'id_cube',max:5},
      {id:'g8-d-2',title:t('Tổng và Hiệu hai lập phương A³ ± B³','Sum & difference of cubes A³ ± B³'),free:false,type:'id_sum_cube',max:6}
    ]},
    { code:'E', title:t('Phân tích đa thức thành nhân tử','Factoring Polynomials'), skills:[
      {id:'g8-e-1',title:t('Đặt nhân tử chung & Dùng hằng đẳng thức','Factoring with GCF & identities'),free:false,type:'fac_gcf_id',max:10},
      {id:'g8-e-2',title:t('Nhóm hạng tử','Factoring by grouping'),free:false,type:'fac_group',max:8}
    ]},
    { code:'F', title:t('Phân thức đại số & Rút gọn phân thức','Rational Expressions'), skills:[
      {id:'g8-f-1',title:t('Điều kiện xác định của phân thức đại số','Domain of rational expressions'),free:false,type:'rat_dom',max:10},
      {id:'g8-f-2',title:t('Rút gọn phân thức đại số','Simplify rational expressions'),free:false,type:'rat_simp',max:10}
    ]},
    { code:'G', title:t('Các phép toán trên Phân thức đại số','Operations on Rational Expressions'), skills:[
      {id:'g8-g-1',title:t('Cộng và Trừ hai phân thức đại số','Add & subtract rational expressions'),free:true,type:'rat_add_sub',max:8},
      {id:'g8-g-2',title:t('Nhân và Chia hai phân thức đại số','Multiply & divide rational expressions'),free:false,type:'rat_mul_div',max:8}
    ]},
    { code:'H', title:t('Phương trình bậc nhất một ẩn','Linear Equations in One Variable'), skills:[
      {id:'g8-h-1',title:t('Giải phương trình bậc nhất & Ẩn ở hai vế','Solve linear equations'),free:false,type:'eq_both',max:10},
      {id:'g8-h-2',title:t('Biện luận số nghiệm của phương trình','Number of solutions'),free:false,type:'eq_sols',max:8}
    ]},
    { code:'I', title:t('Giải bài toán bằng cách lập phương trình','Word Problems with Linear Equations'), skills:[
      {id:'g8-i-1',title:t('Bài toán chuyển động (Quãng đường – Vận tốc – Thời gian)','Motion word problems'),free:false,type:'eq_word_motion',max:60},
      {id:'g8-i-2',title:t('Bài toán năng suất & kế hoạch sản xuất','Work rate word problems'),free:false,type:'eq_word_work',max:40}
    ]},
    { code:'J', title:t('Hàm số & Mặt phẳng tọa độ Oxy','Functions & Coordinate Plane Oxy'), skills:[
      {id:'g8-j-1',title:t('Tính giá trị của hàm số y = f(x)','Evaluate functions y = f(x)'),free:false,type:'func_eval',max:10},
      {id:'g8-j-2',title:t('Tọa độ điểm M(x; y) & Các góc phần tư trên Oxy','Coordinates & quadrants on Oxy'),free:false,type:'coord_oxy8',max:10}
    ]},
    { code:'K', title:t('Hàm số bậc nhất y = ax + b (a ≠ 0) & Hệ số góc','Linear Functions & Slope'), skills:[
      {id:'g8-k-1',title:t('Hệ số góc & Giao điểm với trục tọa độ','Slope & intercepts of y = ax + b'),free:false,type:'slope_int',max:10},
      {id:'g8-k-2',title:t('Hai đường thẳng song song, cắt nhau','Parallel & intersecting lines'),free:false,type:'par_line',max:10}
    ]},
    { code:'L', title:t('Tứ giác, Hình thang cân & Hình bình hành','Quadrilaterals, Trapezoids & Parallelograms'), skills:[
      {id:'g8-l-1',title:t('Định lý tổng các góc của một tứ giác (360°)','Sum of angles in a quadrilateral'),free:false,type:'quad_ang',max:110},
      {id:'g8-l-2',title:t('Tính chất Hình thang cân & Hình bình hành','Isosceles trapezoids & parallelograms'),free:false,type:'para_prop8',max:120}
    ]},
    { code:'M', title:t('Hình chữ nhật, Hình thoi & Hình vuông','Rectangles, Rhombuses & Squares'), skills:[
      {id:'g8-m-1',title:t('Đường trung tuyến ứng với cạnh huyền & Hình chữ nhật','Rectangles & median to hypotenuse'),free:false,type:'rect_med8',max:20},
      {id:'g8-m-2',title:t('Tính chất Hình thoi & Hình vuông','Properties of rhombuses & squares'),free:false,type:'rhom_sq8',max:20}
    ]},
    { code:'N', title:t('Định lý Pythagore & Ứng dụng','Pythagorean Theorem'), skills:[
      {id:'g8-n-1',title:t('Tính cạnh huyền và cạnh góc vuông bằng Pythagore','Find hypotenuse & leg lengths'),free:false,type:'pyth_calc',max:5},
      {id:'g8-n-2',title:t('Định lý Pythagore đảo (Nhận biết tam giác vuông)','Converse of Pythagorean theorem'),free:false,type:'pyth_conv',max:5}
    ]},
    { code:'O', title:t('Định lý Thalès trong tam giác','Thales’s Theorem in Triangles'), skills:[
      {id:'g8-o-1',title:t('Đoạn thẳng tỉ lệ & Áp dụng định lý Thalès','Proportional segments & Thales theorem'),free:false,type:'thales',max:10},
      {id:'g8-o-2',title:t('Hệ quả của định lý Thalès','Corollary of Thales theorem'),free:false,type:'thales_cor',max:10}
    ]},
    { code:'P', title:t('Đường trung bình & Đường phân giác của tam giác','Midsegments & Angle Bisectors'), skills:[
      {id:'g8-p-1',title:t('Tính chất Đường trung bình của tam giác','Triangle midsegment theorem'),free:false,type:'midseg',max:20},
      {id:'g8-p-2',title:t('Tính chất Đường phân giác của tam giác','Triangle angle bisector theorem'),free:false,type:'bisector8',max:15}
    ]},
    { code:'Q', title:t('Ba trường hợp đồng dạng của hai tam giác','Similar Triangles'), skills:[
      {id:'g8-q-1',title:t('Tỉ số đồng dạng, tỉ số chu vi & Độ dài cạnh','Scale factor, perimeter & side lengths'),free:false,type:'sim_tri',max:10},
      {id:'g8-q-2',title:t('Tỉ số diện tích của hai tam giác đồng dạng (k²)','Area ratio of similar triangles (k²)'),free:false,type:'sim_area8',max:6}
    ]},
    { code:'R', title:t('Tam giác vuông đồng dạng & Đo chiều cao thực tế','Right Similar Triangles & Indirect Measurement'), skills:[
      {id:'g8-r-1',title:t('Các trường hợp đồng dạng của tam giác vuông','Similarity in right triangles'),free:false,type:'sim_rt8',max:10},
      {id:'g8-r-2',title:t('Bài toán thực tế: Đo bóng nắng tìm chiều cao tháp','Shadow measurement word problems'),free:false,type:'shadow_real8',max:15}
    ]},
    { code:'S', title:t('Hình chóp tam giác đều','Regular Triangular Pyramids'), skills:[
      {id:'g8-s-1',title:t('Diện tích xung quanh hình chóp tam giác đều','Lateral surface area of triangular pyramids'),free:false,type:'pyr3_sa',max:10},
      {id:'g8-s-2',title:t('Thể tích hình chóp tam giác đều (V = 1/3·S·h)','Volume of triangular pyramids'),free:false,type:'pyr3_vol',max:10}
    ]},
    { code:'T', title:t('Hình chóp tứ giác đều','Regular Square Pyramids'), skills:[
      {id:'g8-t-1',title:t('Diện tích xung quanh & toàn phần hình chóp tứ giác đều','Surface area of square pyramids'),free:true,type:'pyr4_sa',max:10},
      {id:'g8-t-2',title:t('Thể tích hình chóp tứ giác đều (V = 1/3·a²·h)','Volume of square pyramids'),free:false,type:'pyr4_vol',max:9}
    ]},
    { code:'U', title:t('Phân loại dữ liệu & Lựa chọn Biểu đồ thống kê','Data Classification & Statistical Charts'), skills:[
      {id:'g8-u-1',title:t('Dữ liệu định tính, định lượng (rời rạc, liên tục)','Qualitative & quantitative data'),free:false,type:'data_type8',max:5},
      {id:'g8-u-2',title:t('Lựa chọn Biểu đồ đoạn thẳng, cột kép, quạt tròn','Choose appropriate statistical charts'),free:false,type:'chart_ana8',max:50}
    ]},
    { code:'V', title:t('Xác suất lý thuyết & Xác suất thực nghiệm','Theoretical & Experimental Probability'), skills:[
      {id:'g8-v-1',title:t('Tính xác suất của biến cố ngẫu nhiên bằng tỉ số','Theoretical probability of events'),free:false,type:'prob_th8',max:12},
      {id:'g8-v-2',title:t('Mối liên hệ giữa xác suất thực nghiệm và lý thuyết','Experimental vs. theoretical probability'),free:false,type:'prob_exp8',max:50}
    ]}
  ];

  window.generateGrade8Question = function (type) {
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
      case 'mono_deg': { const c = r(2, 9), m = r(2, 4), n = r(1, 4), deg = m + n + 1; return { q: t(`Bậc của đơn thức -${c}x^${m}y^${n}z là:`, `What is the degree of the monomial -${c}x^${m}y^${n}z?`), opts: opts(deg, Array.of(m + n, m * n, c)), ans: String(deg) }; }
      case 'poly_add': { const a = r(3, 7), b = r(2, 6), c = r(1, a - 1), d = r(1, 5), ans = `${a - c}x²y + ${b + d}xy`; return { q: t(`Thu gọn đa thức: (${a}x²y + ${b}xy) - (${c}x²y - ${d}xy)`, `Simplify: (${a}x²y + ${b}xy) - (${c}x²y - ${d}xy)`), opts: sh(Array.of(ans, `${a - c}x²y + ${Math.abs(b - d)}xy`, `${a + c}x²y + ${b + d}xy`, `${a - c + b + d}x³y²`)), ans }; }
      case 'poly_mul': { const a = r(2, 5), b = r(2, 6), ans = `${a}x² - ${a * b}xy`; return { q: t(`Thực hiện phép nhân: ${a}x(x - ${b}y) = ?`, `Multiply: ${a}x(x - ${b}y) = ?`), opts: sh(Array.of(ans, `${a}x² - ${b}xy`, `${a}x² + ${a * b}xy`, `${a}x - ${a * b}y`)), ans }; }
      case 'poly_div': { const k = r(2, 5), a = k * r(2, 4), b = k * r(1, 3), ans = `${a / k}x² + ${b / k}y`; return { q: t(`Thực hiện phép chia: (${a}x³y + ${b}xy²) : (${k}xy) = ?`, `Divide: (${a}x³y + ${b}xy²) ÷ (${k}xy) = ?`), opts: sh(Array.of(ans, `${a / k}x³ + ${b / k}y²`, `${a - k}x² + ${b - k}y`, `${a / k}x + ${b / k}`)), ans }; }
      case 'id_sq': { const a = r(2, 7), s = r(0, 1) ? '+' : '-', ans = `x² ${s} ${2 * a}x + ${a * a}`; return { q: t(`Khai triển hằng đẳng thức: (x ${s} ${a})² = ?`, `Expand: (x ${s} ${a})² = ?`), opts: sh(Array.of(ans, `x² ${s} ${a * a}`, `x² ${s} ${a}x + ${a * a}`, `x² - ${2 * a}x - ${a * a}`)), ans }; }
      case 'id_diff': { if (r(0, 1)) { const a = r(2, 11), ans = `(x - ${a})(x + ${a})`; return { q: t(`Viết x² - ${a * a} dưới dạng tích:`, `Factor x² - ${a * a}:`), opts: sh(Array.of(ans, `(x - ${a})²`, `(x + ${a})²`, `(x - ${a * a})(x + 1)`)), ans }; } const n = pick(Array.of(52, 63, 74, 85)), m = 100 - n, ans = (n - m) * 100; return { q: t(`Tính nhanh bằng hằng đẳng thức: ${n}² - ${m}² = ?`, `Mental math using difference of squares: ${n}² - ${m}² = ?`), opts: opts(ans, Array.of((n - m) * (n - m), ans + 100, n * 100)), ans: String(ans) }; }
      case 'id_cube': { const a = r(1, 3), s = r(0, 1) ? '+' : '-', ans = s === '+' ? `x³ + ${3 * a}x² + ${3 * a * a}x + ${a * a * a}` : `x³ - ${3 * a}x² + ${3 * a * a}x - ${a * a * a}`; return { q: t(`Khai triển hằng đẳng thức bậc ba: (x ${s} ${a})³ = ?`, `Expand: (x ${s} ${a})³ = ?`), opts: sh(Array.of(ans, `x³ ${s} ${a * a * a}`, `x³ ${s} ${a}x² + ${a * a}x ${s} ${a * a * a}`, `x³ - ${3 * a}x² - ${3 * a * a}x - ${a * a * a}`)), ans }; }
      case 'id_sum_cube': { const a = r(2, 5), isSum = r(0, 1) === 1, ans = isSum ? `(x + ${a})(x² - ${a}x + ${a * a})` : `(x - ${a})(x² + ${a}x + ${a * a})`; return { q: t(`Phân tích đa thức x³ ${isSum ? '+' : '-'} ${a * a * a} thành nhân tử:`, `Factor x³ ${isSum ? '+' : '-'} ${a * a * a}:`), opts: sh(Array.of(ans, isSum ? `(x + ${a})(x² + ${a}x + ${a * a})` : `(x - ${a})(x² - ${a}x + ${a * a})`, `(x ${isSum ? '+' : '-'} ${a})³`, `(x ${isSum ? '+' : '-'} ${a})(x² - ${2 * a}x + ${a * a})`)), ans }; }
      case 'fac_gcf_id': { const k = r(2, 5), a = r(2, 5), ans = `${k}x(x - ${a})(x + ${a})`; return { q: t(`Phân tích đa thức ${k}x³ - ${k * a * a}x thành nhân tử:`, `Factor completely: ${k}x³ - ${k * a * a}x`), opts: sh(Array.of(ans, `${k}x(x - ${a})²`, `${k}(x³ - ${a * a})`, `x(${k}x - ${a})(${k}x + ${a})`)), ans }; }
      case 'fac_group': { const a = r(2, 6), ans = `(x + y)(x - ${a})`; return { q: t(`Phân tích đa thức x² + xy - ${a}x - ${a}y thành nhân tử:`, `Factor by grouping: x² + xy - ${a}x - ${a}y`), opts: sh(Array.of(ans, `(x - y)(x + ${a})`, `(x + y)(x + ${a})`, `x(x + y - ${a})`)), ans }; }
      case 'rat_dom': { const a = r(2, 8), ans = `x ≠ ${a} & x ≠ -${a}`; return { q: t(`Điều kiện xác định của phân thức (x + 1) / (x² - ${a * a}) là:`, `Find the domain restrictions of (x + 1) / (x² - ${a * a}):`), opts: sh(Array.of(ans, `x ≠ ${a}`, `x ≠ ${a * a}`, `x ≠ -1`)), ans }; }
      case 'rat_simp': { const a = r(2, 7), ans = `(x + ${a}) / x`; return { q: t(`Rút gọn phân thức (x² - ${a * a}) / (x² - ${a}x) (với x ≠ 0, x ≠ ${a}):`, `Simplify (x² - ${a * a}) / (x² - ${a}x):`), opts: sh(Array.of(ans, `(x - ${a}) / x`, `x / (x + ${a})`, `${a}`)), ans }; }
      case 'rat_add_sub': { const a = r(2, 6); return { q: t(`Thực hiện phép cộng phân thức: x / (x + ${a}) + ${a} / (x + ${a}) (với x ≠ -${a}):`, `Add: x / (x + ${a}) + ${a} / (x + ${a}):`), opts: sh(Array.of('1', `(x + ${a}) / (2x + ${2 * a})`, `${a}x / (x + ${a})`, '0')), ans: '1' }; }
      case 'rat_mul_div': { const a = r(2, 6), k = r(2, 5), ans = `${k}`; return { q: t(`Rút gọn phép nhân phân thức: (${k}x / (x - ${a})) · ((x - ${a}) / x) (với x ≠ 0, x ≠ ${a}):`, `Multiply: (${k}x / (x - ${a})) · ((x - ${a}) / x):`), opts: sh(Array.of(ans, `${k}x`, `${k} / (x - ${a})`, '1')), ans }; }
      case 'eq_both': { const x = r(2, 9), a = r(4, 8), c = r(1, a - 1), b = r(2, 12), d = (a - c) * x + b; return { q: t(`Giải phương trình bậc nhất: ${a}x + ${b} = ${c}x + ${d}`, `Solve for x: ${a}x + ${b} = ${c}x + ${d}`), opts: opts(x, Array.of(x + 1, x - 1, -x)), ans: String(x) }; }
      case 'eq_sols': { const a = r(2, 7), b = r(1, 9), m = r(0, 2), o1 = t('Nghiệm duy nhất', 'Exactly one solution'), o0 = t('Vô nghiệm', 'No solution'), oInf = t('Vô số nghiệm', 'Infinitely many solutions'); if (m === 0) return { q: t(`Phương trình ${a}x + ${b} = ${a}x + ${b + 3} có số nghiệm là:`, `How many solutions does ${a}x + ${b} = ${a}x + ${b + 3} have?`), opts: Array.of(o0, o1, oInf), ans: o0 }; if (m === 1) return { q: t(`Phương trình ${a}(x + ${b}) = ${a}x + ${a * b} có số nghiệm là:`, `How many solutions does ${a}(x + ${b}) = ${a}x + ${a * b} have?`), opts: Array.of(oInf, o1, o0), ans: oInf }; return { q: t(`Phương trình ${a}x + ${b} = ${a + 1}x - 2 có số nghiệm là:`, `How many solutions does ${a}x + ${b} = ${a + 1}x - 2 have?`), opts: Array.of(o1, o0, oInf), ans: o1 }; }
      case 'eq_word_motion': { const item = pick(Array.of({v1:40,v2:60,s:120},{v1:30,v2:50,s:150},{v1:45,v2:60,s:180})), diffH = item.s / item.v1 - item.s / item.v2; return { q: t(`Đi xe máy từ A đến B với vận tốc ${item.v1} km/h, lúc về đi với vận tốc ${item.v2} km/h nên thời gian về ít hơn thời gian đi là ${diffH} giờ. Quãng đường AB dài (km):`, `Going at ${item.v1} km/h and returning at ${item.v2} km/h saves ${diffH} hours. Find distance AB (km):`), opts: opts(item.s, Array.of(item.s + 30, item.s - 20, item.v1 + item.v2)), ans: String(item.s) }; }
      case 'eq_word_work': { const planPerDay = r(20, 40), days = r(5, 10), tot = planPerDay * days; return { q: t(`Một tổ sản xuất theo kế hoạch mỗi ngày làm ${planPerDay} sản phẩm trong ${days} ngày. Tổng số sản phẩm theo kế hoạch là:`, `A team plans to make ${planPerDay} items/day for ${days} days. Total planned items:`), opts: opts(tot, Array.of(tot + planPerDay, tot - 10, planPerDay + days)), ans: String(tot) }; }
      case 'func_eval': { const a = r(2, 5) * (r(0, 1) ? 1 : -1), b = r(1, 8), x = r(-3, 5) || 2, ans = a * x + b; return { q: t(`Cho hàm số f(x) = ${a}x + ${b}. Tính giá trị f(${x}):`, `Given f(x) = ${a}x + ${b}, evaluate f(${x}):`), opts: opts(ans, Array.of(ans + 2, ans - 2, -ans)), ans: String(ans) }; }
      case 'coord_oxy8': { const qIdx = r(1, 4), ax = r(2, 9), ay = r(2, 9), x = (qIdx === 1 || qIdx === 4) ? ax : -ax, y = (qIdx === 1 || qIdx === 2) ? ay : -ay, labels = Array.of(t('Góc phần tư thứ I', 'Quadrant I'), t('Góc phần tư thứ II', 'Quadrant II'), t('Góc phần tư thứ III', 'Quadrant III'), t('Góc phần tư thứ IV', 'Quadrant IV')); return { q: t(`Trên mặt phẳng tọa độ Oxy, điểm M(${x}; ${y}) thuộc góc phần tư nào?`, `Which quadrant contains point M(${x}, ${y})?`), opts: labels, ans: labels.at(qIdx - 1) }; }
      case 'slope_int': { const a = r(2, 8) * (r(0, 1) ? 1 : -1), b = r(1, 9); if (r(0, 1)) return { q: t(`Hệ số góc của đường thẳng y = ${a}x + ${b} là:`, `Find the slope of the line y = ${a}x + ${b}:`), opts: opts(a, Array.of(b, -a, a + 1)), ans: String(a) }; return { q: t(`Đường thẳng y = ${a}x - ${b} cắt trục tung Oy tại điểm có tung độ bằng:`, `Find the y-intercept of y = ${a}x - ${b}:`), opts: opts(-b, Array.of(b, a, 0)), ans: String(-b) }; }
      case 'par_line': { const a = r(2, 7), b = r(1, 8), ans = `y = ${a}x - ${b + 2}`; return { q: t(`Đường thẳng nào sau đây SONG SONG với đường thẳng y = ${a}x + ${b}?`, `Which line is PARALLEL to y = ${a}x + ${b}?`), opts: sh(Array.of(ans, `y = -${a}x + ${b}`, `y = ${b}x + ${a}`, `y = ${a}x + ${b}`)), ans }; }
      case 'quad_ang': { const a = r(70, 105), b = r(75, 110), c = r(65, 100), ans = `${360 - a - b - c}°`; return { q: t(`Tứ giác ABCD có ∠A = ${a}°, ∠B = ${b}°, ∠C = ${c}°. Số đo góc ∠D bằng:`, `Quadrilateral ABCD has ∠A = ${a}°, ∠B = ${b}°, ∠C = ${c}°. Find ∠D:`), opts: sh(Array.of(ans, `${180 - c}°`, `${360 - a - b}°`, `${370 - a - b - c}°`)), ans }; }
      case 'para_prop8': { const a = r(50, 130), ans = `${180 - a}°`; return { q: t(`Hình bình hành ABCD có ∠A = ${a}°. Số đo góc kề ∠B bằng:`, `Parallelogram ABCD has ∠A = ${a}°. Find consecutive angle ∠B:`), opts: sh(Array.of(ans, `${a}°`, `${360 - a}°`, `${Math.abs(90 - a)}°`)), ans }; }
      case 'rect_med8': { const hyp = r(5, 18) * 2, ans = hyp / 2; return { q: t(`Tam giác ABC vuông tại A có cạnh huyền BC = ${hyp} cm. Độ dài đường trung tuyến AM ứng với cạnh huyền BC là (cm):`, `Right ΔABC at A has hypotenuse BC = ${hyp} cm. Length of median AM to hypotenuse BC (cm):`), opts: opts(ans, Array.of(hyp, hyp * 2, ans + 2)), ans: String(ans) }; }
      case 'rhom_sq8': { const k = r(1, 3), d1 = 6 * k, d2 = 8 * k, perim = 20 * k; return { q: t(`Hình thoi có độ dài hai đường chéo là ${d1} cm và ${d2} cm. Chu vi của hình thoi đó bằng (cm):`, `A rhombus has diagonals ${d1} cm and ${d2} cm. Find its perimeter (cm):`), opts: opts(perim, Array.of(5 * k, d1 + d2, (d1 * d2) / 2)), ans: String(perim) }; }
      case 'pyth_calc': { const tr = pick(Array.of({a:3,b:4,c:5},{a:5,b:12,c:13},{a:6,b:8,c:10},{a:8,b:15,c:17},{a:9,b:12,c:15})); if (r(0, 1)) return { q: t(`Tam giác vuông có hai cạnh góc vuông là ${tr.a} cm và ${tr.b} cm. Độ dài cạnh huyền là (cm):`, `Right triangle with legs ${tr.a} cm and ${tr.b} cm. Hypotenuse = ?`), opts: opts(tr.c, Array.of(tr.a + tr.b, tr.c + 1, tr.c - 1)), ans: String(tr.c) }; return { q: t(`Tam giác vuông có cạnh huyền ${tr.c} cm và một cạnh góc vuông ${tr.b} cm. Cạnh góc vuông còn lại dài (cm):`, `Right triangle with hypotenuse ${tr.c} cm and leg ${tr.b} cm. Other leg = ?`), opts: opts(tr.a, Array.of(tr.c - tr.b, tr.a + 2, tr.a + 1)), ans: String(tr.a) }; }
      case 'pyth_conv': { const rights = sh(Array.of('3 cm, 4 cm, 5 cm', '5 cm, 12 cm, 13 cm', '6 cm, 8 cm, 10 cm', '8 cm, 15 cm, 17 cm')), wrongs = sh(Array.of('4 cm, 5 cm, 6 cm', '5 cm, 6 cm, 9 cm', '3 cm, 4 cm, 6 cm', '7 cm, 8 cm, 12 cm')); return { q: t('Bộ ba độ dài nào sau đây là ba cạnh của một TAM GIÁC VUÔNG?', 'Which set of lengths forms a RIGHT triangle?'), opts: sh(Array.of(rights.at(0), wrongs.at(0), wrongs.at(1), wrongs.at(2))), ans: rights.at(0) }; }
      case 'thales': { const ad = r(2, 5), db = r(2, 5), k = r(2, 4), ae = ad * k, ans = db * k; return { q: t(`Trong ΔABC có DE // BC (D ∈ AB, E ∈ AC). Biết AD = ${ad} cm, DB = ${db} cm, AE = ${ae} cm. Độ dài EC bằng (cm):`, `In ΔABC, DE // BC. Given AD = ${ad}, DB = ${db}, AE = ${ae}. Find EC:`), opts: opts(ans, Array.of(ad + db, ae + db, ans + 2)), ans: String(ans) }; }
      case 'thales_cor': { const ad = r(2, 4), db = r(2, 4), ab = ad + db, de = ad * r(2, 4), bc = (de * ab) / ad; return { q: t(`Trong ΔABC có DE // BC (D ∈ AB, E ∈ AC). Biết AD = ${ad} cm, AB = ${ab} cm và DE = ${de} cm. Độ dài cạnh đáy BC bằng (cm):`, `In ΔABC, DE // BC with AD = ${ad}, AB = ${ab}, DE = ${de}. Find BC:`), opts: opts(bc, Array.of(Math.round((de * db) / ad), de + ab, bc + 2)), ans: String(bc) }; }
      case 'midseg': { const bc = r(4, 15) * 2, ans = bc / 2; return { q: t(`Cho ΔABC có M, N lần lượt là trung điểm của AB và AC. Biết BC = ${bc} cm, độ dài đường trung bình MN là (cm):`, `M, N are midpoints of AB, AC in ΔABC. If BC = ${bc} cm, find MN (cm):`), opts: opts(ans, Array.of(bc, bc * 2, ans + 2)), ans: String(ans) }; }
      case 'bisector8': { const k = r(2, 4), bd = r(2, 5), dc = bd + r(1, 3), ab = bd * k, ac = dc * k; return { q: t(`Trong ΔABC, tia phân giác góc A cắt BC tại D. Biết AB = ${ab} cm, AC = ${ac} cm, BD = ${bd} cm. Độ dài đoạn DC là (cm):`, `Angle bisector AD in ΔABC: AB = ${ab}, AC = ${ac}, BD = ${bd}. Find DC:`), opts: opts(dc, Array.of(bd, ac - ab, dc + 2)), ans: String(dc) }; }
      case 'sim_tri': { const k = r(2, 5), p1 = r(12, 25), ans = p1 * k; return { q: t(`Cho ΔA'B'C' ∽ ΔABC theo tỉ số đồng dạng k = ${k}. Biết chu vi ΔABC là ${p1} cm, chu vi ΔA'B'C' là (cm):`, `ΔA'B'C' ∽ ΔABC with scale factor k = ${k}. Perimeter of ΔABC is ${p1} cm. Perimeter of ΔA'B'C' = ?`), opts: opts(ans, Array.of(p1 * k * k, p1 + k, ans + p1)), ans: String(ans) }; }
      case 'sim_area8': { const k = r(2, 5), ans = k * k; return { q: t(`Hai tam giác đồng dạng theo tỉ số k = ${k} thì tỉ số DIỆN TÍCH của chúng bằng:`, `Two triangles are similar with scale factor k = ${k}. The ratio of their AREAS is:`), opts: opts(ans, Array.of(k, 2 * k, k * k * k)), ans: String(ans) }; }
      case 'sim_rt8': { return pick(Array.of({ q: t('Hai tam giác vuông đồng dạng nếu có thêm điều kiện nào sau đây?', 'Two right triangles are always similar if they have:'), ans: t('Một cặp góc nhọn bằng nhau', 'One pair of equal acute angles'), opts: Array.of(t('Một cặp góc nhọn bằng nhau', 'One pair of equal acute angles'), t('Hai cạnh huyền bằng nhau', 'Equal hypotenuses'), t('Một góc vuông', 'One right angle')) }, { q: t('Đường cao AH của tam giác ABC vuông tại A chia tam giác đó thành hai tam giác nhỏ có tính chất:', 'Altitude AH to hypotenuse BC in right ΔABC forms two smaller triangles that are:'), ans: t('Đôi một đồng dạng với nhau và với ΔABC', 'Mutually similar and similar to ΔABC'), opts: Array.of(t('Đôi một đồng dạng với nhau và với ΔABC', 'Mutually similar and similar to ΔABC'), t('Luôn bằng nhau', 'Always congruent'), t('Không đồng dạng với ΔABC', 'Not similar to ΔABC')) })); }
      case 'shadow_real8': { const poleH = 2, poleS = pick(Array.of(1, 2)), ratio = poleH / poleS, treeS = r(4, 12) * poleS, ans = treeS * ratio; return { q: t(`Cùng một thời điểm, cọc cao ${poleH} m có bóng trên mặt đất dài ${poleS} m; một tòa tháp gần đó có bóng dài ${treeS} m. Chiều cao tòa tháp là (m):`, `A ${poleH} m pole casts a ${poleS} m shadow while a tower casts a ${treeS} m shadow. Tower height (m):`), opts: opts(ans, Array.of(treeS / ratio, treeS + poleH, ans + 2)), ans: String(ans) }; }
      case 'pyr3_sa': { const a = r(4, 10), d = r(5, 12) * 2, sxq = (3 * a * d) / 2; return { q: t(`Hình chóp tam giác đều có cạnh đáy bằng ${a} cm và trung đoạn d = ${d} cm. Diện tích xung quanh S_xq bằng (cm²):`, `Regular triangular pyramid with base edge ${a} cm and slant height ${d} cm. Lateral area (cm²):`), opts: opts(sxq, Array.of(3 * a * d, 2 * a * d, a * d)), ans: String(sxq) }; }
      case 'pyr3_vol': { const sBase = r(4, 12) * 3, h = r(4, 10), ans = (sBase * h) / 3; return { q: t(`Hình chóp tam giác đều có diện tích đáy S = ${sBase} cm² và chiều cao h = ${h} cm. Thể tích hình chóp bằng (cm³):`, `Triangular pyramid with base area ${sBase} cm² and height ${h} cm. Volume (cm³):`), opts: opts(ans, Array.of(sBase * h, (sBase * h) / 2, sBase + h)), ans: String(ans) }; }
      case 'pyr4_sa': { const a = r(4, 10), d = r(5, 12), sxq = 2 * a * d, stp = sxq + a * a; if (r(0, 1)) return { q: t(`Hình chóp tứ giác đều có cạnh đáy a = ${a} cm và trung đoạn d = ${d} cm. Diện tích xung quanh S_xq bằng (cm²):`, `Regular square pyramid with base side ${a} cm and slant height ${d} cm. Lateral surface area (cm²):`), opts: opts(sxq, Array.of(4 * a * d, a * d, stp)), ans: String(sxq) }; return { q: t(`Hình chóp tứ giác đều có cạnh đáy ${a} cm, trung đoạn ${d} cm. Diện tích TOÀN PHẦN của hình chóp là (cm²):`, `Regular square pyramid with base side ${a} cm and slant height ${d} cm. Total surface area (cm²):`), opts: opts(stp, Array.of(sxq, 4 * a * d + a * a, a * a * d)), ans: String(stp) }; }
      case 'pyr4_vol': { const a = pick(Array.of(3, 6, 9)), h = r(4, 10), ans = (a * a * h) / 3; return { q: t(`Hình chóp tứ giác đều có cạnh đáy a = ${a} cm và chiều cao h = ${h} cm. Thể tích V = 1/3·a²·h bằng (cm³):`, `Regular square pyramid with base side ${a} cm and height ${h} cm. Volume (cm³):`), opts: opts(ans, Array.of(a * a * h, (a * h) / 3, 2 * a * h)), ans: String(ans) }; }
      case 'data_type8': { return pick(Array.of({ q: t('Dữ liệu nào sau đây là DỮ LIỆU ĐỊNH TÍNH (không phải là số)?', 'Which of the following is QUALITATIVE (categorical) data?'), ans: t('Môn thể thao yêu thích (Bóng đá, Bơi, Cầu lông)', 'Favorite sport (Soccer, Swimming, Badminton)'), opts: Array.of(t('Môn thể thao yêu thích (Bóng đá, Bơi, Cầu lông)', 'Favorite sport (Soccer, Swimming, Badminton)'), t('Chiều cao của học sinh (cm)', 'Height of students (cm)'), t('Số quyển sách đọc trong tháng', 'Books read per month')) }, { q: t('Dữ liệu "Chiều cao (cm) của các bạn trong tổ" thuộc loại dữ liệu nào?', '"Heights (cm) of students in a group" is what type of data?'), ans: t('Số liệu liên tục (Định lượng)', 'Continuous quantitative data'), opts: Array.of(t('Số liệu liên tục (Định lượng)', 'Continuous quantitative data'), t('Số liệu rời rạc', 'Discrete data'), t('Dữ liệu định tính', 'Qualitative data')) })); }
      case 'chart_ana8': { return pick(Array.of({ q: t('Để biểu diễn sự thay đổi nhiệt độ qua các giờ trong một ngày, loại biểu đồ nào thích hợp nhất?', 'Which chart best shows temperature changes over time throughout a day?'), ans: t('Biểu đồ đoạn thẳng', 'Line graph'), opts: Array.of(t('Biểu đồ đoạn thẳng', 'Line graph'), t('Biểu đồ hình quạt tròn', 'Pie chart'), t('Biểu đồ tranh', 'Pictograph')) }, { q: t('Để biểu diễn cơ cấu tỉ lệ phần trăm (%) các khoản chi tiêu của gia đình trong tháng, biểu đồ phù hợp nhất là:', 'Which chart best represents percentage breakdown (%) of a family budget?'), ans: t('Biểu đồ hình quạt tròn', 'Pie chart'), opts: Array.of(t('Biểu đồ hình quạt tròn', 'Pie chart'), t('Biểu đồ đoạn thẳng', 'Line graph'), t('Biểu đồ cột kép', 'Double bar chart')) })); }
      case 'prob_th8': { const n = 20, primes = 8, g = gcd(primes, n), ans = `${primes / g}/${n / g}`; return { q: t('Chọn ngẫu nhiên 1 số tự nhiên từ 1 đến 20. Xác suất của biến cố "Số được chọn là số nguyên tố" là:', 'Pick a random integer from 1 to 20. Probability that it is PRIME:'), opts: sh(Array.of(ans, '9/20', '1/2', '7/20')), ans }; }
      case 'prob_exp8': { const tot = 200, hits = r(35, 65), g = gcd(hits, tot), ans = `${hits / g}/${tot / g}`; return { q: t(`Trong ${tot} lần gieo xúc xắc, mặt 1 chấm xuất hiện ${hits} lần. Xác suất thực nghiệm của biến cố này là:`, `In ${tot} rolls of a die, face 1 appeared ${hits} times. Experimental probability in simplest form:`), opts: sh(Array.of(ans, '1/6', `${(tot - hits) / g}/${tot / g}`, `${hits}/100`)), ans }; }
      default: return { q: '(x + 3)² = ?', opts: Array.of('x² + 6x + 9', 'x² + 9', 'x² + 3x + 9', 'x² - 6x + 9'), ans: 'x² + 6x + 9' };
    }
  };
})();
