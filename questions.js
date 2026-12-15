const EXAM_DATA = {
  title: "Đề kiểm tra Chủ đề 2.5: Trọng lực. Lực căng",
  subtitle: "Vật lí 10 – Chương 2: Động lực học (Khóa PT năng lực – IPclass)",
  durationMinutes: 45,
  parts: [
    {
      id: "part1",
      title: "Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
      description: "Học sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi học sinh chỉ chọn một phương án (0,25 điểm/câu).",
      type: "mcq",
      questions: [
        {
          id: "p1_1",
          number: 1,
          text: "Điều nào sau đây là <strong>sai</strong> khi nói về trọng lực?",
          options: [
            { key: "A", text: "Trọng lực được xác định bởi $\\vec{P} = m\\vec{g}$." },
            { key: "B", text: "Điểm đặt của trọng lực là trọng tâm của vật." },
            { key: "C", text: "Trọng lực tỉ lệ nghịch với khối lượng của vật." },
            { key: "D", text: "Trọng lực là lực hút của Trái Đất tác dụng lên vật." }
          ],
          answer: "C",
          explanation: "Theo công thức $\\vec{P} = m\\vec{g}$ (độ lớn $P = mg$), tại cùng một vị trí thì trọng lực <strong>tỉ lệ thuận</strong> với khối lượng $m$ của vật, không phải tỉ lệ nghịch. Do đó phát biểu <strong>C</strong> là sai."
        },
        {
          id: "p1_2",
          number: 2,
          text: "Trọng tâm là điểm đặt của __________ tác dụng lên vật. Chỗ trống cần điền là",
          options: [
            { key: "A", text: "trọng lực" },
            { key: "B", text: "trọng lượng" },
            { key: "C", text: "lực hấp dẫn" },
            { key: "D", text: "lực" }
          ],
          answer: "A",
          explanation: "Theo định nghĩa, trọng tâm của vật là điểm đặt của <strong>trọng lực</strong> tác dụng lên vật. (Lưu ý phân biệt: <em>trọng lượng</em> là độ lớn của trọng lực, là đại lượng vô hướng nên không có điểm đặt)."
        },
        {
          id: "p1_3",
          number: 3,
          text: "Vật nào sau đây có trọng tâm nằm bên trong khối vật liệu cấu tạo nên vật?",
          options: [
            { key: "A", text: "Một chiếc nhẫn bằng vàng" },
            { key: "B", text: "Một cái kiềng ba chân" },
            { key: "C", text: "Chai chứa đầy nước" },
            { key: "D", text: "Một cái chén ăn cơm" }
          ],
          answer: "C",
          explanation: "Chiếc nhẫn, cái kiềng ba chân và cái chén ăn cơm đều bị rỗng ở giữa nên trọng tâm nằm trong khoảng không gian bên ngoài phần vật liệu cấu tạo nên vật. Riêng <strong>chai chứa đầy nước</strong> là khối đặc đồng đều nên trọng tâm nằm ngay bên trong khối vật liệu (phần nước) của vật."
        },
        {
          id: "p1_4",
          number: 4,
          text: "Một vật đang nằm yên trên mặt đất, lực hấp dẫn do Trái Đất tác dụng vào vật có độ lớn:",
          options: [
            { key: "A", text: "lớn hơn trọng lượng của vật." },
            { key: "B", text: "nhỏ hơn trọng lượng của vật." },
            { key: "C", text: "bằng trọng lượng của vật." },
            { key: "D", text: "bằng 0." }
          ],
          answer: "C",
          explanation: "Đối với vật ở gần mặt đất, trọng lực chính là lực hấp dẫn của Trái Đất tác dụng lên vật, và độ lớn của trọng lực gọi là <strong>trọng lượng</strong> của vật. Vì vậy độ lớn lực hấp dẫn bằng trọng lượng của vật."
        },
        {
          id: "p1_5",
          number: 5,
          text: "Chọn câu <strong>sai</strong>. Treo một vật ở đầu sợi dây mềm như hình vẽ. Khi cân bằng, dây treo luôn luôn trùng với",
          image: "figures/p1_cau5.png",
          options: [
            { key: "A", text: "đường thẳng đứng đi qua trọng tâm G của vật." },
            { key: "B", text: "đường thẳng đứng đi qua điểm treo A." },
            { key: "C", text: "trục đối xứng của vật." },
            { key: "D", text: "đường thẳng nối điểm treo A và trọng tâm G của vật." }
          ],
          answer: "C",
          explanation: "Khi vật cân bằng dưới tác dụng của trọng lực $\\vec{P}$ (đặt tại trọng tâm $G$) và lực căng dây $\\vec{T}$ (đặt tại điểm treo $A$), ta có $\\vec{P} + \\vec{T} = \\vec{0}$ nên hai lực cùng giá (đường thẳng đứng đi qua cả $A$ và $G$). Một vật có hình dạng bất kì không nhất thiết có trục đối xứng, nên dây treo <strong>không</strong> luôn trùng với trục đối xứng của vật."
        },
        {
          id: "p1_6",
          number: 6,
          text: "Câu nào sau đây <strong>sai</strong> khi nói về lực căng của sợi dây tác dụng vào một vật?",
          options: [
            { key: "A", text: "Lực căng dây có bản chất là lực đàn hồi." },
            { key: "B", text: "Lực căng dây có điểm đặt là điểm mà đầu dây tiếp xúc với vật." },
            { key: "C", text: "Lực căng có phương trùng với chính sợi dây, chiều hướng từ hai đầu vào phần giữa của dây." },
            { key: "D", text: "Lực căng có thể là lực kéo hoặc lực nén." }
          ],
          answer: "D",
          explanation: "Sợi dây mềm chỉ có thể kéo vật khi bị kéo căng chứ không thể đẩy (nén) vật được. Vì vậy lực căng dây <strong>chỉ là lực kéo</strong>, không thể là lực nén. Chọn <strong>D</strong>."
        },
        {
          id: "p1_7",
          number: 7,
          text: "Khi vật treo trên sợi dây nhẹ cân bằng thì trọng lực tác dụng lên vật",
          options: [
            { key: "A", text: "cùng hướng với lực căng dây." },
            { key: "B", text: "cân bằng với lực căng dây." },
            { key: "C", text: "hợp với lực căng dây một góc $90^\\circ$." },
            { key: "D", text: "bằng không." }
          ],
          answer: "B",
          explanation: "Vật treo đứng yên (cân bằng) chỉ chịu tác dụng của hai lực là trọng lực $\\vec{P}$ và lực căng dây $\\vec{T}$. Theo điều kiện cân bằng: $\\vec{P} + \\vec{T} = \\vec{0}$, tức là trọng lực <strong>cân bằng với lực căng dây</strong> (cùng phương, ngược chiều, cùng độ lớn)."
        },
        {
          id: "p1_8",
          number: 8,
          text: "Biết gia tốc rơi tự do ở đỉnh và chân một ngọn núi lần lượt là $9{,}809\\text{ m/s}^2$ và $9{,}810\\text{ m/s}^2$. Tỉ số trọng lượng của vật ở đỉnh núi và chân núi là",
          options: [
            { key: "A", text: "$0{,}9999$." },
            { key: "B", text: "$1{,}0001$." },
            { key: "C", text: "$9{,}8065$." },
            { key: "D", text: "$0{,}0005$." }
          ],
          answer: "A",
          explanation: "Ta có $P_1 = mg_1$ và $P_2 = mg_2$. Suy ra tỉ số trọng lượng:<br>$$\\frac{P_1}{P_2} = \\frac{mg_1}{mg_2} = \\frac{g_1}{g_2} = \\frac{9{,}809}{9{,}810} \\approx 0{,}9999$$"
        },
        {
          id: "p1_9",
          number: 9,
          text: "Một người kéo một hộp đồ bằng một sợi dây không dãn. (1), (2), (3), (4) lần lượt là các lực tác dụng lên hộp đồ được biểu diễn như hình vẽ. Lực căng dây là",
          image: "figures/p1_cau9.png",
          options: [
            { key: "A", text: "Lực (1)." },
            { key: "B", text: "Lực (2)." },
            { key: "C", text: "Lực (3)." },
            { key: "D", text: "Lực (4)." }
          ],
          answer: "A",
          explanation: "Lực căng dây có điểm đặt tại điểm dây buộc vào hộp, phương trùng với sợi dây và chiều hướng dọc theo dây về phía người kéo. Trên hình vẽ, đó chính là <strong>Lực (1)</strong>. (Ngoài ra: (2) là trọng lực, (3) là phản lực, (4) là lực ma sát)."
        },
        {
          id: "p1_10",
          number: 10,
          text: "Tại cùng một địa điểm, hai vật có trọng lượng là $P_1 > P_2$, khối lượng của 2 vật lần lượt là $m_1$ và $m_2$ luôn thỏa mãn điều kiện:",
          options: [
            { key: "A", text: "$m_1 = m_2$." },
            { key: "B", text: "$m_1 < m_2$" },
            { key: "C", text: "$\\dfrac{P_1}{P_2} < \\dfrac{m_1}{m_2}$." },
            { key: "D", text: "$\\dfrac{P_1}{P_2} = \\dfrac{m_1}{m_2}$." }
          ],
          answer: "D",
          explanation: "Tại cùng một địa điểm, hai vật có cùng gia tốc rơi tự do $g$. Vì $P_1 = m_1 g$ và $P_2 = m_2 g$, ta luôn có:<br>$$\\frac{P_1}{P_2} = \\frac{m_1 g}{m_2 g} = \\frac{m_1}{m_2}$$"
        },
        {
          id: "p1_11",
          number: 11,
          text: "Lấy $g = 10\\text{ m/s}^2$. Trọng lượng của xe tải loại 20 tấn là:",
          options: [
            { key: "A", text: "$200\\text{ N}$." },
            { key: "B", text: "$200000\\text{ N}$." },
            { key: "C", text: "$200000\\text{ kg}$." },
            { key: "D", text: "$20000\\text{ kg}$." }
          ],
          answer: "B",
          explanation: "Đổi đơn vị: $m = 20\\text{ tấn} = 20 \\cdot 10^3\\text{ kg} = 20000\\text{ kg}$.<br>Trọng lượng của xe tải là:<br>$$P = mg = 20000 \\cdot 10 = 200000\\text{ N}$$<br>(Chú ý đơn vị của trọng lượng là $\\text{N}$, không phải $\\text{kg}$)."
        },
        {
          id: "p1_12",
          number: 12,
          text: "Một nhà du hành vũ trụ có khối lượng $80\\text{ kg}$ đang ở trên Kim Tinh có $g = 8{,}70\\text{ m/s}^2$. Lực mà nhà du hành này tác dụng lên Kim Tinh có độ lớn",
          options: [
            { key: "A", text: "$775\\text{ N}$." },
            { key: "B", text: "$696\\text{ N}$." },
            { key: "C", text: "Lớn hơn $775\\text{ N}$." },
            { key: "D", text: "Nhỏ hơn $696\\text{ N}$." }
          ],
          answer: "B",
          explanation: "Theo định luật III Newton, lực hấp dẫn mà nhà du hành tác dụng lên Kim Tinh có độ lớn bằng trọng lượng của nhà du hành trên Kim Tinh:<br>$$P = mg = 80 \\cdot 8{,}70 = 696\\text{ N}$$"
        },
        {
          id: "p1_13",
          number: 13,
          text: "Một người đi chợ dùng lực kế để kiểm tra khối lượng của một gói hàng. Người đó treo gói hàng vào lực kế và đọc được số chỉ của lực kế là $20\\text{ N}$. Biết gia tốc rơi tự do tại vị trí này là $g = 10\\text{ m/s}^2$. Khối lượng của túi hàng là",
          options: [
            { key: "A", text: "$2\\text{ kg}$." },
            { key: "B", text: "$20\\text{ kg}$." },
            { key: "C", text: "$30\\text{ kg}$." },
            { key: "D", text: "$10\\text{ kg}$." }
          ],
          answer: "A",
          explanation: "Khi treo cân bằng, số chỉ lực kế bằng trọng lượng của gói hàng: $P = 20\\text{ N}$.<br>Khối lượng của túi hàng là:<br>$$m = \\frac{P}{g} = \\frac{20}{10} = 2\\text{ kg}$$"
        },
        {
          id: "p1_14",
          number: 14,
          text: "Một vật nặng có khối lượng $0{,}2\\text{ kg}$ được treo vào một sợi dây không dãn (Hình vẽ). Xác định lực căng của dây khi cân bằng. Lấy $g = 9{,}8\\text{ m/s}^2$.",
          options: [
            { key: "A", text: "$19{,}6\\text{ N}$." },
            { key: "B", text: "$1{,}96\\text{ N}$." },
            { key: "C", text: "$9{,}8\\text{ N}$." },
            { key: "D", text: "$98\\text{ N}$." }
          ],
          answer: "B",
          explanation: "Khi vật treo thẳng đứng ở trạng thái cân bằng, độ lớn lực căng dây bằng trọng lượng của vật:<br>$$T = P = mg = 0{,}2 \\cdot 9{,}8 = 1{,}96\\text{ N}$$"
        },
        {
          id: "p1_15",
          number: 15,
          text: "Một ngọn đèn có khối lượng $m = 1{,}2\\text{ kg}$ được treo dưới trần nhà bằng một sợi dây. Biết dây chỉ chịu được lực căng lớn nhất là $10\\text{ N}$. Lấy $g = 10\\text{ m/s}^2$. Người ta treo đèn này bằng cách luồn sợi dây qua một cái móc của đèn và hai đầu dây được gắn chặt trên trần nhà (hình vẽ). Hai đầu dây có chiều dài bằng nhau và hợp với nhau một góc bằng $60^\\circ$. Tính lực căng của mỗi nửa sợi dây. Hỏi có thể treo đèn bằng cách này không?",
          image: "figures/p1_cau15.png",
          options: [
            { key: "A", text: "$6{,}9\\text{ N}$, có thể treo đèn bằng cách này." },
            { key: "B", text: "$6{,}9\\text{ N}$, không thể treo đèn bằng cách này." },
            { key: "C", text: "$13{,}8\\text{ N}$, có thể treo đèn bằng cách này." },
            { key: "D", text: "$13{,}8\\text{ N}$, không thể treo đèn bằng cách này." }
          ],
          answer: "A",
          explanation: "Do hai nửa sợi dây đối xứng và hợp với nhau góc $60^\\circ$, mỗi nửa dây hợp với phương thẳng đứng góc $30^\\circ$ và có cùng độ lớn lực căng $T$.<br>Điều kiện cân bằng của đèn: $\\vec{T}_1 + \\vec{T}_2 + \\vec{P} = \\vec{0} \\Rightarrow 2T\\cos 30^\\circ = P = mg$.<br>$$T = \\frac{mg}{2\\cos 30^\\circ} = \\frac{1{,}2 \\cdot 10}{2 \\cdot \\frac{\\sqrt{3}}{2}} = 4\\sqrt{3} \\approx 6{,}9\\text{ N}$$<br>Vì $T = 6{,}9\\text{ N} < T_{\\max} = 10\\text{ N}$ nên dây không bị đứt, <strong>có thể treo đèn bằng cách này</strong>."
        },
        {
          id: "p1_16",
          number: 16,
          text: "Đo trọng lượng của một vật trên Trái Đất, ta được $P_1 = 19{,}6\\text{ N}$. Biết gia tốc rơi tự do của vật trên mặt đất là $g_1 = 9{,}8\\text{ m/s}^2$. Nếu đem vật lên Mặt Trăng có $g_2 = 1{,}67\\text{ m/s}^2$ và đo trọng lượng của nó thì được bao nhiêu?",
          options: [
            { key: "A", text: "$3{,}34\\text{ N}$." },
            { key: "B", text: "$6{,}68\\text{ N}$." },
            { key: "C", text: "$10{,}02\\text{ N}$." },
            { key: "D", text: "$115{,}02\\text{ N}$." }
          ],
          answer: "A",
          explanation: "Khối lượng của vật không đổi: $m = \\dfrac{P_1}{g_1} = \\dfrac{19{,}6}{9{,}8} = 2\\text{ kg}$.<br>Trọng lượng của vật trên Mặt Trăng:<br>$$P_2 = m g_2 = 2 \\cdot 1{,}67 = 3{,}34\\text{ N}$$"
        },
        {
          id: "p1_17",
          number: 17,
          text: "Một vật có khối lượng $1\\text{ kg}$ được giữ yên trên một mặt phẳng nghiêng bởi một sợi dây song song với đường dốc chính. Biết $\\alpha = 30^\\circ$. Cho $g = 10\\text{ m/s}^2$. Độ lớn lực căng của sợi dây là bao nhiêu?",
          image: "figures/p1_cau17.png",
          options: [
            { key: "A", text: "$5\\sqrt{3}\\text{ N}$." },
            { key: "B", text: "$5\\text{ N}$." },
            { key: "C", text: "$4{,}9\\sqrt{3}\\text{ N}$." },
            { key: "D", text: "$4{,}9\\text{ N}$." }
          ],
          answer: "B",
          explanation: "Vật cân bằng dưới tác dụng của trọng lực $\\vec{P}$, phản lực $\\vec{N}$ và lực căng dây $\\vec{T}$: $\\vec{P} + \\vec{N} + \\vec{T} = \\vec{0}$.<br>Chiếu phương trình lên trục $Ox$ song song với mặt phẳng nghiêng (hướng xuống dốc):<br>$$P_{\\parallel} - T = 0 \\Rightarrow T = P\\sin\\alpha = mg\\sin 30^\\circ = 1 \\cdot 10 \\cdot 0{,}5 = 5\\text{ N}$$"
        },
        {
          id: "p1_18",
          number: 18,
          text: "Một con khỉ biểu diễn xiếc. Nó dùng tay nắm vào dây để đứng yên treo mình như hình vẽ. Chọn đáp án đúng về độ lớn của hai lực căng xuất hiện trên dây.",
          image: "figures/p1_cau18.png",
          options: [
            { key: "A", text: "$T_1 > T_2$." },
            { key: "B", text: "$T_1 < T_2$." },
            { key: "C", text: "Không đủ dữ kiện để kết luận." },
            { key: "D", text: "$T_1 = T_2$." }
          ],
          answer: "B",
          explanation: "Khi con khỉ đứng yên cân bằng: $\\vec{T}_1 + \\vec{T}_2 + \\vec{P} = \\vec{0}$.<br>Chiếu lên phương ngang $Ox$:<br>$$-T_1\\cos 14^\\circ + T_2\\cos 20^\\circ = 0 \\Rightarrow \\frac{T_1}{T_2} = \\frac{\\cos 20^\\circ}{\\cos 14^\\circ}$$<br>Vì $20^\\circ > 14^\\circ$ nên $\\cos 20^\\circ < \\cos 14^\\circ \\Rightarrow \\dfrac{T_1}{T_2} < 1 \\Rightarrow T_1 < T_2$."
        }
      ]
    },
    {
      id: "part2",
      title: "Phần II. Câu trắc nghiệm đúng sai",
      description: "Học sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, học sinh chọn Đúng hoặc Sai (1 ý đúng: 0,1đ; 2 ý: 0,25đ; 3 ý: 0,5đ; 4 ý: 1,0đ).",
      type: "tf",
      questions: [
        {
          id: "p2_1",
          number: 1,
          text: "Một bóng đèn có khối lượng $500\\text{ gam}$ được treo thẳng đứng vào trần nhà bằng một sợi dây và đang ở trạng thái cân bằng. Dây treo chỉ chịu tác dụng của một lực căng giới hạn là $5{,}5\\text{ N}$. Lấy $g = 9{,}8\\text{ m/s}^2$.",
          image: "figures/p2_cau1.png",
          statements: [
            {
              key: "a",
              text: "Lực căng dây cùng chiều với trọng lực của bóng đèn.",
              answer: false,
              explanation: "<strong>Sai.</strong> Trọng lực hướng thẳng đứng từ trên xuống dưới, còn lực căng dây hướng thẳng đứng từ dưới lên trên (ngược chiều với trọng lực)."
            },
            {
              key: "b",
              text: "Trọng lượng của bóng đèn là $4{,}9\\text{ N}$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Đổi $m = 500\\text{ g} = 0{,}5\\text{ kg}$. Ta có $P = mg = 0{,}5 \\cdot 9{,}8 = 4{,}9\\text{ N}$."
            },
            {
              key: "c",
              text: "Lực căng dây có độ lớn là $5{,}5\\text{ N}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Khi bóng đèn cân bằng, độ lớn lực căng dây bằng trọng lượng bóng đèn: $T = P = 4{,}9\\text{ N}$. Giá trị $5{,}5\\text{ N}$ chỉ là lực căng giới hạn tối đa dây chịu được."
            },
            {
              key: "d",
              text: "Dây không bị đứt.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Vì lực căng dây thực tế $T = 4{,}9\\text{ N} < T_{\\text{gh}} = 5{,}5\\text{ N}$ nên dây không bị đứt."
            }
          ]
        },
        {
          id: "p2_2",
          number: 2,
          text: "Lực hấp dẫn, hay tương tác hấp dẫn, là một hiện tượng tự nhiên mà tất cả vật có khối lượng bao gồm các hành tinh, ngôi sao, thiên hà, v.v. đều bị hút về nhau. Định luật vạn vật hấp dẫn được đưa ra bởi nhà bác học người Anh Isaac Newton vào cuối thế kỷ XVII, trên cơ sở nghiên cứu sự rơi của các vật cũng như chuyển động của Mặt Trăng quanh Trái Đất và của các hành tinh quanh Mặt Trời. Nội dung của định luật là: Hai vật có khối lượng $m_1$ và $m_2$ nằm cách nhau một khoảng $r$ (tính từ tâm vật này đến tâm vật kia), luôn hút nhau bằng các lực như nhau – lực hấp dẫn, có phương trùng với đường thẳng nối tâm hai vật, ngược chiều nhau, có độ lớn tỷ lệ thuận với tích khối lượng của hai vật, tỷ lệ nghịch với bình phương khoảng cách giữa chúng.<br>Biểu thức: $F_{12} = F_{21} = F = G\\dfrac{m_1 m_2}{r^2}$, trong đó $G$ là hằng số hấp dẫn có giá trị $G = 6{,}67 \\cdot 10^{-11}\\text{ Nm}^2/\\text{kg}^2$.",
          image: "figures/p2_cau2.png",
          imageCaption: "Hình 1. Minh họa lực hấp dẫn giữa hai vật có khối lượng m₁ và m₂ đặt cách nhau một khoảng r.",
          statements: [
            {
              key: "a",
              text: "Trọng lực của vật thể gần Trái Đất chính là lực hấp dẫn giữa vật thể và Trái Đất.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Trọng lực tác dụng lên vật ở gần mặt đất là trường hợp riêng của lực hấp dẫn giữa vật và Trái Đất."
            },
            {
              key: "b",
              text: "Lực hấp dẫn của Mặt Trăng lên Trái Đất gây ra hiện tượng thủy triều trên Trái Đất.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Lực hút hấp dẫn của Mặt Trăng (và một phần của Mặt Trời) lên khối nước đại dương trên Trái Đất là nguyên nhân chính gây ra hiện tượng thủy triều."
            },
            {
              key: "c",
              text: "Giả sử lực hấp dẫn giữa hai quả cầu đồng chất bán kính $r$ là $F$. Nếu khoảng cách giữa hai tâm quả cầu không đổi thì lực hấp dẫn sẽ giảm đi 64 lần nếu bán kính của hai quả cầu này giảm đi 2 lần.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Khối lượng quả cầu đồng chất: $m = D \\cdot V = D \\cdot \\dfrac{4}{3}\\pi R^3$. Khi bán kính giảm 2 lần thì khối lượng mỗi quả cầu giảm $2^3 = 8$ lần ($m' = m/8$). Với khoảng cách hai tâm không đổi: $F' = G\\dfrac{(m_1/8)(m_2/8)}{d^2} = \\dfrac{F}{64}$ (giảm 64 lần)."
            },
            {
              key: "d",
              text: "Trọng lượng của vật thể tại mặt đất được xác định bằng biểu thức $P = mg$, với $m$ là khối lượng vật ($\\text{kg}$) và $g$ là gia tốc rơi tự do tại mặt đất ($\\text{m/s}^2$). Biết rằng vật có khối lượng $9\\text{ kg}$, khối lượng Trái Đất là $5{,}97 \\cdot 10^{24}\\text{ kg}$, bán kính Trái Đất $R = 6370\\text{ km}$. Gia tốc rơi tự do tại mặt đất là $9{,}81\\text{ m/s}^2$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Ta có $P = F_{\\text{hd}} \\Rightarrow mg = G\\dfrac{mM}{R^2} \\Rightarrow g = \\dfrac{GM}{R^2} = \\dfrac{6{,}67 \\cdot 10^{-11} \\cdot 5{,}97 \\cdot 10^{24}}{(6370 \\cdot 10^3)^2} \\approx 9{,}81\\text{ m/s}^2$."
            }
          ]
        },
        {
          id: "p2_3",
          number: 3,
          text: "Trong phòng thí nghiệm vật lý ở trường THPT IPclass có một số quả nặng bị mờ số chỉ khối lượng. Để xác định khối lượng của các quả nặng đó, Dũng đã lấy một chiếc lực kế và lần lượt treo từng quả nặng vào lực kế, đọc số chỉ lực kế và thu được bảng số liệu bên. Biết gia tốc rơi tự do tại nơi làm thí nghiệm là $g = 10\\text{ m/s}^2$.",
          table: {
            headers: ["Lần treo", "Số chỉ lực kế (N)"],
            rows: [
              ["Quả nặng 1", "1"],
              ["Quả nặng 2", "2"],
              ["Quả nặng 3", "5"],
              ["Quả nặng 4", "10"]
            ]
          },
          statements: [
            {
              key: "a",
              text: "Quả nặng thứ nhất có khối lượng $1000\\text{ gam}$.",
              answer: false,
              explanation: "<strong>Sai.</strong> Với $P_1 = 1\\text{ N}$ và $g = 10\\text{ m/s}^2$, khối lượng quả nặng 1 là $m_1 = \\dfrac{1}{10} = 0{,}1\\text{ kg} = 100\\text{ gam}$ (không phải $1000\\text{ gam}$)."
            },
            {
              key: "b",
              text: "Trong 4 quả nặng thì quả nặng 4 có khối lượng lớn nhất.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Quả nặng 4 có trọng lượng lớn nhất ($P_4 = 10\\text{ N}$) nên có khối lượng lớn nhất ($m_4 = 1\\text{ kg}$)."
            },
            {
              key: "c",
              text: "Số chỉ của lực kế khi treo đồng thời các quả nặng 1, 2 và 3 là $8\\text{ N}$.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Khi treo đồng thời 3 quả nặng, tổng trọng lượng là $P_{123} = P_1 + P_2 + P_3 = 1 + 2 + 5 = 8\\text{ N}$."
            },
            {
              key: "d",
              text: "Nếu đem các quả nặng và lực kế đến nơi khác làm thí nghiệm thì khối lượng các quả nặng có thể thay đổi.",
              answer: false,
              explanation: "<strong>Sai.</strong> Khối lượng là thuộc tính cố hữu của vật nên không đổi theo vị trí địa lý. Chỉ có <em>trọng lượng</em> (số chỉ lực kế) mới có thể thay đổi khi gia tốc rơi tự do $g$ thay đổi."
            }
          ]
        },
        {
          id: "p2_4",
          number: 4,
          text: "Khi đi leo núi (trekking) hoặc đi bộ đường dài (hiking), bạn được khuyên nên sử dụng gậy leo núi để hành trình của bạn trở nên an toàn. Gậy được làm từ chất liệu có độ bền cao; đầu gậy có thể là cao su, kim loại hoặc đầu nhọn tùy thuộc vào địa hình sử dụng. Công dụng của chúng có thể kể đến rất nhiều: tăng cường sự ổn định, giảm áp lực lên khớp và cơ bắp, thậm chí có thể làm kẹp tạm thời trong trường hợp chấn thương...",
          image: "figures/p2_cau4.png",
          statements: [
            {
              key: "a",
              text: "Khi sử dụng gậy leo núi, cơ thể có thể ngả về phía trước nhiều hơn mà vẫn an toàn.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Gậy leo núi tạo thêm điểm tựa phía trước, làm mở rộng mặt chân đế nên khi cơ thể ngả về phía trước nhiều hơn, giá của trọng lực vẫn rơi vào trong mặt chân đế và giữ được cân bằng."
            },
            {
              key: "b",
              text: "Sử dụng gậy leo núi đúng cách giúp trọng lực được phân tán và giảm đi nên đầu gối hoặc bàn chân đỡ đau mỏi hơn.",
              answer: false,
              explanation: "<strong>Sai.</strong> Trọng lực $P = mg$ tác dụng lên cơ thể là <strong>không đổi và không giảm đi</strong>. Gậy leo núi chỉ giúp san sẻ/phân tán một phần lực nâng đỡ (áp lực) sang hai cánh tay và mặt đất để giảm tải cho khớp gối và bàn chân."
            },
            {
              key: "c",
              text: "Khi xuống núi, sử dụng gậy leo núi có thể hạ thấp trọng tâm, từ đó giúp cân bằng hơn.",
              answer: true,
              explanation: "<strong>Đúng.</strong> Khi xuống dốc, chống gậy giúp người leo núi chùng gối, giữ tư thế thấp hơn để hạ thấp trọng tâm và tăng độ vững vàng."
            },
            {
              key: "d",
              text: "Sử dụng 1 gậy hoặc đồng thời 2 gậy không có sự khác biệt rõ ràng về công dụng.",
              answer: false,
              explanation: "<strong>Sai.</strong> Sử dụng đồng thời 2 gậy tạo sự cân bằng đối xứng cho cả hai bên cơ thể và giảm áp lực lên đầu gối hiệu quả hơn rõ rệt so với chỉ dùng 1 gậy."
            }
          ]
        }
      ]
    },
    {
      id: "part3",
      title: "Phần III. Câu trắc nghiệm trả lời ngắn",
      description: "Học sinh trả lời từ câu 1 đến câu 6. Điền kết quả số vào ô trống (chấp nhận cả dấu phẩy ',' hoặc dấu chấm '.'; 0,25 điểm/câu).",
      type: "short",
      questions: [
        {
          id: "p3_1",
          number: 1,
          text: "Một quả táo có khối lượng $400\\text{ gam}$ đặt ở nơi có gia tốc rơi tự do là $g = 9{,}8\\text{ m/s}^2$. Trọng lượng của quả táo là bao nhiêu $\\text{mN}$?",
          answer: "3920",
          acceptedAnswers: ["3920", "3920.0", "3920,0"],
          unit: "mN",
          explanation: "Đổi đơn vị: $m = 400\\text{ g} = 0{,}4\\text{ kg}$.<br>Trọng lượng quả táo tính theo Newton:<br>$$P = mg = 0{,}4 \\cdot 9{,}8 = 3{,}92\\text{ N}$$<br>Đổi sang miliNewton ($1\\text{ N} = 1000\\text{ mN}$):<br>$$P = 3{,}92 \\cdot 1000 = 3920\\text{ mN}$$<br><strong>Đáp số: 3920</strong>"
        },
        {
          id: "p3_2",
          number: 2,
          text: "Tại cùng một nơi trên Trái Đất, ba vật có khối lượng lần lượt là $m_1, m_2, m_3$ có trọng lượng tương ứng là $P_1 = 60\\text{ N}, P_2 = 40\\text{ N}, P_3$. Nếu khối lượng $m_3 = 2m_1 + 3m_2$ thì trọng lượng $P_3$ là bao nhiêu $\\text{N}$?",
          answer: "240",
          acceptedAnswers: ["240", "240.0", "240,0"],
          unit: "N",
          explanation: "Vì cả 3 vật ở cùng một nơi nên có cùng gia tốc rơi tự do $g$:<br>$$P_3 = m_3 g = (2m_1 + 3m_2)g = 2m_1 g + 3m_2 g = 2P_1 + 3P_2$$<br>Thay số:<br>$$P_3 = 2 \\cdot 60 + 3 \\cdot 40 = 120 + 120 = 240\\text{ N}$$<br><strong>Đáp số: 240</strong>"
        },
        {
          id: "p3_3",
          number: 3,
          text: "Bảng dưới đây cho biết thông tin liên quan đến gia tốc rơi tự do và trọng lượng của du hành gia trên bề mặt Trái Đất, Mặt Trăng và Kim Tinh.<br>Gọi trọng lượng của du hành gia trên Mặt Trăng và Kim Tinh lần lượt là $P_1$ và $P_2$. Độ lớn của $(P_1 - P_2)$ bằng bao nhiêu $\\text{N}$ (làm tròn kết quả đến chữ số hàng đơn vị)?",
          table: {
            headers: ["Hành tinh", "Gia tốc rơi tự do (m/s²)", "Trọng lượng (N)"],
            rows: [
              ["Trái Đất", "9,8", "735"],
              ["Mặt Trăng", "1,6", "Mất dữ liệu"],
              ["Kim Tinh", "8,7", "Mất dữ liệu"]
            ]
          },
          answer: "533",
          acceptedAnswers: ["533"],
          unit: "N",
          explanation: "Khối lượng của nhà du hành vũ trụ:<br>$$m = \\frac{P_{\\text{TĐ}}}{g_{\\text{TĐ}}} = \\frac{735}{9{,}8} = 75\\text{ kg}$$<br>Trọng lượng trên Mặt Trăng: $P_1 = 75 \\cdot 1{,}6 = 120\\text{ N}$.<br>Trọng lượng trên Kim Tinh: $P_2 = 75 \\cdot 8{,}7 = 652{,}5\\text{ N}$.<br>Độ lớn hiệu trọng lượng:<br>$$|P_1 - P_2| = |120 - 652{,}5| = 532{,}5\\text{ N} \\approx 533\\text{ N}$$<br><strong>Đáp số: 533</strong>"
        },
        {
          id: "p3_4",
          number: 4,
          sharedContext: "<em>Sử dụng thông tin sau cho Câu 4 và Câu 5:</em> Một con gà nặng $2{,}0\\text{ kg}$ đang đứng yên tại điểm C trên sợi dây phơi quần áo, dây phơi bị chùng xuống như hình vẽ bên, CA và CB hợp với phương nằm ngang các góc lần lượt là $30^\\circ$ và $45^\\circ$. Lấy $g = 9{,}8\\text{ m/s}^2$.",
          sharedImage: "figures/p3_cau4_5.png",
          text: "Tỉ số lực căng dây CB tác dụng lên con gà và lực căng dây AC tác dụng lên con gà bằng bao nhiêu (làm tròn kết quả đến chữ số hàng phần chục)?",
          answer: "1,2",
          acceptedAnswers: ["1,2", "1.2"],
          unit: "",
          explanation: "Gọi $T_1 = T_{AC}$ và $T_2 = T_{CB}$. Khi con gà cân bằng: $\\vec{T}_1 + \\vec{T}_2 + \\vec{P} = \\vec{0}$.<br>Chiếu lên phương ngang $Ox$:<br>$$-T_1\\cos 30^\\circ + T_2\\cos 45^\\circ = 0 \\Rightarrow \\frac{T_2}{T_1} = \\frac{\\cos 30^\\circ}{\\cos 45^\\circ} = \\frac{\\sqrt{3}/2}{\\sqrt{2}/2} = \\frac{\\sqrt{6}}{2} \\approx 1{,}22 \\approx 1{,}2$$<br><strong>Đáp số: 1,2</strong>"
        },
        {
          id: "p3_5",
          number: 5,
          text: "Độ lớn lực căng dây xuất hiện trên đoạn dây AC bằng bao nhiêu $\\text{N}$ (làm tròn kết quả đến chữ số hàng phần chục)?",
          answer: "14,3",
          acceptedAnswers: ["14,3", "14.3"],
          unit: "N",
          explanation: "Chiếu phương trình cân bằng lên phương thẳng đứng $Oy$:<br>$$T_1\\sin 30^\\circ + T_2\\sin 45^\\circ = P = mg = 2{,}0 \\cdot 9{,}8 = 19{,}6\\text{ N}$$<br>Từ câu 4 có $T_2 = T_1\\dfrac{\\cos 30^\\circ}{\\cos 45^\\circ}$, thay vào phương trình trên:<br>$$T_1\\left(\\sin 30^\\circ + \\cos 30^\\circ \\tan 45^\\circ\\right) = 19{,}6 \\Rightarrow T_1\\left(0{,}5 + \\frac{\\sqrt{3}}{2}\\right) = 19{,}6$$<br>$$T_1 = \\frac{19{,}6}{1{,}366} \\approx 14{,}35 \\approx 14{,}3\\text{ N}$$<br><strong>Đáp số: 14,3</strong>"
        },
        {
          id: "p3_6",
          number: 6,
          text: "Một người leo núi có khối lượng $63\\text{ kg}$ đang sử dụng một sợi dây để treo người nằm ngang vào vách đá dựng đứng như hình vẽ (Chân người đó vuông góc với vách đá). Độ lớn lực căng của dây treo là $725\\text{ N}$ (Dây treo hợp với phương nằm ngang một góc $27^\\circ$). Lấy $g = 10\\text{ m/s}^2$. Độ lớn của lực mà vách đá tác dụng lên chân của người leo núi là bao nhiêu $\\text{N}$ (làm tròn kết quả đến chữ số hàng đơn vị)?",
          image: "figures/p3_cau6.png",
          answer: "713",
          acceptedAnswers: ["713"],
          unit: "N",
          explanation: "Người leo núi cân bằng chịu 3 lực: trọng lực $\\vec{P}$, lực căng dây $\\vec{T}$ và lực $\\vec{N}$ do vách đá tác dụng lên chân (gồm thành phần pháp tuyến ngang $N_x$ và thành phần ma sát thẳng đứng $N_y$).<br>• Chiếu lên phương ngang $Ox$: $N_x = T\\cos 27^\\circ = 725\\cos 27^\\circ \\approx 645{,}98\\text{ N}$.<br>• Chiếu lên phương thẳng đứng $Oy$: $N_y + T\\sin 27^\\circ = P = mg = 63 \\cdot 10 = 630\\text{ N} \\Rightarrow N_y = 630 - 725\\sin 27^\\circ \\approx 300{,}86\\text{ N}$.<br>• Độ lớn hợp lực vách đá tác dụng lên chân:<br>$$N = \\sqrt{N_x^2 + N_y^2} = \\sqrt{645{,}98^2 + 300{,}86^2} \\approx 712{,}6 \\approx 713\\text{ N}$$<br><strong>Đáp số: 713</strong>"
        }
      ]
    }
  ]
};
