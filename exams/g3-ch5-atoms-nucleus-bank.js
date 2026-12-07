window.G3_CH5_EXAM_CONFIG = {
  endpoint: "https://script.google.com/macros/s/AKfycby4Qc4xvPGmqs0voepX7gcnQnLAq7G8bTaFX3MiyBWoI5s70CeL7RnmHbErLwSkNiIe/exec",
  meta: {
    id: "g3_ch5_atoms_nucleus_exam",
    title: "اختبار الفترة الثانية: نماذج الذرة والنواة",
    grade: "الصف الثالث المتوسط",
    studentClass: "3/أ",
    durationMinutes: 30,
    totalQuestionsPool: 30,
    questionsPerStudent: 15,
    maxScore: 20
  },
  fallbackStudents: [
    "أصيل عبدالله علي عسيري",
    "احمد محمد علي عسيري",
    "اياد محمد عبدالله بن جابر راتي عسيري",
    "حازم محمد بن يحي عسيري",
    "حسام محمد يحيى عسيري",
    "حسن محمد حسن غرامه",
    "راشد احمد مفرح عسيري",
    "ريان علي محمد عسيري",
    "عامر زايد مونس ال مشوه",
    "عبدالاله محمد بن ابراهيم عسيري",
    "عبدالله محمد بن ابراهيم عسيري",
    "عبدالله هادي الحسين عسيري",
    "عزام عيسى فايع عسيري",
    "عزام محمد بن أحمد النجعي",
    "عمار مفرح يحي عسيري",
    "فارس جابر يحي الالمعي",
    "فارس محمد جابر آل حسيكان",
    "مؤيد بدر بن ابراهيم عسيري",
    "محمد موسى محمد المخلوطي",
    "مشعل ابراهيم حسين المخلوطي",
    "نواف عبدالله هادي عسيري",
    "يحيى محمد علي عسيري"
  ]
};

