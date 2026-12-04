// === VIP & TRIAL ACCESS HELPER (Dùng chung cho Skills, Lessons, Videos, Games, Fluency, Exams) ===
window.MathProVIP = {
  isVipUser: false,
  isTrialUser: false,
  accessTier: 'free', // 'free' | 'trial' | 'vip'

  isVipOrAdmin(user, planType) {
    if (!user) return false;
    if (user.role === 'admin' || user.email === 'admin@mathpro.vn') return true;
    const isActive = Boolean(user.vip_expires_at && new Date(user.vip_expires_at) > new Date());
    if (isActive && planType !== 'trial') return true;
    return false;
  },

  getFreeCount(total) {
    if (!total || total <= 0) return 0;
    if (this.isTrialUser) return Math.min(total, Math.max(2, Math.ceil(total * 0.25)));
    return Math.max(1, Math.ceil(total * 0.1));
  },

  isLocked(index, total) {
    if (this.isVipUser) return false;
    return index >= this.getFreeCount(total);
  },

  openVipModal() {
    const modal = document.getElementById('vip-modal');
    if (modal) {
      modal.classList.add('open');
    } else {
      const lang = localStorage.getItem('mathpro_lang') || 'vi';
      const msg = lang === 'en'
        ? '🔒 This content is for VIP Members only. Go to VIP registration page?'
        : '🔒 Nội dung này dành cho Thành viên VIP. Chuyển đến trang nâng cấp gói học ngay?';
      if (confirm(msg)) window.location.href = '/subscribe.html';
    }
  }
};

// Tự động nạp /js/examBank.js nếu trang HTML chưa gắn thẻ <script src="/js/examBank.js">
function ensureExamBankLoaded() {
  if (window.MathProExams) return Promise.resolve();
  return new Promise((resolve) => {
    const existing = document.querySelector('script[src*="examBank.js"]');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => resolve());
      return;
    }
    const sc = document.createElement('script');
    sc.src = '/js/examBank.js';
    sc.onload = () => resolve();
    sc.onerror = () => resolve();
    document.head.appendChild(sc);
  });
}

