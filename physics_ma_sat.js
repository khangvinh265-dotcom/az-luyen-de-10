// Vật lí 10 – Chủ đề 2.6: Lực ma sát (IPclass + Bổ trợ Mapstudy VNA)
// Gồm 2 bộ chuyên đề:
// 1. PHYSICS_MA_SAT_DATA: Chủ đề 2.6: Lực ma sát (IPclass – 28 câu chuẩn đề thi thử + câu luyện tập)
// 2. PHYSICS_MA_SAT_BOTRO_DATA: [Bổ trợ] Bài 0305: Lực ma sát (Mapstudy VNA – 27 câu)

const FRICTION_SVGS = {
  // Đ/S Câu 1: Xe trên mặt phẳng nghiêng góc theta = 30 độ
  inclinedCar: `<svg viewBox="0 0 300 170" class="math-svg" role="img" aria-label="Xe đứng yên trên mặt phẳng nghiêng góc 30 độ">
    <line x1="25" y1="145" x2="275" y2="145" stroke="#334155" stroke-width="2"/>
    <line x1="35" y1="145" x2="265" y2="35" stroke="#334155" stroke-width="2.5"/>
    <path d="M 85 145 A 50 50 0 0 0 79 124" fill="none" stroke="#2563eb" stroke-width="1.6"/>
    <text x="92" y="138" font-size="13" font-weight="700" fill="#1e40af">θ = 30°</text>
    <g transform="translate(152, 85) rotate(-25.5)">
      <rect x="-32" y="-22" width="64" height="16" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
      <path d="M -20 -22 L -12 -34 L 14 -34 L 22 -22 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
      <circle cx="-18" cy="-5" r="7" fill="#1e293b"/><circle cx="18" cy="-5" r="7" fill="#1e293b"/>
    </g>
  </svg>`,

  // Đ/S Câu 2: Băng tải A nằm ngang, Băng tải B nghiêng lên
  conveyor: `<svg viewBox="0 0 380 140" class="math-svg math-svg-wide" role="img" aria-label="Băng tải A nằm ngang và băng tải B nghiêng lên">
    <!-- Băng tải A -->
    <g transform="translate(20, 20)">
      <rect x="10" y="65" width="130" height="22" rx="11" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
      <circle cx="22" cy="76" r="6" fill="#64748b"/><circle cx="128" cy="76" r="6" fill="#64748b"/>
      <rect x="55" y="38" width="38" height="26" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="48" y1="26" x2="105" y2="26" stroke="#dc2626" stroke-width="2"/>
      <polygon points="105,22 113,26 105,30" fill="#dc2626"/>
      <text x="75" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Băng tải A (ngang)</text>
    </g>
    <!-- Băng tải B -->
    <g transform="translate(205, 18)">
      <g transform="translate(75, 62) rotate(-25)">
        <rect x="-65" y="-11" width="130" height="22" rx="11" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <circle cx="-53" cy="0" r="6" fill="#64748b"/><circle cx="53" cy="0" r="6" fill="#64748b"/>
        <rect x="-18" y="-38" width="36" height="26" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/>
        <line x1="-22" y1="-48" x2="32" y2="-48" stroke="#dc2626" stroke-width="2"/>
        <polygon points="32,-52 40,-48 32,-44" fill="#dc2626"/>
      </g>
      <text x="75" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Băng tải B (nghiêng)</text>
    </g>
  </svg>`,

  // Đ/S Câu 3: Đồ thị F_ms theo F kéo (max 12N, trượt 10N)
  frictionGraph: `<svg viewBox="0 0 380 210" class="math-svg math-svg-wide" role="img" aria-label="Đồ thị biểu diễn mối quan hệ giữa lực ma sát Fms và lực kéo F">
    <defs>
      <marker id="arrFms" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Hình A: Khối gỗ -->
    <g transform="translate(15, 75)">
      <line x1="0" y1="68" x2="115" y2="68" stroke="#334155" stroke-width="2"/>
      <rect x="26" y="24" width="48" height="44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="74" y1="46" x2="112" y2="46" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrFms)"/>
      <text x="95" y="38" font-size="13" font-weight="700" fill="#dc2626">F</text>
      <text x="50" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Hình A</text>
    </g>
    <!-- Hình B: Đồ thị -->
    <g transform="translate(160, 12)">
      <line x1="35" y1="155" x2="205" y2="155" stroke="#334155" stroke-width="1.8" marker-end="url(#arrFms)"/>
      <line x1="35" y1="160" x2="35" y2="16" stroke="#334155" stroke-width="1.8" marker-end="url(#arrFms)"/>
      <text x="45" y="24" font-size="13" font-weight="700" fill="#0f172a">Fₘₛ (N)</text>
      <text x="195" y="174" font-size="13" font-weight="700" fill="#0f172a">F (N)</text>
      <text x="24" y="168" font-size="12" fill="#334155">0</text>
      <!-- Dashed lines for 10N and 12N -->
      <g stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3">
        <line x1="35" y1="65" x2="115" y2="65"/>
        <line x1="115" y1="65" x2="115" y2="155"/>
        <line x1="35" y1="45" x2="135" y2="45"/>
        <line x1="135" y1="45" x2="135" y2="155"/>
      </g>
      <text x="12" y="69" font-size="12" font-weight="700" fill="#0f172a">10</text>
      <text x="12" y="49" font-size="12" font-weight="700" fill="#0f172a">12</text>
      <text x="108" y="172" font-size="12" font-weight="700" fill="#0f172a">F₁</text>
      <text x="129" y="172" font-size="12" font-weight="700" fill="#0f172a">F₂</text>
      <!-- Friction curve -->
      <polyline points="35,155 135,45 135,65 192,65" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linejoin="round"/>
      <text x="115" y="192" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Hình B</text>
    </g>
  </svg>`,

  // TLN Câu 1: Khối gỗ chịu 2 lực F1 = 10 N và F2 = 2 N ngược chiều
  twoForcesBlock: `<svg viewBox="0 0 280 110" class="math-svg" role="img" aria-label="Khối gỗ chịu hai lực ngược chiều F1 = 10N và F2 = 2N">
    <defs>
      <marker id="arr2f" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#2563eb"/>
      </marker>
    </defs>
    <line x1="25" y1="82" x2="255" y2="82" stroke="#334155" stroke-width="2"/>
    <rect x="105" y="34" width="70" height="48" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <!-- F1 pointing right into block from left -->
    <line x1="45" y1="58" x2="100" y2="58" stroke="#2563eb" stroke-width="2.4" marker-end="url(#arr2f)"/>
    <text x="58" y="48" font-size="13" font-weight="700" fill="#1e40af">F₁ = 10 N</text>
    <!-- F2 pointing left into block from right -->
    <line x1="235" y1="58" x2="180" y2="58" stroke="#2563eb" stroke-width="2.4" marker-end="url(#arr2f)"/>
    <text x="184" y="48" font-size="13" font-weight="700" fill="#1e40af">F₂ = 2 N</text>
  </svg>`,

  // TLN Câu 5-6: Kéo hòm xiên lên góc alpha = 20 độ
  angledPull: `<svg viewBox="0 0 280 135" class="math-svg" role="img" aria-label="Kéo hòm trên sàn bằng lực F chếch lên góc alpha = 20 độ">
    <defs>
      <marker id="arrPull" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/>
      </marker>
    </defs>
    <line x1="20" y1="112" x2="260" y2="112" stroke="#334155" stroke-width="2"/>
    <rect x="60" y="64" width="76" height="48" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <line x1="136" y1="74" x2="230" y2="74" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>
    <line x1="136" y1="74" x2="224" y2="36" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrPull)"/>
    <path d="M 178 74 A 42 42 0 0 0 174 58" fill="none" stroke="#1e40af" stroke-width="1.5"/>
    <text x="184" y="69" font-size="12.5" font-weight="700" fill="#1e40af">α = 20°</text>
    <text x="218" y="30" font-size="14" font-weight="700" fill="#dc2626">F</text>
  </svg>`
};

