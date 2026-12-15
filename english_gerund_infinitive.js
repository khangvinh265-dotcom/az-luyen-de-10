// Tiếng Anh 10 – Chuyên đề: Gerund & Infinitive (Danh động từ & Động từ nguyên mẫu)
// Bám sát toàn bộ sơ đồ lý thuyết trên bảng: Gerund (V-ing), To-infinitive (to-V), Bare infinitive (V0).

const ENGLISH_GERUND_DATA = {
  id: "anh10_gerund_infinitive",
  subjectId: "anh",
  subjectName: "Tiếng Anh 10",
  title: "Chuyên đề: Gerund & Infinitive",
  subtitle: "Tiếng Anh 10 – Danh động từ (V-ing), To-infinitive & Bare infinitive (V₀)",
  durationMinutes: 45,
  // 28 câu chuẩn thang 10 điểm cho Thi thử (18 TN + 4 Đ/S + 6 TLN)
  mockIds: new Set([
    "e1_1", "e1_2", "e1_3", "e1_4", "e1_5", "e1_6", "e1_7", "e1_8", "e1_9",
    "e1_10", "e1_11", "e1_12", "e1_13", "e1_14", "e1_15", "e1_16", "e1_17", "e1_18",
    "e2_21", "e2_22", "e2_23", "e2_24",
    "e3_25", "e3_26", "e3_27", "e3_28", "e3_29", "e3_30"
  ]),
  theory: `
    <div class="theory-grid theory-grid-3">
      <div class="theory-item">
        <h4>1. Gerund (V-ing)</h4>
        <ul>
          <li><strong>Đầu câu làm chủ ngữ (S):</strong> <em><u>Eating</u> healthy food is good for you.</em></li>
          <li><strong>Sau <em>to be</em> (làm bổ ngữ/tân ngữ):</strong> <em>My hobby is <u>listening</u> to music.</em></li>
          <li><strong>Sau giới từ</strong> (<em>in, on, at, for, with, about, from, by...</em>): <em>I'm interested in <u>learning</u> English.</em></li>
          <li><strong>Sau một số động từ (V + V-ing):</strong> <em>enjoy, avoid, finish, mind, suggest, practice, keep, give up, admit, deny, look forward to...</em></li>
        </ul>
      </div>
      <div class="theory-item">
        <h4>2. To-infinitive (to-inf)</h4>
        <ul>
          <li><strong>V + to-inf:</strong> <em>intend, tend, decide, learn, expect, promise, want, need, would like, plan, hope, refuse, agree...</em></li>
          <li><strong>V + O + to-inf:</strong> <em>ask, advise, allow, invite, persuade, encourage, tell, remind...</em></li>
          <li><strong>It's + adj + to-inf</strong></li>
          <li><strong>It takes / took + O + time + to-inf</strong></li>
          <li><strong>adj + enough + to-inf</strong> &amp; <strong>too + adj + to-inf</strong></li>
          <li><strong>get + O + to-inf</strong> &amp; <strong>help + O + V₀ / to-inf</strong></li>
        </ul>
      </div>
      <div class="theory-item">
        <h4>3. Bare infinitive (V₀)</h4>
        <ul>
          <li><strong>Sau Modal verbs:</strong> <em>can, could, may, might, must, should, will, would...</em> + V₀</li>
          <li><strong>make / let / have + O + V₀</strong></li>
          <li><strong>Động từ tri giác + O + V₀:</strong> <em>hear, see, feel, watch, notice, smell, taste...</em> (diễn tả hành động chứng kiến trọn vẹn từ đầu đến cuối)</li>
        </ul>
      </div>
    </div>
  `,
  parts: [
    {
      id: "part1",
      title: "Phần I. Trắc nghiệm chọn dạng đúng của động từ",
      description: "Chọn phương án đúng A, B, C hoặc D để hoàn thành câu (0,25 điểm/câu).",
      type: "mcq",
      questions: [
        {
          id: "e1_1",
          number: 1,
          text: "_______ healthy food every day is very good for your health.",
          options: [
            { key: "A", text: "Eat" },
            { key: "B", text: "Eating" },
            { key: "C", text: "To eating" },
            { key: "D", text: "Eaten" }
          ],
          answer: "B",
          explanation: "Quy tắc <strong>Gerund (V-ing) đứng đầu câu làm chủ ngữ (S)</strong>: <em>Eating healthy food is good for you.</em> Chọn <strong>B</strong>."
        },
        {
          id: "e1_2",
          number: 2,
          text: "My favorite hobby in my free time is _______ to classical music.",
          options: [
            { key: "A", text: "listen" },
            { key: "B", text: "listened" },
            { key: "C", text: "listening" },
            { key: "D", text: "listens" }
          ],
          answer: "C",
          explanation: "Quy tắc <strong>sau động từ <em>to be</em> (is), dùng V-ing</strong> để chỉ một hoạt động / sở thích: <em>My hobby is listening to music.</em> Chọn <strong>C</strong>."
        },
        {
          id: "e1_3",
          number: 3,
          text: "She is very interested in _______ English with native speakers.",
          options: [
            { key: "A", text: "learn" },
            { key: "B", text: "to learn" },
            { key: "C", text: "learning" },
            { key: "D", text: "learned" }
          ],
          answer: "C",
          explanation: "Quy tắc <strong>sau giới từ (in, on, at, for, with, about, from, by...) + V-ing</strong>. Ta có <em>interested in + V-ing</em> → <strong>learning</strong>. Chọn <strong>C</strong>."
        },
        {
          id: "e1_4",
          number: 4,
          text: "We decided _______ a trip to Da Lat next weekend.",
          options: [
            { key: "A", text: "take" },
            { key: "B", text: "taking" },
            { key: "C", text: "to take" },
            { key: "D", text: "took" }
          ],
          answer: "C",
          explanation: "Quy tắc <strong>V + to-inf</strong>: động từ <em>decide</em> (quyết định) đi với <em>to-V</em> → <em>decided to take</em>. Chọn <strong>C</strong>."
        },
        {
          id: "e1_5",
          number: 5,
          text: "The teacher encouraged us _______ harder for the upcoming exam.",
          options: [
            { key: "A", text: "study" },
            { key: "B", text: "studying" },
            { key: "C", text: "to study" },
            { key: "D", text: "studied" }
          ],
          answer: "C",
          explanation: "Quy tắc <strong>V + O + to-inf</strong>: <em>encourage + O + to-inf</em> (khuyến khích ai làm gì) → <em>encouraged us to study</em>. Chọn <strong>C</strong>."
        },
        {
          id: "e1_6",
          number: 6,
          text: "It is very important _______ enough water every day.",
          options: [
            { key: "A", text: "drink" },
            { key: "B", text: "to drink" },
            { key: "C", text: "drinking" },
            { key: "D", text: "drank" }
          ],
          answer: "B",
          explanation: "Cấu trúc <strong>It's + adj + to-inf</strong> (Thật là ... để làm gì) → <em>It is very important to drink</em>. Chọn <strong>B</strong>."
        },
        {
          id: "e1_7",
          number: 7,
          text: "It took me 30 minutes _______ to school this morning because of the traffic jam.",
          options: [
            { key: "A", text: "get" },
            { key: "B", text: "getting" },
            { key: "C", text: "to get" },
            { key: "D", text: "got" }
          ],
          answer: "C",
          explanation: "Cấu trúc <strong>It takes / took + O + time + to-inf</strong> (Ai đó mất bao lâu để làm gì) → <em>It took me 30 minutes to get</em>. Chọn <strong>C</strong>."
        },
        {
          id: "e1_8",
          number: 8,
          text: "He isn't old enough _______ a motorbike.",
          options: [
            { key: "A", text: "ride" },
            { key: "B", text: "riding" },
            { key: "C", text: "to ride" },
            { key: "D", text: "ridden" }
          ],
          answer: "C",
          explanation: "Cấu trúc <strong>adj + enough + to-inf</strong> (đủ ... để làm gì) → <em>old enough to ride</em>. Chọn <strong>C</strong>."
        },
        {
          id: "e1_9",
          number: 9,
          text: "This box is too heavy for me _______ by myself.",
          options: [
            { key: "A", text: "lift" },
            { key: "B", text: "lifting" },
            { key: "C", text: "to lift" },
            { key: "D", text: "lifted" }
          ],
          answer: "C",
          explanation: "Cấu trúc <strong>too + adj + (for O) + to-inf</strong> (quá ... đến nỗi không thể làm gì) → <em>too heavy for me to lift</em>. Chọn <strong>C</strong>."
        },
        {
          id: "e1_10",
          number: 10,
          text: "You should _______ your homework before playing video games.",
          options: [
            { key: "A", text: "finish" },
            { key: "B", text: "to finish" },
            { key: "C", text: "finishing" },
            { key: "D", text: "finished" }
          ],
          answer: "A",
          explanation: "Quy tắc <strong>Modal verbs (can, may, must, should...) + V₀</strong> → <em>should finish</em>. Chọn <strong>A</strong>."
        },
        {
          id: "e1_11",
          number: 11,
          text: "The sad movie made everyone in the cinema _______.",
          options: [
            { key: "A", text: "to cry" },
            { key: "B", text: "crying" },
            { key: "C", text: "cry" },
            { key: "D", text: "cried" }
          ],
          answer: "C",
          explanation: "Cấu trúc <strong>make / let / have + O + V₀</strong> (khiến / cho phép / nhờ ai làm gì) → <em>made everyone cry</em>. Chọn <strong>C</strong>."
        },
        {
          id: "e1_12",
          number: 12,
          text: "My parents never let me _______ out after 10 p.m.",
          options: [
            { key: "A", text: "going" },
            { key: "B", text: "to go" },
            { key: "C", text: "go" },
            { key: "D", text: "went" }
          ],
          answer: "C",
          explanation: "Cấu trúc <strong>let + O + V₀</strong> (cho phép ai làm gì) → <em>let me go</em>. (Phân biệt với <em>allow + O + to-inf</em>). Chọn <strong>C</strong>."
        },
        {
          id: "e1_13",
          number: 13,
          text: "I saw the boy _______ the street and enter the bookstore.",
          options: [
            { key: "A", text: "cross" },
            { key: "B", text: "to cross" },
            { key: "C", text: "crossed" },
            { key: "D", text: "to crossing" }
          ],
          answer: "A",
          explanation: "Quy tắc <strong>Động từ tri giác (hear, see, feel, watch, notice...) + O + V₀</strong> diễn tả hành động chứng kiến trọn vẹn từ đầu đến cuối (và song song với <em>enter</em>) → <em>saw the boy cross</em>. Chọn <strong>A</strong>."
        },
        {
          id: "e1_14",
          number: 14,
          text: "She got her brother _______ her broken bicycle yesterday.",
          options: [
            { key: "A", text: "fix" },
            { key: "B", text: "fixing" },
            { key: "C", text: "to fix" },
            { key: "D", text: "fixed" }
          ],
          answer: "C",
          explanation: "Cấu trúc đặc biệt: <strong>get + O + to-inf</strong> (nhờ ai làm gì) → <em>got her brother to fix</em>. (Phân biệt với <strong>have + O + V₀</strong>). Chọn <strong>C</strong>."
        },
        {
          id: "e1_15",
          number: 15,
          text: "Thank you for _______ me carry these heavy bags.",
          options: [
            { key: "A", text: "help" },
            { key: "B", text: "helping" },
            { key: "C", text: "to help" },
            { key: "D", text: "helped" }
          ],
          answer: "B",
          explanation: "Sau giới từ <strong>for</strong> ta dùng <strong>Gerund (V-ing)</strong> → <em>Thank you for helping</em>. (Lưu ý phía sau <em>helping me</em> là <em>carry</em> theo cấu trúc <em>help + O + V₀ / to-inf</em>). Chọn <strong>B</strong>."
        },
        {
          id: "e1_16",
          number: 16,
          text: "Would you like _______ a cup of milk tea with us?",
          options: [
            { key: "A", text: "have" },
            { key: "B", text: "having" },
            { key: "C", text: "to have" },
            { key: "D", text: "had" }
          ],
          answer: "C",
          explanation: "Quy tắc <strong>V + to-inf</strong>: <em>would like + to-inf</em> (muốn / mời làm gì) → <em>Would you like to have</em>. Chọn <strong>C</strong>."
        },
        {
          id: "e1_17",
          number: 17,
          text: "My doctor advised me _______ more vegetables and do exercise regularly.",
          options: [
            { key: "A", text: "eat" },
            { key: "B", text: "eating" },
            { key: "C", text: "to eat" },
            { key: "D", text: "ate" }
          ],
          answer: "C",
          explanation: "Quy tắc <strong>V + O + to-inf</strong>: <em>advise + O + to-inf</em> (khuyên ai làm gì) → <em>advised me to eat</em>. Chọn <strong>C</strong>."
        },
        {
          id: "e1_18",
          number: 18,
          text: "He enjoys _______ football with his classmates after school.",
          options: [
            { key: "A", text: "play" },
            { key: "B", text: "to play" },
            { key: "C", text: "playing" },
            { key: "D", text: "played" }
          ],
          answer: "C",
          explanation: "Quy tắc <strong>V + V-ing</strong>: động từ <em>enjoy</em> (thích thú) luôn đi với <strong>V-ing</strong> → <em>enjoys playing</em>. Chọn <strong>C</strong>."
        },
        {
          id: "e1_19",
          number: 19,
          text: "We had the mechanic _______ our car before the long journey.",
          options: [
            { key: "A", text: "check" },
            { key: "B", text: "to check" },
            { key: "C", text: "checking" },
            { key: "D", text: "checked" }
          ],
          answer: "A",
          explanation: "Cấu trúc <strong>have + O (người) + V₀</strong> (nhờ ai làm gì) → <em>had the mechanic check</em>. (Khác với <em>get + O + to-inf</em>). Chọn <strong>A</strong>."
        },
        {
          id: "e1_20",
          number: 20,
          text: "They promised _______ back before midnight, so don't worry.",
          options: [
            { key: "A", text: "come" },
            { key: "B", text: "coming" },
            { key: "C", text: "to come" },
            { key: "D", text: "came" }
          ],
          answer: "C",
          explanation: "Quy tắc <strong>V + to-inf</strong>: động từ <em>promise</em> (hứa) đi với <em>to-inf</em> → <em>promised to come</em>. Chọn <strong>C</strong>."
        }
      ]
    },
    {
      id: "part2",
      title: "Phần II. Trắc nghiệm Đúng / Sai (Kiểm tra ngữ pháp)",
      description: "Xác định mỗi câu tiếng Anh sau đây là Đúng ngữ pháp (Đúng) hay Sai ngữ pháp (Sai) (Tối đa 1,0 điểm/câu).",
      type: "tf",
      questions: [
        {
          id: "e2_21",
          number: 21,
          text: "Xét tính <strong>Đúng / Sai</strong> về mặt ngữ pháp của các câu dùng <strong>Gerund (V-ing)</strong> sau:",
          statements: [
            {
              key: "a",
              text: "<em>Swimming is one of the best ways to stay fit.</em>",
              answer: true,
              explanation: "<strong>Đúng.</strong> Danh động từ <em>Swimming</em> đứng đầu câu làm chủ ngữ (S), chia động từ số ít <em>is</em>."
            },
            {
              key: "b",
              text: "<em>She is good at to draw portraits.</em>",
              answer: false,
              explanation: "<strong>Sai.</strong> Sau giới từ <em>at</em> phải dùng <strong>V-ing</strong>, không dùng <em>to-V</em>. Câu đúng: <em>She is good at <strong>drawing</strong> portraits.</em>"
            },
            {
              key: "c",
              text: "<em>My sister avoids eating fast food at night.</em>",
              answer: true,
              explanation: "<strong>Đúng.</strong> Động từ <em>avoid</em> đi với <strong>V-ing</strong> (<em>avoid + V-ing</em>: tránh làm gì)."
            },
            {
              key: "d",
              text: "<em>His dream is become a famous doctor.</em>",
              answer: false,
              explanation: "<strong>Sai.</strong> Sau <em>to be</em> (is) không dùng trực tiếp V₀ <em>become</em>; phải dùng <strong>becoming</strong> (hoặc <em>to become</em>)."
            }
          ]
        },
        {
          id: "e2_22",
          number: 22,
          text: "Xét tính <strong>Đúng / Sai</strong> về mặt ngữ pháp của các câu dùng <strong>To-infinitive</strong> sau:",
          statements: [
            {
              key: "a",
              text: "<em>They intend to study abroad after high school.</em>",
              answer: true,
              explanation: "<strong>Đúng.</strong> Cấu trúc <em>intend + to-inf</em> (dự định làm gì)."
            },
            {
              key: "b",
              text: "<em>My parents didn't allow me going to the party alone.</em>",
              answer: false,
              explanation: "<strong>Sai.</strong> Cấu trúc đúng là <strong>allow + O + to-inf</strong> → phải sửa <em>going</em> thành <strong>to go</strong>."
            },
            {
              key: "c",
              text: "<em>She persuaded her friend to join the English club.</em>",
              answer: true,
              explanation: "<strong>Đúng.</strong> Cấu trúc <strong>persuade + O + to-inf</strong> (thuyết phục ai làm gì)."
            },
            {
              key: "d",
              text: "<em>I expect getting a high score in this test.</em>",
              answer: false,
              explanation: "<strong>Sai.</strong> Động từ <em>expect</em> (mong đợi) đi với <strong>to-inf</strong> → phải sửa <em>getting</em> thành <strong>to get</strong>."
            }
          ]
        },
        {
          id: "e2_23",
          number: 23,
          text: "Xét tính <strong>Đúng / Sai</strong> của các cấu trúc đặc biệt (<em>It's + adj, It takes, enough, too, get, help</em>):",
          statements: [
            {
              key: "a",
              text: "<em>It's easy to make mistakes when you are in a hurry.</em>",
              answer: true,
              explanation: "<strong>Đúng.</strong> Cấu trúc <strong>It's + adj + to-inf</strong>."
            },
            {
              key: "b",
              text: "<em>It takes her two hours finishing her assignment.</em>",
              answer: false,
              explanation: "<strong>Sai.</strong> Cấu trúc đúng là <strong>It takes + O + time + to-inf</strong> → phải sửa <em>finishing</em> thành <strong>to finish</strong>."
            },
            {
              key: "c",
              text: "<em>The coffee is too hot for me to drink.</em>",
              answer: true,
              explanation: "<strong>Đúng.</strong> Cấu trúc <strong>too + adj + (for O) + to-inf</strong>."
            },
            {
              key: "d",
              text: "<em>Could you help me move this table to the corner?</em>",
              answer: true,
              explanation: "<strong>Đúng.</strong> Cấu trúc <strong>help + O + V₀ / to-inf</strong> cho phép dùng cả <em>move</em> lẫn <em>to move</em>."
            }
          ]
        },
        {
          id: "e2_24",
          number: 24,
          text: "Xét tính <strong>Đúng / Sai</strong> của các câu dùng <strong>Bare infinitive (V₀)</strong> sau:",
          statements: [
            {
              key: "a",
              text: "<em>You must to wear a helmet when riding a motorbike.</em>",
              answer: false,
              explanation: "<strong>Sai.</strong> Sau Modal verb <em>must</em> phải dùng <strong>V₀</strong> (bỏ <em>to</em>) → <em>You must <strong>wear</strong>...</em>"
            },
            {
              key: "b",
              text: "<em>The teacher made the students rewrite the essay.</em>",
              answer: true,
              explanation: "<strong>Đúng.</strong> Cấu trúc <strong>make + O + V₀</strong> (bắt buộc ai làm gì)."
            },
            {
              key: "c",
              text: "<em>I heard someone knock on the door three times.</em>",
              answer: true,
              explanation: "<strong>Đúng.</strong> Động từ tri giác <strong>hear + O + V₀</strong> diễn tả hành động nghe thấy trọn vẹn."
            },
            {
              key: "d",
              text: "<em>She got her son clean his bedroom before dinner.</em>",
              answer: false,
              explanation: "<strong>Sai.</strong> Phân biệt: <em>have + O + V₀</em> nhưng <strong>get + O + to-inf</strong> → phải sửa <em>clean</em> thành <strong>to clean</strong>."
            }
          ]
        }
      ]
    },
    {
      id: "part3",
      title: "Phần III. Chia dạng đúng của động từ trong ngoặc",
      description: "Gõ dạng đúng của động từ (V-ing, to + V hoặc V₀, viết thường) vào ô trống (0,25 điểm/câu).",
      type: "short",
      questions: [
        {
          id: "e3_25",
          number: 25,
          text: "_______ (read) books every night helps expand your vocabulary.",
          answer: "reading",
          acceptedAnswers: ["reading"],
          unit: "",
          explanation: "Động từ đứng đầu câu làm chủ ngữ (S) dùng <strong>Gerund (V-ing)</strong> → <strong>Reading</strong>."
        },
        {
          id: "e3_26",
          number: 26,
          text: "She tends _______ (get) nervous before speaking in front of a large crowd.",
          answer: "to get",
          acceptedAnswers: ["to get"],
          unit: "",
          explanation: "Cấu trúc <strong>tend + to-inf</strong> (có xu hướng làm gì) → <strong>to get</strong>."
        },
        {
          id: "e3_27",
          number: 27,
          text: "They invited us _______ (attend) their wedding ceremony next month.",
          answer: "to attend",
          acceptedAnswers: ["to attend"],
          unit: "",
          explanation: "Cấu trúc <strong>invite + O + to-inf</strong> (mời ai làm gì) → <strong>to attend</strong>."
        },
        {
          id: "e3_28",
          number: 28,
          text: "Please let me _______ (know) as soon as you arrive at the airport.",
          answer: "know",
          acceptedAnswers: ["know"],
          unit: "",
          explanation: "Cấu trúc <strong>let + O + V₀</strong> (để / cho ai làm gì) → <strong>know</strong>."
        },
        {
          id: "e3_29",
          number: 29,
          text: "Are you worried about _______ (fail) the driving test?",
          answer: "failing",
          acceptedAnswers: ["failing"],
          unit: "",
          explanation: "Sau giới từ <strong>about</strong> dùng <strong>Gerund (V-ing)</strong> → <strong>failing</strong>."
        },
        {
          id: "e3_30",
          number: 30,
          text: "He is tall enough _______ (reach) the top shelf without a chair.",
          answer: "to reach",
          acceptedAnswers: ["to reach"],
          unit: "",
          explanation: "Cấu trúc <strong>adj + enough + to-inf</strong> → <strong>to reach</strong>."
        },
        {
          id: "e3_31",
          number: 31,
          text: "I noticed him _______ (leave) the office quietly at 5 p.m.",
          answer: "leave",
          acceptedAnswers: ["leave"],
          unit: "",
          explanation: "Động từ tri giác <strong>notice + O + V₀</strong> (nhận thấy ai đã làm gì trọn vẹn) → <strong>leave</strong>."
        },
        {
          id: "e3_32",
          number: 32,
          text: "It takes us about 15 minutes _______ (walk) from home to the park.",
          answer: "to walk",
          acceptedAnswers: ["to walk"],
          unit: "",
          explanation: "Cấu trúc <strong>It takes + O + time + to-inf</strong> → <strong>to walk</strong>."
        }
      ]
    }
  ]
};
