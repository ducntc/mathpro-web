// public/js/grade8Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE8_TOPICS = [
    { code:'A', title:t('Đơn thức & Đa thức nhiều biến','Monomials & Polynomials'), skills:[
      {id:'g8-a-1',title:t('Nhận biết đơn thức & đa thức nhiều biến','Identify monomials & polynomials'),free:true,type:'poly_id',max:5},
      {id:'g8-a-2',title:t('Thu gọn đa thức nhiều biến','Simplify multi-variable polynomials'),free:false,type:'poly_simp',max:10}
    ]},
    { code:'B', title:t('Cộng, trừ, nhân, chia đa thức','Operations on Polynomials'), skills:[
      {id:'g8-b-1',title:t('Nhân đơn thức với đa thức','Multiply monomer by polynomial'),free:true,type:'mul_mono_poly',max:8},
      {id:'g8-b-2',title:t('Chia đa thức cho đơn thức','Divide polynomial by monomer'),free:false,type:'div_poly_mono',max:6}
    ]},
    { code:'C', title:t('Hằng đẳng thức đáng nhớ','Notable Identities'), skills:[
      {id:'g8-c-1',title:t('Hằng đẳng thức bình phương (A ± B)²','Identities (A ± B)²'),free:false,type:'id_sq',max:10},
      {id:'g8-c-2',title:t('Hiệu hai bình phương A² - B²','Difference of squares A² - B²'),free:false,type:'id_diff_sq',max:12}
    ]},
    { code:'D', title:t('Phân tích đa thức thành nhân tử','Factorization of Polynomials'), skills:[
      {id:'g8-d-1',title:t('Đặt nhân tử chung & Nhóm hạng tử','Factor out GCF & Grouping terms'),free:false,type:'fact_common',max:15},
      {id:'g8-d-2',title:t('Phân tích bằng hằng đẳng thức','Factorization using identities'),free:false,type:'fact_id',max:12}
    ]},
    { code:'E', title:t('Phân thức đại số & Tính chất','Algebraic Fractions'), skills:[
      {id:'g8-e-1',title:t('Điều kiện xác định của phân thức A/B','Domain of algebraic fractions'),free:false,type:'frac_domain',max:10},
      {id:'g8-e-2',title:t('Rút gọn phân thức đại số','Simplify algebraic fractions'),free:false,type:'frac_simp',max:12}
    ]},
    { code:'F', title:t('Cộng, trừ phân thức đại số','Add & Subtract Fractions'), skills:[
      {id:'g8-f-1',title:t('Cộng trừ phân thức cùng mẫu số','Add & subtract fractions (like denominators)'),free:false,type:'add_sub_frac_same',max:8},
      {id:'g8-f-2',title:t('Cộng trừ phân thức khác mẫu số','Add & subtract fractions (unlike denominators)'),free:false,type:'add_sub_frac_diff',max:8}
    ]},
    { code:'G', title:t('Nhân, chia phân thức đại số','Multiply & Divide Fractions'), skills:[
      {id:'g8-g-1',title:t('Nhân hai phân thức đại số','Multiply algebraic fractions'),free:false,type:'mul_frac',max:6},
      {id:'g8-g-2',title:t('Chia hai phân thức đại số','Divide algebraic fractions'),free:false,type:'div_frac',max:6}
    ]},
    { code:'H', title:t('Hàm số & Đồ thị','Functions & Graphs'), skills:[
      {id:'g8-h-1',title:t('Tính giá trị hàm số y = f(x)','Evaluate a function y = f(x)'),free:false,type:'func_eval',max:20},
      {id:'g8-h-2',title:t('Tìm tọa độ điểm thuộc đồ thị','Coordinates of points on a graph'),free:false,type:'coord_point',max:10}
    ]},
    { code:'I', title:t('Hàm số bậc nhất y = ax + b','Linear Functions y = ax + b'), skills:[
      {id:'g8-i-1',title:t('Nhận biết hàm số bậc nhất (a ≠ 0)','Identify linear functions'),free:false,type:'lin_id',max:5},
      {id:'g8-i-2',title:t('Hệ số góc của đường thẳng y = ax + b','Slope of a linear function'),free:false,type:'slope',max:12}
    ]},
    { code:'J', title:t('Độ dốc đường thẳng & Tương giao','Slope & Intersections'), skills:[
      {id:'g8-j-1',title:t('Điều kiện hai đường thẳng song song, cắt nhau','Parallel & intersecting lines'),free:false,type:'line_intersect',max:8},
      {id:'g8-j-2',title:t('Tính góc tạo bởi đường thẳng và trục Ox','Angle of line with Ox axis'),free:false,type:'line_angle',max:10}
    ]},
    { code:'K', title:t('Phương trình bậc nhất một ẩn','Linear Equations'), skills:[
      {id:'g8-k-1',title:t('Giải phương trình dạng ax + b = 0','Solve linear equations ax + b = 0'),free:true,type:'eq_solve',max:40},
      {id:'g8-k-2',title:t('Phương trình đưa về dạng bậc nhất một ẩn','Equations reducible to linear form'),free:false,type:'eq_reduce',max:30}
    ]},
    { code:'L', title:t('Ứng dụng phương trình bậc nhất','Applications of Linear Equations'), skills:[
      {id:'g8-l-1',title:t('Giải bài toán bằng cách lập phương trình (chuyển động)','Word problems: motion'),free:false,type:'word_motion',max:120},
      {id:'g8-l-2',title:t('Giải bài toán bằng cách lập phương trình (năng suất)','Word problems: productivity'),free:false,type:'word_work',max:100}
    ]},
    { code:'M', title:t('Hình chóp tam giác đều & tứ giác đều','Pyramids'), skills:[
      {id:'g8-m-1',title:t('Diện tích xung quanh hình chóp đều','Lateral area of pyramids'),free:false,type:'pyr_sa',max:15},
      {id:'g8-m-2',title:t('Thể tích hình chóp tam giác đều, tứ giác đều','Volume of regular pyramids'),free:false,type:'pyr_vol',max:12}
    ]},
    { code:'N', title:t('Định lý Pythagore','Pythagorean Theorem'), skills:[
      {id:'g8-n-1',title:t('Tính cạnh huyền tam giác vuông','Calculate the hypotenuse'),free:true,type:'pyth_c',max:20},
      {id:'g8-n-2',title:t('Tính một cạnh góc vuông tam giác vuông','Calculate a leg of a right triangle'),free:false,type:'pyth_a',max:15}
    ]},
    { code:'O', title:t('Tứ giác đặc biệt','Special Quadrilaterals'), skills:[
      {id:'g8-o-1',title:t('Tính chất & Góc hình thang, hình thang cân','Properties of trapezoids'),free:false,type:'trap_ang',max:180},
      {id:'g8-o-2',title:t('Nhận biết hình bình hành, chữ nhật, thoi, vuông','Identify quadrilaterals'),free:false,type:'quad_id',max:5}
    ]},
    { code:'P', title:t('Định lý Thales trong tam giác','Thales’s Theorem'), skills:[
      {id:'g8-p-1',title:t('Tính độ dài đoạn thẳng bằng định lý Thales','Segment length using Thales’s Theorem'),free:false,type:'thales_calc',max:30},
      {id:'g8-p-2',title:t('Tính chất đường phân giác trong tam giác','Angle bisector theorem in triangles'),free:false,type:'bisector_calc',max:15}
    ]},
    { code:'Q', title:t('Tam giác đồng dạng','Similar Triangles'), skills:[
      {id:'g8-q-1',title:t('Nhận biết & Viết tỉ số đồng dạng tam giác','Similarity ratio of triangles'),free:false,type:'sim_ratio',max:10},
      {id:'g8-q-2',title:t('Tính cạnh bằng hai tam giác đồng dạng','Find side length using similarity'),free:false,type:'sim_calc',max:24}
    ]},
    { code:'R', title:t('Số thực & Căn thức bậc hai','Real Numbers & Square Roots'), skills:[
      {id:'g8-r-1',title:t('Khái niệm số vô tỉ & Số thực ℝ','Irrational & Real numbers'),free:false,type:'real_id',max:100},
      {id:'g8-r-2',title:t('Tính căn bậc hai số học của số chính phương','Arithmetic square roots'),free:false,type:'sqrt_eval',max:144}
    ]},
    { code:'S', title:t('Thu thập & Biểu diễn dữ liệu','Data Representation'), skills:[
      {id:'g8-s-1',title:t('Đọc dữ liệu từ biểu đồ hình quạt tròn','Read pie charts'),free:false,type:'pie_chart',max:100},
      {id:'g8-s-2',title:t('Đọc dữ liệu từ biểu đồ đoạn thẳng','Read line graphs'),free:false,type:'line_graph',max:150}
    ]},
    { code:'T', title:t('Phép thử ngẫu nhiên & Xác suất','Probability'), skills:[
      {id:'g8-t-1',title:t('Xác suất thực nghiệm của biến cố ngẫu nhiên','Experimental probability of events'),free:true,type:'prob_exp',max:100},
      {id:'g8-t-2',title:t('Xác suất lý thuyết trong trò chơi xúc xắc, thẻ bài','Theoretical probability'),free:false,type:'prob_theory',max:36}
    ]},
    { code:'U', title:t('Khoảng cách trong mặt phẳng tọa độ','Coordinates & Distance'), skills:[
      {id:'g8-u-1',title:t('Tìm tọa độ trung điểm đoạn thẳng','Find midpoint coordinates'),free:false,type:'coord_mid',max:10},
      {id:'g8-u-2',title:t('Tính khoảng cách giữa hai điểm (Pythagore tọa độ)','Distance between two points'),free:false,type:'coord_pyth',max:20}
    ]},
    { code:'V', title:t('Hình đồng dạng thực tế','Similarity in Practice'), skills:[
      {id:'g8-v-1',title:t('Tính chiều cao cây / tòa nhà từ bóng bóng trên đất','Shadow/mirror height calculation'),free:false,type:'sim_real',max:50},
      {id:'g8-v-2',title:t('Tỉ số diện tích hai tam giác đồng dạng','Ratio of areas of similar triangles'),free:false,type:'sim_area',max:20}
    ]}
  ];

  window.generateGrade8Question = function (type, max = 10) {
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
      case 'poly_id': {
        const o1 = '2x²y + 3xy²', o2 = '3x/y', o3 = 'x + 1/x';
        return { q: t('Biểu thức nào sau đây là một ĐA THỨC nhiều biến?', 'Which of the following is a multi-variable POLYNOMIAL?'), opts: sh([o1, o2, o3, '√(xy)']), ans: o1 };
      }
      case 'poly_simp': {
        const a = r(2, 5), b = r(3, 6);
        const ans = `${a + b}x²y`;
        return { q: t(`Thu gọn đa thức: ${a}x²y + ${b}x²y = ?`, `Simplify: ${a}x²y + ${b}x²y = ?`), opts: opts(ans, [`${a*b}x²y`, `${a+b}xy²`, `${a+b}x²y²`]), ans };
      }
      case 'mul_mono_poly': {
        const a = r(2, 4), b = r(2, 5);
        const ans = `${a*b}x³ - ${a}x²`;
        return { q: t(`Tính tích: ${a}x² · (${b}x - 1) = ?`, `Multiply: ${a}x² · (${b}x - 1) = ?`), opts: sh([ans, `${a*b}x³ - 1`, `${a*b}x² - ${a}x`, `${a*b}x³ + ${a}x²`]), ans };
      }
      case 'div_poly_mono': {
        const a = r(2, 4) * 2;
        const ans = `${a/2}x + 2`;
        return { q: t(`Tính thương: (${a}x²y + 4xy) : (2xy) = ?`, `Divide: (${a}x²y + 4xy) : (2xy) = ?`), opts: sh([ans, `${a/2}x + 2y`, `${a}x + 4`, `${a/2}x² + 2`]), ans };
      }
      case 'id_sq': {
        const a = r(2, 5);
        const ans = `x² + ${2*a}x + ${a*a}`;
        return { q: t(`Khai triển hằng đẳng thức (x + ${a})²:`, `Expand (x + ${a})²:`), opts: sh([ans, `x² + ${a*a}`, `x² + ${a}x + ${a*a}`, `x² + ${2*a}x + ${2*a}`]), ans };
      }
      case 'id_diff_sq': {
        const a = r(2, 6);
        const ans = `(x - ${a})(x + ${a})`;
        return { q: t(`Phân tích hằng đẳng thức x² - ${a*a} thành nhân tử:`, `Factor x² - ${a*a}:`), opts: sh([ans, `(x - ${a})²`, `(x + ${a})²`, `(x - ${a*a})(x + 1)`]), ans };
      }
      case 'fact_common': {
        const a = r(2, 5);
        const ans = `x(x - ${a})`;
        return { q: t(`Phân tích đa thức x² - ${a}x thành nhân tử:`, `Factor x² - ${a}x:`), opts: sh([ans, `x(x + ${a})`, `x(1 - ${a}x)`, `(x - ${a})²`]), ans };
      }
      case 'fact_id': {
        const a = r(2, 5);
        const ans = `(x - ${a})²`;
        return { q: t(`Phân tích đa thức x² - ${2*a}x + ${a*a} thành nhân tử:`, `Factor x² - ${2*a}x + ${a*a}:`), opts: sh([ans, `(x + ${a})²`, `(x - ${a})(x + ${a})`, `x(x - ${2*a})`]), ans };
      }
      case 'frac_domain': {
        const a = r(1, 6);
        const ans = `x ≠ ${a}`;
        return { q: t(`Điều kiện xác định của phân thức 3 / (x - ${a}) là:`, `Find the domain of 3 / (x - ${a}):`), opts: sh([ans, `x ≠ -${a}`, `x > ${a}`, `x ≠ 0`]), ans };
      }
      case 'frac_simp': {
        const a = r(2, 5);
        const ans = `1 / (x - ${a})`;
        return { q: t(`Rút gọn phân thức: (x - ${a}) / (x² - ${a*a}) = ?`, `Simplify: (x - ${a}) / (x² - ${a*a}) = ?`), opts: sh([ans, `1 / (x + ${a})`, `x - ${a}`, `1 / x`]), ans: `1 / (x + ${a})` };
      }
      case 'add_sub_frac_same': {
        const ans = '2x / (x + 1)';
        return { q: `Tính: x / (x + 1) + x / (x + 1) = ?`, opts: sh([ans, '2x / (2x + 2)', 'x² / (x + 1)', '2 / (x + 1)']), ans };
      }
      case 'add_sub_frac_diff': {
        const ans = '1 / (x * (x + 1))';
        return { q: `Tính: 1/x - 1/(x + 1) = ?`, opts: sh([ans, '1 / (2x + 1)', '2 / (x * (x + 1))', '0']), ans };
      }
      case 'mul_frac': {
        return { q: `Tính tích: (3x / y) × (y² / 6x²) = ?`, opts: sh(['y / 2x', '2x / y', '3y / 6x', 'y² / 2x']), ans: 'y / 2x' };
      }
      case 'div_frac': {
        return { q: `Tính thương: (x / y) : (x² / y²) = ?`, opts: sh(['y / x', 'x / y', '1', 'y² / x²']), ans: 'y / x' };
      }
      case 'func_eval': {
        const a = r(2, 5), b = r(-3, 3), x = r(2, 5), ans = a * x + b;
        return { q: t(`Cho hàm số y = f(x) = ${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}. Tính f(${x}):`, `For f(x) = ${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}, find f(${x}):`), opts: opts(ans, [a*x, a+x+b, ans+1]), ans: String(ans) };
      }
      case 'coord_point': {
        const a = r(2, 4), b = r(1, 3);
        const ans = `(1; ${a + b})`;
        return { q: t(`Điểm nào sau đây thuộc đồ thị hàm số y = ${a}x + ${b}?`, `Which point lies on the graph of y = ${a}x + ${b}?`), opts: sh([ans, `(1; ${a})`, `(0; 0)`, `(2; ${a})`]), ans };
      }
      case 'lin_id': {
        const o1 = 'y = 2x - 3', o2 = 'y = 1/x', o3 = 'y = x² + 1';
        return { q: t('Hàm số nào sau đây là HÀM SỐ BẬC NHẤT?', 'Which of the following is a LINEAR function?'), opts: sh([o1, o2, o3, 'y = √x']), ans: o1 };
      }
      case 'slope': {
        const a = r(2, 6), b = r(-5, 5);
        return { q: t(`Hệ số góc của đường thẳng y = ${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)} là:`, `Find the slope of the line y = ${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}:`), opts: opts(a,), ans: String(a) };
      }
      case 'line_intersect': {
        const a = r(2, 5);
        const ans = t('Song song với nhau', 'Parallel to each other');
        return { q: t(`Hai đường thẳng y = ${a}x + 3 và y = ${a}x - 1 có vị trí tương đối thế nào?`, `Describe the relationship between y = ${a}x + 3 and y = ${a}x - 1:`), opts: [ans, t('Cắt nhau', 'Intersecting'), t('Trùng nhau', 'Coincident'), t('Vuông góc với nhau', 'Perpendicular')], ans };
      }
      case 'line_angle': {
        return { q: t('Đường thẳng y = x + 2 tạo với trục hoành Ox một góc bằng bao nhiêu độ?', 'What angle does the line y = x + 2 make with the Ox axis?'), opts: ['45°', '30°', '60°', '90°'], ans: '45°' };
      }
      case 'eq_solve': {
        const a = r(2, 5), x = r(2, 8), b = a * x;
        return { q: t(`Giải phương trình: ${a}x - ${b} = 0`, `Solve: ${a}x - ${b} = 0`), opts: opts(x, [a, b, -x]), ans: String(x) };
      }
      case 'eq_reduce': {
        const x = r(2, 6);
        return { q: t(`Giải phương trình: 3x - 5 = x + ${2*x - 5}`, `Solve: 3x - 5 = x + ${2*x - 5}`), opts: opts(x,), ans: String(x) };
      }
      case 'word_motion': {
        const v = 40, t_val = r(2, 4), ans = v * t_val;
        return {
          q: t(`Một xe máy đi từ A đến B với vận tốc ${v} km/h hết ${t_val} giờ. Quãng đường AB dài bao nhiêu ki-lô-mét?`, `A motorcycle travels at ${v} km/h for ${t_val} hours. Find the distance (km):`),
          opts: opts(ans, [v + t_val, v / t_val, ans + 10]),
          ans: String(ans)
        };
      }
      case 'word_work': {
        const p = 15, days = r(4, 8), ans = p * days;
        return {
          q: t(`Một công nhân may được ${p} chiếc áo mỗi ngày. Hỏi sau ${days} ngày người đó may được bao nhiêu chiếc áo?`, `A worker makes ${p} shirts per day. How many shirts are made in ${days} days?`),
          opts: opts(ans, [p + days, ans - p, ans + p]),
          ans: String(ans)
        };
      }
      case 'pyr_sa': {
        const peri = r(3, 6) * 4, d = r(4, 10), ans = (peri * d) / 2;
        return { q: t(`Hình chóp tứ giác đều có chu vi đáy ${peri} cm và trung đoạn dài ${d} cm. Diện tích xung quanh là (cm²):`, `Regular pyramid with base perimeter ${peri} cm and slant height ${d} cm. Lateral area = ?`), opts: opts(ans, [peri * d, (peri * d) / 4, ans + 5]), ans: String(ans) };
      }
      case 'pyr_vol': {
        const s = r(12, 30), h = r(3, 9), ans = (s * h) / 3;
        return { q: t(`Hình chóp đều có diện tích đáy ${s} cm² và chiều cao ${h} cm. Thể tích hình chóp là (cm³):`, `Regular pyramid with base area ${s} cm² and height ${h} cm. Volume = ?`), opts: opts(ans, [s * h, ans * 3, ans + 2]), ans: String(ans) };
      }
      case 'pyth_c': {
        const tr = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]);
        return { q: t(`Tam giác vuông có hai cạnh góc vuông ${tr[0]} cm và ${tr} cm. Cạnh huyền là:`, `Right triangle with legs ${tr[0]} cm and ${tr} cm. Hypotenuse = ?`), opts: opts(tr[2], [tr[0] + tr, tr[2] + 1, tr[2] - 1]), ans: String(tr[2]) };
      }
      case 'pyth_a': {
        const tr = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]);
        return { q: t(`Tam giác vuông có cạnh huyền ${tr[2]} cm và một cạnh góc vuông ${tr} cm. Cạnh còn lại là:`, `Right triangle with hypotenuse ${tr[2]} cm and leg ${tr} cm. Other leg = ?`), opts: opts(tr[0], [tr[2] - tr, tr[0] + 2, tr[0] + 1]), ans: String(tr[0]) };
      }
      case 'trap_ang': {
        const a = r(60, 120), ans = 180 - a;
        return { q: t(`Hình thang ABCD (AB // CD) có góc A = ${a}°. Số đo góc D là:`, `Trapezoid ABCD (AB // CD) has angle A = ${a}°. Angle D = ?`), opts: opts(ans, [a, 90, 360 - a]), ans: String(ans) };
      }
      case 'quad_id': {
        const o1 = t('Hình thang cân', 'Isosceles trapezoid'), o2 = t('Hình bình hành', 'Parallelogram'), o3 = t('Hình thoi', 'Rhombus');
        return { q: t('Tứ giác có hai đường chéo bằng nhau và hai cạnh bên song song là hình gì?', 'A quadrilateral with equal diagonals and parallel legs is a:'), opts: sh([o1, o2, o3, t('Tứ giác lồi', 'Convex quadrilateral')]), ans: o1 };
      }
      case 'thales_calc': {
        const total = 15, x = 6, ratio = '2/5';
        return { q: t(`Trong tam giác ABC có DE // BC. Biết AD/AB = ${ratio} và AB = ${total} cm. Độ dài AD bằng (cm):`, `In ΔABC with DE // BC. AD/AB = ${ratio} and AB = ${total} cm. AD = ?`), opts: opts(x, [5, 4, 8]), ans: String(x) };
      }
      case 'bisector_calc': {
        const ab = 6, ac = 8, bc = 7, ans = 3;
        return { q: t(`Tam giác ABC có đường phân giác trong AD. Biết AB = ${ab} cm, AC = ${ac} cm, BD = ${ans} cm. Độ dài CD là (cm):`, `In ΔABC with bisector AD. AB = ${ab}, AC = ${ac}, BD = ${ans}. CD = ?`), opts: opts(4, [3, 5, 2]), ans: '4' };
      }
      case 'sim_ratio': {
        const k = '2/3';
        return { q: t(`Nếu tam giác ABC đồng dạng với tam giác A'B'C' theo tỉ số k = ${k}, thì tam giác A'B'C' đồng dạng với tam giác ABC theo tỉ số:`, `If ΔABC ~ ΔA'B'C' with ratio k = ${k}, what is the ratio for ΔA'B'C' ~ ΔABC?`), opts: ['3/2', '2/3', '4/9', '1'], ans: '3/2' };
      }
      case 'sim_calc': {
        const k = 2, ab = 6, ans = ab * k;
        return { q: t(`Tam giác ABC đồng dạng với tam giác MNP theo tỉ số đồng dạng k = ${k}. Biết AB = ${ab} cm, cạnh MN tương ứng dài (cm):`, `ΔABC ~ ΔMNP with ratio k = ${k}. AB = ${ab} cm. MN = ?`), opts: opts(ans, [ab / k, ab, ans + 2]), ans: String(ans) };
      }
      case 'real_id': {
        const irrs = ['√2', '√3', '√5', 'π'];
        const rats = ['0.5', '3/4', '-2', '0'];
        if (r(0, 1)) return { q: t('Số nào sau đây là SỐ VÔ TỈ?', 'Which of the following is an IRRATIONAL number?'), opts: sh([irrs[0], rats[0], rats, rats[2]]), ans: irrs[0] };
        return { q: t('Số nào sau đây là SỐ HỮU TỈ?', 'Which of the following is a RATIONAL number?'), opts: sh([rats[0], irrs[0], irrs, irrs[2]]), ans: rats[0] };
      }
      case 'sqrt_eval': {
        const a = r(4, 12), n = a * a;
        return { q: t(`Tính căn bậc hai số học: √${n} = ?`, `Arithmetic square root: √${n} = ?`), opts: opts(a, [n, a*2, a-1]), ans: String(a) };
      }
      case 'pie_chart': {
        const a = r(20, 45), b = r(20, 35), ans = 100 - a - b;
        return { q: t(`Biểu đồ quạt tròn khảo sát sở thích của học sinh gồm 3 môn: Toán (${a}%), Văn (${b}%) và Anh (còn lại). Tỉ lệ học sinh thích môn Anh là:`, `A pie chart of student preferences has: Math (${a}%), Literature (${b}%), and English (remaining). Find English %:`), opts: opts(ans, [a + b, 100 - a, 100 - b]), ans: String(ans) };
      }
      case 'line_graph': {
        const y1 = r(10, 30), y2 = y1 + r(5, 15), ans = y2 - y1;
        return { q: t(`Biểu đồ đoạn thẳng cho thấy nhiệt độ lúc 8h là ${y1}°C, lúc 12h tăng lên ${y2}°C. Nhiệt độ đã tăng thêm bao nhiêu °C?`, `A line graph shows temperature at 8 AM was ${y1}°C, at 12 PM was ${y2}°C. Find the increase (°C):`), opts: opts(ans, [y1, y2, y1 + y2]), ans: String(ans) };
      }
      case 'prob_exp': {
        const flips = 50, heads = r(22, 28), ans = `${heads}/${flips}`;
        return { q: t(`Tung đồng xu ${flips} lần có ${heads} lần xuất hiện mặt Sấp. Xác suất thực nghiệm của biến cố "Xuất hiện mặt Sấp" là:`, `Fliped a coin ${flips} times, got Tails ${heads} times. Experimental probability:`), opts: sh([ans, `${flips - heads}/${flips}`, `${heads}/${flips - heads}`, `${flips}/${heads}`]), ans };
      }
      case 'prob_theory': {
        return { q: t('Gieo một xúc xắc cân đối. Xác suất lý thuyết để xuất hiện mặt có số chấm chia hết cho 3 là:', 'Roll a fair die. Theoretical probability of rolling a multiple of 3:'), opts: ['1/3', '1/6', '1/2', '2/3'], ans: '1/3' };
      }
      case 'coord_mid': {
        const x1 = 2, y1 = 4, x2 = 6, y2 = 8, ans = '(4; 6)';
        return { q: t(`Tọa độ trung điểm M của đoạn thẳng nối hai điểm A(${x1}; ${y1}) và B(${x2}; ${y2}) là:`, `Find the midpoint M of AB with A(${x1}, ${y1}) and B(${x2}, ${y2}):`), opts: sh([ans, '(3; 5)', '(8; 12)', '(2; 2)']), ans };
      }
      case 'coord_pyth': {
        const tr = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), x1 = r(0, 2), y1 = r(0, 2);
        return { q: t(`Khoảng cách giữa hai điểm A(${x1}; ${y1}) và B(${x1 + tr[0]}; ${y1 + tr}) là:`, `Distance between A(${x1}, ${y1}) and B(${x1 + tr[0]}, ${y1 + tr}):`), opts: opts(tr[2], [tr[0] + tr, tr[2] + 2, tr[2] - 1]), ans: String(tr[2]) };
      }
      case 'sim_real': {
        const shadow = 2, b_shadow = 10, h = 1.5, ans = (h * b_shadow) / shadow;
        return { q: t(`Một người cao ${h} m có bóng trên mặt đất dài ${shadow} m. Cùng lúc đó, một cột đèn có bóng dài ${b_shadow} m. Chiều cao cột đèn là (m):`, `A person ${h} m tall casts a ${shadow} m shadow. A nearby lamppost casts a ${b_shadow} m shadow. Height of the lamppost (m):`), opts: opts(ans, [b_shadow / shadow, ans + 2, ans - 1]), ans: String(ans) };
      }
      case 'sim_area': {
        const k = 3, ans = k * k;
        return { q: t(`Nếu tam giác MNP đồng dạng với tam giác XYZ theo tỉ số đồng dạng k = ${k}, thì tỉ số diện tích S_MNP / S_XYZ bằng:`, `If ΔMNP ~ ΔXYZ with ratio k = ${k}, what is the ratio of their areas S_MNP / S_XYZ?`), opts: opts(ans, [k, k * 2, k * k * k]), ans: String(ans) };
      }
      default: return { q: 'x² - 9 = 0', opts: ['(x-3)(x+3)', '(x-3)²', '(x+3)²', 'x(x-9)'], ans: '(x-3)(x+3)' };
    }
  };
})();