window.G3_CH5_QUESTIONS = [
  // ==================== درس: نماذج الذرة (15 سؤالاً) ====================
  {
    id: "A01",
    lesson: "نماذج الذرة",
    type: "mcq",
    level: "تذكر",
    question: "ما المقصود بـ «الذرة»؟",
    choices: [
      { letter: "أ", text: "أصغر جسيم في العنصر يحتفظ بخصائصه." },
      { letter: "ب", text: "مجموعة من المركبات الكيميائية المختلطة معاً." },
      { letter: "ج", text: "جسيم سالب الشحنة يدور خارج النواة فقط." },
      { letter: "د", text: "مادة نقية تتكون من عنصرين أو أكثر." }
    ],
    correct_letter: "أ",
    explanation: "الذرة هي أصغر جسيم في العنصر يحتفظ بخصائصه الكيميائية والفيزيائية."
  },
  {
    id: "A02",
    lesson: "نماذج الذرة",
    type: "figure",
    level: "تذكر",
    svg: `<svg viewBox="0 0 260 150" width="260" height="150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="نموذج كرة صلبة مصمتة">
      <defs>
        <radialGradient id="daltonSphere" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#93c5fd"/>
          <stop offset="55%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </radialGradient>
      </defs>
      <rect width="260" height="150" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <circle cx="130" cy="68" r="44" fill="url(#daltonSphere)"/>
      <text x="130" y="135" text-anchor="middle" font-family="Cairo,sans-serif" font-size="13" font-weight="700" fill="#1e293b">كرة صلبة مصمتة متجانسة</text>
    </svg>`,
    question: "تأمل الشكل المجاور الذي يمثل الذرة ككرة صلبة مصمتة غير قابلة للتجزئة؛ إلى أي عالم يعود هذا النموذج؟",
    choices: [
      { letter: "أ", text: "جون دالتون" },
      { letter: "ب", text: "طومسون" },
      { letter: "ج", text: "رذرفورد" },
      { letter: "د", text: "نيلز بور" }
    ],
    correct_letter: "أ",
    explanation: "تصوّر العالم جون دالتون الذرة على أنها كرة صلبة مصمتة متجانسة غير قابلة للتجزئة."
  },
  {
    id: "A03",
    lesson: "نماذج الذرة",
    type: "tf",
    level: "تذكر",
    question: "صح أم خطأ: أثبتت تجربة أنبوب الأشعة المهبطية أن الأشعة المهبطية عبارة عن جسيمات سالبة الشحنة سُمّيت «الإلكترونات».",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ فقد انحنت الأشعة المهبطية نحو القطب الموجب، مما أثبت أنها جسيمات سالبة الشحنة (إلكترونات)."
  },
  {
    id: "A04",
    lesson: "نماذج الذرة",
    type: "mcq",
    level: "فهم",
    question: "في تجربة أنبوب الأشعة المهبطية، لماذا استنتج طومسون أن الأشعة المهبطية ليست ضوءاً عادياً؟",
    choices: [
      { letter: "أ", text: "لأنها انحرفت بالمغناطيس والمجال الكهربائي نحو القطب الموجب." },
      { letter: "ب", text: "لأنها لم تظهر أي لون داخل الأنبوب الزجاجي." },
      { letter: "ج", text: "لأنها ارتدت عن صفيحة رقيقة من الذهب." },
      { letter: "د", text: "لأنها توقفت تماماً عند إغلاق المصباح." }
    ],
    correct_letter: "أ",
    explanation: "الضوء العادي لا ينحرف بالمغناطيس، بينما انحنت الأشعة المهبطية نحو القطب الموجب مما يثبت أنها جسيمات سالبة الشحنة."
  },
  {
    id: "A05",
    lesson: "نماذج الذرة",
    type: "figure",
    level: "تذكر",
    svg: `<svg viewBox="0 0 260 155" width="260" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="نموذج طومسون">
      <rect width="260" height="155" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <circle cx="130" cy="70" r="48" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
      <text x="130" y="38" text-anchor="middle" font-size="14" font-weight="800" fill="#b91c1c">+</text>
      <text x="102" y="88" text-anchor="middle" font-size="14" font-weight="800" fill="#b91c1c">+</text>
      <text x="158" y="88" text-anchor="middle" font-size="14" font-weight="800" fill="#b91c1c">+</text>
      <circle cx="105" cy="58" r="9" fill="#1d4ed8"/><text x="105" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">−</text>
      <circle cx="152" cy="56" r="9" fill="#1d4ed8"/><text x="152" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">−</text>
      <circle cx="130" cy="82" r="9" fill="#1d4ed8"/><text x="130" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">−</text>
      <circle cx="132" cy="54" r="9" fill="#1d4ed8"/><text x="132" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">−</text>
      <text x="130" y="140" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#1e293b">كرة موجبة تنغمس فيها إلكترونات سالبة</text>
    </svg>`,
    question: "يوضح الشكل المجاور نموذج الذرة على هيئة كرة متجانسة موجبة الشحنة تنغمس فيها إلكترونات سالبة؛ من صاحب هذا النموذج؟",
    choices: [
      { letter: "أ", text: "طومسون" },
      { letter: "ب", text: "دالتون" },
      { letter: "ج", text: "شادويك" },
      { letter: "د", text: "رذرفورد" }
    ],
    correct_letter: "أ",
    explanation: "اقترح طومسون أن الذرة كرة متجانسة موجبة الشحنة تتوزع وتنغمس بداخلها إلكترونات سالبة الشحنة."
  },
  {
    id: "A06",
    lesson: "نماذج الذرة",
    type: "figure",
    level: "فهم",
    svg: `<svg viewBox="0 0 300 155" width="300" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="تجربة صفيحة الذهب">
      <rect width="300" height="155" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <line x1="180" y1="18" x2="180" y2="128" stroke="#f59e0b" stroke-width="5"/>
      <circle cx="180" cy="73" r="10" fill="#dc2626"/>
      <text x="180" y="77" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">+</text>
      <line x1="35" y1="38" x2="255" y2="38" stroke="#16a34a" stroke-width="2.5"/>
      <polygon points="255,38 247,34 247,42" fill="#16a34a"/>
      <line x1="35" y1="108" x2="255" y2="108" stroke="#16a34a" stroke-width="2.5"/>
      <polygon points="255,108 247,104 247,112" fill="#16a34a"/>
      <path d="M 35 73 L 165 73 L 75 50" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5,3"/>
      <polygon points="75,50 84,48 80,56" fill="#dc2626"/>
      <text x="150" y="145" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">معظم الجسيمات تنفذ باستقامة، ونسبة ضئيلة جداً ترتد</text>
    </svg>`,
    question: "في تجربة رذرفورد الموضحة بالشكل، على ماذا يدل نفاذ معظم جسيمات ألفا دون انحراف؟",
    choices: [
      { letter: "أ", text: "أن معظم حجم الذرة فراغ هائل." },
      { letter: "ب", text: "أن الذرة كرة مصمتة بالكامل." },
      { letter: "ج", text: "أن الإلكترونات توجد داخل النواة." },
      { letter: "د", text: "أن النواة سالبة الشحنة." }
    ],
    correct_letter: "أ",
    explanation: "نفاذ معظم جسيمات ألفا على استقامتها يثبت أن معظم حجم الذرة فراغ هائل."
  },
  {
    id: "A07",
    lesson: "نماذج الذرة",
    type: "mcq",
    level: "تذكر",
    question: "ما الجسيم الموجود داخل النواة ويحمل شحنة موجبة (+1)؟",
    choices: [
      { letter: "أ", text: "البروتون" },
      { letter: "ب", text: "الإلكترون" },
      { letter: "ج", text: "النيوترون" },
      { letter: "د", text: "الفوتون" }
    ],
    correct_letter: "أ",
    explanation: "البروتون جسيم موجود داخل النواة ويحمل شحنة كهربائية موجبة."
  },
  {
    id: "A08",
    lesson: "نماذج الذرة",
    type: "mcq",
    level: "تذكر",
    question: "من العالم الذي اكتشف النيوترون المتعادل كهربائياً داخل نواة الذرة؟",
    choices: [
      { letter: "أ", text: "جيمس شادويك" },
      { letter: "ب", text: "جون دالتون" },
      { letter: "ج", text: "طومسون" },
      { letter: "د", text: "وليم كروكس" }
    ],
    correct_letter: "أ",
    explanation: "اكتشف العالم جيمس شادويك النيوترونات متعادلة الشحنة داخل النواة."
  },
  {
    id: "A09",
    lesson: "نماذج الذرة",
    type: "tf",
    level: "تذكر",
    question: "صح أم خطأ: النيوترونات جسيمات توجد داخل النواة وشحنتها متعادلة (صفر).",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ النيوترونات جسيمات متعادلة الشحنة تستقر مع البروتونات داخل النواة."
  },
  {
    id: "A10",
    lesson: "نماذج الذرة",
    type: "mcq",
    level: "تطبيق",
    question: "ذرة متعادلة كهربائياً تحتوي نواتها على 12 بروتوناً؛ كم عدد الإلكترونات التي تدور حولها؟",
    choices: [
      { letter: "أ", text: "12 إلكتروناً" },
      { letter: "ب", text: "6 إلكترونات" },
      { letter: "ج", text: "24 إلكتروناً" },
      { letter: "د", text: "صفر" }
    ],
    correct_letter: "أ",
    explanation: "في الذرة المتعادلة يتساوى عدد البروتونات الموجبة مع عدد الإلكترونات السالبة (12 إلكتروناً)."
  },
  {
    id: "A11",
    lesson: "نماذج الذرة",
    type: "tf",
    level: "فهم",
    question: "صح أم خطأ: تتركز معظم كتلة الذرة وشحنتها الموجبة في النواة الصغيرة جداً في مركز الذرة.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ إذ تحوي النواة البروتونات والنيوترونات التي تشكل معظم كتلة الذرة."
  },
  {
    id: "A12",
    lesson: "نماذج الذرة",
    type: "figure",
    level: "تذكر",
    svg: `<svg viewBox="0 0 260 155" width="260" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مستويات الطاقة في نموذج بور">
      <rect width="260" height="155" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <circle cx="130" cy="70" r="56" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/>
      <circle cx="130" cy="70" r="36" fill="none" stroke="#64748b" stroke-width="1.6"/>
      <circle cx="130" cy="70" r="12" fill="#dc2626"/>
      <text x="130" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">+</text>
      <circle cx="166" cy="70" r="5.5" fill="#1d4ed8"/>
      <circle cx="94" cy="70" r="5.5" fill="#1d4ed8"/>
      <circle cx="130" cy="14" r="5.5" fill="#1d4ed8"/>
      <text x="130" y="143" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#1e293b">إلكترونات تدور في مستويات طاقة محددة</text>
    </svg>`,
    question: "يُظهر الشكل المجاور دوران الإلكترونات حول النواة في مستويات طاقة محددة؛ أي نموذج ذري يمثله هذا الشكل؟",
    choices: [
      { letter: "أ", text: "نموذج بور" },
      { letter: "ب", text: "نموذج دالتون" },
      { letter: "ج", text: "نموذج طومسون" },
      { letter: "د", text: "نموذج كروكس" }
    ],
    correct_letter: "أ",
    explanation: "اقترح العالم نيلز بور أن الإلكترونات تدور حول النواة في مدارات أو مستويات طاقة محددة."
  },
  {
    id: "A13",
    lesson: "نماذج الذرة",
    type: "mcq",
    level: "تذكر",
    question: "كيف يصف النموذج الذري الحديث مكان وجود الإلكترونات حول النواة؟",
    choices: [
      { letter: "أ", text: "توجد في «سحابة إلكترونية» تمثل منطقة احتمالية لتواجد الإلكترون." },
      { letter: "ب", text: "تلتصق الإلكترونات على السطح الخارجي لكرة مصمتة." },
      { letter: "ج", text: "تستقر الإلكترونات داخل النواة ولا تتحرك." },
      { letter: "د", text: "تتجمع الإلكترونات في زاوية واحدة فقط من الذرة." }
    ],
    correct_letter: "أ",
    explanation: "يصف النموذج الحديث الإلكترونات بأنها تتحرك ضمن سحابة إلكترونية تحيط بالنواة وتدل على احتمال وجودها."
  },
  {
    id: "A14",
    lesson: "نماذج الذرة",
    type: "tf",
    level: "فهم",
    question: "صح أم خطأ: كتلة الإلكترون أكبر بكثير من كتلة البروتون والنيوترون.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "ب",
    explanation: "عبارة خاطئة؛ كتلة الإلكترون ضئيلة جداً مقارنة بكتلة البروتون والنيوترون."
  },
  {
    id: "A15",
    lesson: "نماذج الذرة",
    type: "mcq",
    level: "تطبيق",
    question: "أي من الجسيمات الآتية يُعدّ الأصغر كتلةً في الذرة ويدور حول النواة؟",
    choices: [
      { letter: "أ", text: "الإلكترون" },
      { letter: "ب", text: "البروتون" },
      { letter: "ج", text: "النيوترون" },
      { letter: "د", text: "النواة كاملة" }
    ],
    correct_letter: "أ",
    explanation: "الإلكترون هو الجسيم السالب خفيف الكتلة الذي يتحرك في الفراغ المحيط بالنواة."
  },

  // ==================== درس: النواة (15 سؤالاً) ====================
  {
    id: "N01",
    lesson: "النواة",
    type: "mcq",
    level: "تذكر",
    question: "ما القوة التي تحفظ تماسك البروتونات والنيوترونات معاً داخل النواة وتمنع تنافر البروتونات؟",
    choices: [
      { letter: "أ", text: "القوة النووية الهائلة" },
      { letter: "ب", text: "قوة الجاذبية الأرضية" },
      { letter: "ج", text: "الضغط الجوي" },
      { letter: "د", text: "قوة الاحتكاك" }
    ],
    correct_letter: "أ",
    explanation: "القوة النووية الهائلة هي قوة ربط قوية جداً تتغلب على التنافر الكهربائي بين البروتونات الموجبة داخل النواة."
  },
  {
    id: "N02",
    lesson: "النواة",
    type: "mcq",
    level: "تذكر",
    question: "ما المقصود بـ «العدد الذري» للعنصر؟",
    choices: [
      { letter: "أ", text: "عدد البروتونات في نواة الذرة." },
      { letter: "ب", text: "عدد النيوترونات في نواة الذرة." },
      { letter: "ج", text: "مجموع البروتونات والنيوترونات معاً." },
      { letter: "د", text: "الفرق بين عدد النيوترونات والإلكترونات." }
    ],
    correct_letter: "أ",
    explanation: "العدد الذري يساوي عدد البروتونات في نواة الذرة، وهو الذي يحدد هوية العنصر."
  },
  {
    id: "N03",
    lesson: "النواة",
    type: "mcq",
    level: "تطبيق",
    question: "ذرة عنصر تحتوي نواتها على 6 بروتونات و8 نيوترونات؛ ما عددها الكتلي؟",
    choices: [
      { letter: "أ", text: "14" },
      { letter: "ب", text: "6" },
      { letter: "ج", text: "8" },
      { letter: "د", text: "2" }
    ],
    correct_letter: "أ",
    explanation: "العدد الكتلي = عدد البروتونات + عدد النيوترونات = 6 + 8 = 14."
  },
  {
    id: "N04",
    lesson: "النواة",
    type: "figure",
    level: "فهم",
    svg: `<svg viewBox="0 0 300 145" width="300" height="145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="نظيرا الكربون">
      <rect width="300" height="145" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="20" y="20" width="120" height="86" rx="12" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="80" y="42" text-anchor="middle" font-family="Cairo,sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">كربون - 12</text>
      <text x="80" y="68" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#1e293b">6 بروتونات</text>
      <text x="80" y="90" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#dc2626">6 نيوترونات</text>
      <rect x="160" y="20" width="120" height="86" rx="12" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="220" y="42" text-anchor="middle" font-family="Cairo,sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">كربون - 14</text>
      <text x="220" y="68" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#1e293b">6 بروتونات</text>
      <text x="220" y="90" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#dc2626">8 نيوترونات</text>
      <text x="150" y="130" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#334155">مقارنة بين نظيري الكربون</text>
    </svg>`,
    question: "تأمل الشكل الذي يقارن بين كربون-12 وكربون-14؛ بمَ يختلف هذان النظيران عن بعضهما؟",
    choices: [
      { letter: "أ", text: "في عدد النيوترونات داخل النواة." },
      { letter: "ب", text: "في عدد البروتونات داخل النواة." },
      { letter: "ج", text: "في العدد الذري للعنصر." },
      { letter: "د", text: "في نوع العنصر الكيميائي." }
    ],
    correct_letter: "أ",
    explanation: "النظائر ذرات للعنصر نفسه تتفق في عدد البروتونات (6) وتختلف في عدد النيوترونات (6 مقابل 8)."
  },
  {
    id: "N05",
    lesson: "النواة",
    type: "tf",
    level: "تذكر",
    question: "صح أم خطأ: تتشابه نظائر العنصر الواحد في العدد الذري وتختلف في العدد الكتلي.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ لأنها تتفق في عدد البروتونات (العدد الذري) وتختلف في عدد النيوترونات فيختلف العدد الكتلي."
  },
  {
    id: "N06",
    lesson: "النواة",
    type: "mcq",
    level: "تذكر",
    question: "ما اسم العملية التي تتحول فيها نواة ذرة غير مستقرة تلقائياً إلى نواة أخرى أكثر استقراراً مع إطلاق إشعاع؟",
    choices: [
      { letter: "أ", text: "التحلل الإشعاعي" },
      { letter: "ب", text: "التبخر" },
      { letter: "ج", text: "التكثف" },
      { letter: "د", text: "الانصهار" }
    ],
    correct_letter: "أ",
    explanation: "التحلل الإشعاعي هو عملية تحرر النواة غير المستقرة جسيمات وطاقة لتصل إلى حالة أكثر استقراراً."
  },
  {
    id: "N07",
    lesson: "النواة",
    type: "mcq",
    level: "تذكر",
    question: "ممّ يتكون جسيم ألفا (α) المنبعث أثناء التحلل الإشعاعي؟",
    choices: [
      { letter: "أ", text: "بروتونين ونيوترونين (نواة هيليوم)." },
      { letter: "ب", text: "إلكترون واحد سالب الشحنة." },
      { letter: "ج", text: "موجة كهرومغناطيسية عديمة الكتلة." },
      { letter: "د", text: "نيوترون واحد متعادل الشحنة." }
    ],
    correct_letter: "أ",
    explanation: "جسيم ألفا يتكون من بروتونين ونيوترونين، ويمثل نواة ذرة هيليوم موجبة الشحنة (+2)."
  },
  {
    id: "N08",
    lesson: "النواة",
    type: "tf",
    level: "فهم",
    question: "صح أم خطأ: عند انبعاث جسيم ألفا (α) من النواة، يقل العدد الذري بمقدار 2 ويقل العدد الكتلي بمقدار 4.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ لأن النواة تفقد بروتونين (ينقص العدد الذري 2) ونيوترونين (فينقص العدد الكتلي 4)."
  },
  {
    id: "N09",
    lesson: "النواة",
    type: "mcq",
    level: "فهم",
    question: "ما شحنة جسيم بيتا (β) المنبعث عند تحول نيوترون غير مستقر إلى بروتون وإلكترون؟",
    choices: [
      { letter: "أ", text: "شحنة سالبة (−1)" },
      { letter: "ب", text: "شحنة موجبة (+2)" },
      { letter: "ج", text: "متعادل الشحنة (صفر)" },
      { letter: "د", text: "شحنة موجبة (+4)" }
    ],
    correct_letter: "أ",
    explanation: "جسيم بيتا هو إلكترون عالي الطاقة ينطلق من النواة ويحمل شحنة سالبة (−1)."
  },
  {
    id: "N10",
    lesson: "النواة",
    type: "figure",
    level: "فهم",
    svg: `<svg viewBox="0 0 300 155" width="300" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="انحراف الإشعاعات في مجال كهربائي">
      <rect width="300" height="155" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="115" y="16" width="120" height="16" rx="4" fill="#fee2e2" stroke="#dc2626"/>
      <text x="175" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">لوح موجب (+)</text>
      <rect x="115" y="114" width="120" height="16" rx="4" fill="#dbeafe" stroke="#1d4ed8"/>
      <text x="175" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">لوح سالب (−)</text>
      <rect x="20" y="58" width="42" height="28" rx="6" fill="#334155"/>
      <text x="41" y="76" text-anchor="middle" font-family="Cairo,sans-serif" font-size="10" font-weight="700" fill="#fff">مصدر</text>
      <path d="M 62 72 Q 160 72 245 40" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
      <text x="258" y="44" font-size="12" font-weight="800" fill="#1d4ed8">1</text>
      <line x1="62" y1="72" x2="245" y2="72" stroke="#16a34a" stroke-width="2.5"/>
      <text x="258" y="76" font-size="12" font-weight="800" fill="#16a34a">2</text>
      <path d="M 62 72 Q 160 72 245 104" fill="none" stroke="#dc2626" stroke-width="2.5"/>
      <text x="258" y="108" font-size="12" font-weight="800" fill="#dc2626">3</text>
      <text x="150" y="146" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11" font-weight="700" fill="#1e293b">مرور الإشعاعات النووية بين لوحين مشحونين</text>
    </svg>`,
    question: "في الشكل المجاور، أي رقم يمثل أشعة جاما (γ) التي لا تنحرف لأنها عديمة الشحنة؟",
    choices: [
      { letter: "أ", text: "الشعاع رقم (2) المستقيم" },
      { letter: "ب", text: "الشعاع رقم (1) المنحرف نحو الموجب" },
      { letter: "ج", text: "الشعاع رقم (3) المنحرف نحو السالب" },
      { letter: "د", text: "جميعها تنحرف بالاتجاه نفسه" }
    ],
    correct_letter: "أ",
    explanation: "أشعة جاما (γ) موجات كهرومغناطيسية متعادلة لا شحنة لها، لذلك تعبر المجال الكهربائي في خط مستقيم (رقم 2) دون انحراف."
  },
  {
    id: "N11",
    lesson: "النواة",
    type: "tf",
    level: "تذكر",
    question: "صح أم خطأ: لا يُغيّر انبعاث أشعة جاما (γ) من العدد الذري أو العدد الكتلي للنواة.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ لأن أشعة جاما طاقة كهرومغناطيسية فقط وليست جسيمات ذات كتلة أو شحنة."
  },
  {
    id: "N12",
    lesson: "النواة",
    type: "mcq",
    level: "تذكر",
    question: "ما المقصود بـ «فترة عمر النصف» لنظير مشع؟",
    choices: [
      { letter: "أ", text: "الزمن اللازم لتحلل نصف كمية النظير المشع." },
      { letter: "ب", text: "نصف عمر العالم الذي اكتشف العنصر." },
      { letter: "ج", text: "الزمن اللازم لتبخر نصف كتلة الماء." },
      { letter: "د", text: "الوقت الذي يتضاعف فيه عدد البروتونات." }
    ],
    correct_letter: "أ",
    explanation: "فترة عمر النصف هي الزمن اللازم لتحلل نصف أنوية عينة من النظير المشع."
  },
  {
    id: "N13",
    lesson: "النواة",
    type: "figure",
    level: "تطبيق",
    svg: `<svg viewBox="0 0 300 135" width="300" height="135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مخطط عمر النصف">
      <rect width="300" height="135" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="20" y="34" width="66" height="44" rx="10" fill="#dbeafe" stroke="#2563eb"/>
      <text x="53" y="61" text-anchor="middle" font-family="Cairo,sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">20 جم</text>
      <path d="M 90 56 L 114 56" stroke="#475569" stroke-width="2.5"/>
      <polygon points="114,56 107,52 107,60" fill="#475569"/>
      <rect x="118" y="34" width="66" height="44" rx="10" fill="#dbeafe" stroke="#2563eb"/>
      <text x="151" y="61" text-anchor="middle" font-family="Cairo,sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">10 جم</text>
      <path d="M 188 56 L 212 56" stroke="#475569" stroke-width="2.5"/>
      <polygon points="212,56 205,52 205,60" fill="#475569"/>
      <rect x="216" y="34" width="64" height="44" rx="10" fill="#fef3c7" stroke="#d97706"/>
      <text x="248" y="61" text-anchor="middle" font-family="Cairo,sans-serif" font-size="15" font-weight="900" fill="#b45309">؟</text>
      <text x="102" y="24" text-anchor="middle" font-family="Cairo,sans-serif" font-size="10" font-weight="700" fill="#475569">فترة 1</text>
      <text x="200" y="24" text-anchor="middle" font-family="Cairo,sans-serif" font-size="10" font-weight="700" fill="#475569">فترة 2</text>
      <text x="150" y="114" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#1e293b">تحلل عينة مشعة خلال فترتي عمر نصف</text>
    </svg>`,
    question: "تأمل المخطط المجاور لتحلل عينة كتلتها 20 جم؛ ما الكتلة المتبقية مكان علامة الاستفهام (؟) بعد مرور فترتي عمر نصف؟",
    choices: [
      { letter: "أ", text: "5 جم" },
      { letter: "ب", text: "10 جم" },
      { letter: "ج", text: "2.5 جم" },
      { letter: "د", text: "صفر" }
    ],
    correct_letter: "أ",
    explanation: "بعد الفترة الأولى يتبقى نصف الـ 20 جم أي 10 جم، وبعد الفترة الثانية يتبقى نصف الـ 10 جم أي 5 جم."
  },
  {
    id: "N14",
    lesson: "النواة",
    type: "tf",
    level: "فهم",
    question: "صح أم خطأ: تتأثر فترة عمر النصف للعنصر المشع بارتفاع درجة الحرارة أو زيادة الضغط.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "ب",
    explanation: "عبارة خاطئة؛ فترة عمر النصف خاصية ثابتة للنظير المشع لا تتأثر بالحرارة أو الضغط أو التفاعلات الكيميائية."
  },
  {
    id: "N15",
    lesson: "النواة",
    type: "mcq",
    level: "تذكر",
    question: "لماذا يُفضّل استخدام نظائر ذات عمر نصف قصير (مثل اليود-131 والتكنيتيوم-99) في التشخيص الطبي؟",
    choices: [
      { letter: "أ", text: "لتقليل المخاطر الإشعاعية على جسم المريض." },
      { letter: "ب", text: "لأنها تبقى مشعة في الجسم لمليارات السنين." },
      { letter: "ج", text: "لأنها ترفع درجة حرارة جسم المريض." },
      { letter: "د", text: "لأنها تتحول إلى ذهب داخل الدم." }
    ],
    correct_letter: "أ",
    explanation: "قصر عمر النصف يجعل الإشعاع يزول سريعاً من الجسم، مما يقلل المخاطر الإشعاعية على المريض."
  }
];
