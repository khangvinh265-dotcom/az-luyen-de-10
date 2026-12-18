// Vật lí 10 – Bộ 10 đề trúng tủ cuối học kì I (Mapstudy – Thầy Vũ Ngọc Anh)
// Tệp 2/2: Đề 06 đến Đề 10 (mỗi đề 28 câu chuẩn THPT 2025: 18 TN + 4 Đ/S + 6 TLN)

const PHYSICS_HK1_DE_6_10 = [
  // =========================================================================
  // ĐỀ 06
  // =========================================================================
  {
    id: "vatli10_hk1_de06",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    category: "luyende",
    title: "Đề 06 – Ôn thi Cuối học kì I Vật lí 10",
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
            id: "hk1_d6_p1_1", number: 1,
            text: "Một vật được coi là chất điểm khi vật",
            options: [
              { key: "A", text: "có kích thước rất lớn so với chiều dài quỹ đạo của vật." },
              { key: "B", text: "có kích thước rất nhỏ." },
              { key: "C", text: "có kích thước rất nhỏ so với khoảng cách mà ta xét đến." },
              { key: "D", text: "và khoảng cách ta xét đến đều rất nhỏ." }
            ],
            answer: "C",
            explanation: "Vật được coi là chất điểm khi kích thước của nó rất nhỏ so với chiều dài quỹ đạo hoặc khoảng cách mà ta xét đến."
          },
          {
            id: "hk1_d6_p1_2", number: 2,
            text: "Lực căng dây có đặc điểm nào sau đây?",
            options: [
              { key: "A", text: "Tỉ lệ nghịch với chiều dài dây." },
              { key: "B", text: "Luôn là lực đẩy." },
              { key: "C", text: "Chỉ xuất hiện khi dây bị chùng." },
              { key: "D", text: "Hướng dọc theo dây vào phía giữa của dây." }
            ],
            answer: "D",
            explanation: "Lực căng dây là lực kéo xuất hiện khi dây bị căng, phương dọc theo sợi dây và chiều hướng vào phía giữa dây."
          },
          {
            id: "hk1_d6_p1_3", number: 3,
            text: "Gia tốc là một đại lượng",
            options: [
              { key: "A", text: "đại số, đặc trưng cho sự biến đổi nhanh hay chậm của chuyển động." },
              { key: "B", text: "đại số, đặc trưng cho tính không đổi của vận tốc." },
              { key: "C", text: "vectơ, đặc trưng cho sự biến đổi nhanh hay chậm của chuyển động." },
              { key: "D", text: "vectơ, đặc trưng cho sự biến đổi nhanh hay chậm của vận tốc." }
            ],
            answer: "D",
            explanation: "Gia tốc là đại lượng vectơ, đặc trưng cho sự biến đổi nhanh hay chậm của vận tốc."
          },
          {
            id: "hk1_d6_p1_4", number: 4,
            text: "Một tàu thủy tăng tốc đều đặn từ $15\\text{ m/s}$ đến $27\\text{ m/s}$ trên một quãng đường thẳng dài $75\\text{ m}$. Chọn chiều dương là chiều chuyển động. Gia tốc của đoàn tàu có độ lớn là",
            options: [
              { key: "A", text: "$3{,}15\\text{ m/s}^2$." },
              { key: "B", text: "$1{,}50\\text{ m/s}^2$." },
              { key: "C", text: "$3{,}36\\text{ m/s}^2$." },
              { key: "D", text: "$2{,}50\\text{ m/s}^2$." }
            ],
            answer: "C",
            explanation: "$a = \\dfrac{v^2 - v_0^2}{2s} = \\dfrac{27^2 - 15^2}{2\\cdot 75} = \\dfrac{504}{150} = 3{,}36\\text{ m/s}^2$."
          },
          {
            id: "hk1_d6_p1_5", number: 5,
            text: "Một vật đang chuyển động với vận tốc $\\vec{v}$. Nếu bỗng nhiên tất cả các lực tác dụng lên nó mất đi thì vật sẽ",
            options: [
              { key: "A", text: "chuyển động tròn đều." },
              { key: "B", text: "chuyển động chậm dần rồi dừng lại." },
              { key: "C", text: "tiếp tục chuyển động thẳng đều với vận tốc $\\vec{v}$." },
              { key: "D", text: "dừng lại ngay lập tức." }
            ],
            answer: "C",
            explanation: "Theo định luật I Newton, vật tiếp tục chuyển động thẳng đều với vận tốc $\\vec{v}$."
          },
          {
            id: "hk1_d6_p1_6", number: 6,
            text: "Hình dạng quỹ đạo của một vật được ném ngang trong trọng trường (bỏ qua sức cản không khí) là một",
            options: [
              { key: "A", text: "nhánh đường parabol." },
              { key: "B", text: "đường thẳng." },
              { key: "C", text: "đường tròn." },
              { key: "D", text: "đường gấp khúc." }
            ],
            answer: "A",
            explanation: "Quỹ đạo của chuyển động ném ngang là một nhánh đường parabol."
          },
          {
            id: "hk1_d6_p1_7", number: 7,
            text: "Một vật nặng được treo đứng yên bằng một sợi dây mảnh. Lực căng dây có độ lớn bằng",
            options: [
              { key: "A", text: "hai lần trọng lượng của vật." },
              { key: "B", text: "không phụ thuộc vào khối lượng vật." },
              { key: "C", text: "trọng lượng của vật." },
              { key: "D", text: "luôn lớn hơn trọng lượng vật." }
            ],
            answer: "C",
            explanation: "Vật cân bằng nên $T = P$ (bằng trọng lượng của vật)."
          },
          {
            id: "hk1_d6_p1_8", number: 8,
            text: "Một vật được ném xiên từ mặt đất với vận tốc ban đầu $v_0$ hợp với phương ngang một góc $\\alpha$. Bỏ qua sức cản của không khí. Tầm bay cao của vật là",
            options: [
              { key: "A", text: "$\\dfrac{v_0^2\\sin^2\\alpha}{2g}$." },
              { key: "B", text: "$\\dfrac{v_0\\sin 2\\alpha}{2g}$." },
              { key: "C", text: "$\\dfrac{v_0^2\\sin^2 2\\alpha}{g}$." },
              { key: "D", text: "$\\dfrac{v_0\\sin^2\\alpha}{g}$." }
            ],
            answer: "A",
            explanation: "Tầm cao cực đại của vật ném xiên: $H = \\dfrac{v_0^2\\sin^2\\alpha}{2g}$."
          },
          {
            id: "hk1_d6_p1_9", number: 9,
            text: "Để giảm ma sát có hại khi các chi tiết máy trượt lên nhau, người ta thường làm gì?",
            options: [
              { key: "A", text: "Tăng tốc độ chuyển động." },
              { key: "B", text: "Bôi trơn bằng dầu, mỡ." },
              { key: "C", text: "Tăng áp lực lên bề mặt." },
              { key: "D", text: "Làm nhám bề mặt tiếp xúc." }
            ],
            answer: "B",
            explanation: "Bôi trơn bằng dầu, mỡ giúp giảm hệ số ma sát trượt giữa các bề mặt tiếp xúc."
          },
          {
            id: "hk1_d6_p1_10", number: 10,
            text: "Trọng lượng của một vật là",
            options: [
              { key: "A", text: "lượng chất chứa trong vật đó." },
              { key: "B", text: "lực kéo của dây treo vật." },
              { key: "C", text: "hằng số không thay đổi ở mọi nơi." },
              { key: "D", text: "độ lớn của trọng lực tác dụng lên vật." }
            ],
            answer: "D",
            explanation: "Trọng lượng là độ lớn của trọng lực tác dụng lên vật ($P = mg$)."
          },
          {
            id: "hk1_d6_p1_11", number: 11,
            text: "Một lực có độ lớn $2\\text{ N}$ tác dụng vào vật có khối lượng $1\\text{ kg}$. Gia tốc của vật thu được là",
            options: [
              { key: "A", text: "$1\\text{ m/s}^2$." },
              { key: "B", text: "$3\\text{ m/s}^2$." },
              { key: "C", text: "$0{,}5\\text{ m/s}^2$." },
              { key: "D", text: "$2\\text{ m/s}^2$." }
            ],
            answer: "D",
            explanation: "$a = \\dfrac{F}{m} = \\dfrac{2}{1} = 2\\text{ m/s}^2$."
          },
          {
            id: "hk1_d6_p1_12", number: 12,
            text: "Khi có hai lực $\\vec{F}_1$ và $\\vec{F}_2$ cùng tác dụng vào một vật, lực tổng hợp $\\vec{F}$ có giá trị lớn nhất khi góc giữa hai lực bằng",
            options: [
              { key: "A", text: "$90^\\circ$." },
              { key: "B", text: "$180^\\circ$." },
              { key: "C", text: "$45^\\circ$." },
              { key: "D", text: "$0^\\circ$." }
            ],
            answer: "D",
            explanation: "$F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha}$ đạt cực đại $F_1 + F_2$ khi $\\cos\\alpha = 1 \\Leftrightarrow \\alpha = 0^\\circ$."
          },
          {
            id: "hk1_d6_p1_13", number: 13,
            text: "Chuyển động của các vật $P, Q, R, S$ và $T$ được đánh dấu trên một thang chia độ như Hình 9. Kết luận nào sau đây là <strong>đúng</strong>?",
            image: "figures/hk1/de06_p1_c13.png",
            options: [
              { key: "A", text: "Quãng đường vật $P$ đi được là $3\\text{ m}$." },
              { key: "B", text: "Độ dịch chuyển của vật $T$ là $7\\text{ m}$." },
              { key: "C", text: "Độ dịch chuyển của vật $S$ là $7\\text{ m}$." },
              { key: "D", text: "Quãng đường đi được của vật $R$ là $3\\text{ m}$." }
            ],
            answer: "B",
            explanation: "Quan sát Hình 9: $P$ đi từ $1\\to 11$ ($10\\text{ m}$); $R$ đi từ $0\\to 6\\to 3$ (quãng đường $9\\text{ m}$, độ dịch chuyển $3\\text{ m}$); $S$ đi từ $11\\to 7$ (độ lớn $4\\text{ m}$); $T$ đi từ $7\\to 11\\to 8$ có tổng quãng đường $4 + 3 = 7\\text{ m}$ (đề gốc dùng phương án B)."
          },
          {
            id: "hk1_d6_p1_14", number: 14,
            text: "Trọng lực là lực của Trái Đất tác dụng lên các vật, gây ra cho chúng",
            options: [
              { key: "A", text: "sự biến dạng dẻo." },
              { key: "B", text: "chuyển động thẳng đều." },
              { key: "C", text: "vận tốc lớn." },
              { key: "D", text: "gia tốc rơi tự do." }
            ],
            answer: "D",
            explanation: "Trọng lực gây ra cho các vật gia tốc rơi tự do $\\vec{g}$."
          },
          {
            id: "hk1_d6_p1_15", number: 15,
            text: "Quán tính của một vật là tính chất của vật có xu hướng",
            options: [
              { key: "A", text: "giữ nguyên vận tốc của vật." },
              { key: "B", text: "tăng tốc độ khi có lực tác dụng." },
              { key: "C", text: "thay đổi hình dạng của vật." },
              { key: "D", text: "hút các vật khác về phía nó." }
            ],
            answer: "A",
            explanation: "Quán tính là tính chất bảo toàn vận tốc (cả hướng và độ lớn) của vật."
          },
          {
            id: "hk1_d6_p1_16", number: 16,
            text: "Phân tích lực là phép thay thế",
            options: [
              { key: "A", text: "lực ma sát bằng lực đẩy." },
              { key: "B", text: "nhiều lực bằng một lực duy nhất." },
              { key: "C", text: "trọng lực bằng lực căng dây." },
              { key: "D", text: "một lực bằng hai hay nhiều lực thành phần có tác dụng giống hệt lực đó." }
            ],
            answer: "D",
            explanation: "Theo định nghĩa phép phân tích lực."
          },
          {
            id: "hk1_d6_p1_17", number: 17,
            text: "Đại lượng đặc trưng cho mức độ quán tính của vật là",
            options: [
              { key: "A", text: "Gia tốc." },
              { key: "B", text: "Vận tốc." },
              { key: "C", text: "Khối lượng." },
              { key: "D", text: "Lực." }
            ],
            answer: "C",
            explanation: "Khối lượng đặc trưng cho mức quán tính của vật."
          },
          {
            id: "hk1_d6_p1_18", number: 18,
            text: "Cặp lực – phản lực luôn xuất hiện và mất đi",
            options: [
              { key: "A", text: "tùy vào khối lượng vật." },
              { key: "B", text: "khi vật dừng lại." },
              { key: "C", text: "khác thời điểm." },
              { key: "D", text: "đồng thời." }
            ],
            answer: "D",
            explanation: "Theo định luật III Newton, lực và phản lực luôn xuất hiện và mất đi đồng thời."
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
            id: "hk1_d6_p2_1", number: 1,
            text: "Một chiếc đèn chùm nặng $10\\text{ kg}$ được treo vào trần nhà bằng hai sợi dây tạo với phương ngang các góc $\\alpha = 30^\\circ$. Lấy $g = 10\\text{ m/s}^2$.",
            image: "figures/hk1/de06_p2_c1.png",
            statements: [
              { key: "a", text: "Do tính đối xứng, lực căng của hai sợi dây treo đèn phải có độ lớn bằng nhau.", answer: true, explanation: "<strong>Đúng.</strong> Hai dây hợp cùng góc $30^\\circ$ với phương ngang nên chiếu lên phương ngang $T_1\\cos 30^\\circ = T_2\\cos 30^\\circ \\Rightarrow T_1 = T_2$." },
              { key: "b", text: "Trọng lực tác dụng lên đèn có độ lớn là $100\\text{ N}$.", answer: true, explanation: "<strong>Đúng.</strong> $P = mg = 10\\cdot 10 = 100\\text{ N}$." },
              { key: "c", text: "Tổng độ lớn lực căng của hai dây treo phải đúng bằng $100\\text{ N}$.", answer: false, explanation: "<strong>Sai.</strong> Chiếu lên phương thẳng đứng: $2T\\sin 30^\\circ = P \\Rightarrow T = 100\\text{ N} \\Rightarrow T_1 + T_2 = 200\\text{ N}$." },
              { key: "d", text: "Độ lớn lực căng của mỗi sợi dây treo là $100\\text{ N}$.", answer: true, explanation: "<strong>Đúng.</strong> $T_1 = T_2 = \\dfrac{P}{2\\sin 30^\\circ} = 100\\text{ N}$." }
            ]
          },
          {
            id: "hk1_d6_p2_2", number: 2,
            text: "Một máy bay cứu trợ bay theo phương ngang ở độ cao $h$ với vận tốc $v_0$ và thả một gói hàng xuống vị trí bị lũ lụt. Bỏ qua sức cản không khí, lấy $g = 10\\text{ m/s}^2$.",
            statements: [
              { key: "a", text: "Để gói hàng rơi trúng mục tiêu, máy bay phải thả hàng ngay khi bay ngang qua phía trên mục tiêu đó.", answer: false, explanation: "<strong>Sai.</strong> Do quán tính, gói hàng có vận tốc ngang $v_0$ nên sẽ rơi về phía trước; máy bay phải thả trước khi tới mục tiêu một khoảng bằng tầm xa $L$." },
              { key: "b", text: "Thời gian rơi của gói hàng chỉ phụ thuộc vào độ cao $h$, không phụ thuộc vào $v_0$.", answer: true, explanation: "<strong>Đúng.</strong> $t = \\sqrt{\\dfrac{2h}{g}}$ không phụ thuộc $v_0$." },
              { key: "c", text: "Người đứng dưới đất nhìn thấy gói hàng bay theo một đường thẳng đứng.", answer: false, explanation: "<strong>Sai.</strong> Người dưới đất thấy gói hàng chuyển động theo nhánh parabol." },
              { key: "d", text: "Nếu $h = 500\\text{ m}$ và $v_0 = 50\\text{ m/s}$, tầm xa của gói hàng là $500\\text{ m}$.", answer: true, explanation: "<strong>Đúng.</strong> $t = \\sqrt{\\dfrac{2\\cdot 500}{10}} = 10\\text{ s} \\Rightarrow L = 50\\cdot 10 = 500\\text{ m}$." }
            ]
          },
          {
            id: "hk1_d6_p2_3", number: 3,
            text: "Một học sinh lặp lại thí nghiệm kinh điển của Galileo: thả nhẹ xe lăn nhỏ từ đầu dốc nghiêng có treo các chuông sao cho khoảng thời gian xe đi giữa hai chuông liên tiếp là như nhau (tiếng chuông kêu đều đặn).",
            image: "figures/hk1/de06_p2_c3.png",
            statements: [
              { key: "a", text: "Chuyển động của xe là chuyển động nhanh dần đều.", answer: true, explanation: "<strong>Đúng.</strong> Xe thả từ đầu dốc chịu thành phần trọng lực không đổi dọc dốc nên chuyển động nhanh dần đều." },
              { key: "b", text: "Kể từ cái chuông gần xe nhất, khoảng cách giữa các chuông liên tiếp luôn tăng dần.", answer: true, explanation: "<strong>Đúng.</strong> Trong những khoảng thời gian bằng nhau liên tiếp, quãng đường đi được tăng dần theo tỉ lệ $1 : 3 : 5 : 7 \\dots$" },
              { key: "c", text: "Đồ thị vận tốc – thời gian của xe có dạng đường thẳng không đi qua gốc tọa độ.", answer: false, explanation: "<strong>Sai.</strong> Xe được thả nhẹ ($v_0 = 0$) nên $v = at$ là đường thẳng đi qua gốc tọa độ." },
              { key: "d", text: "Độ nghiêng của dốc càng lớn thì gia tốc của xe càng lớn.", answer: true, explanation: "<strong>Đúng.</strong> $a = g\\sin\\alpha$ tăng khi góc nghiêng $\\alpha$ tăng." }
            ]
          },
          {
            id: "hk1_d6_p2_4", number: 4,
            text: "Hai vật có khối lượng $m_1 = 3\\text{ kg}$, $m_2 = 5\\text{ kg}$ được nối với nhau bằng một sợi dây mảnh nhẹ, không dãn, nằm trên mặt phẳng nằm ngang và chịu tác dụng của lực $\\vec{F}$ có độ lớn $10\\text{ N}$ đặt lên vật $m_1$ như hình vẽ. Bỏ qua ma sát.",
            image: "figures/hk1/de06_p2_c4.png",
            statements: [
              { key: "a", text: "Lực phát động làm vật $m_2$ chuyển động là lực $\\vec{F}$.", answer: false, explanation: "<strong>Sai.</strong> Lực trực tiếp kéo vật $m_2$ chuyển động là lực căng dây $\\vec{T}_2$." },
              { key: "b", text: "Dây tác dụng lên hai vật hai lực căng $\\vec{T}_1; \\vec{T}_2$, đây là hai lực trực đối không cân bằng.", answer: true, explanation: "<strong>Đúng.</strong> Hai lực căng cùng phương, ngược chiều, cùng độ lớn nhưng đặt vào hai vật khác nhau nên không phải cặp lực cân bằng." },
              { key: "c", text: "Gia tốc chuyển động của hai vật là $1{,}25\\text{ m/s}^2$.", answer: true, explanation: "<strong>Đúng.</strong> $a = \\dfrac{F}{m_1 + m_2} = \\dfrac{10}{3 + 5} = 1{,}25\\text{ m/s}^2$." },
              { key: "d", text: "Lực căng của dây nối $2$ vật có độ lớn $6{,}25\\text{ N}$.", answer: true, explanation: "<strong>Đúng.</strong> $T = m_2 a = 5\\cdot 1{,}25 = 6{,}25\\text{ N}$." }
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
            id: "hk1_d6_p3_1", number: 1,
            text: "Một vật được ném ngang từ độ cao $h = 20\\text{ m}$. Thời gian vật chạm đất là bao nhiêu giây? Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$.",
            answer: "2",
            acceptedAnswers: ["2", "2.0", "2,0"],
            unit: "s",
            explanation: "$t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2\\cdot 20}{10}} = 2\\text{ s}$."
          },
          {
            id: "hk1_d6_p3_2", number: 2,
            text: "Một người nặng $60\\text{ kg}$ đứng trên bàn cân trong thang máy đang đi lên đều. Số chỉ của cân (theo đơn vị $\\text{kg}$) là bao nhiêu?",
            answer: "60",
            acceptedAnswers: ["60"],
            unit: "kg",
            explanation: "Thang máy đi lên đều ($a = 0$) nên phản lực $N = P = mg$, số chỉ của cân đúng bằng $60\\text{ kg}$."
          },
          {
            id: "hk1_d6_p3_3", number: 3,
            text: "Một lực có độ lớn $5\\text{ N}$ tác dụng vào một vật khối lượng $2\\text{ kg}$. Độ lớn gia tốc của vật thu được là bao nhiêu $\\text{m/s}^2$?",
            answer: "2,5",
            acceptedAnswers: ["2,5", "2.5"],
            unit: "m/s²",
            explanation: "$a = \\dfrac{F}{m} = \\dfrac{5}{2} = 2{,}5\\text{ m/s}^2$."
          },
          {
            id: "hk1_d6_p3_4", number: 4,
            text: "Một bóng đèn có trọng lượng $20\\text{ N}$ được treo vào trần nhà bằng một sợi dây. Lực căng của dây là bao nhiêu Newton?",
            answer: "20",
            acceptedAnswers: ["20"],
            unit: "N",
            explanation: "Khi cân bằng: $T = P = 20\\text{ N}$."
          },
          {
            id: "hk1_d6_p3_5", number: 5,
            text: "Sử dụng một lực $\\vec{F}$ theo phương ngang đẩy một vật có khối lượng $2\\text{ kg}$ trượt lên một mặt phẳng nghiêng góc $30^\\circ$ so với phương ngang. Hệ số ma sát giữa vật và mặt phẳng là $0{,}2$. Lấy $g = 10\\text{ m/s}^2$. Tính độ lớn của $\\vec{F}$ (theo Newton) để vật đó chuyển động đều (làm tròn đến chữ số hàng phần mười).",
            answer: "17,6",
            acceptedAnswers: ["17,6", "17.6"],
            unit: "N",
            explanation: "Áp lực $N = mg\\cos 30^\\circ + F\\sin 30^\\circ$.<br>Điều kiện trượt đều lên dốc: $F\\cos 30^\\circ = mg\\sin 30^\\circ + \\mu N$.<br>$$F = \\frac{mg(\\sin 30^\\circ + \\mu\\cos 30^\\circ)}{\\cos 30^\\circ - \\mu\\sin 30^\\circ} = \\frac{20(0{,}5 + 0{,}2\\cdot\\frac{\\sqrt{3}}{2})}{\\frac{\\sqrt{3}}{2} - 0{,}1} \\approx 17{,}6\\text{ N}$$"
          },
          {
            id: "hk1_d6_p3_6", number: 6,
            text: "Một ô tô đồ chơi điều khiển bằng sóng vô tuyến chuyển động trên một đường thẳng trong thời gian $15\\text{ s}$ có đồ thị vận tốc theo thời gian như hình vẽ. Vận tốc trung bình của ô tô đồ chơi trên hành trình này là bao nhiêu $\\text{m/s}$?",
            image: "figures/hk1/de06_p3_c6.png",
            answer: "0",
            acceptedAnswers: ["0", "0.0", "0,0"],
            unit: "m/s",
            explanation: "Độ dịch chuyển: $d = 3{,}0\\cdot 10 + (-6{,}0)\\cdot 5 = 30 - 30 = 0\\text{ m} \\Rightarrow v_{\\text{tb}} = \\dfrac{d}{t} = 0\\text{ m/s}$."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // ĐỀ 07
  // =========================================================================
  {
    id: "vatli10_hk1_de07",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    category: "luyende",
    title: "Đề 07 – Ôn thi Cuối học kì I Vật lí 10",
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
            id: "hk1_d7_p1_1", number: 1,
            text: "Thay thế một lực bằng hai lực thành phần có tác dụng giống hệt lực đó gọi là",
            options: [
              { key: "A", text: "tổng hợp lực." },
              { key: "B", text: "phân tích lực." },
              { key: "C", text: "cộng các lực." },
              { key: "D", text: "trừ các lực." }
            ],
            answer: "B",
            explanation: "Đó là định nghĩa của phép phân tích lực."
          },
          {
            id: "hk1_d7_p1_2", number: 2,
            text: "Một vật đang đứng yên chịu tác dụng của các lực có hợp lực bằng không thì nó",
            options: [
              { key: "A", text: "chuyển động chậm dần." },
              { key: "B", text: "chuyển động thẳng đều." },
              { key: "C", text: "chuyển động nhanh dần." },
              { key: "D", text: "tiếp tục đứng yên." }
            ],
            answer: "D",
            explanation: "Theo định luật I Newton, vật đang đứng yên sẽ tiếp tục đứng yên."
          },
          {
            id: "hk1_d7_p1_3", number: 3,
            text: "Một lực có độ lớn $20\\text{ N}$ tác dụng vào một vật rắn có trục quay cố định. Biết cánh tay đòn của lực $50\\text{ cm}$. Độ lớn moment lực đó là",
            options: [
              { key: "A", text: "$10\\text{ N}\\cdot\\text{m}$." },
              { key: "B", text: "$20\\text{ N}\\cdot\\text{m}$." },
              { key: "C", text: "$50\\text{ N}\\cdot\\text{m}$." },
              { key: "D", text: "$1000\\text{ N}\\cdot\\text{m}$." }
            ],
            answer: "A",
            explanation: "$M = F\\cdot d = 20 \\cdot 0{,}5 = 10\\text{ N}\\cdot\\text{m}$."
          },
          {
            id: "hk1_d7_p1_4", number: 4,
            text: "Một thanh $AB$ nhẹ, trục quay tại $O$ ($O$ ở giữa $A$ và $B$). Đầu $A$ treo một vật có trọng lượng $P_1$, đầu $B$ treo một vật có trọng lượng $P_2$. Bỏ qua khối lượng của thanh $AB$. Để thanh $AB$ cân bằng nằm ngang, hệ thức đúng là",
            options: [
              { key: "A", text: "$P_1\\cdot OB = P_2\\cdot OA$." },
              { key: "B", text: "$P_1\\cdot OA = P_2\\cdot OB$." },
              { key: "C", text: "$P_1\\cdot OA = P_2\\cdot 2OB$." },
              { key: "D", text: "$P_1\\cdot OB = P_2\\cdot 2OA$." }
            ],
            answer: "B",
            explanation: "Theo quy tắc moment lực: $M_1 = M_2 \\Leftrightarrow P_1\\cdot OA = P_2\\cdot OB$."
          },
          {
            id: "hk1_d7_p1_5", number: 5,
            text: "Một lực $\\vec{F}$ có độ lớn $F$ tác dụng vào vật rắn có trục quay cố định tại $O$ sao cho cánh tay đòn của lực là $d$. Moment lực $\\vec{F}$ đối với trục quay tại $O$ là",
            options: [
              { key: "A", text: "$M = F + d$." },
              { key: "B", text: "$M = 2\\cdot F\\cdot d$." },
              { key: "C", text: "$M = F\\cdot d$." },
              { key: "D", text: "$M = \\dfrac{F}{d}$." }
            ],
            answer: "C",
            explanation: "Công thức moment lực: $M = F\\cdot d$."
          },
          {
            id: "hk1_d7_p1_6", number: 6,
            text: "Trong hệ SI, áp suất có đơn vị là",
            options: [
              { key: "A", text: "$\\text{N/m}^3$." },
              { key: "B", text: "$\\text{N}\\cdot\\text{m}$." },
              { key: "C", text: "$\\text{N/m}$." },
              { key: "D", text: "$\\text{N/m}^2$." }
            ],
            answer: "D",
            explanation: "Áp suất $p = F/S$ có đơn vị là Pascal ($1\\text{ Pa} = 1\\text{ N/m}^2$)."
          },
          {
            id: "hk1_d7_p1_7", number: 7,
            text: "Một vật có khối lượng $m$ và thể tích $V$ thì khối lượng riêng là",
            options: [
              { key: "A", text: "$\\rho = \\dfrac{m}{V^3}$." },
              { key: "B", text: "$\\rho = \\dfrac{m}{V}$." },
              { key: "C", text: "$\\rho = \\dfrac{V^3}{m}$." },
              { key: "D", text: "$\\rho = \\dfrac{V}{m}$." }
            ],
            answer: "B",
            explanation: "Khối lượng riêng $\\rho = \\dfrac{m}{V}$."
          },
          {
            id: "hk1_d7_p1_8", number: 8,
            text: "Một vật có khối lượng $m$ đặt tại nơi có gia tốc rơi tự do $\\vec{g}$ thì trọng lực tác dụng lên vật là",
            options: [
              { key: "A", text: "$\\vec{P} = \\dfrac{m}{\\vec{g}}$." },
              { key: "B", text: "$\\vec{P} = \\dfrac{\\vec{g}}{m}$." },
              { key: "C", text: "$\\vec{P} = m + \\vec{g}$." },
              { key: "D", text: "$\\vec{P} = m\\vec{g}$." }
            ],
            answer: "D",
            explanation: "Biểu thức vectơ trọng lực: $\\vec{P} = m\\vec{g}$."
          },
          {
            id: "hk1_d7_p1_9", number: 9,
            text: "Một quả cầu bằng sắt có thể tích $6\\cdot 10^{-3}\\text{ m}^3$ được nhúng chìm trong nước. Biết khối lượng riêng của nước $1000\\text{ kg/m}^3$ và lấy $g = 10\\text{ m/s}^2$. Lực đẩy Archimedes tác dụng lên quả cầu có độ lớn là",
            options: [
              { key: "A", text: "$60000\\text{ N}$." },
              { key: "B", text: "$60\\text{ N}$." },
              { key: "C", text: "$6\\text{ N}$." },
              { key: "D", text: "$600\\text{ N}$." }
            ],
            answer: "B",
            explanation: "$F_A = \\rho g V = 1000 \\cdot 10 \\cdot 6\\cdot 10^{-3} = 60\\text{ N}$."
          },
          {
            id: "hk1_d7_p1_10", number: 10,
            text: "Khi vật $A$ tác dụng vào vật $B$ một lực $\\vec{F}_{AB}$ thì đồng thời vật $B$ cũng tác dụng trở lại vật $A$ một lực $\\vec{F}_{BA}$. Biểu thức đúng là",
            options: [
              { key: "A", text: "$\\vec{F}_{AB} = -2\\vec{F}_{BA}$." },
              { key: "B", text: "$\\vec{F}_{AB} = 2\\vec{F}_{BA}$." },
              { key: "C", text: "$\\vec{F}_{AB} = \\vec{F}_{BA}$." },
              { key: "D", text: "$\\vec{F}_{AB} = -\\vec{F}_{BA}$." }
            ],
            answer: "D",
            explanation: "Theo định luật III Newton: $\\vec{F}_{AB} = -\\vec{F}_{BA}$."
          },
          {
            id: "hk1_d7_p1_11", number: 11,
            text: "Một vật chuyển động thẳng nhanh dần đều thì vận tốc có độ lớn",
            options: [
              { key: "A", text: "tăng đều theo thời gian." },
              { key: "B", text: "giảm đều theo thời gian." },
              { key: "C", text: "tăng nhanh theo thời gian." },
              { key: "D", text: "giảm nhanh theo thời gian." }
            ],
            answer: "A",
            explanation: "Trong chuyển động thẳng nhanh dần đều, độ lớn vận tốc tăng đều theo thời gian."
          },
          {
            id: "hk1_d7_p1_12", number: 12,
            text: "Một vật chuyển động thẳng có vận tốc thay đổi theo thời gian là $v_t = 5 - 3t$ (trong đó $v$ tính bằng $\\text{m/s}$ và $t$ tính bằng $\\text{s}$). Gia tốc của vật là",
            options: [
              { key: "A", text: "$5\\text{ m/s}^2$." },
              { key: "B", text: "$-5\\text{ m/s}^2$." },
              { key: "C", text: "$3\\text{ m/s}^2$." },
              { key: "D", text: "$-3\\text{ m/s}^2$." }
            ],
            answer: "D",
            explanation: "So sánh với $v = v_0 + at \\Rightarrow a = -3\\text{ m/s}^2$."
          },
          {
            id: "hk1_d7_p1_13", number: 13,
            text: "Một người đi chợ dùng lực kế kiểm tra khối lượng của một gói hàng. Khi túi hàng đứng yên đọc được số chỉ của lực kế là $30\\text{ N}$. Biết $g = 10\\text{ m/s}^2$. Khối lượng của túi hàng là",
            options: [
              { key: "A", text: "$300\\text{ kg}$." },
              { key: "B", text: "$3\\text{ kg}$." },
              { key: "C", text: "$0{,}3\\text{ kg}$." },
              { key: "D", text: "$30\\text{ kg}$." }
            ],
            answer: "B",
            explanation: "$m = \\dfrac{P}{g} = \\dfrac{30}{10} = 3\\text{ kg}$."
          },
          {
            id: "hk1_d7_p1_14", number: 14,
            text: "Áp suất tại vị trí $M$ và $N$ ở độ sâu $h_1$ và $h_2$ ($h_1 > h_2$) trong lòng chất lỏng lần lượt là $p_M$ và $p_N$. Với $\\Delta p = p_M - p_N$ và $\\Delta h = h_1 - h_2$, phương trình cơ bản của chất lưu đứng yên là",
            options: [
              { key: "A", text: "$\\Delta p = p_a + \\rho\\cdot g\\cdot\\Delta h$." },
              { key: "B", text: "$\\Delta p = \\rho\\cdot g - \\Delta h$." },
              { key: "C", text: "$\\Delta p = p_a - \\rho\\cdot g\\cdot\\Delta h$." },
              { key: "D", text: "$\\Delta p = \\rho\\cdot g\\cdot\\Delta h$." }
            ],
            answer: "D",
            explanation: "Độ chênh lệch áp suất giữa hai độ sâu khác nhau: $\\Delta p = \\rho g \\Delta h$."
          },
          {
            id: "hk1_d7_p1_15", number: 15,
            text: "Hai vật trượt trên nhau với áp lực tác dụng lên mặt tiếp xúc có độ lớn là $N$. Nếu hệ số ma sát trượt là $\\mu$ thì độ lớn lực ma sát trượt là",
            options: [
              { key: "A", text: "$F_{\\text{ms}} = \\mu\\cdot N$." },
              { key: "B", text: "$F_{\\text{ms}} = \\mu^2\\cdot N$." },
              { key: "C", text: "$F_{\\text{ms}} = \\dfrac{N}{\\mu}$." },
              { key: "D", text: "$F_{\\text{ms}} = \\dfrac{\\mu}{N}$." }
            ],
            answer: "A",
            explanation: "Công thức lực ma sát trượt: $F_{\\text{ms}} = \\mu N$."
          },
          {
            id: "hk1_d7_p1_16", number: 16,
            text: "Trường hợp nào sau đây, lực có tác dụng làm cho vật rắn quay quanh trục?",
            options: [
              { key: "A", text: "Lực có giá nằm trong mặt phẳng vuông góc với trục quay và cắt trục quay." },
              { key: "B", text: "Lực có giá nằm trong mặt phẳng vuông góc với trục quay và không cắt trục quay." },
              { key: "C", text: "Lực có giá cắt trục quay." },
              { key: "D", text: "Lực có giá song song với trục quay." }
            ],
            answer: "B",
            explanation: "Lực làm vật quay quanh trục khi có cánh tay đòn $d \\ne 0$, tức giá lực nằm trong mặt phẳng vuông góc với trục quay và không cắt trục quay."
          },
          {
            id: "hk1_d7_p1_17", number: 17,
            text: "Một người chuyển động thẳng không đổi chiều, có độ dịch chuyển $d_1$ đến thời điểm $t_1$ và độ dịch chuyển $d_2$ đến thời điểm $t_2$. Vận tốc trung bình của vật trong khoảng thời gian từ $t_1$ đến $t_2$ là",
            options: [
              { key: "A", text: "$v_{\\text{tb}} = \\dfrac{d_1 - d_2}{t_1 + t_2}$." },
              { key: "B", text: "$v_{\\text{tb}} = \\dfrac{d_2 - d_1}{t_2 - t_1}$." },
              { key: "C", text: "$v_{\\text{tb}} = \\dfrac{d_1 + d_2}{t_2 - t_1}$." },
              { key: "D", text: "$v_{\\text{tb}} = \\dfrac{1}{2}\\left(\\dfrac{d_1}{t_1} + \\dfrac{d_2}{t_2}\\right)$." }
            ],
            answer: "B",
            explanation: "$v_{\\text{tb}} = \\dfrac{\\Delta d}{\\Delta t} = \\dfrac{d_2 - d_1}{t_2 - t_1}$."
          },
          {
            id: "hk1_d7_p1_18", number: 18,
            text: "Cho $2$ vật có trọng lượng $P_1, P_2$ được bố trí như hình vẽ. $\\vec{F}$ là lực nén vuông góc do người thực hiện thí nghiệm tác dụng. Có bao nhiêu cặp lực – phản lực liên quan đến các vật trong hệ đang xét?",
            image: "figures/hk1/de07_p1_c18.png",
            options: [
              { key: "A", text: "$2$ cặp." },
              { key: "B", text: "$3$ cặp." },
              { key: "C", text: "$4$ cặp." },
              { key: "D", text: "$5$ cặp." }
            ],
            answer: "D",
            explanation: "Gồm 5 cặp tương tác: (1) Tay người – Vật 1; (2) Trái Đất – Vật 1; (3) Trái Đất – Vật 2; (4) Vật 1 – Vật 2; (5) Vật 2 – Mặt bàn."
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
            id: "hk1_d7_p2_1", number: 1,
            text: "Galileo thực hiện thí nghiệm tại Tháp nghiêng Pisa (Hình 2.1) bằng cách thả các vật nặng có khối lượng $m_1$ và $m_2$ từ đỉnh tháp để kiểm chứng sự rơi. Biết $m_1 = 2m_2$.",
            image: "figures/hk1/de07_p2_c1.png",
            statements: [
              { key: "a", text: "Chuyển động rơi của các vật là chuyển động thẳng đều.", answer: false, explanation: "<strong>Sai.</strong> Rơi tự do là chuyển động thẳng nhanh dần đều." },
              { key: "b", text: "Nếu bỏ qua lực cản của không khí thì các vật rơi tự do.", answer: true, explanation: "<strong>Đúng.</strong> Khi chỉ chịu tác dụng của trọng lực thì vật rơi tự do." },
              { key: "c", text: "Đứng trên mặt đất quan sát thấy các vật rơi theo phương thẳng đứng.", answer: true, explanation: "<strong>Đúng.</strong> Phương rơi tự do là phương thẳng đứng hướng xuống tâm Trái Đất." },
              { key: "d", text: "Thời gian rơi của vật $m_1$ trong không khí gấp $2$ lần của vật $m_2$.", answer: false, explanation: "<strong>Sai.</strong> Thời gian rơi tự do không phụ thuộc vào khối lượng; ngay cả trong không khí vật nặng hơn cũng không rơi lâu gấp đôi." }
            ]
          },
          {
            id: "hk1_d7_p2_2", number: 2,
            text: "Người ta làm thí nghiệm va chạm giữa hai xe lăn trên mặt phẳng nằm ngang. Xe 1 có khối lượng $0{,}5\\text{ kg}$ chuyển động với vận tốc $0{,}5\\text{ m/s}$, xe 2 chuyển động với vận tốc $1{,}5\\text{ m/s}$ đến va chạm vào phía sau xe 1. Sau thời gian va chạm $0{,}5\\text{ s}$, hai xe cùng chuyển động với vận tốc $1\\text{ m/s}$.",
            statements: [
              { key: "a", text: "Lực tương tác giữa $2$ xe khi va chạm là hai lực cân bằng.", answer: false, explanation: "<strong>Sai.</strong> Hai lực đặt vào hai xe khác nhau nên là cặp lực – phản lực, không phải lực cân bằng." },
              { key: "b", text: "Lực tương tác giữa $2$ xe khi va chạm có cùng bản chất.", answer: true, explanation: "<strong>Đúng.</strong> Cặp lực – phản lực luôn có cùng bản chất." },
              { key: "c", text: "Ngay sau va chạm gia tốc của $2$ xe thu được có cùng độ lớn $1\\text{ m/s}^2$.", answer: true, explanation: "<strong>Đúng.</strong> $|a_1| = \\dfrac{|1 - 0{,}5|}{0{,}5} = 1\\text{ m/s}^2$ và $|a_2| = \\dfrac{|1 - 1{,}5|}{0{,}5} = 1\\text{ m/s}^2$." },
              { key: "d", text: "Lực tương tác giữa hai xe cùng dấu, có độ lớn bằng nhau.", answer: false, explanation: "<strong>Sai.</strong> Hai lực ngược chiều nên <strong>trái dấu</strong>." }
            ]
          },
          {
            id: "hk1_d7_p2_3", number: 3,
            text: "Học sinh dùng lực kế $10\\text{ N}$ lần lượt treo từng quả nặng và thu được bảng số liệu (Hình 2.2). Biết $g = 10\\text{ m/s}^2$.",
            image: "figures/hk1/de07_p2_c3.png",
            table: {
              headers: ["Lần treo", "Số chỉ lực kế"],
              rows: [
                ["Quả nặng thứ 1", "1 N"],
                ["Quả nặng thứ 2", "2 N"],
                ["Quả nặng thứ 3", "5 N"],
                ["Quả nặng thứ 4", "10 N"]
              ]
            },
            statements: [
              { key: "a", text: "Khi cân bằng thì quả nặng chịu tác dụng của trọng lực kéo xuống và lực đàn hồi của lò xo kéo lên.", answer: true, explanation: "<strong>Đúng.</strong> Hai lực này cân bằng nhau." },
              { key: "b", text: "Số chỉ lực kế mỗi lần đo bằng trọng lượng của các quả nặng.", answer: true, explanation: "<strong>Đúng.</strong> Khi đứng yên, độ lớn lực đàn hồi bằng trọng lượng $P$." },
              { key: "c", text: "Trong $4$ quả nặng trên thì quả nặng thứ $4$ có khối lượng lớn nhất.", answer: true, explanation: "<strong>Đúng.</strong> $m_4 = 10/10 = 1\\text{ kg}$ là lớn nhất." },
              { key: "d", text: "Quả nặng thứ nhất có khối lượng $1000\\text{ gam}$.", answer: false, explanation: "<strong>Sai.</strong> $m_1 = 1/10 = 0{,}1\\text{ kg} = 100\\text{ gam}$." }
            ]
          },
          {
            id: "hk1_d7_p2_4", number: 4,
            text: "Một khối gỗ có khối lượng $4\\text{ kg}$ bị ép giữa $2$ tấm ván, lực nén của mỗi tấm ván lên khối gỗ là $50\\text{ N}$. Hệ số ma sát trượt giữa gỗ và ván là $0{,}5$. Coi ma sát nghỉ cực đại bằng ma sát trượt. Lấy $g = 10\\text{ m/s}^2$.",
            image: "figures/hk1/de07_p2_c4.png",
            statements: [
              { key: "a", text: "Khối gỗ đứng yên dưới tác dụng của trọng lực và lực ma sát nghỉ.", answer: true, explanation: "<strong>Đúng.</strong> Tổng hai áp lực ngang triệt tiêu nhau; theo phương thẳng đứng, lực ma sát nghỉ của hai ván cân bằng với trọng lực $P = 40\\text{ N}$." },
              { key: "b", text: "Khi khối gỗ đứng yên, độ lớn lực ma sát nghỉ mà mỗi tấm ván tác dụng lên khối gỗ bằng $40\\text{ N}$.", answer: false, explanation: "<strong>Sai.</strong> Mỗi tấm ván tác dụng lực ma sát nghỉ bằng $P/2 = 20\\text{ N}$ (tổng hai bên là $40\\text{ N}$)." },
              { key: "c", text: "Khi tác dụng một lực $\\vec{F}$ thẳng đứng hướng xuống có độ lớn bằng $10\\text{ N}$ thì khối gỗ sẽ trượt đều hướng xuống.", answer: true, explanation: "<strong>Đúng.</strong> $F + P = 10 + 40 = 50\\text{ N} = 2\\mu N$ (đúng bằng tổng lực ma sát cực đại để trượt đều xuống)." },
              { key: "d", text: "Khi tác dụng một lực $\\vec{F}$ thẳng hướng lên có độ lớn bằng $91\\text{ N}$ thì khối gỗ sẽ trượt nhanh dần đều hướng lên với gia tốc có độ lớn $0{,}25\\text{ m/s}^2$.", answer: true, explanation: "<strong>Đúng.</strong> $a = \\dfrac{F - P - 2\\mu N}{m} = \\dfrac{91 - 40 - 50}{4} = 0{,}25\\text{ m/s}^2$." }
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
            id: "hk1_d7_p3_1", number: 1,
            text: "Một ô tô đang chuyển động thẳng với tốc độ $5\\text{ m/s}$ thì tăng tốc chuyển động nhanh dần đều. Sau $10\\text{ s}$ thì tốc độ đạt đến $15\\text{ m/s}$. Tính quãng đường đi được (theo mét) trong khoảng thời gian đó.",
            answer: "100",
            acceptedAnswers: ["100"],
            unit: "m",
            explanation: "$s = \\dfrac{v_0 + v}{2}\\cdot t = \\dfrac{5 + 15}{2}\\cdot 10 = 100\\text{ m}$."
          },
          {
            id: "hk1_d7_p3_2", number: 2,
            text: "Một người công nhân đẩy chiếc xe trượt có khối lượng $240\\text{ kg}$ qua đoạn đường $2{,}3\\text{ m}$ trên một mặt hồ đóng băng không ma sát bằng một lực $\\vec{F}$ theo phương ngang không đổi $130\\text{ N}$ (Hình 3.2). Nếu xe xuất phát từ trạng thái nghỉ thì vận tốc cuối cùng của nó có độ lớn là bao nhiêu $\\text{m/s}$ (làm tròn đến chữ số hàng phần trăm)?",
            image: "figures/hk1/de07_p3_c2.png",
            answer: "1,58",
            acceptedAnswers: ["1,58", "1.58", "1,6", "1.6"],
            unit: "m/s",
            explanation: "$a = \\dfrac{130}{240}\\text{ m/s}^2 \\Rightarrow v = \\sqrt{2as} = \\sqrt{2\\cdot\\dfrac{130}{240}\\cdot 2{,}3} \\approx 1{,}58\\text{ m/s}$."
          },
          {
            id: "hk1_d7_p3_3", number: 3,
            text: "Một thùng hàng trọng lượng $400\\text{ N}$ đang trượt xuống dốc. Mặt dốc tạo với phương ngang một góc $30^\\circ$. Xác định hệ số ma sát trượt giữa mặt dốc và thùng hàng nếu đo được gia tốc chuyển động của thùng là $2\\text{ m/s}^2$ (làm tròn đến chữ số hàng phần trăm). Lấy $g = 10\\text{ m/s}^2$.",
            image: "figures/hk1/de07_p3_c3.png",
            answer: "0,35",
            acceptedAnswers: ["0,35", "0.35"],
            unit: "",
            explanation: "$a = g(\\sin 30^\\circ - \\mu\\cos 30^\\circ) \\Rightarrow 2 = 10\\left(0{,}5 - \\mu\\dfrac{\\sqrt{3}}{2}\\right) \\Rightarrow \\mu = \\dfrac{0{,}6}{\\sqrt{3}} \\approx 0{,}35$."
          },
          {
            id: "hk1_d7_p3_4", number: 4,
            text: "Một thanh chắn đường dài $7{,}8\\text{ m}$, trọng lượng $2100\\text{ N}$ và trọng tâm $G$ cách đầu bên trái $A$ là $1{,}2\\text{ m}$. Thanh quay quanh trục nằm ngang $O$ cách đầu $A$ là $1{,}5\\text{ m}$ (Hình 3.4). Để thanh $AB$ cân bằng thì cần tác dụng vào đầu $B$ một lực có độ lớn bằng bao nhiêu Newton?",
            image: "figures/hk1/de07_p3_c4.png",
            answer: "100",
            acceptedAnswers: ["100"],
            unit: "N",
            explanation: "Ta có $OG = 1{,}5 - 1{,}2 = 0{,}3\\text{ m}$, $OB = 7{,}8 - 1{,}5 = 6{,}3\\text{ m}$.<br>Cân bằng moment: $P\\cdot OG = F_B\\cdot OB \\Rightarrow F_B = \\dfrac{2100\\cdot 0{,}3}{6{,}3} = 100\\text{ N}$."
          },
          {
            id: "hk1_d7_p3_5", number: 5,
            text: "Người lái xe đang di chuyển trên đường thì nhìn thấy chướng ngại vật phía trước tại thời điểm $t = 0$, sau đó thì hãm phanh. Đồ thị vận tốc theo thời gian của ô tô như hình dưới đây. Quãng đường ô tô đi được <strong>kể từ lúc đạp phanh</strong> là bao nhiêu mét (làm tròn đến chữ số hàng đơn vị)?",
            image: "figures/hk1/de07_p3_c5.png",
            answer: "15",
            acceptedAnswers: ["15"],
            unit: "m",
            explanation: "Từ đồ thị, xe bắt đầu đạp phanh lúc $t = 0{,}5\\text{ s}$ ($v = 10\\text{ m/s}$) và dừng lúc $t = 3{,}5\\text{ s}$.<br>Quãng đường từ lúc đạp phanh: $s = \\dfrac{1}{2}\\cdot 10 \\cdot (3{,}5 - 0{,}5) = 15\\text{ m}$."
          },
          {
            id: "hk1_d7_p3_6", number: 6,
            text: "Một tàu thủy hỏng động cơ, có khối lượng $6\\text{ tấn}$ được kéo bởi hai tàu khác bằng hai dây cáp hợp với nhau góc $60^\\circ$ như hình vẽ. Lực căng mỗi dây cáp bằng $30000\\text{ N}$, lực cản không đổi bằng $20000\\text{ N}$. Tính độ lớn gia tốc của tàu được kéo (theo $\\text{m/s}^2$, làm tròn đến chữ số hàng phần mười).",
            image: "figures/hk1/de07_p3_c6.png",
            answer: "5,3",
            acceptedAnswers: ["5,3", "5.3"],
            unit: "m/s²",
            explanation: "Hợp lực kéo: $F_k = 2\\cdot 30000\\cdot\\cos 30^\\circ = 30000\\sqrt{3} \\approx 51961{,}5\\text{ N}$.<br>Gia tốc: $a = \\dfrac{F_k - F_c}{m} = \\dfrac{51961{,}5 - 20000}{6000} \\approx 5{,}3\\text{ m/s}^2$."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // ĐỀ 08
  // =========================================================================
  {
    id: "vatli10_hk1_de08",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    category: "luyende",
    title: "Đề 08 – Ôn thi Cuối học kì I Vật lí 10",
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
            id: "hk1_d8_p1_1", number: 1,
            text: "Trong thí nghiệm đo vận tốc của bi thép (3) chuyển động thẳng được bố trí như hình vẽ. Cổng quang học là bộ phận số mấy trong sơ đồ thí nghiệm?",
            image: "figures/hk1/de08_p1_c1.png",
            options: [
              { key: "A", text: "(1)." },
              { key: "B", text: "(8)." },
              { key: "C", text: "(4)." },
              { key: "D", text: "(7)." }
            ],
            answer: "D",
            explanation: "Trên sơ đồ, bộ phận số <strong>(7)</strong> đặt tại vị trí A và B là hai cổng quang học."
          },
          {
            id: "hk1_d8_p1_2", number: 2,
            text: "Hệ số ma sát trượt của một vật được xác định bởi công thức nào sau đây?",
            options: [
              { key: "A", text: "$\\mu_t = \\dfrac{F_{\\text{mst}}}{N}$." },
              { key: "B", text: "$\\mu_t = \\dfrac{N}{F_{\\text{mst}}}$." },
              { key: "C", text: "$\\mu_t = N\\cdot F_{\\text{mst}}$." },
              { key: "D", text: "$\\mu_t = \\dfrac{F_{\\text{mst}}}{P}$." }
            ],
            answer: "A",
            explanation: "Từ $F_{\\text{mst}} = \\mu_t N \\Rightarrow \\mu_t = \\dfrac{F_{\\text{mst}}}{N}$."
          },
          {
            id: "hk1_d8_p1_3", number: 3,
            text: "Một xe tải chở đầy hàng và một xe con đang chuyển động cùng tốc độ mà muốn dừng lại cùng lúc thì lực hãm tác dụng lên xe tải sẽ phải",
            options: [
              { key: "A", text: "nhỏ hơn lực hãm lên xe con." },
              { key: "B", text: "bằng lực hãm lên xe con." },
              { key: "C", text: "lớn hơn lực hãm lên xe con." },
              { key: "D", text: "có thể lớn hơn hoặc nhỏ hơn lực hãm lên xe con." }
            ],
            answer: "C",
            explanation: "Cùng vận tốc đầu và cùng thời gian dừng nên cùng độ lớn gia tốc $a$. Vì $m_{\\text{tải}} > m_{\\text{con}}$ nên $F_{\\text{tải}} > F_{\\text{con}}$."
          },
          {
            id: "hk1_d8_p1_4", number: 4,
            text: "Phát biểu nào sau đây là <strong>đúng</strong> khi nói về mối quan hệ của hợp lực $\\vec{F}$ của hai lực $\\vec{F}_1$ và $\\vec{F}_2$?",
            options: [
              { key: "A", text: "$F$ không bao giờ bằng $F_1$ hoặc $F_2$." },
              { key: "B", text: "$F$ không bao giờ nhỏ hơn $F_1$ hoặc $F_2$." },
              { key: "C", text: "$F$ luôn luôn lớn hơn $F_1$ và $F_2$." },
              { key: "D", text: "Ta luôn có hệ thức $|F_1 - F_2| \\le F \\le F_1 + F_2$." }
            ],
            answer: "D",
            explanation: "Độ lớn hợp lực của hai lực luôn thỏa mãn $|F_1 - F_2| \\le F \\le F_1 + F_2$."
          },
          {
            id: "hk1_d8_p1_5", number: 5,
            text: "Một người làm động tác hít đất, nằm sấp chống tay xuống sàn để nâng người lên trên thì",
            options: [
              { key: "A", text: "người đó tác dụng lên sàn một lực hướng lên." },
              { key: "B", text: "người đó không tác dụng lực lên sàn." },
              { key: "C", text: "sàn tác dụng lên người đó một lực hướng lên." },
              { key: "D", text: "sàn không tác dụng lực lên người đó." }
            ],
            answer: "C",
            explanation: "Tay người đẩy sàn hướng xuống, theo định luật III Newton sàn đẩy ngược lại tay người hướng lên."
          },
          {
            id: "hk1_d8_p1_6", number: 6,
            text: "Điều nào sau đây là đúng khi nói về phép tổng hợp lực?",
            options: [
              { key: "A", text: "Tổng hợp lực là phép thay thế nhiều lực tác dụng đồng thời vào một vật bằng một lực có tác dụng giống hệt như toàn bộ các lực ấy." },
              { key: "B", text: "Phép tổng hợp lực không thể thực hiện bằng quy tắc hình bình hành." },
              { key: "C", text: "Phép tổng hợp lực thực chất là phép nhân các vectơ lực." },
              { key: "D", text: "Phép tổng hợp lực cũng làm tương tự như phân tích lực." }
            ],
            answer: "A",
            explanation: "Đúng theo định nghĩa phép tổng hợp lực."
          },
          {
            id: "hk1_d8_p1_7", number: 7,
            text: "Một vật đang chuyển động nhanh dần đều dưới tác dụng của lực kéo mà lực đó đột ngột giảm độ lớn thì",
            options: [
              { key: "A", text: "gia tốc của vật không đổi." },
              { key: "B", text: "gia tốc của vật giảm." },
              { key: "C", text: "gia tốc của vật tăng." },
              { key: "D", text: "gia tốc và vận tốc của vật đều giảm." }
            ],
            answer: "B",
            explanation: "Theo $a = F/m$, khi lực kéo giảm độ lớn thì gia tốc của vật giảm (vận tốc vẫn tăng nếu gia tốc vẫn cùng chiều vận tốc)."
          },
          {
            id: "hk1_d8_p1_8", number: 8,
            text: "Phương trình nào sau đây là phương trình vận tốc của một vật chuyển động thẳng chậm dần đều dọc theo trục $Ox$?",
            options: [
              { key: "A", text: "$v = 4 + t$." },
              { key: "B", text: "$v = 5t^2 - 2t + 5$." },
              { key: "C", text: "$v = 2 - t$." },
              { key: "D", text: "$v = 2 - 5t - t^2$." }
            ],
            answer: "C",
            explanation: "Phương trình vận tốc bậc nhất theo $t$ có $v_0 = 2 > 0$ và $a = -1 < 0$ (trái dấu nên chậm dần đều)."
          },
          {
            id: "hk1_d8_p1_9", number: 9,
            text: "Hai vật được đồng thời ném từ mặt đất lên với vận tốc ban đầu vẽ như hình bên. Nếu bỏ qua sức cản của không khí thì",
            image: "figures/hk1/de08_p1_c9.png",
            options: [
              { key: "A", text: "vật 1 chạm đất trước." },
              { key: "B", text: "hai vật chạm đất cùng một lúc." },
              { key: "C", text: "hai vật có tầm bay cao như nhau." },
              { key: "D", text: "vật 1 có tầm bay cao hơn." }
            ],
            answer: "A",
            explanation: "Thành phần vận tốc thẳng đứng $v_{01y} < v_{02y}$ nên thời gian bay $t_1 = \\dfrac{2v_{01y}}{g} < t_2$, vật 1 chạm đất trước."
          },
          {
            id: "hk1_d8_p1_10", number: 10,
            text: "Đơn vị đo lực Newton được viết theo các đơn vị cơ bản trong hệ SI là",
            options: [
              { key: "A", text: "$\\text{kg/m}^2$." },
              { key: "B", text: "$\\text{kg/s}^2$." },
              { key: "C", text: "$\\text{kg}\\cdot\\text{m}^2/\\text{s}$." },
              { key: "D", text: "$\\text{kg}\\cdot\\text{m/s}^2$." }
            ],
            answer: "D",
            explanation: "Từ $F = ma$: $1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2$."
          },
          {
            id: "hk1_d8_p1_11", number: 11,
            text: "Trong trường hợp nào sau đây đã thực hiện biện pháp làm giảm ma sát?",
            options: [
              { key: "A", text: "Đế giày, dép thường có các rãnh khía." },
              { key: "B", text: "Quần áo được là phẳng sẽ giảm bụi hơn quần áo không là." },
              { key: "C", text: "Mặt bảng viết phấn có độ nhám." },
              { key: "D", text: "Rải cát lên mặt đường bị loang dầu." }
            ],
            answer: "B",
            explanation: "Là phẳng làm bề mặt vải nhẵn hơn nên giảm ma sát bám bụi; các trường hợp còn lại là tăng ma sát."
          },
          {
            id: "hk1_d8_p1_12", number: 12,
            text: "Đại lượng đặc trưng cho mức quán tính của một vật là",
            options: [
              { key: "A", text: "vận tốc." },
              { key: "B", text: "khối lượng." },
              { key: "C", text: "gia tốc." },
              { key: "D", text: "lực." }
            ],
            answer: "B",
            explanation: "Khối lượng đặc trưng cho mức quán tính."
          },
          {
            id: "hk1_d8_p1_13", number: 13,
            text: "Hợp lực của hai lực $\\vec{F}_1$ và $\\vec{F}_2$ hợp với nhau một góc $\\alpha$ có độ lớn thỏa mãn hệ thức",
            options: [
              { key: "A", text: "$F = F_1 + F_2$." },
              { key: "B", text: "$F = F_1 - F_2$." },
              { key: "C", text: "$F^2 = F_1^2 + F_2^2 - 2F_1F_2\\cos\\alpha$." },
              { key: "D", text: "$F^2 = F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha$." }
            ],
            answer: "D",
            explanation: "Theo quy tắc hình bình hành: $F^2 = F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha$."
          },
          {
            id: "hk1_d8_p1_14", number: 14,
            text: "Một vật chuyển động thẳng có đồ thị độ dịch chuyển theo thời gian ($d - t$) như hình vẽ. Tại điểm nào trong ba điểm $A, B, C$ trên đồ thị ứng với trạng thái vật đứng yên?",
            image: "figures/hk1/de08_p1_c14.png",
            options: [
              { key: "A", text: "Điểm $A$." },
              { key: "B", text: "Điểm $B$." },
              { key: "C", text: "Điểm $C$." },
              { key: "D", text: "Không có điểm nào." }
            ],
            answer: "B",
            explanation: "Tại đỉnh $B$, tiếp tuyến của đồ thị $d-t$ nằm ngang nên độ dốc (vận tốc tức thời) bằng $0$."
          },
          {
            id: "hk1_d8_p1_15", number: 15,
            text: "Chỉ ra phát biểu <strong>sai</strong>.",
            options: [
              { key: "A", text: "Vectơ độ dịch chuyển là một vectơ nối vị trí đầu và vị trí cuối của vật chuyển động." },
              { key: "B", text: "Vectơ độ dịch chuyển có độ lớn luôn bằng quãng đường đi được của vật." },
              { key: "C", text: "Khi vật đi từ $A$ đến $B$, sau đó đến $C$, rồi quay về $A$ thì độ dịch chuyển có độ lớn bằng $0$." },
              { key: "D", text: "Độ dịch chuyển có thể có giá trị âm, dương hoặc bằng không." }
            ],
            answer: "B",
            explanation: "Độ lớn độ dịch chuyển chỉ bằng quãng đường khi vật chuyển động thẳng không đổi chiều."
          },
          {
            id: "hk1_d8_p1_16", number: 16,
            text: "Trong các đồ thị vận tốc – thời gian sau đây, đồ thị nào mô tả chuyển động thẳng biến đổi đều?",
            image: "figures/hk1/de08_p1_c16.png",
            options: [
              { key: "A", text: "Hình A." },
              { key: "B", text: "Hình B." },
              { key: "C", text: "Hình C." },
              { key: "D", text: "Hình D." }
            ],
            answer: "C",
            explanation: "Chuyển động thẳng biến đổi đều có đồ thị $v-t$ là một đường thẳng xiên góc (Hình C)."
          },
          {
            id: "hk1_d8_p1_17", number: 17,
            text: "Giả sử chiều dài của hai đoạn thẳng có giá trị đo được lần lượt là $a = 51 \\pm 1\\text{ cm}$ và $b = 49 \\pm 1\\text{ cm}$. Trong các đại lượng sau đây, đại lượng nào có sai số tương đối lớn nhất?",
            options: [
              { key: "A", text: "$a + b$." },
              { key: "B", text: "$a - b$." },
              { key: "C", text: "$a \\times b$." },
              { key: "D", text: "$\\dfrac{a}{b}$." }
            ],
            answer: "B",
            explanation: "Với $a - b = 2 \\pm 2\\text{ cm}$, sai số tương đối lên tới $\\dfrac{2}{2}\\cdot 100\\% = 100\\%$ (lớn nhất)."
          },
          {
            id: "hk1_d8_p1_18", number: 18,
            text: "Trên mặt bàn phẳng nhẵn nằm ngang đặt hai vật nhỏ 1 và 2 có cùng khối lượng và sát nhau. Nếu chúng chịu tác dụng của các lực đẩy $\\vec{F}_1$ và $\\vec{F}_2$ (độ lớn $F_1 > F_2$) như hình vẽ thì lực tác dụng của vật 1 lên vật 2 là",
            image: "figures/hk1/de08_p1_c18.png",
            options: [
              { key: "A", text: "$\\dfrac{F_1 - F_2}{2}$." },
              { key: "B", text: "$\\dfrac{F_1 + F_2}{2}$." },
              { key: "C", text: "$F_1 - F_2$." },
              { key: "D", text: "$F_1$." }
            ],
            answer: "B",
            explanation: "Gia tốc hệ: $a = \\dfrac{F_1 - F_2}{2m}$. Xét vật 2: $N_{12} - F_2 = ma = \\dfrac{F_1 - F_2}{2} \\Rightarrow N_{12} = \\dfrac{F_1 + F_2}{2}$."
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
            id: "hk1_d8_p2_1", number: 1,
            text: "Một người đi xe đạp có khối lượng tổng cộng $80\\text{ kg}$ đang chuyển động trên đường nằm ngang với vận tốc $5\\text{ m/s}$. Người đi xe ngừng đạp và hãm phanh để giữ không cho các bánh xe quay, xe trượt đi một đoạn $5\\text{ m}$ thì dừng lại. Lấy $g = 10\\text{ m/s}^2$.",
            statements: [
              { key: "a", text: "Lực ma sát nghỉ đã gây ra gia tốc cho xe.", answer: false, explanation: "<strong>Sai.</strong> Bánh xe bị hãm cứng và trượt trên đường nên đó là <strong>lực ma sát trượt</strong>." },
              { key: "b", text: "Gia tốc mà xe đạp thu được có độ lớn là $2{,}5\\text{ m/s}^2$.", answer: true, explanation: "<strong>Đúng.</strong> $|a| = \\dfrac{v_0^2}{2s} = \\dfrac{25}{10} = 2{,}5\\text{ m/s}^2$." },
              { key: "c", text: "Độ lớn lực gây ra gia tốc cho xe đạp này là $200\\text{ N}$.", answer: true, explanation: "<strong>Đúng.</strong> $F = ma = 80\\cdot 2{,}5 = 200\\text{ N}$." },
              { key: "d", text: "Hệ số ma sát trượt giữa mặt đường và lốp xe là $2{,}5$.", answer: false, explanation: "<strong>Sai.</strong> $\\mu = \\dfrac{a}{g} = \\dfrac{2{,}5}{10} = 0{,}25$." }
            ]
          },
          {
            id: "hk1_d8_p2_2", number: 2,
            text: "Một chất điểm chuyển động trên một đường thẳng. Đồ thị độ dịch chuyển – thời gian của nó như hình vẽ.",
            image: "figures/hk1/de08_p2_c2.png",
            statements: [
              { key: "a", text: "Từ $1\\text{ s}$ đến $2\\text{ s}$ chất điểm chuyển động theo chiều dương.", answer: false, explanation: "<strong>Sai.</strong> Độ dịch chuyển giảm từ $4\\text{ m}$ về $0$ nên chất điểm chuyển động theo chiều âm." },
              { key: "b", text: "Vận tốc trung bình của chất điểm từ $0$ đến $2\\text{ s}$ là $0\\text{ m/s}$.", answer: true, explanation: "<strong>Đúng.</strong> Tại $t = 2\\text{ s}$, $d = 0 \\Rightarrow v_{\\text{tb}} = 0/2 = 0\\text{ m/s}$." },
              { key: "c", text: "Từ $0$ đến $1\\text{ s}$ độ dốc của đồ thị là $4$.", answer: true, explanation: "<strong>Đúng.</strong> Độ dốc $= \\dfrac{4 - 0}{1 - 0} = 4\\text{ (m/s)}$." },
              { key: "d", text: "Tốc độ trung bình của chất điểm từ $0$ đến $2\\text{ s}$ là $2\\text{ m/s}$.", answer: false, explanation: "<strong>Sai.</strong> Tổng quãng đường trong $2\\text{ s}$ đầu là $4 + 4 = 8\\text{ m} \\Rightarrow$ tốc độ trung bình $= 8/2 = 4\\text{ m/s}$." }
            ]
          },
          {
            id: "hk1_d8_p2_3", number: 3,
            text: "Một vật khối lượng $100\\text{ g}$ được treo thẳng đứng bởi một sợi dây nhẹ, không dãn ở trạng thái cân bằng. Lấy $g = 9{,}8\\text{ m/s}^2$.",
            statements: [
              { key: "a", text: "Vật chỉ chịu tác dụng của lực căng dây.", answer: false, explanation: "<strong>Sai.</strong> Vật chịu tác dụng của cả trọng lực và lực căng dây." },
              { key: "b", text: "Vật chịu tác dụng của lực căng dây và trọng lực, hai lực này cùng phương cùng chiều.", answer: false, explanation: "<strong>Sai.</strong> Hai lực này ngược chiều nhau." },
              { key: "c", text: "Vật chịu tác dụng của lực căng dây và trọng lực, hai lực này cùng phương, ngược chiều và có độ lớn bằng nhau.", answer: true, explanation: "<strong>Đúng.</strong> Đây là điều kiện cân bằng của vật chịu 2 lực." },
              { key: "d", text: "Độ lớn của lực căng dây này bằng $980\\text{ N}$.", answer: false, explanation: "<strong>Sai.</strong> $T = mg = 0{,}1\\cdot 9{,}8 = 0{,}98\\text{ N}$." }
            ]
          },
          {
            id: "hk1_d8_p2_4", number: 4,
            text: "Một mặt phẳng nghiêng $AB$ dài $1{,}8\\text{ m}$, nghiêng một góc $30^\\circ$ so với phương ngang. Vật lăn từ đỉnh mặt phẳng nghiêng có phương trình vận tốc $v = 0{,}4t\\text{ (m/s)}$, sau đó tiếp tục lăn trên mặt phẳng ngang được $5\\text{ s}$ thì dừng lại.",
            statements: [
              { key: "a", text: "Chuyển động của vật từ đỉnh mặt phẳng nghiêng đến khi dừng lại là chuyển động nhanh dần đều.", answer: false, explanation: "<strong>Sai.</strong> Trên mặt phẳng nghiêng là nhanh dần đều, trên mặt phẳng ngang là chậm dần đều." },
              { key: "b", text: "Gia tốc của vật trên mặt phẳng nghiêng là $0{,}8\\text{ m/s}^2$.", answer: false, explanation: "<strong>Sai.</strong> Từ $v = 0{,}4t$ suy ra $a = 0{,}4\\text{ m/s}^2$." },
              { key: "c", text: "Thời gian vật đến chân mặt phẳng nghiêng là $3\\text{ s}$.", answer: true, explanation: "<strong>Đúng.</strong> $1{,}8 = \\dfrac{1}{2}(0{,}4)t^2 \\Rightarrow t = 3\\text{ s}$." },
              { key: "d", text: "Độ dịch chuyển của vật là $4{,}65\\text{ m}$.", answer: true, explanation: "<strong>Đúng.</strong> Tốc độ tại $B$: $v_B = 1{,}2\\text{ m/s}$; đoạn ngang $BC = \\dfrac{1{,}2}{2}\\cdot 5 = 3\\text{ m}$. Góc giữa $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ là $30^\\circ \\Rightarrow AC = \\sqrt{1{,}8^2 + 3^2 + 2(1{,}8)(3)\\cos 30^\\circ} \\approx 4{,}65\\text{ m}$." }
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
            id: "hk1_d8_p3_1", number: 1,
            text: "Cho hai lực $\\vec{F}_1$ và $\\vec{F}_2$ đồng quy, có độ lớn bằng nhau. Để hợp lực $\\vec{F}$ của hai lực này bằng không thì góc hợp bởi hai lực $\\vec{F}_1$ và $\\vec{F}_2$ bằng bao nhiêu độ?",
            answer: "180",
            acceptedAnswers: ["180"],
            unit: "độ",
            explanation: "Hai lực cùng độ lớn triệt tiêu nhau khi ngược chiều nhau, tức góc hợp bởi chúng là $180^\\circ$."
          },
          {
            id: "hk1_d8_p3_2", number: 2,
            text: "Một nhóm học sinh đo được hiệu điện thế giữa hai đầu một điện trở là $(10{,}0 \\pm 0{,}3)\\text{ V}$ và cường độ dòng điện qua điện trở là $(1{,}3 \\pm 0{,}2)\\text{ A}$. Biết rằng $R = \\dfrac{U}{I}$. Sai số tỉ đối của giá trị điện trở là bao nhiêu phần trăm (làm tròn đến chữ số hàng phần mười)?",
            answer: "18,4",
            acceptedAnswers: ["18,4", "18.4"],
            unit: "%",
            explanation: "$\\delta R = \\delta U + \\delta I = \\dfrac{0{,}3}{10{,}0}\\cdot 100\\% + \\dfrac{0{,}2}{1{,}3}\\cdot 100\\% = 3\\% + 15{,}38\\% \\approx 18{,}4\\%$."
          },
          {
            id: "hk1_d8_p3_3", number: 3,
            text: "Một vật có khối lượng $4\\text{ kg}$ chuyển động trên mặt sàn nằm ngang dưới tác dụng của lực $\\vec{F}$ làm với hướng chuyển động một góc $\\alpha = 30^\\circ$ (hướng lên). Hệ số ma sát giữa vật và sàn là $0{,}3$. Lấy $g = 10\\text{ m/s}^2$. Độ lớn của lực $F$ bằng bao nhiêu Newton để vật chuyển động với gia tốc $1{,}25\\text{ m/s}^2$ (làm tròn đến chữ số hàng phần mười)?",
            answer: "16,7",
            acceptedAnswers: ["16,7", "16.7"],
            unit: "N",
            explanation: "$F\\cos 30^\\circ - \\mu(mg - F\\sin 30^\\circ) = ma \\Rightarrow F = \\dfrac{ma + \\mu mg}{\\cos 30^\\circ + \\mu\\sin 30^\\circ} = \\dfrac{5 + 12}{\\frac{\\sqrt{3}}{2} + 0{,}15} \\approx 16{,}7\\text{ N}$."
          },
          {
            id: "hk1_d8_p3_4", number: 4,
            text: "Một vật có khối lượng $5\\text{ kg}$ chịu tác dụng của lực kéo $\\vec{F}$ theo phương chuyển động, vật chuyển động thẳng nhanh dần đều không vận tốc đầu, sau khi đi được $25\\text{ m}$ thì đạt vận tốc $5\\text{ m/s}$. Bỏ qua ma sát. Độ lớn của lực kéo $F$ bằng bao nhiêu Newton (làm tròn đến chữ số hàng phần mười)?",
            answer: "2,5",
            acceptedAnswers: ["2,5", "2.5"],
            unit: "N",
            explanation: "$a = \\dfrac{v^2}{2s} = \\dfrac{25}{50} = 0{,}5\\text{ m/s}^2 \\Rightarrow F = ma = 5\\cdot 0{,}5 = 2{,}5\\text{ N}$."
          },
          {
            id: "hk1_d8_p3_5", number: 5,
            text: "Chuyển động của một xe máy có vận tốc tức thời theo thời gian được mô tả bởi đồ thị như hình bên. Xe đi từ $A$ đến $B$ với vận tốc bằng bao nhiêu $\\text{m/s}$ (làm tròn đến chữ số hàng đơn vị)?",
            image: "figures/hk1/de08_p3_c5.png",
            answer: "12",
            acceptedAnswers: ["12"],
            unit: "m/s",
            explanation: "Đọc trực tiếp từ đồ thị: trên đoạn nằm ngang $AB$, vận tốc không đổi bằng $12\\text{ m/s}$."
          },
          {
            id: "hk1_d8_p3_6", number: 6,
            text: "Đáy một tàu thủy bị thủng ở độ sâu $1{,}2\\text{ m}$. Người ta đặt một miếng vá áp vào lỗ thủng từ phía trong. Biết lỗ thủng rộng $200\\text{ cm}^2$, khối lượng riêng của nước là $\\rho = 1000\\text{ kg/m}^3$, lấy $g = 10\\text{ m/s}^2$. Lực tối thiểu để giữ được miếng vá bằng bao nhiêu Newton (làm tròn đến chữ số hàng đơn vị)?",
            answer: "240",
            acceptedAnswers: ["240"],
            unit: "N",
            explanation: "$F = p\\cdot S = \\rho g h S = 1000\\cdot 10\\cdot 1{,}2\\cdot (200\\cdot 10^{-4}) = 240\\text{ N}$."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // ĐỀ 09
  // =========================================================================
  {
    id: "vatli10_hk1_de09",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    category: "luyende",
    title: "Đề 09 – Ôn thi Cuối học kì I Vật lí 10",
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
            id: "hk1_d9_p1_1", number: 1,
            text: "Trong tương tác giữa hai vật $A$ và $B$, biểu thức định luật III Newton được viết dưới dạng",
            options: [
              { key: "A", text: "$\\vec{F}_{AB} = 2\\vec{F}_{BA}$." },
              { key: "B", text: "$\\vec{F}_{AB} = -2\\vec{F}_{BA}$." },
              { key: "C", text: "$\\vec{F}_{AB} = \\vec{F}_{BA}$." },
              { key: "D", text: "$\\vec{F}_{AB} = -\\vec{F}_{BA}$." }
            ],
            answer: "D",
            explanation: "Biểu thức định luật III Newton: $\\vec{F}_{AB} = -\\vec{F}_{BA}$."
          },
          {
            id: "hk1_d9_p1_2", number: 2,
            text: "Trong bài thực hành đo tốc độ trung bình của vật ta sử dụng biểu thức $v = \\dfrac{S}{t}$. Khi đó",
            options: [
              { key: "A", text: "$\\delta v = \\delta S + \\delta t$." },
              { key: "B", text: "$\\delta v = \\delta S - \\delta t$." },
              { key: "C", text: "$\\Delta v = \\Delta S + \\Delta t$." },
              { key: "D", text: "$\\Delta v = \\Delta S - \\Delta t$." }
            ],
            answer: "A",
            explanation: "Sai số tỉ đối của một thương bằng tổng các sai số tỉ đối của các đại lượng thành phần: $\\delta v = \\delta S + \\delta t$."
          },
          {
            id: "hk1_d9_p1_3", number: 3,
            text: "Phát biểu nào dưới đây là <strong>đúng</strong>?",
            options: [
              { key: "A", text: "Điểm đặt của trọng lực tác dụng vào vật là trọng tâm của vật." },
              { key: "B", text: "Điểm đặt của trọng lực là trọng tâm của vật nên luôn ở bên ngoài vật." },
              { key: "C", text: "Điểm đặt của trọng lực là trọng tâm của vật nên luôn ở bên trong vật." },
              { key: "D", text: "Điểm đặt của trọng lực tác dụng vào vật là vị trí bất kỳ của vật." }
            ],
            answer: "A",
            explanation: "Trọng lực có điểm đặt tại trọng tâm của vật (trọng tâm có thể nằm trong hoặc ngoài phần vật liệu của vật tùy hình dạng)."
          },
          {
            id: "hk1_d9_p1_4", number: 4,
            text: "Rơi tự do là chuyển động thẳng",
            options: [
              { key: "A", text: "nhanh dần." },
              { key: "B", text: "chậm dần đều." },
              { key: "C", text: "nhanh dần đều." },
              { key: "D", text: "thẳng đều." }
            ],
            answer: "C",
            explanation: "Rơi tự do là chuyển động thẳng nhanh dần đều với gia tốc $g$ không đổi."
          },
          {
            id: "hk1_d9_p1_5", number: 5,
            text: "Trong một cơn giông, một cành cây bị gãy và bay trúng vào một cửa kính, làm vỡ kính. Phát biểu nào dưới đây là <strong>đúng</strong>?",
            options: [
              { key: "A", text: "Lực của cành cây tác dụng lên tấm kính nhỏ hơn lực của tấm kính tác dụng vào cành cây." },
              { key: "B", text: "Lực của cành cây tác dụng lên tấm kính lớn hơn lực của tấm kính tác dụng vào cành cây." },
              { key: "C", text: "Lực của cành cây tác dụng lên tấm kính có độ lớn bằng lực của tấm kính tác dụng vào cành cây." },
              { key: "D", text: "Cành cây không tương tác với tấm kính khi làm vỡ kính." }
            ],
            answer: "C",
            explanation: "Theo định luật III Newton, hai lực tương tác luôn có độ lớn bằng nhau (kính vỡ vì độ bền kính kém hơn)."
          },
          {
            id: "hk1_d9_p1_6", number: 6,
            text: "Một vật chuyển động thẳng có đồ thị độ dịch chuyển – thời gian như hình dưới đây. Vật đứng yên trong khoảng thời gian",
            image: "figures/hk1/de09_p1_c6.png",
            options: [
              { key: "A", text: "từ $t_2$ đến $t_3$." },
              { key: "B", text: "từ $0$ đến $t_3$." },
              { key: "C", text: "từ $0$ đến $t_1$." },
              { key: "D", text: "từ $t_1$ đến $t_2$." }
            ],
            answer: "D",
            explanation: "Từ $t_1$ đến $t_2$, đồ thị nằm ngang ($d$ không đổi) nên vật đứng yên."
          },
          {
            id: "hk1_d9_p1_7", number: 7,
            text: "Đơn vị của gia tốc là",
            options: [
              { key: "A", text: "$\\text{m/s}$." },
              { key: "B", text: "$\\text{m/s}^2$." },
              { key: "C", text: "$\\text{s}$." },
              { key: "D", text: "$\\text{m}$." }
            ],
            answer: "B",
            explanation: "Đơn vị gia tốc trong hệ SI là $\\text{m/s}^2$."
          },
          {
            id: "hk1_d9_p1_8", number: 8,
            text: "Biểu thức của định luật II Newton được viết dưới dạng",
            options: [
              { key: "A", text: "$-\\vec{F} = m\\vec{a}$." },
              { key: "B", text: "$\\vec{F} = ma$." },
              { key: "C", text: "$\\vec{F} = m\\vec{a}$." },
              { key: "D", text: "$\\vec{F} = -m\\vec{a}$." }
            ],
            answer: "C",
            explanation: "Biểu thức vectơ đúng: $\\vec{F} = m\\vec{a}$."
          },
          {
            id: "hk1_d9_p1_9", number: 9,
            text: "Đối tượng nghiên cứu của Vật lý là",
            options: [
              { key: "A", text: "các dạng vận động và tương tác của vật chất." },
              { key: "B", text: "quy luật vận động, phát triển của sự vật hiện tượng." },
              { key: "C", text: "quy luật tương tác của các dạng năng lượng." },
              { key: "D", text: "các dạng vận động của vật chất và năng lượng." }
            ],
            answer: "D",
            explanation: "Đối tượng nghiên cứu của Vật lí là các dạng vận động của vật chất và năng lượng."
          },
          {
            id: "hk1_d9_p1_10", number: 10,
            text: "Các lực tác dụng đồng thời lên một vật gọi là cân bằng khi",
            options: [
              { key: "A", text: "vật chuyển động thẳng nhanh dần." },
              { key: "B", text: "hợp lực của tất cả các lực tác dụng lên vật khác không." },
              { key: "C", text: "vật chuyển động với gia tốc không đổi." },
              { key: "D", text: "hợp lực của tất cả các lực tác dụng lên vật bằng không." }
            ],
            answer: "D",
            explanation: "Các lực cân bằng khi hợp lực tác dụng lên vật bằng $\\vec{0}$."
          },
          {
            id: "hk1_d9_p1_11", number: 11,
            text: "Trong các phép đo sau, phép đo nào là phép đo gián tiếp?",
            options: [
              { key: "A", text: "Đo tốc độ trung bình của một vật bằng thước đo chiều dài và đồng hồ bấm giây." },
              { key: "B", text: "Đo thời gian đi từ nhà đến trường bằng đồng hồ bấm giây." },
              { key: "C", text: "Đo khối lượng của $5$ quả táo bằng cân đồng hồ." },
              { key: "D", text: "Đo chiều dài chiếc bút chì bằng thước đo chiều dài." }
            ],
            answer: "A",
            explanation: "Tốc độ trung bình được tính gián tiếp qua công thức $v = s/t$ từ hai phép đo trực tiếp $s$ và $t$."
          },
          {
            id: "hk1_d9_p1_12", number: 12,
            text: "Đại lượng đặc trưng cho mức quán tính của một vật là",
            options: [
              { key: "A", text: "thể tích." },
              { key: "B", text: "khối lượng." },
              { key: "C", text: "chiều cao." },
              { key: "D", text: "diện tích bề mặt." }
            ],
            answer: "B",
            explanation: "Khối lượng đặc trưng cho mức quán tính."
          },
          {
            id: "hk1_d9_p1_13", number: 13,
            text: "Hình vẽ nào dưới đây biểu diễn <strong>đúng</strong> hợp lực $\\vec{F}$ của hai lực $\\vec{F}_1$ và $\\vec{F}_2$?",
            image: "figures/hk1/de09_p1_c13.png",
            options: [
              { key: "A", text: "Hình 3." },
              { key: "B", text: "Hình 1." },
              { key: "C", text: "Hình 2." },
              { key: "D", text: "Hình 4." }
            ],
            answer: "A",
            explanation: "Theo quy tắc hình bình hành, $\\vec{F}$ là đường chéo xuất phát từ điểm đặt chung của $\\vec{F}_1$ và $\\vec{F}_2$ (Hình 3 → chọn A)."
          },
          {
            id: "hk1_d9_p1_14", number: 14,
            text: "Ở nơi có gia tốc rơi tự do $g$, trọng lượng của vật có khối lượng $m$ được tính theo biểu thức",
            options: [
              { key: "A", text: "$P = mg$." },
              { key: "B", text: "$P = \\dfrac{g}{m}$." },
              { key: "C", text: "$P = \\dfrac{m}{g}$." },
              { key: "D", text: "$P = mg^2$." }
            ],
            answer: "A",
            explanation: "Trọng lượng $P = mg$."
          },
          {
            id: "hk1_d9_p1_15", number: 15,
            text: "Gọi $\\mu$ là hệ số ma sát trượt giữa vật và mặt tiếp xúc, $N$ là áp lực của vật lên mặt tiếp xúc. Độ lớn lực ma sát trượt được tính theo biểu thức",
            options: [
              { key: "A", text: "$F_{\\text{ms}} = \\dfrac{\\mu}{N}$." },
              { key: "B", text: "$F_{\\text{ms}} = \\mu N$." },
              { key: "C", text: "$F_{\\text{ms}} = \\dfrac{N}{\\mu}$." },
              { key: "D", text: "$F_{\\text{ms}} = 2\\mu N$." }
            ],
            answer: "B",
            explanation: "Công thức lực ma sát trượt: $F_{\\text{ms}} = \\mu N$."
          },
          {
            id: "hk1_d9_p1_16", number: 16,
            text: "Trong các trường hợp dưới đây, trường hợp nào ma sát có lợi?",
            options: [
              { key: "A", text: "Ma sát làm mòn đế dép." },
              { key: "B", text: "Ma sát sinh ra giữa trục xe và bánh xe." },
              { key: "C", text: "Ma sát làm ô tô đi qua được chỗ lầy." },
              { key: "D", text: "Ma sát làm mòn lốp xe." }
            ],
            answer: "C",
            explanation: "Ma sát giúp bánh xe bám đường và vượt qua chỗ lầy là ma sát có lợi."
          },
          {
            id: "hk1_d9_p1_17", number: 17,
            text: "Nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng $0$, thì vật đang đứng yên sẽ",
            options: [
              { key: "A", text: "bắt đầu chuyển động." },
              { key: "B", text: "chuyển động chậm dần." },
              { key: "C", text: "tiếp tục đứng yên." },
              { key: "D", text: "chuyển động nhanh dần." }
            ],
            answer: "C",
            explanation: "Theo định luật I Newton, vật tiếp tục đứng yên."
          },
          {
            id: "hk1_d9_p1_18", number: 18,
            text: "Xe buýt đang chuyển động thẳng với vận tốc không đổi thì tài xế đột ngột phanh gấp, hành khách trên xe sẽ",
            options: [
              { key: "A", text: "ngả người về phía sau." },
              { key: "B", text: "ngả người sang trái." },
              { key: "C", text: "ngả người sang phải." },
              { key: "D", text: "chúi người về phía trước." }
            ],
            answer: "D",
            explanation: "Do quán tính, hành khách chúi người về phía trước."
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
            id: "hk1_d9_p2_1", number: 1,
            text: "Thả một vật rơi tự do từ một đỉnh tháp cao $h$ tại nơi có $g = 10\\text{ m/s}^2$. Tốc độ ngay khi vừa chạm đất là $v = 35\\text{ m/s}$. Chọn mốc thời gian $t = 0$ lúc bắt đầu rơi, chiều dương trùng chiều chuyển động.",
            image: "figures/hk1/de09_p2_c1.png",
            statements: [
              { key: "a", text: "Đồ thị quãng đường – thời gian của vật như Hình 1.", answer: false, explanation: "<strong>Sai.</strong> Quãng đường luôn dương ($s = 5t^2 > 0$), còn Hình 1 vẽ nhánh âm." },
              { key: "b", text: "Đồ thị vận tốc – thời gian của vật như Hình 2.", answer: false, explanation: "<strong>Sai.</strong> $v = 10t$ là đường thẳng xiên góc qua gốc tọa độ, không phải đường nằm ngang." },
              { key: "c", text: "Thời gian từ khi vật được thả đến khi chạm đất là $3{,}5\\text{ s}$.", answer: true, explanation: "<strong>Đúng.</strong> $t = \\dfrac{v}{g} = \\dfrac{35}{10} = 3{,}5\\text{ s}$." },
              { key: "d", text: "Quãng đường vật đi được sau $2\\text{ s}$ kể từ lúc bắt đầu rơi là $41{,}25\\text{ m}$.", answer: false, explanation: "<strong>Sai.</strong> Sau $2\\text{ s}$ vật rơi được $s = \\dfrac{1}{2}\\cdot 10\\cdot 2^2 = 20\\text{ m}$ ($41{,}25\\text{ m}$ là độ cao còn lại cách mặt đất)." }
            ]
          },
          {
            id: "hk1_d9_p2_2", number: 2,
            text: "Một tàu $S$ có khối lượng $3\\text{ tấn}$ hỏng động cơ nên được kéo bởi hai tàu kéo với lực căng $1{,}50\\text{ kN}$ (hợp góc $55^\\circ$) và $2{,}14\\text{ kN}$ (hợp góc $35^\\circ$) so với hướng chuyển động như hình vẽ. Ban đầu tàu $S$ đi với vận tốc không đổi.",
            image: "figures/hk1/de09_p2_c2.png",
            statements: [
              { key: "a", text: "Tàu $S$ chuyển động thẳng đều.", answer: true, explanation: "<strong>Đúng.</strong> Tàu đi theo một hướng xác định với vận tốc không đổi nên là chuyển động thẳng đều." },
              { key: "b", text: "Hợp lực do hai dây cáp tác dụng lên tàu $S$ có độ lớn là $2{,}62\\text{ kN}$ (làm tròn đến chữ số thập phân thứ hai).", answer: false, explanation: "<strong>Sai.</strong> Góc giữa hai dây là $55^\\circ + 35^\\circ = 90^\\circ \\Rightarrow F = \\sqrt{1{,}50^2 + 2{,}14^2} \\approx 2{,}613 \\approx 2{,}61\\text{ kN}$." },
              { key: "c", text: "Lực cản tác dụng lên tàu $S$ có độ lớn là $2{,}62\\text{ kN}$ và ngược hướng chuyển động của tàu $S$.", answer: false, explanation: "<strong>Sai.</strong> Tàu đi thẳng đều nên $F_c = F \\approx 2{,}61\\text{ kN}$." },
              { key: "d", text: "Nếu lực cản của nước là $1{,}32\\text{ kN}$ thì độ dịch chuyển của tàu $S$ kể từ lúc bắt đầu kéo đến thời điểm $0{,}5\\text{ giờ}$ là $696{,}6\\text{ km}$.", answer: true, explanation: "<strong>Đúng.</strong> $a = \\dfrac{2610 - 1320}{3000} = 0{,}43\\text{ m/s}^2$. Với $t = 1800\\text{ s}$: $d = \\dfrac{1}{2}\\cdot 0{,}43\\cdot 1800^2 = 696600\\text{ m} = 696{,}6\\text{ km}$." }
            ]
          },
          {
            id: "hk1_d9_p2_3", number: 3,
            text: "Một vật khối lượng $2\\text{ kg}$ nằm cân bằng trên một mặt phẳng nghiêng góc $\\alpha = 30^\\circ$ nhờ một sợi dây song song với mặt phẳng nghiêng như hình vẽ. Bỏ qua ma sát, lấy $g = 10\\text{ m/s}^2$.",
            image: "figures/hk1/de09_p2_c3.png",
            statements: [
              { key: "a", text: "Vật nằm cân bằng nên hợp lực tác dụng lên vật bằng $0\\text{ N}$.", answer: true, explanation: "<strong>Đúng.</strong> Điều kiện cân bằng của chất điểm là hợp lực bằng $\\vec{0}$." },
              { key: "b", text: "Các lực tác dụng lên vật gồm: trọng lực, phản lực, lực căng dây và lực ma sát.", answer: false, explanation: "<strong>Sai.</strong> Đề bài đã bỏ qua ma sát nên chỉ có 3 lực: trọng lực, phản lực và lực căng dây." },
              { key: "c", text: "Lực căng của dây là $10\\text{ N}$.", answer: true, explanation: "<strong>Đúng.</strong> $T = mg\\sin 30^\\circ = 2\\cdot 10\\cdot 0{,}5 = 10\\text{ N}$." },
              { key: "d", text: "Phản lực do mặt nghiêng tác dụng lên vật có độ lớn $20\\text{ N}$.", answer: false, explanation: "<strong>Sai.</strong> $N = mg\\cos 30^\\circ = 10\\sqrt{3} \\approx 17{,}3\\text{ N}$." }
            ]
          },
          {
            id: "hk1_d9_p2_4", number: 4,
            text: "Trong một bài thực hành đo gia tốc rơi tự do, học sinh đo được quãng đường $h = \\bar{h} \\pm \\Delta h$, thời gian $t = \\bar{t} \\pm \\Delta t$ và tính theo biểu thức $g = \\dfrac{2h}{t^2}$.",
            statements: [
              { key: "a", text: "Phép đo quãng đường rơi của vật là phép đo gián tiếp.", answer: false, explanation: "<strong>Sai.</strong> Quãng đường đo bằng thước là phép đo trực tiếp." },
              { key: "b", text: "Phép đo gia tốc rơi tự do là phép đo gián tiếp.", answer: true, explanation: "<strong>Đúng.</strong> Gia tốc $g$ tính qua công thức liên hệ $g = 2h/t^2$." },
              { key: "c", text: "Gia tốc rơi tự do trung bình là $\\bar{g} = \\dfrac{2\\bar{h}}{\\bar{t}^2}$.", answer: true, explanation: "<strong>Đúng.</strong>" },
              { key: "d", text: "Sai số tỉ đối của phép đo là $\\delta g = \\delta h + \\delta t$.", answer: false, explanation: "<strong>Sai.</strong> Vì $t$ có số mũ $2$ nên $\\delta g = \\delta h + 2\\delta t$." }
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
            id: "hk1_d9_p3_1", number: 1,
            text: "Khi đo chiều dài của chiếc bàn học, một học sinh viết được kết quả $\\ell = 120 \\pm 2\\text{ (cm)}$. Sai số tỉ đối của phép đo đó bằng bao nhiêu phần trăm (làm tròn $2$ chữ số sau dấu phẩy thập phân)?",
            answer: "1,67",
            acceptedAnswers: ["1,67", "1.67"],
            unit: "%",
            explanation: "$\\delta\\ell = \\dfrac{2}{120}\\cdot 100\\% \\approx 1{,}67\\%$."
          },
          {
            id: "hk1_d9_p3_2", number: 2,
            text: "Từ độ cao $H = 44{,}1\\text{ m}$ so với mặt đất, vật được ném theo phương ngang với vận tốc $\\vec{v}_0$. Lấy $g = 9{,}8\\text{ m/s}^2$. Vật chạm đất lần đầu sau bao nhiêu giây kể từ lúc ném?",
            answer: "3",
            acceptedAnswers: ["3", "3.0", "3,0"],
            unit: "s",
            explanation: "$t = \\sqrt{\\dfrac{2H}{g}} = \\sqrt{\\dfrac{2\\cdot 44{,}1}{9{,}8}} = \\sqrt{9} = 3\\text{ s}$."
          },
          {
            id: "hk1_d9_p3_3", number: 3,
            text: "Vật chịu tác dụng đồng thời của hai lực $\\vec{F}_1$ và $\\vec{F}_2$ vuông góc với nhau. Biết $F_2 = 4\\text{ N}$, hợp lực có độ lớn $F = 5\\text{ N}$. Xác định độ lớn của lực $\\vec{F}_1$ (theo $\\text{N}$).",
            answer: "3",
            acceptedAnswers: ["3"],
            unit: "N",
            explanation: "$F_1 = \\sqrt{F^2 - F_2^2} = \\sqrt{5^2 - 4^2} = 3\\text{ N}$."
          },
          {
            id: "hk1_d9_p3_4", number: 4,
            text: "Vật khối lượng $2\\text{ kg}$ chuyển động với gia tốc $0{,}05\\text{ m/s}^2$. Hợp lực tác dụng lên vật có độ lớn bằng bao nhiêu Newton?",
            answer: "0,1",
            acceptedAnswers: ["0,1", "0.1"],
            unit: "N",
            explanation: "$F = ma = 2\\cdot 0{,}05 = 0{,}1\\text{ N}$."
          },
          {
            id: "hk1_d9_p3_5", number: 5,
            text: "Vật khối lượng $m = 500\\text{ g}$ đang đứng yên trên mặt phẳng ngang (bỏ qua ma sát). Tác dụng lực $F = 1\\text{ N}$ không đổi theo phương ngang lên vật. Chọn gốc thời gian lúc bắt đầu chuyển động. Trong giây thứ ba vật đi được quãng đường bằng bao nhiêu mét?",
            answer: "5",
            acceptedAnswers: ["5"],
            unit: "m",
            explanation: "$a = \\dfrac{F}{m} = \\dfrac{1}{0{,}5} = 2\\text{ m/s}^2$. Quãng đường trong giây thứ 3: $\\Delta s_3 = \\dfrac{1}{2}a(3^2 - 2^2) = 5\\text{ m}$."
          },
          {
            id: "hk1_d9_p3_6", number: 6,
            text: "Vật có khối lượng $m = 5\\text{ kg}$ được treo bằng ba sợi dây mảnh, nhẹ như hình vẽ. Cho $\\alpha = 60^\\circ$, lấy $g = 9{,}8\\text{ m/s}^2$. Tìm lực căng của dây $CA$ (theo $\\text{N}$, làm tròn đến chữ số hàng phần mười).",
            image: "figures/hk1/de09_p3_c6.png",
            answer: "28,3",
            acceptedAnswers: ["28,3", "28.3"],
            unit: "N",
            explanation: "Trọng lượng $P = 5\\cdot 9{,}8 = 49\\text{ N}$. Tại nút $C$: $T_{CB}\\sin 60^\\circ = P$ và $T_{CA} = T_{CB}\\cos 60^\\circ \\Rightarrow T_{CA} = \\dfrac{P}{\\tan 60^\\circ} = \\dfrac{49}{\\sqrt{3}} \\approx 28{,}3\\text{ N}$."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // ĐỀ 10
  // =========================================================================
  {
    id: "vatli10_hk1_de10",
    subjectId: "vatli",
    subjectName: "Vật lí 10",
    category: "luyende",
    title: "Đề 10 – Ôn thi Cuối học kì I Vật lí 10",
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
            id: "hk1_d10_p1_1", number: 1,
            text: "Thành tựu nghiên cứu nào sau đây của vật lí được coi là có vai trò quan trọng trong việc mở đầu cho cuộc cách mạng công nghiệp lần thứ nhất?",
            options: [
              { key: "A", text: "Nghiên cứu về lực hấp dẫn." },
              { key: "B", text: "Nghiên cứu về cảm ứng điện từ." },
              { key: "C", text: "Nghiên cứu về nhiệt động lực học." },
              { key: "D", text: "Nghiên cứu về thuyết tương đối." }
            ],
            answer: "C",
            explanation: "Nhiệt động lực học là cơ sở ra đời của máy hơi nước, mở đầu cuộc cách mạng công nghiệp lần thứ nhất."
          },
          {
            id: "hk1_d10_p1_2", number: 2,
            text: "Khi đo chiều dài của chiếc bàn học, một học sinh viết được kết quả là $\\ell = 118 \\pm 3\\text{ (cm)}$. Sai số tỉ đối của phép đo đó bằng",
            options: [
              { key: "A", text: "$2{,}7\\%$." },
              { key: "B", text: "$2{,}5\\%$." },
              { key: "C", text: "$2{,}9\\%$." },
              { key: "D", text: "$2{,}3\\%$." }
            ],
            answer: "B",
            explanation: "$\\delta\\ell = \\dfrac{3}{118}\\cdot 100\\% \\approx 2{,}54\\% \\approx 2{,}5\\%$."
          },
          {
            id: "hk1_d10_p1_3", number: 3,
            text: "Hình dưới mô tả đồ thị độ dịch chuyển – thời gian của một chiếc xe ô tô chạy trên một đường thẳng. Vận tốc trung bình của xe là",
            image: "figures/hk1/de10_p1_c3.png",
            options: [
              { key: "A", text: "$22{,}5\\text{ km/h}$." },
              { key: "B", text: "$45\\text{ km/h}$." },
              { key: "C", text: "$90\\text{ km/h}$." },
              { key: "D", text: "$30\\text{ km/h}$." }
            ],
            answer: "B",
            explanation: "$v = \\dfrac{90\\text{ km}}{2\\text{ h}} = 45\\text{ km/h}$ (đã chuẩn hóa đơn vị $\\text{km/h}$ thay cho lỗi in $\\text{m/s}$ trong PDF gốc)."
          },
          {
            id: "hk1_d10_p1_4", number: 4,
            text: "Một người chạy trên một đường thẳng trong $10\\text{ phút}$. Trong $4\\text{ phút}$ đầu chạy với vận tốc $4\\text{ m/s}$, trong thời gian còn lại giảm vận tốc còn $3\\text{ m/s}$. Tốc độ trung bình trên cả quãng đường là",
            options: [
              { key: "A", text: "$3{,}4\\text{ m/s}$." },
              { key: "B", text: "$3{,}4\\text{ m/phút}$." },
              { key: "C", text: "$17\\text{ m/s}$." },
              { key: "D", text: "$17\\text{ m/phút}$." }
            ],
            answer: "A",
            explanation: "$v_{\\text{tb}} = \\dfrac{4\\cdot 4 + 3\\cdot 6}{10} = 3{,}4\\text{ m/s}$."
          },
          {
            id: "hk1_d10_p1_5", number: 5,
            text: "Bạn Lan đi từ nhà đến siêu thị cách nhà $3\\text{ km}$ để mua đồ, sau đó trở về nhà. Độ dịch chuyển và quãng đường đi được của bạn Lan lần lượt là",
            options: [
              { key: "A", text: "$6\\text{ km}$; $3\\text{ km}$." },
              { key: "B", text: "$3\\text{ km}$; $6\\text{ km}$." },
              { key: "C", text: "$0\\text{ km}$; $6\\text{ km}$." },
              { key: "D", text: "$0\\text{ km}$; $3\\text{ km}$." }
            ],
            answer: "C",
            explanation: "Quay về đúng vị trí ban đầu nên độ dịch chuyển bằng $0\\text{ km}$; tổng quãng đường là $3 + 3 = 6\\text{ km}$."
          },
          {
            id: "hk1_d10_p1_6", number: 6,
            text: "Chuyển động của vật nào dưới đây có thể coi như chuyển động rơi tự do?",
            options: [
              { key: "A", text: "Một vận động viên nhảy dù đang rơi khi dù đã mở." },
              { key: "B", text: "Một chiếc thang máy đang chuyển động đi xuống." },
              { key: "C", text: "Một chiếc lá đang rơi." },
              { key: "D", text: "Một viên gạch rơi từ độ cao $3\\text{ m}$ xuống đất." }
            ],
            answer: "D",
            explanation: "Viên gạch nặng, nhỏ gọn rơi từ độ cao thấp nên lực cản không khí rất nhỏ so với trọng lực."
          },
          {
            id: "hk1_d10_p1_7", number: 7,
            text: "Một vật được thả rơi tự do từ độ cao $1280\\text{ m}$ so với mặt đất. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Thời gian để vật rơi chạm đất là",
            options: [
              { key: "A", text: "$15\\text{ s}$." },
              { key: "B", text: "$51\\text{ s}$." },
              { key: "C", text: "$16\\text{ s}$." },
              { key: "D", text: "$10\\text{ s}$." }
            ],
            answer: "C",
            explanation: "$t = \\sqrt{\\dfrac{2\\cdot 1280}{10}} = \\sqrt{256} = 16\\text{ s}$."
          },
          {
            id: "hk1_d10_p1_8", number: 8,
            text: "Một vật được ném từ độ cao $H$ với vận tốc ban đầu $v_0$ theo phương nằm ngang. Nếu bỏ qua sức cản không khí thì tầm xa $L$",
            options: [
              { key: "A", text: "tăng $4$ lần khi $v_0$ tăng $2$ lần." },
              { key: "B", text: "tăng $2$ lần khi $H$ tăng $2$ lần." },
              { key: "C", text: "giảm $2$ lần khi $v_0$ giảm $4$ lần." },
              { key: "D", text: "giảm $2$ lần khi $H$ giảm $4$ lần." }
            ],
            answer: "D",
            explanation: "$L = v_0\\sqrt{\\dfrac{2H}{g}}$ tỉ lệ thuận với $\\sqrt{H}$, nên khi $H$ giảm $4$ lần thì $L$ giảm $\\sqrt{4} = 2$ lần."
          },
          {
            id: "hk1_d10_p1_9", number: 9,
            text: "Một xe máy đang chuyển động với tốc độ $5\\text{ m/s}$ thì tăng tốc chuyển động nhanh dần đều sau $3\\text{ s}$ đạt tốc độ $8\\text{ m/s}$. Gia tốc của xe máy là",
            options: [
              { key: "A", text: "$-1\\text{ m/s}^2$." },
              { key: "B", text: "$1\\text{ m/s}^2$." },
              { key: "C", text: "$6{,}5\\text{ m/s}^2$." },
              { key: "D", text: "$1{,}5\\text{ m/s}^2$." }
            ],
            answer: "B",
            explanation: "$a = \\dfrac{8 - 5}{3} = 1\\text{ m/s}^2$."
          },
          {
            id: "hk1_d10_p1_10", number: 10,
            text: "Gia tốc trong chuyển động thẳng biến đổi đều có đơn vị là",
            options: [
              { key: "A", text: "$\\text{m/s}$." },
              { key: "B", text: "$\\text{m/s}^2$." },
              { key: "C", text: "$\\text{m}\\cdot\\text{s}$." },
              { key: "D", text: "$\\text{m}\\cdot\\text{s}^2$." }
            ],
            answer: "B",
            explanation: "Đơn vị gia tốc là $\\text{m/s}^2$."
          },
          {
            id: "hk1_d10_p1_11", number: 11,
            text: "Trong các cách viết công thức của định luật II Newton sau đây, cách viết nào đúng?",
            options: [
              { key: "A", text: "$-\\vec{F} = m\\vec{a}$." },
              { key: "B", text: "$\\vec{F} = m\\vec{a}$." },
              { key: "C", text: "$\\vec{F} = -m\\vec{a}$." },
              { key: "D", text: "$\\vec{F} = ma$." }
            ],
            answer: "B",
            explanation: "Biểu thức đúng: $\\vec{F} = m\\vec{a}$."
          },
          {
            id: "hk1_d10_p1_12", number: 12,
            text: "Một lực không đổi tác dụng vào một vật có khối lượng $5\\text{ kg}$ làm vận tốc của nó tăng dần từ $2\\text{ m/s}$ đến $8\\text{ m/s}$ trong $3\\text{ s}$. Độ lớn của lực tác dụng vào vật là",
            options: [
              { key: "A", text: "$2\\text{ N}$." },
              { key: "B", text: "$5\\text{ N}$." },
              { key: "C", text: "$10\\text{ N}$." },
              { key: "D", text: "$50\\text{ N}$." }
            ],
            answer: "C",
            explanation: "$a = \\dfrac{8 - 2}{3} = 2\\text{ m/s}^2 \\Rightarrow F = 5\\cdot 2 = 10\\text{ N}$."
          },
          {
            id: "hk1_d10_p1_13", number: 13,
            text: "Theo định luật III Newton thì lực và phản lực là cặp lực",
            options: [
              { key: "A", text: "xuất hiện hoặc mất đi đồng thời." },
              { key: "B", text: "cân bằng." },
              { key: "C", text: "có cùng điểm đặt." },
              { key: "D", text: "cùng độ lớn và cùng chiều." }
            ],
            answer: "A",
            explanation: "Lực và phản lực luôn xuất hiện và mất đi đồng thời."
          },
          {
            id: "hk1_d10_p1_14", number: 14,
            text: "Cho hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ có cùng độ lớn $F_1 = F_2 = 30\\text{ N}$. Góc tạo bởi hai lực là $120^\\circ$. Độ lớn của hợp lực bằng",
            options: [
              { key: "A", text: "$60\\text{ N}$." },
              { key: "B", text: "$30\\text{ N}$." },
              { key: "C", text: "$30\\sqrt{2}\\text{ N}$." },
              { key: "D", text: "$15\\sqrt{3}\\text{ N}$." }
            ],
            answer: "B",
            explanation: "$F = 2\\cdot 30\\cdot\\cos 60^\\circ = 30\\text{ N}$."
          },
          {
            id: "hk1_d10_p1_15", number: 15,
            text: "Một chất điểm chịu tác dụng của ba lực ở trạng thái cân bằng khi hợp lực của hai lực có",
            options: [
              { key: "A", text: "cùng phương, ngược chiều, cùng độ lớn với lực thứ 3." },
              { key: "B", text: "cùng phương, cùng chiều, cùng độ lớn với lực thứ 3." },
              { key: "C", text: "vuông phương, ngược chiều, cùng độ lớn với lực thứ 3." },
              { key: "D", text: "hướng bất kỳ, cùng độ lớn với lực thứ 3." }
            ],
            answer: "A",
            explanation: "$\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0} \\Leftrightarrow \\vec{F}_{12} = -\\vec{F}_3$."
          },
          {
            id: "hk1_d10_p1_16", number: 16,
            text: "Một vật đang trượt trên mặt phẳng nằm ngang, nếu ta tăng khối lượng của vật thì hệ số ma sát trượt giữa vật và mặt phẳng",
            options: [
              { key: "A", text: "không thay đổi." },
              { key: "B", text: "giảm do áp lực tăng." },
              { key: "C", text: "tăng do áp lực tăng." },
              { key: "D", text: "tăng do trọng lượng tăng." }
            ],
            answer: "A",
            explanation: "Hệ số ma sát trượt không phụ thuộc khối lượng hay áp lực."
          },
          {
            id: "hk1_d10_p1_17", number: 17,
            text: "Cho các hiện tượng sau: (1) Khi đi trên sàn đá hoa mới lau dễ bị ngã; (2) Ô tô đi trên đường đất mềm có bùn dễ bị sa lầy; (3) Giày đi mãi đế bị mòn gót; (4) Phải bôi nhựa thông vào dây cung ở cần kéo nhị (đàn cò). Số hiện tượng mà ma sát có lợi là",
            options: [
              { key: "A", text: "$1$." },
              { key: "B", text: "$2$." },
              { key: "C", text: "$3$." },
              { key: "D", text: "$4$." }
            ],
            answer: "C",
            explanation: "Các trường hợp (1), (2), (4) đều thể hiện vai trò có lợi của ma sát (riêng (3) là ma sát có hại). Vậy có 3 hiện tượng."
          },
          {
            id: "hk1_d10_p1_18", number: 18,
            text: "Điều nào sau đây <strong>sai</strong> khi nói về đặc điểm của hai lực cân bằng?",
            options: [
              { key: "A", text: "Cùng chiều." },
              { key: "B", text: "Cùng giá." },
              { key: "C", text: "Ngược chiều." },
              { key: "D", text: "Cùng độ lớn." }
            ],
            answer: "A",
            explanation: "Hai lực cân bằng phải cùng giá, cùng độ lớn và <strong>ngược chiều</strong>."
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
            id: "hk1_d10_p2_1", number: 1,
            text: "Hai người đi xe đạp từ $A$ đến $C$, người thứ nhất đi từ $A$ đến $B$ ($4\\text{ km}$ về phía Đông) rồi từ $B$ đến $C$ ($4\\text{ km}$ về phía Bắc); người thứ hai đi thẳng từ $A$ đến $C$ (hình vẽ). Cả hai về đích cùng lúc.",
            image: "figures/hk1/de10_p2_c1.png",
            statements: [
              { key: "a", text: "Người thứ nhất đi được quãng đường $8\\text{ km}$.", answer: true, explanation: "<strong>Đúng.</strong> $s_1 = 4 + 4 = 8\\text{ km}$." },
              { key: "b", text: "Độ dịch chuyển của người thứ nhất và người thứ hai bằng nhau.", answer: true, explanation: "<strong>Đúng.</strong> Cả hai đều có chung điểm đầu $A$ và điểm cuối $C$." },
              { key: "c", text: "Độ dịch chuyển và quãng đường đi được của người thứ nhất bằng nhau.", answer: false, explanation: "<strong>Sai.</strong> Quãng đường là $8\\text{ km}$, còn độ lớn độ dịch chuyển là $4\\sqrt{2} \\approx 5{,}7\\text{ km}$." },
              { key: "d", text: "Độ dịch chuyển của người thứ nhất có độ lớn là $5{,}7\\text{ km}$ và hướng $45^\\circ$ Đông – Bắc.", answer: true, explanation: "<strong>Đúng.</strong> $AC = \\sqrt{4^2 + 4^2} = 4\\sqrt{2} \\approx 5{,}7\\text{ km}$, hợp hướng Đông góc $45^\\circ$ về phía Bắc." }
            ]
          },
          {
            id: "hk1_d10_p2_2", number: 2,
            text: "Một diễn viên mô tô bay phóng xe trên mặt dốc nghiêng $60^\\circ$ để bay qua các ô tô như hình vẽ. Vận tốc rời đỉnh dốc là $20\\text{ m/s}$, chiều cao ô tô bằng chiều cao dốc là $1{,}6\\text{ m}$, chiều dài mỗi ô tô là $3{,}5\\text{ m}$. Bỏ qua sức cản không khí, lấy $g = 10\\text{ m/s}^2$.",
            image: "figures/hk1/de10_p2_c2.png",
            statements: [
              { key: "a", text: "Thời gian từ khi xe rời đỉnh dốc tới khi đạt độ cao cực đại là $\\sqrt{3}\\text{ s}$.", answer: true, explanation: "<strong>Đúng.</strong> $t_1 = \\dfrac{v_0\\sin 60^\\circ}{g} = \\dfrac{20\\cdot\\frac{\\sqrt{3}}{2}}{10} = \\sqrt{3}\\text{ s}$." },
              { key: "b", text: "Khi lên tới độ cao cực đại, vận tốc của mô tô bằng $9\\sqrt{3}\\text{ m/s}$.", answer: false, explanation: "<strong>Sai.</strong> Tại độ cao cực đại $v = v_{0x} = 20\\cos 60^\\circ = 10\\text{ m/s}$." },
              { key: "c", text: "Thời gian xe từ lúc bắt đầu rời đỉnh dốc đến khi chạm đất xấp xỉ bằng $3{,}39\\text{ s}$.", answer: false, explanation: "<strong>Sai.</strong> Giải $10\\sqrt{3}t - 5t^2 = -1{,}6 \\Rightarrow t \\approx 3{,}55\\text{ s}$." },
              { key: "d", text: "Mô tô có thể bay qua nhiều nhất $8$ xe ô tô.", answer: false, explanation: "<strong>Sai.</strong> Khoảng bay ở độ cao bằng nóc xe ($1{,}6\\text{ m}$) là $L = v_{0x}\\cdot 2t_1 = 10\\cdot 2\\sqrt{3} \\approx 34{,}64\\text{ m} \\Rightarrow \\dfrac{34{,}64}{3{,}5} \\approx 9{,}9$ nên bay qua được tối đa <strong>9</strong> xe ô tô." }
            ]
          },
          {
            id: "hk1_d10_p2_3", number: 3,
            text: "Một quả bóng bàn được bắn ra theo phương ngang với vận tốc đầu bằng không đến va chạm vào tường và bật lại trong khoảng thời gian rất ngắn. Đồ thị $(v - t)$ mô tả chuyển động trong $20\\text{ s}$ đầu tiên như hình vẽ. Chọn chiều dương là chiều chuyển động đến tường.",
            image: "figures/hk1/de10_p2_c3.png",
            statements: [
              { key: "a", text: "Trong $5\\text{ s}$ đầu tiên quả bóng chuyển động nhanh dần đều với gia tốc $3\\text{ m/s}^2$.", answer: true, explanation: "<strong>Đúng.</strong> $a_1 = \\dfrac{15 - 0}{5 - 0} = 3\\text{ m/s}^2$." },
              { key: "b", text: "Trong $15\\text{ s}$ tiếp theo quả bóng chuyển động chậm dần đều với gia tốc $0{,}67\\text{ m/s}^2$.", answer: true, explanation: "<strong>Đúng.</strong> $a_2 = \\dfrac{0 - (-10)}{20 - 5} = \\dfrac{2}{3} \\approx 0{,}67\\text{ m/s}^2$ (trái dấu với $v < 0$ nên chậm dần đều)." },
              { key: "c", text: "Quãng đường mà quả bóng bay được sau $20\\text{ s}$ là $115{,}2\\text{ m}$.", answer: false, explanation: "<strong>Sai.</strong> $s = \\dfrac{1}{2}(5)(15) + \\dfrac{1}{2}(15)(10) = 37{,}5 + 75 = 112{,}5\\text{ m}$." },
              { key: "d", text: "Độ dịch chuyển của quả bóng sau $20\\text{ s}$ có độ lớn là $37{,}5\\text{ m}$.", answer: true, explanation: "<strong>Đúng.</strong> $d = 37{,}5 - 75 = -37{,}5\\text{ m} \\Rightarrow |d| = 37{,}5\\text{ m}$." }
            ]
          },
          {
            id: "hk1_d10_p2_4", number: 4,
            text: "Một xe bán tải khối lượng $2{,}5\\text{ tấn}$ đang di chuyển trên cao tốc với tốc độ $90\\text{ km/h}$. Các xe cần giữ khoảng cách an toàn $70\\text{ m}$. Khi xe trước dừng đột ngột, chọn chiều dương là chiều chuyển động của xe. Để dừng lại an toàn thì:",
            statements: [
              { key: "a", text: "Quãng đường tối đa xe phía sau đi được từ lúc hãm phanh đến lúc dừng là $80\\text{ m}$.", answer: false, explanation: "<strong>Sai.</strong> Quãng đường tối đa để không va chạm là $70\\text{ m}$." },
              { key: "b", text: "Gia tốc của xe là $-4{,}46\\text{ m/s}^2$.", answer: true, explanation: "<strong>Đúng.</strong> Đổi $v_0 = 25\\text{ m/s}$. $a = \\dfrac{0 - 25^2}{2\\cdot 70} \\approx -4{,}46\\text{ m/s}^2$." },
              { key: "c", text: "Thời gian từ lúc hãm phanh đến lúc dừng lại là $5{,}6\\text{ s}$.", answer: true, explanation: "<strong>Đúng.</strong> $t = \\dfrac{0 - 25}{-4{,}464} = 5{,}6\\text{ s}$." },
              { key: "d", text: "Lực cản tối thiểu có độ lớn xấp xỉ là $11500\\text{ N}$.", answer: false, explanation: "<strong>Sai.</strong> $F_c = m|a| = 2500\\cdot\\dfrac{625}{140} \\approx 11161\\text{ N}$." }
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
            id: "hk1_d10_p3_1", number: 1,
            text: "Bạn An đi bộ từ nhà đến trường $2\\text{ km}$ rồi quay về lại nhà. Độ lớn độ dịch chuyển của bạn An trong quá trình trên bằng bao nhiêu $\\text{km}$?",
            answer: "0",
            acceptedAnswers: ["0"],
            unit: "km",
            explanation: "Điểm đầu và điểm cuối trùng nhau nên độ lớn độ dịch chuyển bằng $0\\text{ km}$."
          },
          {
            id: "hk1_d10_p3_2", number: 2,
            text: "Một vật nặng rơi từ độ cao $20\\text{ m}$ xuống đất. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Vận tốc của vật khi chạm đất là bao nhiêu $\\text{m/s}$?",
            answer: "20",
            acceptedAnswers: ["20"],
            unit: "m/s",
            explanation: "$v = \\sqrt{2gh} = \\sqrt{2\\cdot 10\\cdot 20} = 20\\text{ m/s}$."
          },
          {
            id: "hk1_d10_p3_3", number: 3,
            text: "Một vật được ném ngang với vận tốc $v_0 = 30\\text{ m/s}$, ở độ cao $h = 80\\text{ m}$. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Tầm bay xa của vật là bao nhiêu mét?",
            answer: "120",
            acceptedAnswers: ["120"],
            unit: "m",
            explanation: "$t = \\sqrt{\\dfrac{2\\cdot 80}{10}} = 4\\text{ s} \\Rightarrow L = 30\\cdot 4 = 120\\text{ m}$."
          },
          {
            id: "hk1_d10_p3_4", number: 4,
            text: "Một chiếc ô tô đang chạy với vận tốc $24\\text{ m/s}$ thì chạy chậm dần. Sau $10\\text{ s}$, vận tốc của ô tô chỉ còn $10\\text{ m/s}$. Gia tốc trung bình của ô tô là bao nhiêu $\\text{m/s}^2$?",
            answer: "-1,4",
            acceptedAnswers: ["-1,4", "-1.4"],
            unit: "m/s²",
            explanation: "$a = \\dfrac{10 - 24}{10} = -1{,}4\\text{ m/s}^2$."
          },
          {
            id: "hk1_d10_p3_5", number: 5,
            text: "Ba quyển sách nằm yên trên một mặt bàn nằm ngang như hình vẽ. Trọng lượng của sách trên cùng, giữa và dưới cùng lần lượt là $5{,}00\\text{ N}$; $10{,}0\\text{ N}$ và $15{,}0\\text{ N}$. Hợp lực tác dụng lên sách ở giữa có độ lớn là bao nhiêu Newton?",
            image: "figures/hk1/de10_p3_c5.png",
            answer: "0",
            acceptedAnswers: ["0", "0.0", "0,0"],
            unit: "N",
            explanation: "Vì quyển sách ở giữa nằm yên cân bằng nên tổng hợp lực tác dụng lên nó bằng $0\\text{ N}$ (phản lực của sách dưới đẩy lên $15\\text{ N}$ cân bằng với trọng lượng $10\\text{ N}$ và áp lực $5\\text{ N}$ của sách trên)."
          },
          {
            id: "hk1_d10_p3_6", number: 6,
            text: "Một ô tô có khối lượng $1{,}5\\text{ tấn}$ chuyển động trên đường nằm ngang. Hệ số ma sát của xe với mặt đường là $0{,}01$. Biết lực kéo gây ra bởi động cơ song song với mặt đường. Lấy $g = 10\\text{ m/s}^2$. Xác định độ lớn của lực kéo (theo $\\text{N}$) để ô tô chuyển động nhanh dần đều với gia tốc có độ lớn $0{,}25\\text{ m/s}^2$.",
            answer: "525",
            acceptedAnswers: ["525"],
            unit: "N",
            explanation: "$F_k = \\mu mg + ma = 0{,}01\\cdot 1500\\cdot 10 + 1500\\cdot 0{,}25 = 150 + 375 = 525\\text{ N}$."
          }
        ]
      }
    ]
  }
];
