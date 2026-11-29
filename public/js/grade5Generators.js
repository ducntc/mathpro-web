// public/js/grade5Generators.js
(function () {
  const t = (vi, en) => (localStorage.getItem('mathpro_lang') === 'en' ? en : vi);

  window.GRADE5_TOPICS = [
    { code:'A', title:t('Ôn tập Phân số, Hỗn số & Phân số thập phân','Fractions, Mixed Numbers & Decimal Fractions'), skills:[
      {id:'g5-a-1',title:t('Chuyển hỗn số thành phân số','Convert mixed numbers to fractions'),free:true,type:'mixed_num',max:5},
      {id:'g5-a-2',title:t('Phân số thập phân & Chuyển sang số thập phân','Decimal fractions'),free:false,type:'frac_dec',max:10}
    ]},
    { code:'B', title:t('Giải toán Tỉ số: Tổng – Tỉ & Hiệu – Tỉ','Ratios: Sum & Difference Problems'), skills:[
      {id:'g5-b-1',title:t('Tìm hai số khi biết Tổng và Tỉ số','Sum and ratio word problems'),free:true,type:'sum_ratio',max:60},
      {id:'g5-b-2',title:t('Tìm hai số khi biết Hiệu và Tỉ số','Difference and ratio word problems'),free:false,type:'diff_ratio',max:60}
    ]},
    { code:'C', title:t('Số thập phân & Hàng của số thập phân','Decimal Place Value'), skills:[
      {id:'g5-c-1',title:t('Giá trị chữ số theo hàng thập phân','Place value in decimals'),free:false,type:'dec_place',max:9},
      {id:'g5-c-2',title:t('So sánh hai số thập phân','Compare decimals'),free:false,type:'dec_cmp',max:20}
    ]},
    { code:'D', title:t('Làm tròn số thập phân','Rounding Decimals'), skills:[
      {id:'g5-d-1',title:t('Làm tròn đến số tự nhiên gần nhất','Round decimals to whole numbers'),free:false,type:'dec_round_int',max:20},
      {id:'g5-d-2',title:t('Làm tròn đến hàng phần mười, phần trăm','Round to tenths and hundredths'),free:false,type:'dec_round_tenths',max:20}
    ]},
    { code:'E', title:t('Cộng & Trừ số thập phân','Add & Subtract Decimals'), skills:[
      {id:'g5-e-1',title:t('Cộng hai hoặc ba số thập phân','Add decimals'),free:false,type:'dec_add',max:20},
      {id:'g5-e-2',title:t('Trừ hai số thập phân & Tìm x','Subtract decimals'),free:false,type:'dec_sub',max:20}
    ]},
    { code:'F', title:t('Nhân số thập phân','Multiplying Decimals'), skills:[
      {id:'g5-f-1',title:t('Nhân nhẩm với 10, 100, 0.1, 0.01','Multiply decimals by 10, 100, 0.1, 0.01'),free:false,type:'dec_mul10',max:20},
      {id:'g5-f-2',title:t('Nhân số thập phân với số thập phân','Multiply decimals'),free:false,type:'dec_mul',max:10}
    ]},
    { code:'G', title:t('Chia số thập phân','Dividing Decimals'), skills:[
      {id:'g5-g-1',title:t('Chia nhẩm cho 10, 100, 0.1, 0.01','Divide by 10, 100, 0.1, 0.01'),free:true,type:'dec_div10',max:50},
      {id:'g5-g-2',title:t('Chia một số cho số thập phân','Divide decimals'),free:false,type:'dec_div',max:20}
    ]},
    { code:'H', title:t('Tỉ số phần trăm (%)','Percentages (%)'), skills:[
      {id:'g5-h-1',title:t('Tìm tỉ số phần trăm của hai số','Find what percent one number is of another'),free:false,type:'pct_of',max:50},
      {id:'g5-h-2',title:t('Tìm giá trị phần trăm của một số','Find percent of a number'),free:false,type:'pct_val',max:200}
    ]},
    { code:'I', title:t('Ứng dụng Tỉ số phần trăm thực tế','Percent Applications'), skills:[
      {id:'g5-i-1',title:t('Tính giá bán sau khi giảm giá (%)','Sale prices & discounts'),free:false,type:'discount',max:200},
      {id:'g5-i-2',title:t('Tính tiền lãi gửi tiết kiệm & Tìm số ban đầu','Savings interest & reverse percent'),free:false,type:'interest5',max:500}
    ]},
    { code:'J', title:t('Đơn vị đo diện tích (ha, km²) & Tỉ lệ bản đồ','Land Area Units & Map Scale'), skills:[
      {id:'g5-j-1',title:t('Đổi Héc-ta (ha), km², m²','Convert hectares, km², and m²'),free:false,type:'ha_m2',max:15},
      {id:'g5-j-2',title:t('Độ dài thực tế trên bản đồ tỉ lệ 1 : N','Map scale word problems'),free:false,type:'map_scale5',max:15}
    ]},
    { code:'K', title:t('Hình tam giác','Triangles'), skills:[
      {id:'g5-k-1',title:t('Tính diện tích hình tam giác','Area of a triangle'),free:false,type:'area_tri',max:20},
      {id:'g5-k-2',title:t('Tìm độ dài đáy hoặc chiều cao tam giác','Find missing base or height of a triangle'),free:false,type:'tri_h',max:20}
    ]},
    { code:'L', title:t('Hình thang','Trapezoids'), skills:[
      {id:'g5-l-1',title:t('Tính diện tích hình thang','Area of a trapezoid'),free:false,type:'area_trap',max:16},
      {id:'g5-l-2',title:t('Tìm tổng hai đáy hoặc chiều cao hình thang','Find height or sum of bases in trapezoids'),free:false,type:'trap_missing',max:12}
    ]},
    { code:'M', title:t('Hình tròn (Chu vi & Diện tích)','Circles'), skills:[
      {id:'g5-m-1',title:t('Tính chu vi hình tròn (C = d × 3,14 = 2r × 3,14)','Circumference of a circle'),free:false,type:'circ_c',max:10},
      {id:'g5-m-2',title:t('Tính diện tích hình tròn (S = r × r × 3,14)','Area of a circle'),free:false,type:'circ_s',max:6}
    ]},
    { code:'N', title:t('Diện tích Hình hộp chữ nhật & Hình lập phương','Surface Area of Boxes & Cubes'), skills:[
      {id:'g5-n-1',title:t('Diện tích xung quanh & toàn phần hình hộp chữ nhật','Surface area of rectangular prisms'),free:false,type:'box_sa5',max:10},
      {id:'g5-n-2',title:t('Diện tích xung quanh & toàn phần hình lập phương','Surface area of cubes'),free:false,type:'cube_stp',max:10}
    ]},
    { code:'O', title:t('Đơn vị đo Thể tích (cm³, dm³, m³)','Volume Units'), skills:[
      {id:'g5-o-1',title:t('Đổi m³ sang dm³ (lít) và cm³','Convert m³ to dm³ (liters)'),free:false,type:'m3_dm3',max:10},
      {id:'g5-o-2',title:t('Đổi số thập phân các đơn vị thể tích','Decimal volume conversions'),free:false,type:'vol_dec_conv',max:15}
    ]},
    { code:'P', title:t('Thể tích Hình hộp chữ nhật & Hình lập phương','Volume of Prisms & Cubes'), skills:[
      {id:'g5-p-1',title:t('Thể tích hình hộp chữ nhật & Bài toán bể nước','Volume of rectangular prisms & tanks'),free:false,type:'vol_box',max:10},
      {id:'g5-p-2',title:t('Thể tích hình lập phương','Volume of cubes'),free:false,type:'vol_cube',max:8}
    ]},
    { code:'Q', title:t('Số đo thời gian & Phép tính thời gian','Operations with Time'), skills:[
      {id:'g5-q-1',title:t('Cộng & Trừ số đo thời gian','Add & subtract hours and minutes'),free:false,type:'time_add',max:5},
      {id:'g5-q-2',title:t('Đổi giờ thập phân sang giờ – phút','Convert decimal hours to minutes'),free:false,type:'hour_dec',max:4}
    ]},
    { code:'R', title:t('Vận tốc (v = s : t)','Speed & Velocity'), skills:[
      {id:'g5-r-1',title:t('Tính vận tốc chuyển động đều','Calculate speed (km/h)'),free:false,type:'vel',max:60},
      {id:'g5-r-2',title:t('Đổi đơn vị vận tốc m/giây ↔ km/giờ','Convert m/s to km/h'),free:false,type:'ms_kmh',max:20}
    ]},
    { code:'S', title:t('Quãng đường & Chuyển động hai xe','Distance & Two-Vehicle Motion'), skills:[
      {id:'g5-s-1',title:t('Tính quãng đường (s = v × t)','Calculate distance'),free:false,type:'dist',max:60},
      {id:'g5-s-2',title:t('Hai xe đi ngược chiều gặp nhau','Two vehicles moving toward each other'),free:false,type:'meet_motion',max:50}
    ]},
    { code:'T', title:t('Thời gian chuyển động & Khởi hành','Travel Time'), skills:[
      {id:'g5-t-1',title:t('Tính thời gian đi (t = s : v)','Calculate travel time'),free:true,type:'time_travel',max:60},
      {id:'g5-t-2',title:t('Tìm thời điểm đến nơi ( tính cả giờ nghỉ )','Find arrival time'),free:false,type:'arrival_time',max:50}
    ]},
    { code:'U', title:t('Biểu đồ hình quạt tròn','Circle Graphs (Pie Charts)'), skills:[
      {id:'g5-u-1',title:t('Tìm tỉ lệ % còn thiếu trên biểu đồ quạt','Find missing % in circle graphs'),free:false,type:'pie',max:100},
      {id:'g5-u-2',title:t('Tính số lượng cụ thể từ biểu đồ hình quạt','Calculate values from pie charts'),free:false,type:'pie_val',max:200}
    ]},
    { code:'V', title:t('Tư duy Tổng hợp & Xác suất thực nghiệm','Problem Solving & Probability'), skills:[
      {id:'g5-v-1',title:t('Tính nhanh số thập phân (Nhân với 0,25 ; 0,5 ; 1,25)','Mental math tricks with decimals'),free:false,type:'dec_fast',max:20},
      {id:'g5-v-2',title:t('Tỉ số số lần lặp lại của một sự kiện','Experimental probability ratio'),free:false,type:'exp_prob5',max:20}
    ]}
  ];

  window.generateGrade5Question = function (type, max = 100) {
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
      case 'mixed_num': { const w = r(1, max), a = r(1, 3), b = r(4, 7), ans = `${w * b + a}/${b}`; return { q: t(`Chuyển hỗn số ${w} và ${a}/${b} thành phân số:`, `Convert mixed number ${w} ${a}/${b} to an improper fraction:`), opts: sh([ans, `${w + a}/${b}`, `${w * b}/${b}`, `${a * b + w}/${b}`]), ans }; }
      case 'frac_dec': { const a = r(1, 9), mode = r(0, 1); if (mode === 0) { const ans = `0.00${a}`; return { q: t(`Phân số thập phân ${a}/1000 viết thành số thập phân là:`, `Write ${a}/1000 as a decimal:`), opts: sh([ans, `0.0${a}`, `0.${a}`, `${a}.001`]), ans }; } const n = r(12, 89), ans = (n / 100).toFixed(2); return { q: t(`Phân số thập phân ${n}/100 viết thành số thập phân là:`, `Write ${n}/100 as a decimal:`), opts: sh([ans, (n / 10).toFixed(1), `0.0${n}`, `${n}.0`]), ans }; }
      case 'sum_ratio': { const k = r(2, 4), part = r(6, 15), tot = part * (k + 1), askBig = r(0, 1) === 1, ans = askBig ? part * k : part; return { q: t(`Tổng của hai số là ${tot}, tỉ số của chúng là 1/${k}. Tìm số ${askBig ? 'LỚN' : 'BÉ'}:`, `Two numbers have sum ${tot} and ratio 1:${k}. Find the ${askBig ? 'LARGER' : 'SMALLER'} number:`), opts: opts(ans, [askBig ? part : part * k, ans + 3, ans - 2]), ans: String(ans) }; }
      case 'diff_ratio': { const p = r(2, 4), qRatio = p + r(1, 3), unit = r(4, 10), diff = (qRatio - p) * unit, ans = p * unit; return { q: t(`Hiệu của hai số là ${diff}, tỉ số của hai số là ${p}/${qRatio}. Tìm số BÉ:`, `Two numbers have difference ${diff} and ratio ${p}:${qRatio}. Find the SMALLER number:`), opts: opts(ans, [qRatio * unit, unit, ans + unit]), ans: String(ans) }; }
      case 'dec_place': {
        const d = r(1, 9), mode = r(0, 2);
        const num = mode === 0 ? `24.${d}75` : (mode === 1 ? `24.8${d}5` : `24.83${d}`);
        const labels = [t('Hàng phần mười', 'Tenths'), t('Hàng phần trăm', 'Hundredths'), t('Hàng phần nghìn', 'Thousandths'), t('Hàng đơn vị', 'Ones')];
        return { q: t(`Trong số thập phân ${num}, chữ số ${d} thuộc hàng nào?`, `In ${num}, what place is the digit ${d} in?`), opts: labels, ans: labels[mode] };
      }
      case 'dec_cmp': { const a = (r(105, 995) / 100).toFixed(2), b = (r(105, 995) / 100).toFixed(2); return { q: t(`So sánh hai số thập phân: ${a} ___ ${b}`, `Compare: ${a} ___ ${b}`), opts: ['<', '>', '='], ans: Number(a) < Number(b) ? '<' : (Number(a) > Number(b) ? '>' : '=') }; }
      case 'dec_round_int': { const n = r(3, 25), d = r(1, 9), ans = d >= 5 ? n + 1 : n; return { q: t(`Làm tròn số thập phân ${n}.${d}4 đến số tự nhiên gần nhất:`, `Round ${n}.${d}4 to the nearest whole number:`), opts: opts(ans, [d >= 5 ? n : n + 1, n + 2, Math.max(0, n - 1)]), ans: String(ans) }; }
      case 'dec_round_tenths': { const n = r(2, 18), t1 = r(1, 8), h1 = r(5, 9), ans = `${n}.${t1 + 1}`; return { q: t(`Làm tròn số ${n}.${t1}${h1} đến hàng phần mười:`, `Round ${n}.${t1}${h1} to the nearest tenth:`), opts: sh([ans, `${n}.${t1}`, `${n + 1}.0`, `${n}.${t1}${h1 - 1}`]), ans }; }
      case 'dec_add': { const a = r(12, 65) / 10, b = r(15, 75) / 10, ans = Number((a + b).toFixed(1)); return { q: t(`Tính: ${a} + ${b} = ?`, `Add: ${a} + ${b} = ?`), opts: opts(ans, [Number((ans + 1).toFixed(1)), Number((ans - 0.5).toFixed(1)), Number((ans + 0.2).toFixed(1))]), ans: String(ans) }; }
      case 'dec_sub': { const a = r(50, 98) / 10, b = r(12, 45) / 10, ans = Number((a - b).toFixed(1)); return { q: t(`Tính: ${a} - ${b} = ?`, `Subtract: ${a} - ${b} = ?`), opts: opts(ans, [Number((ans + 1).toFixed(1)), Number((ans - 0.5).toFixed(1)), Number((a + b).toFixed(1))]), ans: String(ans) }; }
      case 'dec_mul10': {
        const a = r(12, 95) / 10;
        if (r(0, 1)) { const ans = Number((a * 10).toFixed(0)); return { q: t(`Tính nhẩm: ${a} × 10 = ?`, `Mental math: ${a} × 10 = ?`), opts: opts(ans, [a * 100, Number((a / 10).toFixed(2)), ans + 1]), ans: String(ans) }; }
        const ans = (a * 0.1).toFixed(2); return { q: t(`Tính nhẩm: ${a} × 0.1 = ?`, `Mental math: ${a} × 0.1 = ?`), opts: sh([ans, (a * 10).toFixed(0), a.toFixed(1), (a * 0.01).toFixed(3)]), ans };
      }
      case 'dec_mul': { const a = r(12, 35) / 10, b = pick([2, 4, 5, 0.5, 1.5]), ans = Number((a * b).toFixed(2)); return { q: t(`Tính: ${a} × ${b} = ?`, `Multiply: ${a} × ${b} = ?`), opts: opts(ans, [Number((ans + 1).toFixed(2)), Number((ans + 0.5).toFixed(2)), Number((a + b).toFixed(2))]), ans: String(ans) }; }
      case 'dec_div10': {
        const a = r(15, 95);
        if (r(0, 1)) { const ans = (a / 10).toFixed(1); return { q: t(`Tính nhẩm: ${a} : 10 = ?`, `Divide: ${a} ÷ 10 = ?`), opts: sh([ans, (a / 100).toFixed(2), `${a * 10}`, `0.0${a}`]), ans }; }
        const b = r(2, 9) + 0.5, ans = Number((b / 0.1).toFixed(0)); return { q: t(`Tính nhẩm: ${b} : 0.1 = ?`, `Mental math: ${b} ÷ 0.1 = ?`), opts: opts(ans, [Number((b * 0.1).toFixed(2)), ans * 10, ans + 5]), ans: String(ans) };
      }
      case 'dec_div': { const divisor = pick([0.5, 0.2, 0.4, 2.5]), q = r(3, 12), dividend = Number((divisor * q).toFixed(2)); return { q: t(`Tính thương: ${dividend} : ${divisor} = ?`, `Divide: ${dividend} ÷ ${divisor} = ?`), opts: opts(q, [q * 10, q / 2, q + 2]), ans: String(q) }; }
      case 'pct_of': { const [a, b, p] = pick([[12, 48, 25], [15, 50, 30], [18, 45, 40], [24, 30, 80], [9, 60, 15]]); const ans = `${p}%`; return { q: t(`Tỉ số phần trăm của ${a} và ${b} là:`, `What percent of ${b} is ${a}?`), opts: sh([ans, `${100 - p}%`, `${a}%`, `${p + 10}%`]), ans }; }
      case 'pct_val': { const p = pick([10, 15, 20, 25, 40, 50]), n = r(2, 10) * 20, ans = (n * p) / 100; return { q: t(`Tìm ${p}% của ${n}:`, `Find ${p}% of ${n}:`), opts: opts(ans, [ans + 10, ans + 5, n - ans]), ans: String(ans) }; }
      case 'discount': { const pr = r(2, 10) * 50, off = pick([10, 20, 30]), ans = (pr * (100 - off)) / 100; return { q: t(`Một chiếc cặp giá ${pr} nghìn đồng, nhân dịp khai giảng giảm ${off}%. Giá sau khi giảm là (nghìn đồng):`, `A $${pr} backpack is ${off}% off. What is the sale price?`), opts: opts(ans, [(pr * off) / 100, ans + 10, ans - 10]), ans: String(ans) }; }
      case 'interest5': {
        const deposit = pick([10, 20, 50]), rate = pick([5, 6, 7]), ans = (deposit * 1000 * rate) / 100;
        return { q: t(`Gửi tiết kiệm ${deposit} triệu đồng với lãi suất ${rate}% một năm. Sau 1 năm tiền lãi nhận được là (nghìn đồng):`, `Deposit ${deposit},000k at ${rate}% annual interest. Interest earned after 1 year (in k):`), opts: opts(ans, [ans / 10, ans + 100, deposit * rate]), ans: String(ans) };
      }
      case 'ha_m2': {
        if (r(0, 1)) { const h = r(2, max), ans = `${h * 10000} m²`; return { q: `${h} ha = ___ m²?`, opts: sh([ans, `${h * 1000} m²`, `${h * 100} m²`, `${h * 100000} m²`]), ans }; }
        const k = r(2, max), ans = `${k * 100} ha`; return { q: `${k} km² = ___ ha?`, opts: sh([ans, `${k * 1000} ha`, `${k * 10} ha`, `${k * 10000} ha`]), ans };
      }
      case 'map_scale5': {
        const cm = r(2, 8), scaleK = pick([1000, 2000, 5000, 10000]), realM = (cm * scaleK) / 100, ans = `${realM} m`;
        return { q: t(`Trên bản đồ tỉ lệ 1 : ${scaleK}, quãng đường dài ${cm} cm thì ngoài thực tế dài bao nhiêu mét?`, `On a 1:${scaleK} map, ${cm} cm represents how many meters in reality?`), opts: sh([ans, `${realM * 10} m`, `${cm * scaleK} m`, `${realM / 10} m`]), ans };
      }
      case 'area_tri': { const a = r(4, 12) * 2, h = r(3, 10), ans = `${(a * h) / 2} cm²`; return { q: t(`Diện tích hình tam giác có độ dài đáy ${a} cm, chiều cao ${h} cm là:`, `Area of a triangle with base ${a} cm and height ${h} cm:`), opts: sh([ans, `${a * h} cm²`, `${a + h} cm²`, `${(a * h) / 2 + 4} cm²`]), ans }; }
      case 'tri_h': { const a = r(4, 10), h = r(4, 12), s = (a * h) / 2, ans = `${h} cm`; return { q: t(`Hình tam giác có diện tích ${s} cm² và độ dài đáy ${a} cm thì chiều cao là:`, `A triangle has area ${s} cm² and base ${a} cm. Its height is:`), opts: sh([ans, `${s / a} cm`, `${h * 2} cm`, `${h + 2} cm`]), ans }; }
      case 'area_trap': { const a = r(4, 10), b = r(6, 12), h = r(2, 6) * 2, ans = `${((a + b) * h) / 2} cm²`; return { q: t(`Diện tích hình thang có đáy lớn ${b} cm, đáy bé ${a} cm và chiều cao ${h} cm là:`, `Area of a trapezoid with bases ${a} cm, ${b} cm and height ${h} cm:`), opts: sh([ans, `${(a + b) * h} cm²`, `${a * b * h} cm²`, `${a + b + h} cm²`]), ans }; }
      case 'trap_missing': { const a = r(5, 9), b = r(9, 15), h = r(4, 10), s = ((a + b) * h) / 2, ans = `${h} cm`; return { q: t(`Hình thang có diện tích ${s} cm², hai đáy là ${a} cm và ${b} cm. Chiều cao hình thang là:`, `Trapezoid area is ${s} cm² with bases ${a} cm and ${b} cm. Find height:`), opts: sh([ans, `${h / 2} cm`, `${h * 2} cm`, `${h + 2} cm`]), ans }; }
      case 'circ_c': { const d = r(2, max), ans = (d * 3.14).toFixed(2); return { q: t(`Chu vi hình tròn có đường kính d = ${d} cm (π = 3.14) là (cm):`, `Circumference of a circle with diameter d = ${d} cm (π = 3.14):`), opts: sh([ans, (d * 2 * 3.14).toFixed(2), (d * d * 3.14).toFixed(2), (d * 3.14 + 2).toFixed(2)]), ans }; }
      case 'circ_s': { const rad = r(2, max), ans = (rad * rad * 3.14).toFixed(2); return { q: t(`Diện tích hình tròn có bán kính r = ${rad} cm (π = 3.14) là (cm²):`, `Area of a circle with radius r = ${rad} cm (π = 3.14):`), opts: sh([ans, (rad * 2 * 3.14).toFixed(2), (rad * 3.14).toFixed(2), (rad * rad * 6.28).toFixed(2)]), ans }; }
      case 'box_sa5': { const a = r(4, 8), b = r(3, 6), h = r(2, 5), sxq = 2 * (a + b) * h, ans = `${sxq} cm²`; return { q: t(`Diện tích xung quanh của hình hộp chữ nhật có chiều dài ${a} cm, rộng ${b} cm, cao ${h} cm là:`, `Lateral surface area of a rectangular prism (${a}×${b}×${h} cm):`), opts: sh([ans, `${a * b * h} cm²`, `${(a + b) * h} cm²`, `${sxq + 2 * a * b} cm²`]), ans }; }
      case 'cube_stp': { const a = r(2, max), askSxq = r(0, 1) === 1, val = askSxq ? a * a * 4 : a * a * 6, ans = `${val} cm²`; return { q: askSxq ? t(`Diện tích xung quanh hình lập phương cạnh ${a} cm là:`, `Lateral surface area of a cube with side ${a} cm:`) : t(`Diện tích toàn phần hình lập phương cạnh ${a} cm là:`, `Total surface area of a cube with side ${a} cm:`), opts: sh([ans, `${askSxq ? a * a * 6 : a * a * 4} cm²`, `${a * a * a} cm²`, `${a * 12} cm²`]), ans }; }
      case 'm3_dm3': { const m = r(2, max), ans = `${m * 1000} dm³`; return { q: `${m} m³ = ___ dm³ (lít)?`, opts: sh([ans, `${m * 100} dm³`, `${m * 10} dm³`, `${m * 10000} dm³`]), ans }; }
      case 'vol_dec_conv': { const whole = r(1, 6), dec = r(2, 9), ans = whole * 1000 + dec * 100; return { q: t(`Đổi đơn vị: ${whole}.${dec} m³ = ___ dm³?`, `Convert: ${whole}.${dec} m³ = ___ dm³?`), opts: opts(ans, [whole * 100 + dec * 10, whole * 1000 + dec, whole * 1000 + dec * 10]), ans: String(ans) }; }
      case 'vol_box': { const a = r(4, 8), b = r(3, 6), c = r(2, 5), ans = `${a * b * c} dm³`; return { q: t(`Một bể cá dạng hình hộp chữ nhật có kích thước trong lòng bể là ${a} dm, ${b} dm, ${c} dm. Thể tích bể là:`, `A fish tank measures ${a} dm × ${b} dm × ${c} dm. Its volume is:`), opts: sh([ans, `${2 * (a + b) * c} dm³`, `${(a + b) * c} dm³`, `${a * b + c} dm³`]), ans }; }
      case 'vol_cube': { const a = r(2, max), ans = `${a * a * a} cm³`; return { q: t(`Thể tích hình lập phương có cạnh ${a} cm là:`, `Volume of a cube with side ${a} cm:`), opts: sh([ans, `${a * a * 6} cm³`, `${a * a * 4} cm³`, `${a * 3} cm³`]), ans }; }
      case 'time_add': { const h1 = r(1, 3), m1 = r(25, 45), h2 = r(1, 3), m2 = r(20, 40), totM = m1 + m2, finH = h1 + h2 + Math.floor(totM / 60), finM = totM % 60, ans = t(`${finH} giờ ${finM} phút`, `${finH}h ${finM}m`); return { q: t(`Tính: ${h1} giờ ${m1} phút + ${h2} giờ ${m2} phút = ?`, `Add: ${h1}h ${m1}m + ${h2}h ${m2}m = ?`), opts: sh([ans, t(`${h1 + h2} giờ ${totM} phút`, `${h1 + h2}h ${totM}m`), t(`${finH + 1} giờ ${finM} phút`, `${finH + 1}h ${finM}m`), t(`${finH} giờ ${finM + 10} phút`, `${finH}h ${finM + 10}m`)]), ans }; }
      case 'hour_dec': { const h = r(1, 3), [dec, mins] = pick([['25', 15], ['5', 30], ['75', 45]]), ans = t(`${h * 60 + mins} phút`, `${h * 60 + mins} min`); return { q: t(`Đổi ${h}.${dec} giờ ra phút:`, `Convert ${h}.${dec} hours to minutes:`), opts: sh([ans, t(`${h * 100 + Number(dec)} phút`, `${h * 100 + Number(dec)} min`), t(`${h * 60 + Number(dec)} phút`, `${h * 60 + Number(dec)} min`), t(`${(h + 1) * 60} phút`, `${(h + 1) * 60} min`)]), ans }; }
      case 'vel': { const v = r(35, 60), tm = r(2, 4), ans = t(`${v} km/giờ`, `${v} km/h`); return { q: t(`Một ô tô đi quãng đường ${v * tm} km trong ${tm} giờ. Vận tốc của ô tô là:`, `A car travels ${v * tm} km in ${tm} hours. Its speed is:`), opts: sh([ans, t(`${v + 10} km/giờ`, `${v + 10} km/h`), t(`${v - 5} km/giờ`, `${v - 5} km/h`), t(`${v * tm} km/giờ`, `${v * tm} km/h`)]), ans }; }
      case 'ms_kmh': { const ms = pick([5, 10, 15, 20, 25]), ans = t(`${Math.round(ms * 3.6)} km/giờ`, `${Math.round(ms * 3.6)} km/h`); return { q: t(`Đổi vận tốc ${ms} m/giây sang km/giờ:`, `Convert ${ms} m/s to km/h:`), opts: sh([ans, t(`${ms * 3} km/giờ`, `${ms * 3} km/h`), t(`${ms * 6} km/giờ`, `${ms * 6} km/h`), t(`${ms * 10} km/giờ`, `${ms * 10} km/h`)]), ans }; }
      case 'dist': { const v = r(30, 60), tm = pick([1.5, 2, 2.5, 3]), ans = `${v * tm} km`; return { q: t(`Xe máy đi với vận tốc ${v} km/giờ trong ${tm} giờ. Quãng đường đi được là:`, `At ${v} km/h for ${tm} hours, distance traveled is:`), opts: sh([ans, `${v + tm} km`, `${v * tm + 15} km`, `${Math.round(v / tm)} km`]), ans }; }
      case 'meet_motion': { const v1 = r(35, 50), v2 = r(25, 45), tm = r(2, 4), s = (v1 + v2) * tm, ans = t(`${tm} giờ`, `${tm} hours`); return { q: t(`Quãng đường AB dài ${s} km. Hai xe xuất phát cùng lúc từ A và B đi ngược chiều nhau với vận tốc ${v1} km/giờ và ${v2} km/giờ. Sau bao lâu hai xe gặp nhau?`, `A and B are ${s} km apart. Two cars travel toward each other at ${v1} km/h and ${v2} km/h. When do they meet?`), opts: sh([ans, t(`${tm + 1} giờ`, `${tm + 1} hours`), t(`${tm + 2} giờ`, `${tm + 2} hours`), t(`${Math.max(1, tm - 1)} giờ`, `${Math.max(1, tm - 1)} hours`)]), ans }; }
      case 'time_travel': { const v = r(35, 55), tm = r(2, 5), ans = t(`${tm} giờ`, `${tm} hours`); return { q: t(`Quãng đường ${v * tm} km, đi với vận tốc ${v} km/giờ hết thời gian là:`, `How long does it take to travel ${v * tm} km at ${v} km/h?`), opts: sh([ans, t(`${tm + 1} giờ`, `${tm + 1} hours`), t(`${tm - 1} giờ`, `${tm - 1} hours`), t(`${tm * 2} giờ`, `${tm * 2} hours`)]), ans }; }
      case 'arrival_time': { const startH = r(6, 8), runH = r(2, 3), restM = pick([15, 30]), endH = startH + runH, ans = t(`${endH} giờ ${restM} phút`, `${endH}:${restM}`); return { q: t(`Bác Ba khởi hành lúc ${startH} giờ, đi trên đường hết ${runH} giờ và nghỉ dọc đường ${restM} phút. Hỏi bác đến nơi lúc mấy giờ?`, `Depart at ${startH}:00, drive for ${runH} hours with a ${restM}-min break. Arrival time:`), opts: sh([ans, t(`${endH} giờ đúng`, `${endH}:00`), t(`${endH + 1} giờ ${restM} phút`, `${endH + 1}:${restM}`), t(`${startH + runH - 1} giờ ${restM} phút`, `${startH + runH - 1}:${restM}`)]), ans }; }
      case 'pie': { const a = r(20, 40), b = r(20, 35), ans = `${100 - a - b}%`; return { q: t(`Biểu đồ hình quạt tròn gồm 3 nhóm: Nhóm A chiếm ${a}%, Nhóm B chiếm ${b}%. Nhóm C còn lại chiếm:`, `In a 3-sector pie chart, A is ${a}% and B is ${b}%. Remaining sector C is:`), opts: sh([ans, `${a + b}%`, `${100 - a}%`, `${100 - b}%`]), ans }; }
      case 'pie_val': { const tot = pick([100, 200, 400]), pct = pick([15, 25, 30, 45]), ans = (tot * pct) / 100; return { q: t(`Khảo sát ${tot} học sinh về môn thể thao yêu thích, biểu đồ quạt cho thấy môn Bóng đá chiếm ${pct}%. Có bao nhiêu bạn thích Bóng đá?`, `Out of ${tot} students in a pie chart, ${pct}% chose Soccer. How many students chose Soccer?`), opts: opts(ans, [pct, tot - ans, ans + 10]), ans: String(ans) }; }
      case 'dec_fast': { const k = r(3, 15), n = k * 4, ans = k; return { q: t(`Tính nhẩm nhanh: ${n} × 0.25 = ?`, `Mental math trick: ${n} × 0.25 = ?`), opts: opts(ans, [n * 25, k * 2, k + 4]), ans: String(ans) }; }
      case 'exp_prob5': { const tot = 20, hits = r(7, 17), ans = `${hits}/${tot}`; return { q: t(`Sút bóng vào khung thành ${tot} lần thì có ${hits} lần bóng vào lưới. Tỉ số mô tả số lần bóng vào lưới so với tổng số lần sút là:`, `Out of ${tot} penalty kicks, ${hits} scored. Ratio of goals to total kicks:`), opts: sh([ans, `${tot - hits}/${tot}`, `${tot}/${hits}`, `${hits}/${tot - hits}`]), ans }; }
      default: return { q: t('25% của 200 = ?', '25% of 200 = ?'), opts: ['25', '50', '75', '100'], ans: '50' };
    }
  };
})();