// === KHO BÀI HỌC LÝ THUYẾT (LESSONS) CHO LỚP 5 - 9 ===
const GRADE_LESSONS = {
  5: [
    { tag: 'Số thập phân', title: 'Cấu tạo, So sánh & Làm tròn Số thập phân', summary: 'Hiểu phần nguyên, phần thập phân (hàng phần mười, phần trăm, phần nghìn) và quy tắc làm tròn.', formula: 'a,bcd = a + b/10 + c/100 + d/1000', example: '25,408 đọc là hai mươi lăm phẩy bốn trăm linh tám. Làm tròn đến hàng phần mười được 25,4.', tip: 'Thêm chữ số 0 vào tận cùng bên phải phần thập phân thì giá trị số thập phân không đổi (3,5 = 3,50).' },
    { tag: 'Số thập phân', title: 'Bốn phép tính với Số thập phân & Tính nhẩm', summary: 'Quy tắc cộng, trừ, nhân, chia số thập phân và dịch dấu phẩy khi nhân/chia cho 10, 100, 0,1, 0,01.', formula: 'Nhân 10, 100 → Dịch dấu phẩy sang phải ; Nhân 0,1; 0,01 → Dịch sang trái', example: '34,56 × 100 = 3456 ; 12,5 × 0,1 = 1,25.', tip: 'Chia một số cho 0,25 tức là nhân số đó với 4; chia cho 0,5 tức là nhân với 2.' },
    { tag: 'Tỉ số & %', title: 'Ba bài toán cơ bản về Tỉ số phần trăm', summary: 'Tìm tỉ số % của hai số; tìm p% của một số và tìm một số khi biết p% của nó.', formula: 'Tỉ số % của a và b = (a : b) × 100% ; Giá sau giảm p% = Giá gốc × (100% - p%)', example: 'Áo giá 200.000đ giảm 15% còn: 200.000 × 85% = 170.000đ.', tip: 'Khi tính % tăng/giảm giá, luôn lấy giá ban đầu làm mốc 100%.' },
    { tag: 'Hình phẳng', title: 'Diện tích Hình tam giác, Hình thang & Hình tròn', summary: 'Công thức tính chu vi và diện tích các hình phẳng trọng tâm Lớp 5.', formula: 'S_tam_giác = (a × h)/2 ; S_thang = ((a + b) × h)/2 ; C_tròn = 2πr ; S_tròn = πr²', example: 'Hình tròn bán kính r = 5cm có chu vi C = 2 × 5 × 3,14 = 31,4cm và diện tích S = 5 × 5 × 3,14 = 78,5 cm².', tip: 'Hai tam giác có chung đường cao thì tỉ số diện tích bằng tỉ số hai cạnh đáy.' },
    { tag: 'Hình khối', title: 'Diện tích & Thể tích Hình hộp chữ nhật, Hình lập phương', summary: 'Tính diện tích xung quanh, diện tích toàn phần và thể tích khối hộp.', formula: 'V_hộp = a × b × c ; S_tp_lập_phương = 6 × a² ; V_lập_phương = a³', example: 'Hình lập phương cạnh 4dm có thể tích V = 4 × 4 × 4 = 64 dm³ = 64 lít.', tip: 'Ghi nhớ quy đổi thể tích: 1 dm³ = 1 lít ; 1 m³ = 1000 dm³ = 1000 lít.' },
    { tag: 'Chuyển động', title: 'Toán Chuyển động đều: Vận tốc, Quãng đường, Thời gian', summary: 'Mối quan hệ giữa v, s, t và bài toán hai xe chuyển động ngược chiều / cùng chiều.', formula: 'v = s : t ; s = v × t ; t_gặp_nhau = S : (v₁ + v₂) ; t_đuổi_kịp = S_cách : (v₁ - v₂)', example: 'Hai xe cách nhau 90km đi ngược chiều với vận tốc 38 km/h và 52 km/h sẽ gặp nhau sau: 90 : (38 + 52) = 1 giờ.', tip: 'Luôn kiểm tra và đổi đồng nhất đơn vị (km/giờ với km và giờ) trước khi áp dụng công thức.' },
    { tag: 'Toán CLC', title: 'Dãy phân số theo quy luật & Dãy số cách đều', summary: 'Phương pháp khử liên tiếp dãy phân số và công thức tính tổng dãy số cách đều ôn thi vào Lớp 6 CLC.', formula: '1/[n(n+1)] = 1/n - 1/(n+1) ; Tổng = (Số đầu + Số cuối) × Số số hạng : 2', example: '1/(1×2) + 1/(2×3) + ... + 1/(9×10) = 1 - 1/10 = 9/10.', tip: 'Nếu tử số bằng khoảng cách giữa hai thừa số dưới mẫu thì tách trực tiếp thành hiệu hai phân số.' },
    { tag: 'Toán CLC', title: 'Toán Công việc chung & Giả thiết tạm', summary: 'Giải bài toán hai vòi nước cùng chảy và bài toán vừa gà vừa chó bằng phương pháp giả thiết tạm.', formula: '1 giờ làm chung = 1/t₁ + 1/t₂ ⇒ Thời gian hoàn thành = 1 : (1/t₁ + 1/t₂)', example: 'Vòi I chảy 6h đầy bể, vòi II chảy 12h đầy bể ⇒ Mở cả 2 vòi mất: 1 : (1/6 + 1/12) = 4 giờ.', tip: 'Coi toàn bộ công việc hoặc toàn bộ bể nước là 1 đơn vị nguyên.' }
  ],
  6: [
    { tag: 'Số học', title: 'Số nguyên & Trục số', summary: 'Hiểu tập hợp số nguyên âm, số 0, số nguyên dương và cách so sánh trên trục số.', formula: 'ℤ = {..., -3, -2, -1, 0, 1, 2, 3, ...}', example: 'Trên trục số nằm ngang, số nằm bên trái luôn nhỏ hơn số nằm bên phải: -5 < -2 < 0 < 3.', tip: 'Số âm có phần số càng lớn thì giá trị càng nhỏ (ví dụ: -10 < -1).' },
    { tag: 'Số học', title: 'Giá trị tuyệt đối & Số đối', summary: 'Khoảng cách từ một điểm đến điểm 0 trên trục số gọi là giá trị tuyệt đối.', formula: '|a| = a nếu a ≥ 0 ; |a| = -a nếu a < 0', example: '|-7| = 7 và |7| = 7. Số đối của -7 là 7.', tip: 'Giá trị tuyệt đối của mọi số luôn không âm (≥ 0).' },
    { tag: 'Số học', title: 'ƯCLN & BCNN', summary: 'Tìm Ước chung lớn nhất và Bội chung nhỏ nhất bằng phân tích thừa số nguyên tố.', formula: 'a × b = ƯCLN(a, b) × BCNN(a, b)', example: '12 = 2² × 3; 18 = 2 × 3² ⇒ ƯCLN(12,18) = 2 × 3 = 6; BCNN = 2² × 3² = 36.', tip: 'ƯCLN lấy thừa số CHUNG với số mũ NHỎ nhất; BCNN lấy CHUNG & RIÊNG với số mũ LỚN nhất.' },
    { tag: 'Số học', title: 'Lũy thừa & Thứ tự phép tính (PEMDAS)', summary: 'Quy tắc tính giá trị biểu thức có dấu ngoặc và lũy thừa.', formula: 'Ngoặc ( ) → Lũy thừa (aⁿ) → Nhân/Chia (×, ÷) → Cộng/Trừ (+, -)', example: '2 + 3 × 4² = 2 + 3 × 16 = 2 + 48 = 50.', tip: 'Nhân và Chia ngang hàng nhau, thực hiện từ trái sang phải.' },
    { tag: 'Phân số', title: 'Phép nhân & Phép chia phân số', summary: 'Nhân tử với tử, mẫu với mẫu; chia phân số là nhân với nghịch đảo.', formula: '(a/b) ÷ (c/d) = (a/b) × (d/c) (với b, c, d ≠ 0)', example: '(2/3) ÷ (4/5) = (2/3) × (5/4) = 10/12 = 5/6.', tip: 'Luôn rút gọn chéo trước khi nhân để tránh số quá lớn.' },
    { tag: 'Tỉ số & %', title: 'Tỉ số, Tỉ lệ & Đơn giá (Unit Rate)', summary: 'So sánh hai đại lượng cùng hoặc khác đơn vị và quy về 1 đơn vị.', formula: 'Đơn giá = Tổng giá trị ÷ Số lượng', example: 'Mua 4 quyển vở hết 36.000đ ⇒ Đơn giá = 36.000 ÷ 4 = 9.000đ/quyển.', tip: 'Dùng đơn giá để so sánh xem gói hàng nào tiết kiệm hơn.' },
    { tag: 'Tỉ số & %', title: 'Số thập phân & Phần trăm', summary: 'Chuyển đổi linh hoạt giữa phân số, số thập phân và tỉ số phần trăm.', formula: 'x% = x / 100 ; Tìm p% của A = A × (p / 100)', example: '25% của 80 = 80 × 0,25 = 20. Giảm giá 20% cho áo 200k còn 160k.', tip: 'Muốn đổi số thập phân sang %, chỉ cần dịch dấu phẩy sang phải 2 chữ số.' },
    { tag: 'Đại số', title: 'Biểu thức đại số & Tính chất phân phối', summary: 'Viết, tính giá trị và rút gọn biểu thức chứa biến.', formula: 'a(b + c) = ab + ac', example: '3(x + 4) + 2x = 3x + 12 + 2x = 5x + 12.', tip: 'Chỉ cộng/trừ được các hạng tử đồng dạng (cùng phần biến).' },
    { tag: 'Đại số', title: 'Phương trình & Bất đẳng thức 1 ẩn', summary: 'Tìm giá trị biến thỏa mãn đẳng thức hoặc bất đẳng thức đơn giản.', formula: 'x + a = b ⇒ x = b - a ; ax = b ⇒ x = b / a', example: '2x - 5 = 11 ⇒ 2x = 16 ⇒ x = 8.', tip: 'Luôn thử lại nghiệm bằng cách thay x vào phương trình ban đầu.' },
    { tag: 'Hình học', title: 'Mặt phẳng tọa độ (Coordinate Plane)', summary: 'Xác định tọa độ điểm (x, y) và tính khoảng cách trên 4 góc phần tư.', formula: 'Điểm M(x, y): x là hoành độ, y là tung độ', example: 'Khoảng cách giữa A(2, 3) và B(2, -4) là |3 - (-4)| = 7 đơn vị.', tip: 'Điểm trên trục Ox có y = 0; điểm trên trục Oy có x = 0.' },
    { tag: 'Hình học', title: 'Diện tích Hình bình hành, Tam giác, Hình thang', summary: 'Công thức tính diện tích các tứ giác và tam giác phổ biến.', formula: 'S_tam_giác = (a × h)/2 ; S_thang = ((a + b) × h)/2', example: 'Hình thang có đáy 6cm, 10cm, cao 4cm ⇒ S = ((6+10)×4)/2 = 32 cm².', tip: 'Chiều cao h luôn phải vuông góc với cạnh đáy.' },
    { tag: 'Thống kê', title: 'Trung bình cộng, Trung vị & Mốt', summary: 'Các số đo xu thế trung tâm của một tập dữ liệu thống kê.', formula: 'Mean = Tổng ÷ Số phần tử ; Median = Số chính giữa khi đã sắp xếp', example: 'Dãy {2, 3, 3, 5, 12}: Mean = 5, Median = 3, Mode = 3.', tip: 'Khi dữ liệu có giá trị ngoại lai quá lớn (12), Trung vị phản ánh chính xác hơn.' }
  ],
  7: [
    { tag: 'Số học', title: 'Cộng, Trừ, Nhân, Chia Số nguyên', summary: 'Quy tắc dấu khi thực hiện 4 phép tính trên tập số nguyên ℤ.', formula: '(+) × (-) = (-) ; (-) × (-) = (+)', example: '(-4) × (-6) = +24 ; (-15) + 8 = -7.', tip: 'Cùng dấu thì dương, trái dấu thì âm (khi nhân hoặc chia).' },
    { tag: 'Số hữu tỉ', title: 'Tập hợp Số hữu tỉ ℚ', summary: 'Biểu diễn số hữu tỉ dạng phân số a/b và thực hiện phép tính.', formula: 'a/b + c/d = (ad + bc) / bd', example: '-3/4 + 1/2 = -3/4 + 2/4 = -1/4.', tip: 'Mọi số nguyên và số thập phân hữu hạn/tuần hoàn đều là số hữu tỉ.' },
    { tag: 'Lũy thừa', title: 'Quy tắc nhân, chia Lũy thừa cùng cơ số', summary: 'Rút gọn biểu thức chứa lũy thừa nhanh chóng.', formula: 'aᵐ · aⁿ = aᵐ⁺ⁿ ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ ; (aᵐ)ⁿ = aᵐ·ⁿ', example: '2⁵ × 2³ ÷ 2⁴ = 2^(5+3-4) = 2⁴ = 16.', tip: 'Quy ước: a⁰ = 1 với mọi a ≠ 0.' },
    { tag: 'Tỉ lệ', title: 'Tỉ lệ thuận & Hằng số tỉ lệ', summary: 'Nhận biết đại lượng tỉ lệ thuận y = kx từ bảng và đồ thị.', formula: 'y = k · x ⇒ k = y / x (k ≠ 0)', example: 'Nếu y tỉ lệ thuận với x và x=3, y=12 thì k = 4 ⇒ y = 4x.', tip: 'Đồ thị của đại lượng tỉ lệ thuận luôn là đường thẳng đi qua gốc tọa độ O(0,0).' },
    { tag: 'Ứng dụng', title: 'Phần trăm thay đổi & Lãi suất đơn', summary: 'Tính tỉ lệ tăng/giảm phần trăm và bài toán lãi suất ngân hàng.', formula: '% Thay đổi = |Mới - Cũ| / Cũ × 100% ; Lãi = P × r × t', example: 'Giá tăng từ 50k lên 60k: % tăng = (10/50)×100% = 20%.', tip: 'Luôn chia cho giá trị BAN ĐẦU (Cũ), không chia cho giá trị mới.' },
    { tag: 'Đại số', title: 'Khai triển & Đặt nhân tử chung', summary: 'Biến đổi biểu thức đại số tương đương bằng tính chất phân phối.', formula: 'ab + ac = a(b + c)', example: '6x + 9y = 3(2x + 3y).', tip: 'Tìm ƯCLN của các hệ số để đặt ra ngoài dấu ngoặc.' },
    { tag: 'Đại số', title: 'Giải phương trình nhiều bước', summary: 'Giải phương trình dạng ax + b = c và phương trình có ngoặc.', formula: 'Phá ngoặc → Gom biến về 1 vế → Chia hệ số', example: '3(x - 2) + 4 = 19 ⇒ 3x - 6 + 4 = 19 ⇒ 3x = 21 ⇒ x = 7.', tip: 'Khi chuyển vế một hạng tử, bắt buộc phải đổi dấu (+ thành -, - thành +).' },
    { tag: 'Đại số', title: 'Bất đẳng thức 1 ẩn', summary: 'Giải bất đẳng thức và lưu ý đặc biệt khi nhân/chia cho số âm.', formula: 'Nếu c < 0 và a < b thì a · c > b · c (ĐỔI CHIỀU)', example: '-2x > 10 ⇒ x < -5 (chia cả hai vế cho -2 nên đổi > thành <).', tip: 'Lỗi sai phổ biến nhất: quên đổi chiều bất đẳng thức khi chia cho số âm!' },
    { tag: 'Hình học', title: 'Các cặp góc: Kề bù, Đối đỉnh & Đường thẳng song song', summary: 'Tính số đo góc chưa biết dựa vào tính chất góc.', formula: 'Góc đối đỉnh bằng nhau ; Hai góc kề bù có tổng = 180°', example: 'Hai góc phụ nhau có tổng 90°. Nếu góc A = 35° thì góc phụ với nó = 55°.', tip: 'Hai đường thẳng song song tạo ra các cặp góc so le trong và đồng vị bằng nhau.' },
    { tag: 'Hình học', title: 'Chu vi & Diện tích Hình tròn', summary: 'Áp dụng số Pi (π ≈ 3,14) để tính chu vi và diện tích hình tròn.', formula: 'C = 2πr = πd ; S = πr²', example: 'Hình tròn bán kính r = 5cm ⇒ C = 10π ≈ 31,4cm ; S = 25π ≈ 78,5cm².', tip: 'Kiểm tra kỹ đề bài cho Bán kính (r) hay Đường kính (d = 2r).' },
    { tag: 'Hình khối', title: 'Diện tích & Thể tích Hình lăng trụ, Hình trụ', summary: 'Tính thể tích các khối lăng trụ đứng và hình trụ.', formula: 'V = S_đáy × h ; V_trụ = πr²h', example: 'Lăng trụ có diện tích đáy 15cm², cao 8cm ⇒ V = 15 × 8 = 120 cm³.', tip: 'Đơn vị thể tích luôn là lũy thừa bậc 3 (cm³, m³).' },
    { tag: 'Xác suất', title: 'Xác suất lý thuyết & Thực nghiệm', summary: 'Đo lường khả năng xảy ra của một biến cố.', formula: 'P(A) = Số kết quả thuận lợi / Tổng số kết quả có thể', example: 'Tung xúc xắc 6 mặt: P(ra số chẵn) = 3/6 = 1/2 = 50%.', tip: 'Xác suất của mọi biến cố luôn nằm trong đoạn từ 0 đến 1.' }
  ],
  8: [
    { tag: 'Số thực', title: 'Số vô tỉ, Căn bậc hai & Căn bậc ba', summary: 'Phân biệt số hữu tỉ và số vô tỉ; ước lượng căn bậc hai.', formula: 'x² = a (a ≥ 0) ⇒ x = ±√a ; ∛(a³) = a', example: '√49 = 7 ; √2 ≈ 1,414 (số vô tỉ) ; ∛(-27) = -3.', tip: 'Số thập phân vô hạn không tuần hoàn là số vô tỉ.' },
    { tag: 'Lũy thừa', title: 'Số mũ nguyên âm & Quy tắc mũ', summary: 'Biến đổi lũy thừa có số mũ âm thành phân số dương.', formula: 'a⁻ⁿ = 1 / aⁿ (a ≠ 0)', example: '2⁻³ = 1 / 2³ = 1/8 ; x⁵ · x⁻² = x³.', tip: 'Số mũ âm KHÔNG làm giá trị của cơ số dương bị âm!' },
    { tag: 'Số học', title: 'Ký hiệu khoa học (Scientific Notation)', summary: 'Viết các số rất lớn hoặc rất nhỏ gọn gàng dưới dạng a × 10ⁿ.', formula: 'a × 10ⁿ với 1 ≤ |a| < 10 và n ∈ ℤ', example: '450.000 = 4,5 × 10⁵ ; 0,00032 = 3,2 × 10⁻⁴.', tip: 'Dịch dấu phẩy sang trái → mũ dương; dịch sang phải → mũ âm.' },
    { tag: 'Đại số', title: 'Phương trình bậc nhất có ẩn ở 2 vế', summary: 'Nhận biết phương trình có 1 nghiệm, vô nghiệm hoặc vô số nghiệm.', formula: 'ax + b = cx + d ⇒ (a - c)x = d - b', example: '5x - 3 = 2x + 9 ⇒ 3x = 12 ⇒ x = 4. Còn 2x + 1 = 2x + 5 ⇒ Vô nghiệm.', tip: 'Nếu biến bị triệt tiêu hết và ra mệnh đề đúng (3 = 3) → Vô số nghiệm.' },
    { tag: 'Hàm số', title: 'Hệ số góc (Slope) & Phương trình y = mx + b', summary: 'Tìm hệ số góc đường thẳng đi qua 2 điểm và ý nghĩa tung độ gốc.', formula: 'm = (y₂ - y₁) / (x₂ - x₁)', example: 'Qua (1, 2) và (3, 8) ⇒ m = (8 - 2)/(3 - 1) = 3.', tip: 'Hai đường thẳng song song có hệ số góc bằng nhau (m₁ = m₂).' },
    { tag: 'Hàm số', title: 'Hàm số tuyến tính & Phi tuyến', summary: 'Phân biệt hàm bậc nhất (đồ thị thẳng) và hàm phi tuyến.', formula: 'Tuyến tính: tốc độ biến thiên (Δy/Δx) không đổi', example: 'y = 3x - 1 là tuyến tính; y = x² hoặc y = 2ˣ là phi tuyến.', tip: 'Kiểm tra bảng giá trị: nếu x tăng đều mà y cũng tăng/giảm một lượng đều thì là tuyến tính.' },
    { tag: 'Đại số', title: 'Hệ phương trình bậc nhất hai ẩn', summary: 'Giải hệ phương trình bằng phương pháp thế hoặc cộng đại số.', formula: '{ a₁x + b₁y = c₁ ; a₂x + b₂y = c₂ }', example: 'x + y = 10 và x - y = 2 ⇒ Cộng 2 vế: 2x = 12 ⇒ x = 6, y = 4.', tip: 'Giao điểm của 2 đường thẳng trên đồ thị chính là nghiệm của hệ.' },
    { tag: 'Hình học', title: 'Phép biến hình: Tịnh tiến, Đối xứng, Quay & Vị tự', summary: 'Biến đổi tọa độ điểm qua các phép dời hình và đồng dạng.', formula: 'Đối xứng trục Ox: (x, y) → (x, -y) ; Trục Oy: (x, y) → (-x, y)', example: 'Tịnh tiến A(2, 3) sang phải 4, xuống 1 ⇒ A\'(6, 2).', tip: 'Phép vị tự tỉ số k nhân cả hoành độ và tung độ với k.' },
    { tag: 'Hình học', title: 'Định lý Pythagore & Khoảng cách', summary: 'Tính cạnh tam giác vuông và khoảng cách 2 điểm trên mặt phẳng tọa độ.', formula: 'a² + b² = c² (c là cạnh huyền) ; d = √[(x₂-x₁)² + (y₂-y₁)²]', example: 'Tam giác vuông có 2 cạnh góc vuông 6 và 8 ⇒ Cạnh huyền = √(36+64) = 10.', tip: 'Bộ ba Pythagore hay gặp: (3,4,5), (5,12,13), (8,15,17).' },
    { tag: 'Hình khối', title: 'Thể tích Hình trụ, Hình nón & Hình cầu', summary: 'Công thức thể tích 3 khối tròn xoay cơ bản.', formula: 'V_trụ = πr²h ; V_nón = (1/3)πr²h ; V_cầu = (4/3)πr³', example: 'Hình nón có thể tích bằng 1/3 hình trụ cùng đáy và cùng chiều cao.', tip: 'Nhớ kiểm tra kỹ hệ số 1/3 cho hình nón và 4/3 cho hình cầu.' },
    { tag: 'Thống kê', title: 'Biểu đồ phân tán & Đường xu hướng', summary: 'Đọc tương quan dương, âm, ngoại lai và đường thẳng phù hợp nhất.', formula: 'Tương quan dương: x tăng → y tăng ; Tương quan âm: x tăng → y giảm', example: 'Số giờ ôn bài và điểm thi thường có tương quan dương.', tip: 'Điểm nằm tách biệt hẳn khỏi đám mây điểm gọi là ngoại lai (Outlier).' }
  ],
  9: [
    { tag: 'Đại số', title: 'Hệ phương trình & Biện luận nghiệm', summary: 'Giải hệ 2 phương trình bậc nhất 2 ẩn và xét điều kiện có nghiệm duy nhất.', formula: 'a₁/a₂ ≠ b₁/b₂ ⇒ Có nghiệm duy nhất', example: 'Nếu 2 đường thẳng trùng nhau ⇒ Vô số nghiệm; song song ⇒ Vô nghiệm.', tip: 'Ưu tiên phương pháp cộng đại số khi có hệ số đối nhau hoặc bằng nhau.' },
    { tag: 'Đại số', title: 'Bất đẳng thức & Hệ bất đẳng thức 2 ẩn', summary: 'Xác định miền nghiệm của bất phương trình bậc nhất 2 ẩn trên mặt phẳng.', formula: 'ax + by ≤ c (biên là đường thẳng ax + by = c)', example: 'Thử điểm O(0,0): nếu thỏa mãn thì miền nghiệm là nửa mặt phẳng chứa O.', tip: 'Dấu ≤ hoặc ≥ vẽ đường biên liền nét; dấu < hoặc > vẽ nét đứt.' },
    { tag: 'Căn thức', title: 'Căn bậc hai & Trục căn thức ở mẫu', summary: 'Rút gọn biểu thức chứa căn thức bậc hai và khử mẫu.', formula: '√(A²) = |A| ; 1 / (√a - √b) = (√a + √b) / (a - b)', example: '√12 + √27 = 2√3 + 3√3 = 5√3.', tip: 'Luôn nhớ điều kiện xác định: biểu thức dưới dấu căn ≥ 0.' },
    { tag: 'Hàm số', title: 'Hàm số bậc nhất y = ax + b (a ≠ 0)', summary: 'Tính đồng biến, nghịch biến và góc tạo bởi đường thẳng với trục Ox.', formula: 'a > 0: đồng biến ; a < 0: nghịch biến ; Vuông góc: a₁ · a₂ = -1', example: 'Đường thẳng vuông góc với y = 2x + 1 có hệ số góc a = -1/2.', tip: 'Hai đường thẳng cắt nhau tại trục tung khi a₁ ≠ a₂ và b₁ = b₂.' },
    { tag: 'Hàm số', title: 'Hàm số bậc hai & Parabol y = ax² + bx + c', summary: 'Tìm đỉnh Parabol, trục đối xứng và chiều bề lõm.', formula: 'Hoành độ đỉnh: x_I = -b / (2a) ; Trục đối xứng: x = -b / (2a)', example: 'y = x² - 4x + 3 có đỉnh I(2, -1) và hướng bề lõm lên trên (a = 1 > 0).', tip: 'a > 0 parabol quay lên (có giá trị nhỏ nhất); a < 0 quay xuống.' },
    { tag: 'Phương trình', title: 'Phương trình bậc hai & Công thức nghiệm', summary: 'Giải phương trình ax² + bx + c = 0 (a ≠ 0) bằng biệt thức Delta.', formula: 'Δ = b² - 4ac ; x = (-b ± √Δ) / (2a)', example: 'x² - 5x + 6 = 0 có Δ = 25 - 24 = 1 > 0 ⇒ x₁ = 3, x₂ = 2.', tip: 'Δ > 0: 2 nghiệm phân biệt; Δ = 0: nghiệm kép; Δ < 0: vô nghiệm.' },
    { tag: 'Phương trình', title: 'Định lý Vi-ét & Ứng dụng', summary: 'Tính tổng, tích hai nghiệm và tìm hai số khi biết tổng và tích.', formula: 'x₁ + x₂ = -b/a ; x₁ · x₂ = c/a', example: 'Nếu a + b + c = 0 thì có 1 nghiệm x₁ = 1, x₂ = c/a.', tip: 'Dùng Vi-ét để tính x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂ mà không cần giải nghiệm.' },
    { tag: 'Hàm số mũ', title: 'Hàm số mũ: Tăng trưởng & Suy giảm', summary: 'Mô hình hóa lãi kép, tăng trưởng dân số và phân rã theo hàm mũ.', formula: 'y = a · (1 ± r)ᵗ', example: 'Gửi 10 triệu lãi 6%/năm sau 3 năm: A = 10 · (1,06)³ ≈ 11,91 triệu.', tip: 'Khác với hàm bậc nhất (cộng thêm hằng số), hàm mũ nhân với hằng số sau mỗi chu kỳ.' },
    { tag: 'Đa thức', title: 'Hằng đẳng thức đáng nhớ & Phân tích nhân tử', summary: '7 hằng đẳng thức và tách hạng tử giải nhanh đa thức bậc 2.', formula: 'a² - b² = (a - b)(a + b) ; (a ± b)² = a² ± 2ab + b²', example: 'x² + 5x + 6 = (x + 2)(x + 3) (vì 2+3=5 và 2×3=6).', tip: 'Luôn kiểm tra xem có thể đặt nhân tử chung trước khi dùng hằng đẳng thức.' },
    { tag: 'Lượng giác', title: 'Tỉ số lượng giác trong Tam giác vuông', summary: 'Áp dụng Sin, Cos, Tan, Cot để tính cạnh và góc.', formula: 'sin = Đối/Huyền ; cos = Kề/Huyền ; tan = Đối/Kề', example: 'Tam giác vuông có góc 30°, cạnh huyền 10 ⇒ Cạnh đối = 10 · sin(30°) = 5.', tip: 'Mẹo nhớ: "Sin đi học, Cos không hư, Tan đoàn kết, Cot kết đoàn".' },
    { tag: 'Hình học', title: 'Đường tròn, Góc nội tiếp & Tiếp tuyến', summary: 'Quan hệ giữa góc ở tâm, góc nội tiếp và tính chất tiếp tuyến.', formula: 'Góc nội tiếp = ½ Số đo cung bị chắn = ½ Góc ở tâm cùng chắn 1 cung', example: 'Góc nội tiếp chắn nửa đường tròn luôn là góc vuông (90°).', tip: 'Tiếp tuyến luôn vuông góc với bán kính tại tiếp điểm.' }
  ]
};