// =========================================================================
// 1. CHỦ ĐỀ CHÍNH: VẬT LÍ 10 – CHỦ ĐỀ 2.6: LỰC MA SÁT (IPclass)
// =========================================================================
const PHYSICS_MA_SAT_DATA = {
  id: "vatli10_cd26_masat",
  subjectId: "vatli",
  subjectName: "Vật lí 10",
  title: "Chủ đề 2.6: Lực ma sát (IPclass)",
  subtitle: "Vật lí 10 – Chương 2: Động lực học (Lí thuyết, Luyện tập & Đề kiểm tra chuẩn)",
  durationMinutes: 45,
  // Bộ 28 câu chuẩn đề kiểm tra PDF 2 (18 TN + 4 Đ/S + 6 TLN = 10 điểm)
  mockIds: new Set([
    "ms1_1", "ms1_2", "ms1_3", "ms1_4", "ms1_5", "ms1_6", "ms1_7", "ms1_8", "ms1_9",
    "ms1_10", "ms1_11", "ms1_12", "ms1_13", "ms1_14", "ms1_15", "ms1_16", "ms1_17", "ms1_18",
    "ms2_1", "ms2_2", "ms2_3", "ms2_4",
    "ms3_1", "ms3_2", "ms3_3", "ms3_4", "ms3_5", "ms3_6"
  ]),
  theory: `
    <div class="theory-grid theory-grid-3">
      <div class="theory-item">
        <h4>1. Lực ma sát nghỉ ($\\vec{F}_{\\text{msn}}$)</h4>
        <ul>
          <li>Xuất hiện ở mặt tiếp xúc, giữ vật đứng yên khi chịu ngoại lực song song mặt tiếp xúc.</li>
          <li><strong>Chiều:</strong> ngược chiều với xu hướng chuyển động.</li>
          <li><strong>Độ lớn:</strong> bằng thành phần ngoại lực gây xu hướng chuyển động; có giá trị cực đại $F_{\\text{msn max}} \\ge F_{\\text{mst}}$.</li>
        </ul>
      </div>
      <div class="theory-item">
        <h4>2. Lực ma sát trượt ($\\vec{F}_{\\text{mst}}$)</h4>
        <ul>
          <li>Cản trở vật trượt trên bề mặt tiếp xúc, ngược chiều vận tốc trượt tương đối.</li>
          <li><strong>Công thức:</strong> $F_{\\text{mst}} = \\mu N$ (trên mặt ngang không có lực xiên: $N = mg \\Rightarrow F_{\\text{mst}} = \\mu mg$).</li>
          <li>Hệ số ma sát trượt $\\mu$ <strong>không có đơn vị</strong>, chỉ phụ thuộc vật liệu &amp; tình trạng hai bề mặt (không phụ thuộc diện tích tiếp xúc, tốc độ hay áp lực).</li>
        </ul>
      </div>
      <div class="theory-item">
        <h4>3. Ma sát lăn &amp; Đời sống</h4>
        <ul>
          <li>Với cùng áp lực, ma sát lăn nhỏ hơn rất nhiều so với ma sát trượt (ứng dụng vòng bi).</li>
          <li>Ma sát có thể <strong>có lợi</strong> (bước đi, phanh xe, viết bảng, rãnh lốp xe chống trượt) hoặc <strong>có hại</strong> (làm mòn chi tiết máy).</li>
        </ul>
      </div>
    </div>
  `,
  parts: [
    {
      id: "part1",
      title: "Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
      description: "Mỗi câu hỏi học sinh chỉ chọn một phương án đúng (0,25 điểm/câu).",
      type: "mcq",
      questions: [
        {
          id: "ms1_1",
          number: 1,
          text: "Điều gì xảy ra đối với hệ số ma sát trượt giữa hai mặt tiếp xúc nếu lực ép hai mặt đó tăng lên?",
          options: [
            { key: "A", text: "Tăng lên." },
            { key: "B", text: "Giảm đi." },
            { key: "C", text: "Không thay đổi." },
            { key: "D", text: "Không biết được." }
          ],
          answer: "C",
          explanation: "Hệ số ma sát trượt $\\mu_t$ chỉ phụ thuộc vào <strong>vật liệu và tình trạng của hai bề mặt tiếp xúc</strong>, không phụ thuộc vào lực ép $N$. Do đó khi lực ép tăng lên thì $\\mu_t$ <strong>không thay đổi</strong>. Chọn <strong>C</strong>."
        },
        {
          id: "ms1_2",
          number: 2,
          text: "Chọn biểu thức đúng về lực ma sát trượt:",
          options: [
            { key: "A", text: "$F_{\\text{mst}} = \\mu_t \\cdot \\vec{N}$." },
            { key: "B", text: "$\\vec{F}_{\\text{mst}} = -\\mu_t \\cdot \\vec{N}$." },
            { key: "C", text: "$F_{\\text{mst}} = \\mu_t \\cdot mg$." },
            { key: "D", text: "$F_{\\text{mst}} = \\mu_t \\cdot N$." }
          ],
          answer: "D",
          explanation: "Công thức tổng quát của độ lớn lực ma sát trượt là $F_{\\text{mst}} = \\mu_t \\cdot N$. Không viết dạng vectơ vì $\\vec{F}_{\\text{mst}} \\perp \\vec{N}$, và $N$ không phải lúc nào cũng bằng $mg$ (ví dụ trên mặt nghiêng hoặc có lực kéo xiên). Chọn <strong>D</strong>."
        },
        {
          id: "ms1_3",
          number: 3,
          text: "Trên các lốp ô tô, xe máy, xe đạp người ta làm các rãnh. Việc làm này nhằm mục đích chính đó là:",
          options: [
            { key: "A", text: "Để trang trí cho bánh xe đẹp hơn." },
            { key: "B", text: "Để giảm diện tích tiếp xúc với mặt đất, giúp xe đi nhanh hơn." },
            { key: "C", text: "Để làm giảm ma sát giúp xe đi nhanh hơn." },
            { key: "D", text: "Để làm tăng ma sát giúp xe không bị trơn trượt." }
          ],
          answer: "D",
          explanation: "Các rãnh trên lốp xe làm tăng độ nhám và thoát nước giữa lốp xe với mặt đường, nhằm <strong>tăng lực ma sát</strong> giúp xe bám đường, không bị trơn trượt. Chọn <strong>D</strong>."
        },
        {
          id: "ms1_4",
          number: 4,
          text: "Chỉ ra phát biểu <strong>sai</strong>. Độ lớn của lực ma sát trượt",
          options: [
            { key: "A", text: "phụ thuộc vào diện tích tiếp xúc của vật." },
            { key: "B", text: "không phụ thuộc vào tốc độ của vật." },
            { key: "C", text: "tỉ lệ với độ lớn của áp lực." },
            { key: "D", text: "phụ thuộc vào vật liệu và tính chất của hai mặt tiếp xúc." }
          ],
          answer: "A",
          explanation: "Độ lớn lực ma sát trượt $F_{\\text{mst}} = \\mu N$ <strong>không phụ thuộc vào diện tích tiếp xúc</strong> và tốc độ chuyển động của vật. Do đó phát biểu <strong>A</strong> là sai."
        },
        {
          id: "ms1_5",
          number: 5,
          text: "Một vật trượt trên một mặt phẳng, khi tốc độ của vật giảm thì hệ số ma sát giữa vật và mặt phẳng",
          options: [
            { key: "A", text: "giảm xuống." },
            { key: "B", text: "không đổi." },
            { key: "C", text: "tăng tỉ lệ với tốc độ của vật." },
            { key: "D", text: "tăng tỉ lệ với bình phương tốc độ của vật." }
          ],
          answer: "B",
          explanation: "Hệ số ma sát trượt $\\mu$ không phụ thuộc vào tốc độ chuyển động của vật nên <strong>không đổi</strong>. Chọn <strong>B</strong>."
        },
        {
          id: "ms1_6",
          number: 6,
          text: "Khi lực ép giữa hai mặt tiếp xúc tăng lên thì hệ số ma sát giữa hai mặt tiếp xúc",
          options: [
            { key: "A", text: "giảm đi." },
            { key: "B", text: "tăng lên." },
            { key: "C", text: "không thay đổi." },
            { key: "D", text: "không xác định được." }
          ],
          answer: "C",
          explanation: "Hệ số ma sát chỉ phụ thuộc bản chất và tình trạng của hai bề mặt tiếp xúc, <strong>không thay đổi</strong> khi lực ép tăng. (Chỉ có độ lớn lực ma sát trượt $F_{\\text{mst}} = \\mu N$ tăng lên). Chọn <strong>C</strong>."
        },
        {
          id: "ms1_7",
          number: 7,
          text: "Một vật có khối lượng $m$ trượt trên một mặt phẳng ngang. Biết hệ số ma sát trượt giữa vật và mặt phẳng là $\\mu$, gia tốc trọng trường $g$. Biểu thức xác định lực ma sát trượt là",
          options: [
            { key: "A", text: "$F_{\\text{mst}} = \\mu mg$." },
            { key: "B", text: "$F_{\\text{mst}} = \\mu g$." },
            { key: "C", text: "$F_{\\text{mst}} = \\mu m$." },
            { key: "D", text: "$F_{\\text{mst}} = mg$." }
          ],
          answer: "A",
          explanation: "Trên mặt phẳng nằm ngang (không có ngoại lực xiên), áp lực $N = P = mg$. Do đó $F_{\\text{mst}} = \\mu N = \\mu mg$. Chọn <strong>A</strong>."
        },
        {
          id: "ms1_8",
          number: 8,
          text: "Một vật đang nằm yên trên một mặt phẳng nằm ngang. Khi tác dụng lên vật một lực có phương nằm ngang, hướng từ trái sang phải, cường độ $2\\text{ N}$ thì vật vẫn nằm yên. Lực ma sát nghỉ tác dụng lên vật khi đó có:",
          options: [
            { key: "A", text: "phương nằm ngang, hướng từ phải sang trái, cường độ bằng $2\\text{ N}$." },
            { key: "B", text: "phương nằm ngang, hướng từ trái sang phải, cường độ bằng $2\\text{ N}$." },
            { key: "C", text: "phương nằm ngang, hướng từ phải sang trái, cường độ lớn hơn $2\\text{ N}$." },
            { key: "D", text: "phương nằm ngang, hướng từ trái sang phải, cường độ lớn hơn $2\\text{ N}$." }
          ],
          answer: "A",
          explanation: "Vì vật vẫn đứng yên nên lực ma sát nghỉ cân bằng với ngoại lực kéo theo phương ngang: cùng phương ngang, <strong>ngược chiều</strong> (từ phải sang trái) và có độ lớn bằng $2\\text{ N}$. Chọn <strong>A</strong>."
        },
        {
          id: "ms1_9",
          number: 9,
          text: "Phát biểu nào sau đây <strong>đúng</strong>?",
          options: [
            { key: "A", text: "Lực ma sát trượt luôn cản trở chuyển động tương đối của các vật." },
            { key: "B", text: "Chỉ có vật chuyển động mới chịu lực ma sát trượt." },
            { key: "C", text: "Một vật chịu ma sát nghỉ phải đứng yên." },
            { key: "D", text: "Phải có ma sát nghỉ giữa hai vật tương đối đứng yên." }
          ],
          answer: "A",
          explanation: "Theo định nghĩa, lực ma sát trượt xuất hiện ở mặt tiếp xúc khi có sự trượt tương đối và <strong>luôn cản trở chuyển động tương đối</strong> của các vật. Chọn <strong>A</strong>."
        },
        {
          id: "ms1_10",
          number: 10,
          text: "Một tủ lạnh có trọng lượng $890{,}0\\text{ N}$ chuyển động thẳng đều trên sàn nhà. Hệ số ma sát trượt giữa tủ lạnh và sàn nhà là $0{,}51$. Hỏi lực đẩy tủ lạnh theo phương ngang bằng bao nhiêu?",
          options: [
            { key: "A", text: "$890{,}0\\text{ N}$." },
            { key: "B", text: "$445{,}0\\text{ N}$." },
            { key: "C", text: "$453{,}9\\text{ N}$." },
            { key: "D", text: "$0\\text{ N}$." }
          ],
          answer: "C",
          explanation: "Vì tủ lạnh chuyển động thẳng đều trên sàn ngang nên lực đẩy cân bằng với lực ma sát trượt:<br>$$F = F_{\\text{mst}} = \\mu N = \\mu P = 0{,}51 \\times 890{,}0 = 453{,}9\\text{ N}$$<br>Chọn <strong>C</strong>."
        },
        {
          id: "ms1_11",
          number: 11,
          text: "Một xe tải có khối lượng $3\\text{ tấn}$ đang chuyển động trên đường nằm ngang, hệ số ma sát của xe tải với mặt đường là $0{,}1$. Lấy $g = 10\\text{ m/s}^2$. Độ lớn lực ma sát là:",
          options: [
            { key: "A", text: "$3000\\text{ N}$." },
            { key: "B", text: "$30000\\text{ N}$." },
            { key: "C", text: "$300\\text{ N}$." },
            { key: "D", text: "$30\\text{ N}$." }
          ],
          answer: "A",
          explanation: "Đổi $m = 3\\text{ tấn} = 3000\\text{ kg}$. Độ lớn lực ma sát:<br>$$F_{\\text{ms}} = \\mu mg = 0{,}1 \\times 3000 \\times 10 = 3000\\text{ N}$$<br>Chọn <strong>A</strong>."
        },
        {
          id: "ms1_12",
          number: 12,
          text: "Một toa tàu có khối lượng $60\\text{ tấn}$ chuyển động thẳng đều dưới tác dụng của lực kéo của đầu tàu theo phương nằm ngang $F = 4{,}5 \\cdot 10^4\\text{ N}$. Lấy $g = 10\\text{ m/s}^2$. Hệ số ma sát giữa tàu và đường ray là",
          options: [
            { key: "A", text: "$0{,}075$." },
            { key: "B", text: "$0{,}08$." },
            { key: "C", text: "$0{,}15$." },
            { key: "D", text: "$0{,}015$." }
          ],
          answer: "A",
          explanation: "Toa tàu chuyển động thẳng đều nên $F_{\\text{ms}} = F = 4{,}5 \\cdot 10^4\\text{ N}$.<br>Với $m = 60\\text{ tấn} = 6 \\cdot 10^4\\text{ kg}$:<br>$$\\mu = \\frac{F}{mg} = \\frac{4{,}5 \\cdot 10^4}{6 \\cdot 10^4 \\times 10} = 0{,}075$$<br>Chọn <strong>A</strong>."
        },
        {
          id: "ms1_13",
          number: 13,
          text: "Một xe lăn khi đẩy bằng lực $F = 20\\text{ N}$ nằm ngang thì xe chuyển động thẳng đều. Khi chất lên xe thêm một kiện hàng khối lượng $20\\text{ kg}$ nữa thì phải tác dụng lực $F' = 60\\text{ N}$ nằm ngang xe mới chuyển động thẳng đều. Tìm hệ số ma sát giữa bánh xe với mặt đường. Cho $g = 10\\text{ m/s}^2$.",
          options: [
            { key: "A", text: "$0{,}1$." },
            { key: "B", text: "$0{,}2$." },
            { key: "C", text: "$0{,}25$." },
            { key: "D", text: "$0{,}15$." }
          ],
          answer: "B",
          explanation: "Ta có:<br>• Lúc đầu: $F = \\mu mg = 20\\text{ N}$.<br>• Khi thêm $\\Delta m = 20\\text{ kg}$: $F' = \\mu(m + \\Delta m)g = 60\\text{ N}$.<br>Trừ hai vế: $F' - F = \\mu \\Delta m g \\Rightarrow 60 - 20 = \\mu \\cdot 20 \\cdot 10 \\Rightarrow \\mu = \\dfrac{40}{200} = 0{,}2$. Chọn <strong>B</strong>."
        },
        {
          id: "ms1_14",
          number: 14,
          text: "Khi một vận động viên trèo lên và trượt xuống một cây sào tre thẳng đứng bằng cả hai tay với tốc độ không đổi, lực ma sát mà anh ta chịu lần lượt là $f_1$ và $f_2$. Phát biểu nào sau đây <strong>đúng</strong>?",
          options: [
            { key: "A", text: "$f_1$ là lực ma sát trượt, $f_2$ là lực ma sát trượt." },
            { key: "B", text: "$f_1$ là lực ma sát nghỉ, $f_2$ là lực ma sát nghỉ." },
            { key: "C", text: "$f_1$ là lực ma sát nghỉ, $f_2$ là lực ma sát trượt." },
            { key: "D", text: "$f_1$ là lực ma sát trượt, $f_2$ là lực ma sát nghỉ." }
          ],
          answer: "C",
          explanation: "• Khi <strong>trèo lên</strong>: tay nắm chặt sào không trượt so với sào nên $f_1$ là <strong>lực ma sát nghỉ</strong> (đóng vai trò lực đẩy người lên).<br>• Khi <strong>trượt xuống</strong>: tay trượt dọc theo thân sào nên $f_2$ là <strong>lực ma sát trượt</strong>.<br>Chọn <strong>C</strong>."
        },
        {
          id: "ms1_15",
          number: 15,
          text: "Khi một vận động viên trèo lên và trượt xuống một cây sào tre thẳng đứng bằng cả hai tay với tốc độ không đổi, lực ma sát mà anh ta chịu lần lượt là $f_1$ và $f_2$. Mối quan hệ giữa $f_1$ và $f_2$ là",
          options: [
            { key: "A", text: "$f_1$ hướng xuống, $f_2$ hướng lên, $f_1 = f_2$." },
            { key: "B", text: "$f_1$ hướng xuống, $f_2$ hướng lên, $f_1 > f_2$." },
            { key: "C", text: "$f_1$ hướng lên trên, $f_2$ hướng lên trên, $f_1 = f_2$." },
            { key: "D", text: "$f_1$ hướng lên trên, $f_2$ hướng xuống dưới, $f_1 = f_2$." }
          ],
          answer: "C",
          explanation: "Trong cả hai quá trình vận động viên đều chuyển động với <strong>tốc độ không đổi</strong> (thẳng đều), nên theo phương thẳng đứng lực ma sát luôn cân bằng với trọng lực $\\vec{P}$ hướng xuống. Do đó cả $f_1$ và $f_2$ đều <strong>hướng lên trên</strong> và có độ lớn $f_1 = f_2 = P$. Chọn <strong>C</strong>."
        },
        {
          id: "ms1_16",
          number: 16,
          text: "Một thùng hàng nặng $54\\text{ kg}$ đặt trên một sàn nằm ngang. Người ta cần đẩy thùng hàng bằng lực đẩy có độ lớn nhỏ nhất bằng $108\\text{ N}$ để thùng hàng bắt đầu chuyển động. Lấy $g = 10\\text{ m/s}^2$. Độ lớn lực ép giữa sàn và thùng hàng là",
          options: [
            { key: "A", text: "$108\\text{ N}$." },
            { key: "B", text: "$540\\text{ N}$." },
            { key: "C", text: "$432\\text{ N}$." },
            { key: "D", text: "$648\\text{ N}$." }
          ],
          answer: "B",
          explanation: "Thùng hàng đặt trên sàn nằm ngang nên lực ép (áp lực) có độ lớn bằng trọng lượng:<br>$$N = P = mg = 54 \\times 10 = 540\\text{ N}$$<br>Chọn <strong>B</strong>."
        },
        {
          id: "ms1_17",
          number: 17,
          text: "Một thùng hàng nặng $54\\text{ kg}$ đặt trên một sàn nằm ngang. Người ta cần đẩy thùng hàng bằng lực đẩy có độ lớn nhỏ nhất bằng $108\\text{ N}$ để thùng hàng bắt đầu chuyển động. Lấy $g = 10\\text{ m/s}^2$. Lực ma sát nghỉ cực đại tác dụng lên thùng là",
          options: [
            { key: "A", text: "$108\\text{ N}$." },
            { key: "B", text: "$540\\text{ N}$." },
            { key: "C", text: "$432\\text{ N}$." },
            { key: "D", text: "$648\\text{ N}$." }
          ],
          answer: "A",
          explanation: "Lực đẩy nằm ngang nhỏ nhất để vật bắt đầu chuyển động chính bằng lực ma sát nghỉ cực đại:<br>$$F_{\\text{msn max}} = 108\\text{ N}$$<br>Chọn <strong>A</strong>."
        },
        {
          id: "ms1_18",
          number: 18,
          text: "Một thùng hàng nặng $54\\text{ kg}$ đặt trên một sàn nằm ngang. Người ta cần đẩy thùng hàng bằng lực đẩy có độ lớn nhỏ nhất bằng $108\\text{ N}$ để thùng hàng bắt đầu chuyển động. Lấy $g = 10\\text{ m/s}^2$. Coi lực ma sát trượt bằng lực ma sát nghỉ cực đại. Hệ số ma sát trượt giữa thùng và sàn là",
          options: [
            { key: "A", text: "$0{,}2\\text{ N/m}^2$." },
            { key: "B", text: "$5\\text{ N/m}^2$." },
            { key: "C", text: "$0{,}2$." },
            { key: "D", text: "$5$." }
          ],
          answer: "C",
          explanation: "Ta có $F_{\\text{mst}} = F_{\\text{msn max}} = 108\\text{ N}$ và $N = mg = 540\\text{ N}$.<br>$$\\mu = \\frac{F_{\\text{mst}}}{N} = \\frac{108}{540} = 0{,}2$$<br>Lưu ý: hệ số ma sát <strong>không có đơn vị</strong> (loại A). Chọn <strong>C</strong>."
        },
        {
          id: "ms1_19",
          number: 19,
          text: "(Luyện tập thêm – IPclass) Một vật có trọng lượng $100\\text{ N}$ đặt trên mặt phẳng nghiêng góc $\\alpha = 30^\\circ$ thì vật đứng yên. Độ lớn lực ma sát nghỉ tác dụng lên vật là",
          options: [
            { key: "A", text: "$50\\sqrt{3}\\text{ N}$." },
            { key: "B", text: "$50\\text{ N}$." },
            { key: "C", text: "$25\\text{ N}$." },
            { key: "D", text: "$100\\text{ N}$." }
          ],
          answer: "B",
          explanation: "Vật đứng yên trên mặt phẳng nghiêng nên lực ma sát nghỉ cân bằng với thành phần trọng lực song song mặt phẳng nghiêng:<br>$$F_{\\text{msn}} = P \\sin 30^\\circ = 100 \\times 0{,}5 = 50\\text{ N}$$<br>Chọn <strong>B</strong>."
        },
        {
          id: "ms1_20",
          number: 20,
          text: "(Luyện tập thêm – IPclass) Một vật có khối lượng $8\\text{ kg}$ chuyển động thẳng đều trên mặt sàn nằm ngang dưới tác dụng của lực kéo có độ lớn $60\\text{ N}$ có phương nằm ngang. Lấy $g = 10\\text{ m/s}^2$. Hệ số ma sát giữa vật và mặt sàn bằng",
          options: [
            { key: "A", text: "$0{,}75$." },
            { key: "B", text: "$0{,}075$." },
            { key: "C", text: "$0{,}13$." },
            { key: "D", text: "$0{,}013$." }
          ],
          answer: "A",
          explanation: "Chuyển động thẳng đều nên $F_{\\text{mst}} = F = 60\\text{ N}$.<br>$$\\mu = \\frac{F_{\\text{mst}}}{mg} = \\frac{60}{8 \\times 10} = 0{,}75$$<br>Chọn <strong>A</strong>."
        }
      ]
    },
    {
      id: "part2",
      title: "Phần II. Câu trắc nghiệm đúng sai",
      description: "Trong mỗi ý a), b), c), d) ở mỗi câu, học sinh chọn Đúng hoặc Sai (Tối đa 1,0 điểm/câu).",
      type: "tf",
      questions: [
        {
          id: "ms2_1",
          number: 1,
          text: "Một xe có khối lượng $m = 5\\text{ tấn}$ đang đứng yên trên mặt phẳng nghiêng góc $\\theta = 30^\\circ$ so với phương ngang như hình vẽ. Lấy $g = 9{,}8\\text{ m/s}^2$.",
          svg: FRICTION_SVGS.inclinedCar,
          statements: [
            {
              key: "a",
              text: "Trọng lượng của xe là $49\\text{ kN}$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> $P = mg = 5000 \\times 9{,}8 = 49000\\text{ N} = 49\\text{ kN}$."
            },
            {
              key: "b",
              text: "Thành phần trọng lực vuông góc với mặt phẳng nghiêng có độ lớn là $24{,}5\\text{ kN}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Thành phần vuông góc là $P_\\perp = P\\cos 30^\\circ = 49 \\cdot \\dfrac{\\sqrt{3}}{2} = 24{,}5\\sqrt{3}\\text{ kN}$ (không phải $24{,}5\\text{ kN}$)."
            },
            {
              key: "c",
              text: "Thành phần trọng lực song song với mặt phẳng nghiêng có độ lớn là $24{,}5\\sqrt{3}\\text{ kN}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Thành phần song song là $P_\\parallel = P\\sin 30^\\circ = 49 \\times 0{,}5 = 24{,}5\\text{ kN}$."
            },
            {
              key: "d",
              text: "Độ lớn lực ma sát nghỉ tác dụng lên xe lớn hơn trọng lượng của xe.",
              answer: false,
              explanation: "<strong>Sai.</strong> Xe đứng yên nên $F_{\\text{msn}} = P\\sin 30^\\circ = 24{,}5\\text{ kN} < P = 49\\text{ kN}$."
            }
          ]
        },
        {
          id: "ms2_2",
          number: 2,
          text: "Nhà máy A sử dụng băng tải A nằm ngang để vận chuyển phôi, phôi di chuyển với tốc độ không đổi theo băng tải. Nhà máy B sử dụng băng tải B nghiêng để vận chuyển phôi lên trên, phôi di chuyển với tốc độ không đổi theo băng tải.",
          svg: FRICTION_SVGS.conveyor,
          statements: [
            {
              key: "a",
              text: "Phôi đang chuyển động nên trong cả hai trường hợp A và B, phôi đều chịu ma sát theo hướng ngược lại với hướng chuyển động.",
              answer: false,
              explanation: "<strong>Sai.</strong> Phôi đứng yên tương đối trên băng tải A (chuyển động đều, không chịu ma sát); trên băng tải B nghiêng, lực ma sát nghỉ hướng <strong>lên trên</strong> (cùng chiều chuyển động)."
            },
            {
              key: "b",
              text: "Vì phôi đang chuyển động nên trong cả hai trường hợp A và B, phôi đều chịu ma sát cùng hướng với hướng chuyển động.",
              answer: false,
              explanation: "<strong>Sai.</strong> Trên băng tải A nằm ngang chuyển động đều, không có lực nào kéo phôi theo phương ngang nên lực ma sát bằng $0$."
            },
            {
              key: "c",
              text: "Phôi của nhà máy A không chịu tác dụng của lực ma sát.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Băng tải A nằm ngang chạy đều nên phôi không có xu hướng trượt so với băng tải $\\Rightarrow F_{\\text{ms}} = 0$."
            },
            {
              key: "d",
              text: "Do phôi của nhà máy B có xu hướng chuyển động tương đối trượt xuống băng tải nên phôi chịu lực ma sát nghỉ dọc theo bề mặt nghiêng hướng lên.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Thành phần trọng lực kéo phôi trượt xuống dốc nên băng tải tác dụng lực ma sát nghỉ hướng lên trên giữ phôi không trượt."
            }
          ]
        },
        {
          id: "ms2_3",
          number: 3,
          text: "Như thể hiện trong Hình A, một khối gỗ nặng $20\\text{ N}$ được đặt trên một mặt bàn nằm ngang. Một lực kéo ngang $F$ tác dụng vào khối gỗ, lực này tăng dần theo thời gian. Cảm biến hiển thị đồ thị mối quan hệ giữa lực ma sát tác dụng lên khối gỗ khi $F$ thay đổi như Hình B.",
          svg: FRICTION_SVGS.frictionGraph,
          statements: [
            {
              key: "a",
              text: "Khi lực $F$ tăng dần đến $10\\text{ N}$, khối gỗ vẫn đứng yên.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Từ đồ thị, lực ma sát nghỉ cực đại là $F_{\\text{msn max}} = 12\\text{ N}$. Khi $F = 10\\text{ N} < 12\\text{ N}$ thì vật vẫn đứng yên."
            },
            {
              key: "b",
              text: "Khi lực $F$ tăng dần đến $11\\text{ N}$, khối gỗ đã chuyển động.",
              answer: false,
              explanation: "<strong>Sai.</strong> Vì $11\\text{ N} < F_{\\text{msn max}} = 12\\text{ N}$ nên khối gỗ vẫn chưa trượt."
            },
            {
              key: "c",
              text: "Hệ số ma sát trượt giữa khối gỗ và mặt bàn nằm ngang là $0{,}6$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Khi vật đã trượt (đoạn nằm ngang), $F_{\\text{mst}} = 10\\text{ N}$. Suy ra $\\mu = \\dfrac{F_{\\text{mst}}}{P} = \\dfrac{10}{20} = 0{,}5$ (không phải $0{,}6$)."
            },
            {
              key: "d",
              text: "Khi lực $F$ tăng đến $13\\text{ N}$ thì lực ma sát tác dụng lên vật vẫn giữ nguyên ở mức $10\\text{ N}$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Khi $F = 13\\text{ N} > 12\\text{ N}$, vật đã trượt nên lực ma sát là ma sát trượt không đổi bằng $10\\text{ N}$."
            }
          ]
        },
        {
          id: "ms2_4",
          number: 4,
          text: "Giữ một chiếc cốc bằng tay sao cho cốc đứng yên trong không khí theo chiều thẳng đứng.",
          statements: [
            {
              key: "a",
              text: "Lực ma sát tác dụng vào cốc có phương thẳng đứng hướng lên trên.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Trọng lực kéo cốc xuống dưới nên tay tác dụng lực ma sát nghỉ hướng thẳng đứng lên trên giữ cốc đứng yên."
            },
            {
              key: "b",
              text: "Lực ma sát tác dụng vào cốc có độ lớn bằng trọng lượng của cốc.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Cốc cân bằng theo phương thẳng đứng nên $F_{\\text{msn}} = P$."
            },
            {
              key: "c",
              text: "Tay càng nắm chặt, lực ma sát tác dụng vào cốc càng lớn.",
              answer: false,
              explanation: "<strong>Sai.</strong> Cốc vẫn đứng yên nên lực ma sát nghỉ thực tế vẫn luôn bằng trọng lượng $P$ của cốc (không đổi). Nắm chặt chỉ làm tăng lực ma sát nghỉ <strong>cực đại</strong>."
            },
            {
              key: "d",
              text: "Tay cầm càng chặt thì lực ma sát nghỉ cực đại giữa cốc và tay càng lớn.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Tay nắm chặt làm tăng áp lực $N$, do đó tăng giá trị ma sát nghỉ cực đại $F_{\\text{msn max}} = \\mu_n N$."
            }
          ]
        },
        {
          id: "ms2_5",
          number: 5,
          text: "(Luyện tập thêm – IPclass) Một vật có khối lượng $10\\text{ kg}$ đang chuyển động đều với vận tốc $2\\text{ m/s}$ thì đi vào vùng cát. Vật chuyển động chậm dần đều và dừng lại sau khi đi được quãng đường $0{,}5\\text{ m}$. Lấy $g = 10\\text{ m/s}^2$. Chọn chiều dương là chiều chuyển động ban đầu.",
          statements: [
            {
              key: "a",
              text: "Gia tốc của vật khi chuyển động chậm dần là $-4\\text{ m/s}^2$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Áp dụng $v^2 - v_0^2 = 2as \\Rightarrow 0 - 2^2 = 2a(0{,}5) \\Rightarrow a = -4\\text{ m/s}^2$."
            },
            {
              key: "b",
              text: "Thời gian vật chuyển động từ khi vào vùng cát đến khi dừng lại là $2\\text{ s}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> $t = \\dfrac{v - v_0}{a} = \\dfrac{0 - 2}{-4} = 0{,}5\\text{ s}$."
            },
            {
              key: "c",
              text: "Hệ số ma sát trượt giữa vật và cát là $0{,}4$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Ta có $|a| = \\mu g \\Rightarrow \\mu = \\dfrac{4}{10} = 0{,}4$."
            },
            {
              key: "d",
              text: "Lực ma sát trượt giữa vật và cát có độ lớn là $50\\text{ N}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> $F_{\\text{mst}} = m|a| = 10 \\times 4 = 40\\text{ N}$."
            }
          ]
        }
      ]
    },
    {
      id: "part3",
      title: "Phần III. Câu trắc nghiệm trả lời ngắn",
      description: "Học sinh điền đáp số dạng số nguyên hoặc số thập phân (0,25 điểm/câu).",
      type: "short",
      questions: [
        {
          id: "ms3_1",
          number: 1,
          text: "Như thể hiện trong hình, một khối gỗ được đặt trên một mặt phẳng nằm ngang và có hai lực bên ngoài $F_1 = 10\\text{ N},\\ F_2 = 2\\text{ N}$ ngược chiều tác dụng làm khối gỗ đang đứng yên. Nếu bỏ lực $F_1$ đi thì độ lớn lực ma sát tác dụng lên khối gỗ là bao nhiêu N?",
          svg: FRICTION_SVGS.twoForcesBlock,
          answer: "2",
          acceptedAnswers: ["2"],
          unit: "N",
          explanation: "Lúc đầu hợp lực ngang tác dụng lên khối gỗ là $F_1 - F_2 = 8\\text{ N}$ mà vật vẫn đứng yên $\\Rightarrow F_{\\text{msn max}} \\ge 8\\text{ N}$.<br>Khi bỏ $F_1$, vật chỉ chịu lực $F_2 = 2\\text{ N} < 8\\text{ N}$ nên vật vẫn đứng yên và lực ma sát nghỉ có độ lớn bằng $F_2 = 2\\text{ N}$."
        },
        {
          id: "ms3_2",
          number: 2,
          text: "Một vật khối lượng $1{,}5\\text{ kg}$ đang trượt đều trên đường nằm ngang. Hệ số ma sát giữa vật và mặt đường là $0{,}18$. Lấy $g = 10\\text{ m/s}^2$. Lực kéo tác động vào vật theo phương ngang là bao nhiêu N? (làm tròn đến hàng phần mười)",
          answer: "2,7",
          acceptedAnswers: ["2,7", "2.7"],
          unit: "N",
          explanation: "Vật trượt đều nên lực kéo bằng lực ma sát trượt:<br>$$F = F_{\\text{mst}} = \\mu mg = 0{,}18 \\times 1{,}5 \\times 10 = 2{,}7\\text{ N}$$"
        },
        {
          id: "ms3_3",
          number: 3,
          sharedContext: "<strong>Dữ kiện chung cho Câu 3 và Câu 4:</strong> Để di chuyển một khối nặng $200\\text{ N}$ trên một mặt phẳng ngang, cần một lực đẩy theo phương ngang ít nhất là $100\\text{ N}$. Sau khi khối đã di chuyển, lực đẩy theo phương ngang chỉ cần $80\\text{ N}$ để giữ cho nó chuyển động với tốc độ không đổi.",
          text: "Lực ma sát nghỉ cực đại giữa khối và mặt phẳng ngang có độ lớn là bao nhiêu N?",
          answer: "100",
          acceptedAnswers: ["100"],
          unit: "N",
          explanation: "Lực đẩy nằm ngang nhỏ nhất để làm khối bắt đầu chuyển động chính bằng lực ma sát nghỉ cực đại: $F_{\\text{msn max}} = 100\\text{ N}$."
        },
        {
          id: "ms3_4",
          number: 4,
          text: "Hệ số ma sát trượt giữa khối và mặt phẳng là bao nhiêu? (làm tròn đến chữ số hàng phần chục)",
          answer: "0,4",
          acceptedAnswers: ["0,4", "0.4"],
          unit: "",
          explanation: "Khi khối chuyển động thẳng đều thì $F_{\\text{mst}} = 80\\text{ N}$. Với áp lực $N = P = 200\\text{ N}$:<br>$$\\mu = \\frac{F_{\\text{mst}}}{N} = \\frac{80}{200} = 0{,}4$$"
        },
        {
          id: "ms3_5",
          number: 5,
          sharedContext: "<strong>Dữ kiện chung cho Câu 5 và Câu 6:</strong> Một cái hòm khối lượng $m = 15{,}0\\text{ kg}$ đặt trên sàn nhà. Người ta kéo hòm bằng một lực $\\vec{F}$ hướng chếch lên và hợp với phương nằm ngang một góc $\\alpha = 20^\\circ$ như hình vẽ. Hòm chuyển động đều trên sàn nhà. Lấy $g = 9{,}81\\text{ m/s}^2$, biết hệ số ma sát trượt giữa hòm và sàn nhà là $\\mu = 0{,}3$.",
          text: "Tính độ lớn của lực $\\vec{F}$ với đơn vị N (làm tròn đến chữ số hàng phần chục).",
          svg: FRICTION_SVGS.angledPull,
          answer: "42,4",
          acceptedAnswers: ["42,4", "42.4"],
          unit: "N",
          explanation: "Vì hòm chuyển động đều nên:<br>• Theo phương thẳng đứng: $N + F\\sin 20^\\circ = mg \\Rightarrow N = mg - F\\sin 20^\\circ$.<br>• Theo phương ngang: $F\\cos 20^\\circ = F_{\\text{mst}} = \\mu(mg - F\\sin 20^\\circ)$.<br>Suy ra:<br>$$F = \\frac{\\mu mg}{\\cos 20^\\circ + \\mu\\sin 20^\\circ} = \\frac{0{,}3 \\times 15{,}0 \\times 9{,}81}{0{,}9397 + 0{,}3 \\times 0{,}3420} \\approx 42{,}4\\text{ N}$$"
        },
        {
          id: "ms3_6",
          number: 6,
          text: "Phản lực $N$ tác dụng lên hòm bằng bao nhiêu N? (làm tròn kết quả đến chữ số hàng đơn vị)",
          answer: "133",
          acceptedAnswers: ["133"],
          unit: "N",
          explanation: "Thay $F \\approx 42{,}4\\text{ N}$ vào biểu thức phản lực:<br>$$N = mg - F\\sin 20^\\circ = 15{,}0 \\times 9{,}81 - 42{,}4 \\times 0{,}3420 \\approx 147{,}15 - 14{,}50 \\approx 133\\text{ N}$$"
        }
      ]
    }
  ]
};

