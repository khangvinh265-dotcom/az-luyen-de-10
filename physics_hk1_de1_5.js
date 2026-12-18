// Vật lí 10 – Bộ 10 đề trúng tủ cuối học kì I (Mapstudy – Thầy Vũ Ngọc Anh)
// Tệp 1/2: Đề 01 đến Đề 05 (mỗi đề 28 câu chuẩn THPT 2025: 18 TN + 4 Đ/S + 6 TLN)

const PHYSICS_HK1_THEORY = `
  <div class="theory-grid theory-grid-3">
    <div class="theory-item">
      <h4>1. Động học &amp; Sai số</h4>
      <ul>
        <li>Vận tốc trung bình: $v = \\dfrac{d}{t}$; tốc độ trung bình: $v_{\\text{tb}} = \\dfrac{s}{t}$.</li>
        <li>Thẳng biến đổi đều: $v = v_0 + at$; $d = v_0 t + \\dfrac{1}{2}at^2$; $v^2 - v_0^2 = 2ad$.</li>
        <li>Rơi tự do: $v = gt$; $h = \\dfrac{1}{2}gt^2$; $t = \\sqrt{\\dfrac{2h}{g}}$.</li>
        <li>Ném ngang: $t = \\sqrt{\\dfrac{2h}{g}}$; $L = v_0 t$; $y = \\dfrac{g}{2v_0^2}x^2$.</li>
        <li>Ném xiên: $H = \\dfrac{v_0^2\\sin^2\\alpha}{2g}$; $L = \\dfrac{v_0^2\\sin 2\\alpha}{g}$.</li>
        <li>Sai số tỉ đối: $\\delta A = \\dfrac{\\Delta A}{\\bar{A}}\\cdot 100\\%$; đo $g = \\dfrac{2s}{t^2} \\Rightarrow \\delta g = \\delta s + 2\\delta t$.</li>
      </ul>
    </div>
    <div class="theory-item">
      <h4>2. Các định luật Newton &amp; Các lực cơ học</h4>
      <ul>
        <li>Định luật II Newton: $\\vec{F} = m\\vec{a}$; Định luật III: $\\vec{F}_{AB} = -\\vec{F}_{BA}$.</li>
        <li>Tổng hợp hai lực đồng quy: $F^2 = F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha$.</li>
        <li>Trọng lực: $\\vec{P} = m\\vec{g}$; Ma sát trượt: $F_{\\text{mst}} = \\mu N$.</li>
        <li>Mặt phẳng nghiêng góc $\\alpha$ (trượt xuống): $a = g(\\sin\\alpha - \\mu\\cos\\alpha)$.</li>
      </ul>
    </div>
    <div class="theory-item">
      <h4>3. Cân bằng, Moment lực &amp; Chất lưu</h4>
      <ul>
        <li>Moment lực: $M = F \\cdot d$ ($\\text{N}\\cdot\\text{m}$); quy tắc cân bằng: $M_1 = M_2$.</li>
        <li>Ngẫu lực: hai lực song song, ngược chiều, cùng độ lớn, cùng tác dụng vào một vật.</li>
        <li>Khối lượng riêng: $\\rho = \\dfrac{m}{V}$; áp suất chất lỏng: $\\Delta p = \\rho g \\Delta h$.</li>
        <li>Lực đẩy Archimedes: $F_A = \\rho g V$.</li>
      </ul>
    </div>
  </div>
`;

