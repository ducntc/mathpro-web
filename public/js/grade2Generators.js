// public/js/grade2Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE2_TOPICS = [
    { code:'A', title:t('Đếm, Tia số & Quy luật đến 1000','Counting, Number Lines & Patterns to 1,000'), skills:[
      {id:'g2-a-1',title:t('Đếm cách 2, 5, 10, 100','Skip-count by 2, 5, 10, 100'),free:true,type:'skip',max:100},
      {id:'g2-a-2',title:t('Số liền trước, số liền sau đến 1000','Before and after numbers to 1,000'),free:false,type:'neighbor',max:999}
    ]},
    { code:'B', title:t('So sánh & Sắp xếp số có 3 chữ số','Comparing & Ordering 3-Digit Numbers'), skills:[
      {id:'g2-b-1',title:t('So sánh hai số có 3 chữ số','Compare 3-digit numbers'),free:true,type:'cmp',max:999},
      {id:'g2-b-2',title:t('Tìm số lớn nhất, số bé nhất','Greatest and least numbers'),free:false,type:'minmax',max:999}
    ]},
    { code:'C', title:t('Thành phần của Phép cộng & Phép trừ','Terms of Addition & Subtraction'), skills:[
      {id:'g2-c-1',title:t('Số hạng – Tổng','Addends and Sum'),free:false,type:'term_sum',max:90},
      {id:'g2-c-2',title:t('Số bị trừ – Số trừ – Hiệu','Minuend, Subtrahend, and Difference'),free:false,type:'term_diff',max:90}
    ]},
    { code:'D', title:t('Phép cộng qua 10 trong phạm vi 20','Addition across 10 within 20'), skills:[
      {id:'g2-d-1',title:t('Cộng nhẩm qua 10 (Gộp cho đủ chục rồi cộng)','Add across 10 within 20'),free:false,type:'add_over10',max:20},
      {id:'g2-d-2',title:t('Tìm số hạng chưa biết trong phạm vi 20','Find the missing addend within 20'),free:false,type:'miss_add20',max:20}
    ]},
    { code:'E', title:t('Phép trừ qua 10 trong phạm vi 20','Subtraction across 10 within 20'), skills:[
      {id:'g2-e-1',title:t('Trừ nhẩm qua 10 (11 - 5, 14 - 8...)','Subtract across 10 within 20'),free:false,type:'sub_over10',max:20},
      {id:'g2-e-2',title:t('Tìm số bị trừ / số trừ trong phạm vi 20','Complete subtraction sentences'),free:false,type:'miss_sub20',max:20}
    ]},
    { code:'F', title:t('Cộng 2 chữ số (Tròn chục & Không nhớ)','2-Digit Addition (Multiples of 10 & No Regrouping)'), skills:[
      {id:'g2-f-1',title:t('Phép cộng có tổng là số tròn chục (26 + 14)','Add to make multiples of 10'),free:false,type:'add_to_tens',max:90},
      {id:'g2-f-2',title:t('Cộng hai số có 2 chữ số (không nhớ)','Add 2-digit numbers (no regrouping)'),free:false,type:'add2_noreg',max:99}
    ]},
    { code:'G', title:t('Phép cộng có nhớ trong phạm vi 100','2-Digit Addition (With Regrouping)'), skills:[
      {id:'g2-g-1',title:t('Cộng có nhớ trong phạm vi 100','Add 2-digit numbers with regrouping'),free:true,type:'add2_reg',max:99},
      {id:'g2-g-2',title:t('Bài toán về NHIỀU HƠN một số đơn vị','Word problems: "more than"'),free:false,type:'word_more',max:99}
    ]},
    { code:'H', title:t('Phép trừ có nhớ trong phạm vi 100','2-Digit Subtraction (With Regrouping)'), skills:[
      {id:'g2-h-1',title:t('Trừ có nhớ trong phạm vi 100','Subtract 2-digit numbers with regrouping'),free:false,type:'sub2_reg',max:99},
      {id:'g2-h-2',title:t('Bài toán về ÍT HƠN một số đơn vị','Word problems: "fewer than"'),free:false,type:'word_less',max:99}
    ]},
    { code:'I', title:t('Phép cộng các số có 3 chữ số','3-Digit Addition'), skills:[
      {id:'g2-i-1',title:t('Cộng nhẩm các số tròn trăm, tròn chục','Add multiples of 100 and 10'),free:false,type:'add100',max:900},
      {id:'g2-i-2',title:t('Cộng các số có 3 chữ số (phạm vi 1000)','Add 3-digit numbers within 1,000'),free:false,type:'add3',max:999}
    ]},
    { code:'J', title:t('Phép trừ các số có 3 chữ số','3-Digit Subtraction'), skills:[
      {id:'g2-j-1',title:t('Trừ nhẩm các số tròn trăm','Subtract multiples of 100'),free:false,type:'sub100',max:900},
      {id:'g2-j-2',title:t('Trừ các số có 3 chữ số (phạm vi 1000)','Subtract 3-digit numbers within 1,000'),free:false,type:'sub3',max:999}
    ]},
    { code:'K', title:t('Cấu tạo số: Trăm, Chục, Đơn vị','Place Value: Hundreds, Tens, Ones'), skills:[
      {id:'g2-k-1',title:t('Phân tích số thành Trăm, Chục, Đơn vị','Place value models up to hundreds'),free:false,type:'place3',max:999},
      {id:'g2-k-2',title:t('Viết số thành tổng các trăm, chục, đơn vị','Expanded form of 3-digit numbers'),free:false,type:'compose3',max:999}
    ]},
    { code:'L', title:t('Biểu thức 2 bước & Tìm thành phần chưa biết','Two-Step Expressions & Unknowns'), skills:[
      {id:'g2-l-1',title:t('Tính dãy phép tính cộng trừ 2 bước','Add and subtract: two-step'),free:false,type:'mixed',max:50},
      {id:'g2-l-2',title:t('Tìm số chưa biết trong phép cộng / trừ đến 100','Find unknown in add/sub within 100'),free:false,type:'miss_100',max:90}
    ]},
    { code:'M', title:t('Ước lượng & Tia số','Estimation & Number Lines'), skills:[
      {id:'g2-m-1',title:t('Ước lượng nhóm đồ vật & Số tròn chục gần nhất','Estimate to the nearest ten'),free:false,type:'round10',max:99},
      {id:'g2-m-2',title:t('Tìm số còn thiếu trên tia số','Missing numbers on a number line'),free:false,type:'num_line2',max:100}
    ]},
    { code:'N', title:t('Tiền Việt Nam','Vietnamese Currency'), skills:[
      {id:'g2-n-1',title:t('Cộng trừ tiền trong phạm vi 100 nghìn đồng','Add & subtract money'),free:false,type:'money',max:100},
      {id:'g2-n-2',title:t('Tính tiền trả lại khi mua sắm','Making change when shopping'),free:false,type:'money_chg',max:100}
    ]},
    { code:'O', title:t('Ngày – Giờ & Xem lịch','Time & Calendar'), skills:[
      {id:'g2-o-1',title:t('Xem đồng hồ (15 phút, 30 phút & Giờ chiều/tối)','Read clocks (15, 30 mins & PM hours)'),free:false,type:'clock',max:12},
      {id:'g2-o-2',title:t('Xem lịch: Ngày – Giờ, Ngày – Tháng','Calendar: days, hours & months'),free:false,type:'calendar',max:12}
    ]},
    { code:'P', title:t('Đơn vị đo độ dài (cm, dm, m, km)','Length Units (cm, dm, m, km)'), skills:[
      {id:'g2-p-1',title:t('Đổi đơn vị đề-xi-mét (dm) và xăng-ti-mét (cm)','Convert dm and cm'),free:false,type:'dm_cm',max:20},
      {id:'g2-p-2',title:t('Đổi đơn vị mét (m), đề-xi-mét (dm) và ki-lô-mét (km)','Convert m, dm, and km'),free:false,type:'m_cm',max:10}
    ]},
    { code:'Q', title:t('Khối lượng (kg) & Dung tích (lít)','Mass (kg) & Capacity (L)'), skills:[
      {id:'g2-q-1',title:t('Bài toán thực tế về Dung tích (lít)','Capacity word problems (liters)'),free:false,type:'word_liters',max:50},
      {id:'g2-q-2',title:t('Bài toán thực tế về Khối lượng (ki-lô-gam)','Mass word problems (kilograms)'),free:false,type:'word_kg',max:50}
    ]},
    { code:'R', title:t('Thu thập, Kiểm đếm & Biểu đồ tranh','Tally & Picture Graphs'), skills:[
      {id:'g2-r-1',title:t('Đọc số liệu từ bảng kiểm đếm & biểu đồ tranh','Interpret tally & picture charts'),free:false,type:'chart_read2',max:30},
      {id:'g2-r-2',title:t('So sánh hơn kém số liệu trên biểu đồ','Compare chart values'),free:false,type:'chart_cmp2',max:30}
    ]},
    { code:'S', title:t('Đường gấp khúc, Hình tứ giác & Khối trụ – cầu','Geometry & 3D Shapes'), skills:[
      {id:'g2-s-1',title:t('Tính độ dài đường gấp khúc & Chu vi tam giác, tứ giác','Length of broken lines & polygons'),free:false,type:'polyline',max:20},
      {id:'g2-s-2',title:t('Nhận biết Khối trụ và Khối cầu thực tế','Identify cylinders and spheres'),free:false,type:'cyl_sphere2',max:10}
    ]},
    { code:'T', title:t('Phép nhân (Bảng nhân 2 và Bảng nhân 5)','Multiplication (Tables of 2 & 5)'), skills:[
      {id:'g2-t-1',title:t('Từ tổng các số hạng bằng nhau đến phép nhân & Thừa số – Tích','Repeated addition & Factors'),free:true,type:'rep_add_mul',max:10},
      {id:'g2-t-2',title:t('Bảng nhân 2 và Bảng nhân 5','Multiply by 2 and 5'),free:false,type:'mul25',max:10}
    ]},
    { code:'U', title:t('Phép chia (Bảng chia 2 và Bảng chia 5)','Division (Tables of 2 & 5)'), skills:[
      {id:'g2-u-1',title:t('Bảng chia 2, Bảng chia 5 & Số bị chia – Số chia – Thương','Divide by 2 and 5'),free:false,type:'div25',max:10},
      {id:'g2-u-2',title:t('Toán có lời văn phép nhân và phép chia 2, 5','Word problems: multiply & divide by 2, 5'),free:false,type:'word_md25',max:10}
    ]},
    { code:'V', title:t('Khả năng xảy ra của sự kiện & Chia đều','Probability Events & Equal Sharing'), skills:[
      {id:'g2-v-1',title:t('Chắc chắn – Có thể – Không thể','Certain, possible, or impossible'),free:false,type:'prob_2',max:10},
      {id:'g2-v-2',title:t('Bài toán chia đều thành 2 hoặc 5 nhóm bằng nhau','Equal sharing into 2 or 5 groups'),free:false,type:'share_25',max:50}
    ]}
  ];

  window.generateGrade2Question = function (type, max = 100) {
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
      case 'skip': {
        const st = pick([2, 5, 10, 100]), a = st * r(1, 5), ans = a + st * 3;
        return { q: t(`Điền số tiếp theo vào dãy quy luật: ${a}, ${a + st}, ${a + st * 2}, ___`, `Find the next number: ${a}, ${a + st}, ${a + st * 2}, ___`), opts: opts(ans, [ans + st, ans - 1, ans + 2]), ans: String(ans) };
      }
      case 'neighbor': {
        const n = r(101, max - 1), nx = r(0, 1), ans = nx ? n + 1 : n - 1;
        return { q: t(`Số ${nx ? 'LIỀN SAU' : 'LIỀN TRƯỚC'} của số ${n} là:`, `What number comes right ${nx ? 'AFTER' : 'BEFORE'} ${n}?`), opts: opts(ans, [n, nx ? n - 1 : n + 1, ans + 10]), ans: String(ans) };
      }
      case 'cmp': {
        const a = r(100, max), b = r(100, max);
        return { q: t(`So sánh hai số có 3 chữ số:  ${a}  ___  ${b}`, `Compare:  ${a}  ___  ${b}`), opts: ['<', '>', '='], ans: a < b ? '<' : (a > b ? '>' : '=') };
      }
      case 'minmax': {
        const arr = [r(100, 320), r(321, 580), r(581, 790), r(791, 999)], m = r(0, 1);
        const ans = m ? Math.max(...arr) : Math.min(...arr), shA = sh(arr);
        return { q: t(`Số nào ${m ? 'LỚN NHẤT' : 'BÉ NHẤT'} trong các số: ${shA.join(', ')}?`, `Which number is the ${m ? 'GREATEST' : 'LEAST'}: ${shA.join(', ')}?`), opts: shA.map(String), ans: String(ans) };
      }
      case 'term_sum': {
        const a = r(15, 48), b = r(12, 45), ans = a + b;
        return { q: t(`Biết hai SỐ HẠNG lần lượt là ${a} và ${b}. Hỏi TỔNG của hai số đó bằng bao nhiêu?`, `The addends are ${a} and ${b}. What is their SUM?`), opts: opts(ans, [Math.abs(a - b), ans + 10, ans + 1]), ans: String(ans) };
      }
      case 'term_diff': {
        const a = r(45, 95), b = r(12, 38), ans = a - b;
        return { q: t(`Biết SỐ BỊ TRỪ là ${a} và SỐ TRỪ là ${b}. Hỏi HIỆU của hai số đó bằng bao nhiêu?`, `The minuend is ${a} and the subtrahend is ${b}. What is the DIFFERENCE?`), opts: opts(ans, [a + b, ans + 10, ans - 1]), ans: String(ans) };
      }
      case 'add_over10': {
        const a = r(6, 9), b = r(11 - a, 9), ans = a + b;
        return { q: t(`Gộp cho đủ chục rồi cộng qua 10:  ${a} + ${b} = ?`, `Mental math across 10:  ${a} + ${b} = ?`), opts: opts(ans, [ans + 1, ans - 1, ans + 2]), ans: String(ans) };
      }
      case 'miss_add20': {
        const a = r(6, 9), ans = r(11 - a, 9), tot = a + ans;
        return { q: t(`Điền số hạng còn thiếu:  ${a} + [ ? ] = ${tot}`, `Find the missing addend:  ${a} + [ ? ] = ${tot}`), opts: opts(ans, [ans + 1, ans - 1, ans + 2]), ans: String(ans) };
      }
      case 'sub_over10': {
        const tot = r(11, 18), b = r(tot - 9, 9), ans = tot - b;
        return { q: t(`Trừ nhẩm qua 10:  ${tot} - ${b} = ?`, `Mental math across 10:  ${tot} - ${b} = ?`), opts: opts(ans, [ans + 1, ans - 1, ans + 2]), ans: String(ans) };
      }
      case 'miss_sub20': {
        const b = r(4, 9), res = r(4, 9), ans = b + res;
        return { q: t(`Tìm số bị trừ chưa biết:  [ ? ] - ${b} = ${res}`, `Complete:  [ ? ] - ${b} = ${res}`), opts: opts(ans, [Math.abs(res - b), ans + 1, ans - 1]), ans: String(ans) };
      }
      case 'add_to_tens': {
        const t1 = r(1, 5), o1 = r(2, 8), t2 = r(1, 8 - t1), o2 = 10 - o1, a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a + b;
        return { q: t(`Tính tổng tròn chục:  ${a} + ${b} = ?`, `Add to make a multiple of 10:  ${a} + ${b} = ?`), opts: opts(ans, [ans - 10, ans + 10, ans + o1]), ans: String(ans) };
      }
      case 'add2_noreg': {
        const t1 = r(2, 5), o1 = r(1, 5), t2 = r(1, 9 - t1), o2 = r(1, 9 - o1), a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a + b;
        return { q: t(`Tính (không nhớ):  ${a} + ${b} = ?`, `Add:  ${a} + ${b} = ?`), opts: opts(ans, [ans + 1, ans + 10, ans - 1]), ans: String(ans) };
      }
      case 'add2_reg': {
        const t1 = r(1, 5), o1 = r(5, 9), t2 = r(1, 8 - t1), o2 = r(10 - o1, 9), a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a + b;
        return { q: t(`Tính phép cộng có nhớ:  ${a} + ${b} = ?`, `Add with regrouping:  ${a} + ${b} = ?`), opts: opts(ans, [ans - 10, ans + 1, ans - 1]), ans: String(ans) };
      }
      case 'word_more': {
        const a = r(18, 56), b = r(7, 29), ans = a + b;
        const stories = [
          t(`Tổ Một gấp được ${a} ngôi sao ⭐, Tổ Hai gấp được NHIỀU HƠN Tổ Một ${b} ngôi sao. Hỏi Tổ Hai gấp được bao nhiêu ngôi sao?`, `Group 1 folded ${a} stars ⭐. Group 2 folded ${b} MORE stars than Group 1. How many stars did Group 2 fold?`),
          t(`Cây cam nhà bà có ${a} quả 🍊, cây quýt có NHIỀU HƠN cây cam ${b} quả. Hỏi cây quýt có bao nhiêu quả?`, `Grandma's orange tree has ${a} fruits 🍊. The tangerine tree has ${b} MORE fruits. How many tangerines are there?`)
        ];
        return { q: pick(stories), opts: opts(ans, [Math.abs(a - b), ans - 10, ans + 1]), ans: String(ans) };
      }
      case 'sub2_reg': {
        const t1 = r(3, 9), o1 = r(1, 5), t2 = r(1, t1 - 1), o2 = r(o1 + 1, 9), a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a - b;
        return { q: t(`Tính phép trừ có nhớ:  ${a} - ${b} = ?`, `Subtract with regrouping:  ${a} - ${b} = ?`), opts: opts(ans, [ans + 10, ans + 1, ans - 1]), ans: String(ans) };
      }
      case 'word_less': {
        const a = r(35, 84), b = r(8, 27), ans = a - b;
        const stories = [
          t(`Bao gạo nặng ${a} kg, bao ngô nhẹ (ÍT HƠN) bao gạo ${b} kg. Hỏi bao ngô nặng bao nhiêu ki-lô-gam?`, `A rice bag weighs ${a} kg. A corn bag weighs ${b} kg LESS than the rice bag. How much does the corn bag weigh?`),
          t(`Lớp 2A vẽ được ${a} bức tranh 🎨, Lớp 2B vẽ được ÍT HƠN Lớp 2A ${b} bức tranh. Hỏi Lớp 2B vẽ được bao nhiêu bức tranh?`, `Class 2A painted ${a} pictures 🎨. Class 2B painted ${b} FEWER pictures. How many pictures did Class 2B paint?`)
        ];
        return { q: pick(stories), opts: opts(ans, [a + b, ans + 10, ans - 1]), ans: String(ans) };
      }
      case 'add100': {
        const a = r(1, 5) * 100, b = r(1, 9 - a / 100) * 100, ans = a + b;
        return { q: t(`Tính nhẩm các số tròn trăm:  ${a} + ${b} = ?`, `Add hundreds:  ${a} + ${b} = ?`), opts: opts(ans, [ans + 100, Math.max(100, ans - 100), (a + b) / 10]), ans: String(ans) };
      }
      case 'add3': {
        const a = r(125, 550), b = r(115, 420), ans = a + b;
        return { q: t(`Tính:  ${a} + ${b} = ?`, `Add:  ${a} + ${b} = ?`), opts: opts(ans, [ans + 10, ans - 10, ans + 100]), ans: String(ans) };
      }
      case 'sub100': {
        const a = r(4, 9) * 100, b = r(1, a / 100 - 1) * 100, ans = a - b;
        return { q: t(`Tính nhẩm các số tròn trăm:  ${a} - ${b} = ?`, `Subtract hundreds:  ${a} - ${b} = ?`), opts: opts(ans, [ans + 100, Math.max(100, ans - 100), a + b]), ans: String(ans) };
      }
      case 'sub3': {
        const a = r(450, 980), b = r(120, 410), ans = a - b;
        return { q: t(`Tính:  ${a} - ${b} = ?`, `Subtract:  ${a} - ${b} = ?`), opts: opts(ans, [ans + 10, ans - 10, ans + 100]), ans: String(ans) };
      }
      case 'place3': {
        const h = r(1, 9), te = r(0, 9), o = r(0, 9), ans = t(`${h} trăm, ${te} chục, ${o} đơn vị`, `${h} hundreds, ${te} tens, ${o} ones`);
        return { q: t(`Số ${h * 100 + te * 10 + o} gồm:`, `${h * 100 + te * 10 + o} consists of:`), opts: sh([ans, t(`${te} trăm, ${h} chục, ${o} đơn vị`, `${te} hundreds, ${h} tens, ${o} ones`), t(`${h} trăm, ${o} chục, ${te} đơn vị`, `${h} hundreds, ${o} tens, ${te} ones`)]), ans };
      }
      case 'compose3': {
        const h = r(1, 9), te = r(1, 9), o = r(1, 9), ans = `${h * 100} + ${te * 10} + ${o}`;
        return { q: t(`Viết số ${h * 100 + te * 10 + o} thành tổng các trăm, chục, đơn vị:`, `Write ${h * 100 + te * 10 + o} in expanded form:`), opts: sh([ans, `${h} + ${te} + ${o}`, `${h * 100} + ${o * 10} + ${te}`, `${h * 10} + ${te * 10} + ${o}`]), ans };
      }
      case 'mixed': {
        const a = r(25, 55), b = r(12, 30), c = r(8, 25), ans = a + b - c;
        return { q: t(`Tính từ trái sang phải:  ${a} + ${b} - ${c} = ?`, `Calculate:  ${a} + ${b} - ${c} = ?`), opts: opts(ans, [ans + 10, ans - 1, a + b + c]), ans: String(ans) };
      }
      case 'miss_100': {
        const a = r(18, 45), ans = r(15, 45), tot = a + ans;
        return { q: t(`Tìm số còn thiếu:  ${a} + [ ? ] = ${tot}`, `Find the unknown:  ${a} + [ ? ] = ${tot}`), opts: opts(ans, [tot + a, ans + 10, ans - 1]), ans: String(ans) };
      }
      case 'round10': {
        const n = r(12, 88);
        if (n % 10 === 5) return { q: t('Số 38 gần với số tròn chục nào nhất?', 'Which multiple of 10 is 38 closest to?'), opts: ['40', '30', '50', '20'], ans: '40' };
        const ans = Math.round(n / 10) * 10;
        return { q: t(`Trên tia số, số ${n} gần với số tròn chục nào nhất?`, `Which multiple of 10 is ${n} closest to?`), opts: opts(ans, [Math.floor(n / 10) * 10, Math.ceil(n / 10) * 10, ans + 10]), ans: String(ans) };
      }
      case 'num_line2': {
        const start = r(2, 7) * 10, step = pick([2, 5, 10]), ans = start + step * 2;
        return { q: t(`Điền số còn thiếu trên tia số:\n${start} ── ${start + step} ── [ ? ] ── ${start + step * 3}`, `Find the missing number on the number line:\n${start} ── ${start + step} ── [ ? ] ── ${start + step * 3}`), opts: opts(ans, [ans + 1, ans - 1, ans + step]), ans: String(ans) };
      }
      case 'money': {
        const a = pick([10, 20, 50]), b = pick([5, 10, 20]), ans = t(`${a + b} nghìn đồng`, `$${a + b}`);
        return { q: t(`Ví của mẹ có 1 tờ ${a} nghìn đồng và 1 tờ ${b} nghìn đồng 💵. Tổng số tiền là:`, `Mom has a $${a} bill and a $${b} bill 💵. Total amount:`), opts: sh([ans, t(`${a + b + 5} nghìn đồng`, `$${a + b + 5}`), t(`${a + b + 10} nghìn đồng`, `$${a + b + 10}`), t(`${Math.abs(a - b)} nghìn đồng`, `$${Math.abs(a - b)}`)]), ans };
      }
      case 'money_chg': {
        const p = r(15, 45), ans = t(`${50 - p} nghìn đồng`, `$${50 - p}`);
        return { q: t(`Đưa tờ 50 nghìn đồng để mua hộp bút màu giá ${p} nghìn đồng 🖍️. Tiền trả lại là:`, `Pay $50 for crayons costing $${p} 🖍️. Change received:`), opts: sh([ans, t(`${50 - p + 10} nghìn đồng`, `$${50 - p + 10}`), t(`${50 - p - 5} nghìn đồng`, `$${50 - p - 5}`), t(`${p} nghìn đồng`, `$${p}`)]), ans };
      }
      case 'clock': {
        if (r(0, 1)) {
          const h = r(1, 11), m = pick([15, 30]), ans = t(`${h} giờ ${m} phút`, `${h}:${m}`);
          return { q: t(`Đồng hồ có kim ngắn qua số ${h}, kim dài chỉ số ${m === 15 ? 3 : 6} 🕒. Hỏi là mấy giờ?`, `Hour hand past ${h}, minute hand on ${m === 15 ? 3 : 6} 🕒. What time is it?`), opts: sh([ans, t(`${h} giờ đúng`, `${h}:00`), t(`${h + 1} giờ ${m} phút`, `${h + 1}:${m}`)]), ans };
        }
        const pm = r(1, 9), h24 = pm + 12, ans = t(`${h24} giờ`, `${h24}:00`);
        return { q: t(`Lúc ${pm} giờ chiều (hoặc tối) ứng với mấy giờ trên đồng hồ điện tử 24 giờ?`, `What is ${pm}:00 PM in 24-hour clock format?`), opts: sh([ans, t(`${pm + 10} giờ`, `${pm + 10}:00`), t(`${h24 + 2} giờ`, `${h24 + 2}:00`)]), ans };
      }
      case 'calendar': {
        const mode = r(1, 3);
        if (mode === 1) {
          const d1 = r(3, 21), ans = t(`Ngày ${d1 + 7}`, `May ${d1 + 7}`);
          return { q: t(`Chủ nhật tuần này là ngày ${d1} tháng 5 📅. Vậy Chủ nhật tuần sau là ngày mấy tháng 5?`, `This Sunday is May ${d1} 📅. What date is next Sunday?`), opts: sh([ans, t(`Ngày ${d1 + 5}`, `May ${d1 + 5}`), t(`Ngày ${d1 + 6}`, `May ${d1 + 6}`), t(`Ngày ${d1 + 10}`, `May ${d1 + 10}`)]), ans };
        }
        if (mode === 2) {
          const d2 = r(10, 28), ans = t(`Ngày ${d2 - 7}`, `June ${d2 - 7}`);
          return { q: t(`Thứ Bảy tuần này là ngày ${d2} tháng 6 📅. Vậy Thứ Bảy tuần trước là ngày mấy tháng 6?`, `This Saturday is June ${d2} 📅. What date was last Saturday?`), opts: sh([ans, t(`Ngày ${d2 - 5}`, `June ${d2 - 5}`), t(`Ngày ${d2 - 6}`, `June ${d2 - 6}`), t(`Ngày ${d2 + 7}`, `June ${d2 + 7}`)]), ans };
        }
        const bank = [
          { q: t('Một ngày (tính cả ngày và đêm) có tất cả bao nhiêu giờ?', 'How many hours are there in one full day?'), opts: [t('24 giờ', '24 hours'), t('12 giờ', '12 hours'), t('60 giờ', '60 hours'), t('10 giờ', '10 hours')], ans: t('24 giờ', '24 hours') },
          { q: t('Một năm có tất cả bao nhiêu tháng?', 'How many months are there in one year?'), opts: [t('12 tháng', '12 months'), t('10 tháng', '10 months'), t('7 tháng', '7 months'), t('24 tháng', '24 months')], ans: t('12 tháng', '12 months') },
          { q: t('Hai ngày có tất cả bao nhiêu giờ?', 'How many hours are there in 2 full days?'), opts: [t('48 giờ', '48 hours'), t('24 giờ', '24 hours'), t('36 giờ', '36 hours'), t('20 giờ', '20 hours')], ans: t('48 giờ', '48 hours') },
          { q: t('Một giờ có bao nhiêu phút?', 'How many minutes are in 1 hour?'), opts: [t('60 phút', '60 minutes'), t('30 phút', '30 minutes'), t('24 phút', '24 minutes'), t('100 phút', '100 minutes')], ans: t('60 phút', '60 minutes') }
        ];
        return pick(bank);
      }
      case 'dm_cm': {
        const d = r(2, 15), ans = `${d * 10} cm`;
        return { q: t(`Đổi đơn vị độ dài:  ${d} dm = ___ cm?`, `Convert:  ${d} dm = ___ cm?`), opts: sh([ans, `${d * 100} cm`, `${d + 10} cm`, `${d} cm`]), ans };
      }
      case 'm_cm': {
        const mode = r(0, 2), m = r(2, 9);
        if (mode === 0) return { q: `${m} m = ___ cm?`, opts: sh([`${m * 100} cm`, `${m * 10} cm`, `${m * 1000} cm`, `${m + 100} cm`]), ans: `${m * 100} cm` };
        if (mode === 1) return { q: `${m} m = ___ dm?`, opts: sh([`${m * 10} dm`, `${m * 100} dm`, `${m + 10} dm`, `${m * 1000} dm`]), ans: `${m * 10} dm` };
        return { q: `1 km = ___ m?`, opts: sh(['1000 m', '100 m', '10 m', '500 m']), ans: '1000 m' };
      }
      case 'word_liters': {
        const a = r(15, 38), b = r(12, 29), ans = `${a + b} lít`;
        return { q: t(`Can thứ nhất đựng ${a} lít nước mắm, can thứ hai đựng ${b} lít. Cả hai can đựng tất cả bao nhiêu lít?`, `Can A holds ${a} L and Can B holds ${b} L. Total liters:`), opts: sh([ans, `${Math.abs(a - b)} lít`, `${a + b + 10} lít`, `${a + b - 2} lít`]), ans };
      }
      case 'word_kg': {
        const a = r(40, 85), b = r(15, a - 10), ans = `${a - b} kg`;
        return { q: t(`Cửa hàng có ${a} kg xoài chín 🥭, buổi sáng đã bán ${b} kg. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam xoài?`, `A shop had ${a} kg of mangoes 🥭 and sold ${b} kg. Remaining mangoes:`), opts: sh([ans, `${a + b} kg`, `${a - b + 10} kg`, `${a - b - 2} kg`]), ans };
      }
      case 'chart_read2': {
        const a = r(6, 14), b = r(5, 12), c = r(4, 10), ans = a + b + c;
        return { q: t(`Biểu đồ tranh trái cây yêu thích của tổ:\n🍎 Táo: ${a} bạn  |  🍌 Chuối: ${b} bạn  |  🍓 Dâu: ${c} bạn\nCả tổ có tất cả bao nhiêu bạn tham gia bình chọn?`, `Fruit survey:\n🍎 (${a}) | 🍌 (${b}) | 🍓 (${c})\nHow many students voted in total?`), opts: opts(ans, [a + b, ans + 2, ans - 2]), ans: String(ans) };
      }
      case 'chart_cmp2': {
        const a = r(14, 26), b = r(5, a - 3), ans = a - b;
        return { q: t(`Bảng kiểm đếm CLB Thể thao: Đá bóng ⚽ có ${a} bạn, Cầu lông 🏸 có ${b} bạn. Số bạn chọn Đá bóng nhiều hơn Cầu lông là:`, `Sports survey: Soccer ⚽ (${a}), Badminton 🏸 (${b}). How many more chose Soccer?`), opts: opts(ans, [a + b, ans + 2, ans - 1]), ans: String(ans) };
      }
      case 'polyline': {
        if (r(0, 1)) {
          const a = r(3, 9), b = r(4, 10), c = r(3, 9), ans = `${a + b + c} cm`;
          return { q: t(`Đường gấp khúc ABCD gồm 3 đoạn thẳng dài ${a} cm, ${b} cm và ${c} cm. Độ dài đường gấp khúc ABCD là:`, `Broken line ABCD has segments ${a} cm, ${b} cm, and ${c} cm. Total length:`), opts: sh([ans, `${a + b + c + 3} cm`, `${a + b} cm`, `${a * b} cm`]), ans };
        }
        const a = r(4, 8), b = r(5, 9), c = r(4, 8), d = r(5, 9), ans = `${a + b + c + d} cm`;
        return { q: t(`Hình tứ giác MNPQ có độ dài 4 cạnh lần lượt là ${a} cm, ${b} cm, ${c} cm, ${d} cm. Chu vi hình tứ giác là:`, `Quadrilateral MNPQ has sides ${a} cm, ${b} cm, ${c} cm, ${d} cm. Its perimeter is:`), opts: sh([ans, `${a + b + c} cm`, `${a + b + c + d + 2} cm`, `${(a + b) * 2 + 1} cm`]), ans };
      }
      case 'cyl_sphere2': {
        const optsList = [t('Khối cầu', 'Sphere'), t('Khối trụ', 'Cylinder'), t('Khối lập phương', 'Cube'), t('Khối hộp chữ nhật', 'Rectangular prism')];
        const bank = [
          { q: t('Quả địa cầu 🌍, quả bóng đá ⚽ và viên bi ve có dạng hình khối gì?', 'What 3D shape are a globe 🌍, soccer ball ⚽, and marble?'), ans: t('Khối cầu', 'Sphere'), opts: optsList },
          { q: t('Lon nước ngọt 🥫, khúc gỗ tròn thẳng và viên pin tiểu có dạng hình khối gì?', 'What 3D shape are a soda can 🥫 and a cylindrical battery?'), ans: t('Khối trụ', 'Cylinder'), opts: optsList },
          { q: t('Hai mặt đáy (trên và dưới) của một KHỐI TRỤ là hình phẳng gì?', 'What 2D shape are the two flat bases of a CYLINDER?'), ans: t('Hai hình tròn bằng nhau', 'Two equal circles'), opts: [t('Hai hình tròn bằng nhau', 'Two equal circles'), t('Hai hình vuông', 'Two squares'), t('Hai hình tam giác', 'Two triangles'), t('Hai hình chữ nhật', 'Two rectangles')] },
          { q: t('Khối hình nào dưới đây tròn trịa hoàn toàn, KHÔNG có mặt phẳng nào và lăn được về mọi phía?', 'Which 3D shape has NO flat faces and rolls in every direction?'), ans: t('Khối cầu', 'Sphere'), opts: optsList },
          { q: t('Cuộn giấy vệ sinh, hộp sữa đặc Ông Thọ hoặc ống tre thẳng có dạng hình khối gì?', 'A roll of paper, condensed milk can, or straight bamboo tube is a:'), ans: t('Khối trụ', 'Cylinder'), opts: optsList },
          { q: t('Quả bóng rổ 🏀, quả bóng bàn và quả cam tròn có dạng gần giống hình khối nào?', 'A basketball 🏀 and ping-pong ball are shaped like a:'), ans: t('Khối cầu', 'Sphere'), opts: optsList },
          { q: t('Khi đặt nằm ngang một KHỐI TRỤ trên mặt bàn rồi đẩy nhẹ, nó sẽ chuyển động thế nào?', 'When a CYLINDER lies on its curved side and is pushed, it will:'), ans: t('Lăn được trên mặt bàn', 'Roll across the table'), opts: [t('Lăn được trên mặt bàn', 'Roll across the table'), t('Đứng yên không thể lăn', 'Cannot roll at all'), t('Biến thành khối lập phương', 'Turn into a cube'), t('Bay lên cao', 'Fly up')] },
          { q: t('Hộp đựng bóng tennis hình ống tròn dài hoặc cây nến trụ tròn có dạng khối gì?', 'A round tennis ball tube or pillar candle has what 3D shape?'), ans: t('Khối trụ', 'Cylinder'), opts: optsList }
        ];
        return pick(bank);
      }
      case 'rep_add_mul': {
        const a = pick([2, 5]), k = r(3, 6), expr = Array(k).fill(a).join(' + '), ans = `${a} × ${k}`;
        return { q: t(`Tổng của ${k} số hạng bằng nhau "${expr}" được viết thành phép nhân nào?`, `Write "${expr}" as a multiplication expression:`), opts: sh([ans, `${a} + ${k}`, `${k} × ${k}`, `${a} × ${k + 1}`]), ans };
      }
      case 'mul25': {
        const a = pick([2, 5]), b = r(2, 10), ans = a * b;
        return { q: t(`Tính nhẩm (Bảng nhân ${a}):  ${a} × ${b} = ?`, `Multiply:  ${a} × ${b} = ?`), opts: opts(ans, [ans + a, Math.max(1, ans - a), a + b]), ans: String(ans) };
      }
      case 'div25': {
        const a = pick([2, 5]), b = r(2, 10), ans = b;
        return { q: t(`Tính thương (Bảng chia ${a}):  ${a * b} : ${a} = ?`, `Divide:  ${a * b} ÷ ${a} = ?`), opts: opts(ans, [b + 1, Math.max(1, b - 1), a * b - a]), ans: String(ans) };
      }
      case 'word_md25': {
        const isMul = r(0, 1) === 1, per = pick([2, 5]), groups = r(3, 9);
        if (isMul) {
          const ans = per * groups;
          return { q: t(`Mỗi bàn học có ${per} bạn ngồi. Hỏi ${groups} bàn học như vậy có tất cả bao nhiêu bạn?`, `Each desk seats ${per} students. How many students sit at ${groups} desks?`), opts: opts(ans, [per + groups, ans + per, ans - per]), ans: String(ans) };
        }
        const tot = per * groups;
        return { q: t(`Cô giáo chia đều ${tot} quyển vở cho ${per} bạn học sinh giỏi 📚. Hỏi mỗi bạn nhận được mấy quyển vở?`, `Share ${tot} notebooks 📚 equally among ${per} students. How many does each student get?`), opts: opts(groups, [tot - per, groups + 1, groups + 2]), ans: String(groups) };
      }
      case 'prob_2': {
        const c1 = t('Chắc chắn', 'Certain'), c2 = t('Có thể', 'Possible'), c3 = t('Không thể', 'Impossible');
        const optsP = [c1, c2, c3];
        const bank = [
          { q: t('Trong hộp kín chỉ có toàn bóng màu đỏ 🔴. Không nhìn vào hộp, lấy ra 1 quả bóng thì sự kiện "lấy được bóng màu xanh 🔵" là:', 'A box has ONLY red balls 🔴. Picking a blue ball 🔵 is:'), ans: c3, opts: optsP },
          { q: t('Trong giỏ chỉ có táo chín đỏ 🍎. Lấy ngẫu nhiên 1 quả trong giỏ thì sự kiện "lấy được quả táo" là:', 'A basket contains ONLY apples 🍎. Picking an apple is:'), ans: c1, opts: optsP },
          { q: t('Gieo một viên xúc xắc 🎲 6 mặt (từ 1 đến 6 chấm). Sự kiện "mặt trên cùng xuất hiện 6 chấm" là:', 'Rolling a 6-sided die 🎲 and getting 6 dots is:'), ans: c2, opts: optsP },
          { q: t('Gieo một viên xúc xắc 🎲 6 mặt (có số chấm từ 1 đến 6). Sự kiện "xuất hiện mặt có 9 chấm" là:', 'Rolling a standard 1–6 die 🎲 and getting 9 dots is:'), ans: c3, opts: optsP },
          { q: t('Trong túi có 3 viên bi xanh 🔵 và 2 viên bi vàng 🟡. Lấy ngẫu nhiên 1 viên bi thì sự kiện "lấy được viên bi vàng" là:', 'A bag has 3 blue 🔵 and 2 yellow 🟡 marbles. Picking a yellow marble is:'), ans: c2, opts: optsP },
          { q: t('Mặt Trời mọc ở hướng Đông vào mỗi buổi sáng 🌅. Sự kiện này là:', 'The Sun rising in the East in the morning 🌅 is:'), ans: c1, opts: optsP },
          { q: t('Con cá chép sống ở trên mặt trăng mà không cần nước 🐟. Sự kiện này là:', 'A fish living on the Moon without water 🐟 is:'), ans: c3, opts: optsP },
          { q: t('Chiều mai trời sẽ có mưa rào 🌧️. Sự kiện này là:', 'It might rain tomorrow afternoon 🌧️. This event is:'), ans: c2, opts: optsP }
        ];
        return pick(bank);
      }
      case 'share_25': {
        const d = pick([2, 5]), k = r(2, 10), ans = k;
        return { q: t(`Xếp đều ${d * k} chiếc bánh nướng 🥮 vào ${d} hộp quà. Hỏi mỗi hộp có bao nhiêu chiếc bánh?`, `Pack ${d * k} mooncakes 🥮 equally into ${d} boxes. Cakes per box = ?`), opts: opts(ans, [k + 1, k + 2, d * k - d]), ans: String(ans) };
      }
      default: return { q: '2 × 8 = ?', opts: ['14', '16', '18', '10'], ans: '16' };
    }
  };
})();
