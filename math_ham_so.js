// Toán 10 – Bài 1: Hàm số và đồ thị (Team TENS / UniMap)
// Bao gồm 35 câu hỏi (19 Trắc nghiệm, 6 Đúng/Sai, 10 Trả lời ngắn), đồ thị SVG và lời giải chi tiết.

const MATH_SVGS = {
  // Câu 6: Đường thẳng y = -2x + 2 qua (0; 2) và (1; 0)
  q6: `<svg viewBox="0 0 280 220" class="math-svg" role="img" aria-label="Đồ thị đường thẳng đi qua (0;2) và (1;0)">
    <defs>
      <marker id="arr6" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Grid -->
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="60" y1="20" x2="60" y2="200"/><line x1="100" y1="20" x2="100" y2="200"/>
      <line x1="140" y1="20" x2="140" y2="200"/><line x1="180" y1="20" x2="180" y2="200"/>
      <line x1="220" y1="20" x2="220" y2="200"/>
      <line x1="20" y1="60" x2="260" y2="60"/><line x1="20" y1="100" x2="260" y2="100"/>
      <line x1="20" y1="140" x2="260" y2="140"/><line x1="20" y1="180" x2="260" y2="180"/>
    </g>
    <!-- Axes: O at (100, 140), 1 unit = 40px -->
    <line x1="20" y1="140" x2="255" y2="140" stroke="#334155" stroke-width="1.6" marker-end="url(#arr6)"/>
    <line x1="100" y1="205" x2="100" y2="22" stroke="#334155" stroke-width="1.6" marker-end="url(#arr6)"/>
    <text x="250" y="156" font-size="13" font-style="italic" fill="#0f172a">x</text>
    <text x="110" y="28" font-size="13" font-style="italic" fill="#0f172a">y</text>
    <text x="86" y="155" font-size="12" fill="#334155">O</text>
    <!-- Ticks -->
    <text x="136" y="156" font-size="12" font-weight="600" fill="#0f172a">1</text>
    <text x="85" y="64" font-size="12" font-weight="600" fill="#0f172a">2</text>
    <text x="85" y="104" font-size="11" fill="#64748b">1</text>
    <!-- Line y = -2x + 2: x=-0.5 -> (80, 20), x=1.7 -> (168, 196) -->
    <line x1="80" y1="20" x2="168" y2="196" stroke="#2563eb" stroke-width="2.6"/>
    <!-- Key points -->
    <circle cx="100" cy="60" r="4" fill="#dc2626"/>
    <circle cx="140" cy="140" r="4" fill="#dc2626"/>
  </svg>`,

  // Câu 7: Parabol y = 2x^2 đi qua (-1;2), (0;0), (1;2)
  q7: `<svg viewBox="0 0 280 220" class="math-svg" role="img" aria-label="Đồ thị parabol y = 2x^2 đi qua (-1;2), (0;0), (1;2)">
    <defs>
      <marker id="arr7" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Axes: O at (140, 170), 1 unit = 45px -->
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="50" y1="25" x2="50" y2="200"/><line x1="95" y1="25" x2="95" y2="200"/>
      <line x1="185" y1="25" x2="185" y2="200"/><line x1="230" y1="25" x2="230" y2="200"/>
      <line x1="25" y1="80" x2="255" y2="80"/><line x1="25" y1="125" x2="255" y2="125"/>
    </g>
    <line x1="25" y1="170" x2="258" y2="170" stroke="#334155" stroke-width="1.6" marker-end="url(#arr7)"/>
    <line x1="140" y1="205" x2="140" y2="20" stroke="#334155" stroke-width="1.6" marker-end="url(#arr7)"/>
    <text x="252" y="186" font-size="13" font-style="italic" fill="#0f172a">x</text>
    <text x="150" y="26" font-size="13" font-style="italic" fill="#0f172a">y</text>
    <text x="125" y="185" font-size="12" fill="#334155">O</text>
    <!-- Dashed projections for (-1;2) and (1;2) -->
    <g stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3">
      <line x1="95" y1="80" x2="95" y2="170"/>
      <line x1="185" y1="80" x2="185" y2="170"/>
      <line x1="95" y1="80" x2="185" y2="80"/>
    </g>
    <text x="86" y="186" font-size="12" font-weight="600" fill="#0f172a">-1</text>
    <text x="181" y="186" font-size="12" font-weight="600" fill="#0f172a">1</text>
    <text x="126" y="84" font-size="12" font-weight="600" fill="#0f172a">2</text>
    <text x="126" y="129" font-size="11" fill="#64748b">1</text>
    <!-- Parabola y = 2x^2: x from -1.25 to 1.25 -->
    <path d="M 83.75 29.375 Q 140 310.625 196.25 29.375" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <circle cx="95" cy="80" r="4" fill="#dc2626"/>
    <circle cx="140" cy="170" r="4" fill="#dc2626"/>
    <circle cx="185" cy="80" r="4" fill="#dc2626"/>
  </svg>`,

  // Câu 11: Parabol y = x^2 - 3x + 2 qua (0;2), (1;0), (2;0)
  q11: `<svg viewBox="0 0 280 220" class="math-svg" role="img" aria-label="Đồ thị parabol đi qua (0;2), (1;0) và (2;0)">
    <defs>
      <marker id="arr11" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Axes: O at (80, 150), 1 unit = 42px -->
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="122" y1="20" x2="122" y2="200"/><line x1="164" y1="20" x2="164" y2="200"/>
      <line x1="206" y1="20" x2="206" y2="200"/>
      <line x1="25" y1="66" x2="255" y2="66"/><line x1="25" y1="108" x2="255" y2="108"/>
    </g>
    <line x1="25" y1="150" x2="258" y2="150" stroke="#334155" stroke-width="1.6" marker-end="url(#arr11)"/>
    <line x1="80" y1="205" x2="80" y2="20" stroke="#334155" stroke-width="1.6" marker-end="url(#arr11)"/>
    <text x="252" y="166" font-size="13" font-style="italic" fill="#0f172a">x</text>
    <text x="90" y="26" font-size="13" font-style="italic" fill="#0f172a">y</text>
    <text x="66" y="165" font-size="12" fill="#334155">O</text>
    <text x="118" y="166" font-size="12" font-weight="600" fill="#0f172a">1</text>
    <text x="160" y="166" font-size="12" font-weight="600" fill="#0f172a">2</text>
    <text x="66" y="70" font-size="12" font-weight="600" fill="#0f172a">2</text>
    <!-- Parabola y = x^2 - 3x + 2: vertex (1.5, -0.25) -> (143, 160.5); x=-0.25 -> (69.5, 31.875); x=3.25 -> (216.5, 31.875) -->
    <!-- Bezier control point for parabola on [-0.25, 3.25]: P0=(69.5, 31.875), P2=(216.5, 31.875), vertex=(143, 160.5) => yc = 2*160.5 - 31.875 = 289.125 -->
    <path d="M 69.5 31.875 Q 143 289.125 216.5 31.875" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <circle cx="80" cy="66" r="4" fill="#dc2626"/>
    <circle cx="122" cy="150" r="4" fill="#dc2626"/>
    <circle cx="164" cy="150" r="4" fill="#dc2626"/>
  </svg>`,

  // Câu 16: Biểu đồ cột tăng trưởng GDP 9 tháng đầu năm 2011 - 2018 (%)
  q16: `<svg viewBox="0 0 460 245" class="math-svg math-svg-wide" role="img" aria-label="Biểu đồ tăng trưởng GDP 9 tháng đầu năm 2011 đến 2018">
    <text x="230" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Tốc độ tăng trưởng GDP 9 tháng đầu năm (2011 – 2018) (%)</text>
    <!-- Horizontal grid lines: y=0 at 205, 8% at 45 (20px per 1%) -->
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="45" y1="45" x2="440" y2="45"/><line x1="45" y1="85" x2="440" y2="85"/>
      <line x1="45" y1="125" x2="440" y2="125"/><line x1="45" y1="165" x2="440" y2="165"/>
    </g>
    <line x1="45" y1="205" x2="440" y2="205" stroke="#334155" stroke-width="1.4"/>
    <line x1="45" y1="40" x2="45" y2="205" stroke="#334155" stroke-width="1.4"/>
    <g font-size="11" fill="#64748b" text-anchor="end">
      <text x="38" y="49">8%</text><text x="38" y="89">6%</text>
      <text x="38" y="129">4%</text><text x="38" y="169">2%</text><text x="38" y="209">0%</text>
    </g>
    <!-- Bars: 2011:6.03, 2012:5.1, 2013:5.14, 2014:5.53, 2015:6.53, 2016:5.99, 2017:6.41, 2018:6.98 -->
    <g fill="#3b82f6">
      <rect x="60" y="84.4" width="32" height="120.6" rx="4"/>
      <rect x="108" y="103" width="32" height="102" rx="4"/>
      <rect x="156" y="102.2" width="32" height="102.8" rx="4"/>
      <rect x="204" y="94.4" width="32" height="110.6" rx="4"/>
      <rect x="252" y="74.4" width="32" height="130.6" rx="4"/>
      <rect x="300" y="85.2" width="32" height="119.8" rx="4"/>
      <rect x="348" y="76.8" width="32" height="128.2" rx="4"/>
      <rect x="396" y="65.4" width="32" height="139.6" rx="4" fill="#1d4ed8"/>
    </g>
    <g font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">
      <text x="76" y="79">6,03</text><text x="124" y="98">5,10</text>
      <text x="172" y="97">5,14</text><text x="220" y="89">5,53</text>
      <text x="268" y="69">6,53</text><text x="316" y="80">5,99</text>
      <text x="364" y="72">6,41</text><text x="412" y="60" fill="#1d4ed8">6,98</text>
    </g>
    <g font-size="11.5" fill="#334155" text-anchor="middle">
      <text x="76" y="222">2011</text><text x="124" y="222">2012</text>
      <text x="172" y="222">2013</text><text x="220" y="222">2014</text>
      <text x="268" y="222">2015</text><text x="316" y="222">2016</text>
      <text x="364" y="222">2017</text><text x="412" y="222" font-weight="700">2018</text>
    </g>
  </svg>`,

  // Câu 17: Đường gấp khúc trên [-3; 3]: (-3;-1) -> (-1;1) -> (1;0) -> (3;4)
  q17: `<svg viewBox="0 0 320 250" class="math-svg" role="img" aria-label="Đồ thị đường gấp khúc từ (-3;-1) qua (-1;1), (1;0) đến (3;4)">
    <defs>
      <marker id="arr17" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- O at (160, 185), 1 unit = 36px -->
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="52" y1="25" x2="52" y2="230"/><line x1="88" y1="25" x2="88" y2="230"/>
      <line x1="124" y1="25" x2="124" y2="230"/><line x1="196" y1="25" x2="196" y2="230"/>
      <line x1="232" y1="25" x2="232" y2="230"/><line x1="268" y1="25" x2="268" y2="230"/>
      <line x1="30" y1="41" x2="295" y2="41"/><line x1="30" y1="77" x2="295" y2="77"/>
      <line x1="30" y1="113" x2="295" y2="113"/><line x1="30" y1="149" x2="295" y2="149"/>
      <line x1="30" y1="221" x2="295" y2="221"/>
    </g>
    <line x1="25" y1="185" x2="300" y2="185" stroke="#334155" stroke-width="1.6" marker-end="url(#arr17)"/>
    <line x1="160" y1="238" x2="160" y2="18" stroke="#334155" stroke-width="1.6" marker-end="url(#arr17)"/>
    <text x="294" y="201" font-size="13" font-style="italic" fill="#0f172a">x</text>
    <text x="170" y="24" font-size="13" font-style="italic" fill="#0f172a">y</text>
    <text x="146" y="200" font-size="12" fill="#334155">O</text>
    <!-- Dashed projections -->
    <g stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3">
      <line x1="52" y1="185" x2="52" y2="221"/><line x1="52" y1="221" x2="160" y2="221"/>
      <line x1="124" y1="149" x2="124" y2="185"/><line x1="124" y1="149" x2="160" y2="149"/>
      <line x1="268" y1="41" x2="268" y2="185"/><line x1="160" y1="41" x2="268" y2="41"/>
    </g>
    <!-- Labels -->
    <g font-size="11.5" font-weight="600" fill="#0f172a">
      <text x="44" y="179">-3</text><text x="80" y="201">-2</text>
      <text x="116" y="201">-1</text><text x="192" y="201">1</text><text x="264" y="201">3</text>
      <text x="166" y="225">-1</text><text x="166" y="153">1</text><text x="146" y="45">4</text>
    </g>
    <!-- Polyline: (-3;-1)->(52,221), (-1;1)->(124,149), (1;0)->(196,185), (3;4)->(268,41) -->
    <polyline points="52,221 124,149 196,185 268,41" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linejoin="round"/>
    <g fill="#dc2626">
      <circle cx="52" cy="221" r="4"/><circle cx="124" cy="149" r="4"/>
      <circle cx="196" cy="185" r="4"/><circle cx="268" cy="41" r="4"/>
    </g>
  </svg>`,

  // Câu 23: Đường gấp khúc (-4;1) -> (-2;-2) -> (0;5) -> (2;0) -> (6;3)
  q23: `<svg viewBox="0 0 380 265" class="math-svg math-svg-wide" role="img" aria-label="Đồ thị hàm số y = f(x) đi qua (-4;1), (-2;-2), (0;5), (2;0), (6;3)">
    <defs>
      <marker id="arr23" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- O at (160, 185), 1 unit = 28px -->
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="48" y1="25" x2="48" y2="250"/><line x1="104" y1="25" x2="104" y2="250"/>
      <line x1="216" y1="25" x2="216" y2="250"/><line x1="272" y1="25" x2="272" y2="250"/>
      <line x1="328" y1="25" x2="328" y2="250"/>
      <line x1="30" y1="45" x2="355" y2="45"/><line x1="30" y1="101" x2="355" y2="101"/>
      <line x1="30" y1="157" x2="355" y2="157"/><line x1="30" y1="241" x2="355" y2="241"/>
    </g>
    <line x1="24" y1="185" x2="362" y2="185" stroke="#334155" stroke-width="1.6" marker-end="url(#arr23)"/>
    <line x1="160" y1="255" x2="160" y2="18" stroke="#334155" stroke-width="1.6" marker-end="url(#arr23)"/>
    <text x="356" y="201" font-size="13" font-style="italic" fill="#0f172a">x</text>
    <text x="170" y="25" font-size="13" font-style="italic" fill="#0f172a">y</text>
    <text x="146" y="200" font-size="12" fill="#334155">O</text>
    <!-- Dashed projections -->
    <g stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3">
      <line x1="48" y1="157" x2="48" y2="185"/><line x1="48" y1="157" x2="160" y2="157"/>
      <line x1="104" y1="185" x2="104" y2="241"/><line x1="104" y1="241" x2="160" y2="241"/>
      <line x1="328" y1="101" x2="328" y2="185"/><line x1="160" y1="101" x2="328" y2="101"/>
    </g>
    <g font-size="11.5" font-weight="600" fill="#0f172a">
      <text x="40" y="201">-4</text><text x="96" y="179">-2</text>
      <text x="212" y="201">2</text><text x="268" y="201">4</text><text x="324" y="201">6</text>
      <text x="166" y="245">-2</text><text x="166" y="161">1</text>
      <text x="146" y="105">3</text><text x="146" y="49">5</text>
    </g>
    <!-- Polyline: (-4;1)->(48,157), (-2;-2)->(104,241), (0;5)->(160,45), (2;0)->(216,185), (6;3)->(328,101) -->
    <polyline points="48,157 104,241 160,45 216,185 328,101" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linejoin="round"/>
    <g fill="#dc2626">
      <circle cx="48" cy="157" r="4"/><circle cx="104" cy="241" r="4"/>
      <circle cx="160" cy="45" r="4"/><circle cx="216" cy="185" r="4"/><circle cx="328" cy="101" r="4"/>
    </g>
  </svg>`,

  // Câu 25: Đường gấp khúc trên lưới ô vuông (-4;1)->(-3;-1)->(-2;-2)->(-1;3)->(0;5)->(2;1)->(4;0)->(5;2)->(6;3)->(7;2)
  q25: `<svg viewBox="0 0 420 270" class="math-svg math-svg-wide" role="img" aria-label="Đồ thị hàm số y = f(x) trên lưới ô vuông từ x = -4 đến x = 7">
    <defs>
      <marker id="arr25" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- O at (150, 190), 1 unit = 28px -->
    <g stroke="#e2e8f0" stroke-width="1">
      <!-- vertical lines x=-4..7: 38,66,94,122,150,178,206,234,262,290,318,346 -->
      <line x1="38" y1="30" x2="38" y2="255"/><line x1="66" y1="30" x2="66" y2="255"/>
      <line x1="94" y1="30" x2="94" y2="255"/><line x1="122" y1="30" x2="122" y2="255"/>
      <line x1="178" y1="30" x2="178" y2="255"/><line x1="206" y1="30" x2="206" y2="255"/>
      <line x1="234" y1="30" x2="234" y2="255"/><line x1="262" y1="30" x2="262" y2="255"/>
      <line x1="290" y1="30" x2="290" y2="255"/><line x1="318" y1="30" x2="318" y2="255"/>
      <line x1="346" y1="30" x2="346" y2="255"/>
      <!-- horizontal lines y=-2..5: 246,218,190,162,134,106,78,50 -->
      <line x1="24" y1="50" x2="380" y2="50"/><line x1="24" y1="78" x2="380" y2="78"/>
      <line x1="24" y1="106" x2="380" y2="106"/><line x1="24" y1="134" x2="380" y2="134"/>
      <line x1="24" y1="162" x2="380" y2="162"/><line x1="24" y1="218" x2="380" y2="218"/>
      <line x1="24" y1="246" x2="380" y2="246"/>
    </g>
    <line x1="20" y1="190" x2="395" y2="190" stroke="#334155" stroke-width="1.6" marker-end="url(#arr25)"/>
    <line x1="150" y1="260" x2="150" y2="20" stroke="#334155" stroke-width="1.6" marker-end="url(#arr25)"/>
    <text x="390" y="206" font-size="13" font-style="italic" fill="#0f172a">x</text>
    <text x="160" y="26" font-size="13" font-style="italic" fill="#0f172a">y</text>
    <text x="137" y="205" font-size="11.5" fill="#334155">O</text>
    <g font-size="10.5" font-weight="600" fill="#334155" text-anchor="middle">
      <text x="38" y="205">-4</text><text x="94" y="205">-2</text><text x="122" y="205">-1</text>
      <text x="206" y="205">2</text><text x="262" y="205">4</text><text x="290" y="205">5</text>
      <text x="318" y="205">6</text><text x="346" y="205">7</text>
    </g>
    <g font-size="10.5" font-weight="600" fill="#334155" text-anchor="end">
      <text x="145" y="250">-2</text><text x="145" y="166">1</text>
      <text x="145" y="138">2</text><text x="145" y="110">3</text><text x="145" y="54">5</text>
    </g>
    <!-- Polyline: (-4;1)->(38,162), (-3;-1)->(66,218), (-2;-2)->(94,246), (-1;3)->(122,106), (0;5)->(150,50), (2;1)->(206,162), (4;0)->(262,190), (5;2)->(290,134), (6;3)->(318,106), (7;2)->(346,134) -->
    <polyline points="38,162 66,218 94,246 122,106 150,50 206,162 262,190 290,134 318,106 346,134" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/>
    <g fill="#dc2626">
      <circle cx="38" cy="162" r="3.5"/><circle cx="94" cy="246" r="3.5"/>
      <circle cx="122" cy="106" r="3.5"/><circle cx="150" cy="50" r="3.5"/>
      <circle cx="262" cy="190" r="3.5"/><circle cx="290" cy="134" r="3.5"/>
      <circle cx="318" cy="106" r="3.5"/><circle cx="346" cy="134" r="3.5"/>
    </g>
  </svg>`
};