const PHYSICS_HK1_DE_1_5 = [
  // =========================================================================
  // ĐỀ 01
  // =========================================================================
  {
    id: "vatli10_hk1_de01",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    category: "luyende",
    title: "Đề 01 – Ôn thi Cuối học kì I Vật lí 10",
    subtitle: "Bộ 10 đề trúng tủ cuối học kì I – Mapstudy VNA (18 TN + 4 Đ/S + 6 TLN)",
    durationMinutes: 45,
    mockIds: null,
    theory: PHYSICS_HK1_THEORY,
    parts: [
      {
        id: "part1",
        title: "Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
        description: "Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu thí sinh chỉ chọn một phương án (0,25 điểm/câu).",
        type: "mcq",
        questions: [
          {
            id: "hk1_d1_p1_1", number: 1,
            text: "Khi nói về độ dịch chuyển của một vật, phát biểu nào sau đây <strong>không đúng</strong>?",
            options: [
              { key: "A", text: "Độ lớn của độ dịch chuyển bằng quãng đường khi vật chuyển động thẳng không đổi chiều." },
              { key: "B", text: "Có thể dùng phép cộng vectơ để tổng hợp độ dịch chuyển của vật." },
              { key: "C", text: "Độ dịch chuyển cho biết độ dài và hướng của sự thay đổi vị trí của vật." },
              { key: "D", text: "Độ lớn của độ dịch chuyển không thể bằng $0$." }
            ],
            answer: "D",
            explanation: "Khi vật chuyển động rồi quay về đúng vị trí ban đầu thì độ dịch chuyển bằng $0$. Do đó phát biểu <strong>D</strong> là sai."
          },
          {
            id: "hk1_d1_p1_2", number: 2,
            text: "Ở cùng một nơi trên Trái Đất, thả rơi đồng thời hai vật nhỏ. So với mặt đất, vật thứ nhất được thả từ độ cao $h_1$, vật thứ hai được thả từ độ cao $h_2$. Thời gian từ lúc thả đến lúc chạm đất của các vật tương ứng là $t_1$ và $t_2$, biết $t_1 = 3t_2$. Bỏ qua sức cản của không khí, tỉ số $\\dfrac{h_1}{h_2}$ bằng",
            options: [
              { key: "A", text: "$\\dfrac{1}{9}$." },
              { key: "B", text: "$\\dfrac{1}{3}$." },
              { key: "C", text: "$9$." },
              { key: "D", text: "$3$." }
            ],
            answer: "C",
            explanation: "Ta có $h = \\dfrac{1}{2}gt^2 \\Rightarrow \\dfrac{h_1}{h_2} = \\left(\\dfrac{t_1}{t_2}\\right)^2 = 3^2 = 9$."
          },
          {
            id: "hk1_d1_p1_3", number: 3,
            text: "Theo định luật III Newton thì lực và phản lực là cặp lực",
            options: [
              { key: "A", text: "cùng đặt vào một vật." },
              { key: "B", text: "xuất hiện và mất đi đồng thời." },
              { key: "C", text: "cân bằng." },
              { key: "D", text: "cùng phương, cùng chiều và cùng độ lớn." }
            ],
            answer: "B",
            explanation: "Lực và phản lực đặt vào hai vật khác nhau (không phải cặp lực cân bằng), cùng phương, ngược chiều, cùng độ lớn và luôn <strong>xuất hiện và mất đi đồng thời</strong>."
          },
          {
            id: "hk1_d1_p1_4", number: 4,
            text: "Xét chuyển động của một vật được ném xiên lên trong không khí tại một nơi trên Trái Đất. Bỏ qua sức cản của không khí, phát biểu nào sau đây đúng?",
            options: [
              { key: "A", text: "Tầm xa của vật chỉ phụ thuộc tốc độ ban đầu của vật, không phụ thuộc góc ném." },
              { key: "B", text: "Tầm cao của vật phụ thuộc tốc độ ban đầu của vật và góc ném." },
              { key: "C", text: "Tốc độ của vật được ném tăng liên tục theo thời gian." },
              { key: "D", text: "Chuyển động thành phần theo phương nằm ngang của vật là nhanh dần đều." }
            ],
            answer: "B",
            explanation: "Tầm cao của vật ném xiên là $H = \\dfrac{v_0^2\\sin^2\\alpha}{2g}$, phụ thuộc cả tốc độ ban đầu $v_0$ và góc ném $\\alpha$."
          },
          {
            id: "hk1_d1_p1_5", number: 5,
            text: "Dụng cụ nào sau đây <strong>không</strong> được sử dụng trong thí nghiệm đo gia tốc rơi tự do?",
            options: [
              { key: "A", text: "Viên bi thép." },
              { key: "B", text: "Cổng quang điện." },
              { key: "C", text: "Ampe kế." },
              { key: "D", text: "Đồng hồ đo thời gian hiện số." }
            ],
            answer: "C",
            explanation: "Ampe kế dùng để đo cường độ dòng điện, không dùng trong thí nghiệm đo gia tốc rơi tự do."
          },
          {
            id: "hk1_d1_p1_6", number: 6,
            text: "Một viên bi nặng được treo bởi một sợi dây nhẹ, không dãn như hình vẽ bên. Khi viên bi ở trạng thái cân bằng, lực căng của dây tác dụng lên nó",
            image: "figures/hk1/de01_p1_c6.png",
            options: [
              { key: "A", text: "cùng chiều với trọng lực tác dụng lên viên bi." },
              { key: "B", text: "có điểm đặt là trọng tâm của viên bi." },
              { key: "C", text: "có độ lớn bằng trọng lượng của viên bi." },
              { key: "D", text: "có phương nằm ngang." }
            ],
            answer: "C",
            explanation: "Khi viên bi cân bằng dưới tác dụng của trọng lực và lực căng dây: $\\vec{T} + \\vec{P} = \\vec{0} \\Rightarrow T = P$ (độ lớn bằng trọng lượng viên bi)."
          },
          {
            id: "hk1_d1_p1_7", number: 7,
            text: "Khi đo $n$ lần cùng một đại lượng $A$, ta nhận được các giá trị khác nhau: $A_1, A_2, \\dots, A_n$. Giá trị trung bình của $A$ là $\\bar{A}$, sai số tuyệt đối của phép đo là $\\Delta A$. Hệ thức tính sai số tỉ đối $\\delta A$ của phép đo này là",
            options: [
              { key: "A", text: "$\\delta A = \\dfrac{|\\bar{A} + \\Delta A|}{2}\\cdot 100\\%$." },
              { key: "B", text: "$\\delta A = \\dfrac{\\Delta A}{\\bar{A}}\\cdot 100\\%$." },
              { key: "C", text: "$\\delta A = \\dfrac{|\\bar{A} - \\Delta A|}{2}\\cdot 100\\%$." },
              { key: "D", text: "$\\delta A = \\dfrac{|\\bar{A} + \\Delta A|}{\\bar{A}}\\cdot 100\\%$." }
            ],
            answer: "B",
            explanation: "Theo định nghĩa, sai số tỉ đối của phép đo là $\\delta A = \\dfrac{\\Delta A}{\\bar{A}} \\cdot 100\\%$."
          },
          {
            id: "hk1_d1_p1_8", number: 8,
            text: "Hai vật có khối lượng là $m_1$ và $m_2$ được đặt ở cùng một nơi trên Trái Đất, biết rằng $m_1 = 2{,}5m_2$. Tỉ số giữa trọng lượng của vật 2 so với trọng lượng của vật 1 bằng",
            options: [
              { key: "A", text: "$5$." },
              { key: "B", text: "$2{,}5$." },
              { key: "C", text: "$0{,}5$." },
              { key: "D", text: "$0{,}4$." }
            ],
            answer: "D",
            explanation: "Cùng một nơi nên $g$ như nhau: $\\dfrac{P_2}{P_1} = \\dfrac{m_2 g}{m_1 g} = \\dfrac{m_2}{2{,}5m_2} = 0{,}4$."
          },
          {
            id: "hk1_d1_p1_9", number: 9,
            text: "Tại một nơi có gia tốc rơi tự do là $g$, một vật nhỏ được ném theo phương ngang từ độ cao $h$ so với mặt đất. Bỏ qua sức cản của không khí. Thời gian từ khi vật được ném đến khi vật chạm đất bằng",
            options: [
              { key: "A", text: "$\\sqrt{2gh}$." },
              { key: "B", text: "$\\sqrt{\\dfrac{h}{2g}}$." },
              { key: "C", text: "$\\sqrt{\\dfrac{h}{g}}$." },
              { key: "D", text: "$\\sqrt{\\dfrac{2h}{g}}$." }
            ],
            answer: "D",
            explanation: "Thời gian chạm đất của vật ném ngang bằng thời gian rơi tự do từ độ cao $h$: $t = \\sqrt{\\dfrac{2h}{g}}$."
          },
          {
            id: "hk1_d1_p1_10", number: 10,
            text: "Tại Giải vô địch điền kinh thế giới năm 2009, vận động viên Usain Bolt lập kỉ lục ở cự ly chạy ngắn $100\\text{ m}$ với thành tích $9{,}58\\text{ giây}$. Tốc độ trung bình của vận động viên ở cự ly đó <strong>gần nhất</strong> với giá trị nào sau đây?",
            options: [
              { key: "A", text: "$10{,}4\\text{ km/h}$." },
              { key: "B", text: "$37{,}6\\text{ km/h}$." },
              { key: "C", text: "$14{,}2\\text{ km/h}$." },
              { key: "D", text: "$36{,}7\\text{ km/h}$." }
            ],
            answer: "B",
            explanation: "$v_{\\text{tb}} = \\dfrac{100}{9{,}58} \\approx 10{,}438\\text{ m/s} = 10{,}438 \\times 3{,}6 \\approx 37{,}6\\text{ km/h}$."
          },
          {
            id: "hk1_d1_p1_11", number: 11,
            text: "Khi một con ngựa kéo xe trên mặt đường nằm ngang, lực tác dụng vào con ngựa làm nó chuyển động là lực do",
            options: [
              { key: "A", text: "mặt đường đẩy ngựa về phía trước." },
              { key: "B", text: "xe tác dụng vào ngựa." },
              { key: "C", text: "ngựa tác dụng vào mặt đường." },
              { key: "D", text: "ngựa tác dụng vào xe." }
            ],
            answer: "A",
            explanation: "Ngựa dùng chân đạp mặt đường về phía sau; theo định luật III Newton, mặt đường tác dụng lại lên chân ngựa một lực ma sát nghỉ hướng về phía trước làm ngựa tiến lên."
          },
          {
            id: "hk1_d1_p1_12", number: 12,
            text: "Bạn An đang ngồi trên xe buýt chuyển động thẳng đều, nếu người lái xe buýt hãm phanh đột ngột thì bạn An sẽ bị",
            options: [
              { key: "A", text: "chúi người về phía trước." },
              { key: "B", text: "ngả người về phía sau." },
              { key: "C", text: "ngả người sang phải." },
              { key: "D", text: "ngả người sang trái." }
            ],
            answer: "A",
            explanation: "Do quán tính, thân trên của An vẫn có xu hướng giữ nguyên vận tốc cũ khi xe đột ngột giảm tốc nên bị chúi về phía trước."
          },
          {
            id: "hk1_d1_p1_13", number: 13,
            text: "Một vật có khối lượng $m_1$ chịu tác dụng của một lực có độ lớn $F$ thì thu được gia tốc có độ lớn là $a_1$. Một vật khác có khối lượng $m_2 = 0{,}5m_1$ chịu tác dụng của một lực có độ lớn $2F$ thì thu được gia tốc có độ lớn bằng",
            options: [
              { key: "A", text: "$0{,}25a_1$." },
              { key: "B", text: "$0{,}5a_1$." },
              { key: "C", text: "$2a_1$." },
              { key: "D", text: "$4a_1$." }
            ],
            answer: "D",
            explanation: "Theo định luật II Newton: $a_1 = \\dfrac{F}{m_1}$; $a_2 = \\dfrac{2F}{0{,}5m_1} = 4\\dfrac{F}{m_1} = 4a_1$."
          },
          {
            id: "hk1_d1_p1_14", number: 14,
            text: "Chuyển động thẳng biến đổi đều là chuyển động thẳng có",
            options: [
              { key: "A", text: "gia tốc không đổi." },
              { key: "B", text: "gia tốc tăng đều." },
              { key: "C", text: "vận tốc không đổi." },
              { key: "D", text: "tốc độ không đổi." }
            ],
            answer: "A",
            explanation: "Chuyển động thẳng biến đổi đều có vectơ gia tốc không đổi theo thời gian."
          },
          {
            id: "hk1_d1_p1_15", number: 15,
            text: "Khi nói về quán tính và mức quán tính của một vật, phát biểu nào sau đây đúng?",
            options: [
              { key: "A", text: "Định luật III Newton gọi là định luật quán tính." },
              { key: "B", text: "Tính chất bảo toàn trạng thái đứng yên hay chuyển động của vật gọi là quán tính của vật." },
              { key: "C", text: "Khối lượng của vật càng lớn thì mức quán tính của vật càng nhỏ." },
              { key: "D", text: "Mức quán tính của vật phụ thuộc lực tác dụng vào vật." }
            ],
            answer: "B",
            explanation: "Quán tính là tính chất bảo toàn trạng thái đứng yên hay chuyển động thẳng đều của vật. Khối lượng đặc trưng cho mức quán tính."
          },
          {
            id: "hk1_d1_p1_16", number: 16,
            text: "Cho các đồ thị độ dịch chuyển – thời gian, vận tốc – thời gian dưới đây. Những đồ thị nào dưới đây mô tả một vật chuyển động thẳng đều?",
            image: "figures/hk1/de01_p1_c16.png",
            options: [
              { key: "A", text: "II và III." },
              { key: "B", text: "II và IV." },
              { key: "C", text: "I và III." },
              { key: "D", text: "I và IV." }
            ],
            answer: "D",
            explanation: "Chuyển động thẳng đều có đồ thị $d - t$ là đường thẳng xiên góc (hình I) và đồ thị $v - t$ là đường thẳng song song trục thời gian $Ot$ (hình IV)."
          },
          {
            id: "hk1_d1_p1_17", number: 17,
            text: "Một xe ô tô có khối lượng $1{,}2\\text{ tấn}$ đi được quãng đường $96\\text{ m}$ từ khi bắt đầu chuyển động thẳng chậm dần đều đến khi dừng lại. Trong quá trình nói trên, quãng đường xe đi được trong giây đầu tiên gấp $15$ lần quãng đường xe đi được trong giây cuối cùng. Độ lớn của hợp lực tác dụng vào xe ô tô trong quá trình chuyển động thẳng chậm dần đều này bằng",
            options: [
              { key: "A", text: "$4900\\text{ N}$." },
              { key: "B", text: "$1600\\text{ N}$." },
              { key: "C", text: "$3600\\text{ N}$." },
              { key: "D", text: "$2500\\text{ N}$." }
            ],
            answer: "C",
            explanation: "Gọi $t$ là tổng thời gian chuyển động và $a$ là độ lớn gia tốc ($v_0 = at$).<br>Quãng đường giây cuối: $s_{\\text{cuối}} = \\dfrac{1}{2}a\\cdot 1^2 = 0{,}5a$.<br>Quãng đường giây đầu: $s_{\\text{đầu}} = v_0\\cdot 1 - 0{,}5a = a(t - 0{,}5)$.<br>Theo đề: $\\dfrac{s_{\\text{đầu}}}{s_{\\text{cuối}}} = 2t - 1 = 15 \\Rightarrow t = 8\\text{ s}$.<br>Ta có $s = \\dfrac{1}{2}at^2 \\Rightarrow 96 = 32a \\Rightarrow a = 3\\text{ m/s}^2$.<br>Hợp lực: $F = ma = 1200 \\cdot 3 = 3600\\text{ N}$."
          },
          {
            id: "hk1_d1_p1_18", number: 18,
            text: "Một thùng hàng được băng tải kéo chuyển động lên cao như ảnh bên. Lực tác dụng vào thùng hàng để giữ cho nó không bị trượt trên băng tải là",
            image: "figures/hk1/de01_p1_c18.png",
            options: [
              { key: "A", text: "lực ma sát lăn." },
              { key: "B", text: "trọng lực." },
              { key: "C", text: "lực ma sát nghỉ." },
              { key: "D", text: "lực ma sát trượt." }
            ],
            answer: "C",
            explanation: "Thùng hàng đứng yên so với mặt băng tải nghiêng nhờ <strong>lực ma sát nghỉ</strong> hướng lên dọc theo băng tải."
          }
        ]
      },
      {
        id: "part2",
        title: "Phần II. Câu trắc nghiệm đúng sai",
        description: "Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng hoặc Sai.",
        type: "tf",
        questions: [
          {
            id: "hk1_d1_p2_1", number: 1,
            text: "Đứt gãy đá là hiện tượng đá bị tách ra và các mặt đối diện trượt đối với nhau phân chia thành lớp đá $A$ và lớp đá $B$. Trước khi lớp đá ở trên mặt trước trượt xuống sang phải, hai điểm $A, B$ trùng nhau. Độ dịch chuyển toàn phần $\\overrightarrow{AB}$ nằm dọc theo mặt phẳng đứt. Biết rằng $AD = 17{,}0\\text{ m}$ và $AC = 22{,}0\\text{ m}$.",
            image: "figures/hk1/de01_p2_c1.png",
            statements: [
              { key: "a", text: "Độ cao lớp đá $B$ thấp hơn so với lớp đá $A$.", answer: true, explanation: "<strong>Đúng.</strong> Lớp đá $B$ trượt xuống dọc theo mặt phẳng đứt nên có độ cao thấp hơn lớp đá $A$." },
              { key: "b", text: "Độ dịch chuyển toàn phần $\\overrightarrow{AB}$ có độ lớn là $39{,}0\\text{ m}$.", answer: false, explanation: "<strong>Sai.</strong> Vì $AD \\perp AC$ trên mặt phẳng đứt nên $AB = \\sqrt{AD^2 + AC^2} = \\sqrt{17^2 + 22^2} = \\sqrt{773} \\approx 27{,}8\\text{ m}$." },
              { key: "c", text: "Độ dịch chuyển toàn phần $\\overrightarrow{AB}$ lệch so với mặt trên của tấm đá $A$ là $73{,}5^\\circ$.", answer: false, explanation: "<strong>Sai.</strong> Góc giữa $\\overrightarrow{AB}$ và cạnh $AC$ (nằm trên mặt trên tấm đá) là $\\arctan\\dfrac{17}{22} \\approx 37{,}7^\\circ$ (góc với phương ngang là $\\arcsin\\dfrac{17\\sin 52^\\circ}{27{,}8} \\approx 28{,}8^\\circ$)." },
              { key: "d", text: "Nếu mặt phẳng đứt nghiêng $52^\\circ$ so với mặt phẳng ngang thì điểm $B$ dịch chuyển xuống theo phương thẳng đứng một đoạn $10{,}5\\text{ m}$.", answer: false, explanation: "<strong>Sai.</strong> Độ dịch chuyển theo phương thẳng đứng là $\\Delta z = AD\\sin 52^\\circ = 17{,}0\\cdot\\sin 52^\\circ \\approx 13{,}4\\text{ m}$ (còn $17\\cos 52^\\circ \\approx 10{,}5\\text{ m}$ là độ dịch chuyển theo phương ngang)." }
            ]
          },
          {
            id: "hk1_d1_p2_2", number: 2,
            text: "Pickleball là một môn thể thao đang ngày càng được phổ biến tại Việt Nam. Sân Pickleball có kích thước tiêu chuẩn như hình vẽ bên với $AB = 6{,}1\\text{ m}$; $BC = 13{,}41\\text{ m}$; $BM = 4{,}57\\text{ m}$; $ME = 2{,}13\\text{ m}$. Khi chơi Pickleball:",
            image: "figures/hk1/de01_p2_c2.png",
            statements: [
              { key: "a", text: "Nếu bỏ qua lực cản của không khí, gia tốc của quả bóng tại điểm cao nhất của quỹ đạo bằng gia tốc rơi tự do tại sân bóng.", answer: true, explanation: "<strong>Đúng.</strong> Khi bỏ qua sức cản không khí, quả bóng chỉ chịu tác dụng của trọng lực nên gia tốc tại mọi điểm trên quỹ đạo (kể cả điểm cao nhất) đều bằng $\\vec{g}$." },
              { key: "b", text: "Độ lớn của lực do vợt tác dụng vào bóng bằng độ lớn của lực do bóng tác dụng vào vợt.", answer: true, explanation: "<strong>Đúng.</strong> Theo định luật III Newton, hai lực tương tác giữa vợt và bóng luôn có độ lớn bằng nhau." },
              { key: "c", text: "Chuyển động của quả bóng luôn là chuyển động thẳng.", answer: false, explanation: "<strong>Sai.</strong> Quả bóng bay trong trọng trường có quỹ đạo cong (nhánh parabol)." },
              { key: "d", text: "Điểm $G$ trên mặt sân thỏa mãn $GB = 4{,}5\\text{ m}$. Người chơi 1 thực hiện giao bóng, bóng rời mặt vợt tại vị trí ngay thẳng phía trên đầu điểm $G$ và ở độ cao $80\\text{ cm}$ so với $G$, sau đó bóng chạm trúng điểm $C$. Gọi $d$ là độ dịch chuyển của bóng tính từ lúc bắt đầu rời vợt đến khi bóng chạm điểm $C$ ($d$ tính bằng mét). Giá trị làm tròn của $d$ đến chữ số hàng phần trăm là $14{,}15\\text{ m}$.", answer: false, explanation: "<strong>Sai.</strong> Ta có $GC^2 = GB^2 + BC^2 = 4{,}5^2 + 13{,}41^2 = 200{,}0781\\text{ m}^2$. Tính cả độ cao $h = 0{,}8\\text{ m}$: $d = \\sqrt{GC^2 + h^2} = \\sqrt{200{,}0781 + 0{,}64} = \\sqrt{200{,}7181} \\approx 14{,}17\\text{ m}$." }
            ]
          },
          {
            id: "hk1_d1_p2_3", number: 3,
            text: "Từ độ cao $h$ trên mặt phẳng nghiêng, thả nhẹ một viên bi nhỏ có khối lượng $m$ như hình vẽ. Bỏ qua lực cản của không khí và ma sát trên mặt phẳng nghiêng, lấy gia tốc rơi tự do là $10\\text{ m/s}^2$.",
            image: "figures/hk1/de01_p2_c3.png",
            statements: [
              { key: "a", text: "Chuyển động của viên bi trên mặt phẳng nghiêng là chuyển động thẳng đều.", answer: false, explanation: "<strong>Sai.</strong> Trên mặt phẳng nghiêng không ma sát, viên bi chuyển động thẳng <strong>nhanh dần đều</strong> với gia tốc $a = g\\sin\\alpha$." },
              { key: "b", text: "Trong trường hợp lý tưởng, mặt phẳng ngang hoàn toàn không có ma sát, viên bi sẽ chuyển động thẳng đều.", answer: true, explanation: "<strong>Đúng.</strong> Khi không có ma sát, hợp lực theo phương ngang bằng $0$ nên theo định luật I Newton viên bi chuyển động thẳng đều." },
              { key: "c", text: "Nếu viên bi dừng lại ở $B$ thì chứng tỏ có lực ma sát của mặt phẳng ngang tác dụng lên viên bi.", answer: true, explanation: "<strong>Đúng.</strong> Lực ma sát ngược chiều chuyển động làm viên bi chuyển động chậm dần và dừng lại ở $B$." },
              { key: "d", text: "Tốc độ của viên bi tại điểm $A$ càng lớn khi khối lượng viên bi càng lớn.", answer: false, explanation: "<strong>Sai.</strong> Tốc độ tại chân dốc $v_A = \\sqrt{2gh}$ không phụ thuộc vào khối lượng $m$ của viên bi." }
            ]
          },
          {
            id: "hk1_d1_p2_4", number: 4,
            text: "Một khối gỗ có khối lượng $m$ hình hộp chữ nhật có độ nhẵn của các mặt giống nhau đang trượt đều trên mặt phẳng nằm ngang dưới tác dụng của lực $\\vec{F}$ có phương nằm ngang.",
            statements: [
              { key: "a", text: "Độ lớn của lực ma sát trượt do sàn tác dụng lên gỗ bằng $F$.", answer: true, explanation: "<strong>Đúng.</strong> Vì khối gỗ trượt đều nên hợp lực theo phương ngang bằng $0 \\Rightarrow F_{\\text{mst}} = F$." },
              { key: "b", text: "Nếu lật khối gỗ để thay đổi diện tích mặt tiếp xúc giữa nó với mặt sàn thì độ lớn lực ma sát trượt thay đổi.", answer: false, explanation: "<strong>Sai.</strong> Lực ma sát trượt $F_{\\text{mst}} = \\mu N$ không phụ thuộc vào diện tích mặt tiếp xúc." },
              { key: "c", text: "Nếu chồng lên trên khối gỗ đó một vật có khối lượng $m$, vẫn giữ nguyên lực kéo $\\vec{F}$ như trên thì hệ số ma sát giữa vật và mặt sàn tăng gấp đôi.", answer: false, explanation: "<strong>Sai.</strong> Hệ số ma sát trượt $\\mu$ chỉ phụ thuộc vật liệu và tình trạng hai bề mặt, không phụ thuộc khối lượng hay áp lực." },
              { key: "d", text: "Nếu chồng lên trên khối gỗ đó một vật có khối lượng $m$, vẫn giữ nguyên lực kéo $\\vec{F}$ như trên thì khối gỗ sẽ chuyển động thẳng chậm dần đều với gia tốc có độ lớn bằng $\\dfrac{F}{m}$.", answer: false, explanation: "<strong>Sai.</strong> Tổng khối lượng hệ là $2m$, lực ma sát mới $F'_{\\text{mst}} = \\mu(2mg) = 2F$. Gia tốc chậm dần có độ lớn $a = \\dfrac{2F - F}{2m} = \\dfrac{F}{2m}$." }
            ]
          }
        ]
      },
      {
        id: "part3",
        title: "Phần III. Câu trắc nghiệm trả lời ngắn",
        description: "Thí sinh trả lời từ câu 1 đến câu 6 (không làm tròn kết quả các phép tính trung gian; 0,25 điểm/câu).",
        type: "short",
        questions: [
          {
            id: "hk1_d1_p3_1", number: 1,
            text: "Một ô tô có khối lượng $1964\\text{ kg}$ (đã gồm cả khối lượng của người lái xe). Khi ô tô không chở theo hàng hóa thì nó khởi hành với gia tốc $0{,}3\\text{ m/s}^2$. Khi ô tô đó chở hàng hóa có khối lượng $m$ thì nó khởi hành với gia tốc $0{,}25\\text{ m/s}^2$. Biết rằng, độ lớn của hợp lực tác dụng vào ô tô khi khởi hành trong hai trường hợp bằng nhau. Khối lượng $m$ của hàng hóa bằng bao nhiêu $\\text{kg}$ (làm tròn kết quả đến chữ số hàng đơn vị)?",
            answer: "393",
            acceptedAnswers: ["393"],
            unit: "kg",
            explanation: "Vì hợp lực như nhau: $M a_1 = (M + m) a_2 \\Rightarrow 1964 \\cdot 0{,}3 = (1964 + m) \\cdot 0{,}25 \\Rightarrow 1964 + m = 2356{,}8 \\Rightarrow m = 392{,}8 \\approx 393\\text{ kg}$."
          },
          {
            id: "hk1_d1_p3_2", number: 2,
            text: "Báo săn Cheetah có thể chạy nước rút với tốc độ lên tới $120\\text{ km/h}$. Một con báo Cheetah tăng tốc từ $0$ đến $95\\text{ km/h}$ trong thời gian $3\\text{ giây}$. Nếu coi giai đoạn tăng tốc này là chuyển động nhanh dần đều thì gia tốc của con báo có độ lớn bằng bao nhiêu $\\text{m/s}^2$ (làm tròn kết quả đến chữ số hàng phần chục)?",
            answer: "8,8",
            acceptedAnswers: ["8,8", "8.8"],
            unit: "m/s²",
            explanation: "Đổi $v = 95\\text{ km/h} = \\dfrac{95}{3{,}6}\\text{ m/s}$. Gia tốc: $a = \\dfrac{v - 0}{t} = \\dfrac{95}{3{,}6 \\cdot 3} \\approx 8{,}80 \\approx 8{,}8\\text{ m/s}^2$."
          },
          {
            id: "hk1_d1_p3_3", number: 3,
            text: "Cho đồ thị độ dịch chuyển – thời gian của một chiếc xe chuyển động thẳng (<em>Lưu ý: tài liệu PDF gốc bị in nhầm hình minh họa mặt phẳng nghiêng thay cho đồ thị $d-t$; giả sử xe chạy thẳng đều với vận tốc $50\\text{ km/h}$ từ gốc tọa độ</em>). Tính độ dịch chuyển của xe tại thời điểm $1{,}4\\text{ h}$ theo đơn vị $\\text{km}$ (làm tròn kết quả đến chữ số hàng đơn vị)?",
            answer: "70",
            acceptedAnswers: ["70"],
            unit: "km",
            explanation: "<strong>Lưu ý về đề gốc:</strong> Trang 8 của tài liệu PDF gốc in nhầm hình mặt phẳng nghiêng của Phần II Câu 3 vào vị trí đồ thị $d-t$ của câu này. Với giả thiết minh họa $v = 50\\text{ km/h}$: $d = v\\cdot t = 50 \\cdot 1{,}4 = 70\\text{ km}$."
          },
          {
            id: "hk1_d1_p3_4", number: 4,
            text: "Một cái thước có chiều dài $\\ell = 75\\text{ cm}$ được treo cân bằng bởi một sợi dây như hình vẽ bên. Tại điểm $S$ cách mép dưới của thước một khoảng $h$, bố trí một cổng quang điện nối với đồng hồ đo thời gian hiện số. Đặt đồng hồ ở chế độ đo thời gian vật chắn cổng quang điện. Đốt dây để thước rơi qua khe của cổng quang điện. Kết quả cho thấy đồng hồ hiện $0{,}2\\text{ s}$. Bỏ qua lực cản của không khí, lấy $g = 10\\text{ m/s}^2$. Giá trị của $h$ bằng bao nhiêu mét (làm tròn kết quả đến chữ số hàng phần trăm)?",
            image: "figures/hk1/de01_p3_c4.png",
            answer: "0,38",
            acceptedAnswers: ["0,38", "0.38"],
            unit: "m",
            explanation: "Gọi $v_1$ là vận tốc mép dưới thước khi vừa tới $S$. Trong $\\Delta t = 0{,}2\\text{ s}$, thước đi được $\\ell = 0{,}75\\text{ m}$:<br>$$\\ell = v_1\\Delta t + \\frac{1}{2}g(\\Delta t)^2 \\Rightarrow 0{,}75 = 0{,}2v_1 + 5(0{,}04) \\Rightarrow v_1 = 2{,}75\\text{ m/s}$$<br>Suy ra $h = \\dfrac{v_1^2}{2g} = \\dfrac{2{,}75^2}{20} = 0{,}378125 \\approx 0{,}38\\text{ m}$."
          },
          {
            id: "hk1_d1_p3_5", number: 5,
            text: "Trong một trận đấu bóng chuyền, một vận động viên bật nhảy để đập giao bóng. Bóng rời tay và hướng theo phương ngang với tốc độ $v_0 = 20\\text{ m/s}$ ở độ cao $h = 3{,}53\\text{ m}$ so với mặt sân. Biết rằng mép trên của lưới cao $2{,}43\\text{ m}$ so với mặt sân và bóng vừa qua sát mép trên của lưới. Bỏ qua lực cản của không khí, lấy $g = 10\\text{ m/s}^2$. Tại thời điểm quả bóng rời tay đập thì nó cách mép lưới tính theo phương ngang một khoảng bằng bao nhiêu mét (làm tròn kết quả đến chữ số hàng phần trăm)?",
            image: "figures/hk1/de01_p3_c5.png",
            answer: "9,38",
            acceptedAnswers: ["9,38", "9.38"],
            unit: "m",
            explanation: "Độ giảm độ cao của bóng khi tới lưới: $\\Delta h = 3{,}53 - 2{,}43 = 1{,}10\\text{ m}$.<br>Thời gian bay tới lưới: $t = \\sqrt{\\dfrac{2\\Delta h}{g}} = \\sqrt{\\dfrac{2{,}2}{10}} = \\sqrt{0{,}22}\\text{ s}$.<br>Khoảng cách ngang: $x = v_0 t = 20\\sqrt{0{,}22} \\approx 9{,}38\\text{ m}$."
          },
          {
            id: "hk1_d1_p3_6", number: 6,
            text: "Một vật có khối lượng $50\\text{ kg}$ được kéo lên thẳng đứng bằng một sợi dây nhẹ, không dãn. Bỏ qua lực cản của không khí, lấy $g = 9{,}8\\text{ m/s}^2$. Trong giai đoạn vật đi lên đều, độ lớn lực căng của dây tác dụng vào vật bằng bao nhiêu $\\text{N}$ (làm tròn kết quả đến chữ số hàng đơn vị)?",
            answer: "490",
            acceptedAnswers: ["490"],
            unit: "N",
            explanation: "Vật đi lên đều nên hợp lực bằng $0$: $T = P = mg = 50 \\cdot 9{,}8 = 490\\text{ N}$."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // ĐỀ 02
  // =========================================================================
  {
    id: "vatli10_hk1_de02",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    category: "luyende",
    title: "Đề 02 – Ôn thi Cuối học kì I Vật lí 10",
    subtitle: "Bộ 10 đề trúng tủ cuối học kì I – Mapstudy VNA (18 TN + 4 Đ/S + 6 TLN)",
    durationMinutes: 45,
    mockIds: null,
    theory: PHYSICS_HK1_THEORY,
    parts: [
      {
        id: "part1",
        title: "Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
        description: "Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu thí sinh chỉ chọn một phương án (0,25 điểm/câu).",
        type: "mcq",
        questions: [
          {
            id: "hk1_d2_p1_1", number: 1,
            text: "Khi sử dụng thiết bị thí nghiệm Vật lí, việc đọc và nhận biết các ký hiệu, thông số trên thiết bị có vai trò gì?",
            options: [
              { key: "A", text: "Để biết thiết bị được sản xuất ở đâu." },
              { key: "B", text: "Để biết giá của thiết bị bao nhiêu tiền." },
              { key: "C", text: "Để kiểm tra giá trị của thiết bị thí nghiệm." },
              { key: "D", text: "Để đảm bảo sử dụng thiết bị đúng cách và an toàn." }
            ],
            answer: "D",
            explanation: "Đọc ký hiệu và thông số kỹ thuật giúp sử dụng thiết bị đúng giới hạn đo, đúng cách và đảm bảo an toàn."
          },
          {
            id: "hk1_d2_p1_2", number: 2,
            text: "Đại lượng đặc trưng cho mức quán tính của một vật là",
            options: [
              { key: "A", text: "khối lượng." },
              { key: "B", text: "trọng lượng." },
              { key: "C", text: "lực." },
              { key: "D", text: "vận tốc." }
            ],
            answer: "A",
            explanation: "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật."
          },
          {
            id: "hk1_d2_p1_3", number: 3,
            text: "Trong các phép đo tốc độ dưới đây, phép đo tốc độ nào là phép đo trực tiếp?",
            options: [
              { key: "A", text: "Đo tốc độ bằng điện thoại bấm giây và thước đo." },
              { key: "B", text: "Đo tốc độ bằng đồng hồ bấm giây và thước đo." },
              { key: "C", text: "Đo tốc độ bằng súng bắn tốc độ." },
              { key: "D", text: "Đo tốc độ bằng cổng quang điện kết hợp đồng hồ đo thời gian hiện số và thước đo." }
            ],
            answer: "C",
            explanation: "Súng bắn tốc độ cho đọc trực tiếp giá trị tốc độ trên màn hình nên là phép đo trực tiếp."
          },
          {
            id: "hk1_d2_p1_4", number: 4,
            text: "Hoạt động y tế nào dưới đây <strong>không</strong> sử dụng các thành tựu của Vật lí?",
            options: [
              { key: "A", text: "Lấy thuốc theo đơn." },
              { key: "B", text: "Xạ trị." },
              { key: "C", text: "Chụp X-quang." },
              { key: "D", text: "Chữa tật khúc xạ của mắt bằng laser." }
            ],
            answer: "A",
            explanation: "Xạ trị, chụp X-quang và phẫu thuật laser đều ứng dụng trực tiếp vật lí bức xạ và quang học; lấy thuốc theo đơn là hoạt động dược."
          },
          {
            id: "hk1_d2_p1_5", number: 5,
            text: "Một vật chuyển động thẳng biến đổi đều với vận tốc ban đầu $v_0$ và gia tốc $a$. Công thức xác định độ dịch chuyển của vật tại thời điểm $t$ là",
            options: [
              { key: "A", text: "$d = at^2 + v_0 t$." },
              { key: "B", text: "$d = \\dfrac{1}{2}at^2 + v_0 t$." },
              { key: "C", text: "$d = \\dfrac{1}{2}a^2 t + v_0 t$." },
              { key: "D", text: "$d = \\dfrac{1}{2}at + v_0 t$." }
            ],
            answer: "B",
            explanation: "Công thức độ dịch chuyển của chuyển động thẳng biến đổi đều: $d = v_0 t + \\dfrac{1}{2}at^2$."
          },
          {
            id: "hk1_d2_p1_6", number: 6,
            text: "Phát biểu nào sau đây <strong>không đúng</strong> về định luật III Newton?",
            options: [
              { key: "A", text: "Lực tác dụng và phản lực đặt vào hai vật khác nhau." },
              { key: "B", text: "Lực tác dụng và phản lực là hai lực trực đối." },
              { key: "C", text: "Khi vật A tác dụng lên vật B một lực thì vật B cũng tác dụng lại vật A một phản lực." },
              { key: "D", text: "Lực tác dụng và phản lực làm thành một cặp lực cân bằng." }
            ],
            answer: "D",
            explanation: "Lực và phản lực đặt vào hai vật khác nhau nên <strong>không</strong> phải cặp lực cân bằng."
          },
          {
            id: "hk1_d2_p1_7", number: 7,
            text: "Phát biểu nào sau đây <strong>không đúng</strong>?",
            options: [
              { key: "A", text: "Các đại lượng vật lí luôn có thể đo trực tiếp." },
              { key: "B", text: "Phép đo trực tiếp là phép so sánh trực tiếp qua dụng cụ đo." },
              { key: "C", text: "Phép đo gián tiếp là phép đo thông qua từ hai phép đo trực tiếp trở lên." },
              { key: "D", text: "Phép đo gián tiếp thông qua một công thức liên hệ với các đại lượng đo trực tiếp." }
            ],
            answer: "A",
            explanation: "Nhiều đại lượng vật lí không thể đo trực tiếp mà phải đo gián tiếp qua công thức liên hệ (ví dụ gia tốc rơi tự do $g$)."
          },
          {
            id: "hk1_d2_p1_8", number: 8,
            text: "Một quả bóng đặt trên mặt bàn được truyền một vận tốc theo phương nằm ngang. Bỏ qua sức cản của không khí. Hình nào dưới đây mô tả đúng quỹ đạo của quả bóng khi rời khỏi mặt bàn?",
            image: "figures/hk1/de02_p1_c8.png",
            options: [
              { key: "A", text: "Hình B." },
              { key: "B", text: "Hình C." },
              { key: "C", text: "Hình A." },
              { key: "D", text: "Hình D." }
            ],
            answer: "A",
            explanation: "Quả bóng chuyển động ném ngang có quỹ đạo là một nhánh parabol có đỉnh tại mép bàn (Hình B → chọn phương án <strong>A</strong>)."
          },
          {
            id: "hk1_d2_p1_9", number: 9,
            text: "Gia tốc là một đại lượng",
            options: [
              { key: "A", text: "đại số, đặc trưng cho sự biến thiên nhanh hay chậm của chuyển động." },
              { key: "B", text: "vectơ, đặc trưng cho sự biến thiên nhanh hay chậm của chuyển động." },
              { key: "C", text: "vectơ, đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc." },
              { key: "D", text: "đại số, đặc trưng cho tính không đổi của vận tốc." }
            ],
            answer: "C",
            explanation: "Gia tốc $\\vec{a} = \\dfrac{\\Delta\\vec{v}}{\\Delta t}$ là đại lượng vectơ, đặc trưng cho độ nhanh hay chậm của sự biến thiên vận tốc."
          },
          {
            id: "hk1_d2_p1_10", number: 10,
            text: "Tốc độ là đại lượng đặc trưng cho",
            options: [
              { key: "A", text: "sự thay đổi vị trí của vật trong không gian." },
              { key: "B", text: "tính chất nhanh, chậm của chuyển động." },
              { key: "C", text: "sự thay đổi hướng của chuyển động." },
              { key: "D", text: "quỹ đạo chuyển động của vật." }
            ],
            answer: "B",
            explanation: "Tốc độ cho biết sự nhanh hay chậm của chuyển động."
          },
          {
            id: "hk1_d2_p1_11", number: 11,
            text: "Trong một bài thực hành, gia tốc rơi tự do được tính theo công thức $g = \\dfrac{2s}{t^2}$. Để đo gia tốc rơi tự do trong phòng thí nghiệm, ta cần",
            options: [
              { key: "A", text: "máy bắn tốc độ." },
              { key: "B", text: "đồng hồ đo thời gian." },
              { key: "C", text: "thước đo quãng đường." },
              { key: "D", text: "đo thời gian và quãng đường chuyển động của vật." }
            ],
            answer: "D",
            explanation: "Từ $g = \\dfrac{2s}{t^2}$, cần đo cả quãng đường rơi $s$ và thời gian rơi $t$."
          },
          {
            id: "hk1_d2_p1_12", number: 12,
            text: "Phát biểu nào sau đây là <strong>đúng</strong>?",
            options: [
              { key: "A", text: "Hệ quy chiếu chuyển động là hệ quy chiếu gắn với vật làm mốc đứng yên so với Trái Đất." },
              { key: "B", text: "Hệ quy chiếu chuyển động là hệ quy chiếu gắn với bất kì vật nào cũng được." },
              { key: "C", text: "Hệ quy chiếu đứng yên là hệ quy chiếu gắn với vật làm mốc đứng yên so với Trái Đất." },
              { key: "D", text: "Hệ quy chiếu đứng yên là hệ quy chiếu gắn với vật làm mốc chuyển động so với Trái Đất." }
            ],
            answer: "C",
            explanation: "Theo quy ước phổ thông, hệ quy chiếu đứng yên gắn với vật mốc đứng yên so với Trái Đất."
          },
          {
            id: "hk1_d2_p1_13", number: 13,
            text: "Trong một tai nạn giao thông, một xe tải có khối lượng $m_1$ va chạm vào một ô tô có khối lượng $m_2 < m_1$ đang chạy ngược chiều. Lực của ô tô tác dụng lên xe tải có độ lớn là $F_1$. Lực của xe tải tác dụng lên ô tô có độ lớn là $F_2$. Gia tốc của xe tải và ô tô sau va chạm có độ lớn lần lượt là $a_1$ và $a_2$. Kết luận nào sau đây <strong>đúng</strong>?",
            options: [
              { key: "A", text: "$a_1 < a_2$." },
              { key: "B", text: "$F_1 < F_2$." },
              { key: "C", text: "$a_1 > a_2$." },
              { key: "D", text: "$F_1 > F_2$." }
            ],
            answer: "A",
            explanation: "Theo định luật III Newton: $F_1 = F_2 = F$. Vì $m_1 > m_2$ nên $a_1 = \\dfrac{F}{m_1} < \\dfrac{F}{m_2} = a_2$."
          },
          {
            id: "hk1_d2_p1_14", number: 14,
            text: "Một dòng sông có chiều rộng là $60\\text{ m}$, nước chảy với vận tốc $1\\text{ m/s}$ so với bờ. Một người lái đò chèo một chiếc thuyền đi trên sông với vận tốc $3\\text{ m/s}$. Vận tốc của thuyền đối với bờ khi thuyền đi ngược chiều dòng nước là",
            options: [
              { key: "A", text: "$5\\text{ m/s}$." },
              { key: "B", text: "$2\\text{ m/s}$." },
              { key: "C", text: "$4\\text{ m/s}$." },
              { key: "D", text: "$3{,}2\\text{ m/s}$." }
            ],
            answer: "B",
            explanation: "Khi đi ngược dòng: $v = v_{12} - v_{23} = 3 - 1 = 2\\text{ m/s}$."
          },
          {
            id: "hk1_d2_p1_15", number: 15,
            text: "Một vật chuyển động thẳng có phương trình vận tốc là $v = -2 + 3t\\text{ (m/s)}$. Chuyển động của vật là chuyển động",
            options: [
              { key: "A", text: "lúc nhanh, lúc chậm." },
              { key: "B", text: "chậm dần đều." },
              { key: "C", text: "nhanh dần đều." },
              { key: "D", text: "thẳng đều." }
            ],
            answer: "A",
            explanation: "Từ $t = 0$ đến $t = \\dfrac{2}{3}\\text{ s}$: $v < 0, a = 3 > 0$ nên vật chuyển động chậm dần đều; sau $t = \\dfrac{2}{3}\\text{ s}$: $v > 0, a > 0$ nên vật chuyển động nhanh dần đều."
          },
          {
            id: "hk1_d2_p1_16", number: 16,
            text: "Một lực không đổi tác dụng vào một vật có khối lượng $5\\text{ kg}$ làm vận tốc của nó tăng dần từ $2\\text{ m/s}$ đến $8\\text{ m/s}$ trong $3\\text{ s}$. Độ lớn của lực tác dụng vào vật là",
            options: [
              { key: "A", text: "$2\\text{ N}$." },
              { key: "B", text: "$50\\text{ N}$." },
              { key: "C", text: "$5\\text{ N}$." },
              { key: "D", text: "$10\\text{ N}$." }
            ],
            answer: "D",
            explanation: "$a = \\dfrac{8 - 2}{3} = 2\\text{ m/s}^2 \\Rightarrow F = ma = 5 \\cdot 2 = 10\\text{ N}$."
          },
          {
            id: "hk1_d2_p1_17", number: 17,
            text: "Một vật được ném ngang với vận tốc ban đầu $v_0$ từ một độ cao nhất định $h$ so với mặt đất. Bỏ qua sức cản của không khí. Thời gian vật chuyển động trong không khí cho đến khi chạm đất phụ thuộc vào yếu tố nào sau đây?",
            options: [
              { key: "A", text: "Độ cao ban đầu $h$." },
              { key: "B", text: "Vận tốc ban đầu $v_0$." },
              { key: "C", text: "Cả vận tốc ban đầu $v_0$ và độ cao $h$." },
              { key: "D", text: "Không phụ thuộc vào vận tốc ban đầu $v_0$." }
            ],
            answer: "A",
            explanation: "Công thức $t = \\sqrt{\\dfrac{2h}{g}}$ cho thấy thời gian rơi chỉ phụ thuộc vào độ cao ban đầu $h$ (và $g$), không phụ thuộc $v_0$."
          },
          {
            id: "hk1_d2_p1_18", number: 18,
            text: "Một người tập thể dục chạy trên một đường thẳng. Lúc đầu người đó chạy với tốc độ $4\\text{ m/s}$ trong thời gian $4\\text{ phút}$. Sau đó người ấy giảm tốc độ còn $3\\text{ m/s}$ trong thời gian $6\\text{ phút}$. Tốc độ trung bình của người đó trong toàn bộ thời gian chạy là",
            options: [
              { key: "A", text: "$3{,}4\\text{ m/s}$." },
              { key: "B", text: "$2{,}5\\text{ m/s}$." },
              { key: "C", text: "$2{,}4\\text{ m/s}$." },
              { key: "D", text: "$3{,}5\\text{ m/s}$." }
            ],
            answer: "A",
            explanation: "$v_{\\text{tb}} = \\dfrac{4 \\cdot (4\\cdot 60) + 3 \\cdot (6\\cdot 60)}{10\\cdot 60} = \\dfrac{16 + 18}{10} = 3{,}4\\text{ m/s}$."
          }
        ]
      },
      {
        id: "part2",
        title: "Phần II. Câu trắc nghiệm đúng sai",
        description: "Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng hoặc Sai.",
        type: "tf",
        questions: [
          {
            id: "hk1_d2_p2_1", number: 1,
            text: "Cho đồ thị độ dịch chuyển – thời gian của hai ô tô chuyển động thẳng đều như hình bên.",
            image: "figures/hk1/de02_p2_c1.png",
            statements: [
              { key: "a", text: "Hai xe chuyển động ngược chiều nhau.", answer: true, explanation: "<strong>Đúng.</strong> Đồ thị xe (1) đi xuống ($v_1 < 0$) còn đồ thị xe (2) đi lên ($v_2 > 0$)." },
              { key: "b", text: "Xe (2) xuất phát cùng một lúc với xe (1).", answer: false, explanation: "<strong>Sai.</strong> Xe (1) xuất phát lúc $t = 0$, còn xe (2) xuất phát muộn hơn lúc $t = 0{,}5\\text{ h}$." },
              { key: "c", text: "Hai xe gặp nhau khi xe (1) đi được quãng đường $20\\text{ km}$.", answer: false, explanation: "<strong>Sai.</strong> Hai xe gặp nhau tại vị trí $d = 20\\text{ km}$ lúc $t = 1\\text{ h}$; khi đó xe (1) đã đi từ $60\\text{ km}$ về $20\\text{ km}$ nên quãng đường là $40\\text{ km}$." },
              { key: "d", text: "Tổng độ lớn tốc độ của hai xe là $80\\text{ km/h}$.", answer: true, explanation: "<strong>Đúng.</strong> $|v_1| = \\dfrac{60}{1{,}5} = 40\\text{ km/h}$; $v_2 = \\dfrac{20}{1 - 0{,}5} = 40\\text{ km/h} \\Rightarrow |v_1| + |v_2| = 80\\text{ km/h}$." }
            ]
          },
          {
            id: "hk1_d2_p2_2", number: 2,
            text: "Một vật chuyển động thẳng chậm dần đều với vận tốc đầu $10\\text{ m/s}$, gia tốc có độ lớn bằng $2\\text{ m/s}^2$. Chọn chiều dương là chiều chuyển động của vật.",
            statements: [
              { key: "a", text: "Gia tốc và vận tốc của vật luôn trái dấu.", answer: true, explanation: "<strong>Đúng.</strong> Trong chuyển động thẳng chậm dần đều, $a$ và $v$ luôn trái dấu ($a\\cdot v < 0$)." },
              { key: "b", text: "Vận tốc của vật sau $2\\text{ s}$ là $4\\text{ m/s}$.", answer: false, explanation: "<strong>Sai.</strong> $v = v_0 + at = 10 - 2\\cdot 2 = 6\\text{ m/s}$." },
              { key: "c", text: "Quãng đường vật đi được cho tới khi dừng hẳn là $25\\text{ m}$.", answer: true, explanation: "<strong>Đúng.</strong> $s = \\dfrac{0 - v_0^2}{2a} = \\dfrac{-100}{-4} = 25\\text{ m}$." },
              { key: "d", text: "Quãng đường vật đi được trong $1\\text{ giây}$ cuối cùng trước khi dừng hẳn là $2\\text{ m}$.", answer: false, explanation: "<strong>Sai.</strong> Quãng đường trong giây cuối trước khi dừng hẳn: $s_{\\text{cuối}} = \\dfrac{1}{2}|a|\\cdot 1^2 = 1\\text{ m}$." }
            ]
          },
          {
            id: "hk1_d2_p2_3", number: 3,
            text: "Một viên đạn được bắn theo phương ngang với tốc độ đầu $41{,}0\\text{ m/s}$ từ một khẩu súng đại bác đứng yên trên đỉnh đồi. Viên đạn đáp xuống mặt đất nằm ngang cách đại bác $57\\text{ m}$ theo phương thẳng đứng như trong hình vẽ. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Chọn hệ quy chiếu với gốc $O$ tại vị trí đặt súng, trục $Ox$ hướng theo vận tốc ban đầu, trục $Oy$ thẳng đứng hướng xuống, gốc thời gian là lúc viên đạn bay ra khỏi súng.",
            image: "figures/hk1/de02_p2_c3.png",
            statements: [
              { key: "a", text: "Quỹ đạo chuyển động của viên đạn là một nhánh parabol.", answer: true, explanation: "<strong>Đúng.</strong> Chuyển động ném ngang bỏ qua sức cản không khí có quỹ đạo là một nhánh parabol." },
              { key: "b", text: "Phương trình quỹ đạo của viên đạn là $y = \\dfrac{g}{2v_0^2}x^2$.", answer: true, explanation: "<strong>Đúng.</strong> Từ $x = v_0 t$ và $y = \\dfrac{1}{2}gt^2$ khử $t$ được $y = \\dfrac{g}{2v_0^2}x^2$." },
              { key: "c", text: "Viên đạn đi được quãng đường xa nhất theo phương ngang là $138{,}4\\text{ m}$.", answer: true, explanation: "<strong>Đúng.</strong> $t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{114}{10}} \\approx 3{,}376\\text{ s} \\Rightarrow L = 41{,}0 \\cdot 3{,}376 \\approx 138{,}4\\text{ m}$." },
              { key: "d", text: "Tốc độ của viên đạn ngay trước khi chạm đất bằng $53{,}1\\text{ m/s}$.", answer: true, explanation: "<strong>Đúng.</strong> $v = \\sqrt{v_0^2 + 2gh} = \\sqrt{41^2 + 2\\cdot 10\\cdot 57} = \\sqrt{2821} \\approx 53{,}1\\text{ m/s}$." }
            ]
          },
          {
            id: "hk1_d2_p2_4", number: 4,
            text: "Khi chạy xe trên đường cao tốc, xe phải giữ khoảng cách an toàn với xe phía trước theo một trong hai quy tắc: <em>Quy tắc 1 (quy tắc 3 s tối thiểu)</em>: khoảng cách an toàn tối thiểu bằng quãng đường xe đi được trong $3\\text{ s}$; <em>Quy tắc 2 (quy tắc tương đương)</em>: khoảng cách an toàn tối thiểu (đơn vị $\\text{m}$) bằng tốc độ của xe (đơn vị $\\text{km/h}$).<br>Xét một xe ô tô đang chạy trên đường cao tốc nằm ngang với tốc độ $108\\text{ km/h}$ thì thấy sự cố phía trước nên giảm hẳn ga và thắng gấp. Thời gian từ lúc thấy sự cố đến lúc xe bắt đầu thắng lại là $1\\text{ s}$.",
            image: "figures/hk1/de02_p2_c4.png",
            statements: [
              { key: "a", text: "Quán tính của xe có thể khiến xe va chạm với xe phía trước nếu không giữ khoảng cách an toàn.", answer: true, explanation: "<strong>Đúng.</strong> Do quán tính, xe không thể dừng lại ngay lập tức khi phanh mà vẫn trượt thêm một đoạn đường." },
              { key: "b", text: "Khoảng cách an toàn theo quy tắc 2 là $108\\text{ m}$.", answer: true, explanation: "<strong>Đúng.</strong> Xe chạy $108\\text{ km/h}$ nên theo quy tắc 2 khoảng cách an toàn là $108\\text{ m}$." },
              { key: "c", text: "Khoảng cách an toàn tính theo quy tắc 1 là $90\\text{ m}$.", answer: true, explanation: "<strong>Đúng.</strong> Đổi $v = 108\\text{ km/h} = 30\\text{ m/s}$. Quãng đường đi trong $3\\text{ s}$ là $30\\cdot 3 = 90\\text{ m}$." },
              { key: "d", text: "Nếu khối lượng tổng cộng của xe và người là $1{,}5\\text{ tấn}$ thì lực hãm giúp xe dừng lại có độ lớn bằng $45000\\text{ N}$.", answer: false, explanation: "<strong>Sai.</strong> Trong $1\\text{ s}$ phản ứng xe đi $30\\text{ m}$. Nếu dừng trong $90\\text{ m}$ thì quãng đường hãm là $60\\text{ m} \\Rightarrow a = \\dfrac{30^2}{2\\cdot 60} = 7{,}5\\text{ m/s}^2 \\Rightarrow F = 1500\\cdot 7{,}5 = 11250\\text{ N}$ (theo $108\\text{ m}$ là $8654\\text{ N}$), không phải $45000\\text{ N}$." }
            ]
          }
        ]
      },
      {
        id: "part3",
        title: "Phần III. Câu trắc nghiệm trả lời ngắn",
        description: "Thí sinh trả lời từ câu 1 đến câu 6 (không làm tròn kết quả các phép tính trung gian; 0,25 điểm/câu).",
        type: "short",
        questions: [
          {
            id: "hk1_d2_p3_1", number: 1,
            text: "Trong một bài thực hành, gia tốc rơi tự do được tính theo công thức $g = \\dfrac{2s}{t^2}$. Biết phép đo quãng đường và thời gian có kết quả lần lượt là: $s = 40{,}00 \\pm 0{,}05\\text{ (cm)}$; $t = 0{,}287 \\pm 0{,}002\\text{ (s)}$. Gia tốc rơi tự do trung bình trong phép đo này bằng bao nhiêu $\\text{m/s}^2$ (làm tròn kết quả đến chữ số hàng phần trăm)?",
            answer: "9,71",
            acceptedAnswers: ["9,71", "9.71"],
            unit: "m/s²",
            explanation: "Đổi $\\bar{s} = 40{,}00\\text{ cm} = 0{,}40\\text{ m}$. Ta có $\\bar{g} = \\dfrac{2\\bar{s}}{\\bar{t}^2} = \\dfrac{2\\cdot 0{,}40}{0{,}287^2} \\approx 9{,}71\\text{ m/s}^2$."
          },
          {
            id: "hk1_d2_p3_2", number: 2,
            sharedContext: "<em>Sử dụng thông tin sau cho Câu 2 và Câu 3:</em> Để đo độ sâu của vực Mariana, tàu khảo sát dùng máy phát siêu âm phát thẳng đứng xuống biển. Sau $14{,}71\\text{ giây}$, máy thu nhận được tín hiệu phản xạ từ đáy biển. Biết tốc độ truyền siêu âm trong nước biển là $1500\\text{ m/s}$.",
            text: "Độ sâu của vực Mariana là bao nhiêu $\\text{km}$ (làm tròn kết quả đến chữ số hàng đơn vị)?",
            answer: "11",
            acceptedAnswers: ["11"],
            unit: "km",
            explanation: "Độ sâu vực Mariana: $h = \\dfrac{v\\cdot t}{2} = \\dfrac{1500 \\cdot 14{,}71}{2} = 11032{,}5\\text{ m} \\approx 11\\text{ km}$."
          },
          {
            id: "hk1_d2_p3_3", number: 3,
            text: "Giả sử tại khu vực này có một tàu bị nạn chìm xuống với vận tốc $0{,}5\\text{ m/s}$ thì sau bao lâu tàu chìm tới đáy biển (tính theo giờ và làm tròn kết quả đến chữ số hàng phần mười)?",
            answer: "6,1",
            acceptedAnswers: ["6,1", "6.1"],
            unit: "giờ",
            explanation: "Thời gian chìm: $t = \\dfrac{h}{v} = \\dfrac{11032{,}5}{0{,}5} = 22065\\text{ s} = \\dfrac{22065}{3600}\\text{ h} \\approx 6{,}1\\text{ giờ}$."
          },
          {
            id: "hk1_d2_p3_4", number: 4,
            text: "Một diễn viên đóng thế điều khiển chiếc mô tô nhảy khỏi vách đá cao $40\\text{ m}$. Xe máy phải rời khỏi vách đá với tốc độ bao nhiêu $\\text{m/s}$ để tiếp đất tại vị trí cách chân vách đá $90\\text{ m}$? Lấy $g = 9{,}8\\text{ m/s}^2$, bỏ qua sức cản không khí và xem chuyển động là ném ngang.",
            image: "figures/hk1/de02_p3_c4.png",
            answer: "31,5",
            acceptedAnswers: ["31,5", "31.5"],
            unit: "m/s",
            explanation: "Thời gian rơi: $t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{80}{9{,}8}} \\approx 2{,}8571\\text{ s}$.<br>Tốc độ ban đầu: $v_0 = \\dfrac{L}{t} = \\dfrac{90}{2{,}8571} = 31{,}5\\text{ m/s}$."
          },
          {
            id: "hk1_d2_p3_5", number: 5,
            text: "Lực $F$ truyền cho vật khối lượng $m_1$ thì vật có gia tốc là $a_1 = 6\\text{ m/s}^2$, truyền cho vật khối lượng $m_2$ thì vật có gia tốc là $a_2 = 2\\text{ m/s}^2$. Nếu lực $F$ trên truyền cho vật có khối lượng $m_3 = 3m_1 + 4m_2$ thì vật có gia tốc là bao nhiêu $\\text{m/s}^2$?",
            answer: "0,4",
            acceptedAnswers: ["0,4", "0.4"],
            unit: "m/s²",
            explanation: "Ta có $m_1 = \\dfrac{F}{6}$, $m_2 = \\dfrac{F}{2} \\Rightarrow m_3 = 3\\dfrac{F}{6} + 4\\dfrac{F}{2} = 2{,}5F \\Rightarrow a_3 = \\dfrac{F}{m_3} = \\dfrac{1}{2{,}5} = 0{,}4\\text{ m/s}^2$."
          },
          {
            id: "hk1_d2_p3_6", number: 6,
            text: "Một người lái xe ô tô đang đi trên đường cao tốc với tốc độ $20\\text{ m/s}$ thì nhìn thấy phía trước có chướng ngại vật và hãm phanh cho đến khi ô tô dừng lại. Thời gian phản ứng của người lái xe là $0{,}50\\text{ s}$. Hình vẽ bên cho thấy đồ thị vận tốc – thời gian của ô tô. Tổng quãng đường mà xe đi được kể từ thời điểm nhìn thấy chướng ngại vật cho đến khi dừng lại là bao nhiêu mét?",
            image: "figures/hk1/de02_p3_c6.png",
            answer: "45",
            acceptedAnswers: ["45"],
            unit: "m",
            explanation: "Quãng đường bằng diện tích hình thang dưới đồ thị $v-t$:<br>$$s = 20 \\cdot 0{,}5 + \\frac{1}{2}\\cdot 20 \\cdot (4{,}0 - 0{,}5) = 10 + 35 = 45\\text{ m}$$"
          }
        ]
      }
    ]
  },

  // =========================================================================
  // ĐỀ 03
  // =========================================================================
  {
    id: "vatli10_hk1_de03",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    category: "luyende",
    title: "Đề 03 – Ôn thi Cuối học kì I Vật lí 10",
    subtitle: "Bộ 10 đề trúng tủ cuối học kì I – Mapstudy VNA (18 TN + 4 Đ/S + 6 TLN)",
    durationMinutes: 45,
    mockIds: null,
    theory: PHYSICS_HK1_THEORY,
    parts: [
      {
        id: "part1",
        title: "Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
        description: "Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu thí sinh chỉ chọn một phương án (0,25 điểm/câu).",
        type: "mcq",
        questions: [
          {
            id: "hk1_d3_p1_1", number: 1,
            text: "Hai học sinh cùng kéo một cái lực kế. Số chỉ của lực kế sẽ là bao nhiêu nếu mỗi học sinh đã kéo bằng lực $50\\text{ N}$ (mỗi em một đầu)?",
            image: "figures/hk1/de03_p1_c1.png",
            options: [
              { key: "A", text: "$50\\text{ N}$." },
              { key: "B", text: "$25\\text{ N}$." },
              { key: "C", text: "$100\\text{ N}$." },
              { key: "D", text: "$0\\text{ N}$." }
            ],
            answer: "A",
            explanation: "Lực kế ở trạng thái cân bằng, một đầu đóng vai trò điểm cố định, đầu kia kéo lực $50\\text{ N}$ nên số chỉ lực kế là $50\\text{ N}$."
          },
          {
            id: "hk1_d3_p1_2", number: 2,
            text: "Đối tượng nghiên cứu của vật lí tập trung chủ yếu vào",
            options: [
              { key: "A", text: "sự hình thành và phát triển lịch sử vật lí." },
              { key: "B", text: "sự phát triển của các dạng vật chất." },
              { key: "C", text: "các dạng vận động của vật chất, năng lượng." },
              { key: "D", text: "các nhà Vật lí trên thế giới." }
            ],
            answer: "C",
            explanation: "Đối tượng nghiên cứu của Vật lí là các dạng vận động của vật chất và năng lượng."
          },
          {
            id: "hk1_d3_p1_3", number: 3,
            text: "Khi đo $n$ lần cùng một đại lượng $A$, ta nhận được các giá trị khác nhau: $A_1, A_2, \\dots, A_n$. Giá trị trung bình của $A$ là $\\bar{A}$, sai số tuyệt đối của phép đo là $\\Delta A$. Sai số tỉ đối của phép đo này là",
            options: [
              { key: "A", text: "$\\delta A = \\dfrac{|\\bar{A} - \\Delta A|}{2}\\cdot 100\\%$." },
              { key: "B", text: "$\\delta A = \\dfrac{\\Delta A}{\\bar{A}}\\cdot 100\\%$." },
              { key: "C", text: "$\\delta A = \\dfrac{|\\bar{A} + \\Delta A|}{2}\\cdot 100\\%$." },
              { key: "D", text: "$\\delta A = \\dfrac{|\\bar{A} + \\Delta A|}{\\bar{A}}\\cdot 100\\%$." }
            ],
            answer: "B",
            explanation: "Công thức sai số tỉ đối: $\\delta A = \\dfrac{\\Delta A}{\\bar{A}}\\cdot 100\\%$."
          },
          {
            id: "hk1_d3_p1_4", number: 4,
            text: "Một tấm ván nặng $240\\text{ N}$ được bắc qua một con mương, trọng tâm của tấm ván cách điểm tựa $A$ là $2{,}4\\text{ m}$ và cách điểm tựa $B$ là $1{,}2\\text{ m}$. Lực mà tấm ván tác dụng lên điểm tựa $A$ bằng bao nhiêu?",
            options: [
              { key: "A", text: "$120\\text{ N}$." },
              { key: "B", text: "$60\\text{ N}$." },
              { key: "C", text: "$80\\text{ N}$." },
              { key: "D", text: "$100\\text{ N}$." }
            ],
            answer: "C",
            explanation: "Theo quy tắc hợp lực song song cùng chiều: $\\dfrac{F_A}{F_B} = \\dfrac{d_B}{d_A} = \\dfrac{1{,}2}{2{,}4} = \\dfrac{1}{2}$ và $F_A + F_B = 240\\text{ N} \\Rightarrow F_A = 80\\text{ N}$."
          },
          {
            id: "hk1_d3_p1_5", number: 5,
            text: "Một cái đèn có khối lượng $800\\text{ g}$ được treo bằng sợi dây nhẹ khối lượng không đáng kể. Biết gia tốc rơi tự do $g = 10\\text{ m/s}^2$. Độ lớn lực căng của dây treo là",
            options: [
              { key: "A", text: "$0{,}9\\text{ N}$." },
              { key: "B", text: "$0{,}8\\text{ N}$." },
              { key: "C", text: "$9\\text{ N}$." },
              { key: "D", text: "$8\\text{ N}$." }
            ],
            answer: "D",
            explanation: "$T = P = mg = 0{,}8 \\cdot 10 = 8\\text{ N}$."
          },
          {
            id: "hk1_d3_p1_6", number: 6,
            text: "Khi thực hành xác định gia tốc rơi tự do bằng thực nghiệm. Kết quả thực hành của một nhóm học sinh được viết dưới dạng $g = 9{,}85 \\pm 0{,}23\\text{ m/s}^2$. Giá trị thực của gia tốc rơi tự do $g$ được xác định là",
            options: [
              { key: "A", text: "từ $9{,}30\\text{ m/s}^2$ đến $10{,}31\\text{ m/s}^2$." },
              { key: "B", text: "từ $9{,}62\\text{ m/s}^2$ đến $10{,}08\\text{ m/s}^2$." },
              { key: "C", text: "$9{,}42\\text{ m/s}^2$ và $10{,}08\\text{ m/s}^2$." },
              { key: "D", text: "$9{,}39\\text{ m/s}^2$ và $10{,}31\\text{ m/s}^2$." }
            ],
            answer: "B",
            explanation: "$9{,}85 - 0{,}23 = 9{,}62\\text{ m/s}^2$ đến $9{,}85 + 0{,}23 = 10{,}08\\text{ m/s}^2$."
          },
          {
            id: "hk1_d3_p1_7", number: 7,
            text: "Một vật đang chuyển động thẳng với vận tốc $5\\text{ m/s}$. Nếu bỗng nhiên các lực tác dụng lên vật mất đi thì vật",
            options: [
              { key: "A", text: "tiếp tục chuyển động thẳng đều với vận tốc $5\\text{ m/s}$." },
              { key: "B", text: "đổi hướng chuyển động." },
              { key: "C", text: "dừng lại ngay." },
              { key: "D", text: "chuyển động chậm dần rồi mới dừng lại." }
            ],
            answer: "A",
            explanation: "Theo định luật I Newton, vật sẽ tiếp tục chuyển động thẳng đều với vận tốc $5\\text{ m/s}$."
          },
          {
            id: "hk1_d3_p1_8", number: 8,
            text: "Một vật có khối lượng $m$ chịu tác dụng của lực $\\vec{F}$ thì sẽ chuyển động với gia tốc là",
            options: [
              { key: "A", text: "$\\vec{a} = m\\vec{F}$." },
              { key: "B", text: "$\\vec{a} = \\dfrac{1}{2}\\dfrac{\\vec{F}}{m}$." },
              { key: "C", text: "$\\vec{a} = 2m\\vec{F}$." },
              { key: "D", text: "$\\vec{a} = \\dfrac{\\vec{F}}{m}$." }
            ],
            answer: "D",
            explanation: "Theo định luật II Newton: $\\vec{a} = \\dfrac{\\vec{F}}{m}$."
          },
          {
            id: "hk1_d3_p1_9", number: 9,
            text: "Một vật được thả rơi từ độ cao $125\\text{ m}$ so với mặt đất. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Thời gian vật rơi $25\\text{ m}$ cuối cùng <strong>gần giá trị nào nhất</strong> sau đây?",
            options: [
              { key: "A", text: "$4{,}47\\text{ s}$." },
              { key: "B", text: "$0{,}53\\text{ s}$." },
              { key: "C", text: "$0{,}35\\text{ s}$." },
              { key: "D", text: "$4{,}5\\text{ s}$." }
            ],
            answer: "B",
            explanation: "Tổng thời gian rơi: $t = \\sqrt{\\dfrac{2\\cdot 125}{10}} = 5\\text{ s}$. Thời gian rơi $100\\text{ m}$ đầu: $t_1 = \\sqrt{\\dfrac{2\\cdot 100}{10}} \\approx 4{,}47\\text{ s}$. Thời gian rơi $25\\text{ m}$ cuối: $5 - 4{,}47 = 0{,}53\\text{ s}$."
          },
          {
            id: "hk1_d3_p1_10", number: 10,
            text: "Hiện nay trên một số tuyến đường được gắn hệ thống đo tốc độ có ghi hình ảnh nhằm giúp cảnh sát giao thông phát hiện và phạt nguội các phương tiện chạy quá tốc độ cho phép. Đại lượng Vật lí mà hệ thống này ghi nhận đó là",
            image: "figures/hk1/de03_p1_c10.png",
            options: [
              { key: "A", text: "Vận tốc trung bình và hướng di chuyển của phương tiện." },
              { key: "B", text: "Tốc độ tức thời của phương tiện." },
              { key: "C", text: "Tốc độ trung bình của phương tiện." },
              { key: "D", text: "Quãng đường và thời gian mà phương tiện chạy qua khu vực gắn hệ thống đo." }
            ],
            answer: "B",
            explanation: "Camera/súng bắn tốc độ ghi nhận <strong>tốc độ tức thời</strong> của phương tiện tại thời điểm đi qua vị trí đo."
          },
          {
            id: "hk1_d3_p1_11", number: 11,
            text: "Một vật được ném xiên từ mặt đất lên với vận tốc ban đầu là $v_0 = 10\\text{ m/s}$ theo phương chếch lên và hợp với phương nằm ngang góc $30^\\circ$. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Độ cao cực đại mà vật đạt được là",
            options: [
              { key: "A", text: "$1\\text{ m}$." },
              { key: "B", text: "$2\\text{ m}$." },
              { key: "C", text: "$2{,}25\\text{ m}$." },
              { key: "D", text: "$1{,}25\\text{ m}$." }
            ],
            answer: "D",
            explanation: "$H = \\dfrac{v_0^2\\sin^2 30^\\circ}{2g} = \\dfrac{10^2 \\cdot 0{,}5^2}{2\\cdot 10} = 1{,}25\\text{ m}$."
          },
          {
            id: "hk1_d3_p1_12", number: 12,
            text: "Chọn câu đúng. Khi một xe buýt đang chạy thì bất ngờ hãm phanh đột ngột, khi đó các hành khách trên xe sẽ",
            options: [
              { key: "A", text: "ngả người về phía sau." },
              { key: "B", text: "ngả người về bên trái." },
              { key: "C", text: "ngả người về bên phải." },
              { key: "D", text: "chúi người về phía trước." }
            ],
            answer: "D",
            explanation: "Do quán tính, hành khách sẽ chúi người về phía trước."
          },
          {
            id: "hk1_d3_p1_13", number: 13,
            text: "Hành động nào không tuân thủ quy tắc an toàn trong phòng thực hành?",
            options: [
              { key: "A", text: "Trước khi làm thí nghiệm với bình thủy tinh, cần kiểm tra bình có bị nứt vỡ hay không." },
              { key: "B", text: "Dùng tay không có đồ bảo hộ để làm những thí nghiệm với nhiệt độ cao." },
              { key: "C", text: "Trước khi cắm hoặc rút phích cắm của thiết bị điện, phải tắt công tắc nguồn." },
              { key: "D", text: "Bố trí dây điện gọn gàng." }
            ],
            answer: "B",
            explanation: "Làm thí nghiệm với nhiệt độ cao bắt buộc phải dùng kẹp/găng tay cách nhiệt bảo hộ."
          },
          {
            id: "hk1_d3_p1_14", number: 14,
            text: "Hai ô tô chạy trên hai đường thẳng vuông góc với nhau. Sau khi gặp nhau ở ngã tư, xe 1 chạy sang hướng Đông, xe 2 chạy theo hướng Bắc với cùng tốc độ. Người ngồi trên xe 2 quan sát thì thấy xe 1 chạy theo hướng nào?",
            options: [
              { key: "A", text: "Đông – Nam." },
              { key: "B", text: "Tây – Nam." },
              { key: "C", text: "Đông – Bắc." },
              { key: "D", text: "Tây – Bắc." }
            ],
            answer: "A",
            explanation: "$\\vec{v}_{12} = \\vec{v}_1 - \\vec{v}_2 = \\vec{v}_1 + (-\\vec{v}_2)$. Vì $\\vec{v}_1$ hướng Đông và $-\\vec{v}_2$ hướng Nam nên $\\vec{v}_{12}$ có hướng <strong>Đông – Nam</strong>."
          },
          {
            id: "hk1_d3_p1_15", number: 15,
            text: "Lần lượt tác dụng một lực có độ lớn không đổi $F$ lên vật 1 có khối lượng $m_1$ và vật 2 có khối lượng $m_2$ thì thấy gia tốc của hai vật có độ lớn lần lượt là $5\\text{ m/s}^2$ và $10\\text{ m/s}^2$. Hỏi nếu tác dụng lực này lên vật 3 có khối lượng $m_3 = 3m_1 - m_2$ thì độ lớn gia tốc của vật 3 bằng bao nhiêu?",
            options: [
              { key: "A", text: "$2\\text{ m/s}^2$." },
              { key: "B", text: "$3\\text{ m/s}^2$." },
              { key: "C", text: "$2{,}5\\text{ m/s}^2$." },
              { key: "D", text: "$3{,}5\\text{ m/s}^2$." }
            ],
            answer: "A",
            explanation: "$m_1 = \\dfrac{F}{5}$, $m_2 = \\dfrac{F}{10} \\Rightarrow m_3 = \\dfrac{3F}{5} - \\dfrac{F}{10} = \\dfrac{F}{2} \\Rightarrow a_3 = \\dfrac{F}{m_3} = 2\\text{ m/s}^2$."
          },
          {
            id: "hk1_d3_p1_16", number: 16,
            text: "Các nhà sản xuất xe ô tô thường xuyên nghiên cứu và cải tiến để xe có hình dạng khí động học (dạng con thoi) nhằm mục đích làm cho",
            image: "figures/hk1/de03_p1_c16.png",
            options: [
              { key: "A", text: "lực ma sát giữa bánh xe với mặt đường nhỏ nhất." },
              { key: "B", text: "lực cản của không khí tác dụng lên xe nhỏ nhất." },
              { key: "C", text: "lực nâng của mặt đường tác dụng lên xe lớn nhất." },
              { key: "D", text: "lực kéo của xe lớn nhất." }
            ],
            answer: "B",
            explanation: "Thiết kế hình dạng khí động học giúp giảm tối đa lực cản của không khí tác dụng lên xe."
          },
          {
            id: "hk1_d3_p1_17", number: 17,
            text: "Một học sinh tiến hành thí nghiệm tác dụng đồng thời ba lực có độ lớn lần lượt là $F_1 = 1{,}5\\text{ N}$; $F_2 = 2{,}0\\text{ N}$ và $F_3$ lên một chất điểm. Giá trị nào của lực $F_3$ trong các giá trị sau thì <strong>không thể</strong> làm cho chất điểm ở trạng thái cân bằng?",
            options: [
              { key: "A", text: "$0{,}5\\text{ N}$." },
              { key: "B", text: "$1{,}0\\text{ N}$." },
              { key: "C", text: "$4{,}0\\text{ N}$." },
              { key: "D", text: "$3{,}5\\text{ N}$." }
            ],
            answer: "C",
            explanation: "Để cân bằng thì $|F_1 - F_2| \\le F_3 \\le F_1 + F_2 \\Leftrightarrow 0{,}5\\text{ N} \\le F_3 \\le 3{,}5\\text{ N}$. Vậy $4{,}0\\text{ N}$ không thỏa mãn."
          },
          {
            id: "hk1_d3_p1_18", number: 18,
            text: "Trong thời gian $t$, một vật đi trên một đường thẳng được quãng đường $s$ và thực hiện độ dịch chuyển $d$. Vận tốc trung bình $v$ xác định bằng công thức",
            options: [
              { key: "A", text: "$v = s\\cdot t$." },
              { key: "B", text: "$v = \\dfrac{d}{t}$." },
              { key: "C", text: "$v = d\\cdot t$." },
              { key: "D", text: "$v = \\dfrac{s}{t}$." }
            ],
            answer: "B",
            explanation: "Vận tốc trung bình được xác định bằng thương số giữa độ dịch chuyển và thời gian: $v = \\dfrac{d}{t}$."
          }
        ]
      },
      {
        id: "part2",
        title: "Phần II. Câu trắc nghiệm đúng sai",
        description: "Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng hoặc Sai.",
        type: "tf",
        questions: [
          {
            id: "hk1_d3_p2_1", number: 1,
            text: "Đồ thị độ dịch chuyển – thời gian của một chất điểm chuyển động thẳng được vẽ trong hình bên.",
            image: "figures/hk1/de03_p2_c1.png",
            statements: [
              { key: "a", text: "Tốc độ trung bình của chất điểm trong $5{,}5\\text{ h}$ chuyển động bằng $66{,}7\\text{ km/h}$ (làm tròn đến 1 chữ số sau dấu phẩy).", answer: false, explanation: "<strong>Sai.</strong> Tổng quãng đường: $s = 80 + (80 + 30) + 0 + (30 + 80) = 300\\text{ km}$. Tốc độ trung bình: $v_{\\text{tb}} = \\dfrac{300}{5{,}5} \\approx 54{,}5\\text{ km/h}$." },
              { key: "b", text: "Trong giai đoạn $BC$, chất điểm chuyển động thẳng đều.", answer: false, explanation: "<strong>Sai.</strong> Trong giai đoạn $BC$, độ dịch chuyển không đổi ($d = -30\\text{ km}$) nên chất điểm <strong>đứng yên</strong>." },
              { key: "c", text: "Trong giai đoạn $0{,}5\\text{ giờ}$ đầu, chất điểm chuyển động thẳng đều theo chiều dương.", answer: true, explanation: "<strong>Đúng.</strong> Từ $0$ đến $0{,}5\\text{ h}$, đồ thị là đoạn thẳng đi lên từ $0$ đến $80\\text{ km}$." },
              { key: "d", text: "Trong quá trình chuyển động, chất điểm đổi chiều chuyển động $2$ lần.", answer: true, explanation: "<strong>Đúng.</strong> Chất điểm đổi chiều lần 1 tại $A$ (từ chiều dương sang âm) và lần 2 sau $C$ (từ chiều âm sang dương)." }
            ]
          },
          {
            id: "hk1_d3_p2_2", number: 2,
            text: "Quan sát hình vẽ dưới đây về các lực tác dụng làm quay vô lăng lái ô tô ($F_1 = F_2 = 15\\text{ N}$, mỗi cánh tay đòn bằng $0{,}2\\text{ m}$).",
            image: "figures/hk1/de03_p2_c2.png",
            statements: [
              { key: "a", text: "Cặp lực $\\vec{F}_1$ và $\\vec{F}_2$ song song, ngược chiều, có độ lớn bằng nhau và tác dụng vào hai vật khác nhau.", answer: false, explanation: "<strong>Sai.</strong> Cả hai lực cùng tác dụng vào <strong>một vật</strong> (vô lăng ô tô)." },
              { key: "b", text: "Mômen của từng lực đối với trục quay của vô lăng có độ lớn bằng nhau và bằng $3\\text{ N}\\cdot\\text{m}$.", answer: true, explanation: "<strong>Đúng.</strong> $M_1 = M_2 = 15 \\cdot 0{,}2 = 3\\text{ N}\\cdot\\text{m}$." },
              { key: "c", text: "Hai mômen lực này có tác dụng làm vô lăng quay cùng chiều kim đồng hồ.", answer: true, explanation: "<strong>Đúng.</strong> Lực bên trái hướng lên và lực bên phải hướng xuống đều làm vô lăng quay theo chiều kim đồng hồ." },
              { key: "d", text: "Cặp lực $\\vec{F}_1$ và $\\vec{F}_2$ là ngẫu lực.", answer: true, explanation: "<strong>Đúng.</strong> Hai lực song song, ngược chiều, cùng độ lớn và cùng tác dụng vào một vật là ngẫu lực." }
            ]
          },
          {
            id: "hk1_d3_p2_3", number: 3,
            text: "Người ta đẩy một cái thùng có khối lượng $55\\text{ kg}$ theo phương ngang với lực $\\vec{F}$. Giả sử hệ số ma sát nghỉ và hệ số ma sát trượt giữa thùng và mặt phẳng đều bằng $0{,}35$. Lấy $g = 9{,}8\\text{ m/s}^2$. Bỏ qua lực cản không khí.",
            image: "figures/hk1/de03_p2_c3.png",
            statements: [
              { key: "a", text: "Khi $F = 220\\text{ N}$ thì $2\\text{ giây}$ sau tốc độ của thùng gỗ là $4\\text{ km/h}$ (làm tròn đến phần nguyên).", answer: true, explanation: "<strong>Đúng.</strong> $F_{\\text{ms}} = 0{,}35\\cdot 55\\cdot 9{,}8 = 188{,}65\\text{ N}$. Gia tốc $a = \\dfrac{220 - 188{,}65}{55} = 0{,}57\\text{ m/s}^2$. Sau $2\\text{ s}$: $v = 1{,}14\\text{ m/s} = 4{,}104\\text{ km/h} \\approx 4\\text{ km/h}$." },
              { key: "b", text: "Muốn thùng gỗ chuyển động dễ dàng hơn từ trạng thái nghỉ khi đẩy bằng tay, nên lắp các bánh lăn vào chân thùng gỗ.", answer: true, explanation: "<strong>Đúng.</strong> Lắp bánh lăn thay ma sát trượt bằng ma sát lăn nhỏ hơn rất nhiều." },
              { key: "c", text: "Thùng gỗ chịu tác dụng của $4$ lực.", answer: true, explanation: "<strong>Đúng.</strong> Gồm trọng lực $\\vec{P}$, phản lực $\\vec{N}$, lực đẩy $\\vec{F}$ và lực ma sát $\\vec{F}_{\\text{ms}}$." },
              { key: "d", text: "Khi $F = 150\\text{ N}$ thì thùng gỗ chuyển động với gia tốc có độ lớn $0{,}7\\text{ m/s}^2$.", answer: false, explanation: "<strong>Sai.</strong> Vì $F = 150\\text{ N} < F_{\\text{msn max}} = 188{,}65\\text{ N}$ nên thùng đứng yên ($a = 0$)." }
            ]
          },
          {
            id: "hk1_d3_p2_4", number: 4,
            text: "Trên sân tennis có lưới cao $0{,}9\\text{ m}$ và vận động viên Rafael Nadal đứng cách lưới $12\\text{ m}$. Để giao bóng, Nadal tung bóng thẳng đứng. Khi bóng lên cao nhất ở vị trí $2{,}5\\text{ m}$ so với mặt đất, Nadal mới đập bóng đi theo phương ngang. Bóng bay qua lưới và cách mép trên của lưới $10\\text{ cm}$. Bỏ qua sức cản không khí và lấy $g = 10\\text{ m/s}^2$.",
            statements: [
              { key: "a", text: "Khi quả bóng chuyển động thì gia tốc của quả bóng không thay đổi.", answer: true, explanation: "<strong>Đúng.</strong> Gia tốc luôn không đổi và bằng gia tốc trọng trường $\\vec{g}$." },
              { key: "b", text: "Thời gian quả bóng tennis qua điểm cách mép trên của lưới một đoạn $10\\text{ cm}$ là $0{,}55\\text{ s}$ (làm tròn đến chữ số hàng phần trăm).", answer: true, explanation: "<strong>Đúng.</strong> Độ rơi $\\Delta h = 2{,}5 - (0{,}9 + 0{,}1) = 1{,}5\\text{ m} \\Rightarrow t = \\sqrt{\\dfrac{2\\cdot 1{,}5}{10}} = \\sqrt{0{,}3} \\approx 0{,}55\\text{ s}$." },
              { key: "c", text: "Quỹ đạo chuyển động của quả bóng tennis là một nhánh của parabol.", answer: true, explanation: "<strong>Đúng.</strong> Bóng chuyển động ném ngang nên quỹ đạo là nhánh parabol." },
              { key: "d", text: "Vận tốc của trái bóng khi vừa qua lưới xấp xỉ bằng $30\\text{ m/s}$ (làm tròn đến phần nguyên).", answer: false, explanation: "<strong>Sai.</strong> $v_0 = \\dfrac{12}{\\sqrt{0{,}3}} \\approx 21{,}91\\text{ m/s}$; $v_y = 10\\sqrt{0{,}3} \\approx 5{,}48\\text{ m/s} \\Rightarrow v = \\sqrt{v_0^2 + v_y^2} = \\sqrt{510} \\approx 23\\text{ m/s}$." }
            ]
          }
        ]
      },
      {
        id: "part3",
        title: "Phần III. Câu trắc nghiệm trả lời ngắn",
        description: "Thí sinh trả lời từ câu 1 đến câu 6 (không làm tròn kết quả các phép tính trung gian; 0,25 điểm/câu).",
        type: "short",
        questions: [
          {
            id: "hk1_d3_p3_1", number: 1,
            text: "Một vật đặt ở chân mặt phẳng nghiêng một góc $\\alpha = 30^\\circ$ so với phương nằm ngang. Hệ số ma sát trượt giữa vật và mặt phẳng nghiêng là $\\mu = 0{,}2$. Vật được truyền một vận tốc ban đầu $v_0 = 2\\text{ m/s}$ theo phương song song với mặt phẳng nghiêng và hướng lên phía trên. Lấy $g = 10\\text{ m/s}^2$. Sau thời gian bao nhiêu giây vật lên tới vị trí cao nhất (làm tròn kết quả đến chữ số hàng phần mười)?",
            answer: "0,3",
            acceptedAnswers: ["0,3", "0.3"],
            unit: "s",
            explanation: "Khi trượt lên dốc, độ lớn gia tốc chậm dần: $a = g(\\sin 30^\\circ + \\mu\\cos 30^\\circ) = 10(0{,}5 + 0{,}2\\cdot\\dfrac{\\sqrt{3}}{2}) = 5 + \\sqrt{3} \\approx 6{,}732\\text{ m/s}^2$.<br>Thời gian lên cao nhất: $t = \\dfrac{v_0}{a} = \\dfrac{2}{6{,}732} \\approx 0{,}3\\text{ s}$."
          },
          {
            id: "hk1_d3_p3_2", number: 2,
            text: "Một vật được ném lên theo phương thẳng đứng với tốc độ ban đầu bằng $40\\text{ m/s}$. Bỏ qua sức cản không khí và lấy $g = 10\\text{ m/s}^2$. Khoảng thời gian giữa hai lần vật có tốc độ $20\\text{ m/s}$ là bao nhiêu giây (làm tròn kết quả đến chữ số hàng đơn vị)?",
            answer: "4",
            acceptedAnswers: ["4"],
            unit: "s",
            explanation: "Lần 1 (đi lên): $v_1 = +20 = 40 - 10t_1 \\Rightarrow t_1 = 2\\text{ s}$.<br>Lần 2 (đi xuống): $v_2 = -20 = 40 - 10t_2 \\Rightarrow t_2 = 6\\text{ s}$.<br>Khoảng thời gian: $\\Delta t = 6 - 2 = 4\\text{ s}$."
          },
          {
            id: "hk1_d3_p3_3", number: 3,
            text: "Từ đỉnh $A$ của một mặt bàn phẳng nghiêng người ta thả một vật có khối lượng $m = 0{,}2\\text{ kg}$ trượt không ma sát, không vận tốc đầu. Cho $AB = 40\\text{ cm}$, $BC = 100\\text{ cm}$, $AD = 120\\text{ cm}$ và lấy $g = 10\\text{ m/s}^2$. Vật rơi xuống đất cách chân bàn $C$ một đoạn bằng bao nhiêu mét (làm tròn kết quả đến chữ số hàng phần trăm)?",
            image: "figures/hk1/de03_p3_c3.png",
            answer: "0,62",
            acceptedAnswers: ["0,62", "0.62"],
            unit: "m",
            explanation: "Độ cao $A$ so với $B$: $h_{AB} = AD - BC = 0{,}2\\text{ m} \\Rightarrow \\sin\\alpha = \\dfrac{0{,}2}{0{,}4} = 0{,}5 \\Rightarrow \\alpha = 30^\\circ$.<br>Tốc độ tại $B$: $v_B = \\sqrt{2gh_{AB}} = 2\\text{ m/s}$, với $v_{Bx} = \\sqrt{3}\\text{ m/s}$ và $v_{By} = 1\\text{ m/s}$.<br>Rơi xuống đất $y = 1\\text{ m}$: $5t^2 + t - 1 = 0 \\Rightarrow t = \\dfrac{-1 + \\sqrt{21}}{10} \\approx 0{,}3583\\text{ s}$.<br>Khoảng cách từ $C$: $x = v_{Bx} t = \\sqrt{3}\\cdot 0{,}3583 \\approx 0{,}62\\text{ m}$."
          },
          {
            id: "hk1_d3_p3_4", number: 4,
            text: "Một người lái xuồng máy dự định mở máy cho xuồng chạy ngang sông (vuông góc với dòng chảy). Nhưng do nước chảy nên khi sang đến bờ bên kia, thuyền cách địa điểm của bến dự định là $180\\text{ m}$ về phía hạ lưu và mất $2\\text{ phút}$. Biết chiều rộng của sông là $240\\text{ m}$. Vận tốc của xuồng so với bờ sông là bao nhiêu $\\text{m/s}$ (làm tròn kết quả đến chữ số hàng phần mười)?",
            answer: "2,5",
            acceptedAnswers: ["2,5", "2.5"],
            unit: "m/s",
            explanation: "Độ dịch chuyển so với bờ: $d = \\sqrt{240^2 + 180^2} = 300\\text{ m}$. Thời gian $t = 2\\text{ phút} = 120\\text{ s} \\Rightarrow v = \\dfrac{300}{120} = 2{,}5\\text{ m/s}$."
          },
          {
            id: "hk1_d3_p3_5", number: 5,
            text: "Cảnh sát giao thông có thể ước tính tốc độ của các xe ô tô liên quan đến vụ tai nạn bằng độ dài vết trượt lốp xe. Biết độ giảm tốc độ tối đa khi hãm phanh là $9\\text{ m/s}^2$. Trong một vụ tai nạn, vết lốp dài $125\\text{ m}$. Tính tốc độ của xe trước khi hãm phanh theo đơn vị $\\text{m/s}$ (làm tròn kết quả đến chữ số hàng phần mười)?",
            answer: "47,4",
            acceptedAnswers: ["47,4", "47.4"],
            unit: "m/s",
            explanation: "$0 - v_0^2 = 2(-9)(125) \\Rightarrow v_0 = \\sqrt{2250} \\approx 47{,}4\\text{ m/s}$."
          },
          {
            id: "hk1_d3_p3_6", number: 6,
            text: "Khối gỗ khối lượng $2\\text{ kg}$ đang được một sợi dây kéo theo phương thẳng đứng làm nó chuyển động nhanh dần đều lên trên với gia tốc có độ lớn $2{,}5\\text{ m/s}^2$. Lấy $g = 10\\text{ m/s}^2$, lực căng dây tác dụng lên khối gỗ có độ lớn bằng bao nhiêu $\\text{N}$ (làm tròn kết quả đến chữ số hàng đơn vị)?",
            answer: "25",
            acceptedAnswers: ["25"],
            unit: "N",
            explanation: "Theo định luật II Newton: $T - P = ma \\Rightarrow T = m(g + a) = 2(10 + 2{,}5) = 25\\text{ N}$."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // ĐỀ 04
  // =========================================================================
  {
    id: "vatli10_hk1_de04",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    category: "luyende",
    title: "Đề 04 – Ôn thi Cuối học kì I Vật lí 10",
    subtitle: "Bộ 10 đề trúng tủ cuối học kì I – Mapstudy VNA (18 TN + 4 Đ/S + 6 TLN)",
    durationMinutes: 45,
    mockIds: null,
    theory: PHYSICS_HK1_THEORY,
    parts: [
      {
        id: "part1",
        title: "Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
        description: "Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu thí sinh chỉ chọn một phương án (0,25 điểm/câu).",
        type: "mcq",
        questions: [
          {
            id: "hk1_d4_p1_1", number: 1,
            text: "Trong thí nghiệm đo tốc độ tức thời của chuyển động bằng dụng cụ thực hành, các dụng cụ chính được sử dụng là",
            image: "figures/hk1/de04_p1_c1.png",
            options: [
              { key: "A", text: "băng giấy, cổng quang điện, viên bi, máng và thước kẹp." },
              { key: "B", text: "đồng hồ đo thời gian hiện số, cổng quang điện, viên bi, máng và thước thẳng." },
              { key: "C", text: "băng giấy, cổng quang điện, viên bi, máng và thước thẳng." },
              { key: "D", text: "đồng hồ đo thời gian hiện số, cổng quang điện, viên bi, máng và thước kẹp." }
            ],
            answer: "D",
            explanation: "Cần thước kẹp để đo đường kính $d$ viên bi, cổng quang điện và đồng hồ hiện số để đo thời gian chắn sáng $\\Delta t \\Rightarrow v = d/\\Delta t$."
          },
          {
            id: "hk1_d4_p1_2", number: 2,
            text: "Hai điểm $A$ và $B$ nằm trên một đường thẳng, cách nhau $300\\text{ m}$. Tại $t = 0$, xe thứ nhất đi qua $A$ với tốc độ $10\\text{ m/s}$, chuyển động nhanh dần đều về phía $B$; đồng thời xe thứ hai đi qua $B$ với tốc độ $20\\text{ m/s}$, chuyển động chậm dần đều về phía $A$. Biết gia tốc của hai xe có cùng độ lớn $2\\text{ m/s}^2$. Tại thời điểm $t = 5\\text{ s}$, khoảng cách giữa hai xe là",
            options: [
              { key: "A", text: "$200\\text{ m}$." },
              { key: "B", text: "$100\\text{ m}$." },
              { key: "C", text: "$150\\text{ m}$." },
              { key: "D", text: "$240\\text{ m}$." }
            ],
            answer: "C",
            explanation: "Sau $5\\text{ s}$: $s_1 = 10\\cdot 5 + \\dfrac{1}{2}(2)(5^2) = 75\\text{ m}$; $s_2 = 20\\cdot 5 - \\dfrac{1}{2}(2)(5^2) = 75\\text{ m}$. Khoảng cách giữa hai xe: $300 - 75 - 75 = 150\\text{ m}$."
          },
          {
            id: "hk1_d4_p1_3", number: 3,
            text: "Một xe máy đang chuyển động thẳng đều, sau đó hãm phanh và bắt đầu giảm tốc. Nếu chọn chiều dương là chiều chuyển động của xe, nhận xét nào sau đây là đúng?",
            options: [
              { key: "A", text: "$a < 0,\\; v < 0$." },
              { key: "B", text: "$a > 0,\\; v > 0$." },
              { key: "C", text: "$a > 0,\\; v < 0$." },
              { key: "D", text: "$a < 0,\\; v > 0$." }
            ],
            answer: "D",
            explanation: "Xe đi theo chiều dương nên $v > 0$; chuyển động chậm dần nên $a$ trái dấu $v \\Rightarrow a < 0$."
          },
          {
            id: "hk1_d4_p1_4", number: 4,
            text: "Hiện nay trên một số tuyến đường được gắn hệ thống đo tốc độ có ghi hình ảnh nhằm giúp cảnh sát giao thông phạt nguội các phương tiện chạy quá tốc độ cho phép. Đại lượng Vật lí mà hệ thống này ghi nhận đó là",
            options: [
              { key: "A", text: "vận tốc trung bình và hướng di chuyển của phương tiện." },
              { key: "B", text: "tốc độ tức thời của phương tiện." },
              { key: "C", text: "tốc độ trung bình của phương tiện." },
              { key: "D", text: "quãng đường và thời gian mà phương tiện chạy qua khu vực gắn hệ thống đo." }
            ],
            answer: "B",
            explanation: "Hệ thống ghi nhận tốc độ tức thời của phương tiện."
          },
          {
            id: "hk1_d4_p1_5", number: 5,
            text: "Độ dốc của đồ thị vận tốc theo thời gian của chuyển động thẳng biến đổi đều cho chúng ta biết đại lượng nào sau đây?",
            options: [
              { key: "A", text: "Độ dịch chuyển." },
              { key: "B", text: "Gia tốc." },
              { key: "C", text: "Vận tốc." },
              { key: "D", text: "Quãng đường." }
            ],
            answer: "B",
            explanation: "Hệ số góc (độ dốc) của đồ thị $v - t$ là $\\dfrac{\\Delta v}{\\Delta t} = a$ (gia tốc)."
          },
          {
            id: "hk1_d4_p1_6", number: 6,
            text: "Một vật rơi tự do không vận tốc đầu từ độ cao $80\\text{ m}$ xuống đất. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Tốc độ của vật khi vừa chạm đất là",
            options: [
              { key: "A", text: "$30\\text{ m/s}$." },
              { key: "B", text: "$50\\text{ m/s}$." },
              { key: "C", text: "$20\\text{ m/s}$." },
              { key: "D", text: "$40\\text{ m/s}$." }
            ],
            answer: "D",
            explanation: "$v = \\sqrt{2gh} = \\sqrt{2\\cdot 10\\cdot 80} = 40\\text{ m/s}$."
          },
          {
            id: "hk1_d4_p1_7", number: 7,
            text: "Trong trận lũ lụt tại miền Trung vào tháng 10/2020, dòng lũ có tốc độ $4\\text{ m/s}$ so với mặt đất. Đội cứu hộ sử dụng ca nô chạy với tốc độ $8\\text{ m/s}$ so với dòng nước và đi xuôi dòng lũ. Tốc độ của ca nô so với mặt đất là",
            options: [
              { key: "A", text: "$8\\text{ m/s}$." },
              { key: "B", text: "$12\\text{ m/s}$." },
              { key: "C", text: "$10\\text{ m/s}$." },
              { key: "D", text: "$4\\text{ m/s}$." }
            ],
            answer: "B",
            explanation: "Đi xuôi dòng: $v = 8 + 4 = 12\\text{ m/s}$."
          },
          {
            id: "hk1_d4_p1_8", number: 8,
            text: "Một chất điểm đứng yên dưới tác dụng của $3$ lực có độ lớn là $12\\text{ N}$; $20\\text{ N}$; $16\\text{ N}$. Nếu bỏ lực có độ lớn $12\\text{ N}$ thì hợp lực của hai lực còn lại có độ lớn bằng",
            options: [
              { key: "A", text: "$20\\text{ N}$." },
              { key: "B", text: "$12\\text{ N}$." },
              { key: "C", text: "$16\\text{ N}$." },
              { key: "D", text: "$4\\text{ N}$." }
            ],
            answer: "B",
            explanation: "Ba lực cân bằng nên hợp lực của hai lực bất kì cân bằng (cùng độ lớn) với lực thứ ba: $F_{23} = F_1 = 12\\text{ N}$."
          },
          {
            id: "hk1_d4_p1_9", number: 9,
            text: "Một học sinh đo gia tốc rơi tự do thu được kết quả $g = 9{,}78 \\pm 0{,}03\\text{ m/s}^2$. Sai số tỉ đối của phép đo này bằng",
            options: [
              { key: "A", text: "$2\\%$." },
              { key: "B", text: "$3\\%$." },
              { key: "C", text: "$0{,}2\\%$." },
              { key: "D", text: "$0{,}3\\%$." }
            ],
            answer: "D",
            explanation: "$\\delta g = \\dfrac{0{,}03}{9{,}78}\\cdot 100\\% \\approx 0{,}3\\%$."
          },
          {
            id: "hk1_d4_p1_10", number: 10,
            text: "Khi một con ngựa kéo xe, lực tác dụng vào con ngựa làm nó chuyển động về phía trước là",
            options: [
              { key: "A", text: "lực mà ngựa tác dụng vào xe." },
              { key: "B", text: "lực mà xe tác dụng vào ngựa." },
              { key: "C", text: "lực mà ngựa tác dụng vào mặt đất." },
              { key: "D", text: "lực mà mặt đất tác dụng vào ngựa." }
            ],
            answer: "D",
            explanation: "Mặt đất đẩy chân ngựa về phía trước theo định luật III Newton."
          },
          {
            id: "hk1_d4_p1_11", number: 11,
            text: "Một quyển sách có khối lượng $2\\text{ kg}$ đặt nằm yên trên mặt bàn nằm ngang tại nơi có $g = 10\\text{ m/s}^2$. Độ lớn của phản lực của mặt bàn tác dụng lên quyển sách là",
            options: [
              { key: "A", text: "$10\\text{ N}$." },
              { key: "B", text: "$15\\text{ N}$." },
              { key: "C", text: "$2\\text{ N}$." },
              { key: "D", text: "$20\\text{ N}$." }
            ],
            answer: "D",
            explanation: "Quyển sách nằm yên trên mặt ngang nên $N = P = mg = 2\\cdot 10 = 20\\text{ N}$."
          },
          {
            id: "hk1_d4_p1_12", number: 12,
            text: "Tác dụng một lực có độ lớn $F$ lên vật khối lượng $m_1$ thì vật thu được gia tốc là $6\\text{ m/s}^2$. Tác dụng lực $F$ giống như trên lên vật khối lượng $m_2$ thì vật thu được gia tốc $3\\text{ m/s}^2$. Tỉ số khối lượng $\\dfrac{m_1}{m_2}$ có giá trị là",
            options: [
              { key: "A", text: "$18$." },
              { key: "B", text: "$3$." },
              { key: "C", text: "$2$." },
              { key: "D", text: "$0{,}5$." }
            ],
            answer: "D",
            explanation: "Cùng lực $F$ nên $m_1 a_1 = m_2 a_2 \\Rightarrow \\dfrac{m_1}{m_2} = \\dfrac{a_2}{a_1} = \\dfrac{3}{6} = 0{,}5$."
          },
          {
            id: "hk1_d4_p1_13", number: 13,
            text: "Trong một tai nạn giao thông, một xe tải có khối lượng $m_1$ va chạm vào một ô tô có khối lượng $m_2 < m_1$ đang chạy ngược chiều. Lực của ô tô tác dụng lên xe tải có độ lớn là $F_1$, lực của xe tải tác dụng lên ô tô là $F_2$. Gia tốc sau va chạm có độ lớn lần lượt là $a_1$ và $a_2$. Kết luận nào sau đây <strong>đúng</strong>?",
            options: [
              { key: "A", text: "$F_1 > F_2$." },
              { key: "B", text: "$a_1 > a_2$." },
              { key: "C", text: "$F_1 < F_2$." },
              { key: "D", text: "$a_1 < a_2$." }
            ],
            answer: "D",
            explanation: "Vì $F_1 = F_2$ và $m_1 > m_2$ nên $a_1 < a_2$."
          },
          {
            id: "hk1_d4_p1_14", number: 14,
            text: "Robot hút bụi di chuyển theo đường từ $A$ đến $B$ rồi tiếp tục đến $C$ (biết $AB = 4\\text{ m}$ vuông góc với $BC = 3\\text{ m}$). Độ dịch chuyển của robot trong hành trình $ABC$ là",
            image: "figures/hk1/de04_p1_c14.png",
            options: [
              { key: "A", text: "$10\\text{ m}$." },
              { key: "B", text: "$25\\text{ m}$." },
              { key: "C", text: "$5\\text{ m}$." },
              { key: "D", text: "$7\\text{ m}$." }
            ],
            answer: "C",
            explanation: "$d = AC = \\sqrt{4^2 + 3^2} = 5\\text{ m}$."
          },
          {
            id: "hk1_d4_p1_15", number: 15,
            text: "Một ô tô có khối lượng $900\\text{ kg}$ có thể đạt được tốc độ $36\\text{ km/h}$ trong $30\\text{ s}$ kể từ lúc khởi hành. Lực để gây ra gia tốc của xe có độ lớn bằng",
            options: [
              { key: "A", text: "$1080\\text{ N}$." },
              { key: "B", text: "$300\\text{ N}$." },
              { key: "C", text: "$520\\text{ N}$." },
              { key: "D", text: "$400\\text{ N}$." }
            ],
            answer: "B",
            explanation: "Đổi $v = 36\\text{ km/h} = 10\\text{ m/s}$. $a = \\dfrac{10}{30} = \\dfrac{1}{3}\\text{ m/s}^2 \\Rightarrow F = 900 \\cdot \\dfrac{1}{3} = 300\\text{ N}$."
          },
          {
            id: "hk1_d4_p1_16", number: 16,
            text: "Trong một pha đá phạt trực tiếp, bóng khi rời chân cầu thủ Lionel Messi đạt tốc độ $95\\text{ km/h}$. Đúng thời điểm vận tốc có phương ngang thì bóng đập vào xà ngang (cao $2{,}44\\text{ m}$) rồi dội ra theo phương ngang với vận tốc giảm $15{,}79\\%$ so với lúc rời chân. Đoạn đường xa nhất mà quả bóng bay được so với khung thành sau khi dội ngược <strong>gần nhất</strong> với giá trị nào sau đây? Lấy $g = 10\\text{ m/s}^2$.",
            options: [
              { key: "A", text: "$18{,}4\\text{ m}$." },
              { key: "B", text: "$15{,}5\\text{ m}$." },
              { key: "C", text: "$10{,}5\\text{ m}$." },
              { key: "D", text: "$16{,}8\\text{ m}$." }
            ],
            answer: "B",
            explanation: "Vận tốc sau khi dội ra: $v_0 = \\dfrac{95}{3{,}6}\\cdot(1 - 0{,}1579) \\approx 22{,}22\\text{ m/s}$.<br>Thời gian rơi: $t = \\sqrt{\\dfrac{2\\cdot 2{,}44}{10}} \\approx 0{,}6986\\text{ s}$.<br>Tầm xa: $L = v_0 t \\approx 22{,}22 \\cdot 0{,}6986 \\approx 15{,}5\\text{ m}$."
          },
          {
            id: "hk1_d4_p1_17", number: 17,
            text: "Độ lớn của lực ma sát trượt ở mặt tiếp xúc giữa hai vật phụ thuộc vào",
            options: [
              { key: "A", text: "vật liệu làm nên hai vật, vận tốc của vật và tình trạng của hai mặt tiếp xúc." },
              { key: "B", text: "độ lớn của áp lực ở mặt tiếp xúc, vật liệu làm nên vật và tình trạng của hai mặt tiếp xúc." },
              { key: "C", text: "vận tốc của vật, diện tích mặt tiếp xúc và độ lớn của áp lực ở mặt tiếp xúc." },
              { key: "D", text: "diện tích mặt tiếp xúc, vật liệu làm nên hai vật và vận tốc của vật." }
            ],
            answer: "B",
            explanation: "$F_{\\text{mst}} = \\mu N$ phụ thuộc áp lực $N$ và hệ số ma sát $\\mu$ (do vật liệu và tình trạng hai mặt tiếp xúc quyết định)."
          },
          {
            id: "hk1_d4_p1_18", number: 18,
            text: "Một vật có khối lượng $m = 3\\text{ kg}$ treo vào điểm chính giữa của sợi dây $AB$. Biết góc giữa dây $AD$ và $DB$ là $120^\\circ$. Lấy $g = 9{,}8\\text{ m/s}^2$. Lực căng của mỗi sợi dây là",
            image: "figures/hk1/de04_p1_c18.png",
            options: [
              { key: "A", text: "$14{,}7\\text{ N}$." },
              { key: "B", text: "$29{,}4\\text{ N}$." },
              { key: "C", text: "$33{,}9\\text{ N}$." },
              { key: "D", text: "$7{,}35\\text{ N}$." }
            ],
            answer: "B",
            explanation: "Do đối xứng và góc giữa hai dây là $120^\\circ$, mỗi dây hợp với phương thẳng đứng góc $60^\\circ$: $2T\\cos 60^\\circ = P \\Rightarrow T = P = 3\\cdot 9{,}8 = 29{,}4\\text{ N}$."
          }
        ]
      },
      {
        id: "part2",
        title: "Phần II. Câu trắc nghiệm đúng sai",
        description: "Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng hoặc Sai.",
        type: "tf",
        questions: [
          {
            id: "hk1_d4_p2_1", number: 1,
            text: "An giấu hộp kho báu rồi viết sơ đồ: Bắt đầu từ gốc cây ổi, đi $10$ bước về phía Bắc, sau đó đi $4$ bước về phía Tây, $15$ bước về phía Nam, $5$ bước về phía Đông và $5$ bước về phía Bắc là tới chỗ giấu kho báu. Coi độ dài mỗi bước chân là bằng nhau.",
            statements: [
              { key: "a", text: "Độ dịch chuyển (theo bước) để tìm ra kho báu là $2$ bước.", answer: false, explanation: "<strong>Sai.</strong> Theo phương Bắc–Nam: $10 - 15 + 5 = 0$. Theo phương Đông–Tây: $5 - 4 = 1$ bước về phía Đông." },
              { key: "b", text: "Vị trí kho báu cách cây ổi $1$ bước.", answer: true, explanation: "<strong>Đúng.</strong> Độ lớn độ dịch chuyển là $1$ bước." },
              { key: "c", text: "Kho báu nằm theo hướng Đông so với cây ổi.", answer: true, explanation: "<strong>Đúng.</strong> Hiệu dịch chuyển theo phương ngang là $1$ bước về phía Đông." },
              { key: "d", text: "Quãng đường phải đi (theo bước) để tìm ra kho báu là $39$ bước.", answer: true, explanation: "<strong>Đúng.</strong> $s = 10 + 4 + 15 + 5 + 5 = 39$ bước." }
            ]
          },
          {
            id: "hk1_d4_p2_2", number: 2,
            text: "Trận chung kết bóng chuyền nam, bạn Khánh bật nhảy phát bóng cao tay ở độ cao $3{,}2\\text{ m}$, bóng bay theo phương ngang với tốc độ ban đầu $v_0 = 72\\text{ km/h}$. Lưới cao $2{,}2\\text{ m}$ căng ở chính giữa sân dài $18\\text{ m}$. Bỏ qua mọi lực cản và lấy $g = 10\\text{ m/s}^2$.",
            image: "figures/hk1/de04_p2_c2.png",
            statements: [
              { key: "a", text: "Chuyển động của quả bóng sau khi phát là chuyển động ném ngang.", answer: true, explanation: "<strong>Đúng.</strong> Vận tốc ban đầu nằm ngang và chỉ chịu trọng lực." },
              { key: "b", text: "Bạn Khánh đã phát bóng không qua lưới.", answer: true, explanation: "<strong>Đúng.</strong> Đổi $v_0 = 20\\text{ m/s}$. Thời gian tới lưới ($x = 9\\text{ m}$): $t = 9/20 = 0{,}45\\text{ s}$. Độ rơi $y = 5(0{,}45)^2 = 1{,}0125\\text{ m}$. Độ cao tại lưới: $3{,}2 - 1{,}0125 = 2{,}1875\\text{ m} < 2{,}2\\text{ m}$ nên bóng chạm lưới." },
              { key: "c", text: "Theo phương thẳng đứng chuyển động của quả bóng là rơi tự do.", answer: true, explanation: "<strong>Đúng.</strong> Thành phần thẳng đứng có $v_{0y} = 0$, gia tốc $g$ hướng xuống." },
              { key: "d", text: "Quỹ đạo chuyển động của quả bóng trước khi đến lưới là một nhánh của parabol.", answer: true, explanation: "<strong>Đúng.</strong> Quỹ đạo chuyển động ném ngang là một nhánh parabol." }
            ]
          },
          {
            id: "hk1_d4_p2_3", number: 3,
            text: "Một vật có khối lượng $25\\text{ kg}$ bắt đầu trượt trên sàn nhà dưới tác dụng của một lực kéo $\\vec{F}$ không đổi có phương nằm ngang, độ lớn $100\\text{ N}$. Hệ số ma sát giữa vật và mặt sàn là $0{,}2$. Lấy $g = 10\\text{ m/s}^2$.",
            statements: [
              { key: "a", text: "Trong quá trình chuyển động luôn có $4$ lực tác dụng lên vật là trọng lực, phản lực, lực ma sát và lực kéo.", answer: true, explanation: "<strong>Đúng.</strong> Khi vật đang chịu lực kéo trên sàn có ma sát, có 4 lực tác dụng: $\\vec{P}, \\vec{N}, \\vec{F}_{\\text{ms}}, \\vec{F}$." },
              { key: "b", text: "Lực kéo và lực ma sát có độ lớn bằng nhau.", answer: false, explanation: "<strong>Sai.</strong> $F_{\\text{ms}} = \\mu mg = 0{,}2\\cdot 25\\cdot 10 = 50\\text{ N} < F = 100\\text{ N}$." },
              { key: "c", text: "Gia tốc của vật là $2\\text{ m/s}^2$.", answer: true, explanation: "<strong>Đúng.</strong> $a = \\dfrac{100 - 50}{25} = 2\\text{ m/s}^2$." },
              { key: "d", text: "Sau thời gian $t = 10\\text{ s}$, lực kéo $\\vec{F}$ ngừng tác dụng. Quãng đường vật đi được từ lúc xuất phát cho đến khi dừng lại là $250\\text{ m}$.", answer: false, explanation: "<strong>Sai.</strong> Trong $10\\text{ s}$ đầu: $s_1 = \\dfrac{1}{2}(2)(10^2) = 100\\text{ m}$, $v = 20\\text{ m/s}$. Sau khi ngừng $F$: $a_2 = -2\\text{ m/s}^2 \\Rightarrow s_2 = \\dfrac{20^2}{2\\cdot 2} = 100\\text{ m}$. Tổng $s = 200\\text{ m}$." }
            ]
          },
          {
            id: "hk1_d4_p2_4", number: 4,
            text: "Trong thí nghiệm về sự tương tác giữa các vật: xe lăn 1 có khối lượng $m_1 = 400\\text{ g}$ gắn lò xo nhẹ, xe lăn 2 có khối lượng $m_2$. Ép hai xe gần nhau bằng sợi dây để nén lò xo rồi đốt đứt dây (bỏ qua ma sát).",
            image: "figures/hk1/de04_p2_c4.png",
            statements: [
              { key: "a", text: "Khi đốt đứt sợi dây buộc thì hai xe bị lò xo đẩy về hai phía, xe 1 di chuyển về bên trái, xe 2 di chuyển về bên phải.", answer: true, explanation: "<strong>Đúng.</strong> Lò xo bung ra tác dụng hai lực ngược chiều đẩy hai xe ra xa nhau." },
              { key: "b", text: "Thí nghiệm trên cho thấy lực không tồn tại riêng lẻ; các lực hút hoặc đẩy luôn xuất hiện thành từng cặp giữa hai vật.", answer: true, explanation: "<strong>Đúng.</strong> Đây là nội dung bản chất của sự tương tác theo định luật III Newton." },
              { key: "c", text: "Thí nghiệm về sự tương tác giữa các vật áp dụng theo định luật I Newton.", answer: false, explanation: "<strong>Sai.</strong> Thí nghiệm này minh họa cho <strong>định luật III Newton</strong>." },
              { key: "d", text: "Khi đốt đứt sợi dây buộc, 2 xe đi về 2 phía ngược nhau với tốc độ $v_1 = 1{,}5\\text{ m/s}$; $v_2 = 1\\text{ m/s}$. Khối lượng của xe 2 là $600\\text{ g}$.", answer: true, explanation: "<strong>Đúng.</strong> Vì lực tương tác bằng nhau trong cùng thời gian $\\Delta t$: $m_1 v_1 = m_2 v_2 \\Rightarrow m_2 = \\dfrac{400\\cdot 1{,}5}{1} = 600\\text{ g}$." }
            ]
          }
        ]
      },
      {
        id: "part3",
        title: "Phần III. Câu trắc nghiệm trả lời ngắn",
        description: "Thí sinh trả lời từ câu 1 đến câu 6 (0,25 điểm/câu).",
        type: "short",
        questions: [
          {
            id: "hk1_d4_p3_1", number: 1,
            text: "Một ô tô có khối lượng $1{,}5\\text{ tấn}$ chuyển động trên đường nằm ngang. Hệ số ma sát của xe với mặt đường là $0{,}01$. Biết lực kéo gây ra bởi động cơ song song với mặt đường. Lấy $g = 10\\text{ m/s}^2$. Xác định độ lớn của lực kéo (theo đơn vị $\\text{N}$) để ô tô chuyển động nhanh dần đều với gia tốc có độ lớn $0{,}25\\text{ m/s}^2$.",
            answer: "525",
            acceptedAnswers: ["525"],
            unit: "N",
            explanation: "$F_{\\text{ms}} = \\mu mg = 0{,}01\\cdot 1500\\cdot 10 = 150\\text{ N}$.<br>$F_k = F_{\\text{ms}} + ma = 150 + 1500\\cdot 0{,}25 = 525\\text{ N}$."
          },
          {
            id: "hk1_d4_p3_2", number: 2,
            text: "Biết $\\vec{d}_1$ là độ dịch chuyển $3\\text{ m}$ về phía Đông còn $\\vec{d}_2$ là độ dịch chuyển $4\\text{ m}$ về phía Bắc. Hướng của vectơ độ dịch chuyển tổng hợp $\\vec{d}$ hợp với hướng Đông một góc bao nhiêu độ (làm tròn đến chữ số hàng phần mười)?",
            answer: "53,1",
            acceptedAnswers: ["53,1", "53.1"],
            unit: "độ",
            explanation: "$\\tan\\alpha = \\dfrac{d_2}{d_1} = \\dfrac{4}{3} \\Rightarrow \\alpha \\approx 53{,}1^\\circ$."
          },
          {
            id: "hk1_d4_p3_3", number: 3,
            text: "Một vật chuyển động thẳng nhanh dần đều có tốc độ đầu là $18\\text{ km/h}$. Trong giây thứ $4$ kể từ lúc chuyển động vật đi được quãng đường $6{,}4\\text{ m}$. Gia tốc của vật là bao nhiêu $\\text{m/s}^2$?",
            answer: "0,4",
            acceptedAnswers: ["0,4", "0.4"],
            unit: "m/s²",
            explanation: "Đổi $v_0 = 5\\text{ m/s}$. Quãng đường trong giây thứ 4: $\\Delta s_4 = v_0(4 - 3) + \\dfrac{1}{2}a(4^2 - 3^2) = 5 + 3{,}5a = 6{,}4 \\Rightarrow a = 0{,}4\\text{ m/s}^2$."
          },
          {
            id: "hk1_d4_p3_4", number: 4,
            text: "Một vật được ném xiên từ mặt đất với vận tốc ban đầu có độ lớn $50\\text{ m/s}$. Khi lên tới điểm cao nhất, vận tốc của vật có độ lớn là $40\\text{ m/s}$. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$. Xác định góc ném $\\alpha$ so với phương ngang theo đơn vị độ (làm tròn đến chữ số hàng phần mười).",
            answer: "36,9",
            acceptedAnswers: ["36,9", "36.9"],
            unit: "độ",
            explanation: "Tại đỉnh quỹ đạo $v_y = 0$, vận tốc chỉ còn thành phần ngang $v_x = v_0\\cos\\alpha = 40 \\Rightarrow \\cos\\alpha = \\dfrac{40}{50} = 0{,}8 \\Rightarrow \\alpha \\approx 36{,}9^\\circ$."
          },
          {
            id: "hk1_d4_p3_5", number: 5,
            text: "Tàu hải quân Trần Hưng Đạo (HQ 015) đang di chuyển dọc theo sông Hàn, Đà Nẵng theo hướng từ Bắc vào Nam. Lực đẩy động cơ là $F_d = 7532\\text{ N}$, lực ma sát giữa tàu và mặt nước là $F_{\\text{ms}} = 1200\\text{ N}$, lực cản giữa tàu và không khí là $F_c = 720\\text{ N}$. Tổng hợp lực tác dụng lên tàu có độ lớn bằng bao nhiêu Newton?",
            image: "figures/hk1/de04_p3_c5.png",
            answer: "5612",
            acceptedAnswers: ["5612"],
            unit: "N",
            explanation: "$F = F_d - F_{\\text{ms}} - F_c = 7532 - 1200 - 720 = 5612\\text{ N}$."
          },
          {
            id: "hk1_d4_p3_6", number: 6,
            text: "Một quả bóng có khối lượng $500\\text{ g}$ đang nằm trên mặt đất thì bị đá bằng một lực $250\\text{ N}$. Nếu thời gian quả bóng tiếp xúc với bàn chân là $0{,}03\\text{ s}$ thì bóng sẽ bay đi với vận tốc bằng bao nhiêu $\\text{m/s}$?",
            answer: "15",
            acceptedAnswers: ["15"],
            unit: "m/s",
            explanation: "$a = \\dfrac{F}{m} = \\dfrac{250}{0{,}5} = 500\\text{ m/s}^2 \\Rightarrow v = a\\cdot t = 500 \\cdot 0{,}03 = 15\\text{ m/s}$."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // ĐỀ 05
  // =========================================================================
  {
    id: "vatli10_hk1_de05",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    category: "luyende",
    title: "Đề 05 – Ôn thi Cuối học kì I Vật lí 10",
    subtitle: "Bộ 10 đề trúng tủ cuối học kì I – Mapstudy VNA (18 TN + 4 Đ/S + 6 TLN)",
    durationMinutes: 45,
    mockIds: null,
    theory: PHYSICS_HK1_THEORY,
    parts: [
      {
        id: "part1",
        title: "Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
        description: "Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu thí sinh chỉ chọn một phương án (0,25 điểm/câu).",
        type: "mcq",
        questions: [
          {
            id: "hk1_d5_p1_1", number: 1,
            text: "Giai đoạn mà các nhà vật lí dùng phương pháp thực nghiệm để tìm hiểu về thế giới tự nhiên là",
            options: [
              { key: "A", text: "từ năm 350 TCN đến năm 1831." },
              { key: "B", text: "từ năm 1900 đến nay." },
              { key: "C", text: "từ thế kỉ XVII đến cuối thế kỉ XIX." },
              { key: "D", text: "từ cuối thế kỉ XIX đến nay." }
            ],
            answer: "C",
            explanation: "Giai đoạn vật lí cổ điển (thực nghiệm) kéo dài từ thế kỉ XVII (từ thời Galileo) đến cuối thế kỉ XIX."
          },
          {
            id: "hk1_d5_p1_2", number: 2,
            text: "Khi sử dụng thiết bị thí nghiệm Vật lí, việc đọc và nhận biết các ký hiệu, thông số trên thiết bị có vai trò gì?",
            options: [
              { key: "A", text: "Để biết thiết bị được sản xuất ở đâu." },
              { key: "B", text: "Để kiểm tra giá trị của thiết bị thí nghiệm." },
              { key: "C", text: "Để biết thiết bị thí nghiệm sản xuất năm nào." },
              { key: "D", text: "Để đảm bảo sử dụng thiết bị đúng cách và an toàn." }
            ],
            answer: "D",
            explanation: "Giúp vận hành đúng giới hạn kỹ thuật và đảm bảo an toàn."
          },
          {
            id: "hk1_d5_p1_3", number: 3,
            text: "Một học sinh sử dụng vôn kế để đo hiệu điện thế, tuy nhiên chưa hiệu chỉnh kim của vôn kế về vạch số $0$ dẫn đến phép đo gặp sai số. Loại sai số này gọi là",
            options: [
              { key: "A", text: "sai số tuyệt đối." },
              { key: "B", text: "sai số hệ thống." },
              { key: "C", text: "sai số tương đối." },
              { key: "D", text: "sai số ngẫu nhiên." }
            ],
            answer: "B",
            explanation: "Chưa hiệu chỉnh điểm $0$ của dụng cụ đo gây ra <strong>sai số hệ thống</strong>."
          },
          {
            id: "hk1_d5_p1_4", number: 4,
            text: "Bạn $A$ đi xe đạp từ nhà ($N$) qua trạm xăng ($C$), tới siêu thị ($S$) mua đồ rồi quay về nhà cất đồ, sau đó đi xe đến trường ($T$) theo lộ trình như hình vẽ dưới. Chọn hệ tọa độ có gốc là vị trí nhà bạn $A$, chiều dương từ nhà tới trường. Phát biểu nào sau đây đúng?",
            image: "figures/hk1/de05_p1_c4.png",
            options: [
              { key: "A", text: "Độ dịch chuyển của bạn $A$ khi đi từ nhà đến trạm xăng là $-400\\text{ m}$." },
              { key: "B", text: "Độ dịch chuyển của bạn $A$ trong suốt hành trình là $1200\\text{ m}$." },
              { key: "C", text: "Độ dịch chuyển và quãng đường đi được của bạn $A$ trong suốt hành trình là bằng nhau." },
              { key: "D", text: "Quãng đường đi được của bạn $A$ trong suốt hành trình là $1200\\text{ m}$." }
            ],
            answer: "B",
            explanation: "Điểm đầu là $N$ ($0\\text{ m}$), điểm cuối là $T$ ($1200\\text{ m}$) nên độ dịch chuyển suốt hành trình là $1200\\text{ m}$ (còn quãng đường là $800 + 800 + 1200 = 2800\\text{ m}$)."
          },
          {
            id: "hk1_d5_p1_5", number: 5,
            text: "Những dụng cụ chính để đo tốc độ tức thời của viên bi chuyển động thẳng trong phòng thí nghiệm ở cấp THPT gồm",
            options: [
              { key: "A", text: "đồng hồ đo thời gian hiện số, cổng quang điện, viên bi, máng và thước thẳng." },
              { key: "B", text: "đồng hồ đo thời gian hiện số, cổng quang điện, viên bi, máng và thước kẹp." },
              { key: "C", text: "đồng hồ đo thời gian hiện số, viên bi, máng, lực kế và thước kẹp." },
              { key: "D", text: "đồng hồ đo thời gian hiện số, cổng quang điện, viên bi và thước thẳng." }
            ],
            answer: "B",
            explanation: "Cần thước kẹp đo đường kính viên bi, cổng quang điện và đồng hồ hiện số đo thời gian chắn sáng."
          },
          {
            id: "hk1_d5_p1_6", number: 6,
            text: "Đồ thị độ dịch chuyển – thời gian ($d - t$) của chất điểm chuyển động thẳng đều có dạng đường thẳng",
            options: [
              { key: "A", text: "song song với trục thời gian $Ot$." },
              { key: "B", text: "vuông góc với trục độ dịch chuyển $Od$." },
              { key: "C", text: "xiên góc luôn đi qua gốc tọa độ $O$." },
              { key: "D", text: "xiên góc có thể không đi qua gốc tọa độ $O$." }
            ],
            answer: "D",
            explanation: "Đồ thị $d - t$ của chuyển động thẳng đều là đường thẳng xiên góc (có thể không đi qua gốc tọa độ nếu mốc thời gian không trùng lúc $d = 0$)."
          },
          {
            id: "hk1_d5_p1_7", number: 7,
            text: "Chuyển động thẳng chậm dần đều có",
            options: [
              { key: "A", text: "độ dịch chuyển giảm dần đều theo thời gian." },
              { key: "B", text: "độ lớn vận tốc giảm đều theo thời gian." },
              { key: "C", text: "gia tốc giảm đều theo thời gian." },
              { key: "D", text: "quãng đường giảm đều theo thời gian." }
            ],
            answer: "B",
            explanation: "Trong chuyển động thẳng chậm dần đều, độ lớn vận tốc giảm đều theo thời gian."
          },
          {
            id: "hk1_d5_p1_8", number: 8,
            text: "Một vật được thả rơi tự do từ độ cao $31{,}25\\text{ m}$ so với mặt đất. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Quãng đường vật rơi trong $1\\text{ giây}$ cuối trước khi chạm đất bằng",
            options: [
              { key: "A", text: "$20\\text{ m}$." },
              { key: "B", text: "$5\\text{ m}$." },
              { key: "C", text: "$10\\text{ m}$." },
              { key: "D", text: "$11{,}25\\text{ m}$." }
            ],
            answer: "A",
            explanation: "Tổng thời gian rơi: $t = \\sqrt{\\dfrac{2\\cdot 31{,}25}{10}} = 2{,}5\\text{ s}$.<br>Quãng đường giây cuối: $\\Delta s = 31{,}25 - 5(1{,}5)^2 = 31{,}25 - 11{,}25 = 20\\text{ m}$."
          },
          {
            id: "hk1_d5_p1_9", number: 9,
            text: "Nếu bỏ qua lực cản không khí và vật chỉ chịu tác dụng của trọng lực thì quỹ đạo chuyển động của vật khi bị ném ngang từ độ cao $h$ so với mặt đất là",
            options: [
              { key: "A", text: "một đường elip." },
              { key: "B", text: "một đường thẳng." },
              { key: "C", text: "một đường hyperbol." },
              { key: "D", text: "một nhánh của parabol." }
            ],
            answer: "D",
            explanation: "Quỹ đạo ném ngang là một nhánh parabol."
          },
          {
            id: "hk1_d5_p1_10", number: 10,
            text: "Phép phân tích lực là phép thay thế",
            options: [
              { key: "A", text: "một lực bằng một lực khác." },
              { key: "B", text: "một lực thành hai hay nhiều lực thành phần có tác dụng giống hệt như lực ấy." },
              { key: "C", text: "nhiều lực bằng một lực duy nhất." },
              { key: "D", text: "các vectơ lực bằng vectơ gia tốc." }
            ],
            answer: "B",
            explanation: "Theo định nghĩa phép phân tích lực."
          },
          {
            id: "hk1_d5_p1_11", number: 11,
            text: "Một lực có độ lớn $12\\text{ N}$ được phân tích thành hai lực $\\vec{F}_1$ và $\\vec{F}_2$. Biết các lực tạo với nhau một góc là $(\\vec{F}_1; \\vec{F}_2) = 150^\\circ$ và $F_2$ có giá trị lớn nhất. Độ lớn của các lực $\\vec{F}_1$ và $\\vec{F}_2$ lần lượt là",
            options: [
              { key: "A", text: "$8\\sqrt{3}\\text{ N}$ và $24\\text{ N}$." },
              { key: "B", text: "$8\\sqrt{3}\\text{ N}$ và $4\\sqrt{3}\\text{ N}$." },
              { key: "C", text: "$4\\sqrt{3}\\text{ N}$ và $8\\sqrt{3}\\text{ N}$." },
              { key: "D", text: "$4\\sqrt{3}\\text{ N}$ và $24\\text{ N}$." }
            ],
            answer: "A",
            explanation: "Theo định lí sin trong tam giác lực: $\\dfrac{F}{\\sin 30^\\circ} = \\dfrac{F_2}{\\sin\\beta} \\Rightarrow F_{2\\max} = \\dfrac{12}{0{,}5} = 24\\text{ N}$ khi $\\beta = 90^\\circ$ (lưu ý: giá trị chính xác của $F_1 = 24\\cos 30^\\circ = 12\\sqrt{3}\\text{ N}$, đề gốc in nhầm thành $8\\sqrt{3}\\text{ N}$ ở phương án A)."
          },
          {
            id: "hk1_d5_p1_12", number: 12,
            text: "Vật nào sau đây chuyển động theo quán tính?",
            options: [
              { key: "A", text: "Vật chuyển động tròn đều." },
              { key: "B", text: "Vật chuyển động trên một đường thẳng." },
              { key: "C", text: "Vật rơi tự do từ trên cao xuống không ma sát." },
              { key: "D", text: "Vật chuyển động khi tất cả các lực tác dụng lên vật mất đi." }
            ],
            answer: "D",
            explanation: "Khi tất cả các lực tác dụng mất đi, vật chuyển động thẳng đều theo quán tính."
          },
          {
            id: "hk1_d5_p1_13", number: 13,
            text: "Đại lượng đặc trưng cho mức quán tính của một vật là",
            options: [
              { key: "A", text: "gia tốc." },
              { key: "B", text: "khối lượng." },
              { key: "C", text: "vận tốc." },
              { key: "D", text: "lực." }
            ],
            answer: "B",
            explanation: "Khối lượng đặc trưng cho mức quán tính của vật."
          },
          {
            id: "hk1_d5_p1_14", number: 14,
            text: "Một vật khối lượng $2\\text{ kg}$ đang chuyển động thẳng đều với vận tốc $18\\text{ km/h}$ thì vật chịu thêm tác dụng của một lực không đổi có độ lớn $4\\text{ N}$ theo chiều chuyển động. Quãng đường vật đi được trong $10\\text{ s}$ đầu tiên sau khi chịu thêm tác dụng của lực không đổi là",
            options: [
              { key: "A", text: "$120\\text{ m}$." },
              { key: "B", text: "$160\\text{ m}$." },
              { key: "C", text: "$175\\text{ m}$." },
              { key: "D", text: "$150\\text{ m}$." }
            ],
            answer: "D",
            explanation: "Đổi $v_0 = 5\\text{ m/s}$, $a = \\dfrac{4}{2} = 2\\text{ m/s}^2$.<br>$s = 5\\cdot 10 + \\dfrac{1}{2}(2)(10^2) = 50 + 100 = 150\\text{ m}$."
          },
          {
            id: "hk1_d5_p1_15", number: 15,
            text: "Khi một người kéo một xe hàng chuyển động, lực tác dụng vào người làm người đó chuyển động về phía trước là",
            options: [
              { key: "A", text: "lực người tác dụng vào xe." },
              { key: "B", text: "lực mà xe tác dụng vào người." },
              { key: "C", text: "lực người tác dụng vào mặt đất." },
              { key: "D", text: "lực mặt đất tác dụng vào người." }
            ],
            answer: "D",
            explanation: "Lực ma sát nghỉ do mặt đất tác dụng vào chân người hướng về phía trước."
          },
          {
            id: "hk1_d5_p1_16", number: 16,
            text: "Một quả cam có khối lượng $200\\text{ g}$ đặt ở nơi có gia tốc rơi tự do là $g = 10\\text{ m/s}^2$. Trọng lượng của quả cam là",
            options: [
              { key: "A", text: "$2\\text{ N}$." },
              { key: "B", text: "$20\\text{ N}$." },
              { key: "C", text: "$200\\text{ N}$." },
              { key: "D", text: "$2000\\text{ N}$." }
            ],
            answer: "A",
            explanation: "$P = mg = 0{,}2 \\cdot 10 = 2\\text{ N}$."
          },
          {
            id: "hk1_d5_p1_17", number: 17,
            text: "Một vật có khối lượng $m$ đang trượt trên mặt phẳng nằm ngang. Nếu ta đặt thêm lên vật một gia trọng có khối lượng $m'$ sao cho vật vẫn tiếp tục chuyển động thì hệ số ma sát giữa vật và mặt phẳng",
            options: [
              { key: "A", text: "sẽ tăng lên." },
              { key: "B", text: "sẽ giảm đi." },
              { key: "C", text: "không đổi." },
              { key: "D", text: "tăng lên rồi giảm xuống." }
            ],
            answer: "C",
            explanation: "Hệ số ma sát trượt chỉ phụ thuộc bản chất và tình trạng hai bề mặt tiếp xúc, không phụ thuộc khối lượng."
          },
          {
            id: "hk1_d5_p1_18", number: 18,
            text: "Lực cản của chất lưu tác dụng lên vật phụ thuộc vào yếu tố nào?",
            options: [
              { key: "A", text: "Chỉ phụ thuộc vào hình dạng của vật." },
              { key: "B", text: "Chỉ phụ thuộc vào tốc độ của vật." },
              { key: "C", text: "Phụ thuộc vào hình dạng và tốc độ của vật." },
              { key: "D", text: "Không phụ thuộc vào tốc độ của vật." }
            ],
            answer: "C",
            explanation: "Lực cản chất lưu phụ thuộc vào hình dạng (tiết diện cản) và tốc độ của vật (cùng tính chất chất lưu)."
          }
        ]
      },
      {
        id: "part2",
        title: "Phần II. Câu trắc nghiệm đúng sai",
        description: "Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng hoặc Sai.",
        type: "tf",
        questions: [
          {
            id: "hk1_d5_p2_1", number: 1,
            text: "Một viên bi bắt đầu lăn nhanh dần đều xuống một mặt phẳng nghiêng $\\alpha = 30^\\circ$ so với phương ngang từ độ cao $h = 1\\text{ m}$ với gia tốc có độ lớn $5\\text{ m/s}^2$ như Hình 1.",
            image: "figures/hk1/de05_p2_c1.png",
            statements: [
              { key: "a", text: "Đồ thị vận tốc – thời gian của vật khi chuyển động trên mặt nghiêng như Hình 2.", answer: true, explanation: "<strong>Đúng.</strong> $v = at$ ($v_0 = 0$) là đường thẳng đi qua gốc tọa độ $O$." },
              { key: "b", text: "Đồ thị độ dịch chuyển – thời gian của vật khi chuyển động trên mặt nghiêng như Hình 3.", answer: false, explanation: "<strong>Sai.</strong> $d = \\dfrac{1}{2}at^2$ là nhánh parabol, không phải đường thẳng." },
              { key: "c", text: "Độ lớn vận tốc của viên bi ngay tại chân dốc mặt phẳng nghiêng là $4{,}7\\text{ m/s}^2$.", answer: false, explanation: "<strong>Sai.</strong> Chiều dài dốc $s = \\dfrac{h}{\\sin 30^\\circ} = 2\\text{ m} \\Rightarrow v = \\sqrt{2as} = \\sqrt{20} \\approx 4{,}47\\text{ m/s}$ (và đơn vị phải là $\\text{m/s}$, không phải $\\text{m/s}^2$)." },
              { key: "d", text: "Thời gian viên bi lăn hết mặt phẳng nghiêng là $0{,}89\\text{ s}$.", answer: true, explanation: "<strong>Đúng.</strong> $t = \\sqrt{\\dfrac{2s}{a}} = \\sqrt{\\dfrac{4}{5}} \\approx 0{,}89\\text{ s}$." }
            ]
          },
          {
            id: "hk1_d5_p2_2", number: 2,
            text: "Một học sinh thực hiện thí nghiệm đo gia tốc rơi tự do của một vật và thu được bảng giá trị như sau. Biết độ chia nhỏ nhất của thước đo là $1\\text{ mm}$, độ chia nhỏ nhất của đồng hồ đo thời gian là $0{,}001\\text{ s}$.",
            table: {
              headers: ["Quãng đường (m)", "Lần 1 (s)", "Lần 2 (s)", "Lần 3 (s)", "Lần 4 (s)", "Lần 5 (s)"],
              rows: [["0,300", "0,248", "0,247", "0,249", "0,249", "0,247"]]
            },
            statements: [
              { key: "a", text: "Phép đo thời gian là phép đo trực tiếp.", answer: true, explanation: "<strong>Đúng.</strong> Thời gian được đọc trực tiếp từ đồng hồ đo thời gian." },
              { key: "b", text: "Phép đo gia tốc rơi tự do là phép đo trực tiếp.", answer: false, explanation: "<strong>Sai.</strong> Gia tốc $g$ tính qua công thức $g = 2s/t^2$ nên là phép đo gián tiếp." },
              { key: "c", text: "Giá trị gia tốc rơi tự do là $g = 9{,}756 \\pm 0{,}070\\text{ m/s}^2$.", answer: false, explanation: "<strong>Sai.</strong> $\\bar{t} = 0{,}248\\text{ s}$, $\\bar{g} = \\dfrac{2\\cdot 0{,}300}{0{,}248^2} \\approx 9{,}756\\text{ m/s}^2$. Với sai số dụng cụ bằng nửa ĐCNN ($\\Delta s = 0{,}0005\\text{ m}$, $\\Delta t = 0{,}0008 + 0{,}0005 = 0{,}0013\\text{ s}$), ta có $\\delta g \\approx 1{,}215\\% \\Rightarrow \\Delta g \\approx 0{,}119\\text{ m/s}^2$." },
              { key: "d", text: "Sai số tỉ đối của phép đo gia tốc rơi tự do là $0{,}974\\%$.", answer: false, explanation: "<strong>Sai.</strong> Sai số tỉ đối chuẩn (tính cả sai số dụng cụ) là $\\delta g = \\dfrac{0{,}0005}{0{,}300} + 2\\cdot\\dfrac{0{,}0013}{0{,}248} \\approx 1{,}215\\%$." }
            ]
          },
          {
            id: "hk1_d5_p2_3", number: 3,
            text: "Một con tàu chiến ở bên này ngọn núi trên một hòn đảo, bắn một viên đạn với vận tốc ban đầu $250\\text{ m/s}$ theo phương nghiêng góc $75^\\circ$ so với mặt nước biển tới đích là một con tàu khác nằm ở phía bên kia ngọn núi. Vị trí hai con tàu và độ cao ngọn núi ($1800\\text{ m}$, cách tàu bắn $2500\\text{ m}$, tàu địch cách núi $600\\text{ m}$) như hình. Lấy $g = 10\\text{ m/s}^2$.",
            image: "figures/hk1/de05_p2_c3.png",
            statements: [
              { key: "a", text: "Tầm cao của viên đạn là $2916\\text{ m}$.", answer: true, explanation: "<strong>Đúng.</strong> $H = \\dfrac{250^2\\sin^2 75^\\circ}{2\\cdot 10} \\approx 2915{,}7 \\approx 2916\\text{ m}$." },
              { key: "b", text: "Viên đạn bay qua được đỉnh núi.", answer: true, explanation: "<strong>Đúng.</strong> Tại $x = 2500\\text{ m}$: $y = 2500\\tan 75^\\circ - \\dfrac{10\\cdot 2500^2}{2\\cdot 250^2\\cos^2 75^\\circ} \\approx 1866\\text{ m} > 1800\\text{ m}$ nên bay qua được." },
              { key: "c", text: "Tầm bay xa của viên đạn là $3125\\text{ m}$.", answer: true, explanation: "<strong>Đúng.</strong> $L = \\dfrac{250^2\\sin 150^\\circ}{10} = 3125\\text{ m}$." },
              { key: "d", text: "Viên đạn bắn trúng tàu.", answer: false, explanation: "<strong>Sai.</strong> Tàu địch cách tàu bắn $2500 + 600 = 3100\\text{ m}$, còn đạn rơi ở $3125\\text{ m}$ (vượt qua $25\\text{ m}$)." }
            ]
          },
          {
            id: "hk1_d5_p2_4", number: 4,
            text: "Một người đẩy một cái thùng có khối lượng $25\\text{ kg}$ bởi một lực $\\vec{F}$ không đổi hướng theo phương ngang sao cho thùng trượt đều trên sàn nằm ngang với tốc độ không đổi là $1\\text{ m/s}$. Hệ số ma sát trượt giữa thùng và sàn $\\mu = 0{,}4$. Bỏ qua lực cản môi trường và lấy $g = 10\\text{ m/s}^2$.",
            statements: [
              { key: "a", text: "Lực ép vuông góc tác dụng lên hai mặt tiếp xúc của thùng và sàn bằng $100\\text{ N}$.", answer: false, explanation: "<strong>Sai.</strong> $N = P = mg = 25\\cdot 10 = 250\\text{ N}$." },
              { key: "b", text: "Độ lớn lực ma sát trượt giữa thùng và sàn bằng $100\\text{ N}$.", answer: true, explanation: "<strong>Đúng.</strong> $F_{\\text{mst}} = \\mu N = 0{,}4\\cdot 250 = 100\\text{ N}$." },
              { key: "c", text: "Độ lớn lực $\\vec{F}$ bằng $250\\text{ N}$.", answer: false, explanation: "<strong>Sai.</strong> Thùng trượt đều nên $F = F_{\\text{mst}} = 100\\text{ N}$." },
              { key: "d", text: "Gia tốc của thùng sau khi lực $\\vec{F}$ ngừng tác dụng có độ lớn là $4\\text{ m/s}^2$.", answer: true, explanation: "<strong>Đúng.</strong> $a = \\dfrac{F_{\\text{mst}}}{m} = \\mu g = 0{,}4\\cdot 10 = 4\\text{ m/s}^2$." }
            ]
          }
        ]
      },
      {
        id: "part3",
        title: "Phần III. Câu trắc nghiệm trả lời ngắn",
        description: "Thí sinh trả lời từ câu 1 đến câu 6 (không làm tròn kết quả các phép tính trung gian; 0,25 điểm/câu).",
        type: "short",
        questions: [
          {
            id: "hk1_d5_p3_1", number: 1,
            text: "Cho các đại lượng sau của chuyển động: tốc độ tức thời, vận tốc tức thời, tốc độ trung bình, vận tốc trung bình, độ dịch chuyển và quãng đường chuyển động. Có mấy đại lượng luôn không âm?",
            answer: "3",
            acceptedAnswers: ["3"],
            unit: "đại lượng",
            explanation: "Có <strong>3</strong> đại lượng luôn không âm: tốc độ tức thời, tốc độ trung bình và quãng đường chuyển động."
          },
          {
            id: "hk1_d5_p3_2", number: 2,
            text: "Một tàu hàng bị chết máy được kéo bởi hai tàu kéo như hình vẽ (hai dây hợp nhau góc $60^\\circ$). Mỗi tàu kéo tàu hàng bằng một lực $5000\\text{ N}$. Tổng hợp lực có tác dụng kéo tàu hàng có độ lớn bằng bao nhiêu $\\text{N}$? Kết quả chỉ lấy phần nguyên.",
            image: "figures/hk1/de05_p3_c2.png",
            answer: "8660",
            acceptedAnswers: ["8660"],
            unit: "N",
            explanation: "$F = 2\\cdot 5000\\cdot\\cos 30^\\circ = 5000\\sqrt{3} \\approx 8660{,}25\\text{ N} \\Rightarrow 8660$."
          },
          {
            id: "hk1_d5_p3_3", number: 3,
            sharedContext: "<em>Sử dụng đồ thị dưới đây cho Câu 3 và Câu 4:</em> Cho một vật chuyển động có đồ thị vận tốc $v$ theo thời gian $t$ như hình vẽ.",
            sharedImage: "figures/hk1/de05_p3_c3_4.png",
            text: "Tỉ số gia tốc của vật trên đoạn $OA$ và gia tốc của vật trên đoạn $BC$ bằng bao nhiêu?",
            answer: "-2",
            acceptedAnswers: ["-2"],
            unit: "",
            explanation: "$a_{OA} = \\dfrac{12 - 0}{1 - 0} = 12\\text{ m/s}^2$; $a_{BC} = \\dfrac{6 - 12}{4 - 3} = -6\\text{ m/s}^2 \\Rightarrow \\dfrac{a_{OA}}{a_{BC}} = -2$."
          },
          {
            id: "hk1_d5_p3_4", number: 4,
            text: "Độ dịch chuyển của vật từ thời điểm $t = 0$ đến thời điểm $t = 4\\text{ s}$ bằng bao nhiêu mét?",
            answer: "39",
            acceptedAnswers: ["39"],
            unit: "m",
            explanation: "Diện tích dưới đồ thị $v-t$: $d = \\dfrac{1}{2}(1)(12) + (3-1)(12) + \\dfrac{12+6}{2}(4-3) = 6 + 24 + 9 = 39\\text{ m}$."
          },
          {
            id: "hk1_d5_p3_5", number: 5,
            text: "Một vật được treo bởi một sợi dây mảnh, không dãn. Khi vật cân bằng thì vật chịu tác dụng của $3$ lực như hình vẽ. Biết $\\alpha = 60^\\circ$, trọng lực của vật bằng $100\\text{ N}$. Độ lớn của lực căng dây bằng bao nhiêu Newton?",
            image: "figures/hk1/de05_p3_c5.png",
            answer: "200",
            acceptedAnswers: ["200"],
            unit: "N",
            explanation: "Chiếu theo phương thẳng đứng: $T\\cos 60^\\circ = P = 100 \\Rightarrow T = \\dfrac{100}{0{,}5} = 200\\text{ N}$."
          },
          {
            id: "hk1_d5_p3_6", number: 6,
            text: "Một vật được thả không vận tốc đầu từ đỉnh $A$ của một mặt phẳng nghiêng góc $\\alpha = 30^\\circ$ như hình vẽ. Biết $h = 35\\text{ m}$; hệ số ma sát giữa vật và mặt phẳng nghiêng là $\\dfrac{\\sqrt{3}}{10}$. Lấy $g = 10\\text{ m/s}^2$. Độ lớn vận tốc của vật tại chân $B$ của mặt phẳng nghiêng bằng $b\\sqrt{10}\\text{ m/s}$. Giá trị của $b$ bằng bao nhiêu?",
            image: "figures/hk1/de05_p3_c6.png",
            answer: "7",
            acceptedAnswers: ["7"],
            unit: "",
            explanation: "Chiều dài dốc: $s = \\dfrac{h}{\\sin 30^\\circ} = 70\\text{ m}$.<br>Gia tốc: $a = g(\\sin 30^\\circ - \\mu\\cos 30^\\circ) = 10\\left(0{,}5 - \\dfrac{\\sqrt{3}}{10}\\cdot\\dfrac{\\sqrt{3}}{2}\\right) = 3{,}5\\text{ m/s}^2$.<br>$v = \\sqrt{2as} = \\sqrt{2\\cdot 3{,}5\\cdot 70} = \\sqrt{490} = 7\\sqrt{10}\\text{ m/s} \\Rightarrow b = 7$."
          }
        ]
      }
    ]
  }
];
