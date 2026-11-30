// public/js/grade6Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE6_TOPICS = [
    { code:'A', title:t('Tập hợp & Số tự nhiên','Sets & Natural Numbers'), skills:[
      {id:'g6-a-1',title:t('Phần tử thuộc tập hợp (∈, ∉)','Elements of a set (∈, ∉)'),free:true,type:'set_elem',max:10},
      {id:'g6-a-2',title:t('Cách viết tập hợp: Liệt kê & Chỉ ra tính chất','Ways to write a set'),free:false,type:'set_write',max:15}
    ]},
    { code:'B', title:t('Phép tính Số tự nhiên & Lũy thừa','Operations & Powers'), skills:[
      {id:'g6-b-1',title:t('Tính giá trị lũy thừa (ax = b)','Evaluate powers (ax = b)'),free:true,type:'pow_eval',max:5},
      {id:'g6-b-2',title:t('Nhân, chia hai lũy thừa cùng cơ số','Multiply & divide powers'),free:false,type:'pow_op',max:8}
    ]},
    { code:'C', title:t('Thứ tự thực hiện phép tính','Order of Operations'), skills:[
      {id:'g6-c-1',title:t('Thứ tự phép tính không ngoặc','Order of operations (no parentheses)'),free:false,type:'order_no',max:30},
      {id:'g6-c-2',title:t('Thứ tự phép tính có ngoặc tròn, vuông, nhọn','Parentheses, brackets & braces'),free:false,type:'order_parentheses',max:40}
    ]},
    { code:'D', title:t('Tính chất chia hết & Chia có dư','Divisibility & Remainders'), skills:[
      {id:'g6-d-1',title:t('Quan hệ chia hết (a ⋮ b) & Tìm x','Divisibility relation (a ⋮ b)'),free:false,type:'div_rel',max:20},
      {id:'g6-d-2',title:t('Phép chia có dư (Số dư r < b)','Division with remainders (r < b)'),free:false,type:'div_rem_6',max:15}
    ]},
    { code:'E', title:t('Dấu hiệu chia hết (2, 3, 5, 9)','Divisibility Rules'), skills:[
      {id:'g6-e-1',title:t('Dấu hiệu chia hết cho 2, 5 & Chữ số tận cùng','Divisibility by 2 and 5'),free:false,type:'div25',max:999},
      {id:'g6-e-2',title:t('Dấu hiệu chia hết cho 3, 9 & Tổng chữ số','Divisibility by 3 and 9'),free:false,type:'div39',max:999}
    ]},
    { code:'F', title:t('Ước & Bội','Factors & Multiples'), skills:[
      {id:'g6-f-1',title:t('Tìm tập hợp Ước Ư(a) & Bội B(a)','Find set of Factors & Multiples'),free:false,type:'fac_mult',max:30},
      {id:'g6-f-2',title:t('Bài toán thực tế tìm Ước / Bội','Word problems: factors & multiples'),free:false,type:'word_fac_mult',max:40}
    ]},
    { code:'G', title:t('Số nguyên tố & Hợp số','Prime & Composite Numbers'), skills:[
      {id:'g6-g-1',title:t('Phân biệt Số nguyên tố & Hợp số','Prime vs Composite numbers'),free:true,type:'prime',max:40},
      {id:'g6-g-2',title:t('Phân tích một số ra thừa số nguyên tố','Prime factorization'),free:false,type:'prime_factor',max:120}
    ]},
    { code:'H', title:t('Ước chung lớn nhất (ƯCLN)','Greatest Common Divisor (GCD)'), skills:[
      {id:'g6-h-1',title:t('Tìm ƯCLN của hai hoặc ba số','Find GCD/GCF of two or three numbers'),free:false,type:'gcd',max:60},
      {id:'g6-h-2',title:t('Ứng dụng ƯCLN chia tổ, chia quà đều','Applications of GCD/GCF'),free:false,type:'word_gcd',max:50}
    ]},
    { code:'I', title:t('Bội chung nhỏ nhất (BCNN)','Least Common Multiple (LCM)'), skills:[
      {id:'g6-i-1',title:t('Tìm BCNN của hai hoặc ba số','Find LCM of two or three numbers'),free:false,type:'lcm',max:30},
      {id:'g6-i-2',title:t('Ứng dụng BCNN xe khởi hành, tiếng chuông reo','Applications of LCM'),free:false,type:'word_lcm',max:40}
    ]},
    { code:'J', title:t('Tập hợp Số nguyên & Thứ tự','Integers & Order'), skills:[
      {id:'g6-j-1',title:t('So sánh hai số nguyên (âm và dương)','Compare integers'),free:false,type:'cmp_int',max:50},
      {id:'g6-j-2',title:t('Tìm số đối của số nguyên & Điểm biểu diễn','Opposite of an integer'),free:false,type:'opp_int',max:100}
    ]},
    { code:'K', title:t('Cộng & Trừ số nguyên','Add & Subtract Integers'), skills:[
      {id:'g6-k-1',title:t('Cộng hai số nguyên cùng dấu & khác dấu','Add integers'),free:false,type:'add_int',max:30},
      {id:'g6-k-2',title:t('Trừ hai số nguyên & Quy tắc dấu ngoặc','Subtract integers & bracket rules'),free:false,type:'sub_int',max:30}
    ]},
    { code:'L', title:t('Nhân & Chia số nguyên','Multiply & Divide Integers'), skills:[
      {id:'g6-l-1',title:t('Nhân hai số nguyên (Quy tắc dấu)','Multiply integers'),free:false,type:'mul_int',max:15},
      {id:'g6-l-2',title:t('Tìm ước & bội của một số nguyên','Factors & multiples of integers'),free:false,type:'fac_mult_int',max:20}
    ]},
    { code:'M', title:t('Phân số & Tính chất cơ bản','Fractions & Properties'), skills:[
      {id:'g6-m-1',title:t('Khái niệm phân số & Hai phân số bằng nhau','Concept of fraction & equivalence'),free:false,type:'frac_eq',max:15},
      {id:'g6-m-2',title:t('Rút gọn phân số về tối giản','Simplify fractions to lowest terms'),free:false,type:'frac_simp',max:60}
    ]},
    { code:'N', title:t('Phép tính Phân số','Fraction Arithmetic'), skills:[
      {id:'g6-n-1',title:t('Cộng & Trừ phân số khác mẫu số','Add & subtract unlike fractions'),free:false,type:'add_sub_frac',max:15},
      {id:'g6-n-2',title:t('Nhân & Chia phân số','Multiply & divide fractions'),free:false,type:'mul_div_frac',max:15}
    ]},
    { code:'O', title:t('Số thập phân & Phép tính','Decimals & Arithmetic'), skills:[
      {id:'g6-o-1',title:t('Cộng, trừ, nhân, chia số thập phân có dấu','Operations with signed decimals'),free:false,type:'dec_op',max:20},
      {id:'g6-o-2',title:t('Làm tròn số thập phân & Ước lượng kết quả','Round decimals & estimation'),free:false,type:'dec_round',max:100}
    ]},
    { code:'P', title:t('Tỉ số, Tỉ số phần trăm & Hai bài toán phân số','Ratios & Percents'), skills:[
      {id:'g6-p-1',title:t('Rút gọn tỉ số của hai đại lượng','Simplify ratios'),free:true,type:'ratio',max:10},
      {id:'g6-p-2',title:t('Tìm giá trị phân số của một số & Tìm số ban đầu','Find fraction of a number & reverse'),free:false,type:'frac_prob',max:100}
    ]},
    { code:'Q', title:t('Hình học trực quan: Đối xứng','Visual Geometry: Symmetry'), skills:[
      {id:'g6-q-1',title:t('Hình có trục đối xứng (Tròn, Tam giác đều, Trái tim)','Identify line symmetry'),free:false,type:'sym_line',max:4},
      {id:'g6-q-2',title:t('Hình có tâm đối xứng (Tròn, S hình, Chữ nhật)','Identify rotational symmetry'),free:false,type:'sym_center',max:4}
    ]},
    { code:'R', title:t('Điểm, Đường thẳng & Đoạn thẳng','Points, Lines & Segments'), skills:[
      {id:'g6-r-1',title:t('Điểm thuộc đường thẳng (A ∈ d) & Ba điểm thẳng hàng','Collinear points & line membership'),free:false,type:'point_line',max:3},
      {id:'g6-r-2',title:t('Độ dài đoạn thẳng & Trung điểm đoạn thẳng','Segment length & midpoint'),free:false,type:'midpoint',max:50}
    ]},
    { code:'S', title:t('Góc & Số đo góc','Angles & Measurement'), skills:[
      {id:'g6-s-1',title:t('Nhận diện góc nhọn, vuông, tù, bẹt','Classify acute, right, obtuse & straight angles'),free:false,type:'angles',max:180},
      {id:'g6-s-2',title:t('Tính số đo góc kề bù, kề phụ','Calculate supplementary & complementary angles'),free:false,type:'angle_calc',max:180}
    ]},
    { code:'T', title:t('Thu thập & Phân tích số liệu','Data Collection & Analysis'), skills:[
      {id:'g6-t-1',title:t('Đọc dữ liệu từ biểu đồ cột đơn / cột kép','Read single/double bar charts'),free:true,type:'bar_chart',max:100},
      {id:'g6-t-2',title:t('Đọc dữ liệu từ biểu đồ tranh','Read picture graphs'),free:false,type:'pictograph',max:50}
    ]},
    { code:'U', title:t('Xác suất thực nghiệm','Experimental Probability'), skills:[
      {id:'g6-u-1',title:t('Tính xác suất thực nghiệm tung đồng xu','Probability of coin flips'),free:false,type:'prob_coin',max:100},
      {id:'g6-u-2',title:t('Tính xác suất thực nghiệm gieo xúc xắc','Probability of rolling a die'),free:false,type:'prob_die',max:100}
    ]},
    { code:'V', title:t('Chu vi & Diện tích một số hình phẳng','Perimeter & Area of 2D Shapes'), skills:[
      {id:'g6-v-1',title:t('Chu vi & Diện tích hình chữ nhật, hình vuông','Perimeter & Area of rectangles & squares'),free:false,type:'rect_sq_area',max:25},
      {id:'g6-v-2',title:t('Diện tích hình thoi, hình bình hành, hình thang','Area of rhombus, parallelogram & trapezoid'),free:false,type:'rhom_para_trap',max:20}
    ]}
  ];

  window.generateGrade6Question = function (type, max = 10) {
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
      case 'set_elem': {
        const setChar = pick(['A', 'B', 'M', 'S']), val1 = r(1, 5), val2 = r(6, 9);
        const ans = `${val1} ∈ ${setChar}`;
        return {
          q: t(`Cho tập hợp ${setChar} = {${val1}; ${val1+2}; ${val1+4}}. Khẳng định nào sau đây ĐÚNG?`, `Given set ${setChar} = {${val1}, ${val1+2}, ${val1+4}}. Which of the following is TRUE?`),
          opts: sh([ans, `${val2} ∈ ${setChar}`, `${val1} ∉ ${setChar}`, `${val1+2} ∉ ${setChar}`]),
          ans
        };
      }
      case 'set_write': {
        const primeList = [2, 3, 5, 7], evenList = [2, 4, 6, 8], oddList = [1, 3, 5, 7];
        const mode = r(0, 2);
        if (mode === 0) {
          const ans = '{2; 3; 5; 7}';
          return { q: t('Viết tập hợp P gồm các số nguyên tố nhỏ hơn 10 bằng cách liệt kê phần tử:', 'Write the set P of prime numbers less than 10 by listing elements:'), opts: sh([ans, '{1; 2; 3; 5; 7}', '{2; 3; 5; 7; 9}', '{3; 5; 7}']), ans };
        }
        if (mode === 1) {
          const ans = '{2; 4; 6; 8}';
          return { q: t('Viết tập hợp E gồm các số chẵn lớn hơn 0 và nhỏ hơn 10 bằng cách liệt kê:', 'Write the set E of even numbers greater than 0 and less than 10:'), opts: sh([ans, '{0; 2; 4; 6; 8}', '{2; 4; 6; 8; 10}', '{4; 6; 8}']), ans };
        }
        const ans = '{1; 3; 5; 7}';
        return { q: t('Viết tập hợp O gồm các số lẻ nhỏ hơn 9 bằng cách liệt kê phần tử:', 'Write the set O of odd numbers less than 9 by listing elements:'), opts: sh([ans, '{1; 3; 5; 7; 9}', '{3; 5; 7}', '{1; 2; 3; 5; 7}']), ans };
      }
      case 'pow_eval': {
        const base = r(2, 5), exp = r(2, 4), ans = Math.pow(base, exp);
        return { q: t(`Tính giá trị lũy thừa: ${base}^${exp} = ?`, `Evaluate: ${base}^${exp} = ?`), opts: opts(ans, [base * exp, ans + 1, ans - 1]), ans: String(ans) };
      }
      case 'pow_op': {
        const base = r(2, 5), exp1 = r(2, 5), exp2 = r(2, 4);
        if (r(0, 1)) {
          const ans = `${base}^${exp1 + exp2}`;
          return { q: t(`Tính tích: ${base}^${exp1} · ${base}^${exp2} = ?`, `Multiply: ${base}^${exp1} · ${base}^${exp2} = ?`), opts: sh([ans, `${base}^${exp1 * exp2}`, `${base * 2}^${exp1 + exp2}`, `${base}^${Math.abs(exp1 - exp2)}`]), ans };
        }
        const ans = `${base}^${Math.max(1, exp1)}`;
        const dividend = exp1 + exp2;
        return { q: t(`Tính thương: ${base}^${dividend} : ${base}^${exp2} = ?`, `Divide: ${base}^${dividend} : ${base}^${exp2} = ?`), opts: sh([ans, `${base}^${dividend * exp2}`, `${base}^${exp2}`, '1']), ans };
      }
      case 'order_no': {
        const a = r(10, 30), b = r(2, 5), c = r(3, 6), ans = a - b * c;
        return { q: t(`Tính: ${a} - ${b} × ${c} = ?`, `Calculate: ${a} - ${b} × ${c} = ?`), opts: opts(ans, [(a - b) * c, a + b * c, ans + 2]), ans: String(ans) };
      }
      case 'order_parentheses': {
        const a = r(3, 8), b = r(2, 4), c = r(1, 3), ans = a * (b + c);
        return { q: t(`Tính: ${a} × (${b} + ${c}) = ?`, `Calculate: ${a} × (${b} + ${c}) = ?`), opts: opts(ans, [a * b + c, a + b * c, ans + 5]), ans: String(ans) };
      }
      case 'div_rel': {
        const divisor = r(3, 9), k = r(3, 8), dividend = divisor * k;
        return { q: t(`Tìm số tự nhiên x biết: ${dividend} : x = ${divisor}`, `Find x if: ${dividend} : x = ${divisor}`), opts: opts(k, [divisor, dividend, k + 1]), ans: String(k) };
      }
      case 'div_rem_6': {
        const b = r(5, 9), q = r(3, 8), r_val = r(1, b - 1), a = b * q + r_val;
        return { q: t(`Tìm số dư của phép chia ${a} cho ${b}:`, `Find the remainder when ${a} is divided by ${b}:`), opts: opts(r_val, [0, b, r_val + 1]), ans: String(r_val) };
      }
      case 'div25': {
        const n = r(110, 990);
        if (r(0, 1)) {
          const ans = t('Chia hết cho 5 nhưng không chia hết cho 2', 'Divisible by 5 but not by 2');
          const num = Math.floor(n / 10) * 10 + 5;
          return { q: t(`Số ${num} có đặc điểm nào sau đây?`, `Which is true about ${num}?`), opts: [ans, t('Chia hết cho cả 2 và 5', 'Divisible by both 2 and 5'), t('Chia hết cho 2 nhưng không chia hết cho 5', 'Divisible by 2 but not by 5')], ans };
        }
        const ans = t('Chia hết cho cả 2 và 5', 'Divisible by both 2 and 5');
        const num = Math.floor(n / 10) * 10;
        return { q: t(`Số ${num} có đặc điểm nào sau đây?`, `Which is true about ${num}?`), opts: [ans, t('Chỉ chia hết cho 2', 'Only divisible by 2'), t('Chỉ chia hết cho 5', 'Only divisible by 5')], ans };
      }
      case 'div39': {
        const n = r(12, 95) * 9, not9 = n + 3;
        return { q: t('Số nào sau đây chia hết cho 9?', 'Which of the following is divisible by 9?'), opts: sh([String(n), String(not9), String(n + 1), String(n + 2)]), ans: String(n) };
      }
      case 'fac_mult': {
        const base = pick([6, 8, 12]);
        if (r(0, 1)) {
          const ans = t('Tập hợp các ƯỚC của ' + base, 'Set of FACTORS of ' + base);
          const facs = Array.from({length: base + 1}, (_, i) => i).filter(i => base % i === 0).join('; ');
          return { q: t(`Tập hợp {${facs}} là:`, `What is the set {${facs}}?`), opts: [ans, t('Tập hợp các BỘI của ' + base, 'Set of MULTIPLES of ' + base), t('Tập hợp các số nguyên tố nhỏ hơn ' + base, 'Set of primes less than ' + base)], ans };
        }
        const ans = String(base * 3);
        return { q: t(`Số nào sau đây là BỘI của ${base}?`, `Which of the following is a MULTIPLE of ${base}?`), opts: opts(ans, [base + 1, base + 2, base - 1]), ans };
      }
      case 'word_fac_mult': {
        const classmates = pick([20, 24, 30]);
        return {
          q: t(`Lớp 6A có ${classmates} học sinh. Cô giáo muốn chia đều lớp thành các tổ. Phương án nào sau đây ĐÚNG?`, `Class 6A has ${classmates} students. The teacher wants to divide them into equal groups. Which option is correct?`),
          opts: [t(`Có thể chia thành 4 tổ hoặc 5 tổ`, `Can be divided into 4 or 5 groups`), t(`Chỉ có thể chia thành 3 tổ`, `Can only be divided into 3 groups`), t(`Không thể chia đều`, `Cannot be divided equally`)],
          ans: t(`Có thể chia thành 4 tổ hoặc 5 tổ`, `Can be divided into 4 or 5 groups`)
        };
      }
      case 'prime': {
        const ps = sh([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]), cs = sh([4, 6, 8, 9, 10, 12, 14, 15, 21, 25, 27]);
        if (r(0, 1)) return { q: t('Số nào sau đây là SỐ NGUYÊN TỐ?', 'Which of the following is a PRIME number?'), opts: sh([String(ps[0]), String(cs[0]), String(cs[1]), '1']), ans: String(ps[0]) };
        return { q: t('Số nào sau đây là HỢP SỐ?', 'Which of the following is a COMPOSITE number?'), opts: sh([String(cs[0]), String(ps[0]), String(ps[1]), String(ps[2])]), ans: String(cs[0]) };
      }
      case 'prime_factor': {
        const bank = [
          { n: 12, ans: '2² · 3' },
          { n: 18, ans: '2 · 3²' },
          { n: 20, ans: '2² · 5' },
          { n: 30, ans: '2 · 3 · 5' }
        ];
        const item = pick(bank);
        return { q: t(`Phân tích số ${item.n} ra thừa số nguyên tố:`, `Find the prime factorization of ${item.n}:`), opts: sh([item.ans, `2 · 3 · ${item.n/6}`, `2³ · 3`, `2 · ${item.n/2}`]), ans: item.ans };
      }
      case 'gcd': {
        const a = pick([12, 18, 24]), b = pick([16, 20, 30]), ans = gcd(a, b);
        return { q: t(`Tìm ƯCLN(${a}; ${b}):`, `Find GCD(${a}, ${b}):`), opts: opts(ans, [ans + 2, Math.max(1, ans - 1), a]), ans: String(ans) };
      }
      case 'word_gcd': {
        const oranges = 24, apples = 36, maxGroups = gcd(oranges, apples);
        return {
          q: t(`Có ${oranges} quả cam và ${apples} quả táo. Cô giáo muốn chia đều cam và táo vào các đĩa sao cho số đĩa là nhiều nhất. Số đĩa nhiều nhất là:`, `There are ${oranges} oranges and ${apples} apples. What is the maximum number of plates to divide them equally?`),
          opts: opts(maxGroups, [6, 8, oranges]),
          ans: String(maxGroups)
        };
      }
      case 'lcm': {
        const a = pick([4, 6, 8]), b = pick([6, 9, 10]), ans = (a * b) / gcd(a, b);
        return { q: t(`Tìm BCNN(${a}; ${b}):`, `Find LCM(${a}, ${b}):`), opts: opts(ans, [a * b, ans + 6, ans - 2]), ans: String(ans) };
      }
      case 'word_lcm': {
        const intervalA = 8, intervalB = 12, ans = (intervalA * intervalB) / gcd(intervalA, intervalB);
        return {
          q: t(`Hai bạn An và Bình cùng trực nhật vào một ngày. An cứ ${intervalA} ngày trực nhật một lần, Bình cứ ${intervalB} ngày trực nhật một lần. Sau ít nhất bao nhiêu ngày hai bạn lại cùng trực nhật?`, `An duties every ${intervalA} days, B every ${intervalB} days. After how many days will they duty together again?`),
          opts: opts(ans, [intervalA + intervalB, intervalA * intervalB, ans + 4]),
          ans: String(ans)
        };
      }
      case 'cmp_int': {
        const a = -r(1, 20), b = -r(1, 20);
        if (a === b) return { q: `So sánh: ${a} ___ ${b - 1}`, opts: ['>', '<', '='], ans: '>' };
        return { q: `So sánh hai số nguyên: ${a} ___ ${b}`, opts: ['>', '<', '='], ans: a > b ? '>' : '<' };
      }
      case 'opp_int': {
        const n = r(-50, 50);
        const ans = -n;
        return { q: t(`Số đối của số nguyên ${n} là:`, `What is the opposite of the integer ${n}?`), opts: opts(ans, [n, Math.abs(n) + 10, 0]), ans: String(ans) };
      }
      case 'add_int': {
        const a = -r(5, 25), b = r(5, 20), ans = a + b;
        return { q: `Tính: (${a}) + ${b} = ?`, opts: opts(ans, [Math.abs(a) + b, a - b, ans - 1]), ans: String(ans) };
      }
      case 'sub_int': {
        const a = -r(5, 20), b = -r(5, 20), ans = a - b;
        return { q: `Tính: (${a}) - (${b}) = ?`, opts: opts(ans, [a + b, Math.abs(a - b), ans + 2]), ans: String(ans) };
      }
      case 'mul_int': {
        const a = -r(2, 9), b = r(3, 8), ans = a * b;
        return { q: `Tính tích: (${a}) × ${b} = ?`, opts: opts(ans, [Math.abs(ans), a + b, ans - 5]), ans: String(ans) };
      }
      case 'fac_mult_int': {
        const n = -r(3, 10), ans = n * 2;
        return { q: t(`Số nào sau đây là BỘI của số nguyên ${n}?`, `Which of the following is a MULTIPLE of ${n}?`), opts: opts(ans, [n * 3, n * 4, 0]), ans: String(ans) };
      }
      case 'frac_eq': {
        const a = r(1, 4), b = r(5, 9), k = r(2, 4), ans = `${a * k}/${b * k}`;
        return { q: t(`Phân số nào bằng phân số ${a}/${b}?`, `Which fraction is equivalent to ${a}/${b}?`), opts: sh([ans, `${a + k}/${b}`, `${a}/${b * k}`, `${b}/${a}`]), ans };
      }
      case 'frac_simp': {
        const [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 7]]), k = r(2, 5), ans = `${a}/${b}`;
        return { q: t(`Rút gọn phân số ${a * k}/${b * k} về tối giản:`, `Simplify fraction ${a * k}/${b * k}:`), opts: sh([ans, `${a * 2}/${b * 2}`, `${a}/${b * k}`, `${b}/${a}`]), ans };
      }
      case 'add_sub_frac': {
        const d1 = 2, d2 = 3, a = 1, b = 1, ans = '5/6';
        return { q: `Tính: ${a}/${d1} + ${b}/${d2} = ?`, opts: sh([ans, '2/5', '1/6', '1/5']), ans };
      }
      case 'mul_div_frac': {
        const a = 1, b = 2, c = 3, d = 4, ans = '2/3';
        return { q: `Tính thương: (${a}/${b}) : (${c}/${d}) = ?`, opts: sh([ans, '3/8', '3/2', '4/3']), ans: '2/3' };
      }
      case 'dec_op': {
        const a = -1.5, b = 2.4, ans = '0.9';
        return { q: `Tính: (${a}) + ${b} = ?`, opts: sh([ans, '-0.9', '3.9', '-3.9']), ans };
      }
      case 'dec_round': {
        const n = 15.674, ans = '15.7';
        return { q: t(`Làm tròn số thập phân ${n} đến hàng phần mười (chữ số thập phân thứ nhất):`, `Round ${n} to the nearest tenth:`), opts: sh([ans, '15.6', '16.0', '15.68']), ans };
      }
      case 'ratio': {
        const pair = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 7]]), k = r(2, 6);
        const a = pair[0] * k, b = pair[1] * k, ans = `${pair[0]} : ${pair[1]}`;
        return {
          q: t(`Rút gọn tỉ số ${a} : ${b} về tối giản:`, `Simplify the ratio ${a} : ${b}:`),
          opts: sh([ans, `${pair[1]} : ${pair[0]}`, `${pair[0]} : ${b}`, `${a} : ${pair[1]}`]),
          ans
        };
      }
      case 'frac_prob': {
        const total = 120, ans = 40;
        return {
          q: t(`Một thư viện có ${total} quyển sách. Số sách khoa học chiếm 1/3 tổng số sách. Số sách khoa học là:`, `A library has ${total} books. Science books are 1/3 of the total. How many science books?`),
          opts: opts(ans, [60, 30, 80]),
          ans: String(ans)
        };
      }
      case 'sym_line': {
        const o1 = t('Hình tròn', 'Circle'), o2 = t('Hình bình hành', 'Parallelogram'), o3 = t('Hình chữ S', 'Letter S');
        return { q: t('Hình nào sau đây CÓ trục đối xứng?', 'Which of the following has line symmetry?'), opts: sh([o1, o2, o3, t('Hình phi đối xứng', 'Asymmetric shape')]), ans: o1 };
      }
      case 'sym_center': {
        const o1 = t('Hình bình hành', 'Parallelogram'), o2 = t('Hình tam giác đều', 'Equilateral triangle'), o3 = t('Hình thang cân', 'Isosceles trapezoid');
        return { q: t('Hình nào sau đây CÓ tâm đối xứng?', 'Which of the following has rotational (center) symmetry?'), opts: sh([o1, o2, o3, t('Hình ngũ giác đều', 'Regular pentagon')]), ans: o1 };
      }
      case 'point_line': {
        const ans = t('Điểm thuộc đường thẳng', 'Point belongs to line');
        return { q: t('Ký hiệu A ∈ d mô tả mối quan hệ nào?', 'What does A ∈ d represent?'), opts: [ans, t('Điểm không thuộc đường thẳng', 'Point does not belong to line'), t('Đường thẳng đi qua điểm', 'Line passes through point')], ans };
      }
      case 'midpoint': {
        const len = r(6, 18) * 2, half = len / 2, ans = `${half} cm`;
        return { q: t(`M là trung điểm của đoạn thẳng AB dài ${len} cm. Độ dài đoạn AM là:`, `M is the midpoint of segment AB = ${len} cm. AM = ?`), opts: opts(ans, [`${len} cm`, `${half+2} cm`, `${half-1} cm`]), ans };
      }
      case 'angles': {
        const deg = pick([45, 90, 135, 180]);
        const labels = [t('Góc nhọn', 'Acute angle'), t('Góc vuông', 'Right angle'), t('Góc tù', 'Obtuse angle'), t('Góc bẹt', 'Straight angle')];
        const mode = deg === 45 ? 0 : (deg === 90 ? 1 : (deg === 135 ? 2 : 3));
        return { q: t(`Góc có số đo ${deg}° là góc gì?`, `What angle measures ${deg}°?`), opts: labels, ans: labels[mode] };
      }
      case 'angle_calc': {
        const a = r(25, 65), ans = `${180 - a}°`;
        return { q: t(`Cho hai góc kề bù, biết một góc bằng ${a}°. Góc còn lại bằng:`, `For supplementary angles, one is ${a}°. Find the other:`), opts: opts(ans, [`${90 - a}°`, `${a}°`, `${360 - a}°`]), ans };
      }
      case 'bar_chart': {
        const a = r(20, 50), b = r(15, 45), tot = a + b;
        return { q: t(`Biểu đồ cột đôi cho biết lớp 6A quyên góp được ${a} quyển sách, lớp 6B quyên góp được ${b} quyển. Cả hai lớp quyên góp được:`, `Class 6A donated ${a} books, 6B donated ${b} books. Total books donated:`), opts: opts(tot, [tot + 5, tot - 5, a]), ans: String(tot) };
      }
      case 'pictograph': {
        const star_val = 5, stars = r(3, 7), ans = stars * star_val;
        return { q: t(`Biểu đồ tranh hiển thị ${stars} ngôi sao ⭐. Biết mỗi ngôi sao ứng với ${star_val} học sinh giỏi. Tổng số học sinh giỏi là:`, `A pictograph shows ${stars} stars ⭐. Each star is ${star_val} students. Total students:`), opts: opts(ans, [stars, star_val, ans + star_val]), ans: String(ans) };
      }
      case 'prob_coin': {
        const flips = 100, heads = r(42, 58), ans = `${heads}%`;
        return { q: t(`Tung đồng xu ${flips} lần, thấy mặt Sấp xuất hiện ${heads} lần. Xác suất thực nghiệm xuất hiện mặt Sấp là:`, `Fliped a coin ${flips} times, got Tails ${heads} times. Experimental probability:`), opts: sh([ans, `${flips - heads}%`, `${heads}/${flips - heads}`, `${flips}%`]), ans };
      }
      case 'prob_die': {
        const rolls = 60, ones = r(8, 14), ans = `${ones}/${rolls}`;
        return { q: t(`Gieo xúc xắc ${rolls} lần, thấy mặt 6 chấm xuất hiện ${ones} lần. Xác suất thực nghiệm xuất hiện mặt 6 chấm là:`, `Rolled a die ${rolls} times, got 6 dots ${ones} times. Experimental probability:`), opts: sh([ans, `${ones}/6`, `1/6`, `${rolls - ones}/${rolls}`]), ans };
      }
      case 'rect_sq_area': {
        const a = r(5, 12), ans = `${a * a} cm²`;
        return { q: t(`Diện tích hình vuông có cạnh dài ${a} cm là:`, `Area of a square with side ${a} cm:`), opts: sh([ans, `${a * 4} cm²`, `${a * 2} cm²`, `${a * a + 4} cm²`]), ans };
      }
      case 'rhom_para_trap': {
        const base = r(6, 12), h = r(4, 10), ans = `${base * h} cm²`;
        return { q: t(`Diện tích hình bình hành có độ dài đáy ${base} cm và chiều cao ${h} cm là:`, `Area of a parallelogram with base ${base} cm and height ${h} cm:`), opts: sh([ans, `${(base + h) * 2} cm²`, `${(base * h) / 2} cm²`, `${base + h} cm²`]), ans };
      }
      default: return { q: 'ƯCLN(12; 18) = ?', opts: ['6', '3', '2', '12'], ans: '6' };
    }
  };
})();
