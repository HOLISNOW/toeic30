(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.TOEICCore = factory();
  }
})(typeof globalThis === "object" ? globalThis : this, function () {
  const DAY_MS = 86400000;

  const sprintPhases = [
    {
      key: "foundation",
      week: "W1",
      title: "診斷與打底",
      range: "現在～D-22",
      body: "抓出 Part 5 詞性、時態與高頻字弱點，先把基本分拿穩。",
    },
    {
      key: "speed",
      week: "W2",
      title: "速度與聽力",
      range: "D-21～D-15",
      body: "Part 5 逐步壓到 18 秒；聽力練抓轉折、目的與同義替換。",
    },
    {
      key: "integration",
      week: "W3",
      title: "閱讀定位與整合",
      range: "D-14～D-8",
      body: "單篇、雙篇先看題目再定位，搭配一回計時練習找節奏。",
    },
    {
      key: "taper",
      week: "W4",
      title: "模考收斂",
      range: "D-7～D-0",
      body: "錯題二刷、輕量複習，固定睡眠與考場流程，讓會的題穩穩拿到。",
    },
  ];

  const questionSets = [
    [
      {
        id: "set1-q1",
        type: "Part 5 · 詞性與動詞",
        shortLabel: "Budget vocabulary",
        question: "The finance department will ___ the new budget among three regional offices.",
        choices: ["allocate", "allocated", "allocation", "allocating"],
        answer: 0,
        review: {
          summary: "選 A。will 後面接原形動詞，所以要用 allocate。",
          explanation: "allocate 是動詞「分配」；allocation 是名詞「分配、撥款」。看到 will、can、must 等助動詞，後面先找原形動詞。",
          trap: "不要被 budget 這個名詞帶走；空格需要的是動作。",
          vocabulary: [
            {
              word: "allocate",
              pos: "v.",
              meaning: "分配；撥出",
              pronunciation: "/ˈæləkeɪt/",
              root: "al-（往）+ locate（放置）→ 把資源放到該去的地方。",
              example: "The manager allocated additional staff to the customer service team.",
            },
            {
              word: "regional",
              pos: "adj.",
              meaning: "地區的；區域性的",
              pronunciation: "/ˈriːdʒənəl/",
              root: "region（區域）+ -al（形容詞字尾）。",
              example: "The company opened a regional office in Chicago.",
            },
          ],
        },
      },
      {
        id: "set1-q2",
        type: "Part 5 · 連接詞",
        shortLabel: "Training schedule",
        question: "Please review the attached schedule and let us know ___ you can attend the training session.",
        choices: ["whether", "despite", "during", "because"],
        answer: 0,
        review: {
          summary: "選 A。whether 引導「是否」的名詞子句，作為 let us know 的內容。",
          explanation: "let us know 後面需要一個完整的內容：whether you can attend。whether 和 weather 發音相同，但前者是「是否」，後者是「天氣」。",
          trap: "despite 後面接名詞或 V-ing，不接完整子句；because 表示原因，不符合語意。",
          vocabulary: [
            {
              word: "whether",
              pos: "conj.",
              meaning: "是否；不論是否",
              pronunciation: "/ˈweðər/",
              root: "whether 可先記成「which of two」→ 在兩種可能中選一個。",
              example: "Please confirm whether you need a vegetarian meal.",
            },
            {
              word: "attend",
              pos: "v.",
              meaning: "出席；參加",
              pronunciation: "/əˈtend/",
              root: "at-（朝向）+ tend（伸展、注意）→ 把注意力帶到現場。",
              example: "More than 100 employees attended the safety workshop.",
            },
          ],
        },
      },
      {
        id: "set1-q3",
        type: "Part 7 · 通知理解",
        shortLabel: "Printer notice",
        passage: "NOTICE TO ALL STAFF\nThe second-floor printer will be unavailable from 2 to 4 p.m. on Thursday while a technician replaces its toner system. Staff members who need to print large documents should use the first-floor printer.",
        question: "What are employees advised to do?",
        choices: ["Use the first-floor printer", "Contact the technician", "Bring extra toner", "Reschedule a staff meeting"],
        answer: 0,
        review: {
          summary: "選 A。通知最後一句直接建議需要大量列印的員工改用一樓印表機。",
          explanation: "Part 7 遇到 advised to do，先找 should、please 或 must 後面的動作，再用同義字核對。use 對應題目的 use，不需要過度推論。",
          trap: "technician 是維修人員，不代表員工要聯絡他；題目問的是員工該做什麼。",
          vocabulary: [
            {
              word: "unavailable",
              pos: "adj.",
              meaning: "無法使用的",
              pronunciation: "/ˌʌnəˈveɪləbəl/",
              root: "un-（不）+ available（可取得的）→ 暫時不能用。",
              example: "The conference room is unavailable until noon.",
            },
            {
              word: "technician",
              pos: "n.",
              meaning: "技術人員；維修人員",
              pronunciation: "/tekˈnɪʃən/",
              root: "tech（技術）+ -ician（從事某專業的人）。",
              example: "A technician will inspect the machine this afternoon.",
            },
          ],
        },
      },
    ],
    [
      {
        id: "set2-q1",
        type: "Part 5 · 形容詞",
        shortLabel: "Travel receipts",
        question: "Employees must submit travel receipts within ten days to be ___ for reimbursement.",
        choices: ["eligible", "eligibility", "eligibly", "elect"],
        answer: 0,
        review: {
          summary: "選 A。be 後面需要形容詞，eligible 表示「符合資格的」。",
          explanation: "to be eligible for + 名詞 = 符合……的資格。eligibility 是名詞，eligibly 是副詞，兩者都不能放在 be 後面當主詞補語。",
          trap: "eligible for 是固定搭配，不要寫成 eligible to reimbursement。",
          vocabulary: [
            {
              word: "eligible",
              pos: "adj.",
              meaning: "符合資格的；有資格的",
              pronunciation: "/ˈelɪdʒəbəl/",
              root: "elect（選出）+ -ible（能夠）→ 能被選中、符合資格。",
              example: "New members are eligible for a 10 percent discount.",
            },
            {
              word: "reimburse",
              pos: "v.",
              meaning: "償還；報銷",
              pronunciation: "/ˌriːɪmˈbɜːrs/",
              root: "re-（回）+ imburse（錢包）→ 把錢放回你的錢包。",
              example: "Employees will be reimbursed for approved travel expenses.",
            },
          ],
        },
      },
      {
        id: "set2-q2",
        type: "Part 5 · 介系詞片語",
        shortLabel: "Shipping delay",
        question: "The shipment was delayed ___ heavy rain at the port.",
        choices: ["because of", "although", "unless", "so that"],
        answer: 0,
        review: {
          summary: "選 A。because of 後面接名詞片語 heavy rain，表示原因。",
          explanation: "because of + 名詞；because + 完整子句。heavy rain 沒有主詞和動詞，因此不能選 because。",
          trap: "although 表示讓步，後面通常接完整子句；unless 表示除非，語意也不合。",
          vocabulary: [
            {
              word: "shipment",
              pos: "n.",
              meaning: "貨物；一批貨",
              pronunciation: "/ˈʃɪpmənt/",
              root: "ship（運送）+ -ment（名詞字尾）→ 被運送的貨物。",
              example: "The shipment is scheduled to arrive on Friday.",
            },
            {
              word: "delay",
              pos: "v./n.",
              meaning: "延遲；延誤",
              pronunciation: "/dɪˈleɪ/",
              root: "de-（離開、往下）+ lay（放置）→ 讓事情晚一點被放到位。",
              example: "Heavy traffic delayed our arrival by twenty minutes.",
            },
          ],
        },
      },
      {
        id: "set2-q3",
        type: "Part 7 · 電子郵件",
        shortLabel: "Hotel renovation",
        passage: "To: Guests with reservations\nSubject: Temporary pool closure\nThe Riverside Hotel pool will be closed from May 12 through May 15 for safety improvements. Guests may use the fitness center at no additional charge during this period. The pool will reopen at 6 a.m. on May 16.",
        question: "Why will the pool be closed?",
        choices: ["For safety improvements", "Because the hotel is fully booked", "To install a fitness center", "Because of a staff meeting"],
        answer: 0,
        review: {
          summary: "選 A。第一句直接說明關閉是為了 safety improvements。",
          explanation: "Part 7 的 why 題要找 because、for、due to 或 for the purpose of 等原因訊號。不要把同段出現的 fitness center 誤當成關閉原因。",
          trap: "fitness center 是替代設施，不是泳池關閉的理由。",
          vocabulary: [
            {
              word: "temporary",
              pos: "adj.",
              meaning: "暫時的；臨時的",
              pronunciation: "/ˈtempəreri/",
              root: "tempor（時間）+ -ary（相關的）→ 只維持一段時間。",
              example: "The office move is temporary while the building is repaired.",
            },
            {
              word: "additional",
              pos: "adj.",
              meaning: "額外的；附加的",
              pronunciation: "/əˈdɪʃənəl/",
              root: "add（加上）+ -itional（相關的）→ 再加上去的。",
              example: "There is no additional charge for weekend delivery.",
            },
          ],
        },
      },
    ],
    [
      {
        id: "set3-q1",
        type: "Part 5 · 動詞搭配",
        shortLabel: "Software update",
        question: "The new software is designed to ___ data-entry errors.",
        choices: ["reduce", "reduction", "reducing", "reduced"],
        answer: 0,
        review: {
          summary: "選 A。be designed to + 原形動詞，表示「被設計來做……」。",
          explanation: "to 是不定詞符號，後面要接原形動詞 reduce。data-entry errors 是被減少的對象。",
          trap: "不要因為 designed 已經是過去分詞，就把後面的動詞也變成過去式。",
          vocabulary: [
            {
              word: "reduce",
              pos: "v.",
              meaning: "減少；降低",
              pronunciation: "/rɪˈduːs/",
              root: "re-（回、往後）+ duc（引導）→ 把數量往下引導。",
              example: "The new policy reduced waiting times for customers.",
            },
            {
              word: "data entry",
              pos: "n.",
              meaning: "資料輸入",
              pronunciation: "/ˈdeɪtə ˌentri/",
              root: "data（資料）+ entry（進入）→ 把資料輸入系統。",
              example: "Accurate data entry is essential for monthly reports.",
            },
          ],
        },
      },
      {
        id: "set3-q2",
        type: "Part 5 · 可數名詞",
        shortLabel: "Customer inquiries",
        question: "We received several ___ about the new software package.",
        choices: ["inquiries", "inquire", "inquired", "inquiry"],
        answer: 0,
        review: {
          summary: "選 A。several 後面接可數名詞複數，所以是 inquiries。",
          explanation: "inquiry 是名詞「詢問」，複數要把 y 改成 ies。inquire 是動詞，不能放在 several 後面。",
          trap: "inquiry 和 inquire 只差一個字尾，但詞性完全不同。",
          vocabulary: [
            {
              word: "inquiry",
              pos: "n.",
              meaning: "詢問；查詢",
              pronunciation: "/ɪnˈkwaɪəri/",
              root: "inquire（詢問）+ -y（名詞字尾）→ 一次正式的詢問。",
              example: "We received several inquiries about the new software package.",
            },
            {
              word: "package",
              pos: "n.",
              meaning: "套裝；包裹；方案",
              pronunciation: "/ˈpækɪdʒ/",
              root: "pack（包裝）+ -age（名詞字尾）→ 被包在一起的內容。",
              example: "The travel package includes hotel accommodation and breakfast.",
            },
          ],
        },
      },
      {
        id: "set3-q3",
        type: "Part 7 · 活動公告",
        shortLabel: "Workshop registration",
        passage: "CAREER WORKSHOP\nRegistration for the June 8 career workshop will close on June 3. The session will begin at 9 a.m. in Room 204 and is open to all employees. Please bring a copy of your current résumé.",
        question: "What should participants bring?",
        choices: ["A current résumé", "A registration fee", "A room key", "A June 3 schedule"],
        answer: 0,
        review: {
          summary: "選 A。公告最後一句明確要求 participants bring a copy of a current résumé。",
          explanation: "What should participants bring? 是細節題，直接回公告找 bring 後面的受詞即可。這種題不需要猜活動內容。",
          trap: "June 3 是報名截止日，不是要攜帶的文件。",
          vocabulary: [
            {
              word: "registration",
              pos: "n.",
              meaning: "報名；登記",
              pronunciation: "/ˌredʒɪˈstreɪʃən/",
              root: "re-（再）+ gistr（記錄）+ -ation（名詞字尾）→ 把資料記錄下來。",
              example: "Online registration closes at midnight on Friday.",
            },
            {
              word: "résumé",
              pos: "n.",
              meaning: "履歷",
              pronunciation: "/ˈrezəmeɪ/",
              root: "法文 résumé，原意是「摘要」→ 個人經歷的摘要。",
              example: "Please attach your résumé to the application form.",
            },
          ],
        },
      },
    ],
    [
      {
        id: "set4-q1",
        type: "Part 5 · 形容詞",
        shortLabel: "Quarterly growth",
        question: "The store has reported growth for three ___ quarters.",
        choices: ["consecutive", "consequence", "cautiously", "preceding"],
        answer: 0,
        review: {
          summary: "選 A。consecutive quarters 表示「連續三季」，是商務報告常見搭配。",
          explanation: "three 修飾複數名詞 quarters，空格需要形容詞。consecutive 指一個接著一個；preceding 則是之前的，不一定連續。",
          trap: "consequence 是名詞「結果」，不是 consecutive 的名詞變化。",
          vocabulary: [
            {
              word: "consecutive",
              pos: "adj.",
              meaning: "連續的",
              pronunciation: "/kənˈsekjətɪv/",
              root: "con-（一起）+ sequi（跟隨）→ 一個接著一個跟著來。",
              example: "The store has reported growth for three consecutive quarters.",
            },
            {
              word: "quarter",
              pos: "n.",
              meaning: "季度；四分之一",
              pronunciation: "/ˈkwɔːrtər/",
              root: "quart（四）+ -er → 一年四等分中的一份。",
              example: "Sales increased during the first quarter.",
            },
          ],
        },
      },
      {
        id: "set4-q2",
        type: "Part 5 · 介系詞",
        shortLabel: "Visitor safety",
        question: "All visitors must wear an identification badge ___ entering the production area.",
        choices: ["before", "despite", "among", "until"],
        answer: 0,
        review: {
          summary: "選 A。before entering 表示「在進入之前」，後面接 V-ing。",
          explanation: "before 是介系詞或連接詞，此處後面是 entering 這個動名詞。must wear badge before entering 是工廠安全規範的自然表達。",
          trap: "until 表示持續到某時間點，和「進入之前先戴」的語意不同。",
          vocabulary: [
            {
              word: "identification",
              pos: "n.",
              meaning: "身分辨識；識別",
              pronunciation: "/aɪˌdentɪfɪˈkeɪʃən/",
              root: "identify（辨認）+ -ation（名詞字尾）→ 辨認身分的資訊。",
              example: "Visitors must show identification at the front desk.",
            },
            {
              word: "production",
              pos: "n.",
              meaning: "生產；製造",
              pronunciation: "/prəˈdʌkʃən/",
              root: "pro-（向前）+ duc（引導）+ -tion → 把產品做出來。",
              example: "The factory will increase production next month.",
            },
          ],
        },
      },
      {
        id: "set4-q3",
        type: "Part 7 · 內部備忘錄",
        shortLabel: "Customer service schedule",
        passage: "MEMO\nStarting Monday, the customer service team will answer calls from 8 a.m. to 6 p.m., one hour longer than its current schedule. The change is intended to reduce wait times for customers in different time zones. Team members will receive the new shift calendar by Friday.",
        question: "What is the purpose of the schedule change?",
        choices: ["To reduce customer wait times", "To hire more team members", "To move the team to another office", "To shorten the workday"],
        answer: 0,
        review: {
          summary: "選 A。第二句直接說明 change is intended to reduce wait times。",
          explanation: "purpose 題看到 intended to、in order to、to improve 等訊號要特別注意。答案通常是同義改寫，不一定逐字重複題目。",
          trap: "工作時間延長不等於縮短 workday；題目問目標，不是表面變化。",
          vocabulary: [
            {
              word: "intended",
              pos: "adj.",
              meaning: "預定的；有意的",
              pronunciation: "/ɪnˈtendɪd/",
              root: "in-（朝向）+ tend（伸展、指向）→ 事情指向的目的。",
              example: "The new notice is intended to clarify the payment process.",
            },
            {
              word: "time zone",
              pos: "n.",
              meaning: "時區",
              pronunciation: "/ˈtaɪm zoʊn/",
              root: "time（時間）+ zone（區域）→ 使用同一時間的地理區域。",
              example: "The meeting time was adjusted for different time zones.",
            },
          ],
        },
      },
    ],
  ];

  function makeVocabulary(word, pos, pronunciation, meaning, root, example) {
    return { word, pos, pronunciation, meaning, root, example };
  }

  function makeQuestionSpec(spec) {
    const { vocabulary, ...question } = spec;
    return {
      ...question,
      review: {
        summary: spec.summary,
        explanation: spec.explanation,
        trap: spec.trap,
        vocabulary: Array.isArray(vocabulary) ? vocabulary : [vocabulary],
      },
    };
  }

  function buildDailySet(day, specs) {
    return specs.map((spec, index) => {
      const question = {
        ...spec,
        id: `d${day}-q${index + 1}`,
      };
      return question;
    });
  }

  const generatedQuestionPlans = {
    27: [
      makeQuestionSpec({
        type: "Part 5 · 時態與分詞",
        shortLabel: "Marketing launch",
        question: "The marketing team has ___ a new logo for the summer campaign.",
        choices: ["launched", "launching", "launches", "launch"],
        answer: 0,
        summary: "選 A。has 後面接過去分詞，has launched 表示「已經推出」。",
        explanation: "現在完成式是 has/have + 過去分詞。launched 是 launch 的過去分詞，符合 team 已完成的動作。",
        trap: "不要看到 has 就選原形；has launch 不是正確的完成式。",
        vocabulary: makeVocabulary("launch", "v.", "/lɔːntʃ/", "推出；發射", "launch（投擲、推出）→ 把新產品推向市場。", "The company will launch a mobile payment service next month."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 動名詞",
        shortLabel: "Staff training",
        question: "The supervisor is responsible for ___ new employees.",
        choices: ["trains", "training", "trained", "train"],
        answer: 1,
        summary: "選 B。for 是介系詞，後面接 V-ing，所以用 training。",
        explanation: "be responsible for + 名詞或 V-ing。training new employees 是「訓練新員工」的動名詞片語。",
        trap: "不要被 responsible 後面的 for 誤認成不定詞；此處 for 是介系詞。",
        vocabulary: makeVocabulary("responsible", "adj.", "/rɪˈspɑːnsəbəl/", "負責任的；負責的", "respond（回應）+ -ible（能夠）→ 能對事情回應並負責。", "Ms. Chen is responsible for training new employees."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 電子郵件",
        shortLabel: "Revised agreement",
        passage: "To: Northstar Supplies\nSubject: Revised delivery agreement\nThank you for sending the updated contract. Before we sign it, please add the delivery insurance clause discussed during Tuesday's call. Please return a signed copy by 4 p.m. Friday so that our purchasing team can process the first order.",
        question: "What does the writer ask Northstar Supplies to do?",
        choices: ["Change the delivery date", "Send a product catalog", "Add a clause and return a signed copy", "Contact the purchasing team"],
        answer: 2,
        summary: "選 C。信件要求加入保險條款，並在週五下午四點前寄回簽署副本。",
        explanation: "Part 7 的動作題要把兩個請求一起抓住：add the clause 和 return a signed copy。",
        trap: "purchasing team 是收件方的內部團隊，不是要求對方聯絡的對象。",
        vocabulary: makeVocabulary("clause", "n.", "/klɔːz/", "條款；條文", "claus（關閉）+ -e → 把協議中的一段意思封裝起來。", "The insurance clause is included in the revised agreement."),
      }),
    ],
    26: [
      makeQuestionSpec({
        type: "Part 5 · 形容詞",
        shortLabel: "Conference room",
        question: "The conference room is ___ enough to accommodate thirty guests.",
        choices: ["large", "largely", "largeness", "enlarge"],
        answer: 0,
        summary: "選 A。be + 形容詞，且 large enough to 表示「大到足以」。",
        explanation: "is 後面需要主詞補語形容詞 large；enough to 後面接原形動詞 accommodate。",
        trap: "largely 是副詞「主要地」，不能直接描述 room 的大小。",
        vocabulary: makeVocabulary("accommodate", "v.", "/əˈkɑːmədeɪt/", "容納；配合", "ac-（朝向）+ commod（方便）→ 讓人方便地進入或使用。", "The hall can accommodate up to 200 people."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 介系詞片語",
        shortLabel: "Customer feedback",
        question: "The company issued a notice ___ several customer complaints.",
        choices: ["during", "in response to", "among", "despite"],
        answer: 1,
        summary: "選 B。in response to + 名詞表示「回應……」。",
        explanation: "several customer complaints 是名詞片語，in response to 能自然表示公司因應客訴發布通知。",
        trap: "despite 只表示讓步，不說明通知是回應什麼事情。",
        vocabulary: makeVocabulary("response", "n.", "/rɪˈspɑːns/", "回應；反應", "re-（回）+ spond（承諾、說）→ 回頭給出答覆。", "The manager sent a quick response to the customer's inquiry."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 公告理解",
        shortLabel: "Lobby renovation",
        passage: "NOTICE\nThe main lobby will be closed from 7 a.m. to noon on Saturday while new flooring is installed. Visitors should enter through the east door and check in at the temporary desk near the parking garage. The lobby will reopen after the safety inspection.",
        question: "Where should visitors check in on Saturday morning?",
        choices: ["At the main lobby", "At the west door", "Near the parking garage", "Inside the conference room"],
        answer: 2,
        summary: "選 C。公告說臨時櫃檯在 parking garage 附近。",
        explanation: "where 題先找地點訊號 near、at、in。temporary desk near the parking garage 直接對應答案。",
        trap: "east door 是入口，不是 check-in 櫃檯的位置。",
        vocabulary: makeVocabulary("temporary", "adj.", "/ˈtempəreri/", "暫時的；臨時的", "tempor（時間）+ -ary（相關的）→ 只維持一段時間。", "A temporary reception desk will be available during the renovation."),
      }),
    ],
    25: [
      makeQuestionSpec({
        type: "Part 5 · 過去式",
        shortLabel: "Expense report",
        question: "Ms. Lopez ___ the expense report before leaving the office yesterday.",
        choices: ["submitted", "submits", "submitting", "submission"],
        answer: 0,
        summary: "選 A。yesterday 指過去時間，空格需要過去式 submitted。",
        explanation: "submit 是動詞；submission 是名詞。句子描述昨天已完成的動作，所以使用 submitted。",
        trap: "不要因為主詞是 Ms. Lopez 就選 submits；時間副詞優先決定時態。",
        vocabulary: makeVocabulary("submit", "v.", "/səbˈmɪt/", "提交；呈交", "sub-（在下）+ mit（送）→ 把文件送上去審核。", "Please submit the completed form by noon."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 形容詞搭配",
        shortLabel: "Safety reminder",
        question: "Please be ___ of the wet floor near the service elevator.",
        choices: ["attention", "awareness", "aware", "knowingly"],
        answer: 2,
        summary: "選 C。be aware of 是「注意到；留意」的固定搭配。",
        explanation: "be + 形容詞 + of；aware 是形容詞，後面接 wet floor 這個名詞片語。",
        trap: "attention 常用 pay attention to，不會說 be attention of。",
        vocabulary: makeVocabulary("aware", "adj.", "/əˈwer/", "知道的；留意的", "a-（朝向）+ ware（注意）→ 注意力朝向某件事。", "Please be aware of the updated building rules."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 活動公告",
        shortLabel: "Internship fair",
        passage: "CAREER SERVICES\nThe annual internship fair will be held in the student center on August 14. More than twenty companies will attend, including several firms that did not participate last year. Students should bring several copies of their résumé and wear business-casual clothing.",
        question: "What is different about this year's fair?",
        choices: ["It will be held outdoors", "It is limited to graduate students", "Some new companies will attend", "Students must pay an entrance fee"],
        answer: 2,
        summary: "選 C。公告指出有幾家公司去年沒有參加，今年會出席。",
        explanation: "What is different? 要找比較訊號 last year；did not participate last year 表示今年新增參與者。",
        trap: "student center 是地點，不是今年與去年不同的內容。",
        vocabulary: makeVocabulary("participate", "v.", "/pɑːrˈtɪsəpeɪt/", "參加；參與", "part（部分）+ cip（拿、抓）→ 拿一部分投入活動。", "All employees are encouraged to participate in the survey."),
      }),
    ],
    24: [
      makeQuestionSpec({
        type: "Part 5 · 形容詞",
        shortLabel: "Visitor instructions",
        question: "These access instructions are ___ to all visitors entering the laboratory.",
        choices: ["applicable", "application", "apply", "applying"],
        answer: 0,
        summary: "選 A。be applicable to 表示「適用於」。",
        explanation: "are 後面需要形容詞，applicable 與 to 形成固定搭配，表示規定適用的對象。",
        trap: "apply 是動詞，不能直接放在 are 後面當補語。",
        vocabulary: makeVocabulary("applicable", "adj.", "/əˈplɪkəbəl/", "適用的；可應用的", "apply（應用）+ -able（能夠）→ 能被應用到某對象。", "The discount is applicable to online purchases only."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 不定詞",
        shortLabel: "Service feedback",
        question: "The manager asked staff to ___ feedback after the customer-service workshop.",
        choices: ["postpone", "reschedule", "according", "provide"],
        answer: 3,
        summary: "選 D。ask someone to + 原形動詞，provide feedback 是提供意見。",
        explanation: "ask staff to provide 是不定詞結構；feedback 是提供的內容。",
        trap: "according 不能單獨當動詞，通常出現在 according to。",
        vocabulary: makeVocabulary("provide", "v.", "/prəˈvaɪd/", "提供；供給", "pro-（向前）+ vide（看）→ 把需要的東西拿到對方面前。", "The survey provides useful feedback for the training team."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 內部備忘錄",
        shortLabel: "Parking policy",
        passage: "MEMO TO STAFF\nBeginning Monday, employees who use the north parking lot must display a new blue permit on the dashboard. The permits are available from Facilities between 9 a.m. and 3 p.m. Employees who park in the visitor area may be towed.",
        question: "What can be inferred about the blue permit?",
        choices: ["It helps identify authorized vehicles", "It is required only after 3 p.m.", "It can be requested from visitors", "It replaces the employee ID card"],
        answer: 0,
        summary: "選 A。要求把 permit 放在車內儀表板，合理推知它用來辨識獲准停車的車輛。",
        explanation: "推論題要根據多個細節：north lot、display、visitor area may be towed，顯示許可是停車辨識用途。",
        trap: "9 a.m. 到 3 p.m. 是領取時間，不是停車許可有效時間。",
        vocabulary: makeVocabulary("permit", "n.", "/ˈpɜːrmɪt/", "許可證；許可", "per-（通過）+ mit（送）→ 讓事情通過的文件。", "Please display your parking permit on the dashboard."),
      }),
    ],
    23: [
      makeQuestionSpec({
        type: "Part 5 · 未來完成式",
        shortLabel: "Equipment installation",
        question: "By next Friday, the technicians ___ the new equipment.",
        choices: ["complete", "will have completed", "completed", "completing"],
        answer: 1,
        summary: "選 B。By + 未來時間搭配 will have + 過去分詞。",
        explanation: "will have completed 表示「到未來某時間前已完成」。by next Friday 是典型訊號。",
        trap: "will complete 只表示未來會完成，沒有表達截止時間前已完成的語氣。",
        vocabulary: makeVocabulary("technician", "n.", "/tekˈnɪʃən/", "技術人員；維修人員", "tech（技術）+ -ician（專業人員）→ 從事技術工作的人。", "A technician will inspect the equipment this afternoon."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 固定搭配",
        shortLabel: "Safety compliance",
        question: "All contractors must ___ with the building's safety regulations.",
        choices: ["adjust", "comply", "complete", "compare"],
        answer: 1,
        summary: "選 B。comply with regulations 是「遵守規定」。",
        explanation: "comply 必須和 with 一起使用，後面接 safety regulations。",
        trap: "complete with 表示完成某物，不符合遵守安全規章的語意。",
        vocabulary: makeVocabulary("comply", "v.", "/kəmˈplaɪ/", "遵守；符合", "com-（一起）+ ply（彎、折）→ 把行為調整到規定要求。", "All vendors must comply with the company's payment terms."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 行程通知",
        shortLabel: "Registration deadline",
        passage: "TRAINING NOTICE\nRegistration for the customer-relations course will remain open until September 12. The course begins on September 18 and meets every Tuesday evening for four weeks. Because seats are limited, employees should register early.",
        question: "When does registration close?",
        choices: ["September 5", "September 12", "September 18", "The last Tuesday of the month"],
        answer: 1,
        summary: "選 B。until September 12 表示報名持續到 9 月 12 日截止。",
        explanation: "細節題直接定位 until 後面的日期，不要把開課日 September 18 當成報名截止日。",
        trap: "September 18 是課程開始日，不是 registration deadline。",
        vocabulary: makeVocabulary("remain", "v.", "/rɪˈmeɪn/", "保持；仍然存在", "re-（回、仍）+ main（留下）→ 繼續留在原狀態。", "Registration will remain open until Friday."),
      }),
    ],
    22: [
      makeQuestionSpec({
        type: "Part 5 · 比較級",
        shortLabel: "Delivery estimate",
        question: "The shipment arrived ___ than the supplier originally expected.",
        choices: ["earlier", "early", "earliest", "earliness"],
        answer: 0,
        summary: "選 A。than 出現時要找比較級 earlier。",
        explanation: "arrived earlier than 是常見比較結構，表示比原本預期更早抵達。",
        trap: "early 是原級，不能和 than 搭配表示比較。",
        vocabulary: makeVocabulary("estimate", "v./n.", "/ˈestɪmeɪt/", "估計；估算", "estim（價值）+ -ate → 估算價值或數量。", "The delivery estimate was updated this morning."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 形容詞",
        shortLabel: "Hotel breakfast",
        question: "Guests receive a ___ breakfast with every room reservation.",
        choices: ["seasonal", "narrow", "official", "complimentary"],
        answer: 3,
        summary: "選 D。complimentary breakfast 是「免費早餐」的常見搭配。",
        explanation: "complimentary 在服務情境中表示免費提供的；with every reservation 說明它是訂房附贈。",
        trap: "complementary 是互補的，和 complimentary 免費的拼字及意思不同。",
        vocabulary: makeVocabulary("complimentary", "adj.", "/ˌkɑːmpləˈmentəri/", "免費贈送的；稱讚的", "compliment（稱讚、贈送）+ -ary → 作為禮物送出的。", "The hotel offers complimentary coffee in the lobby."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 電子郵件",
        shortLabel: "Delivery schedule",
        passage: "To: Warehouse Team\nThe replacement shelves will arrive on Wednesday morning instead of Tuesday afternoon. Please keep the loading area clear from 8 to 10 a.m. The installation crew will begin work immediately after delivery and expects to finish by Thursday evening.",
        question: "Why should the loading area remain clear?",
        choices: ["A safety inspection is scheduled", "The shelves will be delivered there", "The warehouse will close", "The crew will store office supplies"],
        answer: 1,
        summary: "選 B。loading area 要保持暢通是因為替換層架將在那裡送達。",
        explanation: "why 題要連結 loading area 與 arrive、delivery 的資訊，答案是貨物送達需要空間。",
        trap: "finish by Thursday evening 是完工時間，不能解釋週三早上的清空要求。",
        vocabulary: makeVocabulary("installation", "n.", "/ˌɪnstəˈleɪʃən/", "安裝；設置", "install（安裝）+ -ation（名詞字尾）→ 把設備固定到位的流程。", "The installation crew will arrive after lunch."),
      }),
    ],
    21: [
      makeQuestionSpec({
        type: "Part 5 · 助動詞",
        shortLabel: "Password policy",
        question: "Employees are required to ___ their passwords every ninety days.",
        choices: ["changes", "changed", "change", "changing"],
        answer: 2,
        summary: "選 C。be required to 後面接原形動詞 change。",
        explanation: "to 是不定詞符號，後面必須接原形；every ninety days 表示定期要求。",
        trap: "不要因為 employees 是複數就選 changes；to 後不做第三人稱變化。",
        vocabulary: makeVocabulary("require", "v.", "/rɪˈkwaɪər/", "要求；需要", "re-（再）+ quir（尋求）→ 尋求某件必要的事。", "The form requires a signature from the applicant."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 片語",
        shortLabel: "Project leadership",
        question: "Ms. Patel is ___ charge of coordinating the office relocation.",
        choices: ["in", "at", "on", "by"],
        answer: 0,
        summary: "選 A。be in charge of 是「負責」。",
        explanation: "in charge of 後面接名詞或 V-ing，coordinating 是搬遷工作的內容。",
        trap: "on charge 不是標準搭配；charge 在這裡不是費用。",
        vocabulary: makeVocabulary("coordinate", "v.", "/koʊˈɔːrdəneɪt/", "協調；統籌", "co-（共同）+ ordinate（排序）→ 把多人事物排到一起。", "She coordinates meetings for several regional offices."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 公司政策",
        shortLabel: "Remote work policy",
        passage: "POLICY UPDATE\nStarting October 1, employees may work remotely on Fridays with their supervisor's approval. They must remain available by phone during regular office hours and must use the company's secure network. The policy does not apply to employees who handle confidential paper records.",
        question: "Which employee is not covered by the policy?",
        choices: ["An employee who works on Fridays", "An employee who has supervisor approval", "An employee who uses the secure network", "An employee who handles confidential paper records"],
        answer: 3,
        summary: "選 D。最後一句明確排除處理機密紙本紀錄的員工。",
        explanation: "not covered 題要找 does not apply to 後面的對象，直接對應 handles confidential paper records。",
        trap: "需要主管核准與使用 secure network 是適用條件，不是排除條件。",
        vocabulary: makeVocabulary("confidential", "adj.", "/ˌkɑːnfɪˈdenʃəl/", "機密的； confidential", "con-（一起）+ fid（信任）→ 只在信任範圍內分享的資訊。", "Confidential records must be stored in a locked cabinet."),
      }),
    ],
    20: [
      makeQuestionSpec({
        type: "Part 5 · 副詞",
        shortLabel: "Policy impact",
        question: "The new scheduling system will ___ improve communication between departments.",
        choices: ["significance", "significant", "significantly", "signify"],
        answer: 2,
        summary: "選 C。副詞 significantly 修飾動詞 improve。",
        explanation: "will significantly improve 是助動詞、程度副詞、原形動詞的自然順序。",
        trap: "significant 是形容詞，不能直接修飾 improve。",
        vocabulary: makeVocabulary("significantly", "adv.", "/sɪɡˈnɪfɪkəntli/", "顯著地；大幅地", "sign（標記）+ -ificant（產生效果）+ -ly → 產生明顯效果地。", "The change significantly reduced processing time."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 商務搭配",
        shortLabel: "Contract negotiation",
        question: "The two companies finally reached ___ agreement on the service fee.",
        choices: ["an", "a", "the", "some"],
        answer: 0,
        summary: "選 A。agreement 是可數名詞單數，且字首發母音音，使用 an agreement。",
        explanation: "reach an agreement 是固定搭配，表示雙方達成協議。",
        trap: "a agreement 的冠詞發音不順；the 需要前文已特定的協議。",
        vocabulary: makeVocabulary("agreement", "n.", "/əˈɡriːmənt/", "協議；共識", "agree（同意）+ -ment（名詞字尾）→ 同意後形成的結果。", "The partners reached an agreement after two hours of discussion."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 客戶通知",
        shortLabel: "Billing update",
        passage: "CUSTOMER NOTICE\nBeginning with November invoices, Brightline Services will offer customers the option of receiving bills electronically. Customers who choose paper statements will pay a small processing fee. To change your preference, sign in to the billing portal before October 25.",
        question: "What must customers do to change their billing preference?",
        choices: ["Call the service center", "Pay the processing fee", "Use the billing portal", "Wait for a November invoice"],
        answer: 2,
        summary: "選 C。通知要求客戶在 10 月 25 日前登入 billing portal。",
        explanation: "What must customers do? 直接找祈使句 To change your preference, sign in...。",
        trap: "November invoices 是新制度開始時間，不是變更偏好的動作。",
        vocabulary: makeVocabulary("preference", "n.", "/ˈprefərəns/", "偏好；優先選擇", "prefer（較喜歡）+ -ence（狀態）→ 較喜歡的選項。", "You can update your delivery preference online."),
      }),
    ],
    19: [
      makeQuestionSpec({
        type: "Part 5 · 主詞一致",
        shortLabel: "Manager availability",
        question: "Neither the manager nor the assistants ___ available during the morning briefing.",
        choices: ["is", "be", "been", "are"],
        answer: 3,
        summary: "選 D。neither A nor B 的動詞通常配合靠近動詞的主詞 assistants，使用 are。",
        explanation: "nor 後面的 assistants 是複數，所以句子使用 are available。",
        trap: "不要只看 neither 就選 is；就近一致常出現在 TOEIC 主詞題。",
        vocabulary: makeVocabulary("available", "adj.", "/əˈveɪləbəl/", "可取得的；有空的", "a-（朝向）+ vail（價值）+ -able → 可以被取得或使用的。", "The manager will be available after the briefing."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 代名詞片語",
        shortLabel: "Team presentation",
        question: "Mr. Davis presented the award on ___ of the entire project team.",
        choices: ["place", "behalf", "side", "name"],
        answer: 1,
        summary: "選 B。on behalf of 是「代表」。",
        explanation: "on behalf of + 人或團體，表示代替某人做事或發言。",
        trap: "on the name of 不是這個語意的固定搭配；behalf 要和 on 搭配。",
        vocabulary: makeVocabulary("behalf", "n.", "/bɪˈhæf/", "代表；利益", "behalf 是固定片語用字，可整體記憶 on behalf of。", "She accepted the certificate on behalf of her colleagues."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 會議通知",
        shortLabel: "Board meeting",
        passage: "MEETING NOTICE\nThe quarterly board meeting will take place in Room 5B on Wednesday, November 6. The meeting will begin at 2 p.m., but board members should arrive fifteen minutes early to review the agenda. Printed reports will be provided at the door.",
        question: "Why should board members arrive early?",
        choices: ["To review the agenda", "To collect parking permits", "To prepare printed reports", "To reserve Room 5B"],
        answer: 0,
        summary: "選 A。提前 15 分鐘是為了 review the agenda。",
        explanation: "why 題要找 because 或目的片語；此處 to review the agenda 直接說明提前抵達的目的。",
        trap: "printed reports 會在門口提供，不是董事需要提前準備的東西。",
        vocabulary: makeVocabulary("agenda", "n.", "/əˈdʒendə/", "議程；待辦事項", "ag（做）+ -enda（必須被做的事）→ 會議要處理的項目。", "Please review the agenda before the meeting begins."),
      }),
    ],
    18: [
      makeQuestionSpec({
        type: "Part 5 · 建議句型",
        shortLabel: "Visitor registration",
        question: "We recommend that all visitors ___ at the reception desk.",
        choices: ["register", "registers", "registered", "registering"],
        answer: 0,
        summary: "選 A。recommend that 後面的假設語氣使用原形 register。",
        explanation: "recommend that + 主詞 + 原形動詞是正式建議句型，不受 visitors 複數影響。",
        trap: "不要因 visitors 是複數就誤選 registers；主詞是複數時反而不能加 s。",
        vocabulary: makeVocabulary("register", "v.", "/ˈredʒɪstər/", "登記；註冊", "reg（規則）+ -ister（記錄）→ 按規則留下資料。", "Visitors must register at the front desk."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 不定詞片語",
        shortLabel: "Restaurant booking",
        question: "Please call the restaurant early to ___ a reservation for Friday evening.",
        choices: ["do", "making", "make", "made"],
        answer: 2,
        summary: "選 C。to 後接原形動詞，make a reservation 是預約。",
        explanation: "to make 是目的不定詞，說明打電話的目的；make a reservation 是固定搭配。",
        trap: "making 需要前面有介系詞 for 或動詞 consider 等結構。",
        vocabulary: makeVocabulary("reservation", "n.", "/ˌrezərˈveɪʃən/", "預約；訂位", "reserve（保留）+ -ation（名詞字尾）→ 事先保留的位置。", "I made a reservation for four people."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 內部郵件",
        shortLabel: "Office supplies",
        passage: "To: All Department Coordinators\nThe supply cabinet will be reorganized next week. Please send a list of items your department uses regularly by Thursday. The Facilities team will use the lists to create labeled sections and remove outdated materials.",
        question: "What will Facilities do with the department lists?",
        choices: ["Order new computers", "Create labeled sections", "Move the cabinet to another floor", "Train department coordinators"],
        answer: 1,
        summary: "選 B。Facilities 會使用清單建立有標籤的區域。",
        explanation: "What will they do? 定位 use the lists to create labeled sections，答案為同義簡化。",
        trap: "remove outdated materials 也是動作，但題目問清單的用途，首要目的在 create labeled sections。",
        vocabulary: makeVocabulary("outdated", "adj.", "/ˌaʊtˈdeɪtɪd/", "過時的；不再適用的", "out（超出）+ date（日期）+ -ed → 超過適用日期。", "The team removed outdated forms from the shared drive."),
      }),
    ],
    17: [
      makeQuestionSpec({
        type: "Part 5 · 被動語態",
        shortLabel: "Courier documents",
        question: "The documents ___ by courier before the office closed.",
        choices: ["sent", "were sent", "sending", "send"],
        answer: 1,
        summary: "選 B。documents 是被寄送，使用 were sent 的過去被動式。",
        explanation: "主詞 documents 是動作承受者，且 before the office closed 指過去時間，因此用 were + 過去分詞。",
        trap: "sent 單獨缺少 be 動詞，不能形成完整被動句。",
        vocabulary: makeVocabulary("courier", "n.", "/ˈkʊriər/", "快遞；快遞員", "courier 源自傳遞訊息的人 → 專門運送文件或包裹。", "A courier delivered the signed documents this morning."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 片語動詞",
        shortLabel: "Travel benefits",
        question: "Employees can ___ advantage of the discounted train tickets this month.",
        choices: ["take", "make", "give", "hold"],
        answer: 0,
        summary: "選 A。take advantage of 是「利用」。",
        explanation: "take advantage of + 名詞，表示善用某個機會或優惠。",
        trap: "make advantage 不是固定搭配；make 通常與 make use of 搭配。",
        vocabulary: makeVocabulary("discounted", "adj.", "/dɪˈskaʊntɪd/", "打折的；折扣後的", "discount（折扣）+ -ed → 已被降低價格的。", "The store offers discounted tickets to employees."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 校園公告",
        shortLabel: "Library hours",
        passage: "LIBRARY ANNOUNCEMENT\nDuring final-exam week, the library will remain open until midnight Monday through Thursday. It will close at 8 p.m. on Friday and will be closed all day Saturday for electrical maintenance. Students may return books through the outside drop box.",
        question: "When will the library close earlier than midnight?",
        choices: ["Monday", "Wednesday", "Thursday", "Friday"],
        answer: 3,
        summary: "選 D。週一到週四開到午夜，週五 8 p.m. 就關門。",
        explanation: "比較時間題要讀完整範圍 Monday through Thursday，再找例外 Friday。",
        trap: "Saturday 是整天關閉，不是「比午夜早關門」的開放日。",
        vocabulary: makeVocabulary("maintenance", "n.", "/ˈmeɪntənəns/", "維護；保養", "maintain（維持）+ -ance（名詞字尾）→ 讓設備維持正常的工作。", "The elevator will be closed for routine maintenance."),
      }),
    ],
    16: [
      makeQuestionSpec({
        type: "Part 5 · 未來式",
        shortLabel: "Budget announcement",
        question: "The budget committee ___ its decision at tomorrow's meeting.",
        choices: ["announced", "announces", "announcing", "will announce"],
        answer: 3,
        summary: "選 D。tomorrow's meeting 指未來，使用 will announce。",
        explanation: "will + 原形動詞表示將在明天宣布決定。",
        trap: "announces 是現在簡單式，通常描述習慣或固定時程，不是這裡的臨時未來動作。",
        vocabulary: makeVocabulary("committee", "n.", "/kəˈmɪti/", "委員會；小組", "commit（委託）+ -ee（接受者）→ 被委託處理某事的小組。", "The committee will review the proposal next week."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 介系詞片語",
        shortLabel: "Sales report",
        question: "According ___ the latest sales report, online orders increased by 12 percent.",
        choices: ["across", "despite", "to", "during"],
        answer: 2,
        summary: "選 C。according to 是「根據」。",
        explanation: "according to + 資料來源，latest sales report 是根據的內容。",
        trap: "according 不能和 across、during 等介系詞任意替換。",
        vocabulary: makeVocabulary("according", "prep.", "/əˈkɔːrdɪŋ/", "根據；依照", "accord（一致）+ -ing → 和某資訊一致。", "According to the report, customer satisfaction improved."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 旅行通知",
        shortLabel: "Airport shuttle",
        passage: "HOTEL UPDATE\nThe airport shuttle will depart from the hotel entrance every hour from 5 a.m. to 10 p.m. Guests must reserve a seat at the front desk at least thirty minutes before departure. The ride takes approximately twenty-five minutes.",
        question: "What must guests do before using the shuttle?",
        choices: ["Reserve a seat", "Pay the driver in cash", "Wait outside the airport", "Arrive twenty-five minutes early"],
        answer: 0,
        summary: "選 A。乘客必須在櫃檯預留座位。",
        explanation: "must reserve a seat at the front desk 是必要動作；twenty-five minutes 是車程，不是提前抵達時間。",
        trap: "at least thirty minutes before 是預約截止提前量，不是 ride takes 的車程。",
        vocabulary: makeVocabulary("depart", "v.", "/dɪˈpɑːrt/", "出發；離開", "de-（離開）+ part（分開）→ 從某地離開。", "The shuttle departs from the main entrance every hour."),
      }),
    ],
    15: [
      makeQuestionSpec({
        type: "Part 5 · 形容詞",
        shortLabel: "Equipment care",
        question: "The equipment requires ___ maintenance to operate safely.",
        choices: ["regulate", "regularly", "regular", "regulation"],
        answer: 2,
        summary: "選 C。regular 是形容詞，修飾名詞 maintenance。",
        explanation: "requires 後面是名詞 maintenance，空格要放形容詞 regular 表示定期的。",
        trap: "regularly 是副詞，不能直接修飾 maintenance 這個名詞。",
        vocabulary: makeVocabulary("regular", "adj.", "/ˈreɡjələr/", "定期的；規律的", "reg（規則）+ -ular（相關的）→ 按規則反覆發生。", "Regular maintenance can prevent expensive repairs."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 動詞搭配",
        shortLabel: "Project deadline",
        question: "The design team must ___ the deadline for the product catalog.",
        choices: ["reach", "meet", "do", "arrive"],
        answer: 1,
        summary: "選 B。meet a deadline 是「達成期限」。",
        explanation: "meet 可搭配 deadline、target、requirement；意思是按時達成。",
        trap: "reach 可搭配 an agreement 或 a destination，但 TOEIC 常說 meet a deadline。",
        vocabulary: makeVocabulary("deadline", "n.", "/ˈdedlaɪn/", "截止期限", "dead（固定、不可再延）+ line（線）→ 不能越過的最後界線。", "The team met the deadline despite the technical problem."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 活動通知",
        shortLabel: "Product demonstration",
        passage: "PRODUCT DEMONSTRATION\nA demonstration of the new office printer will be held in Training Room A on March 14. The session will cover wireless printing and document scanning. Attendees may submit questions in advance through the registration form.",
        question: "What will the demonstration cover?",
        choices: ["Wireless printing and scanning", "Office furniture selection", "Printer delivery schedules", "Registration fee policies"],
        answer: 0,
        summary: "選 A。公告明確列出 wireless printing 和 document scanning。",
        explanation: "what will it cover 題直接尋找 cover 後面的兩個主題即可。",
        trap: "registration form 是提交問題的管道，不是示範主題。",
        vocabulary: makeVocabulary("demonstration", "n.", "/ˌdemənˈstreɪʃən/", "示範；展示", "de-（向下、清楚）+ monstr（展示）+ -ation → 把功能展示給人看。", "The demonstration showed how to scan a document."),
      }),
    ],
    14: [
      makeQuestionSpec({
        type: "Part 5 · 條件句",
        shortLabel: "Outdoor event",
        question: "If the weather ___, the outdoor event will move inside.",
        choices: ["worsens", "worsening", "worsened", "worsen"],
        answer: 0,
        summary: "選 A。第一類條件句 if 子句使用現在式，主句才用 will。",
        explanation: "If the weather worsens, ... 表示未來可能發生的條件，weather 是單數所以動詞加 s。",
        trap: "不要在 if 子句中使用 will worsens；條件子句通常不用 will。",
        vocabulary: makeVocabulary("worsen", "v.", "/ˈwɜːrsən/", "惡化；變糟", "worse（更糟）+ -en（使成為）→ 變得更糟。", "Traffic conditions may worsen after the concert."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 固定搭配",
        shortLabel: "Contract terms",
        question: "All purchases are ___ to the terms listed on the order form.",
        choices: ["subject", "subjected", "subjecting", "subjects"],
        answer: 0,
        summary: "選 A。be subject to 表示「受……約束」。",
        explanation: "are subject to + 名詞，表示購買行為受到訂單表格所列條款約束。",
        trap: "subjected 通常出現在 be subjected to，語氣是被迫承受，不是此處的固定規範說法。",
        vocabulary: makeVocabulary("subject", "adj.", "/ˈsʌbdʒɪkt/", "受約束的；以……為條件的", "sub-（在下）+ ject（投、放）→ 被放在規則之下。", "Prices are subject to change without notice."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 公司活動",
        shortLabel: "Charity walk",
        passage: "STAFF WELLNESS\nThe company charity walk will begin at 8 a.m. on Saturday at Riverside Park. Participants should wear comfortable shoes and bring a water bottle. The route is five kilometers long, and a light breakfast will be served at the finish line.",
        question: "What will participants receive at the finish line?",
        choices: ["A pair of shoes", "A route map", "A light breakfast", "A charity receipt"],
        answer: 2,
        summary: "選 C。終點會提供 light breakfast。",
        explanation: "細節題定位 at the finish line，後面接 a light breakfast，直接作答即可。",
        trap: "water bottle 是參加者要自備的物品，不是公司提供的。",
        vocabulary: makeVocabulary("participant", "n.", "/pɑːrˈtɪsəpənt/", "參加者", "part（部分）+ cip（拿、抓）+ -ant → 投入一部分的人。", "Each participant will receive a numbered badge."),
      }),
    ],
    13: [
      makeQuestionSpec({
        type: "Part 5 · 過去式",
        shortLabel: "Reception service",
        question: "The receptionist ___ every visitor with a printed map of the building.",
        choices: ["greet", "greeted", "greeting", "greets"],
        answer: 1,
        summary: "選 B。句子描述已完成的接待動作，使用過去式 greeted。",
        explanation: "receptionist 是單數，但在過去式中 greet 不因人稱改變，只加 -ed。",
        trap: "greets 是現在式，若句子沒有現在習慣的語境，不能只因主詞單數就選它。",
        vocabulary: makeVocabulary("greet", "v.", "/ɡriːt/", "問候；迎接", "greet 是直接表示友善迎接的動詞。", "The receptionist greeted the guests at the entrance."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 祈使句",
        shortLabel: "Inventory count",
        question: "Please ___ track of the items removed from the storage room.",
        choices: ["hold", "keeping", "keep", "kept"],
        answer: 2,
        summary: "選 C。Please 後面接原形動詞，keep track of 是追蹤記錄。",
        explanation: "祈使句 Please keep... 使用原形；keep track of + 名詞表示持續掌握數量或狀態。",
        trap: "keeping 不能直接放在 Please 後面形成祈使句。",
        vocabulary: makeVocabulary("inventory", "n.", "/ˈɪnvəntɔːri/", "庫存；清單", "invent（發現、列出）+ -ory（相關的）→ 列出的物品清單。", "The store checks its inventory every Friday."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 服務通知",
        shortLabel: "Fitness center hours",
        passage: "MEMBER NOTICE\nThe fitness center will open one hour later than usual on Monday because of staff training. Members may use the swimming pool from 6 a.m., but the weight room will not open until 8 a.m. Normal hours will resume on Tuesday.",
        question: "Which facility will be available at 6 a.m. on Monday?",
        choices: ["The swimming pool", "The weight room", "The front desk", "The training room"],
        answer: 0,
        summary: "選 A。公告說 members may use the swimming pool from 6 a.m.。",
        explanation: "時間與設施配對題要注意 but 後的對比：weight room 8 a.m. 才開，6 a.m. 可用的是 swimming pool。",
        trap: "fitness center 是整體名稱，題目問的是其中哪個設施。",
        vocabulary: makeVocabulary("resume", "v.", "/rɪˈzuːm/", "恢復；重新開始", "re-（再）+ sum（拿、取）→ 把中斷的事情再接回來。", "Normal service will resume on Tuesday morning."),
      }),
    ],
    12: [
      makeQuestionSpec({
        type: "Part 5 · 被動語態",
        shortLabel: "Training delay",
        question: "The training session was ___ because the instructor was ill.",
        choices: ["postpone", "postponing", "postponed", "postponement"],
        answer: 2,
        summary: "選 C。session 是被延期，使用 was postponed。",
        explanation: "was + 過去分詞形成過去被動式；postponed 表示課程被延後。",
        trap: "postponement 是名詞，不能放在 was 後面當被動動詞。",
        vocabulary: makeVocabulary("postpone", "v.", "/poʊˈspoʊn/", "延期；延後", "post-（之後）+ pone（放置）→ 把事情放到之後。", "The meeting was postponed until next week."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 片語",
        shortLabel: "Advance notice",
        question: "Please notify the hotel ___ if your arrival time changes.",
        choices: ["at the end", "in advance", "by accident", "on purpose"],
        answer: 1,
        summary: "選 B。in advance 表示事先；提前。",
        explanation: "notify ... in advance 是通知對方在事情發生前先知道，符合 arrival time changes 的情境。",
        trap: "on purpose 是故意地，與提前通知無關。",
        vocabulary: makeVocabulary("notify", "v.", "/ˈnoʊtɪfaɪ/", "通知；告知", "note（注意、筆記）+ -ify（使成為）→ 使對方注意到消息。", "Please notify us of any changes to your reservation."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 電子郵件",
        shortLabel: "Equipment loan",
        passage: "To: Marketing Staff\nThe tablet computers reserved for next week's trade show are now available for pickup from the IT desk. Each employee may borrow one tablet and one charger. Please sign the equipment form when collecting the items and return everything by Friday, May 24.",
        question: "What must employees do when picking up the equipment?",
        choices: ["Pay a rental fee", "Sign a form", "Reserve a second charger", "Return it immediately"],
        answer: 1,
        summary: "選 B。領取設備時必須 sign the equipment form。",
        explanation: "when collecting the items 後面的祈使內容是 sign the equipment form，直接對應。",
        trap: "return everything by Friday 是歸還期限，不是取件當下要做的事。",
        vocabulary: makeVocabulary("borrow", "v.", "/ˈbɑːroʊ/", "借用", "borrow 表示暫時向別人拿來使用；和 lend（借出）方向相反。", "Employees may borrow a tablet for the trade show."),
      }),
    ],
    11: [
      makeQuestionSpec({
        type: "Part 5 · 主詞一致",
        shortLabel: "Seat availability",
        question: "A list of available seats ___ posted beside the registration desk.",
        choices: ["was", "were", "be", "being"],
        answer: 0,
        summary: "選 A。主詞核心是單數 A list，所以使用 was posted。",
        explanation: "of available seats 是介系詞片語，不改變主詞 list 的單複數；was posted 是單數被動。",
        trap: "不要被 seats 複數迷惑；真正的主詞是 list。",
        vocabulary: makeVocabulary("available", "adj.", "/əˈveɪləbəl/", "可取得的；有空的", "a-（朝向）+ vail（價值）+ -able → 可以取得或使用的。", "A list of available rooms is posted online."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 片語動詞",
        shortLabel: "Application form",
        question: "Applicants should ___ out the form in black ink.",
        choices: ["fill", "filled", "filling", "fills"],
        answer: 0,
        summary: "選 A。should 後面接原形，fill out 是填寫。",
        explanation: "should fill out 是助動詞加原形動詞；fill out the form 是常見 TOEIC 表單搭配。",
        trap: "filled 是過去式，不能放在 should 後面。",
        vocabulary: makeVocabulary("applicant", "n.", "/ˈæplɪkənt/", "申請人", "apply（申請）+ -ant（人）→ 提出申請的人。", "Each applicant must provide a current résumé."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 活動報名",
        shortLabel: "Seminar registration",
        passage: "SEMINAR INFORMATION\nThe customer-service seminar is free for employees, but advance registration is required. Registration will close when the room reaches its capacity of forty participants. The seminar will include a role-playing exercise and a question-and-answer session.",
        question: "When will registration close?",
        choices: ["After the role-playing exercise", "At the end of the workday", "When forty people register", "One week before the seminar"],
        answer: 2,
        summary: "選 C。當報名人數達到 40 人的容量時停止報名。",
        explanation: "when 引導條件，room reaches its capacity of forty participants 是明確截止條件。",
        trap: "free for employees 說明費用，不是報名截止時間。",
        vocabulary: makeVocabulary("capacity", "n.", "/kəˈpæsəti/", "容量；最大容納人數", "cap（頭、上限）+ -acity（狀態）→ 能容納的上限。", "The room has a seating capacity of forty."),
      }),
    ],
    10: [
      makeQuestionSpec({
        type: "Part 5 · 詞性與比較",
        shortLabel: "Service efficiency",
        question: "The new software allows the factory to operate ___ than before.",
        choices: ["efficient", "more efficiently", "efficiency", "efficiently"],
        answer: 1,
        summary: "選 B。than before 需要比較級副詞 more efficiently。",
        explanation: "operate 是動詞，需要副詞修飾；more efficiently 表示比以前更有效率地運作。",
        trap: "efficient 是形容詞，不能直接修飾 operate。",
        vocabulary: makeVocabulary("efficiently", "adv.", "/ɪˈfɪʃəntli/", "有效率地", "effect（效果）+ -ive + -ly → 以有效果的方式進行。", "The team completed the project efficiently."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 固定搭配",
        shortLabel: "Department duties",
        question: "The facilities manager is responsible ___ maintaining the office elevators.",
        choices: ["to", "with", "for", "on"],
        answer: 2,
        summary: "選 C。be responsible for 是負責某事。",
        explanation: "responsible for 後面接名詞或 V-ing，maintaining 是維護工作的內容。",
        trap: "responsible to 通常表示對某人負責，不是對某項工作負責。",
        vocabulary: makeVocabulary("facility", "n.", "/fəˈsɪləti/", "設施；場所", "fac（做、造）+ -ility（能力或狀態）→ 可供使用的場所或設備。", "The facility manager checked the building's safety systems."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 客戶信件",
        shortLabel: "Warranty claim",
        passage: "To: Customer Support\nI purchased the Luma printer in March, and it has stopped printing in color. The troubleshooting guide did not solve the problem. I have attached a copy of my receipt and would like to know whether the printer can be repaired under warranty.",
        question: "Why is the customer contacting support?",
        choices: ["To request a warranty repair", "To order a color cartridge", "To ask for a copy of a receipt", "To report a late delivery"],
        answer: 0,
        summary: "選 A。客戶想確認印表機能否在保固內維修。",
        explanation: "why is the customer contacting 題，最後一句 would like to know whether... under warranty 是目的。",
        trap: "receipt 已經附上，不是客戶想索取的文件。",
        vocabulary: makeVocabulary("warranty", "n.", "/ˈwɔːrənti/", "保固；保證", "warrant（保證）+ -y（名詞字尾）→ 對產品品質的保證期間。", "The printer is covered by a two-year warranty."),
      }),
    ],
    9: [
      makeQuestionSpec({
        type: "Part 5 · 截止期限",
        shortLabel: "Application deadline",
        question: "All applications must be received ___ Friday afternoon.",
        choices: ["by", "during", "until", "since"],
        answer: 0,
        summary: "選 A。by + 時間表示不晚於該時間。",
        explanation: "must be received by Friday afternoon 表示申請最晚週五下午前送達。",
        trap: "until 通常表示動作持續到某時間，不適合被動的截止期限。",
        vocabulary: makeVocabulary("application", "n.", "/ˌæplɪˈkeɪʃən/", "申請；申請表", "apply（申請）+ -ation（名詞字尾）→ 正式提出的申請。", "The application must include two references."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 搭配辨識",
        shortLabel: "Order placement",
        question: "Customers may ___ an order through the company's mobile app.",
        choices: ["submit", "place", "do", "take"],
        answer: 1,
        summary: "選 B。place an order 是下訂單。",
        explanation: "place an order 是商務與購物情境的固定搭配，through the app 說明下單管道。",
        trap: "submit 可搭配 application 或 form，但 TOEIC 通常說 place an order。",
        vocabulary: makeVocabulary("place", "v.", "/pleɪs/", "放置；下（訂單）", "place 的核心概念是把東西放到指定位置，也可把訂單放入系統。", "You can place an order online at any time."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 旅館通知",
        shortLabel: "Room service update",
        passage: "GUEST NOTICE\nRoom service will be available from 6 a.m. to 10 p.m. beginning June 1. A late-night menu will no longer be offered. Guests who need assistance after 10 p.m. should contact the front desk, which remains open twenty-four hours.",
        question: "Which service will no longer be available?",
        choices: ["Breakfast room service", "The front desk", "The late-night menu", "Assistance after 10 p.m."],
        answer: 2,
        summary: "選 C。通知明說 late-night menu will no longer be offered。",
        explanation: "not available 題要留意 no longer，直接找被取消的服務。",
        trap: "front desk 仍 24 小時營業，不能選 D；after 10 p.m. 仍可獲得櫃檯協助。",
        vocabulary: makeVocabulary("assistance", "n.", "/əˈsɪstəns/", "協助；援助", "assist（幫助）+ -ance（名詞字尾）→ 提供幫助的行為。", "Please contact the front desk if you need assistance."),
      }),
    ],
    8: [
      makeQuestionSpec({
        type: "Part 5 · 副詞比較",
        shortLabel: "Factory operations",
        question: "The factory is operating ___ than usual during the holiday season.",
        choices: ["efficient", "more efficiently", "efficiency", "efficiently"],
        answer: 1,
        summary: "選 B。than usual 需要比較級副詞 more efficiently。",
        explanation: "operating 是動詞，需用副詞修飾；more efficiently 表示比平常更有效率。",
        trap: "efficiently 沒有比較意味，只有 more efficiently 才和 than usual 呼應。",
        vocabulary: makeVocabulary("operate", "v.", "/ˈɑːpəreɪt/", "運作；操作", "op（工作）+ erate（做）→ 使機器或組織運轉。", "The machine operates more efficiently after maintenance."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 形容詞搭配",
        shortLabel: "Job responsibilities",
        question: "Mr. Green is responsible ___ updating the employee handbook.",
        choices: ["to", "with", "for", "at"],
        answer: 2,
        summary: "選 C。responsible for + V-ing 表示負責做某事。",
        explanation: "updating 是動名詞，搭配 responsible for；整句說明 Mr. Green 的工作職責。",
        trap: "responsible to 後面多接人，表示對誰負責，不是更新工作的搭配。",
        vocabulary: makeVocabulary("handbook", "n.", "/ˈhændbʊk/", "手冊；指南", "hand（手邊）+ book（書）→ 放在手邊查閱的書。", "The employee handbook explains the vacation policy."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 公司通知",
        shortLabel: "Office relocation",
        passage: "RELOCATION NOTICE\nThe accounting department will move to the third floor on April 3. Staff members should pack personal items by the end of the day on April 2. The department's phone numbers and email addresses will remain unchanged.",
        question: "Where will the accounting department be located after April 3?",
        choices: ["On the first floor", "On the third floor", "In a new building", "In the customer-service area"],
        answer: 1,
        summary: "選 B。第一句說 accounting department 將搬到 third floor。",
        explanation: "where 題直接尋找 will move to 後面的地點。",
        trap: "phone numbers and email addresses 不變，這是聯絡資訊，不是地點。",
        vocabulary: makeVocabulary("relocate", "v.", "/ˌriːloʊˈkeɪt/", "搬遷；重新安置", "re-（再）+ locate（定位）→ 把位置重新安排。", "The company will relocate its headquarters next year."),
      }),
    ],
    7: [
      makeQuestionSpec({
        type: "Part 5 · 形容詞",
        shortLabel: "Brochure information",
        question: "The brochure provides ___ information about local transportation.",
        choices: ["useful", "usefully", "use", "usefulness"],
        answer: 0,
        summary: "選 A。useful 是形容詞，修飾名詞 information。",
        explanation: "provides 後面是名詞 information，前面需要形容詞描述資訊的用途。",
        trap: "usefully 是副詞，不能直接修飾名詞 information。",
        vocabulary: makeVocabulary("brochure", "n.", "/broʊˈʃʊr/", "小冊子；宣傳冊", "brochure 是旅遊、活動或產品資訊的小型印刷品。", "The hotel brochure lists nearby restaurants."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 數量片語",
        shortLabel: "Product selection",
        question: "The online store offers a wide ___ of office supplies.",
        choices: ["amount", "number", "range", "quantity"],
        answer: 2,
        summary: "選 C。a wide range of 表示種類廣泛。",
        explanation: "range 指一系列不同種類的選擇，適合 office supplies 的產品範圍。",
        trap: "a wide number of 不自然；number 通常搭配可數名詞數量。",
        vocabulary: makeVocabulary("range", "n.", "/reɪndʒ/", "範圍；系列", "range 是從一端延伸到另一端的範圍，也可指產品系列。", "The store carries a wide range of stationery."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 服務公告",
        shortLabel: "Museum membership",
        passage: "MEMBERSHIP NEWS\nMuseum members may bring one guest free of charge on the first Sunday of each month. Members must show their membership card at the entrance. The guest benefit does not apply to special exhibitions, which require a separate ticket.",
        question: "What is required to use the guest benefit?",
        choices: ["A membership card", "A special-exhibition ticket", "A Sunday reservation", "A payment receipt"],
        answer: 0,
        summary: "選 A。入口處必須出示 membership card。",
        explanation: "required to use benefit 題，找 must show 後面的文件即可。",
        trap: "special exhibitions 是排除適用範圍，不是使用一般 guest benefit 的必要文件。",
        vocabulary: makeVocabulary("benefit", "n.", "/ˈbenɪfɪt/", "福利；好處", "bene（好）+ fit（做）→ 帶來好結果的事物。", "Free admission is one benefit of museum membership."),
      }),
    ],
    6: [
      makeQuestionSpec({
        type: "Part 5 · 使役結構",
        shortLabel: "Cost reduction",
        question: "The new schedule is expected to ___ transportation costs.",
        choices: ["low", "lower", "lowering", "lowered"],
        answer: 1,
        summary: "選 B。be expected to 後面接原形 lower。",
        explanation: "to lower 是不定詞，表示預期會降低成本；transportation costs 是被降低的對象。",
        trap: "lowered 是過去分詞，不能接在 to 後面。",
        vocabulary: makeVocabulary("transportation", "n.", "/ˌtrænspərˈteɪʃən/", "運輸；交通", "transport（搬運）+ -ation（名詞字尾）→ 把人或貨物送到別處。", "The company covers transportation costs for business trips."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 動名詞片語",
        shortLabel: "Client meeting",
        question: "We look forward to ___ you at the regional sales meeting.",
        choices: ["meet", "met", "meeting", "meets"],
        answer: 2,
        summary: "選 C。look forward to 的 to 是介系詞，後面接 V-ing。",
        explanation: "look forward to meeting you 是期待見面的固定用法；此處 to 不是不定詞符號。",
        trap: "不能因為看到 to 就選 meet；先辨認 look forward to 固定片語。",
        vocabulary: makeVocabulary("regional", "adj.", "/ˈriːdʒənəl/", "地區的；區域性的", "region（區域）+ -al（形容詞字尾）→ 和某個區域相關。", "The regional sales meeting will be held in Dallas."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 行程信件",
        shortLabel: "Train reservation",
        passage: "TRAVEL CONFIRMATION\nYour train to Boston departs at 9:20 a.m. from Platform 4. Please arrive at the station at least twenty minutes early. The ticket counter opens at 7 a.m., and your reserved seat is in car 6.",
        question: "When should the traveler arrive at the station?",
        choices: ["At 7 a.m.", "At 9 a.m.", "At 9:20 a.m.", "At least twenty minutes before departure"],
        answer: 3,
        summary: "選 D。旅客應在出發前至少 20 分鐘抵達。",
        explanation: "should arrive at least twenty minutes early 是明確建議；9:20 是發車時間。",
        trap: "ticket counter opens at 7 a.m. 不等於旅客必須 7 點到站。",
        vocabulary: makeVocabulary("departure", "n.", "/dɪˈpɑːrtʃər/", "出發；離開", "depart（出發）+ -ure（名詞字尾）→ 離開的時間或行為。", "Passengers should be at the platform before departure."),
      }),
    ],
    5: [
      makeQuestionSpec({
        type: "Part 5 · 建議句型",
        shortLabel: "Meeting schedule",
        question: "The director suggested ___ the meeting until the report is complete.",
        choices: ["postpone", "postponing", "postponed", "postponement"],
        answer: 1,
        summary: "選 B。suggest 後面可接 V-ing，使用 postponing。",
        explanation: "suggest + V-ing 表示建議做某事；until the report is complete 說明延後的原因。",
        trap: "suggest to postpone 在一般 TOEIC 句型中不如 suggest postponing 自然。",
        vocabulary: makeVocabulary("suggest", "v.", "/səˈdʒest/", "建議；暗示", "suggest 源自「帶到下面」的概念，把想法帶給對方考慮。", "She suggested taking the earlier train."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 片語",
        shortLabel: "Policy compliance",
        question: "All procedures must be completed in accordance ___ company policy.",
        choices: ["with", "to", "for", "on"],
        answer: 0,
        summary: "選 A。in accordance with 是依照、符合。",
        explanation: "accordance with + 規則或政策，表示按照公司政策完成程序。",
        trap: "accordance to 不是標準固定搭配。",
        vocabulary: makeVocabulary("accordance", "n.", "/əˈkɔːrdəns/", "一致；符合", "accord（一致）+ -ance（名詞字尾）→ 和規則保持一致。", "The work was completed in accordance with the contract."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 內部通知",
        shortLabel: "Printer replacement",
        passage: "IT NOTICE\nThe third-floor printer will be replaced on Tuesday morning. Staff members should save important print jobs before 9 a.m. The replacement printer will use the same network name, but its paper tray will be located on the left side.",
        question: "What should staff members do before 9 a.m.?",
        choices: ["Save important print jobs", "Change the network name", "Move the paper tray", "Order replacement paper"],
        answer: 0,
        summary: "選 A。公告要求員工在 9 點前儲存重要列印工作。",
        explanation: "should 後面的動作 save important print jobs 是題目問的 before 9 a.m. 行動。",
        trap: "same network name 表示不需更改設定；paper tray 位置也不需要員工移動。",
        vocabulary: makeVocabulary("replace", "v.", "/rɪˈpleɪs/", "更換；取代", "re-（再）+ place（放置）→ 把新的東西放到原本的位置。", "The company will replace the old printer next week."),
      }),
    ],
    4: [
      makeQuestionSpec({
        type: "Part 5 · 被動與形容詞",
        shortLabel: "Window security",
        question: "Please make sure the windows ___ before leaving the office.",
        choices: ["lock", "locking", "locked", "are locked"],
        answer: 3,
        summary: "選 D。windows 是被鎖上的，使用 are locked。",
        explanation: "make sure + 子句；windows 是複數主詞，are locked 是現在被動狀態。",
        trap: "locked 單獨不能當完整子句的謂語，需要 be 動詞。",
        vocabulary: makeVocabulary("secure", "adj.", "/sɪˈkjʊr/", "安全的；穩固的", "se（沒有）+ cure（照顧）→ 受到妥善保護而安全。", "Please secure all files before closing the office."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 使役搭配",
        shortLabel: "Project updates",
        question: "The project leader promised to keep the client ___ about any schedule changes.",
        choices: ["inform", "informed", "informing", "information"],
        answer: 1,
        summary: "選 B。keep someone informed 是讓某人持續掌握資訊。",
        explanation: "keep + 受詞 + 過去分詞表示讓某人維持某種狀態，informed 是被告知的狀態。",
        trap: "keep the client inform 缺少過去分詞；information 是名詞。",
        vocabulary: makeVocabulary("inform", "v.", "/ɪnˈfɔːrm/", "通知；告知", "in-（進入）+ form（形狀、形式）→ 把資訊放進對方的理解中。", "Please keep us informed about any delivery changes."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 旅館電子郵件",
        shortLabel: "Room request",
        passage: "To: Harbor View Hotel\nI will arrive late on Thursday because my flight lands at 10:45 p.m. Could you please keep my reservation active and arrange a taxi from the airport? I do not need breakfast, but I would appreciate a quiet room away from the elevator.",
        question: "What does the guest request?",
        choices: ["A taxi and a quiet room", "A breakfast reservation", "A flight change", "A room near the elevator"],
        answer: 0,
        summary: "選 A。客人要求安排機場計程車及遠離電梯的安靜房間。",
        explanation: "request 題要整理 could you please 與 would appreciate 後的兩項需求。",
        trap: "客人明確說 do not need breakfast，不能選 B。",
        vocabulary: makeVocabulary("arrange", "v.", "/əˈreɪndʒ/", "安排；準備", "range（排列）前加 a- → 把事情排列妥當。", "The hotel arranged a taxi for the guest."),
      }),
    ],
    3: [
      makeQuestionSpec({
        type: "Part 5 · 數量詞",
        shortLabel: "Report revisions",
        question: "The updated schedule contains ___ changes from the previous version.",
        choices: ["several", "much", "a little", "every"],
        answer: 0,
        summary: "選 A。changes 是可數複數，several 表示數個。",
        explanation: "several + 可數複數名詞；much 修飾不可數名詞，a little 也不能修飾 changes。",
        trap: "不要只看 updated 就選 every；every 後面要接單數可數名詞。",
        vocabulary: makeVocabulary("revision", "n.", "/rɪˈvɪʒən/", "修訂；修改版本", "re-（再）+ vis（看）+ -ion → 再看一次並修改。", "The editor made several revisions to the report."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 形容詞片語",
        shortLabel: "Technical ability",
        question: "The new assistant is capable of ___ complex spreadsheets.",
        choices: ["solve", "solving", "solved", "solution"],
        answer: 1,
        summary: "選 B。be capable of 後面接名詞或 V-ing，使用 solving。",
        explanation: "of 是介系詞，後面接動名詞 solving；capable of 表示有能力做某事。",
        trap: "to solve 是另一種結構，不能放在 capable of 後面。",
        vocabulary: makeVocabulary("capable", "adj.", "/ˈkeɪpəbəl/", "有能力的", "cap（頭、能力）+ -able（能夠）→ 能夠做到的。", "She is capable of handling several projects at once."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 客戶服務",
        shortLabel: "Return policy",
        passage: "RETURN POLICY\nUnused items may be returned within thirty days with an original receipt. Items purchased during clearance sales cannot be returned. Customers who received a damaged item should contact Customer Care within three business days to request a replacement.",
        question: "What should customers do if an item arrives damaged?",
        choices: ["Contact Customer Care within three business days", "Return it during a clearance sale", "Wait thirty days before calling", "Provide a replacement receipt"],
        answer: 0,
        summary: "選 A。損壞品的顧客需在三個工作日內聯絡 Customer Care。",
        explanation: "if an item arrives damaged 對應 should contact Customer Care within three business days。",
        trap: "thirty days 是一般未使用商品的退貨期限，不是損壞品的聯絡期限。",
        vocabulary: makeVocabulary("replacement", "n.", "/rɪˈpleɪsmənt/", "替換品；更換", "replace（取代）+ -ment（名詞字尾）→ 用新物品取代原物品。", "The store sent a replacement for the damaged item."),
      }),
    ],
    2: [
      makeQuestionSpec({
        type: "Part 5 · 主詞與時態",
        shortLabel: "Refund request",
        question: "The client asked whether the service fee ___ refundable.",
        choices: ["is", "be", "was", "being"],
        answer: 2,
        summary: "選 C。asked 是過去式，間接問句通常將 is 回溯為 was。",
        explanation: "whether the fee was refundable 是間接問句；fee 單數搭配 was，refundable 是形容詞。",
        trap: "be 不能直接作為 whether 子句的謂語；is 可能在現在語境使用，但此題配合 asked 採時態回溯。",
        vocabulary: makeVocabulary("refundable", "adj.", "/rɪˈfʌndəbəl/", "可退款的", "refund（退還）+ -able（能夠）→ 可以被退回款項的。", "The deposit is refundable if the reservation is canceled early."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 連接詞",
        shortLabel: "Service response",
        question: "Please call the service center ___ you receive the replacement part.",
        choices: ["during", "despite", "among", "as soon as"],
        answer: 3,
        summary: "選 D。as soon as 表示一……就……，符合收到零件後立即聯絡。",
        explanation: "you receive the replacement part 是完整子句，as soon as 可引導時間副詞子句。",
        trap: "during 後面要接名詞，不能直接接完整子句 you receive。",
        vocabulary: makeVocabulary("replacement", "n.", "/rɪˈpleɪsmənt/", "替換品；更換", "replace（取代）+ -ment（名詞字尾）→ 用新物品取代原物品。", "The replacement part arrived this morning."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 會議邀請",
        shortLabel: "Client presentation",
        passage: "MEETING INVITATION\nThe client presentation is scheduled for Tuesday at 3 p.m. in Conference Room 2. The design team will present the new packaging, and the sales team will discuss pricing. Please send any last-minute changes to the agenda by Monday noon.",
        question: "Who will discuss pricing?",
        choices: ["The client", "The design team", "The sales team", "The reception team"],
        answer: 2,
        summary: "選 C。sales team 將討論 pricing。",
        explanation: "who 題直接找 discuss pricing 的主詞，句中明確寫 the sales team。",
        trap: "design team 负责 presentation 中的 packaging，不是 pricing。",
        vocabulary: makeVocabulary("pricing", "n.", "/ˈpraɪsɪŋ/", "定價；價格策略", "price（價格）+ -ing（活動）→ 設定價格的工作。", "The sales team prepared a new pricing proposal."),
      }),
    ],
    1: [
      makeQuestionSpec({
        type: "Part 5 · 副詞",
        shortLabel: "Sales trend",
        question: "Online sales have ___ increased since the new website launched.",
        choices: ["steadily", "steady", "steadiness", "steadied"],
        answer: 0,
        summary: "選 A。副詞 steadily 修飾 increased，表示穩定增加。",
        explanation: "have increased 是動詞片語，需要副詞描述增加方式；steadily 表示持續而穩定地。",
        trap: "steady 是形容詞，通常修飾名詞，不直接修飾 increased。",
        vocabulary: makeVocabulary("steadily", "adv.", "/ˈstedɪli/", "穩定地；持續地", "steady（穩定的）+ -ly（副詞字尾）→ 以穩定方式進行。", "The number of inquiries has steadily increased."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 時間片語",
        shortLabel: "Train arrival",
        question: "The express train arrived ___ time despite the heavy rain.",
        choices: ["in", "on", "by", "at"],
        answer: 1,
        summary: "選 B。on time 表示準時。",
        explanation: "on time 是準時抵達；in time 則是及時來得及，語意不同。",
        trap: "by time 通常需要搭配 by the time + 子句，不是「準時」的固定說法。",
        vocabulary: makeVocabulary("despite", "prep.", "/dɪˈspaɪt/", "儘管；即使", "de-（離開）+ spite（蔑視）→ 不受不利因素影響。", "Despite the delay, the package arrived on time."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 活動公告",
        shortLabel: "Employee survey",
        passage: "EMPLOYEE SURVEY\nThe annual workplace survey is available online through May 31. It takes approximately ten minutes to complete. Employees may respond anonymously, and the Human Resources team will publish a summary of the results in July.",
        question: "How long does the survey take to complete?",
        choices: ["About ten minutes", "Until July", "One month", "Thirty-one questions"],
        answer: 0,
        summary: "選 A。公告說完成問卷約需 ten minutes。",
        explanation: "how long 題要判斷問的是完成所需時間，不是開放到何時；takes approximately ten minutes 是關鍵。",
        trap: "May 31 是填寫截止日，July 是結果發布月份。",
        vocabulary: makeVocabulary("anonymous", "adv./adj.", "/əˈnɑːnɪməs/", "匿名的；不具名的", "an-（沒有）+ onym（名字）+ -ous → 沒有名字的。", "Employees may submit anonymous feedback through the survey."),
      }),
    ],
    0: [
      makeQuestionSpec({
        type: "Part 5 · 祈使句",
        shortLabel: "Exam identification",
        question: "Please ___ your identification and admission form before entering the test room.",
        choices: ["presented", "presenting", "present", "presentation"],
        answer: 2,
        summary: "選 C。Please 後面接原形動詞 present。",
        explanation: "present your identification 是出示證件；Please present... 是考場指示的祈使句。",
        trap: "presentation 是名詞，presented 是過去式或過去分詞，兩者都不能放在 Please 後面。",
        vocabulary: makeVocabulary("present", "v.", "/prɪˈzent/", "出示；提出", "present（在前面）→ 把文件拿到對方面前。", "Please present your passport at the counter."),
      }),
      makeQuestionSpec({
        type: "Part 5 · 固定搭配",
        shortLabel: "Test instructions",
        question: "All candidates must ___ the instructions carefully before starting.",
        choices: ["follow", "following", "followed", "follows"],
        answer: 0,
        summary: "選 A。must 後面接原形 follow，follow instructions 是遵循指示。",
        explanation: "must follow 是助動詞加原形；carefully 修飾遵循指示的動作。",
        trap: "must 後面不能接 following 或 follows。",
        vocabulary: makeVocabulary("candidate", "n.", "/ˈkændɪdeɪt/", "候選人；應試者", "cand（白、發光）+ -idate（人）→ 原本指穿白衣、純潔的人，現指候選者。", "Each candidate must bring a valid identification card."),
      }),
      makeQuestionSpec({
        type: "Part 7 · 考場通知",
        shortLabel: "Test-day notice",
        passage: "TEST-DAY NOTICE\nPlease arrive at the testing center by 8:15 a.m. The doors will close at 8:30, and late arrivals may not be admitted. Bring a valid photo ID and two pencils. Water bottles and electronic devices must remain outside the testing room.",
        question: "What is the purpose of the notice?",
        choices: ["To announce a new testing center", "To explain test-day requirements", "To sell admission tickets", "To report a schedule change"],
        answer: 1,
        summary: "選 B。通知說明抵達時間、必帶物品與禁止帶入的物品，是考試日規定。",
        explanation: "purpose 題要統整整篇內容；多個 must、arrive、doors close 的指示都指向 test-day requirements。",
        trap: "8:15 和 8:30 是通知中的時間細節，不是整篇通知的目的。",
        vocabulary: makeVocabulary("admit", "v.", "/ədˈmɪt/", "准許進入；承認", "ad-（朝向）+ mit（送）→ 讓人進入某個地方。", "Late arrivals may not be admitted to the examination room."),
      }),
    ],
  };

  function relabelQuestionSet(questions, day) {
    return questions.map((question, index) => ({ ...question, id: `d${day}-q${index + 1}` }));
  }

  const legacyDailySets = {
    28: questionSets[0],
    29: questionSets[1],
    30: questionSets[2],
    31: questionSets[3],
  };

  const dailyQuestionSets = Array.from({ length: 32 }, (_, day) => {
    if (legacyDailySets[day]) return relabelQuestionSet(legacyDailySets[day], day);
    return buildDailySet(day, generatedQuestionPlans[day]);
  });

  const quickReviewWords = [
    {
      word: "allocate",
      pos: "v.",
      meaning: "分配；撥出",
      pronunciation: "/ˈæləkeɪt/",
      root: "al-（往）+ locate（放置）→ 把資源放到該去的地方。",
      example: "The manager allocated additional staff to the customer service team.",
      tag: "⭐ Part 5 / Part 7 必考商務字",
    },
    {
      word: "inquiry",
      pos: "n.",
      meaning: "詢問；查詢",
      pronunciation: "/ɪnˈkwaɪəri/",
      root: "inquire（詢問）+ -y（名詞字尾）→ 一次正式的詢問。",
      example: "We received several inquiries about the new software package.",
      tag: "⭐⭐ 商務信件常見字",
    },
    {
      word: "consecutive",
      pos: "adj.",
      meaning: "連續的",
      pronunciation: "/kənˈsekjətɪv/",
      root: "con-（一起）+ sequi（跟隨）→ 一個接著一個跟著來。",
      example: "The store has reported growth for three consecutive quarters.",
      tag: "⭐⭐ 報表與數據常考字",
    },
    {
      word: "reimburse",
      pos: "v.",
      meaning: "償還；報銷",
      pronunciation: "/ˌriːɪmˈbɜːrs/",
      root: "re-（回）+ imburse（錢包）→ 把錢放回你的錢包。",
      example: "Employees will be reimbursed for approved travel expenses.",
      tag: "⭐⭐ 旅費與公司政策常考字",
    },
    {
      word: "eligible",
      pos: "adj.",
      meaning: "符合資格的；有資格的",
      pronunciation: "/ˈelɪdʒəbəl/",
      root: "elect（選出）+ -ible（能夠）→ 能被選中、符合資格。",
      example: "New members are eligible for a 10 percent discount.",
      tag: "⭐⭐ 固定搭配 eligible for",
    },
    {
      word: "temporary",
      pos: "adj.",
      meaning: "暫時的；臨時的",
      pronunciation: "/ˈtempəreri/",
      root: "tempor（時間）+ -ary（相關的）→ 只維持一段時間。",
      example: "The office move is temporary while the building is repaired.",
      tag: "⭐ Part 7 通知常見字",
    },
  ];

  function startOfDay(value) {
    if (value instanceof Date) {
      return new Date(value.getFullYear(), value.getMonth(), value.getDate());
    }
    if (typeof value !== "string" || !value) return null;
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return null;
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }

  function getDaysLeft(examDate, today) {
    const exam = startOfDay(examDate);
    const base = startOfDay(today || new Date());
    if (!exam || !base) return 0;
    return Math.round((exam.getTime() - base.getTime()) / DAY_MS);
  }

  function formatDateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function normalizeStudyDate(value, examDate, today, maxDays = 31) {
    const exam = startOfDay(examDate);
    const latest = startOfDay(today || new Date());
    if (!exam || !latest) return formatDateKey(latest || new Date());
    const minimum = new Date(exam.getFullYear(), exam.getMonth(), exam.getDate());
    minimum.setDate(minimum.getDate() - Math.max(0, Number(maxDays) || 0));
    if (minimum > latest) return formatDateKey(latest);
    const candidate = startOfDay(value) || latest;
    if (candidate < minimum) return formatDateKey(minimum);
    if (candidate > latest) return formatDateKey(latest);
    return formatDateKey(candidate);
  }

  function getSprintPhase(daysLeft) {
    const days = Math.max(0, Number(daysLeft) || 0);
    if (days >= 22) return sprintPhases[0];
    if (days >= 15) return sprintPhases[1];
    if (days >= 8) return sprintPhases[2];
    return sprintPhases[3];
  }

  function getPlanDay(examDate, studyDate, maxDays = 31) {
    const maximum = Math.max(0, Number(maxDays) || 0);
    return Math.min(maximum, Math.max(0, getDaysLeft(examDate, studyDate)));
  }

  function getDailyQuestionSet(sets, examDate, studyDate, maxDays = 31) {
    if (!Array.isArray(sets) || sets.length === 0) return [];
    const planDay = getPlanDay(examDate, studyDate, maxDays);
    return Array.isArray(sets[planDay]) ? sets[planDay] : [];
  }

  function getPracticeEntry(log, questions, studyDate) {
    const signature = (questions || []).map((question) => question.id).join(",");
    const existing = log?.[studyDate] || {};
    if (existing.signature && existing.signature !== signature) {
      return { signature, answers: {}, correct: 0 };
    }
    return {
      signature,
      answers: existing.answers || {},
      correct: Number(existing.correct) || 0,
    };
  }

  function calculateMomentum(log) {
    const entries = Object.values(log || {});
    let answered = 0;
    let correct = 0;
    let daysPracticed = 0;
    entries.forEach((entry) => {
      const count = Object.keys(entry?.answers || {}).length;
      if (count > 0) daysPracticed += 1;
      answered += count;
      correct += Math.min(count, Math.max(0, Number(entry?.correct) || 0));
    });
    const score = Math.min(860, answered * 4 + correct * 5);
    return {
      answered,
      correct,
      score,
      percent: Number(((score / 860) * 100).toFixed(1)),
      daysPracticed,
    };
  }

  function parseTime(value, fallback) {
    const match = typeof value === "string" && value.match(/^(\d{2}):(\d{2})$/);
    if (!match) return fallback;
    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    return hours <= 23 && minutes <= 59 ? hours * 60 + minutes : fallback;
  }

  function formatTime(minutes) {
    const normalized = ((minutes % 1440) + 1440) % 1440;
    return `${String(Math.floor(normalized / 60)).padStart(2, "0")}:${String(normalized % 60).padStart(2, "0")}`;
  }

  function buildSleepSteps(bedtime, waketime, daysLeft) {
    const currentBedtime = parseTime(bedtime, 90);
    const currentWaketime = parseTime(waketime, 570);
    const currentStage = getSprintPhase(daysLeft).key;
    const stages = [
      {
        key: "foundation",
        period: "現在～D-22",
        title: "先讓起床時間穩定早於 9:30",
        bedtime: formatTime(currentBedtime - 15),
        wake: formatTime(currentWaketime - 15),
        habit: "連續 2 天固定鬧鐘；起床後 10 分鐘內接觸自然光。",
      },
      {
        key: "speed",
        period: "D-21～D-15",
        title: "再提早一格，讓上午開始有手感",
        bedtime: formatTime(currentBedtime - 30),
        wake: formatTime(currentWaketime - 30),
        habit: "起床後喝水、走動 5 分鐘，做 1 題 Part 5 當開機。",
      },
      {
        key: "integration",
        period: "D-14～D-8",
        title: "把練題時間固定在上午",
        bedtime: formatTime(currentBedtime - 45),
        wake: formatTime(currentWaketime - 45),
        habit: "至少兩天在 09:30 前坐下，完成一組短題；週末不要睡回去。",
      },
      {
        key: "taper",
        period: "D-7～D-0",
        title: "直接套用考試日節奏",
        bedtime: "23:00",
        wake: "06:50",
        habit: "07:30 前吃完早餐；09:30 前完成一次安靜、專注的練題暖身。",
      },
    ];
    return stages.map((stage) => ({ ...stage, active: stage.key === currentStage }));
  }

  function prepareSpeechText(value) {
    return String(value ?? "")
      .replace(/_{2,}/g, ",")
      .replace(/\s+/g, " ")
      .replace(/\s+,/g, ",")
      .replace(/,\s*([.!?]|$)/g, "$1")
      .trim();
  }

  return {
    sprintPhases,
    questionSets: dailyQuestionSets,
    dailyQuestionSets,
    quickReviewWords,
    getDaysLeft,
    normalizeStudyDate,
    getSprintPhase,
    getPlanDay,
    getDailyQuestionSet,
    getPracticeEntry,
    calculateMomentum,
    buildSleepSteps,
    prepareSpeechText,
  };
});
