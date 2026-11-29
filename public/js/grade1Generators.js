// public/js/grade1Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE1_TOPICS = [
    { code:'A', title:t('Đếm & Quy luật số','Counting & Number Patterns'), skills:[
      {id:'g1-a-1',title:t('Đếm đồ vật trực quan đến 20','Count objects up to 20'),free:true,type:'count_objects',max:20},
      {id:'g1-a-2',title:t('Đếm cách 2, 5, 10 đến 100','Skip-count by 2, 5, 10 to 100'),free:false,type:'skip_count',max:100}
    ]},
    { code:'B', title:t('Làm quen Phép cộng','Understanding Addition'), skills:[
      {id:'g1-b-1',title:t('Cộng bằng hình ảnh trong phạm vi 10','Add with pictures within 10'),free:true,type:'add_visual',max:10},
      {id:'g1-b-2',title:t('Phép cộng trong phạm vi 10','Addition sentences within 10'),free:false,type:'add_10',max:10}
    ]},
    { code:'C', title:t('Tách – Gộp số & Tạo thành 10','Number Bonds & Make 10'), skills:[
      {id:'g1-c-1',title:t('Cộng nhẩm với 0, 1, 2, 3','Add 0, 1, 2, 3'),free:false,type:'add_small',max:10},
      {id:'g1-c-2',title:t('Gộp cho đủ 10 (Bạn của 10)','Make 10'),free:false,type:'make_ten',max:10}
    ]},
    { code:'D', title:t('Chiến lược tính cộng nhẩm','Addition Strategies'), skills:[
      {id:'g1-d-1',title:t('Cộng hai số giống nhau (Gấp đôi)','Add doubles'),free:false,type:'doubles',max:10},
      {id:'g1-d-2',title:t('Cộng liên tiếp 3 số có 1 chữ số','Add three 1-digit numbers'),free:false,type:'add_three',max:10}
    ]},
    { code:'E', title:t('Phép cộng trong phạm vi 20 (Không nhớ)','Addition within 20 (No Regrouping)'), skills:[
      {id:'g1-e-1',title:t('Cộng không nhớ dạng 10 + a và 12 + 3','Add within 20 without regrouping'),free:false,type:'add_20_noreg',max:19},
      {id:'g1-e-2',title:t('Điền số còn thiếu trong phép cộng','Complete the addition sentence'),free:false,type:'missing_add',max:19}
    ]},
    { code:'F', title:t('Bài toán có lời văn (Phép cộng)','Addition Word Problems'), skills:[
      {id:'g1-f-1',title:t('Toán đố thêm vào (Phạm vi 10)','Addition word problems (within 10)'),free:false,type:'word_add_10',max:10},
      {id:'g1-f-2',title:t('Toán đố gộp lại (Phạm vi 20, không nhớ)','Addition word problems (within 20)'),free:false,type:'word_add_20',max:19}
    ]},
    { code:'G', title:t('Làm quen Phép trừ','Understanding Subtraction'), skills:[
      {id:'g1-g-1',title:t('Trừ trực quan trong phạm vi 10','Subtract within 10'),free:true,type:'sub_10',max:10},
      {id:'g1-g-2',title:t('Trừ đi 0 và trừ đi chính số đó','Subtract zero and all'),free:false,type:'sub_zero',max:15}
    ]},
    { code:'H', title:t('Kỹ năng trừ nhẩm nhanh','Subtraction Builders'), skills:[
      {id:'g1-h-1',title:t('Đếm lùi để trừ 1, 2, 3','Count back to subtract 1, 2, 3'),free:false,type:'sub_small',max:10},
      {id:'g1-h-2',title:t('Trừ đi số đơn vị để còn tròn 10 (16 - 6 = 10)','Subtract ones to leave 10'),free:false,type:'sub_to_ten',max:19}
    ]},
    { code:'I', title:t('Mối quan hệ Cộng – Trừ','Fact Families'), skills:[
      {id:'g1-i-1',title:t('Gia đình phép tính Cộng và Trừ','Fact families: addition & subtraction'),free:false,type:'fact_family',max:10},
      {id:'g1-i-2',title:t('Điền số còn thiếu vào ô trống phép trừ','Complete the subtraction sentence'),free:false,type:'missing_sub',max:19}
    ]},
    { code:'J', title:t('Phép trừ không nhớ đến 20 & Số tròn chục','Subtraction without Regrouping & Tens'), skills:[
      {id:'g1-j-1',title:t('Trừ không nhớ trong phạm vi 20 (17 - 4)','Subtract within 20 (no regrouping)'),free:false,type:'sub_20_noreg',max:19},
      {id:'g1-j-2',title:t('Cộng & Trừ các số tròn chục (20 + 30, 70 - 40)','Add & subtract multiples of 10'),free:false,type:'tens_add_sub',max:90}
    ]},
    { code:'K', title:t('Bài toán có lời văn (Phép trừ)','Subtraction Word Problems'), skills:[
      {id:'g1-k-1',title:t('Toán đố bớt đi (Phạm vi 10)','Subtraction word problems (within 10)'),free:false,type:'word_sub_10',max:10},
      {id:'g1-k-2',title:t('Toán đố còn lại bao nhiêu (Phạm vi 20)','Subtraction word problems (within 20)'),free:false,type:'word_sub_20',max:19}
    ]},
    { code:'L', title:t('Phép tính hỗn hợp & Điền dấu','Mixed Operations'), skills:[
      {id:'g1-l-1',title:t('Chọn dấu + hoặc - thích hợp','Choose + or - sign'),free:false,type:'pick_sign',max:19},
      {id:'g1-l-2',title:t('Tính dãy phép tính 2 bước (a + b - c)','Two-step addition and subtraction'),free:false,type:'mixed_two_step',max:19}
    ]},
    { code:'M', title:t('Cấu tạo số: Chục và Đơn vị','Place Value: Tens & Ones'), skills:[
      {id:'g1-m-1',title:t('Phân tích số có 2 chữ số thành Chục & Đơn vị','Counting tens and ones'),free:false,type:'place_value',max:99},
      {id:'g1-m-2',title:t('Viết số từ Chục và Đơn vị','Write numbers from tens and ones'),free:false,type:'compose_tens',max:99}
    ]},
    { code:'N', title:t('So sánh & Sắp thứ tự các số đến 100','Comparing Numbers to 100'), skills:[
      {id:'g1-n-1',title:t('So sánh hai số trong phạm vi 100 (<, >, =)','Compare numbers up to 100'),free:false,type:'compare',max:99},
      {id:'g1-n-2',title:t('Tìm số lớn nhất, bé nhất trong 4 số','Greatest and least numbers'),free:false,type:'min_max',max:99}
    ]},
    { code:'O', title:t('Cộng & Trừ số có 2 chữ số (Không nhớ)','2-Digit Add & Sub (No Regrouping)'), skills:[
      {id:'g1-o-1',title:t('Cộng số có 2 chữ số (không nhớ) phạm vi 100','Add 2-digit numbers (no regrouping)'),free:false,type:'add2_noreg',max:99},
      {id:'g1-o-2',title:t('Trừ số có 2 chữ số (không nhớ) phạm vi 100','Subtract 2-digit numbers (no regrouping)'),free:false,type:'sub2_noreg',max:99}
    ]},
    { code:'P', title:t('Đo độ dài (Xăng-ti-mét)','Measurement (cm)'), skills:[
      {id:'g1-p-1',title:t('Cộng trừ số đo độ dài xăng-ti-mét (cm)','Add & subtract lengths in cm'),free:false,type:'measure_cm',max:30},
      {id:'g1-p-2',title:t('So sánh dài hơn – ngắn hơn','Compare lengths'),free:false,type:'measure_compare',max:50}
    ]},
    { code:'Q', title:t('Đồng hồ giờ đúng & Các ngày trong tuần','Time, Clocks & Days of Week'), skills:[
      {id:'g1-q-1',title:t('Xem đồng hồ giờ đúng','Read clocks: exact hours'),free:false,type:'clock_full',max:12},
      {id:'g1-q-2',title:t('Các ngày trong tuần & Lịch','Days of the week & calendar'),free:false,type:'days_week',max:7}
    ]},
    { code:'R', title:t('Làm quen Tiền Việt Nam','Money Basics'), skills:[
      {id:'g1-r-1',title:t('Gộp mệnh giá tiền (nghìn đồng)','Add money amounts'),free:false,type:'money_add',max:20},
      {id:'g1-r-2',title:t('Tính số tiền còn lại khi mua đồ','Making change'),free:false,type:'money_change',max:20}
    ]},
    { code:'S', title:t('Kiểm đếm & Biểu đồ tranh','Tally & Picture Graphs'), skills:[
      {id:'g1-s-1',title:t('Đếm số lượng từ biểu đồ tranh','Read picture graphs'),free:false,type:'tally_read',max:15},
      {id:'g1-s-2',title:t('So sánh nhiều hơn / ít hơn từ biểu đồ','Compare picture graph data'),free:false,type:'chart_diff',max:15}
    ]},
    { code:'T', title:t('Hình phẳng (Vuông, Tròn, Tam giác, Chữ nhật)','2D Shapes'), skills:[
      {id:'g1-t-1',title:t('Nhận biết hình vuông, tròn, tam giác, chữ nhật','Identify 2D shapes'),free:true,type:'shapes_2d',max:4},
      {id:'g1-t-2',title:t('Đếm cạnh, góc và ghép hình phẳng','Sides, corners & composing 2D shapes'),free:false,type:'shapes_sides',max:6}
    ]},
    { code:'U', title:t('Khối lập phương & Khối hộp chữ nhật','3D Shapes'), skills:[
      {id:'g1-u-1',title:t('Nhận biết khối lập phương & khối hộp chữ nhật','Identify cubes & rectangular prisms'),free:false,type:'shapes_3d',max:4},
      {id:'g1-u-2',title:t('Liên hệ đồ vật thực tế quanh bé','Everyday 3D objects'),free:false,type:'shapes_3d_real',max:4}
    ]},
    { code:'V', title:t('Vị trí, Quy luật hình & Tia số','Patterns & Number Sense'), skills:[
      {id:'g1-v-1',title:t('Tìm hình tiếp theo trong dãy quy luật','Continue the shape pattern'),free:false,type:'pattern_1',max:4},
      {id:'g1-v-2',title:t('Số liền trước và số liền sau (đến 100)','Before and after numbers to 100'),free:false,type:'neighbor_1',max:99}
    ]}
  ];

  window.generateGrade1Question = function (type, max = 20) {
    const rand = (min, m) => Math.floor(Math.random() * (m - min + 1)) + min;
    const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);
    const pick = arr => arr[rand(0, arr.length - 1)];
    const makeOpts = (ansStr, candidates) => {
      const set = new Set([String(ansStr)]);
      for (const c of candidates) { if (set.size >= 4) break; set.add(String(c)); }
      let fb = 1; while (set.size < 4) set.add(String(fb++));
      return shuffle([...set]);
    };

    switch (type) {
      case 'count_objects': {
        const c = rand(6, 16), ic = pick(['🍎', '⭐', '🚗', '🎈', '🐥', '🍓', '🐟']), ans = String(c);
        const row1 = ic.repeat(Math.min(10, c)), row2 = c > 10 ? '\n' + ic.repeat(c - 10) : '';
        return {
          q: t(`Bé đếm xem có tất cả bao nhiêu hình nhé:\n${row1}${row2}`, `Count how many items there are:\n${row1}${row2}`),
          opts: makeOpts(ans, [c + 1, c - 1, c + 2]),
          ans
        };
      }
      case 'skip_count': {
        const st = pick([2, 5, 10]), s = st * rand(1, 5), ans = String(s + st * 3);
        return {
          q: t(`Điền số tiếp theo vào tia số: ${s} ── ${s + st} ── ${s + st * 2} ── [ ? ]`, `What number comes next? ${s} ── ${s + st} ── ${s + st * 2} ── [ ? ]`),
          opts: makeOpts(ans, [s + st * 3 + 1, s + st * 2 + 1, s + st * 4]),
          ans
        };
      }
      case 'add_visual': {
        const a = rand(1, 5), b = rand(1, 5), ic = pick(['🍎', '🍓', '⭐', '🎈', '🐥']), ans = String(a + b);
        return {
          q: t(`Gộp hai nhóm lại có tất cả mấy hình?\n${ic.repeat(a)}   +   ${ic.repeat(b)}   =   ?`, `Add the two groups:\n${ic.repeat(a)}   +   ${ic.repeat(b)}   =   ?`),
          opts: makeOpts(ans, [a + b + 1, Math.max(1, a + b - 1), a + b + 2]),
          ans
        };
      }
      case 'add_10': {
        const a = rand(1, 8), b = rand(1, 10 - a), ans = String(a + b);
        return { q: t(`Tính nhẩm:  ${a} + ${b} = ?`, `Add:  ${a} + ${b} = ?`), opts: makeOpts(ans, [a + b + 1, Math.max(0, a + b - 1), a + b + 2]), ans };
      }
      case 'add_small': {
        const a = rand(3, 7), b = rand(0, 3), ans = String(a + b);
        return { q: t(`Tính nhẩm nhanh:  ${a} + ${b} = ?`, `Mental math:  ${a} + ${b} = ?`), opts: makeOpts(ans, [a + b + 1, Math.max(0, a + b - 1), a + b + 2]), ans };
      }
      case 'make_ten': {
        const a = rand(1, 9), ans = String(10 - a);
        return {
          q: t(`Khung 10 ô đã có ${a} chấm tròn:\n${'🟢'.repeat(a)}${'⚪'.repeat(10 - a)}\nCần thêm mấy chấm nữa để đủ 10? (${a} + ? = 10)`, `Ten-frame has ${a} dots:\n${'🟢'.repeat(a)}${'⚪'.repeat(10 - a)}\nHow many more to make 10? (${a} + ? = 10)`),
          opts: makeOpts(ans, [10 - a + 1, Math.max(1, 10 - a - 1), 10]),
          ans
        };
      }
      case 'doubles': {
        const a = rand(1, 5), ans = String(a + a);
        return { q: t(`Cộng hai số giống nhau:  ${a} + ${a} = ?`, `Add doubles:  ${a} + ${a} = ?`), opts: makeOpts(ans, [a + a + 2, Math.max(1, a + a - 1), a + a + 1]), ans };
      }
      case 'add_three': {
        const a = rand(1, 4), b = rand(1, 3), c = rand(1, 10 - a - b), ans = String(a + b + c);
        return { q: t(`Tính từ trái sang phải:  ${a} + ${b} + ${c} = ?`, `Add three numbers:  ${a} + ${b} + ${c} = ?`), opts: makeOpts(ans, [a + b + c + 1, Math.max(2, a + b + c - 1), a + b + c + 2]), ans };
      }
      case 'add_20_noreg': {
        const o1 = rand(0, 6), o2 = rand(1, 9 - o1), a = 10 + o1, ans = String(a + o2);
        return { q: t(`Tính (không nhớ):  ${a} + ${o2} = ?`, `Add:  ${a} + ${o2} = ?`), opts: makeOpts(ans, [a + o2 + 1, a + o2 - 1, Math.max(1, a - o2)]), ans };
      }
      case 'missing_add': {
        const a = rand(10, 15), b = rand(1, 19 - a), tot = a + b, ans = String(b);
        return { q: t(`Điền số còn thiếu vào ô trống:  ${a} + [ ? ] = ${tot}`, `Find the missing number:  ${a} + [ ? ] = ${tot}`), opts: makeOpts(ans, [b + 1, Math.max(0, b - 1), b + 2]), ans };
      }
      case 'word_add_10': {
        const a = rand(2, 5), b = rand(2, 10 - a), ans = String(a + b);
        const stories = [
          t(`Trong rổ có ${a} quả táo 🍎, mẹ bỏ thêm ${b} quả táo nữa. Hỏi trong rổ có tất cả mấy quả táo?`, `There are ${a} apples 🍎 in a basket. Mom adds ${b} more. How many apples in all?`),
          t(`Trên sân cỏ có ${a} chú thỏ 🐰 đang ăn cà rốt, thêm ${b} chú thỏ chạy tới. Hỏi có tất cả mấy chú thỏ?`, `${a} bunnies 🐰 are on the grass, and ${b} more hop over. How many bunnies in total?`),
          t(`Bình cá có ${a} chú cá vàng 🐠, bố thả thêm ${b} chú cá nữa. Hỏi trong bình có tất cả bao nhiêu chú cá?`, `A tank has ${a} goldfish 🐠. Dad puts in ${b} more. How many goldfish are there altogether?`)
        ];
        return { q: pick(stories), opts: makeOpts(ans, [a + b + 1, a + b - 1, a + b + 2]), ans };
      }
      case 'word_add_20': {
        const o1 = rand(1, 5), b = rand(2, 9 - o1), a = 10 + o1, ans = String(a + b);
        const stories = [
          t(`An sưu tầm được ${a} chiếc nhãn vở 🌟, chị tặng An thêm ${b} chiếc nữa. Hỏi An có tất cả bao nhiêu chiếc nhãn vở?`, `An has ${a} stickers 🌟 and gets ${b} more from his sister. How many stickers does An have now?`),
          t(`Tổ Một trồng được ${a} cây hoa 🌻, chiều nay các bạn trồng thêm ${b} cây nữa. Hỏi Tổ Một trồng được tất cả bao nhiêu cây hoa?`, `Group 1 planted ${a} flowers 🌻, then planted ${b} more. How many flowers in all?`)
        ];
        return { q: pick(stories), opts: makeOpts(ans, [a + b + 1, a + b - 1, a - b]), ans };
      }
      case 'sub_10': {
        const a = rand(4, 10), b = rand(1, a - 1), ans = String(a - b);
        return {
          q: t(`Có ${a} quả bóng, bớt đi ${b} quả:\n${'🎈'.repeat(a - b)}${'💥'.repeat(b)}\nPhép tính:  ${a} - ${b} = ?`, `Start with ${a} balloons, pop ${b}:\n${'🎈'.repeat(a - b)}${'💥'.repeat(b)}\nSubtract:  ${a} - ${b} = ?`),
          opts: makeOpts(ans, [a - b + 1, Math.max(0, a - b - 1), a - b + 2]),
          ans
        };
      }
      case 'sub_zero': {
        const a = rand(3, 15), b = rand(0, 1) === 0 ? 0 : a, ans = String(a - b);
        return { q: t(`Tính nhẩm nhanh:  ${a} - ${b} = ?`, `Mental math:  ${a} - ${b} = ?`), opts: makeOpts(ans,), ans };
      }
      case 'sub_small': {
        const a = rand(5, 10), b = rand(1, 3), ans = String(a - b);
        return { q: t(`Đếm lùi để tính:  ${a} - ${b} = ?`, `Count back to subtract:  ${a} - ${b} = ?`), opts: makeOpts(ans, [a - b + 1, a - b - 1, a + b]), ans };
      }
      case 'sub_to_ten': {
        const o = rand(1, 9), a = 10 + o;
        return { q: t(`Tính nhẩm về tròn chục:  ${a} - ${o} = ?`, `Mental math:  ${a} - ${o} = ?`), opts: makeOpts('10', [o, 11, 9]), ans: '10' };
      }
      case 'fact_family': {
        const a = rand(2, 6), b = rand(2, 10 - a), sum = a + b, ans = String(b);
        return { q: t(`Biết ${a} + ${b} = ${sum}. Vậy ${sum} - ${a} = ?`, `If ${a} + ${b} = ${sum}, then ${sum} - ${a} = ?`), opts: makeOpts(ans, [a, sum, b + 1]), ans };
      }
      case 'missing_sub': {
        const o = rand(4, 9), b = rand(1, o - 1), a = 10 + o, res = a - b, ans = String(b);
        return { q: t(`Điền số thích hợp vào ô trống:  ${a} - [ ? ] = ${res}`, `Find the missing number:  ${a} - [ ? ] = ${res}`), opts: makeOpts(ans, [b + 1, Math.max(1, b - 1), res]), ans };
      }
      case 'sub_20_noreg': {
        const o = rand(3, 9), b = rand(1, o - 1), a = 10 + o, ans = String(a - b);
        return { q: t(`Tính (không nhớ):  ${a} - ${b} = ?`, `Subtract:  ${a} - ${b} = ?`), opts: makeOpts(ans, [a - b + 1, a - b - 1, a + b]), ans };
      }
      case 'tens_add_sub': {
        if (rand(0, 1)) {
          const a = rand(1, 5) * 10, b = rand(1, 9 - a / 10) * 10, ans = String(a + b);
          return { q: t(`Cộng các số tròn chục:  ${a} + ${b} = ?`, `Add multiples of 10:  ${a} + ${b} = ?`), opts: makeOpts(ans, [a + b + 10, Math.max(10, a + b - 10), (a + b) / 10]), ans };
        }
        const a = rand(4, 9) * 10, b = rand(1, a / 10 - 1) * 10, ans = String(a - b);
        return { q: t(`Trừ các số tròn chục:  ${a} - ${b} = ?`, `Subtract multiples of 10:  ${a} - ${b} = ?`), opts: makeOpts(ans, [a - b + 10, Math.max(10, a - b - 10), a + b]), ans };
      }
      case 'word_sub_10': {
        const a = rand(5, 10), b = rand(1, a - 1), ans = String(a - b);
        const stories = [
          t(`Trên cành cây có ${a} chú chim 🐦, sau đó ${b} chú bay đi. Hỏi trên cành còn lại mấy chú chim?`, `There are ${a} birds 🐦 on a branch. ${b} fly away. How many birds are left?`),
          t(`Đĩa bánh có ${a} chiếc bánh quy 🍪, bé đã ăn hết ${b} chiếc. Hỏi trên đĩa còn lại mấy chiếc bánh?`, `A plate has ${a} cookies 🍪. You eat ${b} of them. How many cookies remain?`)
        ];
        return { q: pick(stories), opts: makeOpts(ans, [a - b + 1, Math.max(0, a - b - 1), a + b]), ans };
      }
      case 'word_sub_20': {
        const o = rand(4, 9), b = rand(1, o - 1), a = 10 + o, ans = String(a - b);
        return { q: t(`Mai gấp được ${a} chiếc thuyền giấy ⛵, Mai tặng em trai ${b} chiếc. Hỏi Mai còn lại bao nhiêu chiếc thuyền giấy?`, `Mai folded ${a} paper boats ⛵ and gave ${b} to her brother. How many boats are left?`), opts: makeOpts(ans, [a - b + 1, a - b - 1, a + b]), ans };
      }
      case 'pick_sign': {
        const isAdd = rand(0, 1) === 0;
        const a = rand(4, 10), b = rand(1, isAdd ? 10 - a : a - 1), res = isAdd ? a + b : a - b, ans = isAdd ? '+' : '-';
        return { q: t(`Chọn dấu + hoặc - thích hợp:  ${a}  [ ? ]  ${b} = ${res}`, `Choose the correct sign:  ${a}  [ ? ]  ${b} = ${res}`), opts: ['+', '-'], ans };
      }
      case 'mixed_two_step': {
        const a = rand(10, 14), b = rand(2, 19 - a), c = rand(1, (a % 10) + b), ans = String(a + b - c);
        return { q: t(`Tính lần lượt từ trái sang phải:  ${a} + ${b} - ${c} = ?`, `Calculate from left to right:  ${a} + ${b} - ${c} = ?`), opts: makeOpts(ans, [a + b - c + 1, a + b - c - 1, a + b + c]), ans };
      }
      case 'place_value': {
        const te = rand(1, 9), o = rand(1, 9), ans = t(`${te} chục và ${o} đơn vị`, `${te} tens and ${o} ones`);
        return { q: t(`Số ${te * 10 + o} gồm mấy chục và mấy đơn vị?`, `What is the place value of ${te * 10 + o}?`), opts: shuffle([ans, t(`${o} chục và ${te} đơn vị`, `${o} tens and ${te} ones`), t(`${te * 10} chục và ${o} đơn vị`, `${te * 10} tens and ${o} ones`)]), ans };
      }
      case 'compose_tens': {
        const te = rand(1, 9), o = rand(0, 9), ans = String(te * 10 + o);
        return { q: t(`Số gồm ${te} chục và ${o} đơn vị được viết là:`, `Which number has ${te} tens and ${o} ones?`), opts: makeOpts(ans, [o * 10 + te, te + o, (te === 9 ? 8 : te + 1) * 10 + o]), ans };
      }
      case 'compare': {
        const a = rand(10, 99), b = rand(10, 99), ans = a < b ? '<' : (a > b ? '>' : '=');
        return { q: t(`Chọn dấu thích hợp (<, >, =):  ${a}  ___  ${b}`, `Compare:  ${a}  ___  ${b}`), opts: ['<', '>', '='], ans };
      }
      case 'min_max': {
        const u = [rand(10, 29), rand(30, 54), rand(55, 79), rand(80, 99)], isM = rand(0, 1) === 0;
        const ans = String(isM ? Math.max(...u) : Math.min(...u)), shU = shuffle(u);
        return { q: t(`Trong các số: ${shU.join(', ')} — số nào ${isM ? 'LỚN NHẤT' : 'BÉ NHẤT'}?`, `Among ${shU.join(', ')}, which number is the ${isM ? 'GREATEST' : 'LEAST'}?`), opts: shU.map(String), ans };
      }
      case 'add2_noreg': {
        const t1 = rand(2, 6), o1 = rand(1, 6), t2 = rand(1, 9 - t1), o2 = rand(1, 9 - o1);
        const a = t1 * 10 + o1, b = t2 * 10 + o2, ans = String(a + b);
        return { q: t(`Đặt tính nhẩm (không nhớ):  ${a} + ${b} = ?`, `Add 2-digit numbers:  ${a} + ${b} = ?`), opts: makeOpts(ans, [a + b + 10, a + b + 1, a + b - 1]), ans };
      }
      case 'sub2_noreg': {
        const t1 = rand(4, 9), o1 = rand(3, 9), t2 = rand(1, t1 - 1), o2 = rand(1, o1 - 1);
        const a = t1 * 10 + o1, b = t2 * 10 + o2, ans = String(a - b);
        return { q: t(`Đặt tính nhẩm (không nhớ):  ${a} - ${b} = ?`, `Subtract 2-digit numbers:  ${a} - ${b} = ?`), opts: makeOpts(ans, [a - b + 10, a - b + 1, a - b - 1]), ans };
      }
      case 'measure_cm': {
        const o1 = rand(1, 5), b = rand(2, 9 - o1), a = 10 + o1, ans = `${a + b} cm`;
        return { q: t(`Băng giấy xanh dài ${a} cm, nối thẳng thêm băng giấy vàng dài ${b} cm. Cả băng giấy dài bao nhiêu?`, `A ${a} cm blue strip joined with a ${b} cm yellow strip measures:`), opts: shuffle([ans, `${a - b} cm`, `${a + b + 2} cm`, `${a + b - 1} cm`]), ans };
      }
      case 'measure_compare': {
        const o1 = rand(5, 9), b = rand(2, o1 - 1), a = 10 + o1, ans = `${a - b} cm`;
        return { q: t(`Cây bút chì ✏️ dài ${a} cm, cục tẩy dài ${b} cm. Bút chì dài hơn cục tẩy bao nhiêu xăng-ti-mét?`, `A pencil ✏️ is ${a} cm and an eraser is ${b} cm. How much longer is the pencil?`), opts: shuffle([ans, `${a + b} cm`, `${a - b + 1} cm`, `${a - b + 2} cm`]), ans };
      }
      case 'clock_full': {
        const h = rand(1, 12), ans = t(`${h} giờ`, `${h}:00`);
        return { q: t(`Đồng hồ có kim ngắn chỉ đúng số ${h}, kim dài chỉ đúng số 12 🕛. Lúc đó là mấy giờ?`, `The hour hand points to ${h} and the minute hand points to 12 🕛. What time is it?`), opts: shuffle([ans, t(`${(h % 12) + 1} giờ`, `${(h % 12) + 1}:00`), t(`${((h + 2) % 12) + 1} giờ`, `${((h + 2) % 12) + 1}:00`), t(`${((h + 5) % 12) + 1} giờ`, `${((h + 5) % 12) + 1}:00`)]), ans };
      }
      case 'days_week': {
        const bank = [
          { q: t('Một tuần lễ có tất cả bao nhiêu ngày?', 'How many days are there in one week?'), ans: t('7 ngày', '7 days'), opts: [t('5 ngày', '5 days'), t('6 ngày', '6 days'), t('7 ngày', '7 days'), t('10 ngày', '10 days')] },
          { q: t('Nếu hôm nay là Thứ Ba thì ngày mai là thứ mấy?', 'If today is Tuesday, what day is tomorrow?'), ans: t('Thứ Tư', 'Wednesday'), opts: [t('Thứ Hai', 'Monday'), t('Thứ Tư', 'Wednesday'), t('Thứ Năm', 'Thursday'), t('Chủ Nhật', 'Sunday')] },
          { q: t('Nếu hôm nay là Thứ Bảy thì ngày mai là ngày nào?', 'If today is Saturday, what day is tomorrow?'), ans: t('Chủ Nhật', 'Sunday'), opts: [t('Chủ Nhật', 'Sunday'), t('Thứ Sáu', 'Friday'), t('Thứ Hai', 'Monday')] },
          { q: t('Hôm nay là Thứ Năm ngày 12. Vậy hôm qua là Thứ Tư ngày mấy?', 'Today is Thursday the 12th. What date was yesterday?'), ans: t('Ngày 11', 'The 11th'), opts: [t('Ngày 11', 'The 11th'), t('Ngày 13', 'The 13th'), t('Ngày 10', 'The 10th')] }
        ];
        return pick(bank);
      }
      case 'money_add': {
        const [a, b] = pick([, [2, 5], [5, 5], [10, 5], [10, 2]]);
        const ans = t(`${a + b} nghìn đồng`, `$${a + b}`);
        return { q: t(`Trong heo đất 🐷 có tờ ${a} nghìn đồng và tờ ${b} nghìn đồng. Tổng cộng có bao nhiêu tiền?`, `A piggy bank 🐷 has $${a} and $${b}. How much money in total?`), opts: shuffle([ans, t(`${a + b + 1} nghìn đồng`, `$${a + b + 1}`), t(`${a + b + 2} nghìn đồng`, `$${a + b + 2}`), t(`${Math.max(1, a + b - 1)} nghìn đồng`, `$${Math.max(1, a + b - 1)}`)]), ans };
      }
      case 'money_change': {
        const p = rand(2, 8), ans = t(`${10 - p} nghìn đồng`, `$${10 - p}`);
        return { q: t(`Mẹ cho 10 nghìn đồng, bé mua thước kẻ hết ${p} nghìn đồng. Bé còn lại bao nhiêu tiền?`, `You have $10 and buy a ruler for $${p}. How much change is left?`), opts: shuffle([ans, t(`${10 - p + 1} nghìn đồng`, `$${10 - p + 1}`), t(`${10 - p - 1} nghìn đồng`, `$${10 - p - 1}`), t(`${p} nghìn đồng`, `$${p}`)]), ans };
      }
      case 'tally_read': {
        const n = rand(4, 11), ic = pick(['🍓', '🍌', '🧁', '🎈']), ans = String(n);
        return { q: t(`Biểu đồ tranh ghi nhận:\n${ic.repeat(n)}\nĐếm xem có bao nhiêu hình trong hàng trên?`, `Picture graph row:\n${ic.repeat(n)}\nHow many items are shown?`), opts: makeOpts(ans, [n + 1, n - 1, n + 2]), ans };
      }
      case 'chart_diff': {
        const a = rand(6, 10), b = rand(2, a - 1), ans = String(a - b);
        return { q: t(`Biểu đồ tranh:\n🌺 Hoa đỏ: ${'🌺'.repeat(a)}\n🌻 Hoa vàng: ${'🌻'.repeat(b)}\nHỏi hoa đỏ nhiều hơn hoa vàng mấy bông?`, `Picture graph:\n🌺 Red: ${'🌺'.repeat(a)}\n🌻 Yellow: ${'🌻'.repeat(b)}\nHow many more red flowers than yellow flowers?`), opts: makeOpts(ans, [a + b, a - b + 1, Math.max(0, a - b - 1)]), ans };
      }
      case 'shapes_2d': {
        const opts = [t('Hình vuông', 'Square'), t('Hình tròn', 'Circle'), t('Hình tam giác', 'Triangle'), t('Hình chữ nhật', 'Rectangle')];
        const bank = [
          { q: t('Hình nào có 3 cạnh thẳng và 3 góc (giống lá cờ đuôi nheo 🚩)?', 'Which shape has 3 straight sides and 3 corners?'), ans: t('Hình tam giác', 'Triangle'), opts },
          { q: t('Hình nào cong tròn khép kín, không có góc nào (giống mặt đồng hồ treo tường tròn)?', 'Which shape is round with 0 corners?'), ans: t('Hình tròn', 'Circle'), opts },
          { q: t('Hình nào có 4 cạnh dài bằng nhau và 4 góc vuông (giống viên gạch hoa vuông)?', 'Which shape has 4 equal sides and 4 square corners?'), ans: t('Hình vuông', 'Square'), opts },
          { q: t('Cánh cửa ra vào hoặc mặt bàn học có 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau là hình gì?', 'A door with 2 equal long sides and 2 equal short sides is a:'), ans: t('Hình chữ nhật', 'Rectangle'), opts }
        ];
        return pick(bank);
      }
      case 'shapes_sides': {
        const bank = [
          { q: t('Ghép hai hình vuông bằng nhau sát cạnh nhau ta được hình gì? 🟦🟦', 'Putting two identical squares side-by-side 🟦🟦 makes what shape?'), ans: t('Hình chữ nhật', 'Rectangle'), opts: [t('Hình chữ nhật', 'Rectangle'), t('Hình tròn', 'Circle'), t('Hình tam giác', 'Triangle')] },
          { q: t('Cắt chéo từ góc này sang góc đối diện của một tờ giấy hình vuông, ta được 2 hình gì?', 'Cutting a square diagonally from corner to corner creates two:'), ans: t('Hình tam giác', 'Triangle'), opts: [t('Hình tam giác', 'Triangle'), t('Hình tròn', 'Circle'), t('Hình vuông', 'Square')] },
          { q: t('Hình chữ nhật có tất cả bao nhiêu cạnh?', 'How many sides does a rectangle have?'), ans: t('4 cạnh', '4 sides'), opts: [t('3 cạnh', '3 sides'), t('4 cạnh', '4 sides'), t('5 cạnh', '5 sides'), t('2 cạnh', '2 sides')] }
        ];
        return pick(bank);
      }
      case 'shapes_3d': {
        const opts = [t('Khối lập phương', 'Cube'), t('Khối hộp chữ nhật', 'Rectangular prism'), t('Hình tròn', 'Circle')];
        const bank = [
          { q: t('Khối nào có 6 mặt đều là HÌNH VUÔNG bằng nhau?', 'Which 3D block has 6 identical SQUARE faces?'), ans: t('Khối lập phương', 'Cube'), opts },
          { q: t('Khối nào có 6 mặt là HÌNH CHỮ NHẬT (như viên gạch xây nhà hoặc hộp sữa giấy)?', 'Which 3D block has 6 RECTANGULAR faces like a brick or juice box?'), ans: t('Khối hộp chữ nhật', 'Rectangular prism'), opts }
        ];
        return pick(bank);
      }
      case 'shapes_3d_real': {
        const opts = [t('Khối lập phương', 'Cube'), t('Khối hộp chữ nhật', 'Rectangular prism')];
        const bank = [
          { q: t('Viên xúc xắc 🎲 (hoặc khối Rubik) có dạng hình khối gì?', 'What 3D shape is a die 🎲 or Rubik’s cube?'), ans: t('Khối lập phương', 'Cube'), opts },
          { q: t('Hộp khẩu trang, cuốn từ điển dày hoặc hộp bánh quy chữ nhật có dạng hình khối gì?', 'What 3D shape is a shoebox or thick book?'), ans: t('Khối hộp chữ nhật', 'Rectangular prism'), opts }
        ];
        return pick(bank);
      }
      case 'pattern_1': {
        const [ic1, ic2, ic3] = shuffle(['🍎', '🍌', '⭐', '🎈', '🐶', '🚗']).slice(0, 3);
        if (rand(0, 1)) {
          return {
            q: t(`Tìm hình tiếp theo đúng quy luật:\n${ic1} , ${ic2} , ${ic1} , ${ic2} , ${ic1} , [ ? ]`, `Continue the pattern:\n${ic1} , ${ic2} , ${ic1} , ${ic2} , ${ic1} , [ ? ]`),
            opts: shuffle([ic2, ic1, ic3]),
            ans: ic2
          };
        }
        return {
          q: t(`Tìm hình tiếp theo đúng quy luật:\n${ic1} , ${ic1} , ${ic2} , ${ic1} , ${ic1} , [ ? ]`, `Continue the AAB pattern:\n${ic1} , ${ic1} , ${ic2} , ${ic1} , ${ic1} , [ ? ]`),
          opts: shuffle([ic2, ic1, ic3]),
          ans: ic2
        };
      }
      case 'neighbor_1': {
        const n = rand(10, 98), after = rand(0, 1) === 1, ans = String(after ? n + 1 : n - 1);
        return {
          q: t(`Số ${after ? 'LIỀN SAU' : 'LIỀN TRƯỚC'} của số ${n} là số nào?`, `What number comes right ${after ? 'AFTER' : 'BEFORE'} ${n}?`),
          opts: makeOpts(ans, [after ? n - 1 : n + 1, n + 10, n]),
          ans
        };
      }
      default: return { q: t('Tính: 5 + 3 = ?', 'Add: 5 + 3 = ?'), opts: ['7', '8', '9', '10'], ans: '8' };
    }
  };
})();