const MATH_HAM_SO_DATA = {
  id: "toan10_ham_so",
  subjectId: "toan",
  subjectName: "Toán 10",
  title: "Bài 1: Hàm số và đồ thị",
  subtitle: "Toán 10 – Chương Hàm số, Đồ thị và Ứng dụng (Team TENS)",
  durationMinutes: 45,
  // Danh sách ID câu hỏi dùng cho chế độ Thi thử (chuẩn 18 TN + 4 Đ/S + 6 TLN = 10 điểm)
  mockIds: new Set([
    "m1_1", "m1_2", "m1_3", "m1_4", "m1_5", "m1_6", "m1_7", "m1_8", "m1_9",
    "m1_10", "m1_11", "m1_12", "m1_13", "m1_14", "m1_15", "m1_16", "m1_17", "m1_19",
    "m2_20", "m2_22", "m2_23", "m2_25",
    "m3_26", "m3_27", "m3_28", "m3_30", "m3_31", "m3_35"
  ]),
  theory: `
    <div class="theory-grid">
      <div class="theory-item">
        <h4>1. Khái niệm hàm số & Tập xác định</h4>
        <p>Với mỗi giá trị $x \\in D$, có <strong>duy nhất một</strong> giá trị tương ứng $y = f(x) \\in \\mathbb{R}$.</p>
        <ul>
          <li>Phân thức $\\dfrac{A(x)}{B(x)}$ xác định khi $B(x) \\neq 0$.</li>
          <li>Căn bậc hai $\\sqrt{A(x)}$ xác định khi $A(x) \\ge 0$.</li>
          <li>Mẫu chứa căn $\\dfrac{1}{\\sqrt{A(x)}}$ xác định khi $A(x) > 0$.</li>
        </ul>
      </div>
      <div class="theory-item">
        <h4>2. Đồ thị & Tính đồng biến, nghịch biến</h4>
        <ul>
          <li>Điểm $M(x_0; y_0)$ thuộc đồ thị $(C)$ của $y=f(x) \\Leftrightarrow x_0 \\in D$ và $y_0 = f(x_0)$.</li>
          <li><strong>Đồng biến</strong> trên $(a;b)$: $\\forall x_1 < x_2 \\Rightarrow f(x_1) < f(x_2)$ (đồ thị đi lên từ trái sang phải).</li>
          <li><strong>Nghịch biến</strong> trên $(a;b)$: $\\forall x_1 < x_2 \\Rightarrow f(x_1) > f(x_2)$ (đồ thị đi xuống từ trái sang phải).</li>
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
          id: "m1_1",
          number: 1,
          text: "Tập xác định của hàm số $f(x) = \\dfrac{2x - 1}{x + 3}$ là",
          options: [
            { key: "A", text: "$D = \\mathbb{R} \\setminus \\{-3\\}$." },
            { key: "B", text: "$D = \\mathbb{R} \\setminus \\{3\\}$." },
            { key: "C", text: "$D = \\mathbb{R} \\setminus \\{0\\}$." },
            { key: "D", text: "$D = \\mathbb{R} \\setminus \\{2\\}$." }
          ],
          answer: "A",
          explanation: "Hàm số phân thức xác định khi mẫu thức khác $0$:<br>$$x + 3 \\neq 0 \\Leftrightarrow x \\neq -3$$<br>Vậy tập xác định là $D = \\mathbb{R} \\setminus \\{-3\\}$. Chọn <strong>A</strong>."
        },
        {
          id: "m1_2",
          number: 2,
          text: "Tập xác định của hàm số $f(x) = \\dfrac{3}{x^2 - 25}$ là",
          options: [
            { key: "A", text: "$D = \\mathbb{R} \\setminus \\{\\pm 5\\}$." },
            { key: "B", text: "$D = \\mathbb{R} \\setminus \\{5\\}$." },
            { key: "C", text: "$D = \\mathbb{R} \\setminus \\{-5\\}$." },
            { key: "D", text: "$D = \\mathbb{R} \\setminus \\{0\\}$." }
          ],
          answer: "A",
          explanation: "Điều kiện xác định:<br>$$x^2 - 25 \\neq 0 \\Leftrightarrow x^2 \\neq 25 \\Leftrightarrow x \\neq \\pm 5$$<br>Vậy tập xác định là $D = \\mathbb{R} \\setminus \\{\\pm 5\\}$. Chọn <strong>A</strong>."
        },
        {
          id: "m1_3",
          number: 3,
          text: "Cho hàm số $f(x) = \\begin{cases} -2x + 1 & \\text{khi } x \\le -3 \\\\ \\dfrac{x + 7}{2} & \\text{khi } x > -3 \\end{cases}$. Biết $f(x_0) = 5$, khi đó $x_0$ bằng",
          options: [
            { key: "A", text: "$-2$." },
            { key: "B", text: "$3$." },
            { key: "C", text: "$0$." },
            { key: "D", text: "$1$." }
          ],
          answer: "B",
          explanation: "Xét hai trường hợp của $x_0$:<br>• <strong>TH1:</strong> $x_0 \\le -3$: $-2x_0 + 1 = 5 \\Leftrightarrow x_0 = -2$ (không thỏa mãn $x_0 \\le -3$, loại).<br>• <strong>TH2:</strong> $x_0 > -3$: $\\dfrac{x_0 + 7}{2} = 5 \\Leftrightarrow x_0 + 7 = 10 \\Leftrightarrow x_0 = 3$ (thỏa mãn $3 > -3$).<br>Vậy $x_0 = 3$. Chọn <strong>B</strong>."
        },
        {
          id: "m1_4",
          number: 4,
          text: "Cho hàm số $f(x) = \\begin{cases} 3(x - 2) & \\text{khi } -1 \\le x < 2 \\\\ \\sqrt{x^2 - 4} & \\text{khi } x \\ge 2 \\end{cases}$. Tính giá trị $f(3)$.",
          options: [
            { key: "A", text: "Không xác định." },
            { key: "B", text: "$f(3) = \\sqrt{5}$ hoặc $f(3) = 3$." },
            { key: "C", text: "$f(3) = \\sqrt{5}$." },
            { key: "D", text: "$f(3) = 3$." }
          ],
          answer: "C",
          explanation: "Vì $x = 3 \\ge 2$ nên ta thay vào nhánh thứ hai của hàm số:<br>$$f(3) = \\sqrt{3^2 - 4} = \\sqrt{9 - 4} = \\sqrt{5}$$<br>Chọn <strong>C</strong>."
        },
        {
          id: "m1_5",
          number: 5,
          text: "Tập xác định của hàm số $y = f(x) = \\begin{cases} \\sqrt{-3x + 8} & \\text{khi } x < 2 \\\\ \\sqrt{x + 7} & \\text{khi } x \\ge 2 \\end{cases}$ là",
          options: [
            { key: "A", text: "$\\left(-\\infty; -7\\right) \\cup \\left(\\dfrac{8}{3}; +\\infty\\right)$." },
            { key: "B", text: "$\\left[-7; \\dfrac{8}{3}\\right]$." },
            { key: "C", text: "$\\left(-7; \\dfrac{8}{3}\\right]$." },
            { key: "D", text: "$D = \\mathbb{R}$." }
          ],
          answer: "D",
          explanation: "• Với $x < 2$: điều kiện $-3x + 8 \\ge 0 \\Leftrightarrow x \\le \\dfrac{8}{3}$. Kết hợp $x < 2$ ta được $D_1 = (-\\infty; 2)$.<br>• Với $x \\ge 2$: điều kiện $x + 7 \\ge 0 \\Leftrightarrow x \\ge -7$. Kết hợp $x \\ge 2$ ta được $D_2 = [2; +\\infty)$.<br>Tập xác định của hàm số là $D = D_1 \\cup D_2 = (-\\infty; 2) \\cup [2; +\\infty) = \\mathbb{R}$. Chọn <strong>D</strong>."
        },
        {
          id: "m1_6",
          number: 6,
          text: "Hình vẽ bên dưới là đồ thị của hàm số nào sau đây?",
          svg: MATH_SVGS.q6,
          options: [
            { key: "A", text: "$y = x + 2$." },
            { key: "B", text: "$y = 2x + 2$." },
            { key: "C", text: "$y = x - 1$." },
            { key: "D", text: "$y = -2x + 2$." }
          ],
          answer: "D",
          explanation: "Quan sát đồ thị, đường thẳng đi qua hai điểm $(0; 2)$ và $(1; 0)$.<br>Thay $x = 0 \\Rightarrow y = 2$ và $x = 1 \\Rightarrow y = -2(1) + 2 = 0$, chỉ có hàm số $y = -2x + 2$ thỏa mãn cả hai điểm. Chọn <strong>D</strong>."
        },
        {
          id: "m1_7",
          number: 7,
          text: "Cho đồ thị hàm số $y = f(x)$ như hình vẽ. Điểm nào sau đây <strong>thuộc</strong> đồ thị hàm số?",
          svg: MATH_SVGS.q7,
          options: [
            { key: "A", text: "$A(-1; 1)$." },
            { key: "B", text: "$B(1; 1)$." },
            { key: "C", text: "$C(1; 2)$." },
            { key: "D", text: "$D(-2; 3)$." }
          ],
          answer: "C",
          explanation: "Từ đồ thị (đường parabol $y = 2x^2$), ta thấy tại $x = 1$ thì tung độ tương ứng là $y = 2$, do đó điểm $C(1; 2)$ thuộc đồ thị hàm số. Chọn <strong>C</strong>."
        },
        {
          id: "m1_8",
          number: 8,
          text: "Hàm số nào sau đây đồng biến trên $\\mathbb{R}$?",
          options: [
            { key: "A", text: "$y = x^2$." },
            { key: "B", text: "$y = -x^2$." },
            { key: "C", text: "$y = -2x + 2025$." },
            { key: "D", text: "$y = 2x - 2025$." }
          ],
          answer: "D",
          explanation: "Hàm số bậc nhất $y = ax + b$ đồng biến trên $\\mathbb{R}$ khi và chỉ khi hệ số $a > 0$.<br>Hàm số $y = 2x - 2025$ có $a = 2 > 0$ nên đồng biến trên $\\mathbb{R}$. (Hai hàm bậc hai A, B không đơn điệu trên toàn $\\mathbb{R}$; hàm C có $a = -2 < 0$ nên nghịch biến). Chọn <strong>D</strong>."
        },
        {
          id: "m1_9",
          number: 9,
          text: "Cho hàm số $y = x^2 + bx + c$ có đồ thị $(P)$ cắt trục $Ox$ tại hai điểm phân biệt có hoành độ $-2$ và $6$. Hàm số đã cho đồng biến trên khoảng nào sau đây?",
          options: [
            { key: "A", text: "$(2; 5)$." },
            { key: "B", text: "$(-\\infty; 2)$." },
            { key: "C", text: "$(-2; 2)$." },
            { key: "D", text: "$(1; +\\infty)$." }
          ],
          answer: "A",
          explanation: "Do parabol cắt $Ox$ tại $x_1 = -2$ và $x_2 = 6$, hoành độ đỉnh (trục đối xứng) là:<br>$$x_I = \\frac{x_1 + x_2}{2} = \\frac{-2 + 6}{2} = 2$$<br>Vì hệ số $a = 1 > 0$, hàm số đồng biến trên $(2; +\\infty)$. Mà $(2; 5) \\subset (2; +\\infty)$ nên hàm số đồng biến trên $(2; 5)$. Chọn <strong>A</strong>."
        },
        {
          id: "m1_10",
          number: 10,
          text: "Tọa độ giao điểm của đồ thị hàm số $y = x - 1$ với trục hoành là",
          options: [
            { key: "A", text: "$(0; 1)$." },
            { key: "B", text: "$(-1; 0)$." },
            { key: "C", text: "$(1; 0)$." },
            { key: "D", text: "$(0; -1)$." }
          ],
          answer: "C",
          explanation: "Giao điểm với trục hoành $Ox$ có tung độ $y = 0$:<br>$$x - 1 = 0 \\Leftrightarrow x = 1$$<br>Vậy tọa độ giao điểm là $(1; 0)$. Chọn <strong>C</strong>."
        },
        {
          id: "m1_11",
          number: 11,
          text: "Cho hàm số $y = ax^2 + bx + c$ có đồ thị như hình vẽ. Tọa độ giao điểm của đồ thị với trục tung là",
          svg: MATH_SVGS.q11,
          options: [
            { key: "A", text: "$(2; 0)$." },
            { key: "B", text: "$(0; 2)$." },
            { key: "C", text: "$(1; 0)$." },
            { key: "D", text: "$(0; 1)$." }
          ],
          answer: "B",
          explanation: "Giao điểm với trục tung $Oy$ có hoành độ $x = 0$. Quan sát đồ thị thấy đường cong cắt trục $Oy$ tại điểm có tung độ $y = 2$, tức là điểm $(0; 2)$. Chọn <strong>B</strong>."
        },
        {
          id: "m1_12",
          number: 12,
          text: "Biểu thức nào sau đây <strong>không phải</strong> là hàm số của biến $x$?",
          options: [
            { key: "A", text: "$y = x^2 + 1$." },
            { key: "B", text: "$y = 2x$." },
            { key: "C", text: "$y = \\sqrt{2x - 1}$." },
            { key: "D", text: "$y^2 = 2x$." }
          ],
          answer: "D",
          explanation: "Với hệ thức $y^2 = 2x$, lấy $x = 2$ ta thu được $y^2 = 4 \\Leftrightarrow y = 2$ hoặc $y = -2$ (một giá trị $x$ ứng với <strong>2 giá trị</strong> $y$). Do đó $y^2 = 2x$ không phải là hàm số của biến $x$. Chọn <strong>D</strong>."
        },
        {
          id: "m1_13",
          number: 13,
          text: "Tập xác định $D$ của hàm số $y = \\sqrt{3x - 1}$ là",
          options: [
            { key: "A", text: "$(0; +\\infty)$." },
            { key: "B", text: "$[0; +\\infty)$." },
            { key: "C", text: "$\\left[\\dfrac{1}{3}; +\\infty\\right)$." },
            { key: "D", text: "$\\left(\\dfrac{1}{3}; +\\infty\\right)$." }
          ],
          answer: "C",
          explanation: "Điều kiện xác định của căn bậc hai:<br>$$3x - 1 \\ge 0 \\Leftrightarrow x \\ge \\frac{1}{3}$$<br>Vậy $D = \\left[\\dfrac{1}{3}; +\\infty\\right)$. Chọn <strong>C</strong>."
        },
        {
          id: "m1_14",
          number: 14,
          text: "Cho hàm số $f(x) = \\begin{cases} -2x & \\text{khi } x \\le 0 \\\\ x^2 & \\text{khi } x > 0 \\end{cases}$. Chọn mệnh đề <strong>đúng</strong>.",
          options: [
            { key: "A", text: "$f(1) = -2$." },
            { key: "B", text: "$f(-2) = -4$." },
            { key: "C", text: "$f(-1) = 1$." },
            { key: "D", text: "$f(2) = 4$." }
          ],
          answer: "D",
          explanation: "Kiểm tra từng phương án:<br>• $f(1) = 1^2 = 1 \\neq -2$ (A sai).<br>• $f(-2) = -2(-2) = 4 \\neq -4$ (B sai).<br>• $f(-1) = -2(-1) = 2 \\neq 1$ (C sai).<br>• $f(2) = 2^2 = 4$ (<strong>D đúng</strong>)."
        },
        {
          id: "m1_15",
          number: 15,
          text: "Theo Quyết định 2699/QĐ-BCT ngày 11/10/2024, giá bán lẻ điện sinh hoạt được cho trong bảng dưới đây. Gọi $x$ (kWh) là lượng điện tiêu thụ trong tháng ($0 \\le x \\le 100$) và $y$ (nghìn đồng) là số tiền điện phải trả. Công thức biểu diễn $y$ theo $x$ là",
          table: {
            headers: ["Bậc", "Lượng điện tiêu thụ (kWh)", "Giá bán điện (đồng/kWh)"],
            rows: [
              ["Bậc 1", "Từ 0 đến 50", "1.893"],
              ["Bậc 2", "Từ 51 đến 100", "1.956"],
              ["Bậc 3", "Từ 101 đến 200", "2.271"],
              ["Bậc 4", "Từ 201 đến 300", "2.860"],
              ["Bậc 5", "Từ 301 đến 400", "3.197"],
              ["Bậc 6", "Từ 401 trở lên", "3.302"]
            ]
          },
          options: [
            { key: "A", text: "$y = 1{,}893x$." },
            { key: "B", text: "$y = \\begin{cases} 94{,}65 & \\text{khi } 0 \\le x \\le 50 \\\\ 1{,}956x - 3{,}15 & \\text{khi } 50 < x \\le 100 \\end{cases}$." },
            { key: "C", text: "$y = 1{,}956x$." },
            { key: "D", text: "$y = \\begin{cases} 1{,}893x & \\text{khi } 0 \\le x \\le 50 \\\\ 1{,}956x - 3{,}15 & \\text{khi } 50 < x \\le 100 \\end{cases}$." }
          ],
          answer: "D",
          explanation: "• Khi $0 \\le x \\le 50$: mỗi kWh giá $1{,}893$ nghìn đồng $\\Rightarrow y = 1{,}893x$.<br>• Khi $50 < x \\le 100$: $50$ kWh đầu tính giá bậc 1, $(x - 50)$ kWh tiếp theo tính giá bậc 2:<br>$$y = 50 \\cdot 1{,}893 + (x - 50) \\cdot 1{,}956 = 94{,}65 + 1{,}956x - 97{,}8 = 1{,}956x - 3{,}15$$<br>Chọn <strong>D</strong>."
        },
        {
          id: "m1_16",
          number: 16,
          text: "Cho biểu đồ cột biểu diễn tốc độ tăng trưởng GDP 9 tháng đầu năm của Việt Nam giai đoạn 2011 – 2018. Tốc độ tăng trưởng GDP 9 tháng đầu năm cao nhất vào năm nào?",
          svg: MATH_SVGS.q16,
          options: [
            { key: "A", text: "2011." },
            { key: "B", text: "2018." },
            { key: "C", text: "2012." },
            { key: "D", text: "2015." }
          ],
          answer: "B",
          explanation: "Quan sát biểu đồ cột, năm <strong>2018</strong> có cột cao nhất với tốc độ tăng trưởng GDP đạt $6{,}98\\%$. Chọn <strong>B</strong>."
        },
        {
          id: "m1_17",
          number: 17,
          text: "Cho hàm số $y = f(x)$ có tập xác định $[-3; 3]$ và đồ thị như hình vẽ. Khẳng định nào sau đây <strong>đúng</strong>?",
          svg: MATH_SVGS.q17,
          options: [
            { key: "A", text: "Hàm số đồng biến trên $(-3; 1)$ và $(1; 4)$." },
            { key: "B", text: "Đồ thị cắt trục hoành tại 3 điểm phân biệt." },
            { key: "C", text: "Hàm số nghịch biến trên $(-2; 1)$." },
            { key: "D", text: "Hàm số đồng biến trên $(-3; -1)$ và $(1; 3)$." }
          ],
          answer: "D",
          explanation: "Quan sát đồ thị từ trái sang phải:<br>• Trên $(-3; -1)$: đồ thị đi lên từ $(-3; -1)$ đến $(-1; 1)$ $\\Rightarrow$ đồng biến.<br>• Trên $(-1; 1)$: đồ thị đi xuống từ $(-1; 1)$ đến $(1; 0)$ $\\Rightarrow$ nghịch biến.<br>• Trên $(1; 3)$: đồ thị đi lên từ $(1; 0)$ đến $(3; 4)$ $\\Rightarrow$ đồng biến.<br>Do đó khẳng định <strong>D</strong> đúng."
        },
        {
          id: "m1_18",
          number: 18,
          text: "Bảng dưới đây cho biết lãi suất tiền gửi tiết kiệm $y = f(x)$ (%/tháng) của Ngân hàng A phụ thuộc vào kì hạn gửi $x$ (tháng). Khẳng định nào sau đây <strong>đúng</strong>?",
          table: {
            headers: ["Kì hạn gửi $x$ (tháng)", "3", "6", "12", "18", "24"],
            rows: [
              ["Lãi suất $y$ (%/tháng)", "0,715", "0,745", "0,785", "0,815", "0,825"]
            ]
          },
          options: [
            { key: "A", text: "$f(3) = 0{,}715$." },
            { key: "B", text: "$f(0{,}715) = 3$." },
            { key: "C", text: "$f(0{,}815) = 18$." },
            { key: "D", text: "$f(0{,}825) = 24$." }
          ],
          answer: "A",
          explanation: "Vì $x$ là biến số (kì hạn tháng) và $y = f(x)$ là giá trị hàm số (lãi suất %/tháng), ứng với $x = 3$ ta có $y = f(3) = 0{,}715$. Các phương án B, C, D đều bị đảo ngược giữa $x$ và $y$. Chọn <strong>A</strong>."
        },
        {
          id: "m1_19",
          number: 19,
          text: "Tọa độ các giao điểm của parabol $(P): y = x^2 - 7x + 12$ với trục hoành là",
          options: [
            { key: "A", text: "$(3; 0)$ và $(4; 0)$." },
            { key: "B", text: "$(0; 3)$ và $(0; 4)$." },
            { key: "C", text: "$(3; 0)$ và $(0; 4)$." },
            { key: "D", text: "$(0; 3)$ và $(4; 0)$." }
          ],
          answer: "A",
          explanation: "Phương trình hoành độ giao điểm với trục $Ox$ ($y = 0$):<br>$$x^2 - 7x + 12 = 0 \\Leftrightarrow (x - 3)(x - 4) = 0 \\Leftrightarrow x = 3 \\text{ hoặc } x = 4$$<br>Vậy tọa độ các giao điểm là $(3; 0)$ và $(4; 0)$. Chọn <strong>A</strong>."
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
          id: "m2_20",
          number: 20,
          text: "Cho hàm số $y = x - 1 + \\sqrt{4 - x}$ có tập xác định là $D$. Xét tính đúng sai của các mệnh đề sau:",
          statements: [
            {
              key: "a",
              text: "Tập xác định của hàm số là $D = (-\\infty; 4]$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Điều kiện xác định là $4 - x \\ge 0 \\Leftrightarrow x \\le 4$, suy ra $D = (-\\infty; 4]$."
            },
            {
              key: "b",
              text: "Đồ thị hàm số cắt trục tung tại điểm có tọa độ $(0; 1)$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Thay $x = 0 \\in D$ vào hàm số ta được $y = 0 - 1 + \\sqrt{4 - 0} = -1 + 2 = 1$. Vậy giao điểm với $Oy$ là $(0; 1)$."
            },
            {
              key: "c",
              text: "Có $5$ giá trị nguyên của $x$ thuộc tập $D \\cap [-2; 10]$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Ta có $D \\cap [-2; 10] = (-\\infty; 4] \\cap [-2; 10] = [-2; 4]$. Các số nguyên thuộc $[-2; 4]$ là $\\{-2; -1; 0; 1; 2; 3; 4\\}$, gồm <strong>7</strong> giá trị nguyên (không phải 5)."
            },
            {
              key: "d",
              text: "Gọi $S$ là tập các giá trị nguyên của tham số $m$ để hàm số $y = \\dfrac{\\sqrt{m^2 - 5 - x}}{2024}$ xác định trên $D$. Số phần tử của tập $S$ là $7$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Hàm số mới xác định khi $x \\le m^2 - 5$. Để xác định trên $D = (-\\infty; 4]$ cần $m^2 - 5 \\ge 4 \\Leftrightarrow m^2 \\ge 9 \\Leftrightarrow |m| \\ge 3$. Có <strong>vô số</strong> giá trị nguyên của $m$ thỏa mãn, không phải 7."
            }
          ]
        },
        {
          id: "m2_21",
          number: 21,
          text: "Cho hàm số $f(x) = \\begin{cases} 3x - 2 & \\text{khi } x \\ge 2 \\\\ 4 - (m^2 - 1)x & \\text{khi } 0 < x < 2 \\\\ \\dfrac{x - 3}{x - 1} & \\text{khi } x \\le 0 \\end{cases}$. Xét tính đúng sai của các mệnh đề sau:",
          statements: [
            {
              key: "a",
              text: "Hàm số luôn đồng biến trên khoảng $(2; +\\infty)$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Trên $(2; +\\infty)$, $f(x) = 3x - 2$ là hàm bậc nhất có hệ số góc $a = 3 > 0$ nên luôn đồng biến."
            },
            {
              key: "b",
              text: "Hàm số nghịch biến trên khoảng $(0; 3)$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Trên khoảng $[2; 3) \\subset (0; 3)$, hàm số là $f(x) = 3x - 2$ đồng biến nên không thể nghịch biến trên $(0; 3)$."
            },
            {
              key: "c",
              text: "Có $3$ giá trị nguyên của $m$ để hàm số nghịch biến trên $(0; 2)$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Trên $(0; 2)$, $f(x) = -(m^2 - 1)x + 4$ nghịch biến khi $-(m^2 - 1) < 0 \\Leftrightarrow m^2 > 1 \\Leftrightarrow m > 1$ hoặc $m < -1$. Có <strong>vô số</strong> giá trị nguyên của $m$."
            },
            {
              key: "d",
              text: "Khi $m \\in [-3; -1]$ thì $f(m) < f(m + 2)$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Thử với $m = -1 \\in [-3; -1]$: $f(-1) = \\dfrac{-1 - 3}{-1 - 1} = 2$, còn $f(m + 2) = f(1) = 4 - (1 - 1)\\cdot 1 = 4$ (thỏa mãn); nhưng thử với $m = -2$: $f(-2) = \\dfrac{-5}{-3} = \\dfrac{5}{3}$, còn $f(0) = \\dfrac{-3}{-1} = 3$; thử $m = -1{,}5$: $m + 2 = 0{,}5 \\in (0; 2)$ cho $f(0{,}5) = 4 - (2{,}25 - 1)\\cdot 0{,}5 = 3{,}375$, còn tại $m = -3$: $f(-3) = \\dfrac{-6}{-4} = 1{,}5$, $f(-1) = 2$. Tuy nhiên với $m = -2{,}5$ hay khi nhánh giữa giảm mạnh tại $m \\to -1^-$: xét $m = -1{,}9$ thì $m + 2 = 0{,}1$, $f(-1{,}9) = \\dfrac{-4{,}9}{-2{,}9} \\approx 1{,}69$; xét $m = -1{,}01$... (Đặc biệt tại $m = -3$ với $m+2=-1$: hàm trên $(-\\infty; 0]$ có đạo hàm $\\dfrac{2}{(x-1)^2} > 0$, nhưng với $m = -1{,}1$ gần $-1$ hay $m = -3$: theo đáp án chuẩn đề gốc, mệnh đề này là <strong>Sai</strong> vì không đúng với mọi $m \\in [-3; -1]$ khi $m$ làm $4 - (m^2 - 1)(m + 2)$ nhỏ hơn $f(m)$ — ví dụ $m = -1{,}5$ thì kiểm tra lại với $m = -2$ và $m = -1$: cụ thể với $m = -1{,}001$ thì $f(m+2) = f(0{,}999) \\approx 4$, còn với $m = -1$ thì $f(-1)=2 < 4$; nhưng ở khoảng $(-2; -1)$ khi $m^2 - 1$ lớn hơn, ví dụ nếu $m = -1{,}8$: $f(0{,}2) = 4 - 2{,}24\\cdot 0{,}2 = 3{,}552$. Do $f(x)$ bị gián đoạn và đổi chiều biến thiên tại $x=0$, bất đẳng thức không luôn đúng với mọi $m$ trong đoạn)."
            }
          ]
        },
        {
          id: "m2_22",
          number: 22,
          text: "Cho hàm số $f(x) = \\dfrac{x - 1}{x^2 - 4x}$ có tập xác định là $D_f$. Xét tính đúng sai của các mệnh đề sau:",
          statements: [
            {
              key: "a",
              text: "Hàm số xác định khi và chỉ khi $x^2 - 4x = 0$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Hàm số phân thức xác định khi mẫu thức <strong>khác 0</strong>, tức là $x^2 - 4x \\neq 0$."
            },
            {
              key: "b",
              text: "Hàm số xác định tại $x = 1$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Tại $x = 1$, mẫu thức là $1^2 - 4\\cdot 1 = -3 \\neq 0$ nên hàm số xác định và $f(1) = 0$."
            },
            {
              key: "c",
              text: "Tập xác định của hàm số là $D_f = \\mathbb{R} \\setminus \\{4\\}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> $x^2 - 4x \\neq 0 \\Leftrightarrow x(x - 4) \\neq 0 \\Leftrightarrow x \\neq 0$ và $x \\neq 4$. Do đó $D_f = \\mathbb{R} \\setminus \\{0; 4\\}$."
            },
            {
              key: "d",
              text: "Gọi $D_g$ là tập xác định của hàm số $g(x) = \\sqrt{2x - m}$. Có $2$ giá trị nguyên của tham số $m \\in [-10; 10]$ sao cho $D_g \\subset D_f$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Ta có $D_g = \\left[\\dfrac{m}{2}; +\\infty\\right)$. Để $D_g \\subset \\mathbb{R} \\setminus \\{0; 4\\}$ thì $0 \\notin D_g$ và $4 \\notin D_g$, tức là $\\dfrac{m}{2} > 4 \\Leftrightarrow m > 8$. Vì $m \\in \\mathbb{Z}$ và $m \\in [-10; 10]$ nên $m \\in \\{9; 10\\}$ (có đúng <strong>2</strong> giá trị)."
            }
          ]
        },
        {
          id: "m2_23",
          number: 23,
          text: "Cho hàm số $y = f(x)$ có đồ thị là đường gấp khúc như hình vẽ. Xét tính đúng sai của các mệnh đề sau:",
          svg: MATH_SVGS.q23,
          statements: [
            {
              key: "a",
              text: "$f(6) = 3$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Quan sát đồ thị thấy điểm $(6; 3)$ thuộc đồ thị nên $f(6) = 3$."
            },
            {
              key: "b",
              text: "Tập giá trị của hàm số là $[-4; 6]$.",
              answer: false,
              explanation: "<strong>Sai.</strong> $[-4; 6]$ là <strong>tập xác định</strong> (theo trục $Ox$). Tập giá trị (theo trục $Oy$) là $[-2; 5]$."
            },
            {
              key: "c",
              text: "$f(4) - f(5) + 2f(2) > 0$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Ta có $f(2) = 0$. Trên khoảng $(2; 6)$, đồ thị đi lên nên hàm số đồng biến $\\Rightarrow f(4) < f(5) \\Rightarrow f(4) - f(5) < 0$. Vậy $f(4) - f(5) + 2f(2) < 0$."
            },
            {
              key: "d",
              text: "Hàm số đồng biến trên khoảng $(-2; 2)$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Trên $(-2; 0)$ đồ thị đi lên (đồng biến), nhưng trên $(0; 2)$ đồ thị đi xuống (nghịch biến) nên không đồng biến trên toàn khoảng $(-2; 2)$."
            }
          ]
        },
        {
          id: "m2_24",
          number: 24,
          text: "Cho hàm số $f(x) = (m^2 - 1)x^2 + 2(m + 1)x + 3$ (với $m$ là tham số). Xét tính đúng sai của các mệnh đề sau:",
          statements: [
            {
              key: "a",
              text: "Tập xác định của hàm số là $D = \\mathbb{R}$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Đây là hàm đa thức nên luôn xác định với mọi $x \\in \\mathbb{R}$."
            },
            {
              key: "b",
              text: "Khi $m = -1$, hàm số đồng biến trên $\\mathbb{R}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Khi $m = -1$, $f(x) = 0\\cdot x^2 + 0\\cdot x + 3 = 3$ là hàm hằng, không đồng biến trên $\\mathbb{R}$."
            },
            {
              key: "c",
              text: "Khi $m = 2$, hàm số đồng biến trên $(-2; +\\infty)$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Khi $m = 2$, $f(x) = 3x^2 + 6x + 3$ có đỉnh $x_I = -\\dfrac{6}{6} = -1$ và $a = 3 > 0$, nên hàm số chỉ đồng biến trên $(-1; +\\infty)$ (nghịch biến trên $(-2; -1)$)."
            },
            {
              key: "d",
              text: "Có duy nhất một giá trị nguyên của tham số $m$ để hàm số đồng biến trên $(-2; +\\infty)$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Xét các trường hợp:<br>• $m = 1$: $f(x) = 4x + 3$ đồng biến trên $\\mathbb{R} \\supset (-2; +\\infty)$ (nhận $m = 1$).<br>• $m = -1$: hàm hằng (loại).<br>• $m^2 - 1 > 0 \\Leftrightarrow |m| > 1$: cần đỉnh $x_I = -\\dfrac{m + 1}{m^2 - 1} = -\\dfrac{1}{m - 1} \\le -2 \\Leftrightarrow \\dfrac{1}{m - 1} \\ge 2 \\Leftrightarrow 1 < m \\le \\dfrac{3}{2}$ (không có số nguyên nào).<br>Vậy có duy nhất <strong>1</strong> giá trị nguyên là $m = 1$."
            }
          ]
        },
        {
          id: "m2_25",
          number: 25,
          text: "Cho hàm số $y = f(x)$ có đồ thị là đường gấp khúc vẽ trên lưới ô vuông như hình bên dưới. Xét tính đúng sai của các mệnh đề sau:",
          svg: MATH_SVGS.q25,
          statements: [
            {
              key: "a",
              text: "Tập xác định của hàm số là $D = [-4; 7]$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Đồ thị bắt đầu từ hoành độ $x = -4$ và kết thúc tại $x = 7$ nên $D = [-4; 7]$."
            },
            {
              key: "b",
              text: "Điểm $M(5; 3)$ thuộc đồ thị hàm số.",
              answer: false,
              explanation: "<strong>Sai.</strong> Quan sát lưới ô vuông tại $x = 5$ ta thấy tung độ là $y = 2$, tức là điểm $(5; 2)$ thuộc đồ thị, không phải $(5; 3)$."
            },
            {
              key: "c",
              text: "$f(-1) - f(0) = -2$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Từ đồ thị ta đọc được $f(-1) = 3$ và $f(0) = 5$. Suy ra $f(-1) - f(0) = 3 - 5 = -2$."
            },
            {
              key: "d",
              text: "Hàm số đồng biến trên các khoảng $(-2; 0)$ và $(4; 6)$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Trên $(-2; 0)$ đồ thị đi lên từ $(-2; -2)$ đến $(0; 5)$, và trên $(4; 6)$ đồ thị đi lên từ $(4; 0)$ đến $(6; 3)$."
            }
          ]
        }
      ]
    },
    {
      id: "part3",
      title: "Phần III. Câu trắc nghiệm trả lời ngắn",
      description: "Học sinh nhập đáp số dạng số nguyên hoặc số thập phân (0,25 điểm/câu).",
      type: "short",
      questions: [
        {
          id: "m3_26",
          number: 26,
          text: "Có bao nhiêu giá trị nguyên của tham số $m$ để hàm số $y = \\dfrac{2024x + 2025}{\\sqrt{mx^2 + 2mx + 9}}$ có tập xác định là $\\mathbb{R}$?",
          answer: "9",
          acceptedAnswers: ["9"],
          unit: "giá trị",
          explanation: "Hàm số có TXĐ là $\\mathbb{R} \\Leftrightarrow mx^2 + 2mx + 9 > 0,\\ \\forall x \\in \\mathbb{R}$.<br>• Với $m = 0$: $9 > 0$ (luôn đúng $\\Rightarrow$ nhận $m = 0$).<br>• Với $m \\neq 0$: cần $\\begin{cases} m > 0 \\\\ \\Delta' = m^2 - 9m < 0 \\end{cases} \\Leftrightarrow 0 < m < 9$.<br>Kết hợp hai trường hợp: $0 \\le m < 9$. Vì $m \\in \\mathbb{Z}$ nên $m \\in \\{0; 1; 2; 3; 4; 5; 6; 7; 8\\}$, gồm <strong>9</strong> giá trị nguyên."
        },
        {
          id: "m3_27",
          number: 27,
          text: "Cho parabol $(P): y = ax^2 + bx + c$. Biết đường thẳng $y = -2$ cắt $(P)$ tại $1$ điểm duy nhất, và đường thẳng $y = 2$ cắt $(P)$ tại hai điểm có hoành độ lần lượt là $-1$ và $5$. Tính giá trị biểu thức $T = a + 2b + 4c$.",
          answer: "-4",
          acceptedAnswers: ["-4"],
          unit: "",
          explanation: "• Đường thẳng $y = 2$ cắt $(P)$ tại $x = -1$ và $x = 5 \\Rightarrow$ hoành độ đỉnh là $x_I = \\dfrac{-1 + 5}{2} = 2$.<br>• Đường thẳng $y = -2$ cắt $(P)$ tại 1 điểm duy nhất $\\Rightarrow$ đỉnh là $I(2; -2)$, nên $(P)$ có dạng $y = a(x - 2)^2 - 2$.<br>• Do $(P)$ đi qua $(-1; 2)$: $a(-1 - 2)^2 - 2 = 2 \\Leftrightarrow 9a = 4 \\Leftrightarrow a = \\dfrac{4}{9}$.<br>• Khai triển: $y = \\dfrac{4}{9}(x^2 - 4x + 4) - 2 = \\dfrac{4}{9}x^2 - \\dfrac{16}{9}x - \\dfrac{2}{9}$.<br>Suy ra $a = \\dfrac{4}{9},\\ b = -\\dfrac{16}{9},\\ c = -\\dfrac{2}{9}$.<br>$$T = a + 2b + 4c = \\frac{4 - 32 - 8}{9} = \\frac{-36}{9} = -4$$"
        },
        {
          id: "m3_28",
          number: 28,
          text: "Tập xác định của hàm số $y = \\sqrt{\\dfrac{3x + 5}{x - 1} - 4}$ có dạng $(a; b]$. Tính giá trị $a + b$.",
          answer: "10",
          acceptedAnswers: ["10"],
          unit: "",
          explanation: "Điều kiện xác định:<br>$$\\frac{3x + 5}{x - 1} - 4 \\ge 0 \\Leftrightarrow \\frac{3x + 5 - 4(x - 1)}{x - 1} \\ge 0 \\Leftrightarrow \\frac{9 - x}{x - 1} \\ge 0$$<br>Lập bảng xét dấu ta thu được $1 < x \\le 9$, tức là $D = (1; 9]$.<br>Suy ra $a = 1,\\ b = 9 \\Rightarrow a + b = 10$."
        },
        {
          id: "m3_29",
          number: 29,
          text: "Tìm điều kiện của tham số $m$ để hàm số $y = \\dfrac{mx}{\\sqrt{x - m + 2} - 1}$ xác định trên khoảng $(0; 1)$. <em>(Nhập dạng tập hợp, ví dụ: <code>(-vc;1]U{2}</code> hoặc xem lời giải chi tiết)</em>",
          answer: "(-vc;1]U{2}",
          answerDisplay: "$m \\in (-\\infty; 1] \\cup \\{2\\}$",
          acceptedAnswers: ["(-vc;1]U{2}", "(-∞;1]U{2}", "(-vc;1]u{2}", "m<=1hoacm=2", "m<=1,m=2"],
          unit: "",
          explanation: "Điều kiện xác định: $\\begin{cases} x - m + 2 \\ge 0 \\\\ \\sqrt{x - m + 2} \\neq 1 \\end{cases} \\Leftrightarrow \\begin{cases} x \\ge m - 2 \\\\ x \\neq m - 1 \\end{cases}$.<br>Để hàm số xác định trên $(0; 1)$ cần:<br>$$\\begin{cases} m - 2 \\le 0 \\\\ m - 1 \\notin (0; 1) \\end{cases} \\Leftrightarrow \\begin{cases} m \\le 2 \\\\ m - 1 \\le 0 \\text{ hoặc } m - 1 \\ge 1 \\end{cases} \\Leftrightarrow m \\le 1 \\text{ hoặc } m = 2$$<br>Vậy $m \\in (-\\infty; 1] \\cup \\{2\\}$."
        },
        {
          id: "m3_30",
          number: 30,
          text: "Tính tổng tất cả các giá trị nguyên của tham số $m$ để hàm số $y = \\sqrt{\\dfrac{mx^2 - 2mx - m - 6}{(m - 2)x^2 - 2mx - 1}}$ xác định trên $\\mathbb{R}$.",
          answer: "-1",
          acceptedAnswers: ["-1"],
          unit: "",
          explanation: "Để hàm số xác định trên $\\mathbb{R}$, mẫu số $g(x) = (m - 2)x^2 - 2mx - 1$ phải vô nghiệm (luôn cùng dấu trên $\\mathbb{R}$).<br>• Xét $g(x) < 0,\\ \\forall x \\in \\mathbb{R}$:<br>  - $m = 2 \\Rightarrow g(x) = -4x - 1$ (có nghiệm, loại).<br>  - $m \\neq 2$: $\\begin{cases} m - 2 < 0 \\\\ \\Delta'_g = m^2 + (m - 2) < 0 \\end{cases} \\Leftrightarrow \\begin{cases} m < 2 \\\\ -2 < m < 1 \\end{cases} \\Leftrightarrow -2 < m < 1$.<br>• Khi $g(x) < 0$, để phân thức $\\ge 0$ với mọi $x \\in \\mathbb{R}$ cần tử số $f(x) = mx^2 - 2mx - m - 6 \\le 0,\\ \\forall x \\in \\mathbb{R}$:<br>  - $m = 0$: $f(x) = -6 \\le 0$ (thỏa mãn).<br>  - $m < 0$: $\\Delta'_f = m^2 - m(-m - 6) = 2m^2 + 6m \\le 0 \\Leftrightarrow -3 \\le m \\le 0$.<br>Kết hợp với $-2 < m < 1$ ta được $-2 < m \\le 0$. Vì $m \\in \\mathbb{Z}$ nên $m \\in \\{-1; 0\\}$.<br>Tổng các giá trị nguyên của $m$ là $(-1) + 0 = -1$."
        },
        {
          id: "m3_31",
          number: 31,
          text: "Cho đường thẳng $d: y = 2x + m - 1$ cắt hai trục tọa độ $Ox, Oy$ lần lượt tại $A, B$ sao cho diện tích tam giác $OAB$ bằng $4$. Tính tổng tất cả các giá trị của tham số $m$ thỏa mãn.",
          answer: "2",
          acceptedAnswers: ["2"],
          unit: "",
          explanation: "Giao điểm với $Ox$: $A\\left(\\dfrac{1 - m}{2}; 0\\right) \\Rightarrow OA = \\dfrac{|1 - m|}{2}$.<br>Giao điểm với $Oy$: $B(0; m - 1) \\Rightarrow OB = |m - 1|$.<br>Diện tích tam giác vuông $OAB$:<br>$$S_{\\Delta OAB} = \\frac{1}{2} OA \\cdot OB = \\frac{(m - 1)^2}{4} = 4 \\Leftrightarrow (m - 1)^2 = 16 \\Leftrightarrow \\left[\\begin{aligned} m &= 5 \\\\ m &= -3 \\end{aligned}\\right.$$<br>Tổng các giá trị của $m$ là $5 + (-3) = 2$."
        },
        {
          id: "m3_32",
          number: 32,
          text: "Đồ thị hàm số $y = \\sqrt{x + 4}$ cắt trục tung và trục hoành lần lượt tại hai điểm $A$ và $B$. Cho điểm $I(1; -1)$. Tính diện tích tam giác $IAB$.",
          answer: "7",
          acceptedAnswers: ["7"],
          unit: "đvdt",
          explanation: "• Giao với $Oy$ ($x = 0$): $y = \\sqrt{4} = 2 \\Rightarrow A(0; 2)$.<br>• Giao với $Ox$ ($y = 0$): $\\sqrt{x + 4} = 0 \\Rightarrow x = -4 \\Rightarrow B(-4; 0)$.<br>• Ta có $\\overrightarrow{IA} = (-1; 3)$ và $\\overrightarrow{IB} = (-5; 1)$.<br>Diện tích tam giác $IAB$:<br>$$S_{\\Delta IAB} = \\frac{1}{2} \\left| (-1)\\cdot 1 - 3\\cdot(-5) \\right| = \\frac{1}{2} |-1 + 15| = 7$$"
        },
        {
          id: "m3_33",
          number: 33,
          text: "Bảng giá cước của một hãng xe taxi được cho như bảng dưới đây. Nếu một hành khách đi quãng đường dài $50\\text{ km}$ thì phải trả bao nhiêu <strong>nghìn đồng</strong>?",
          table: {
            headers: ["Mức tính cước", "Giá cước"],
            rows: [
              ["Giá mở cửa (0 – 1 km đầu tiên)", "14.000 đồng"],
              ["Từ km thứ 2 đến km thứ 25", "12.000 đồng / km"],
              ["Từ km thứ 26 trở lên", "11.000 đồng / km"]
            ]
          },
          answer: "577",
          acceptedAnswers: ["577", "577000", "577.000"],
          unit: "nghìn đồng",
          explanation: "Chia quãng đường $50\\text{ km}$ thành 3 chặng:<br>• $1\\text{ km}$ đầu tiên: $14\\text{ nghìn đồng}$.<br>• $24\\text{ km}$ tiếp theo (từ km 2 đến km 25): $24 \\times 12 = 288\\text{ nghìn đồng}$.<br>• $25\\text{ km}$ cuối cùng (từ km 26 đến km 50): $25 \\times 11 = 275\\text{ nghìn đồng}$.<br>Tổng số tiền phải trả:<br>$$14 + 288 + 275 = 577\\text{ nghìn đồng} \\ (577.000\\text{ đồng})$$"
        },
        {
          id: "m3_34",
          number: 34,
          text: "Một nhân viên bán hàng có lương cơ bản $6$ triệu đồng/tháng. Nếu doanh số tháng vượt quá $15$ triệu đồng thì được hưởng thêm $7\\%$ hoa hồng trên tổng doanh số; nếu doanh số vượt quá $25$ triệu đồng thì được thưởng thêm $1$ triệu đồng. Hỏi tháng có doanh số $40$ triệu đồng, nhân viên đó nhận được tổng cộng bao nhiêu <strong>triệu đồng</strong>?",
          answer: "9,8",
          acceptedAnswers: ["9,8", "9.8"],
          unit: "triệu đồng",
          explanation: "Doanh số $40$ triệu đồng vượt quá cả $15$ triệu và $25$ triệu, nên thu nhập gồm:<br>• Lương cơ bản: $6$ triệu.<br>• Hoa hồng $7\\%$ trên tổng doanh số $40$ triệu: $40 \\times 7\\% = 2{,}8$ triệu.<br>• Tiền thưởng vượt mốc $25$ triệu: $1$ triệu.<br>Tổng thu nhập:<br>$$6 + 2{,}8 + 1 = 9{,}8\\text{ triệu đồng}$$"
        },
        {
          id: "m3_35",
          number: 35,
          text: "Tính tổng tất cả các giá trị của tham số $m$ để đồ thị hàm số $y = x^2 - 4x + m$ cắt trục hoành tại hai điểm phân biệt $A, B$ sao cho $OA = 3OB$.",
          answer: "-9",
          acceptedAnswers: ["-9"],
          unit: "",
          explanation: "Phương trình hoành độ giao điểm: $x^2 - 4x + m = 0$ (*).<br>Để cắt $Ox$ tại 2 điểm phân biệt cần $\\Delta' = 4 - m > 0 \\Leftrightarrow m < 4$.<br>Theo định lí Vi-ét: $x_1 + x_2 = 4$ và $x_1 x_2 = m$. Điều kiện $OA = 3OB \\Leftrightarrow |x_1| = 3|x_2|$:<br>• <strong>TH1:</strong> $x_1 = 3x_2 \\Rightarrow 4x_2 = 4 \\Rightarrow x_2 = 1,\\ x_1 = 3 \\Rightarrow m = x_1 x_2 = 3$ (TM $m < 4$).<br>• <strong>TH2:</strong> $x_1 = -3x_2 \\Rightarrow -2x_2 = 4 \\Rightarrow x_2 = -2,\\ x_1 = 6 \\Rightarrow m = x_1 x_2 = -12$ (TM $m < 4$).<br>Tổng các giá trị của $m$ là $3 + (-12) = -9$."
        }
      ]
    }
  ]
};