// public/js/gradeEngine.js
window.initGradePage = function (config) {
  const { grade, title, topics, generator, videos } = config;
  let isVipUser = false;
  let isTrialUser = false;
  let currentSkill = null;
  let currentQuestion = null;
  let smartScore = 0;
  const storageKey = `mathpro_g${grade}_progress`;
  let progressMap = JSON.parse(localStorage.getItem(storageKey) || '{}');

  // Danh sách 10 kỹ năng mở khóa cố định cho Gói Dùng Thử (21 ngày)
  const trialUnlockedIds = new Set();
  (topics || []).forEach(tp => {
    if (trialUnlockedIds.size < 10 && Array.isArray(tp.skills) && tp.skills.length > 0) {
      trialUnlockedIds.add(tp.skills[0].id);
    }
  });
  if (trialUnlockedIds.size < 10) {
    (topics || []).forEach(tp => {
      (tp.skills || []).forEach(sk => {
        if (trialUnlockedIds.size < 10) trialUnlockedIds.add(sk.id);
      });
    });
  }

  function isSkillUnlocked(sk) {
    if (isVipUser) return true;
    if (isTrialUser) return trialUnlockedIds.has(sk.id) || Boolean(sk.free);
    return Boolean(sk.free);
  }

  // 1. Tiêm CSS nâng cấp cho nút Trang chủ, Tab Videos, Lessons, Games, Exams & Thẻ khóa VIP
  if (!document.getElementById('grade-engine-enhancements')) {
    const style = document.createElement('style');
    style.id = 'grade-engine-enhancements';
    style.textContent = `
      .home-nav-btn {
        background: #ffffff !important; color: #059669 !important;
        font-weight: 800 !important; box-shadow: 0 2px 8px rgba(0,0,0,0.12);
      }
      .home-nav-btn:hover { background: #ecfdf5 !important; transform: translateY(-1px); }

      /* Video & Lesson Cards */
      .video-card, .lesson-card {
        background: #fff; border-radius: 18px; overflow: hidden;
        border: 1px solid #e2e8f0; box-shadow: 0 4px 14px rgba(0,0,0,0.05);
        display: flex; flex-direction: column; transition: transform 0.2s, box-shadow 0.2s;
        position: relative;
      }
      .video-card:hover, .lesson-card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(16,185,129,0.15); }
      .video-thumb {
        height: 140px; display: grid; place-items: center; position: relative;
        background: linear-gradient(135deg, #059669, #3b82f6); color: #fff; cursor: pointer;
      }
      .video-play-circle {
        width: 56px; height: 56px; border-radius: 50%; background: rgba(255,255,255,0.25);
        backdrop-filter: blur(4px); display: grid; place-items: center; font-size: 24px;
        border: 2px solid #fff; transition: transform 0.2s;
      }
      .video-card:hover .video-play-circle { transform: scale(1.12); background: rgba(255,255,255,0.38); }
      .video-duration {
        position: absolute; bottom: 10px; right: 12px; background: rgba(15,23,42,0.75);
        color: #fff; font-size: 12px; font-weight: 700; padding: 3px 9px; border-radius: 8px;
      }
      .video-body, .lesson-body { padding: 18px; display: flex; flex-direction: column; flex: 1; justify-content: space-between; gap: 10px; }

      /* Lessons Grid & Cards (Lớp 5 - 9) */
      .lessons-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
        gap: 18px; margin-top: 12px;
      }
      .lesson-top {
        padding: 16px 18px 12px; color: #fff; position: relative; cursor: pointer;
      }
      .lesson-tag {
        display: inline-block; background: rgba(255,255,255,0.22); padding: 3px 10px;
        border-radius: 99px; font-size: 11px; font-weight: 700; margin-bottom: 8px;
      }
      .lesson-formula-box {
        background: #f0fdf4; border-left: 4px solid #059669; padding: 12px 14px;
        border-radius: 8px; font-family: monospace; font-size: 15px; font-weight: 700;
        color: #065f46; margin: 10px 0;
      }
      .lesson-example-box {
        background: #eff6ff; border-left: 4px solid #3b82f6; padding: 12px 14px;
        border-radius: 8px; font-size: 14px; color: #1e3a8a; margin: 10px 0;
      }
      .lesson-tip-box {
        background: #fffbeb; border-left: 4px solid #f59e0b; padding: 10px 14px;
        border-radius: 8px; font-size: 13.5px; color: #92400e; margin: 10px 0;
      }

      /* CSS đồng bộ thẻ khóa VIP */
      .vip-locked-card { opacity: 0.8; border: 1.5px dashed #cbd5e1 !important; }
      .vip-locked-card:hover { opacity: 0.96; }
      .vip-lock-badge {
        position: absolute; top: 10px; right: 10px;
        background: linear-gradient(135deg, #f59e0b, #d97706);
        color: #fff; font-size: 12px; font-weight: 700;
        padding: 4px 10px; border-radius: 999px;
        box-shadow: 0 2px 6px rgba(217, 119, 6, 0.35); z-index: 2;
      }
      .free-badge {
        position: absolute; top: 10px; right: 10px;
        background: #10b981; color: #fff; font-size: 11px; font-weight: 700;
        padding: 3px 9px; border-radius: 999px; z-index: 2;
      }
      .badge-trial {
        background: #e0f2fe; color: #0284c7; border: 1px solid #bae6fd;
        font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px;
      }
    `;
    document.head.appendChild(style);
  }

  // 2. Thêm nút Quay lại Trang chủ vào Header
  const navActions = document.querySelector('.nav-actions');
  if (navActions && !navActions.querySelector('.home-nav-btn')) {
    const homeBtn = document.createElement('a');
    homeBtn.href = '/';
    homeBtn.className = 'nav-btn home-nav-btn';
    homeBtn.innerHTML = '🏠 Trang chủ';
    navActions.insertBefore(homeBtn, navActions.firstChild);
  }

  const tabsBar = document.querySelector('.tabs') || document.querySelector('.tab-btn')?.parentElement;
  const skillsSec = document.getElementById('tab-skills');

  // 2b. Tự động cấu hình Tab cho Lớp 5 - 9:
  // - Ẩn Fluency Zone cho Lớp 5 - 9 (chỉ Lớp 1 - 4 mới có Fluency Zone)
  // - Ẩn Games cho Lớp 6 - 9 (Lớp 1 - 5 vẫn có Trò chơi Bắn Bóng Phép Tính)
  // - Thêm Tab 📖 Bài học lý thuyết (Lessons) cho Lớp 5 - 9
  if (grade >= 5) {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      const oc = btn.getAttribute('onclick') || '';
      const dt = btn.getAttribute('data-tab') || '';
      if (oc.includes("'fluency'") || dt === 'fluency') {
        btn.style.display = 'none';
      }
      if (grade >= 6 && (oc.includes("'games'") || dt === 'games')) {
        btn.style.display = 'none';
      }
    });
    const fSec = document.getElementById('tab-fluency');
    if (fSec) fSec.style.display = 'none';
    if (grade >= 6) {
      const gSec = document.getElementById('tab-games');
      if (gSec) gSec.style.display = 'none';
    }

    if (tabsBar && !tabsBar.querySelector('[data-tab="lessons"]')) {
      const lessonBtn = document.createElement('button');
      lessonBtn.className = 'tab-btn';
      lessonBtn.setAttribute('data-tab', 'lessons');
      lessonBtn.innerHTML = '📖 Bài học lý thuyết';
      lessonBtn.onclick = function () { window.switchTab('lessons', this); };
      const firstBtn = tabsBar.querySelector('.tab-btn');
      if (firstBtn && firstBtn.nextSibling) {
        tabsBar.insertBefore(lessonBtn, firstBtn.nextSibling);
      } else {
        tabsBar.appendChild(lessonBtn);
      }
    }

    if (!document.getElementById('tab-lessons')) {
      const lessonSec = document.createElement('div');
      lessonSec.id = 'tab-lessons';
      lessonSec.className = 'section';
      lessonSec.innerHTML = `<div id="lessons-container" class="lessons-grid"></div>`;
      if (skillsSec && skillsSec.parentElement) {
        skillsSec.parentElement.insertBefore(lessonSec, skillsSec.nextSibling);
      }
    }
  }

  // 2c. Tự động thêm Tab 📝 Luyện đề thi (Exams) cho tất cả các khối Lớp 1 - Lớp 9
  if (tabsBar && !tabsBar.querySelector('[data-tab="exams"]')) {
    const examBtn = document.createElement('button');
    examBtn.className = 'tab-btn';
    examBtn.setAttribute('data-tab', 'exams');
    examBtn.innerHTML = '📝 Luyện đề thi';
    examBtn.onclick = function () { window.switchTab('exams', this); };
    tabsBar.appendChild(examBtn);
  }

  if (!document.getElementById('tab-exams') && skillsSec && skillsSec.parentElement) {
    const examSec = document.createElement('div');
    examSec.id = 'tab-exams';
    examSec.className = 'section';
    examSec.innerHTML = `<div id="exams-container"></div>`;
    skillsSec.parentElement.appendChild(examSec);
  }

  const headerTitleEl = document.getElementById('grade-header-title');
  if (headerTitleEl) headerTitleEl.innerText = `| ${title}`;
  document.title = `MathPro - ${title}`;

  async function checkUserStatus() {
    try {
      const res = await fetch('/api/me');
      if (res.ok) {
        const data = await res.json();
        const isAdmin = data.user && (data.user.role === 'admin' || data.user.email === 'admin@mathpro.vn');
        const hasValidSub = Boolean(data.vip_expires_at && new Date(data.vip_expires_at) > new Date());
        const planType = data.plan_type || data.accessTier || 'free';

        if (isAdmin || data.hasAccess === true || (hasValidSub && planType !== 'trial')) {
          isVipUser = true;
          isTrialUser = false;
          window.MathProVIP.isVipUser = true;
          window.MathProVIP.isTrialUser = false;
          window.MathProVIP.accessTier = 'vip';
        } else if (data.isTrial === true || (hasValidSub && planType === 'trial')) {
          isVipUser = false;
          isTrialUser = true;
          window.MathProVIP.isVipUser = false;
          window.MathProVIP.isTrialUser = true;
          window.MathProVIP.accessTier = 'trial';
        }
      }
    } catch (e) {}
    applyGradeI18n();
  }

  function renderExams() {
    ensureExamBankLoaded().then(() => {
      if (window.MathProExams && typeof window.MathProExams.renderExamHub === 'function') {
        window.MathProExams.renderExamHub(grade, 'exams-container', launchFireworks);
      }
    });
  }

  window.switchTab = function (tabName, btn) {
    // Nếu trên URL truyền ?tab=fluency cho Lớp 5+, tự động chuyển sang tab lessons
    if (tabName === 'fluency' && grade >= 5) {
      tabName = 'lessons';
      btn = document.querySelector('.tab-btn[data-tab="lessons"]');
    }
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const targetSec = document.getElementById('tab-' + tabName);
    if (targetSec) targetSec.classList.add('active');
    if (!btn) {
      btn =
        document.querySelector(`.tab-btn[data-tab="${tabName}"]`) ||
        document.querySelector(`.tab-btn[onclick*="'${tabName}'"]`);
    }
    if (btn) btn.classList.add('active');
    if (tabName === 'games' && grade < 6) initGame();
    if (tabName === 'fluency' && grade < 5 && window.renderFluencyZone) {
      window.renderFluencyZone(grade, launchFireworks);
    }
    if (tabName === 'lessons' && grade >= 5) renderLessons();
    if (tabName === 'exams') renderExams();
  };

  function formatTopicOrSkill(raw) {
    if (!raw) return '';
    const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';
    let s = String(raw).replace(/\s*\(Free\)/gi, '').trim();

    if (!isEn) {
      return s.replace(/\s*\([A-Za-z][A-Za-z0-9\s\-&’'/.]+\)$/, '').trim();
    }

    const m = s.match(/^(.+?)\s*\(([A-Za-z][A-Za-z0-9\s\-&’'/.]+)\)$/);
    if (m && !['VIP','cm','kg','ml','ha','GCF','LCM','PEMDAS','FOIL','Mean','Median','Scalar'].includes(m[2])) {
      return m[2];
    }

    const rules = [
      ['Đếm đồ vật đến', 'Count objects up to'],
      ['Đếm cách', 'Skip-count by'],
      ['Đếm & Quy luật số', 'Counting & Number Patterns'],
      ['Cộng bằng hình ảnh trong phạm vi', 'Add with pictures within'],
      ['Viết phép cộng tương ứng', 'Write addition sentences'],
      ['Cộng với', 'Add'],
      ['Cộng 3 số có 1 chữ số', 'Add three 1-digit numbers'],
      ['Cộng qua 10 trong phạm vi', 'Add across 10 within'],
      ['Cộng nhẩm qua 10', 'Mental addition across 10'],
      ['Cộng nhẩm phạm vi', 'Mental addition within'],
      ['Cộng tròn chục', 'Add multiples of 10'],
      ['Cộng tròn trăm', 'Add multiples of 100'],
      ['Cộng có nhớ phạm vi', 'Add with regrouping within'],
      ['Tìm số còn thiếu trong phép cộng', 'Missing addends'],
      ['Tìm số hạng còn thiếu', 'Find the missing addend'],
      ['Bài toán có lời văn', 'Word problems'],
      ['Bài toán bớt đi', 'Subtraction word problems'],
      ['Toán đố phép cộng', 'Addition word problems'],
      ['Toán đố phép trừ', 'Subtraction word problems'],
      ['Trừ trong phạm vi', 'Subtract within'],
      ['Trừ có nhớ phạm vi', 'Subtract with regrouping within'],
      ['Trừ nhẩm phạm vi', 'Mental subtraction within'],
      ['Trừ nhẩm qua 10', 'Mental subtraction across 10'],
      ['Trừ tròn trăm', 'Subtract multiples of 100'],
      ['Trừ với 0 và trừ chính nó', 'Subtract zero and all'],
      ['Trừ đi', 'Subtract'],
      ['Tách 10 để trừ', 'Make a 10 to subtract'],
      ['Liên hệ giữa Cộng và Trừ', 'Relate addition and subtraction'],
      ['Tìm số còn thiếu trong phép trừ', 'Missing numbers in subtraction'],
      ['Tìm số bị trừ / số trừ', 'Find minuend or subtrahend'],
      ['Cân bằng hai vế phép trừ', 'Balance subtraction equations'],
      ['Chọn dấu + hoặc - thích hợp', 'Choose + or - sign'],
      ['Tính giá trị biểu thức 2 bước', 'Evaluate 2-step expressions'],
      ['Phân tích số thành Chục & Đơn vị', 'Tens and ones place value'],
      ['Ghép Chục & Đơn vị thành số', 'Compose tens and ones'],
      ['So sánh hai số đến', 'Compare numbers up to'],
      ['So sánh số có', 'Compare numbers with'],
      ['So sánh & Sắp xếp số', 'Compare & Order Numbers'],
      ['So sánh', 'Compare'],
      ['Tìm số lớn nhất / nhỏ nhất', 'Greatest and least numbers'],
      ['Số liền trước, liền sau', 'Before and after numbers'],
      ['Số chẵn, Số lẻ & Ước lượng', 'Even, Odd & Estimation'],
      ['Số chẵn & Số lẻ', 'Even & Odd Numbers'],
      ['Nhận biết số chẵn, số lẻ', 'Identify even and odd numbers'],
      ['Tổng hai số chẵn/lẻ', 'Sum of even and odd numbers'],
      ['Làm tròn đến hàng trăm nghìn', 'Round to hundred thousands'],
      ['Làm tròn đến hàng nghìn', 'Round to thousands'],
      ['Làm tròn đến hàng trăm', 'Round to hundreds'],
      ['Làm tròn đến hàng chục gần nhất', 'Round to the nearest ten'],
      ['Làm tròn đến hàng chục', 'Round to tens'],
      ['Làm tròn đến hàng đơn vị', 'Round to whole numbers'],
      ['Làm tròn đến hàng phần mười', 'Round to tenths'],
      ['Làm tròn', 'Rounding'],
      ['Ước lượng', 'Estimate'],
      ['Đo độ dài bằng xăng-ti-mét', 'Measure length in cm'],
      ['So sánh dài hơn / ngắn hơn', 'Longer and shorter'],
      ['Xem giờ đúng', 'Read exact hours'],
      ['Xem giờ rưỡi', 'Read half hours'],
      ['Xem đồng hồ', 'Read clocks'],
      ['Cộng giá trị tiền (nghìn đồng)', 'Add money amounts'],
      ['Tính tiền thừa khi mua hàng', 'Calculate change'],
      ['Tính tiền thừa khi mua sắm', 'Calculate change'],
      ['Đọc số liệu từ bảng kiểm đếm', 'Read tally charts'],
      ['So sánh nhiều hơn / ít hơn trên biểu đồ', 'Compare data on graphs'],
      ['Nhận biết hình tròn, vuông, tam giác', 'Identify circles, squares, triangles'],
      ['Đếm số cạnh và đỉnh của hình 2D', 'Sides and vertices of 2D shapes'],
      ['Nhận biết khối lập phương, khối cầu, khối trụ', 'Identify cubes, spheres, cylinders'],
      ['Đồ vật thực tế dạng khối 3D', 'Real-world 3D shapes'],
      ['Nhận biết một nửa', 'Identify halves'],
      ['Nhận biết một phần tư', 'Identify fourths'],
      ['Bảng nhân', 'Multiply by'],
      ['Bảng chia', 'Divide by'],
      ['Phân số', 'Fractions'],
      ['Số thập phân', 'Decimals'],
      ['Phần trăm', 'Percents'],
      ['Tỉ số', 'Ratios'],
      ['Phương trình', 'Equations'],
      ['Bất phương trình', 'Inequalities'],
      ['Diện tích', 'Area of'],
      ['Chu vi', 'Perimeter of'],
      ['Thể tích', 'Volume of'],
      ['Xác suất', 'Probability'],
      ['Thống kê', 'Statistics'],
      ['Lũy thừa', 'Exponents'],
      ['Số nguyên', 'Integers'],
      ['Số hữu tỉ', 'Rational numbers'],
      ['Căn bậc hai', 'Square roots'],
      ['Đa thức', 'Polynomials'],
      ['Hàm số', 'Functions'],
      ['Tam giác', 'Triangles'],
      ['Hình tròn', 'Circles'],
      ['Đổi', 'Convert'],
      ['Tính', 'Calculate'],
      ['Tìm', 'Find'],
      ['Giải', 'Solve'],
      ['Cộng', 'Add'],
      ['Trừ', 'Subtract'],
      ['Nhân', 'Multiply'],
      ['Chia', 'Divide'],
      ['chữ số', 'digits'],
      ['phạm vi', 'within'],
      ['Phạm vi', 'within'],
      ['đến', 'up to'],
      ['sang', 'to'],
      ['và', '&']
    ];
    rules.forEach(([vi, en]) => { s = s.split(vi).join(en); });
    return s;
  }

  function renderTopics() {
    const container = document.getElementById('topics-container');
    if (!container) return;
    const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';
    container.innerHTML = '';
    (topics || []).forEach(topic => {
      const card = document.createElement('div');
      card.className = 'topic-card';
      card.innerHTML = `
        <div class="topic-header">
          <div class="topic-code">${topic.code}</div>
          <div class="topic-title">${formatTopicOrSkill(topic.title)}</div>
        </div>
        <ul class="skill-list">
          ${topic.skills.map(sk => {
            const saved = progressMap[sk.id] || 0;
            const unlocked = isSkillUnlocked(sk);
            let badgeHtml = '';
            if (isVipUser) {
              badgeHtml = `<span class="badge-free">${isEn ? 'Unlocked' : 'Đã mở'}</span>`;
            } else if (unlocked) {
              if (isTrialUser && !sk.free) {
                badgeHtml = `<span class="badge-trial">${isEn ? 'Trial (10)' : 'Học thử (10)'}</span>`;
              } else {
                badgeHtml = `<span class="badge-free">${isEn ? 'Free' : 'Miễn phí'}</span>`;
              }
            } else {
              badgeHtml = `<span class="badge-vip">VIP</span>`;
            }

            return `
              <li class="skill-item" onclick="startSkill('${sk.id}')">
                <span class="skill-name">${formatTopicOrSkill(sk.title)}</span>
                <span class="skill-meta">
                  ${saved > 0 ? `<span class="score-pill">${saved}%</span>` : ''}
                  ${badgeHtml}
                </span>
              </li>`;
          }).join('')}
        </ul>`;
      container.appendChild(card);
    });
  }

  // 3. Giao diện Tab Lessons (Lớp 5 - 9)
  function renderLessons() {
    const box = document.getElementById('lessons-container');
    if (!box) return;
    const list = GRADE_LESSONS[grade] || [];
    const gradients = [
      'linear-gradient(135deg, #059669, #10b981)',
      'linear-gradient(135deg, #2563eb, #3b82f6)',
      'linear-gradient(135deg, #7c3aed, #8b5cf6)',
      'linear-gradient(135deg, #0891b2, #06b6d4)'
    ];

    box.innerHTML = list.map((ls, i) => {
      const locked = window.MathProVIP.isLocked(i, list.length);
      const clickAction = locked ? `window.MathProVIP.openVipModal()` : `openLessonModal(${i})`;
      return `
      <div class="lesson-card ${locked ? 'vip-locked-card' : ''}">
        <div class="lesson-top" style="background:${gradients[i % gradients.length]}" onclick="${clickAction}">
          ${locked ? `<span class="vip-lock-badge">🔒 VIP</span>` : `<span class="free-badge">FREE</span>`}
          <span class="lesson-tag">${ls.tag} • Bài ${i + 1}</span>
          <h3 style="margin:0; font-size:17px; line-height:1.35;">${ls.title}</h3>
        </div>
        <div class="lesson-body">
          <p style="color:#475569; font-size:14px; margin:0; line-height:1.5;">${ls.summary}</p>
          <button class="btn-primary" style="width:100%; ${locked ? 'background:#f59e0b; border-color:#d97706;' : ''}" onclick="${clickAction}">
            ${locked ? '🔒 Mở khóa VIP để học' : '📖 Đọc bài học & Ví dụ'}
          </button>
        </div>
      </div>`;
    }).join('');
  }

  window.openLessonModal = function (idx) {
    const list = GRADE_LESSONS[grade] || [];
    const ls = list[idx];
    if (!ls) return;

    let modal = document.getElementById('lesson-reader-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'lesson-reader-modal';
      modal.className = 'modal-overlay';
      modal.innerHTML = `
        <div class="modal-card" style="max-width:600px; text-align:left; max-height:88vh; overflow-y:auto;">
          <span id="lr-tag" style="display:inline-block; background:#d1fae5; color:#065f46; font-size:12px; font-weight:700; padding:4px 10px; border-radius:99px; margin-bottom:8px;"></span>
          <h3 id="lr-title" style="color:#0f172a; font-size:21px; margin:0 0 8px;"></h3>
          <p id="lr-summary" style="color:#475569; font-size:14.5px; line-height:1.6; margin-bottom:12px;"></p>
          <div class="lesson-formula-box">📌 Công thức / Quy tắc:<br><span id="lr-formula"></span></div>
          <div class="lesson-example-box">✏️ Ví dụ minh họa:<br><span id="lr-example"></span></div>
          <div class="lesson-tip-box">💡 Lưu ý quan trọng:<br><span id="lr-tip"></span></div>
          <div style="display:flex; justify-content:flex-end; margin-top:16px;">
            <button class="btn-primary" onclick="document.getElementById('lesson-reader-modal').classList.remove('open')">Đã hiểu, đóng bài học</button>
          </div>
        </div>`;
      document.body.appendChild(modal);
    }
    document.getElementById('lr-tag').innerText = `Lớp ${grade} • ${ls.tag}`;
    document.getElementById('lr-title').innerText = ls.title;
    document.getElementById('lr-summary').innerText = ls.summary;
    document.getElementById('lr-formula').innerText = ls.formula;
    document.getElementById('lr-example').innerText = ls.example;
    document.getElementById('lr-tip').innerText = ls.tip;
    modal.classList.add('open');
  };

  // 4. Giao diện Tab Videos
  function renderVideos() {
    const box = document.getElementById('videos-container');
    if (!box) return;
    const list = videos || [];
    const gradients = [
      'linear-gradient(135deg, #059669, #10b981)',
      'linear-gradient(135deg, #2563eb, #60a5fa)',
      'linear-gradient(135deg, #7c3aed, #a78bfa)'
    ];

    box.innerHTML = list.map((v, i) => {
      const locked = window.MathProVIP.isLocked(i, list.length);
      const clickAction = locked
        ? `window.MathProVIP.openVipModal()`
        : `openVideoModal(${i})`;

      return `
      <div class="video-card ${locked ? 'vip-locked-card' : ''}">
        <div class="video-thumb" style="background:${gradients[i % gradients.length]}" onclick="${clickAction}">
          ${locked ? `<span class="vip-lock-badge">🔒 VIP</span>` : `<span class="free-badge">FREE</span>`}
          <div class="video-play-circle">${locked ? '🔒' : '▶'}</div>
          <span class="video-duration">🎬 Bài giảng #${i + 1}</span>
        </div>
        <div class="video-body">
          <div>
            <h3 style="margin-bottom:6px; font-size:17px;">${v.title}</h3>
            <p style="color:var(--muted); font-size:14px;">${v.desc}</p>
          </div>
          <button class="btn-primary" style="width:100%; ${locked ? 'background:#f59e0b; border-color:#d97706;' : ''}" onclick="${clickAction}">
            ${locked ? '🔒 Mở khóa VIP để xem' : '▶ Xem bài giảng'}
          </button>
        </div>
      </div>`;
    }).join('');
  }

  // === TRÌNH PHÁT BÀI GIẢNG ĐỘNG + HỖ TRỢ YOUTUBE / MP4 ===
  window.openVideoModal = function (idx) {
    const list = videos || [];
    const v = list[idx];
    if (!v) return;

    if (!document.getElementById('mp-anim-player-css')) {
      const st = document.createElement('style');
      st.id = 'mp-anim-player-css';
      st.textContent = `
        .mp-player-stage {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: #fff; border-radius: 16px; min-height: 270px;
          padding: 22px; display: flex; flex-direction: column;
          justify-content: space-between; position: relative; overflow: hidden;
          margin-bottom: 14px; border: 2px solid #334155;
        }
        .mp-step-badge {
          display: inline-block; background: rgba(16, 185, 129, 0.2);
          color: #34d399; border: 1px solid #10b981;
          font-size: 12px; font-weight: 700; padding: 4px 12px;
          border-radius: 99px; align-self: flex-start;
        }
        .mp-slide-body {
          text-align: center; padding: 16px 8px;
          animation: mpFadeSlide 0.35s ease;
        }
        @keyframes mpFadeSlide {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .mp-slide-visual {
          font-size: 32px; font-weight: 800; color: #fbbf24;
          margin: 10px 0; letter-spacing: 0.5px;
        }
        .mp-slide-text { font-size: 16px; color: #e2e8f0; line-height: 1.55; }
        .mp-progress-bar {
          height: 6px; background: #334155; border-radius: 99px; overflow: hidden; margin-top: 10px;
        }
        .mp-progress-fill {
          height: 100%; background: linear-gradient(90deg, #10b981, #3b82f6);
          transition: width 0.35s ease;
        }
        .mp-controls {
          display: flex; align-items: center; justify-content: space-between;
          gap: 8px; flex-wrap: wrap; margin-bottom: 12px;
        }
        .mp-ctrl-btn {
          padding: 8px 14px; border-radius: 10px; border: 1px solid #cbd5e1;
          background: #f8fafc; color: #0f172a; font-weight: 700; font-size: 13px;
          cursor: pointer; transition: 0.15s;
        }
        .mp-ctrl-btn:hover { background: #e2e8f0; }
        .mp-ctrl-btn.primary { background: #059669; color: #fff; border-color: #059669; }
        .mp-ctrl-btn.primary:hover { background: #047857; }
        .mp-yt-wrap {
          position: relative; padding-bottom: 56.25%; height: 0;
          border-radius: 14px; overflow: hidden; margin-bottom: 14px; background: #000;
        }
        .mp-yt-wrap iframe, .mp-yt-wrap video {
          position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;
        }
      `;
      document.head.appendChild(st);
    }

    let modal = document.getElementById('video-player-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'video-player-modal';
      modal.className = 'modal-overlay';
      modal.innerHTML = `
        <div class="modal-card" style="max-width:640px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
            <h3 id="vp-title" style="color:#059669; margin:0; font-size:19px;"></h3>
            <button id="vp-close-x" style="border:none; background:#f1f5f9; width:32px; height:32px; border-radius:50%; cursor:pointer; font-weight:800;">✕</button>
          </div>
          <div id="vp-media-slot"></div>
          <p id="vp-desc" style="color:#475569; font-size:14px; margin-bottom:14px;"></p>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <button class="btn-primary" style="background:#3b82f6; border-color:#2563eb;" id="vp-go-skills">🎯 Thực hành Skills ngay</button>
            <button class="btn-primary" id="vp-close-btn">Đóng trình phát</button>
          </div>
        </div>`;
      document.body.appendChild(modal);
    }

    let autoTimer = null;
    function stopAllMedia() {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
    const closeModal = () => {
      stopAllMedia();
      modal.classList.remove('open');
      document.getElementById('vp-media-slot').innerHTML = '';
    };
    document.getElementById('vp-close-x').onclick = closeModal;
    document.getElementById('vp-close-btn').onclick = closeModal;
    document.getElementById('vp-go-skills').onclick = () => {
      closeModal();
      const skillsBtn = document.querySelector('.tab-btn[onclick*="\'skills\'"]');
      if (skillsBtn) window.switchTab('skills', skillsBtn);
    };

    document.getElementById('vp-title').innerText = `🎬 ${v.title}`;
    document.getElementById('vp-desc').innerText = v.desc || '';
    const slot = document.getElementById('vp-media-slot');

    function getYoutubeEmbed(url) {
      if (!url) return null;
      const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
      const videoId = m ? m.at(1) : null;
      return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0` : null;
    }

    const ytEmbed = getYoutubeEmbed(v.videoUrl);
    if (ytEmbed) {
      slot.innerHTML = `<div class="mp-yt-wrap"><iframe src="${ytEmbed}" allowfullscreen></iframe></div>`;
      modal.classList.add('open');
      return;
    }
    if (v.videoUrl && v.videoUrl.endsWith('.mp4')) {
      slot.innerHTML = `<div class="mp-yt-wrap"><video src="${v.videoUrl}" controls autoplay></video></div>`;
      modal.classList.add('open');
      return;
    }

    const sampleByGrade = {
      1: { visual: '3 + 4 = 7 🍎🍎🍎 + 🍎🍎🍎🍎', text: 'Gộp 3 quả táo với 4 quả táo, ta đếm được tất cả 7 quả táo.' },
      2: { visual: '25 + 17 = 42', text: 'Cộng hàng đơn vị: 5 + 7 = 12 (viết 2 nhớ 1). Cộng hàng chục: 2 + 1 + 1 = 4.' },
      3: { visual: '6 × 4 = 24', text: 'Lấy 6 được lặp lại 4 lần: 6 + 6 + 6 + 6 = 24.' },
      4: { visual: '2/5 + 1/5 = 3/5', text: 'Khi cộng hai phân số cùng mẫu, ta giữ nguyên mẫu số và cộng tử số với nhau.' },
      5: { visual: '25% của 80 = 20', text: 'Đổi 25% = 0,25 rồi lấy 80 × 0,25 = 20.' }
    };
    const gSample = sampleByGrade[grade] || { visual: 'a · x + b = c', text: 'Áp dụng quy tắc chuyển vế đổi dấu và rút gọn từng bước một cách cẩn thận.' };

    const steps = Array.isArray(v.steps) && v.steps.length ? v.steps : [
      { badge: 'Bước 1/4 • Mục tiêu', visual: `📘 ${v.title}`, text: `Chào mừng các em đến với bài giảng Lớp ${grade}. Hôm nay chúng ta sẽ cùng tìm hiểu: ${v.desc}` },
      { badge: 'Bước 2/4 • Kiến thức cốt lõi', visual: '💡 Tư duy bản chất', text: `Hãy chú ý quan sát quy luật và từng con số trong bài "${v.title}" để hiểu rõ cách làm thay vì học vẹt nhé!` },
      { badge: 'Bước 3/4 • Ví dụ minh họa', visual: gSample.visual, text: gSample.text },
      { badge: 'Bước 4/4 • Tổng kết', visual: '🏆 Sẵn sàng thực hành!', text: 'Các em đã nắm vững kiến thức rồi! Hãy bấm "Thực hành Skills ngay" để chinh phục 100% SmartScore nhé!' }
    ];

    let curStep = 0;
    let isPlaying = true;
    let voiceOn = true;

    slot.innerHTML = `
      <div class="mp-player-stage">
        <span class="mp-step-badge" id="mp-step-badge"></span>
        <div class="mp-slide-body" id="mp-slide-body">
          <div class="mp-slide-visual" id="mp-slide-visual"></div>
          <div class="mp-slide-text" id="mp-slide-text"></div>
        </div>
        <div class="mp-progress-bar"><div class="mp-progress-fill" id="mp-prog-fill"></div></div>
      </div>
      <div class="mp-controls">
        <div style="display:flex; gap:6px;">
          <button class="mp-ctrl-btn" id="mp-prev">⏮ Trước</button>
          <button class="mp-ctrl-btn primary" id="mp-play">⏸ Tạm dừng</button>
          <button class="mp-ctrl-btn" id="mp-next">⏭ Tiếp</button>
        </div>
        <button class="mp-ctrl-btn" id="mp-voice">🔊 Giọng đọc: BẬT</button>
      </div>
    `;

    function speakStep(text) {
      if (!voiceOn || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = (localStorage.getItem('mathpro_lang') || 'vi') === 'en' ? 'en-US' : 'vi-VN';
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    }

    function renderStep() {
      const s = steps[curStep];
      document.getElementById('mp-step-badge').innerText = s.badge;
      const body = document.getElementById('mp-slide-body');
      body.style.animation = 'none';
      void body.offsetWidth;
      body.style.animation = 'mpFadeSlide 0.35s ease';
      document.getElementById('mp-slide-visual').innerText = s.visual;
      document.getElementById('mp-slide-text').innerText = s.text;
      document.getElementById('mp-prog-fill').style.width = `${((curStep + 1) / steps.length) * 100}%`;
      speakStep(s.text);
    }

    function restartAuto() {
      if (autoTimer) clearInterval(autoTimer);
      if (isPlaying) {
        autoTimer = setInterval(() => {
          if (curStep < steps.length - 1) { curStep++; renderStep(); }
          else { isPlaying = false; document.getElementById('mp-play').innerText = '🔄 Phát lại'; clearInterval(autoTimer); }
        }, 5500);
      }
    }

    document.getElementById('mp-prev').onclick = () => { if (curStep > 0) { curStep--; renderStep(); restartAuto(); } };
    document.getElementById('mp-next').onclick = () => { if (curStep < steps.length - 1) { curStep++; renderStep(); restartAuto(); } };
    document.getElementById('mp-play').onclick = () => {
      if (curStep >= steps.length - 1 && !isPlaying) { curStep = 0; isPlaying = true; renderStep(); }
      else { isPlaying = !isPlaying; }
      document.getElementById('mp-play').innerText = isPlaying ? '⏸ Tạm dừng' : '▶ Tiếp tục';
      if (!isPlaying && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      restartAuto();
    };
    document.getElementById('mp-voice').onclick = () => {
      voiceOn = !voiceOn;
      document.getElementById('mp-voice').innerText = voiceOn ? '🔊 Giọng đọc: BẬT' : '🔇 Giọng đọc: TẮT';
      if (!voiceOn && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      else speakStep(steps[curStep].text);
    };

    modal.classList.add('open');
    renderStep();
    restartAuto();
  };

  window.exitPractice = function () {
    document.getElementById('practice-arena').style.display = 'none';
    document.getElementById('topics-container').style.display = 'grid';
    renderTopics();
  };

  // === BỘ DỊCH CÂU HỎI TOÁN HỌC TỰ ĐỘNG (VI -> EN) ===
  function translateMathText(str) {
    if (!str || (localStorage.getItem('mathpro_lang') || 'vi') !== 'en') return str;
    let s = String(str);
    const dict = [
      [/Tính nhanh:/g, 'Mental math:'],
      [/Tính giá trị biểu thức:/g, 'Evaluate:'],
      [/Tính giá trị lũy thừa:/g, 'Evaluate the power:'],
      [/Tính:/g, 'Calculate:'],
      [/Tìm x biết:/g, 'Find x:'],
      [/Giải phương trình:/g, 'Solve:'],
      [/Giải bất phương trình:/g, 'Solve the inequality:'],
      [/So sánh:/g, 'Compare:'],
      [/Chọn dấu thích hợp:/g, 'Choose the correct sign:'],
      [/Làm tròn số/g, 'Round'],
      [/Làm tròn/g, 'Round'],
      [/đến hàng trăm nghìn:/g, 'to the nearest hundred thousand:'],
      [/đến hàng nghìn:/g, 'to the nearest thousand:'],
      [/đến hàng trăm:/g, 'to the nearest hundred:'],
      [/đến hàng chục gần nhất:/g, 'to the nearest ten:'],
      [/đến số tự nhiên gần nhất:/g, 'to the nearest whole number:'],
      [/Số nào LỚN NHẤT/g, 'Which number is the GREATEST'],
      [/Số nào NHỎ NHẤT/g, 'Which number is the LEAST'],
      [/Số chẵn/g, 'Even number'],
      [/Số lẻ/g, 'Odd number'],
      [/là số chẵn hay số lẻ\?/g, 'is even or odd?'],
      [/Số nào sau đây là SỐ NGUYÊN TỐ\?/g, 'Which of the following is a PRIME number?'],
      [/Số nào sau đây là SỐ VÔ TỈ\?/g, 'Which of the following is an IRRATIONAL number?'],
      [/ƯCLN của/g, 'GCF of'],
      [/BCNN của/g, 'LCM of'],
      [/và/g, 'and'],
      [/là:/g, 'is:'],
      [/bằng bao nhiêu\?/g, 'equals?'],
      [/bằng:/g, 'equals:'],
      [/nghìn đồng/g, 'k VND'],
      [/giờ/g, 'h'],
      [/phút/g, 'min'],
      [/giây/g, 'sec'],
      [/ngày/g, 'days'],
      [/Hình tròn/g, 'Circle'],
      [/Hình vuông/g, 'Square'],
      [/Hình tam giác/g, 'Triangle'],
      [/Hình chữ nhật/g, 'Rectangle'],
      [/Vô nghiệm/g, 'No solution'],
      [/Vô số nghiệm/g, 'Infinitely many solutions']
    ];
    dict.forEach(([re, rep]) => { s = s.replace(re, rep); });
    return s;
  }

  function translateQuestionObj(qObj) {
    if (!qObj || (localStorage.getItem('mathpro_lang') || 'vi') !== 'en') return qObj;
    return {
      q: translateMathText(qObj.q),
      opts: (qObj.opts || []).map(o => translateMathText(o)),
      ans: translateMathText(qObj.ans)
    };
  }

  let isAnswering = false;
  let recentSkillQuestions = [];

  function shuffleSkillOptions(qObj) {
    if (!qObj || !Array.isArray(qObj.opts)) return qObj;
    const arr = [...qObj.opts];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return { ...qObj, opts: arr };
  }

  function getUniqueQuestionFromGenerator(skill) {
    let chosen = null;
    for (let attempt = 0; attempt < 25; attempt++) {
      const cand = generator(skill.type, skill.max);
      if (!cand) continue;
      chosen = cand;
      if (!recentSkillQuestions.includes(cand.q)) break;
    }
    if (chosen && chosen.q) {
      recentSkillQuestions.push(chosen.q);
      if (recentSkillQuestions.length > 10) recentSkillQuestions.shift();
    }
    return shuffleSkillOptions(chosen);
  }

  window.startSkill = function (skillId) {
    let skill = null;
    for (const t of topics) {
      const f = t.skills.find(s => s.id === skillId);
      if (f) { skill = f; break; }
    }
    if (!skill) return;

    if (!isSkillUnlocked(skill)) {
      window.MathProVIP.openVipModal();
      return;
    }

    currentSkill = skill;
    recentSkillQuestions = [];
    const prev = progressMap[skill.id] || 0;
    smartScore = prev >= 100 ? 0 : prev;
    document.getElementById('topics-container').style.display = 'none';
    document.getElementById('practice-arena').style.display = 'block';
    document.getElementById('active-skill-title').innerText = typeof formatTopicOrSkill === 'function' ? formatTopicOrSkill(skill.title) : skill.title;
    updateScoreUI();
    nextQuestion();
  };

  window.restartCurrentSkill = function () {
    smartScore = 0;
    recentSkillQuestions = [];
    updateScoreUI();
    nextQuestion();
  };

  function showMasteryScreen() {
    const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';
    document.getElementById('q-feedback').innerText = '';
    document.getElementById('q-text').innerHTML = `
      <div style="padding:12px 0;">
        <div style="font-size:60px; line-height:1.1; margin-bottom:10px;">🏆🎉</div>
        <div style="color:#059669; font-size:24px; font-weight:800; margin-bottom:6px;">
          ${isEn ? 'Skill Mastered! (100/100)' : 'Chinh phục thành công 100/100!'}
        </div>
        <div style="color:#475569; font-size:15px; font-weight:500;">
          ${isEn ? 'Awesome job! You have earned the Gold Mastery Badge for this skill.' : 'Tuyệt vời! Bạn đã hoàn thành xuất sắc và giành Huy hiệu Vàng cho kỹ năng này.'}
        </div>
      </div>
    `;
    document.getElementById('q-options').innerHTML = `
      <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; grid-column:1 / -1;">
        <button class="btn-primary" style="margin:0;" onclick="exitPractice()">
          ${isEn ? '⬅ Choose Another Skill' : '⬅ Chọn kỹ năng khác'}
        </button>
        <button class="opt-btn" style="padding:12px 22px; font-size:15px;" onclick="restartCurrentSkill()">
          ${isEn ? '🔄 Practice Again' : '🔄 Luyện lại kỹ năng này'}
        </button>
      </div>
    `;
  }

  function nextQuestion() {
    if (!currentSkill) return;
    isAnswering = false;
    const rawQ = getUniqueQuestionFromGenerator(currentSkill);
    currentQuestion = typeof translateQuestionObj === 'function' ? translateQuestionObj(rawQ) : rawQ;
    const qTextEl = document.getElementById('q-text');
    const qFeedbackEl = document.getElementById('q-feedback');
    const qOptsEl = document.getElementById('q-options');
    if (qTextEl) qTextEl.innerText = currentQuestion.q;
    if (qFeedbackEl) qFeedbackEl.innerText = '';
    if (qOptsEl) {
      qOptsEl.innerHTML = (currentQuestion.opts || []).map(opt => {
        const safeOpt = String(opt).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        return `<button class="opt-btn" onclick="checkAnswer('${safeOpt}', this)">${opt}</button>`;
      }).join('');
    }
  }

  function updateScoreUI() {
    const scoreEl = document.getElementById('smart-score');
    const barEl = document.getElementById('ss-bar') || document.getElementById('progress-bar') || document.getElementById('smart-score-fill');
    if (scoreEl) scoreEl.innerText = smartScore;
    if (barEl) barEl.style.width = `${Math.min(100, smartScore)}%`;
  }

  window.checkAnswer = function (selected, btn) {
    if (isAnswering || !currentQuestion) return;
    isAnswering = true;
    const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';
    const fb = document.getElementById('q-feedback');
    const isCorrect = String(selected).trim() === String(currentQuestion.ans).trim();

    if (isCorrect) {
      if (btn) {
        btn.style.background = '#dcfce7';
        btn.style.borderColor = '#16a34a';
        btn.style.color = '#166534';
      }
      smartScore = Math.min(100, smartScore + 10);
      progressMap[currentSkill.id] = Math.max(progressMap[currentSkill.id] || 0, smartScore);
      localStorage.setItem(storageKey, JSON.stringify(progressMap));
      updateScoreUI();

      if (fb) {
        fb.style.color = '#16a34a';
        fb.innerText = isEn ? '🎉 Correct! Great job!' : '🎉 Chính xác! Tuyệt vời!';
      }

      if (smartScore >= 100) {
        launchFireworks();
        setTimeout(() => showMasteryScreen(), 650);
      } else {
        setTimeout(() => nextQuestion(), 800);
      }
    } else {
      if (btn) {
        btn.style.background = '#fee2e2';
        btn.style.borderColor = '#dc2626';
        btn.style.color = '#991b1b';
      }
      smartScore = Math.max(0, smartScore - 5);
      updateScoreUI();

      if (fb) {
        fb.style.color = '#dc2626';
        fb.innerText = isEn
          ? `❌ Not quite! The correct answer is: ${currentQuestion.ans}`
          : `❌ Chưa đúng! Đáp án đúng là: ${currentQuestion.ans}`;
      }
      setTimeout(() => nextQuestion(), 1500);
    }
  };

 // === TRÒ CHƠI: 🎈 BẮN BÓNG PHÉP TÍNH (DÀNH CHO LỚP 1 - 5) ===
  let gameScore = 0;
  let gameRound = 0;
  let gameLives = 3;
  let gameBusy = false;
  let currentBalloonTarget = 0;
  let recentBalloonTargets = []; // Hàng đợi chống trùng số mục tiêu trong ván chơi
  const TOTAL_GAME_ROUNDS = 10;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function makeExpressionForValue(val, g) {
    const lv = Number(g) || 1;
    if (lv === 1) {
      if (Math.random() < 0.55) {
        const a = randInt(1, Math.max(1, val - 1));
        return `${a} + ${val - a}`;
      } else {
        const b = randInt(1, 8);
        return `${val + b} - ${b}`;
      }
    }
    if (lv === 2) {
      const mode = randInt(1, 3);
      if (mode === 1) {
        const a = randInt(4, Math.max(4, val - 3));
        return `${a} + ${val - a}`;
      } else if (mode === 2) {
        const b = randInt(6, 25);
        return `${val + b} - ${b}`;
      } else if (val % 2 === 0 && val <= 20) {
        return Math.random() < 0.5 ? `2 × ${val / 2}` : `${val / 2} × 2`;
      } else if (val % 5 === 0 && val <= 50) {
        return Math.random() < 0.5 ? `5 × ${val / 5}` : `${val / 5} × 5`;
      }
      const a = randInt(2, Math.max(2, val - 1));
      return `${a} + ${val - a}`;
    }
    if (lv === 3 || lv === 4) {
      const factors = [];
      for (let d = 2; d <= 10; d++) {
        if (val % d === 0 && val / d >= 2 && val / d <= 12) factors.push(d);
      }
      if (factors.length > 0 && Math.random() < 0.65) {
        const d = factors[randInt(0, factors.length - 1)];
        return `${d} × ${val / d}`;
      }
      if (val >= 2 && val <= 12 && Math.random() < 0.5) {
        const d = randInt(2, 9);
        return `${val * d} : ${d}`;
      }
      const b = randInt(8, 35);
      const a = randInt(5, Math.max(5, val - 2));
      return Math.random() < 0.5 ? `${val + b} - ${b}` : `${a} + ${val - a}`;
    }
    const d = randInt(2, 9);
    const q = Math.floor(val / d);
    const rem = val - d * q;
    if (q >= 2 && rem >= 0) {
      return rem === 0 ? `${d} × ${q}` : `${d} × ${q} + ${rem}`;
    }
    const b = randInt(12, 45);
    return `${val + b} - ${b}`;
  }

  function buildBalloonRoundData(g) {
    const lv = Number(g) || 1;
    let target = 10;

    for (let attempt = 0; attempt < 25; attempt++) {
      let cand = 10;
      if (lv === 1) cand = randInt(4, 18);
      else if (lv === 2) cand = randInt(12, 50);
      else if (lv === 3) {
        const multTargets = [12, 15, 16, 18, 20, 21, 24, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48, 54, 56, 63, 64, 72];
        cand = Math.random() < 0.7 ? multTargets[randInt(0, multTargets.length - 1)] : randInt(6, 45);
      } else if (lv === 4) {
        cand = randInt(12, 72);
      } else {
        cand = randInt(15, 90);
      }
      if (!recentBalloonTargets.includes(cand)) {
        target = cand;
        break;
      }
    }
    recentBalloonTargets.push(target);
    if (recentBalloonTargets.length > 8) recentBalloonTargets.shift();

    const correctExpr = makeExpressionForValue(target, lv);
    const balloons = [{ expr: correctExpr, val: target, isCorrect: true }];
    const usedValues = new Set([target]);

    let guard = 0;
    while (balloons.length < 6 && guard < 50) {
      guard++;
      const offset = randInt(-12, 12);
      const wrongVal = Math.max(2, target + (offset === 0 ? 3 : offset));
      if (usedValues.has(wrongVal)) continue;
      usedValues.add(wrongVal);
      balloons.push({
        expr: makeExpressionForValue(wrongVal, lv),
        val: wrongVal,
        isCorrect: false
      });
    }

    for (let i = balloons.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [balloons[i], balloons[j]] = [balloons[j], balloons[i]];
    }
    return { target, balloons };
  }

  window.initGame = function () {
    const gameSec = document.getElementById('tab-games');
    if (!gameSec) return;

    if (!document.getElementById('mp-balloon-game-css')) {
      const st = document.createElement('style');
      st.id = 'mp-balloon-game-css';
      st.textContent = `
        .bp-wrap {
          max-width: 760px; margin: 0 auto;
          background: linear-gradient(180deg, #eff6ff 0%, #ffffff 100%);
          border: 2px solid #93c5fd; border-radius: 24px; padding: 24px;
          text-align: center; box-shadow: 0 10px 28px rgba(37, 99, 235, 0.1);
        }
        .bp-hud {
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 10px; margin-bottom: 16px;
        }
        .bp-pill {
          background: #fff; border: 1.5px solid #bfdbfe; padding: 7px 15px;
          border-radius: 999px; font-weight: 800; font-size: 14px; color: #1e40af;
        }
        .bp-target-box {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: #fff; display: inline-block; padding: 14px 34px;
          border-radius: 20px; margin: 8px 0 18px;
          box-shadow: 0 8px 20px rgba(37, 99, 235, 0.28);
        }
        .bp-target-num { font-size: 40px; font-weight: 900; line-height: 1.1; color: #fde047; }
        .bp-sky {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 18px; margin: 16px 0 12px; padding: 10px;
        }
        .bp-balloon {
          position: relative; height: 118px; border-radius: 50% 50% 48% 48% / 55% 55% 45% 45%;
          border: none; color: #fff; font-size: 21px; font-weight: 900;
          cursor: pointer; display: grid; place-items: center;
          box-shadow: inset -8px -10px 18px rgba(0,0,0,0.18), 0 8px 18px rgba(15,23,42,0.12);
          transition: transform 0.18s ease, opacity 0.2s ease;
          animation: bpFloat 2.8s ease-in-out infinite alternate;
          user-select: none;
        }
        .bp-balloon::after {
          content: '▾'; position: absolute; bottom: -14px; left: 50%;
          transform: translateX(-50%); font-size: 16px; color: #64748b;
        }
        .bp-balloon:hover { transform: translateY(-6px) scale(1.05); }
        .bp-balloon.popped-ok { transform: scale(1.28); opacity: 0; }
        .bp-balloon.popped-err { background: #94a3b8 !important; transform: scale(0.9); opacity: 0.45; }
        @keyframes bpFloat {
          from { transform: translateY(0px); }
          to { transform: translateY(-8px); }
        }
        @media (max-width: 600px) { .bp-sky { grid-template-columns: repeat(2, 1fr); } }
      `;
      document.head.appendChild(st);
    }

    gameScore = 0;
    gameRound = 0;
    gameLives = 3;
    gameBusy = false;
    nextBalloonRound();
  };

  function nextBalloonRound() {
    const gameSec = document.getElementById('tab-games');
    if (!gameSec) return;
    const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';

    if (gameRound >= TOTAL_GAME_ROUNDS || gameLives <= 0) {
      renderBalloonSummary();
      return;
    }

    gameRound++;
    gameBusy = false;
    const { target, balloons } = buildBalloonRoundData(grade);
    currentBalloonTarget = target;

    const palette = [
      'linear-gradient(135deg, #ef4444, #dc2626)',
      'linear-gradient(135deg, #10b981, #059669)',
      'linear-gradient(135deg, #f59e0b, #d97706)',
      'linear-gradient(135deg, #8b5cf6, #6d28d9)',
      'linear-gradient(135deg, #ec4899, #db2777)',
      'linear-gradient(135deg, #06b6d4, #0284c7)'
    ];

    gameSec.innerHTML = `
      <div class="bp-wrap">
        <div class="bp-hud">
          <span class="bp-pill">🎈 ${isEn ? `Round: ${gameRound}/${TOTAL_GAME_ROUNDS}` : `Câu: ${gameRound} / ${TOTAL_GAME_ROUNDS}`}</span>
          <span class="bp-pill">⭐ ${isEn ? 'Score:' : 'Điểm:'} <span id="game-score">${gameScore}</span></span>
          <span class="bp-pill">${'❤️'.repeat(gameLives)}${'🖤'.repeat(Math.max(0, 3 - gameLives))}</span>
        </div>

        <h3 style="margin:0 0 6px; color:#1e3a8a; font-size:20px;">
          🎈 ${isEn ? 'Balloon Pop Math!' : 'Bắn Bóng Phép Tính'} (Lớp ${grade})
        </h3>
        <p style="margin:0 0 8px; color:#475569; font-size:14.5px;">
          ${isEn ? 'Click the balloon whose expression equals the target number:' : 'Hãy bấm vào quả bóng có kết quả phép tính đúng bằng số mục tiêu:'}
        </p>

        <div class="bp-target-box">
          <div style="font-size:12px; font-weight:700; text-transform:uppercase; opacity:0.9;">
            🎯 ${isEn ? 'Target Number' : 'Số Mục Tiêu'}
          </div>
          <div class="bp-target-num">${target}</div>
        </div>

        <div class="bp-sky" id="bp-sky-grid">
          ${balloons.map((b, idx) => `
            <button type="button" class="bp-balloon"
              style="background:${palette[idx % palette.length]}; animation-delay:${(idx * 0.25).toFixed(2)}s;"
              data-val="${b.val}" data-expr="${b.expr}">
              <span>${b.expr}</span>
            </button>
          `).join('')}
        </div>

        <div id="game-feedback" style="min-height:26px; font-weight:800; font-size:16px; margin-top:12px;"></div>
      </div>
    `;

    gameSec.querySelectorAll('.bp-balloon').forEach(btn => {
      btn.onclick = () => handleBalloonClick(btn);
    });
  }

  function handleBalloonClick(btn) {
    if (gameBusy) return;
    const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';
    const pickedVal = Number(btn.getAttribute('data-val'));
    const pickedExpr = btn.getAttribute('data-expr');
    const fb = document.getElementById('game-feedback');

    if (pickedVal === currentBalloonTarget) {
      gameBusy = true;
      btn.classList.add('popped-ok');
      gameScore += 10;
      const scEl = document.getElementById('game-score');
      if (scEl) scEl.innerText = gameScore;
      if (fb) {
        fb.style.color = '#16a34a';
        fb.innerText = isEn
          ? `🎉 Bang! ${pickedExpr} = ${currentBalloonTarget} (+10 pts)`
          : `🎉 Bùm! Chính xác: ${pickedExpr} = ${currentBalloonTarget} (+10 điểm)`;
      }
      if (gameScore % 50 === 0) launchFireworks();
      setTimeout(() => nextBalloonRound(), 750);
    } else {
      if (btn.classList.contains('popped-err')) return;
      btn.classList.add('popped-err');
      gameLives--;
      if (fb) {
        fb.style.color = '#dc2626';
        fb.innerText = isEn
          ? `❌ Oops! ${pickedExpr} = ${pickedVal} (Not ${currentBalloonTarget})`
          : `❌ Chưa đúng! ${pickedExpr} = ${pickedVal} (khác ${currentBalloonTarget})`;
      }
      if (gameLives <= 0) {
        gameBusy = true;
        setTimeout(() => renderBalloonSummary(), 950);
      }
    }
  }

  function renderBalloonSummary() {
    const gameSec = document.getElementById('tab-games');
    if (!gameSec) return;
    const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';
    const won = gameLives > 0 && gameScore >= 70;
    if (won) launchFireworks();

    gameSec.innerHTML = `
      <div class="bp-wrap" style="padding:34px 24px;">
        <div style="font-size:56px; margin-bottom:10px;">${won ? '🏆🎈🎉' : '🎈💪'}</div>
        <h2 style="color:#1e3a8a; margin:0 0 8px;">
          ${gameLives <= 0
            ? (isEn ? 'Out of Lives!' : 'Hết lượt mạng rồi!')
            : (isEn ? 'All 10 Rounds Completed!' : 'Hoàn thành xuất sắc 10 câu Bắn Bóng!')}
        </h2>
        <p style="font-size:20px; font-weight:800; color:#059669; margin:0 0 18px;">
          ${isEn ? `Total Score: ${gameScore} / ${TOTAL_GAME_ROUNDS * 10} pts` : `Tổng điểm: ${gameScore} / ${TOTAL_GAME_ROUNDS * 10} điểm`}
        </p>
        <button type="button" class="btn-primary" style="font-size:16px; padding:12px 28px;" onclick="initGame()">
          🔄 ${isEn ? 'Play Again' : 'Chơi ván mới'}
        </button>
      </div>
    `;
  }

  // === HIỆU ỨNG PHÁO HOA CHÚC MỪNG ===
  function launchFireworks() {
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#ef4444'];
    for (let i = 0; i < 36; i++) {
      const p = document.createElement('div');
      p.style.position = 'fixed';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.top = '-12px';
      p.style.width = '10px';
      p.style.height = '10px';
      p.style.borderRadius = i % 2 === 0 ? '50%' : '2px';
      p.style.background = colors[i % colors.length];
      p.style.zIndex = '99999';
      p.style.pointerEvents = 'none';
      p.style.transition = 'transform 1.6s ease-out, opacity 1.6s ease-out';
      document.body.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translate(${(Math.random() - 0.5) * 220}px, ${window.innerHeight * 0.85}px) rotate(${Math.random() * 720}deg)`;
        p.style.opacity = '0';
      });
      setTimeout(() => p.remove(), 1700);
    }
  }

  // === ĐA NGÔN NGỮ (VI / EN) & RENDER TẤT CẢ CÁC TAB ===
  function applyGradeI18n() {
    const isEn = (localStorage.getItem('mathpro_lang') || 'vi') === 'en';
    const displayTitle = isEn ? `Grade ${grade} Math` : title;
    const headerTitleEl = document.getElementById('grade-header-title');
    if (headerTitleEl) headerTitleEl.innerText = `| ${displayTitle}`;
    document.title = `MathPro - ${displayTitle}`;

    const homeBtn = document.querySelector('.home-nav-btn');
    if (homeBtn) homeBtn.innerHTML = isEn ? '🏠 Home' : '🏠 Trang chủ';

    document.querySelectorAll('.tab-btn').forEach(btn => {
      const oc = btn.getAttribute('onclick') || '';
      const dt = btn.getAttribute('data-tab') || '';
      if (oc.includes("'skills'")) btn.innerHTML = isEn ? '🎯 Skills' : '🎯 Kỹ năng (Skills)';
      else if (oc.includes("'videos'")) btn.innerHTML = isEn ? '🎬 Videos' : '🎬 Video bài giảng';
      else if (oc.includes("'games'")) btn.innerHTML = isEn ? '🎈 Games' : '🎈 Trò chơi (Games)';
      else if (oc.includes("'fluency'")) btn.innerHTML = isEn ? '⚡ Fluency Zone' : '⚡ Luyện phản xạ';
      else if (dt === 'lessons') btn.innerHTML = isEn ? '📖 Lessons' : '📖 Bài học lý thuyết';
      else if (dt === 'exams') btn.innerHTML = isEn ? '📝 Exam Prep' : '📝 Luyện đề thi';
    });

    renderTopics();
    renderVideos();
    if (grade >= 5) renderLessons();
    if (document.getElementById('tab-games')?.classList.contains('active') && grade < 6) {
      initGame();
    }
    if (document.getElementById('tab-exams')?.classList.contains('active')) {
      renderExams();
    }
  }

  window.switchGradeLang = function (lang) {
    localStorage.setItem('mathpro_lang', lang);
    document.querySelectorAll('.lang-opt, .lang-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    applyGradeI18n();
  };

  // === KHỞI CHẠY LẦN ĐẦU & TỰ ĐỘNG MỞ ĐÚNG TAB TỪ URL (?tab=lessons / ?tab=exams&term=hk1) ===
  renderTopics();
  renderVideos();
  if (grade >= 5) renderLessons();

  const urlParams = new URLSearchParams(window.location.search);
  const initialTab = urlParams.get('tab');
  if (initialTab) {
    const targetBtn =
      document.querySelector(`.tab-btn[data-tab="${initialTab}"]`) ||
      document.querySelector(`.tab-btn[onclick*="'${initialTab}'"]`);
    window.switchTab(initialTab, targetBtn);
  }

  checkUserStatus();
};