// =========================================================================
// 2. MỤC BỔ TRỢ: BÀI 0305 – LỰC MA SÁT (MAPSTUDY – THẦY VŨ NGỌC ANH)
// =========================================================================
const PHYSICS_MA_SAT_BOTRO_DATA = {
  id: "vatli10_botro_masat_vna",
  subjectId: "vatli",
  subjectName: "Vật lí 10",
  isSupplemental: true,
  title: "Bổ trợ: Bài 0305 – Lực ma sát (Mapstudy)",
  subtitle: "Luyện tập: 12 câu Bài tập tự luyện | Thi thử: 15 câu Bài thi online (VNA)",
  durationMinutes: 30,
  mockIds: null,
  // Phân tách tự động trong app.js: practiceParts = Phần Tự luyện (10 TN + 2 Đ/S), examParts = Phần Bài thi online (15 TN)
  splitByPartId: { practice: ["part3", "part2"], exam: ["part1"] },
  theory: `
    <div class="theory-grid">
      <div class="theory-item">
        <h4>Công thức giải nhanh bài tập Động lực học có ma sát</h4>
        <ul>
          <li>Kéo vật theo phương ngang: $a = \\dfrac{F - \\mu mg}{m} = \\dfrac{F}{m} - \\mu g$.</li>
          <li>Vật trượt chậm dần không có lực kéo: $a = -\\mu g$; quãng đường đi đến khi dừng: $s = \\dfrac{v_0^2}{2\\mu g}$; thời gian: $t = \\sqrt{\\dfrac{2s}{\\mu g}}$.</li>
        </ul>
      </div>
      <div class="theory-item">
        <h4>Kéo xiên &amp; Mặt phẳng nghiêng</h4>
        <ul>
          <li>Kéo chếch lên góc $\\alpha$: $N = mg - F\\sin\\alpha$, $a = \\dfrac{F\\cos\\alpha - \\mu(mg - F\\sin\\alpha)}{m}$.</li>
          <li>Trượt xuống mặt phẳng nghiêng góc $\\alpha$: $a = g(\\sin\\alpha - \\mu\\cos\\alpha)$. Nếu trượt đều ($a=0$) thì $\\mu = \\tan\\alpha$.</li>
        </ul>
      </div>
    </div>
  `,
  parts: [
    {
      id: "part1",
      title: "Phần I. Bài tập vận dụng (Tài liệu bổ trợ 1 – Mapstudy)",
      description: "15 câu trắc nghiệm từ cơ bản đến nâng cao về lực ma sát và chuyển động biến đổi đều.",
      type: "mcq",
      questions: [
        {
          id: "vna1_1",
          number: 1,
          text: "[VNA] Lực ma sát trượt",
          options: [
            { key: "A", text: "chỉ xuất hiện khi vật đang chuyển động chậm dần." },
            { key: "B", text: "phụ thuộc vào độ lớn của áp lực." },
            { key: "C", text: "tỉ lệ thuận với vận tốc của vật." },
            { key: "D", text: "phụ thuộc vào diện tích mặt tiếp xúc." }
          ],
          answer: "B",
          explanation: "Độ lớn lực ma sát trượt $F_{\\text{mst}} = \\mu N$ tỉ lệ thuận với độ lớn của áp lực $N$. Chọn <strong>B</strong>."
        },
        {
          id: "vna1_2",
          number: 2,
          text: "[VNA] Một vật đặt trên mặt bàn nằm ngang, tác dụng vào vật một lực $F$ có phương song song với mặt tiếp xúc, càng tăng lực tác dụng đặt vào vật sao cho vật vẫn đứng yên, trong trường hợp này thì lực ma sát nghỉ có giá trị",
          options: [
            { key: "A", text: "không đổi." },
            { key: "B", text: "càng tăng theo." },
            { key: "C", text: "càng giảm dần." },
            { key: "D", text: "tăng lên rồi giảm." }
          ],
          answer: "B",
          explanation: "Khi vật vẫn đứng yên thì $F_{\\text{msn}} = F$. Do đó khi tăng $F$ thì lực ma sát nghỉ <strong>càng tăng theo</strong> (cho đến khi đạt giá trị cực đại). Chọn <strong>B</strong>."
        },
        {
          id: "vna1_3",
          number: 3,
          text: "[VNA] Một vật trượt có ma sát trên một mặt phẳng nằm ngang. Nếu vận tốc của vật đó tăng lên $2$ lần thì độ lớn lực ma sát trượt giữa vật và mặt tiếp xúc sẽ",
          options: [
            { key: "A", text: "tăng 2 lần." },
            { key: "B", text: "tăng 4 lần." },
            { key: "C", text: "giảm 2 lần." },
            { key: "D", text: "không đổi." }
          ],
          answer: "D",
          explanation: "Độ lớn lực ma sát trượt không phụ thuộc vào vận tốc của vật nên <strong>không đổi</strong>. Chọn <strong>D</strong>."
        },
        {
          id: "vna1_4",
          number: 4,
          text: "[VNA] Trường hợp nào sau đây ma sát có lợi?",
          options: [
            { key: "A", text: "Ma sát làm mòn đĩa và xích xe đạp." },
            { key: "B", text: "Ma sát ở trục các bộ phận quay." },
            { key: "C", text: "Ma sát có thể làm cho ô tô vượt qua chỗ lầy." },
            { key: "D", text: "Ma sát sinh ra khi đẩy một vật trượt trên sàn." }
          ],
          answer: "C",
          explanation: "Lực ma sát giữa bánh xe và mặt đường giúp bánh xe bám đường, đẩy ô tô tiến lên vượt qua chỗ lầy (ma sát có lợi). Các phương án A, B, D đều là ma sát có hại. Chọn <strong>C</strong>."
        },
        {
          id: "vna1_5",
          number: 5,
          text: "[VNA] Phát biểu nào sau đây <strong>không đúng</strong> khi nói về lực ma sát nghỉ?",
          options: [
            { key: "A", text: "Lực ma sát nghỉ luôn xuất hiện ở bề mặt tiếp xúc giữa hai vật." },
            { key: "B", text: "Lực ma sát nghỉ giữ cho các điểm tiếp xúc của vật không trượt trên bề mặt." },
            { key: "C", text: "Một vật có thể đứng yên trên mặt phẳng nghiêng mà không cần đến lực ma sát nghỉ." },
            { key: "D", text: "Một vật có thể đứng yên trên mặt phẳng ngang mà không cần đến lực ma sát nghỉ." }
          ],
          answer: "C",
          explanation: "Trên mặt phẳng nghiêng, thành phần trọng lực $P\\sin\\alpha$ luôn kéo vật trượt xuống nên vật không thể tự đứng yên nếu không có lực ma sát nghỉ (hoặc ngoại lực giữ). Chọn <strong>C</strong>."
        },
        {
          id: "vna1_6",
          number: 6,
          text: "[VNA] Phát biểu nào sau đây <strong>đúng</strong>?",
          options: [
            { key: "A", text: "Lực ma sát trượt phụ thuộc diện tích mặt tiếp xúc." },
            { key: "B", text: "Lực ma sát trượt phụ thuộc vào tính chất của các mặt tiếp xúc." },
            { key: "C", text: "Khi một vật chịu tác dụng của ngoại lực mà vẫn đứng yên thì lực ma sát nghỉ lớn hơn hoặc bằng ngoại lực." },
            { key: "D", text: "Quyển sách nằm yên trên mặt bàn nằm ngang vì trọng lực và lực ma sát nghỉ tác dụng lên quyển sách cân bằng nhau." }
          ],
          answer: "B",
          explanation: "Độ lớn lực ma sát trượt phụ thuộc vào vật liệu và tính chất (độ nhám, tình trạng) của các mặt tiếp xúc. Chọn <strong>B</strong>."
        },
        {
          id: "vna1_7",
          number: 7,
          text: "[VNA] Một vật trượt có ma sát trên một mặt tiếp xúc nằm ngang. Nếu diện tích tiếp xúc của vật đó giảm $3$ lần thì độ lớn lực ma sát trượt giữa vật và mặt tiếp xúc sẽ",
          options: [
            { key: "A", text: "giảm 3 lần." },
            { key: "B", text: "tăng 3 lần." },
            { key: "C", text: "giảm 6 lần." },
            { key: "D", text: "không thay đổi." }
          ],
          answer: "D",
          explanation: "Lực ma sát trượt không phụ thuộc vào diện tích tiếp xúc nên <strong>không thay đổi</strong>. Chọn <strong>D</strong>."
        },
        {
          id: "vna1_8",
          number: 8,
          text: "[VNA] Một xe lăn, khi được kéo bằng lực có độ lớn $F = 2\\text{ N}$ nằm ngang thì xe chuyển động đều. Khi chất lên xe một kiện hàng có khối lượng $2\\text{ kg}$ thì phải tác dụng lực $F' = 3F$ nằm ngang thì xe lăn mới chuyển động thẳng đều. Lấy $g = 10\\text{ m/s}^2$. Hệ số ma sát giữa xe lăn và mặt đường là",
          options: [
            { key: "A", text: "$0{,}4$." },
            { key: "B", text: "$0{,}2$." },
            { key: "C", text: "$0{,}1$." },
            { key: "D", text: "$0{,}3$." }
          ],
          answer: "B",
          explanation: "Ta có $F = \\mu mg = 2\\text{ N}$ và $F' = \\mu(m + 2)g = 3F = 6\\text{ N}$.<br>Trừ hai phương trình: $2\\mu g = 4 \\Rightarrow \\mu = \\dfrac{4}{2 \\times 10} = 0{,}2$. Chọn <strong>B</strong>."
        },
        {
          id: "vna1_9",
          number: 9,
          text: "[VNA] Một tủ lạnh có trọng lượng $890\\text{ N}$ chuyển động thẳng đều trên sàn nhà. Hệ số ma sát trượt giữa tủ lạnh và sàn nhà là $0{,}51$. Hỏi độ lớn lực đẩy tủ lạnh theo phương ngang bằng bao nhiêu?",
          options: [
            { key: "A", text: "$428{,}7\\text{ N}$." },
            { key: "B", text: "$453{,}9\\text{ N}$." },
            { key: "C", text: "$416{,}8\\text{ N}$." },
            { key: "D", text: "$438{,}5\\text{ N}$." }
          ],
          answer: "B",
          explanation: "Chuyển động thẳng đều nên $F = F_{\\text{mst}} = \\mu P = 0{,}51 \\times 890 = 453{,}9\\text{ N}$. Chọn <strong>B</strong>."
        },
        {
          id: "vna1_10",
          number: 10,
          text: "[VNA] Một vật có khối lượng $2\\text{ kg}$ được đặt trên một bàn dài nằm ngang. Tác dụng lên vật một lực có độ lớn $5\\text{ N}$ theo phương song song với mặt bàn trong khoảng thời gian $2\\text{ s}$ rồi thôi tác dụng lực. Biết hệ số ma sát giữa vật và mặt bàn là $0{,}2$. Lấy $g = 10\\text{ m/s}^2$. Tính quãng đường tổng cộng mà vật đi được cho đến khi dừng lại.",
          options: [
            { key: "A", text: "$0{,}25\\text{ m}$." },
            { key: "B", text: "$1{,}25\\text{ m}$." },
            { key: "C", text: "$1\\text{ m}$." },
            { key: "D", text: "$0{,}75\\text{ m}$." }
          ],
          answer: "B",
          explanation: "• Lực ma sát: $F_{\\text{ms}} = \\mu mg = 0{,}2 \\times 2 \\times 10 = 4\\text{ N}$.<br>• <strong>Giai đoạn 1 ($2\\text{ s}$ có lực kéo):</strong> $a_1 = \\dfrac{5 - 4}{2} = 0{,}5\\text{ m/s}^2 \\Rightarrow v_1 = a_1 t_1 = 1\\text{ m/s}$ và $s_1 = \\dfrac{1}{2}a_1 t_1^2 = 1\\text{ m}$.<br>• <strong>Giai đoạn 2 (ngừng kéo):</strong> $a_2 = -\\mu g = -2\\text{ m/s}^2 \\Rightarrow s_2 = \\dfrac{0 - v_1^2}{2a_2} = \\dfrac{-1}{-4} = 0{,}25\\text{ m}$.<br>Tổng quãng đường: $s = s_1 + s_2 = 1 + 0{,}25 = 1{,}25\\text{ m}$. Chọn <strong>B</strong>."
        },
        {
          id: "vna1_11",
          number: 11,
          text: "[VNA] Một vật có khối lượng $1{,}5\\text{ kg}$ được đặt nằm yên trên một bàn dài nằm ngang. Biết hệ số ma sát trượt giữa vật và mặt bàn là $0{,}2$. Lấy $g = 10\\text{ m/s}^2$. Tác dụng lên vật một lực $4{,}5\\text{ N}$ song song với mặt bàn. Tốc độ chuyển động của vật sau $2\\text{ giây}$ kể từ khi tác dụng lực bằng",
          options: [
            { key: "A", text: "$5\\text{ m/s}$." },
            { key: "B", text: "$2\\text{ m/s}$." },
            { key: "C", text: "$3\\text{ m/s}$." },
            { key: "D", text: "$1{,}5\\text{ m/s}$." }
          ],
          answer: "B",
          explanation: "$F_{\\text{ms}} = 0{,}2 \\times 1{,}5 \\times 10 = 3\\text{ N} \\Rightarrow a = \\dfrac{4{,}5 - 3}{1{,}5} = 1\\text{ m/s}^2$.<br>Tốc độ sau $2\\text{ s}$: $v = at = 1 \\times 2 = 2\\text{ m/s}$. Chọn <strong>B</strong>."
        },
        {
          id: "vna1_12",
          number: 12,
          text: "[VNA] Một vật chuyển động chậm dần đều, trượt được quãng đường $96\\text{ m}$ thì dừng lại. Trong quá trình chuyển động, lực ma sát trượt giữa vật và mặt phẳng tiếp xúc có độ lớn bằng $0{,}12$ lần trọng lượng của vật. Lấy $g = 10\\text{ m/s}^2$. Thời gian chuyển động của vật là",
          options: [
            { key: "A", text: "$16{,}25\\text{ s}$." },
            { key: "B", text: "$15{,}26\\text{ s}$." },
            { key: "C", text: "$21{,}65\\text{ s}$." },
            { key: "D", text: "$12{,}65\\text{ s}$." }
          ],
          answer: "D",
          explanation: "Gia tốc hãm: $|a| = \\dfrac{F_{\\text{ms}}}{m} = \\dfrac{0{,}12mg}{m} = 1{,}2\\text{ m/s}^2$.<br>Từ $s = \\dfrac{1}{2}|a|t^2 \\Rightarrow t = \\sqrt{\\dfrac{2s}{|a|}} = \\sqrt{\\dfrac{2 \\times 96}{1{,}2}} = \\sqrt{160} \\approx 12{,}65\\text{ s}$. Chọn <strong>D</strong>."
        },
        {
          id: "vna1_13",
          number: 13,
          text: "[VNA] Một vật có khối lượng $400\\text{ g}$ đặt trên mặt bàn nằm ngang. Hệ số ma sát trượt giữa vật và mặt bàn là $0{,}3$. Vật bắt đầu được kéo đi bằng một lực $F = 2\\text{ N}$ có phương nằm ngang. Lấy $g = 10\\text{ m/s}^2$. Quãng đường mà vật đi được sau $1\\text{ s}$ là bao nhiêu?",
          options: [
            { key: "A", text: "$0{,}4\\text{ m}$." },
            { key: "B", text: "$0{,}8\\text{ m}$." },
            { key: "C", text: "$1{,}0\\text{ m}$." },
            { key: "D", text: "$1{,}25\\text{ m}$." }
          ],
          answer: "C",
          explanation: "Đổi $m = 0{,}4\\text{ kg}$. Lực ma sát $F_{\\text{ms}} = 0{,}3 \\times 0{,}4 \\times 10 = 1{,}2\\text{ N}$.<br>Gia tốc: $a = \\dfrac{2 - 1{,}2}{0{,}4} = 2\\text{ m/s}^2 \\Rightarrow s = \\dfrac{1}{2}at^2 = \\dfrac{1}{2} \\times 2 \\times 1^2 = 1{,}0\\text{ m}$. Chọn <strong>C</strong>."
        },
        {
          id: "vna1_14",
          number: 14,
          text: "[VNA] Đẩy một cái thùng có khối lượng $50\\text{ kg}$ theo phương ngang với lực $150\\text{ N}$ làm thùng chuyển động. Cho biết hệ số ma sát trượt giữa thùng và mặt sàn là $0{,}2$. Gia tốc của thùng là bao nhiêu? Lấy $g = 10\\text{ m/s}^2$.",
          options: [
            { key: "A", text: "$1{,}00\\text{ m/s}^2$." },
            { key: "B", text: "$1{,}01\\text{ m/s}^2$." },
            { key: "C", text: "$1{,}02\\text{ m/s}^2$." },
            { key: "D", text: "$1{,}04\\text{ m/s}^2$." }
          ],
          answer: "A",
          explanation: "$F_{\\text{ms}} = 0{,}2 \\times 50 \\times 10 = 100\\text{ N} \\Rightarrow a = \\dfrac{150 - 100}{50} = 1{,}00\\text{ m/s}^2$. Chọn <strong>A</strong>."
        },
        {
          id: "vna1_15",
          number: 15,
          text: "[VNA] Một người dùng dây kéo một vật có khối lượng $100\\text{ kg}$ trượt trên mặt sàn nằm ngang với lực kéo $F = 100\\sqrt{3}\\text{ N}$. Dây nghiêng một góc $30^\\circ$ so với phương ngang. Hệ số ma sát giữa vật và sàn là $0{,}05$. Lấy $g = 10\\text{ m/s}^2$. Sau $4\\text{ s}$ vật đạt được vận tốc bằng bao nhiêu?",
          options: [
            { key: "A", text: "$1\\text{ m/s}$." },
            { key: "B", text: "$2\\text{ m/s}$." },
            { key: "C", text: "$3\\text{ m/s}$." },
            { key: "D", text: "một đáp án khác." }
          ],
          answer: "D",
          explanation: "• Thành phần ngang: $F_x = 100\\sqrt{3}\\cos 30^\\circ = 150\\text{ N}$.<br>• Phản lực: $N = mg - F\\sin 30^\\circ = 1000 - 50\\sqrt{3} \\approx 913{,}4\\text{ N}$.<br>• $F_{\\text{ms}} = 0{,}05 \\times 913{,}4 \\approx 45{,}67\\text{ N} \\Rightarrow a = \\dfrac{150 - 45{,}67}{100} \\approx 1{,}043\\text{ m/s}^2$.<br>• Sau $4\\text{ s}$: $v = at \\approx 4{,}17\\text{ m/s}$ (khác $1, 2, 3\\text{ m/s}$). Chọn <strong>D</strong>."
        }
      ]
    },
    {
      id: "part3",
      title: "Phần II. Bài tập tự luyện (Tài liệu bổ trợ 2 – Mapstudy)",
      description: "10 câu trắc nghiệm tự luyện củng cố toàn diện lý thuyết & bài tập.",
      type: "mcq",
      questions: [
        {
          id: "vna2_1",
          number: 16,
          text: "[VNA] Phát biểu nào sau đây <strong>không đúng</strong>? Độ lớn của lực ma sát trượt",
          options: [
            { key: "A", text: "phụ thuộc vào diện tích tiếp xúc của vật." },
            { key: "B", text: "không phụ thuộc vào tốc độ của vật." },
            { key: "C", text: "tỉ lệ với độ lớn của áp lực." },
            { key: "D", text: "phụ thuộc vào vật liệu và tính chất của hai mặt tiếp xúc." }
          ],
          answer: "A",
          explanation: "Độ lớn lực ma sát trượt <strong>không phụ thuộc diện tích tiếp xúc</strong>. Chọn <strong>A</strong>."
        },
        {
          id: "vna2_2",
          number: 17,
          text: "[VNA] Chọn ý <strong>sai</strong>. Lực ma sát nghỉ",
          options: [
            { key: "A", text: "có hướng ngược với hướng của lực tác dụng có xu hướng làm vật chuyển động." },
            { key: "B", text: "có độ lớn bằng độ lớn của lực tác dụng có xu hướng làm vật chuyển động, khi vật còn chưa chuyển động." },
            { key: "C", text: "có phương song song với mặt tiếp xúc." },
            { key: "D", text: "là một lực luôn có hại." }
          ],
          answer: "D",
          explanation: "Lực ma sát nghỉ thường <strong>có lợi</strong> (giúp con người bước đi, cầm nắm đồ vật, giúp xe chuyển động tiến về phía trước). Chọn <strong>D</strong>."
        },
        {
          id: "vna2_3",
          number: 18,
          text: "[VNA] Một vật có khối lượng $m$ trượt trên mặt phẳng ngang. Biết hệ số ma sát trượt giữa vật và mặt phẳng là $\\mu$, gia tốc trọng trường $g$. Biểu thức xác định lực ma sát trượt là",
          options: [
            { key: "A", text: "$F_{\\text{mst}} = \\mu mg$." },
            { key: "B", text: "$F_{\\text{mst}} = \\mu g$." },
            { key: "C", text: "$F_{\\text{mst}} = \\mu m$." },
            { key: "D", text: "$F_{\\text{mst}} = mg$." }
          ],
          answer: "A",
          explanation: "Trên mặt phẳng nằm ngang: $N = mg \\Rightarrow F_{\\text{mst}} = \\mu N = \\mu mg$. Chọn <strong>A</strong>."
        },
        {
          id: "vna2_4",
          number: 19,
          text: "[VNA] Hệ số ma sát trượt",
          options: [
            { key: "A", text: "không phụ thuộc vào vật liệu và tính chất của hai mặt tiếp xúc." },
            { key: "B", text: "luôn bằng với hệ số ma sát nghỉ." },
            { key: "C", text: "không có đơn vị." },
            { key: "D", text: "có giá trị lớn nhất bằng 1." }
          ],
          answer: "C",
          explanation: "Vì $\\mu = \\dfrac{F_{\\text{mst}}}{N}$ là tỉ số hai lực cùng đơn vị N nên hệ số ma sát trượt <strong>không có đơn vị</strong>. Chọn <strong>C</strong>."
        },
        {
          id: "vna2_5",
          number: 20,
          text: "[VNA] Điều gì xảy ra đối với hệ số ma sát giữa hai mặt tiếp xúc nếu lực pháp tuyến ép hai mặt tiếp xúc tăng lên?",
          options: [
            { key: "A", text: "Tăng lên." },
            { key: "B", text: "Không đổi." },
            { key: "C", text: "Giảm đi." },
            { key: "D", text: "Có thể tăng lên hoặc giảm đi." }
          ],
          answer: "B",
          explanation: "Hệ số ma sát chỉ phụ thuộc bản chất và tình trạng hai bề mặt tiếp xúc, không phụ thuộc lực ép nên <strong>không đổi</strong>. Chọn <strong>B</strong>."
        },
        {
          id: "vna2_6",
          number: 21,
          text: "[VNA] Cho các hiện tượng sau: (1) Khi đi trên sàn đá hoa mới lau dễ bị ngã; (2) Ô tô đi trên đường đất mềm có bùn dễ bị sa lầy; (3) Giày đi mãi đế bị mòn gót; (4) Phải bôi nhựa thông vào dây cung ở cần kéo nhị (đàn cò). Số hiện tượng mô tả ma sát <strong>có lợi</strong> là",
          options: [
            { key: "A", text: "$1$." },
            { key: "B", text: "$2$." },
            { key: "C", text: "$3$." },
            { key: "D", text: "$4$." }
          ],
          answer: "A",
          explanation: "(1) và (2) là tác hại khi thiếu ma sát; (3) là ma sát có hại làm mòn đế giày; chỉ có <strong>(4)</strong> bôi nhựa thông để tăng ma sát giúp đàn phát ra âm thanh là mô tả ma sát có lợi. Chọn <strong>A</strong>."
        },
        {
          id: "vna2_7",
          number: 22,
          text: "[VNA] Chiều của lực ma sát nghỉ",
          options: [
            { key: "A", text: "ngược chiều với vận tốc của vật." },
            { key: "B", text: "ngược chiều với gia tốc của vật." },
            { key: "C", text: "ngược chiều với thành phần ngoại lực song song với mặt tiếp xúc." },
            { key: "D", text: "vuông góc với mặt tiếp xúc." }
          ],
          answer: "C",
          explanation: "Lực ma sát nghỉ luôn có chiều ngược với thành phần ngoại lực song song với mặt tiếp xúc (gây ra xu hướng trượt). Chọn <strong>C</strong>."
        },
        {
          id: "vna2_8",
          number: 23,
          text: "[VNA] Một viên bi a đỏ lúc đầu đứng yên trên bàn bi a (mặt phẳng nằm ngang, nhám). Sau khi cơ thủ đánh, viên bi a đỏ được truyền một vận tốc đầu, nó chuyển động chậm dần vì",
          options: [
            { key: "A", text: "Lực ma sát." },
            { key: "B", text: "Phản lực." },
            { key: "C", text: "Lực quán tính." },
            { key: "D", text: "Lực đàn hồi." }
          ],
          answer: "A",
          explanation: "Mặt bàn bi a nhám sinh ra <strong>lực ma sát</strong> ngược chiều chuyển động làm viên bi chuyển động chậm dần rồi dừng lại. Chọn <strong>A</strong>."
        },
        {
          id: "vna2_9",
          number: 24,
          text: "[VNA] Một vật khối lượng $2\\text{ kg}$ chuyển động thẳng nhanh dần đều trên mặt sàn nằm ngang với gia tốc là $0{,}2\\text{ m/s}^2$. Lực kéo tác dụng lên vật theo phương ngang là $4\\text{ N}$. Lấy $g = 10\\text{ m/s}^2$. Tìm hệ số ma sát.",
          options: [
            { key: "A", text: "$0{,}18$." },
            { key: "B", text: "$0{,}25$." },
            { key: "C", text: "$0{,}36$." },
            { key: "D", text: "$0{,}12$." }
          ],
          answer: "A",
          explanation: "Theo định luật II Newton: $F - \\mu mg = ma \\Rightarrow \\mu = \\dfrac{F - ma}{mg} = \\dfrac{4 - 2 \\times 0{,}2}{2 \\times 10} = \\dfrac{3{,}6}{20} = 0{,}18$. Chọn <strong>A</strong>."
        },
        {
          id: "vna2_10",
          number: 25,
          text: "[VNA] Một vật trượt đều đi xuống từ đỉnh của một mặt phẳng nghiêng cao $1{,}5\\text{ m}$, với vận tốc $0{,}5\\text{ m/s}$. Sau $5\\text{ s}$ thì vật đến chân mặt phẳng nghiêng. Tìm hệ số ma sát.",
          options: [
            { key: "A", text: "$0{,}75$." },
            { key: "B", text: "$2$." },
            { key: "C", text: "$1$." },
            { key: "D", text: "$1{,}5$." }
          ],
          answer: "A",
          explanation: "• Chiều dài dốc: $l = v \\cdot t = 0{,}5 \\times 5 = 2{,}5\\text{ m}$.<br>• $\\sin\\alpha = \\dfrac{h}{l} = \\dfrac{1{,}5}{2{,}5} = 0{,}6 \\Rightarrow \\cos\\alpha = 0{,}8 \\Rightarrow \\tan\\alpha = 0{,}75$.<br>• Vật trượt đều trên mặt phẳng nghiêng nên $mg\\sin\\alpha = \\mu mg\\cos\\alpha \\Rightarrow \\mu = \\tan\\alpha = 0{,}75$. Chọn <strong>A</strong>."
        }
      ]
    },
    {
      id: "part2",
      title: "Phần III. Trắc nghiệm Đúng / Sai nâng cao (Mapstudy)",
      description: "Xét tính đúng sai của các phát biểu a), b), c), d) ở mỗi câu.",
      type: "tf",
      questions: [
        {
          id: "vna2_11",
          number: 26,
          text: "[VNA] Một vật có khối lượng $10\\text{ kg}$ được kéo trượt trên mặt phẳng nằm ngang bằng lực kéo $50\\text{ N}$ theo phương ngang kể từ trạng thái nghỉ. Hệ số ma sát trượt giữa vật và mặt phẳng ngang là $0{,}05$. Lấy $g = 10\\text{ m/s}^2$. Biết chiều dương cùng chiều chuyển động của vật.",
          statements: [
            {
              key: "a",
              text: "Tổng hợp lực tác dụng lên vật là $0\\text{ N}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> $F_{\\text{mst}} = \\mu mg = 0{,}05 \\times 10 \\times 10 = 5\\text{ N} \\Rightarrow F_{\\text{hl}} = 50 - 5 = 45\\text{ N}$."
            },
            {
              key: "b",
              text: "Gia tốc của vật là $4{,}5\\text{ m/s}^2$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> $a = \\dfrac{F_{\\text{hl}}}{m} = \\dfrac{45}{10} = 4{,}5\\text{ m/s}^2$."
            },
            {
              key: "c",
              text: "Vận tốc của vật tại thời điểm $t = 2\\text{ s}$ là $10\\text{ m/s}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> $v = at = 4{,}5 \\times 2 = 9\\text{ m/s}$ (không phải $10\\text{ m/s}$)."
            },
            {
              key: "d",
              text: "Quãng đường vật đi được sau $4\\text{ s}$ là $36\\text{ m}$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> $s = \\dfrac{1}{2}at^2 = \\dfrac{1}{2} \\times 4{,}5 \\times 4^2 = 36\\text{ m}$."
            }
          ]
        },
        {
          id: "vna2_12",
          number: 27,
          text: "[VNA] Một quyển sách có khối lượng $0{,}5\\text{ kg}$ đặt trên mặt bàn nghiêng và được thả cho trượt xuống không vận tốc đầu. Cho biết góc nghiêng $\\alpha = 30^\\circ$ so với phương ngang và hệ số ma sát giữa quyển sách và mặt bàn là $\\mu = 0{,}4$. Lấy $g = 9{,}8\\text{ m/s}^2$. Biết chiều dương cùng chiều chuyển động của quyển sách.",
          statements: [
            {
              key: "a",
              text: "Lực ma sát có độ lớn xấp xỉ $1{,}7\\text{ N}$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> $F_{\\text{ms}} = \\mu mg\\cos 30^\\circ = 0{,}4 \\times 0{,}5 \\times 9{,}8 \\times \\dfrac{\\sqrt{3}}{2} \\approx 1{,}70\\text{ N}$."
            },
            {
              key: "b",
              text: "Gia tốc của quyển sách xấp xỉ $1{,}5\\text{ m/s}^2$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> $a = g(\\sin 30^\\circ - \\mu\\cos 30^\\circ) = 9{,}8(0{,}5 - 0{,}4 \\cdot 0{,}866) \\approx 1{,}51\\text{ m/s}^2$."
            },
            {
              key: "c",
              text: "Quãng đường quyển sách đi được sau $2\\text{ s}$ là $3{,}5\\text{ m}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> $s = \\dfrac{1}{2}at^2 \\approx \\dfrac{1}{2} \\times 1{,}51 \\times 2^2 \\approx 3{,}0\\text{ m}$ (không phải $3{,}5\\text{ m}$)."
            },
            {
              key: "d",
              text: "Tổng hợp lực tác dụng lên quyển sách là $0{,}5\\text{ N}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> $F_{\\text{hl}} = ma \\approx 0{,}5 \\times 1{,}51 \\approx 0{,}75\\text{ N}$."
            }
          ]
        }
      ]
    }
  ]
};
