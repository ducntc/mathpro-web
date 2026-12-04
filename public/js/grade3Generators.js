// public/js/grade3Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE3_TOPICS = [
    { code:'A', title:t('Các số đến 10.000 & 100.000','Numbers up to 10,000 & 100,000'), skills:[
      {id:'g3-a-1',title:t('Cấu tạo số & Giá trị chữ số theo hàng đến 100.000','Place value up to 100,000'),free:true,type:'place4',max:99999},
      {id:'g3-a-2',title:t('So sánh các số trong phạm vi 100.000','Compare numbers up to 100,000'),free:false,type:'cmp',max:99999}
    ]},
    { code:'B', title:t('Làm tròn số đến hàng chục, trăm, nghìn, chục nghìn','Rounding Numbers'), skills:[
      {id:'g3-b-1',title:t('Làm tròn số đến hàng trăm','Round to the nearest hundred'),free:true,type:'round100',max:9999},
      {id:'g3-b-2',title:t('Làm tròn số đến hàng nghìn, chục nghìn','Round to the nearest thousand & ten thousand'),free:false,type:'round1000',max:99999}
    ]},
    { code:'C', title:t('Phép cộng trong phạm vi 100.000','Multi-Digit Addition'), skills:[
      {id:'g3-c-1',title:t('Cộng các số có 4–5 chữ số (có nhớ)','Add 4- and 5-digit numbers'),free:false,type:'add',max:45000},
      {id:'g3-c-2',title:t('Bài toán thực tế phép cộng đến 100.000','Addition word problems'),free:false,type:'word_add',max:35000}
    ]},
    { code:'D', title:t('Phép trừ trong phạm vi 100.000','Multi-Digit Subtraction'), skills:[
      {id:'g3-d-1',title:t('Trừ các số có 4–5 chữ số (có nhớ)','Subtract 4- and 5-digit numbers'),free:false,type:'sub',max:85000},
      {id:'g3-d-2',title:t('Bài toán thực tế phép trừ đến 100.000','Subtraction word problems'),free:false,type:'word_sub',max:65000}
    ]},
    { code:'E', title:t('Bảng nhân 3, 4, 6, 7, 8, 9','Multiplication Tables (3–9)'), skills:[
      {id:'g3-e-1',title:t('Bảng nhân 3, 4, 6 và 7','Multiply by 3, 4, 6, and 7'),free:false,type:'mul3467',max:10},
      {id:'g3-e-2',title:t('Bảng nhân 8 và 9','Multiply by 8 and 9'),free:false,type:'mul89',max:10}
    ]},
    { code:'F', title:t('Nhân số có nhiều chữ số với số có 1 chữ số','Multiply by 1-Digit Numbers'), skills:[
      {id:'g3-f-1',title:t('Nhân số có 2 chữ số với số có 1 chữ số','Multiply 2-digit by 1-digit'),free:false,type:'mul21',max:99},
      {id:'g3-f-2',title:t('Nhân số có 3–4 chữ số với số có 1 chữ số','Multiply 3- and 4-digit by 1-digit'),free:false,type:'mul31',max:2500}
    ]},
    { code:'G', title:t('Bảng chia 3, 4, 6, 7, 8, 9','Division Tables (3–9)'), skills:[
      {id:'g3-g-1',title:t('Bảng chia 3, 4, 6 và 7','Divide by 3, 4, 6, and 7'),free:true,type:'div3467',max:10},
      {id:'g3-g-2',title:t('Bảng chia 8 và 9','Divide by 8 and 9'),free:false,type:'div89',max:10}
    ]},
    { code:'H', title:t('Phép chia hết & Phép chia có dư','Division & Remainders'), skills:[
      {id:'g3-h-1',title:t('Chia số có 2–3 chữ số cho số có 1 chữ số','Divide 2- and 3-digit by 1-digit'),free:false,type:'div21',max:80},
      {id:'g3-h-2',title:t('Phép chia có dư & Bài toán xếp hộp/thuyền','Remainders & division word problems'),free:false,type:'div_rem',max:60}
    ]},
    { code:'I', title:t('Tìm thành phần chưa biết trong phép tính','Find Unknown Components'), skills:[
      {id:'g3-i-1',title:t('Tìm thừa số chưa biết','Find the missing factor'),free:false,type:'find_mul',max:10},
      {id:'g3-i-2',title:t('Tìm số bị chia, số chia','Find the dividend or divisor'),free:false,type:'find_div',max:10}
    ]},
    { code:'J', title:t('Tính giá trị của biểu thức số','Order of Operations'), skills:[
      {id:'g3-j-1',title:t('Nhân chia trước, cộng trừ sau','Order of operations (no parentheses)'),free:false,type:'order_ops',max:20},
      {id:'g3-j-2',title:t('Biểu thức có dấu ngoặc ( )','Expressions with parentheses'),free:false,type:'parens',max:20}
    ]},
    { code:'K', title:t('Gấp lên một số lần & Giảm đi một số lần','Multiplicative Comparison'), skills:[
      {id:'g3-k-1',title:t('Gấp một số lên một số lần','Times as many'),free:false,type:'times_more',max:20},
      {id:'g3-k-2',title:t('Giảm một số đi một số lần & So sánh gấp mấy lần','Scale down & multiplicative comparison'),free:false,type:'times_less',max:50}
    ]},
    { code:'L', title:t('Giải bài toán bằng hai bước tính','Two-Step Word Problems'), skills:[
      {id:'g3-l-1',title:t('Bài toán giải bằng hai bước tính','Two-step word problems'),free:false,type:'two_step',max:20},
      {id:'g3-l-2',title:t('Làm quen bài toán liên quan đến rút về đơn vị','Unitary method word problems'),free:false,type:'unitary',max:10}
    ]},
    { code:'M', title:t('Làm quen Chữ số La Mã','Roman Numerals'), skills:[
      {id:'g3-m-1',title:t('Đọc và viết số La Mã từ I đến XX','Read & write Roman numerals I to XX'),free:false,type:'roman_read',max:20},
      {id:'g3-m-2',title:t('Xem đồng hồ chữ số La Mã & So sánh số La Mã','Roman numeral clocks & comparison'),free:false,type:'roman_clock',max:12}
    ]},
    { code:'N', title:t('Đơn vị đo độ dài (mm, cm, dm, m, km)','Metric Length Units'), skills:[
      {id:'g3-n-1',title:t('Đổi đơn vị ki-lô-mét (km) và mét (m)','Convert km and m'),free:false,type:'km_m',max:10},
      {id:'g3-n-2',title:t('Mi-li-mét (mm) & Quan hệ mm, cm, dm, m','Millimeters (mm) & length conversions'),free:false,type:'cm_mm',max:20}
    ]},
    { code:'O', title:t('Khối lượng (g, kg), Dung tích (ml, l) & Nhiệt độ (°C)','Mass, Capacity & Temperature'), skills:[
      {id:'g3-o-1',title:t('Gam (g) và Đổi đơn vị kg ↔ g','Grams (g) & convert kg to g'),free:false,type:'kg_g',max:9},
      {id:'g3-o-2',title:t('Mi-li-lít (ml) và Nhiệt độ (°C)','Milliliters (mL) & Temperature (°C)'),free:false,type:'l_ml_temp',max:9}
    ]},
    { code:'P', title:t('Thời gian (Xem đồng hồ đến từng phút, Tháng – Năm)','Time, Minutes & Calendar'), skills:[
      {id:'g3-p-1',title:t('Xem đồng hồ chính xác đến từng phút & Giờ kém','Read clocks & "minutes to"'),free:false,type:'clock_exact',max:12},
      {id:'g3-p-2',title:t('Tháng – Năm & Tính khoảng thời gian trôi qua','Months of the year & elapsed time'),free:false,type:'time_diff',max:12}
    ]},
    { code:'Q', title:t('Tiền Việt Nam (Đến 100.000 đồng)','Vietnamese Money (up to 100,000đ)'), skills:[
      {id:'g3-q-1',title:t('Tính tổng số tiền hóa đơn mua sắm','Total cost of items'),free:false,type:'money',max:100},
      {id:'g3-q-2',title:t('Tính tiền thừa trả lại (phạm vi 100.000đ)','Making change up to 100,000 VND'),free:false,type:'money_chg',max:100}
    ]},
    { code:'R', title:t('Bảng số liệu thống kê & Khả năng xảy ra','Data Tables & Probability'), skills:[
      {id:'g3-r-1',title:t('Đọc và phân tích bảng số liệu thống kê','Interpret statistical data tables'),free:false,type:'chart',max:50},
      {id:'g3-r-2',title:t('Các khả năng xảy ra của một sự kiện','Outcomes & likelihood of events'),free:false,type:'prob',max:3}
    ]},
    { code:'S', title:t('Điểm ở giữa, Trung điểm, Hình tròn & Góc vuông','Midpoints, Circles & Right Angles'), skills:[
      {id:'g3-s-1',title:t('Tâm, Bán kính và Đường kính của hình tròn','Center, radius, and diameter of circles'),free:false,type:'circle',max:20},
      {id:'g3-s-2',title:t('Trung điểm đoạn thẳng, Góc vuông & Góc không vuông','Midpoint of a segment & right angles'),free:false,type:'midpoint',max:40}
    ]},
    { code:'T', title:t('Chu vi tam giác, tứ giác, hình chữ nhật, hình vuông','Perimeter of Polygons'), skills:[
      {id:'g3-t-1',title:t('Tính chu vi hình chữ nhật & Tìm cạnh','Perimeter of rectangles'),free:true,type:'perim_rect',max:20},
      {id:'g3-t-2',title:t('Tính chu vi hình vuông & Tìm độ dài cạnh','Perimeter of squares'),free:false,type:'perim_sq',max:25}
    ]},
    { code:'U', title:t('Diện tích hình chữ nhật & Diện tích hình vuông (cm²)','Area of Rectangles & Squares'), skills:[
      {id:'g3-u-1',title:t('Tính diện tích hình chữ nhật','Area of rectangles (cm²)'),free:false,type:'area_rect',max:15},
      {id:'g3-u-2',title:t('Tính diện tích hình vuông','Area of squares (cm²)'),free:false,type:'area_sq',max:15}
    ]},
    { code:'V', title:t('Một phần mấy (1/2 đến 1/9) & Khối hộp – Lập phương','Unit Fractions (1/2 to 1/9) & 3D Solids'), skills:[
      {id:'g3-v-1',title:t('Tìm một phần mấy (1/2 đến 1/9) của một số','Find 1/2 to 1/9 of a number'),free:false,type:'frac',max:60},
      {id:'g3-v-2',title:t('Đếm đỉnh, cạnh, mặt của khối lập phương & hộp chữ nhật','Vertices, edges, faces of cubes & prisms'),free:false,type:'solid_parts3',max:12}
    ]}
  ];

  window.generateGrade3Question = function (type, max = 100) {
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
      case 'place4': {
        if (r(0, 1)) {
          const tt = r(1, 9), th = r(2, 8), h = r(0, 9), n = tt * 10000 + th * 1000 + h * 100 + 25;
          return { q: t(`Trong số ${n}, chữ số hàng chục nghìn là chữ số nào?`, `In ${n}, what is the ten-thousands digit?`), opts: opts(tt, [th, h, 5]), ans: String(tt) };
        }
        const th = r(2, 9), h = r(1, 8), te = r(0, 7), o = r(1, 9), ans = th * 1000 + h * 100 + te * 10 + o;
        return { q: t(`Số gồm ${th} nghìn, ${h} trăm, ${te} chục, ${o} đơn vị được viết là:`, `Write the number with ${th} thousands, ${h} hundreds, ${te} tens, ${o} ones:`), opts: opts(ans, [th * 1000 + te * 100 + h * 10 + o, ans + 100, ans - 10]), ans: String(ans) };
      }
      case 'cmp': {
        const a = r(10000, max), b = r(10000, max);
        return { q: t(`Điền dấu so sánh:  ${a}  ___  ${b}`, `Compare:  ${a}  ___  ${b}`), opts: ['<', '>', '='], ans: a < b ? '<' : (a > b ? '>' : '=') };
      }
      case 'round100': {
        const n = r(1200, 9800);
        if (n % 100 === 50) return { q: t('Làm tròn số 2.470 đến hàng trăm ta được:', 'Round 2,470 to the nearest hundred:'), opts: ['2500', '2400', '2000', '2480'], ans: '2500' };
        const ans = Math.round(n / 100) * 100;
        return { q: t(`Làm tròn số ${n} đến hàng trăm:`, `Round ${n} to the nearest hundred:`), opts: opts(ans, [Math.floor(n / 100) * 100, Math.ceil(n / 100) * 100, ans + 100]), ans: String(ans) };
      }
      case 'round1000': {
        const n = r(12000, 88000);
        const to10k = r(0, 1) === 1;
        const unit = to10k ? 10000 : 1000;
        const ans = Math.round(n / unit) * unit;
        return { q: t(`Làm tròn số ${n} đến hàng ${to10k ? 'chục nghìn' : 'nghìn'}:`, `Round ${n} to the nearest ${to10k ? 'ten thousand' : 'thousand'}:`), opts: opts(ans, [Math.floor(n / unit) * unit, Math.ceil(n / unit) * unit, ans + unit]), ans: String(ans) };
      }
      case 'add': {
        const a = r(12500, max), b = r(11500, max), ans = a + b;
        return { q: t(`Đặt tính rồi tính:  ${a} + ${b} = ?`, `Add:  ${a} + ${b} = ?`), opts: opts(ans, [ans + 100, ans - 100, ans + 1000]), ans: String(ans) };
      }
      case 'sub': {
        const a = r(40000, max), b = r(12500, a - 5000), ans = a - b;
        return { q: t(`Đặt tính rồi tính:  ${a} - ${b} = ?`, `Subtract:  ${a} - ${b} = ?`), opts: opts(ans, [ans + 100, ans - 100, ans + 1000]), ans: String(ans) };
      }
      case 'word_add': {
        const a = r(12400, 28500), b = r(11200, 24000), ans = a + b;
        return { q: t(`Đợt Một huyện vùng cao trồng được ${a} cây thông 🌲, đợt Hai trồng được ${b} cây thông. Cả hai đợt trồng được tất cả bao nhiêu cây?`, `Phase 1 planted ${a} pine trees 🌲 and Phase 2 planted ${b} trees. Total trees planted:`), opts: opts(ans, [ans + 100, ans - 100, ans + 1000]), ans: String(ans) };
      }
      case 'word_sub': {
        const a = r(35000, 65000), b = r(12000, 28000), ans = a - b;
        return { q: t(`Một kho lương thực có ${a} kg gạo, đã xuất đi cứu trợ ${b} kg gạo 🌾. Hỏi trong kho còn lại bao nhiêu ki-lô-gam gạo?`, `A warehouse had ${a} kg of rice 🌾 and shipped out ${b} kg. Remaining rice (kg):`), opts: opts(ans, [ans + 100, ans - 100, a + b]), ans: String(ans) };
      }
      case 'mul3467': {
        const a = pick([3, 4, 6, 7]), b = r(2, 10), ans = a * b;
        return { q: t(`Tính nhẩm:  ${a} × ${b} = ?`, `Multiply:  ${a} × ${b} = ?`), opts: opts(ans, [ans + a, ans - a, ans + 2]), ans: String(ans) };
      }
      case 'mul89': {
        const a = pick([8, 9]), b = r(2, 10), ans = a * b;
        return { q: t(`Tính nhẩm:  ${a} × ${b} = ?`, `Multiply:  ${a} × ${b} = ?`), opts: opts(ans, [ans + a, ans - a, ans + 1]), ans: String(ans) };
      }
      case 'mul21': {
        const a = r(14, 95), b = r(2, 9), ans = a * b;
        return { q: t(`Tính tích:  ${a} × ${b} = ?`, `Multiply:  ${a} × ${b} = ?`), opts: opts(ans, [ans + b, ans - b, ans + 10]), ans: String(ans) };
      }
      case 'mul31': {
        const a = r(115, 2400), b = r(2, 7), ans = a * b;
        return { q: t(`Tính tích:  ${a} × ${b} = ?`, `Multiply:  ${a} × ${b} = ?`), opts: opts(ans, [ans + 10, ans - 10, ans + 100]), ans: String(ans) };
      }
      case 'div3467': {
        const a = pick([3, 4, 6, 7]), b = r(2, 10), ans = b;
        return { q: t(`Tính nhẩm:  ${a * b} : ${a} = ?`, `Divide:  ${a * b} ÷ ${a} = ?`), opts: opts(ans, [b + 1, b - 1, b + 2]), ans: String(ans) };
      }
      case 'div89': {
        const a = pick([8, 9]), b = r(2, 10), ans = b;
        return { q: t(`Tính nhẩm:  ${a * b} : ${a} = ?`, `Divide:  ${a * b} ÷ ${a} = ?`), opts: opts(ans, [b + 1, b - 1, b + 2]), ans: String(ans) };
      }
      case 'div21': {
        const b = r(3, 8), q = r(12, 45), ans = q;
        return { q: t(`Tính thương:  ${b * q} : ${b} = ?`, `Divide:  ${b * q} ÷ ${b} = ?`), opts: opts(ans, [q + 1, q - 1, q + 10]), ans: String(ans) };
      }
      case 'div_rem': {
        if (r(0, 1)) {
          const b = r(4, 8), q = r(4, 9), rem = r(1, b - 1);
          return { q: t(`Số dư của phép chia ${b * q + rem} : ${b} là bao nhiêu?`, `What is the remainder of ${b * q + rem} ÷ ${b}?`), opts: opts(rem, [0, rem + 1, b]), ans: String(rem) };
        }
        const cap = pick([4, 6]), fullBoats = r(4, 8), rem = r(1, cap - 1), students = cap * fullBoats + rem, ans = fullBoats + 1;
        return { q: t(`Đoàn du lịch có ${students} bạn cần qua sông 🚣. Mỗi thuyền chở tối đa ${cap} bạn. Cần ÍT NHẤT bao nhiêu thuyền để chở hết cả đoàn?`, `${students} students need to cross a river 🚣. Each boat holds at most ${cap} students. Minimum number of boats needed:`), opts: opts(ans, [fullBoats, rem, ans + 1]), ans: String(ans) };
      }
      case 'find_mul': {
        const a = r(3, 9), x = r(3, 12), ans = x;
        return { q: t(`Tìm thừa số chưa biết:  [ ? ] × ${a} = ${a * x}`, `Find the missing factor:  [ ? ] × ${a} = ${a * x}`), opts: opts(ans, [x + 1, x - 1, a * x - a]), ans: String(ans) };
      }
      case 'find_div': {
        if (r(0, 1)) {
          const a = r(3, 9), q = r(3, 11), ans = a * q;
          return { q: t(`Tìm số bị chia:  [ ? ] : ${a} = ${q}`, `Find the dividend:  [ ? ] ÷ ${a} = ${q}`), opts: opts(ans, [ans + a, ans - a, q + a]), ans: String(ans) };
        }
        const divisor = r(3, 9), q = r(3, 9), dividend = divisor * q;
        return { q: t(`Tìm số chia:  ${dividend} : [ ? ] = ${q}`, `Find the divisor:  ${dividend} ÷ [ ? ] = ${q}`), opts: opts(divisor, [divisor + 1, divisor - 1, dividend - q]), ans: String(divisor) };
      }
      case 'order_ops': {
        const a = r(10, 35), b = r(3, 8), c = r(2, 6), ans = a + b * c;
        return { q: t(`Tính giá trị biểu thức:  ${a} + ${b} × ${c} = ?`, `Evaluate:  ${a} + ${b} × ${c} = ?`), opts: opts(ans, [(a + b) * c, ans + 2, ans - 2]), ans: String(ans) };
      }
      case 'parens': {
        const a = r(12, 28), b = r(4, 11), c = r(2, 5), ans = (a - b) * c;
        return { q: t(`Tính giá trị biểu thức:  (${a} - ${b}) × ${c} = ?`, `Evaluate:  (${a} - ${b}) × ${c} = ?`), opts: opts(ans, [Math.abs(a - b * c), ans + c, ans - c]), ans: String(ans) };
      }
      case 'times_more': {
        const a = r(6, 15), k = r(3, 7), ans = a * k;
        return { q: t(`Ngăn trên có ${a} quyển sách 📘, ngăn dưới có số sách GẤP ${k} LẦN ngăn trên. Hỏi ngăn dưới có bao nhiêu quyển sách?`, `Top shelf has ${a} books 📘. Bottom shelf has ${k} TIMES as many. Books on bottom shelf:`), opts: opts(ans, [a + k, ans + a, ans - k]), ans: String(ans) };
      }
      case 'times_less': {
        if (r(0, 1)) {
          const k = r(3, 6), ans = r(5, 14), a = ans * k;
          return { q: t(`Sợi dây dài ${a} m, sau khi cắt đi thì độ dài giảm đi ${k} lần. Hỏi sợi dây còn lại dài mấy mét?`, `${a} m scaled down (divided) by ${k} equals how many meters?`), opts: opts(ans, [a - k, ans + 2, ans - 1]), ans: String(ans) };
        }
        const small = r(4, 9), times = r(3, 8), big = small * times;
        return { q: t(`Băng giấy dài ${big} cm, băng giấy ngắn ${small} cm. Băng giấy dài gấp mấy lần băng giấy ngắn?`, `A ${big} cm strip is how many times as long as a ${small} cm strip?`), opts: opts(times, [big - small, times + 1, times + 2]), ans: String(times) };
      }
      case 'two_step': {
        const a = r(8, 15), k = r(2, 4), ans = a + a * k;
        return { q: t(`Thùng nhỏ đựng ${a} lít mật ong 🍯, thùng to đựng gấp ${k} lần thùng nhỏ. Hỏi CẢ HAI thùng đựng bao nhiêu lít mật ong?`, `Small jar has ${a} L of honey 🍯, large jar has ${k} times as much. How many liters in BOTH jars altogether?`), opts: opts(ans, [a * k, a + k, ans + a]), ans: String(ans) };
      }
      case 'unitary': {
        const n = r(3, 6), u = r(5, 12), m = r(4, 8), ans = u * m;
        return { q: t(`Xếp đều ${n * u} quả trứng 🥚 vào ${n} vỉ như nhau. Hỏi ${m} vỉ như thế có tất cả bao nhiêu quả trứng?`, `${n * u} eggs 🥚 are packed equally into ${n} trays. How many eggs are in ${m} trays?`), opts: opts(ans, [ans + u, Math.max(1, ans - u), n * u]), ans: String(ans) };
      }
      case 'roman_read': {
        const map = [[4, 'IV'], [6, 'VI'], [9, 'IX'], [11, 'XI'], [14, 'XIV'], [15, 'XV'], [19, 'XIX'], [20, 'XX']];
        const [num, rom] = pick(map);
        return { q: t(`Số La Mã "${rom}" đọc là số mấy?`, `What number does Roman numeral "${rom}" represent?`), opts: opts(num, [num + 1, Math.max(1, num - 1), num + 2]), ans: String(num) };
      }
      case 'roman_clock': {
        const map = [[3, 'III'], [4, 'IV'], [6, 'VI'], [8, 'VIII'], [9, 'IX'], [11, 'XI'], [12, 'XII']];
        const [num, rom] = pick(map);
        const ans = t(`${num} giờ`, `${num}:00`);
        return { q: t(`Trên đồng hồ mặt chữ số La Mã, kim dài chỉ đúng số XII, kim ngắn chỉ đúng số ${rom} 🕰️. Đồng hồ chỉ mấy giờ?`, `On a Roman numeral clock, minute hand is at XII and hour hand is at ${rom} 🕰️. What time is it?`), opts: sh([ans, t(`${(num % 12) + 1} giờ`, `${(num % 12) + 1}:00`), t(`${((num + 1) % 12) + 1} giờ`, `${((num + 1) % 12) + 1}:00`), t('10 giờ', '10:00')]), ans };
      }
      case 'km_m': {
        const k = r(2, 9), m = pick([0, 250, 500]), ans = `${k * 1000 + m} m`;
        return { q: m === 0 ? `${k} km = ___ m?` : t(`Đổi đơn vị: ${k} km ${m} m = ___ m?`, `Convert: ${k} km ${m} m = ___ m?`), opts: sh([ans, `${k * 100 + m} m`, `${k * 10000 + m} m`, `${k + m} m`]), ans };
      }
      case 'cm_mm': {
        if (r(0, 1)) {
          const c = r(2, 18), ans = `${c * 10} mm`;
          return { q: `${c} cm = ___ mm?`, opts: sh([ans, `${c * 100} mm`, `${c + 10} mm`, `${c * 1000} mm`]), ans };
        }
        const m = r(2, 6), ans = `${m * 1000} mm`;
        return { q: `${m} m = ___ mm?`, opts: sh([ans, `${m * 100} mm`, `${m * 10} mm`, `${m * 10000} mm`]), ans };
      }
      case 'kg_g': {
        const k = r(2, 8), g = pick([0, 200, 500]), ans = `${k * 1000 + g} g`;
        return { q: g === 0 ? `${k} kg = ___ g?` : t(`${k} kg ${g} g = ___ g?`, `${k} kg ${g} g = ___ g?`), opts: sh([ans, `${k * 100 + g} g`, `${k + g} g`, `${k * 10000} g`]), ans };
      }
      case 'l_ml_temp': {
        const mode = r(1, 3);
        if (mode === 1) {
          const l = r(1, 9), ans = `${l * 1000} ml`;
          return { q: t(`Đổi đơn vị dung tích:  ${l} lít = ___ ml?`, `Convert:  ${l} L = ___ mL?`), opts: sh([ans, `${l * 100} ml`, `${l * 10} ml`, `${l + 1000} ml`]), ans };
        }
        if (mode === 2) {
          const t1 = r(18, 26), inc = r(4, 9), ans = `${t1 + inc} °C`;
          return { q: t(`Buổi sáng nhiệt độ phòng là ${t1} °C 🌡️, buổi trưa nhiệt độ tăng thêm ${inc} °C. Nhiệt độ buổi trưa là:`, `Morning temperature is ${t1} °C 🌡️ and rises by ${inc} °C at noon. Noon temperature:`), opts: sh([ans, `${t1 - inc} °C`, `${t1 + inc + 2} °C`, `${t1 + inc - 2} °C`]), ans };
        }
        const bank = [
          { q: t('Nhiệt độ nước đá đang tan (đóng băng) ở điều kiện thường là bao nhiêu độ C? 🧊', 'Freezing point of water in Celsius 🧊 is:'), ans: '0 °C', opts: ['0 °C', '37 °C', '100 °C', '25 °C'] },
          { q: t('Nhiệt độ cơ thể người khỏe mạnh bình thường khoảng bao nhiêu độ C? 🌡️', 'Normal human body temperature 🌡️ is about:'), ans: '37 °C', opts: ['37 °C', '100 °C', '0 °C', '70 °C'] },
          { q: t('Nước sôi ở điều kiện bình thường có nhiệt độ là bao nhiêu độ C? ♨️', 'Boiling point of water ♨️ in Celsius is:'), ans: '100 °C', opts: ['100 °C', '50 °C', '37 °C', '90 °C'] },
          { q: t('Một chai nước suối nhỏ dung tích nửa lít (1/2 lít) tương ứng với bao nhiêu mi-li-lít?', 'Half a liter (1/2 L) equals how many milliliters (mL)?'), ans: '500 ml', opts: ['500 ml', '50 ml', '100 ml', '200 ml'] }
        ];
        return pick(bank);
      }
      case 'clock_exact': {
        const h = r(2, 10), m = pick([45, 50, 55]), nextH = h + 1, kem = 60 - m;
        const ans = t(`${nextH} giờ kém ${kem} phút`, `${kem} minutes to ${nextH}`);
        return { q: t(`Đồng hồ chỉ "${h} giờ ${m} phút" còn được đọc theo cách "giờ kém" là:`, `How else do we express ${h}:${m}?`), opts: sh([ans, t(`${h} giờ kém ${kem} phút`, `${kem} minutes to ${h}`), t(`${nextH} giờ ${kem} phút`, `${nextH}:${kem}`)]), ans };
      }
      case 'time_diff': {
        if (r(0, 1)) {
          const m31 = pick([1, 3, 5, 7, 8, 10, 12]), m30 = pick([4, 6, 9, 11]);
          const ask31 = r(0, 1) === 1;
          return {
            q: t(`Tháng ${ask31 ? m31 : m30} có tất cả bao nhiêu ngày? 📅`, `How many days are in Month ${ask31 ? m31 : m30}? 📅`),
            opts: [t('28 ngày', '28 days'), t('29 ngày', '29 days'), t('30 ngày', '30 days'), t('31 ngày', '31 days')],
            ans: ask31 ? t('31 ngày', '31 days') : t('30 ngày', '30 days')
          };
        }
        const h = r(6, 10), mStart = r(5, 25), dur = r(15, 34), ans = t(`${dur} phút`, `${dur} min`);
        return { q: t(`Lan bắt đầu học bài lúc ${h} giờ ${mStart} phút và học xong lúc ${h} giờ ${mStart + dur} phút. Lan đã học trong bao lâu?`, `Lan studied from ${h}:${mStart} to ${h}:${mStart + dur}. How long did she study?`), opts: sh([ans, t(`${dur + 10} phút`, `${dur + 10} min`), t(`${mStart} phút`, `${mStart} min`), t(`${dur - 5} phút`, `${dur - 5} min`)]), ans };
      }
      case 'money': {
        const a = r(2, 5) * 10, b = r(1, 4) * 10 + 5, ans = t(`${a + b}.000 đồng`, `${a + b},000 VND`);
        return { q: t(`Mua một hộp bút giá ${a}.000 đồng và một quyển truyện giá ${b}.000 đồng. Tổng số tiền phải trả là:`, `A pencil case costs ${a},000 VND and a storybook costs ${b},000 VND. Total cost:`), opts: sh([ans, t(`${a + b + 10}.000 đồng`, `${a + b + 10},000 VND`), t(`${a + b - 5}.000 đồng`, `${a + b - 5},000 VND`)]), ans };
      }
      case 'money_chg': {
        const p = r(3, 8) * 10 + 5, ans = t(`${100 - p}.000 đồng`, `${100 - p},000 VND`);
        return { q: t(`Mẹ đưa cô bán hàng tờ 100.000 đồng để mua gấu bông giá ${p}.000 đồng 🧸. Cô bán hàng trả lại bao nhiêu tiền thừa?`, `Pay 100,000 VND for a teddy bear costing ${p},000 VND 🧸. Change received:`), opts: sh([ans, t(`${100 - p + 10}.000 đồng`, `${100 - p + 10},000 VND`), t(`${100 - p - 10}.000 đồng`, `${100 - p - 10},000 VND`)]), ans };
      }
      case 'chart': {
        const a = r(25, 45), b = r(20, 40), c = r(15, 35), tot = a + b + c;
        return { q: t(`Bảng số liệu sách thư viện: Truyện tranh (${a} quyển), Khoa học (${b} quyển), Lịch sử (${c} quyển). Tổng số sách cả 3 loại là:`, `Library table: Comics (${a}), Science (${b}), History (${c}). Total books:`), opts: opts(tot, [a + b, tot + 10, tot - 5]), ans: String(tot) };
      }
      case 'prob': {
        const bank = [
          { q: t('Trong hộp có 1 quả bóng xanh 🔵, 1 bóng đỏ 🔴, 1 bóng vàng 🟡. Lấy ngẫu nhiên 1 quả bóng thì có mấy khả năng xảy ra về màu sắc?', 'A box has 1 blue 🔵, 1 red 🔴, and 1 yellow 🟡 ball. How many possible color outcomes when picking 1 ball?'), ans: t('3 khả năng', '3 outcomes'), opts: [t('1 khả năng', '1 outcome'), t('2 khả năng', '2 outcomes'), t('3 khả năng', '3 outcomes'), t('4 khả năng', '4 outcomes')] },
          { q: t('Tung đồng thời 1 đồng xu có hai mặt Sấp và Ngửa. Mặt xuất hiện phía trên có thể là:', 'When flipping a coin, the top face can be:'), ans: t('Mặt Sấp hoặc mặt Ngửa (2 khả năng)', 'Heads or Tails (2 outcomes)'), opts: [t('Mặt Sấp hoặc mặt Ngửa (2 khả năng)', 'Heads or Tails (2 outcomes)'), t('Chắc chắn là mặt Sấp', 'Certainly Heads'), t('Không thể ra mặt Ngửa', 'Impossible to get Tails')] },
          { q: t('Gieo một xúc xắc cân đối có 6 mặt (từ 1 đến 6 chấm) 🎲. Có bao nhiêu khả năng xảy ra đối với số chấm xuất hiện ở mặt trên?', 'When rolling a standard 6-sided die 🎲, how many possible outcomes are there?'), ans: t('6 khả năng (1, 2, 3, 4, 5 hoặc 6 chấm)', '6 outcomes (1 to 6)'), opts: [t('6 khả năng (1, 2, 3, 4, 5 hoặc 6 chấm)', '6 outcomes (1 to 6)'), t('2 khả năng', '2 outcomes'), t('4 khả năng', '4 outcomes'), t('1 khả năng', '1 outcome')] },
          { q: t('Trong hộp có 4 tấm thẻ ghi các số 2, 4, 6, 8. Rút ngẫu nhiên 1 tấm thẻ thì sự kiện "rút được thẻ ghi số CHẴN" là:', 'A box has cards 2, 4, 6, 8. Drawing an EVEN number is:'), ans: t('Chắc chắn xảy ra', 'Certain'), opts: [t('Chắc chắn xảy ra', 'Certain'), t('Không thể xảy ra', 'Impossible'), t('Chỉ có 1 khả năng', 'Only 1 outcome')] },
          { q: t('Trong hộp có 4 tấm thẻ ghi các số 2, 4, 6, 8. Rút ngẫu nhiên 1 tấm thẻ thì sự kiện "rút được thẻ ghi số 5" là:', 'A box has cards 2, 4, 6, 8. Drawing number 5 is:'), ans: t('Không thể xảy ra', 'Impossible'), opts: [t('Không thể xảy ra', 'Impossible'), t('Chắc chắn xảy ra', 'Certain'), t('Có thể xảy ra', 'Possible')] },
          { q: t('Vòng quay may mắn được chia thành 4 ô màu: Đỏ, Cam, Vàng, Lục. Quay 1 lần thì kim chỉ có thể dừng ở mấy màu khác nhau?', 'A spinner has 4 colors: Red, Orange, Yellow, Green. How many possible color outcomes?'), ans: t('4 khả năng', '4 outcomes'), opts: [t('4 khả năng', '4 outcomes'), t('2 khả năng', '2 outcomes'), t('3 khả năng', '3 outcomes'), t('5 khả năng', '5 outcomes')] }
        ];
        return pick(bank);
      }
      case 'circle': {
        const rad = r(4, 18), askDiam = r(0, 1) === 1;
        if (askDiam) {
          const ans = `${rad * 2} cm`;
          return { q: t(`Hình tròn tâm O có bán kính R = ${rad} cm. Độ dài đường kính của hình tròn đó là:`, `A circle has radius ${rad} cm. What is its diameter?`), opts: sh([ans, `${rad} cm`, `${rad + 2} cm`, `${rad * 4} cm`]), ans };
        }
        const diam = rad * 2, ans = `${rad} cm`;
        return { q: t(`Hình tròn tâm O có đường kính AB = ${diam} cm. Bán kính của hình tròn đó dài:`, `A circle has diameter ${diam} cm. What is its radius?`), opts: sh([ans, `${diam * 2} cm`, `${diam} cm`, `${rad + 2} cm`]), ans };
      }
      case 'midpoint': {
        const half = r(5, 22), len = half * 2, ans = `${half} cm`;
        return { q: t(`M là trung điểm của đoạn thẳng AB dài ${len} cm (A ─── M ─── B). Độ dài đoạn thẳng AM là:`, `M is the midpoint of segment AB (${len} cm). Find the length of AM:`), opts: sh([ans, `${len * 2} cm`, `${len} cm`, `${half + 3} cm`]), ans };
      }
      case 'perim_rect': {
        const a = r(7, 18), b = r(3, a - 2), ans = `${(a + b) * 2} cm`;
        return { q: t(`Chu vi hình chữ nhật có chiều dài ${a} cm và chiều rộng ${b} cm là:`, `Perimeter of a rectangle with length ${a} cm and width ${b} cm:`), opts: sh([ans, `${a + b} cm`, `${a * b} cm`, `${a * 2 + b} cm`]), ans };
      }
      case 'perim_sq': {
        if (r(0, 1)) {
          const a = r(4, 20), ans = `${a * 4} cm`;
          return { q: t(`Chu vi hình vuông có độ dài cạnh ${a} cm là:`, `Perimeter of a square with side ${a} cm:`), opts: sh([ans, `${a * a} cm`, `${a * 2} cm`, `${a + 4} cm`]), ans };
        }
        const side = r(5, 16), p = side * 4, ans = `${side} cm`;
        return { q: t(`Một hình vuông có chu vi bằng ${p} cm. Độ bài một cạnh của hình vuông đó là:`, `A square has perimeter ${p} cm. Find its side length:`), opts: sh([ans, `${p * 4} cm`, `${p / 2} cm`, `${side + 2} cm`]), ans };
      }
      case 'area_rect': {
        const a = r(6, 14), b = r(3, 9), ans = `${a * b} cm²`;
        return { q: t(`Diện tích hình chữ nhật có chiều dài ${a} cm và chiều rộng ${b} cm là:`, `Area of a rectangle (${a} cm × ${b} cm):`), opts: sh([ans, `${(a + b) * 2} cm²`, `${a + b} cm²`, `${a * b + 10} cm²`]), ans };
      }
      case 'area_sq': {
        const a = r(4, 12), ans = `${a * a} cm²`;
        return { q: t(`Diện tích hình vuông có cạnh ${a} cm là:`, `Area of a square with side ${a} cm:`), opts: sh([ans, `${a * 4} cm²`, `${a * 2} cm²`, `${a * a + 4} cm²`]), ans };
      }
      case 'frac': {
        const d = r(2, 9), k = r(3, 10), ans = k;
        return { q: t(`Đã tô màu 1/${d} của ${d * k} ngôi sao ⭐. Hỏi đã tô màu bao nhiêu ngôi sao?`, `What is 1/${d} of ${d * k} stars ⭐?`), opts: opts(ans, [k + 1, d * k - d, k + 2]), ans: String(ans) };
      }
      case 'solid_parts3': {
        const bank = [
          { q: t('Khối lập phương 🧊 (hoặc khối hộp chữ nhật) có tất cả bao nhiêu ĐỈNH?', 'How many VERTICES (corners) does a cube 🧊 have?'), ans: t('8 đỉnh', '8 vertices'), opts: [t('6 đỉnh', '6 vertices'), t('8 đỉnh', '8 vertices'), t('12 đỉnh', '12 vertices'), t('4 đỉnh', '4 vertices')] },
          { q: t('Khối lập phương (hoặc khối hộp chữ nhật) có tất cả bao nhiêu CẠNH?', 'How many EDGES does a cube or rectangular prism have?'), ans: t('12 cạnh', '12 edges'), opts: [t('6 cạnh', '6 edges'), t('8 cạnh', '8 edges'), t('12 cạnh', '12 edges'), t('10 cạnh', '10 edges')] },
          { q: t('Khối hộp chữ nhật 📦 có tất cả bao nhiêu MẶT?', 'How many FACES does a rectangular prism 📦 have?'), ans: t('6 mặt', '6 faces'), opts: [t('4 mặt', '4 faces'), t('6 mặt', '6 faces'), t('8 mặt', '8 faces'), t('12 mặt', '12 faces')] },
          { q: t('Các mặt của một KHỐI LẬP PHƯƠNG đều là hình phẳng gì?', 'What 2D shape are all the faces of a CUBE?'), ans: t('Hình vuông bằng nhau', 'Identical squares'), opts: [t('Hình vuông bằng nhau', 'Identical squares'), t('Hình tam giác', 'Triangles'), t('Hình tròn', 'Circles'), t('Hình ngũ giác', 'Pentagons')] },
          { q: t('Các mặt của một KHỐI HỘP CHỮ NHẬT đều là hình phẳng gì?', 'What 2D shape are the faces of a RECTANGULAR PRISM?'), ans: t('Hình chữ nhật', 'Rectangles'), opts: [t('Hình chữ nhật', 'Rectangles'), t('Hình tròn', 'Circles'), t('Hình tam giác', 'Triangles'), t('Hình lục giác', 'Hexagons')] },
          { q: t('Tổng số MẶT của 2 khối lập phương rời nhau là bao nhiêu mặt?', 'How many faces do 2 separate cubes have in total?'), ans: t('12 mặt', '12 faces'), opts: [t('12 mặt', '12 faces'), t('6 mặt', '6 faces'), t('16 mặt', '16 faces'), t('10 mặt', '10 faces')] },
          { q: t('Tổng số ĐỈNH của 2 khối hộp chữ nhật rời nhau là bao nhiêu đỉnh?', 'How many vertices (corners) do 2 separate rectangular prisms have in total?'), ans: t('16 đỉnh', '16 vertices'), opts: [t('16 đỉnh', '16 vertices'), t('8 đỉnh', '8 vertices'), t('12 đỉnh', '12 vertices'), t('24 đỉnh', '24 vertices')] },
          { q: t('Một chiếc lồng đèn khung gỗ dạng khối lập phương được ghép từ các thanh tre làm cạnh. Cần bao nhiêu thanh tre làm đủ các cạnh của khối lập phương?', 'How many wooden sticks are needed to build all the edges of 1 cube frame?'), ans: t('12 thanh tre', '12 sticks'), opts: [t('12 thanh tre', '12 sticks'), t('8 thanh tre', '8 sticks'), t('6 thanh tre', '6 sticks'), t('10 thanh tre', '10 sticks')] }
        ];
        return pick(bank);
      }
      default: return { q: '7 × 8 = ?', opts: ['54', '56', '64', '48'], ans: '56' };
    }
  };
})();
