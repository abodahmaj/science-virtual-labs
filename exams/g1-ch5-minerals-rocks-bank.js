window.G1_CH5_EXAM_CONFIG = {
  endpoint: "https://script.google.com/macros/s/AKfycby4Qc4xvPGmqs0voepX7gcnQnLAq7G8bTaFX3MiyBWoI5s70CeL7RnmHbErLwSkNiIe/exec",
  meta: {
    id: "g1_ch5_minerals_rocks_exam",
    title: "اختبار الفترة الثانية: المعادن وأنواع الصخور",
    grade: "الصف الأول المتوسط",
    studentClass: "1/أ",
    durationMinutes: 30,
    totalQuestionsPool: 30,
    questionsPerStudent: 15,
    maxScore: 20
  },
  fallbackStudents: [
    "احمد علي فايع عسيري",
    "احمد محمد احمد عسيري",
    "احمد محمد شعبان عبود",
    "الحسين يحي الحسين عسيري",
    "بندر محمد يحي عسيري",
    "حسين ابراهيم حسين المخلوطي",
    "زياد احمد الحسين عسيري",
    "سعود احمد سعيد الحيدي",
    "عادل بن عبدالرحمن بن الحسين حسن عسيري",
    "عبدالاله يحيى ملفي عسيري",
    "عبدالله أحمد محمد العسيري",
    "علي عبدالله محمد عسيري",
    "محمد ابراهيم على عسيري",
    "محمد احمد علي عسيري",
    "محمد موسى يحي عسيري",
    "موسى محمد بن موسى ابراهيم هادي الشريف",
    "وليد يحي محمد عسيري",
    "يحيى حسن يحيى عسيري",
    "يحيى محمد حسن غرامه"
  ]
};

window.G1_CH5_QUESTIONS = [
  // ==================== درس: المعادن - جواهر الأرض (15 سؤالاً) ====================
  {
    id: "M01",
    lesson: "المعادن - جواهر الأرض",
    type: "mcq",
    level: "تذكر",
    question: "أي العبارات الآتية تصف «المعدن» وصفاً صحيحاً؟",
    choices: [
      { letter: "أ", text: "مادة صلبة غير عضوية موجودة في الطبيعة لها تركيب كيميائي محدد وترتيب ذري منتظم." },
      { letter: "ب", text: "مادة صلبة تتكون من بقايا نباتات وحيوانات متحللة." },
      { letter: "ج", text: "مادة سائلة تُحضّر في المختبر بدون ترتيب ذري." },
      { letter: "د", text: "مجموعة من الأصداف المختلطة بالماء والطين." }
    ],
    correct_letter: "أ",
    explanation: "المعدن مادة صلبة غير عضوية (لم تنشأ عن نبات أو حيوان)، موجودة في الطبيعة، وذراتها مرتبة بانتظام ولها تركيب كيميائي محدد."
  },
  {
    id: "M02",
    lesson: "المعادن - جواهر الأرض",
    type: "tf",
    level: "تذكر",
    question: "صح أم خطأ: يتكون الصخر عادةً من معدن واحد أو أكثر.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ الصخر مادة صلبة طبيعية مكونة من معدن واحد أو أكثر."
  },
  {
    id: "M03",
    lesson: "المعادن - جواهر الأرض",
    type: "figure",
    level: "فهم",
    svg: `<svg viewBox="0 0 300 145" width="300" height="145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="انفصام معدن الهاليت">
      <rect width="300" height="145" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <polygon points="105,40 165,40 165,100 105,100" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <polygon points="105,40 125,24 185,24 165,40" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
      <polygon points="165,40 185,24 185,84 165,100" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>
      <text x="150" y="128" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#1e293b">انقسام منتظم إلى مكعبات ذات سطوح ناعمة (الهاليت)</text>
    </svg>`,
    question: "يوضح الشكل المجاور انقسام معدن الهاليت إلى مكعبات ذات سطوح ناعمة ومنتظمة؛ ما اسم هذه الخاصية؟",
    choices: [
      { letter: "أ", text: "الانفصام" },
      { letter: "ب", text: "المكسر" },
      { letter: "ج", text: "المخدش" },
      { letter: "د", text: "اللمعان" }
    ],
    correct_letter: "أ",
    explanation: "الانفصام هو انقسام المعدن إلى قطع ذات سطوح ناعمة ومنتظمة وعاكسة للضوء، مثل انقسام الهاليت إلى مكعبات."
  },
  {
    id: "M04",
    lesson: "المعادن - جواهر الأرض",
    type: "mcq",
    level: "تذكر",
    question: "ما المعدن الذي ينكسر إلى قطع ذات سطوح خشنة غير منتظمة أو منحنية (خاصية المكسر)؟",
    choices: [
      { letter: "أ", text: "الكوارتز" },
      { letter: "ب", text: "المايكا" },
      { letter: "ج", text: "الهاليت" },
      { letter: "د", text: "التلك" }
    ],
    correct_letter: "أ",
    explanation: "يُظهر معدن الكوارتز خاصية المكسر، حيث ينكسر إلى قطع ذات سطوح خشنة غير منتظمة أو منحنية."
  },
  {
    id: "M05",
    lesson: "المعادن - جواهر الأرض",
    type: "figure",
    level: "فهم",
    svg: `<svg viewBox="0 0 300 140" width="300" height="140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="لوح الخدش الخزفي">
      <rect width="300" height="140" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="45" y="34" width="210" height="58" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <line x1="75" y1="63" x2="225" y2="63" stroke="#991b1b" stroke-width="7" stroke-linecap="round"/>
      <text x="150" y="50" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="700" fill="#475569">لوح خزف أبيض خشن</text>
      <text x="150" y="118" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#1e293b">حك المعدن على لوح الخدش يترك فتاتاً ناعماً ملوناً</text>
    </svg>`,
    question: "تُسمى الخاصية الموضحة في الشكل والتي تكشف اللون الحقيقي لمسحوق المعدن على لوح الخزف:",
    choices: [
      { letter: "أ", text: "المخدش" },
      { letter: "ب", text: "الانفصام" },
      { letter: "ج", text: "الشكل البلوري" },
      { letter: "د", text: "التبخر" }
    ],
    correct_letter: "أ",
    explanation: "المخدش هو الفتات الناعم الملون الناتج عن حك المعدن بلوح الخدش الخزفي، وهو أدق من اللون الظاهري."
  },
  {
    id: "M06",
    lesson: "المعادن - جواهر الأرض",
    type: "tf",
    level: "فهم",
    question: "صح أم خطأ: الاعتماد على لون المعدن الظاهري وحده قد يكون خادعاً لأن بعض المعادن تتلون بسبب الشوائب أو تشبه معادن أخرى كالبيريت والذهب.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ فاللون قد يكون خادعاً مثل تشابه البيريت والذهب وتعدد ألوان الكالسيت بسبب الشوائب."
  },
  {
    id: "M07",
    lesson: "المعادن - جواهر الأرض",
    type: "mcq",
    level: "تذكر",
    question: "أي المعادن الآتية يُعدّ الأقل قساوة (رقم 1) في مقياس موهس ويُخدش بسهولة بالظفر؟",
    choices: [
      { letter: "أ", text: "التلك" },
      { letter: "ب", text: "الكوارتز" },
      { letter: "ج", text: "التوباز" },
      { letter: "د", text: "الألماس" }
    ],
    correct_letter: "أ",
    explanation: "التلك هو أقل المعادن قساوة في مقياس موهس (درجته 1) ويُخدش بسهولة بالظفر."
  },
  {
    id: "M08",
    lesson: "المعادن - جواهر الأرض",
    type: "mcq",
    level: "تذكر",
    question: "أي المعادن الآتية يمثل الدرجة (10) في مقياس موهس ويُعدّ الأقسى على الإطلاق؟",
    choices: [
      { letter: "أ", text: "الألماس" },
      { letter: "ب", text: "الجبس" },
      { letter: "ج", text: "الكالسيت" },
      { letter: "د", text: "الفلسبار" }
    ],
    correct_letter: "أ",
    explanation: "الألماس هو أقسى المعادن في مقياس موهس (درجته 10) ويستطيع خدش أو قص أي مادة أخرى."
  },
  {
    id: "M09",
    lesson: "المعادن - جواهر الأرض",
    type: "figure",
    level: "تطبيق",
    svg: `<svg viewBox="0 0 300 135" width="300" height="135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مقياس موهس للقساوة">
      <rect width="300" height="135" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="18" y="28" width="60" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="48" y="48" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11" font-weight="800" fill="#0369a1">كالسيت</text>
      <text x="48" y="65" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="800" fill="#0f172a">(3)</text>
      <rect x="92" y="28" width="116" height="44" rx="8" fill="#fef3c7" stroke="#d97706"/>
      <text x="150" y="48" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11" font-weight="800" fill="#b45309">معدن مجهول</text>
      <text x="150" y="65" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="800" fill="#b45309">يخدش 3 ولا يخدش 4.5</text>
      <rect x="222" y="28" width="60" height="44" rx="8" fill="#fee2e2" stroke="#dc2626"/>
      <text x="252" y="48" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11" font-weight="800" fill="#b91c1c">مسمار</text>
      <text x="252" y="65" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="800" fill="#0f172a">(4.5)</text>
      <text x="150" y="108" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="700" fill="#1e293b">تحديد قساوة معدن مجهول بمقياس موهس</text>
    </svg>`,
    question: "من المخطط المجاور، إذا خدش معدن مجهول معدن الكالسيت (3) ولم يخدش مسمار الحديد (4.5)، فما قساوته المتوقعة؟",
    choices: [
      { letter: "أ", text: "4 (الفلوريت)" },
      { letter: "ب", text: "1 (التلك)" },
      { letter: "ج", text: "2 (الجبس)" },
      { letter: "د", text: "7 (الكوارتز)" }
    ],
    correct_letter: "أ",
    explanation: "بما أن المعدن يخدش الكالسيت (3) ولا يخدش المسمار (4.5)، فإن قساوته تقع بينهما وتساوي 4 (الفلوريت)."
  },
  {
    id: "M10",
    lesson: "المعادن - جواهر الأرض",
    type: "mcq",
    level: "تذكر",
    question: "أي مجموعة من المعادن تتكون من السيليكون والأكسجين وتمثل أكثر من نصف معادن قشرة الأرض (مثل الكوارتز والفلسبار)؟",
    choices: [
      { letter: "أ", text: "المعادن السليكاتية" },
      { letter: "ب", text: "معادن الكربونات" },
      { letter: "ج", text: "معادن البحار المتبخرة" },
      { letter: "د", text: "الخامات المغناطيسية" }
    ],
    correct_letter: "أ",
    explanation: "المعادن السليكاتية تتكون من السيليكون والأكسجين وتمثل أكثر من نصف معادن قشرة الأرض."
  },
  {
    id: "M11",
    lesson: "المعادن - جواهر الأرض",
    type: "tf",
    level: "تذكر",
    question: "صح أم خطأ: يدخل معدن الكوارتز في صناعة الزجاج، بينما يدخل معدن الجرافيت في صناعة قلم الرصاص.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ يُصنع الزجاج من الكوارتز، وقلم الرصاص من معدن الجرافيت."
  },
  {
    id: "M12",
    lesson: "المعادن - جواهر الأرض",
    type: "figure",
    level: "فهم",
    svg: `<svg viewBox="0 0 300 135" width="300" height="135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="حجم البلورات وسرعة التبريد">
      <rect width="300" height="135" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="20" y="20" width="120" height="78" rx="10" fill="#fef2f2" stroke="#fca5a5"/>
      <polygon points="80,32 102,48 94,74 66,74 58,48" fill="#dc2626" opacity="0.8"/>
      <text x="80" y="90" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="800" fill="#991b1b">بلورات كبيرة (أ)</text>
      <rect x="160" y="20" width="120" height="78" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
      <circle cx="195" cy="48" r="4" fill="#1d4ed8"/><circle cx="220" cy="56" r="4" fill="#1d4ed8"/>
      <circle cx="245" cy="45" r="4" fill="#1d4ed8"/><circle cx="210" cy="68" r="4" fill="#1d4ed8"/>
      <circle cx="235" cy="66" r="4" fill="#1d4ed8"/>
      <text x="220" y="90" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">بلورات صغيرة (ب)</text>
      <text x="150" y="122" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">مقارنة حجم البلورات المعدنية</text>
    </svg>`,
    question: "تأمل الشكل المجاور؛ كيف تتكوّن البلورات الكبيرة الواضحة في العينة (أ)؟",
    choices: [
      { letter: "أ", text: "بالتبريد البطيء للصهارة في باطن الأرض." },
      { letter: "ب", text: "بالتبريد السريع للابة على سطح الأرض." },
      { letter: "ج", text: "بالتجوية والانفصام المفاجئ." },
      { letter: "د", text: "بنقل الرياح لحبيبات الرمل." }
    ],
    correct_letter: "أ",
    explanation: "التبريد البطيء للصهارة في باطن الأرض يمنح الذرات وقتاً كافياً لتتحد بانتظام وتكوّن بلورات كبيرة."
  },
  {
    id: "M13",
    lesson: "المعادن - جواهر الأرض",
    type: "mcq",
    level: "تذكر",
    question: "ما اسم المعدن النادر القابل للقص والصقل والذي يُعدّ مثالياً لصناعة الحلي؟",
    choices: [
      { letter: "أ", text: "الحجر الكريم" },
      { letter: "ب", text: "المخدش" },
      { letter: "ج", text: "الغضار" },
      { letter: "د", text: "الفحم الحجري" }
    ],
    correct_letter: "أ",
    explanation: "الحجر الكريم هو معدن نادر قابل للقص والصقل وجميل اللون واللمعان، ويُستخدم في صناعة الحلي."
  },
  {
    id: "M14",
    lesson: "المعادن - جواهر الأرض",
    type: "tf",
    level: "فهم",
    question: "صح أم خطأ: ينجذب معدن المغنيتيت بقوة نحو المغناطيس، بينما يفور معدن الكالسيت عند وضع حمض الهيدروكلوريك المخفف عليه.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ المغنيتيت يتميز بخاصية الجذب للمغناطيس، والكالسيت يفور مع الحمض المخفف."
  },
  {
    id: "M15",
    lesson: "المعادن - جواهر الأرض",
    type: "mcq",
    level: "تذكر",
    question: "ما الخام المعدني الذي يُستخرج منه عنصر الحديد لصناعة الفولاذ؟",
    choices: [
      { letter: "أ", text: "الهيماتيت" },
      { letter: "ب", text: "الجالينا" },
      { letter: "ج", text: "التلك" },
      { letter: "د", text: "الجبس" }
    ],
    correct_letter: "أ",
    explanation: "الهيماتيت هو الخام الرئيس الذي يُستخرج منه الحديد لصناعة الفولاذ."
  },

  // ==================== درس: أنواع الصخور (15 سؤالاً) ====================
  {
    id: "R01",
    lesson: "أنواع الصخور",
    type: "mcq",
    level: "تذكر",
    question: "ما الصخور التي تتكون نتيجة تبريد الصهارة أو اللابة وتصلبها؟",
    choices: [
      { letter: "أ", text: "الصخور النارية" },
      { letter: "ب", text: "الصخور الرسوبية" },
      { letter: "ج", text: "الصخور المتحولة" },
      { letter: "د", text: "الصخور العضوية" }
    ],
    correct_letter: "أ",
    explanation: "تتكون الصخور النارية عندما تبرد المادة الصخرية المصهورة (الصهارة أو اللابة) وتتصلب."
  },
  {
    id: "R02",
    lesson: "أنواع الصخور",
    type: "tf",
    level: "فهم",
    question: "صح أم خطأ: الصخور النارية السطحية تبرد بسرعة فوق سطح الأرض فتكون بلوراتها صغيرة جداً أو معدومة.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ لأن اللابة تبرد بسرعة فوق السطح فلا تجد الذرات وقتاً لتكوين بلورات كبيرة (مثل البازلت والأوبسيديان)."
  },
  {
    id: "R03",
    lesson: "أنواع الصخور",
    type: "mcq",
    level: "تذكر",
    question: "أي من الصخور الآتية يُعدّ مثالاً على الصخور النارية الجوفية ذات البلورات الكبيرة؟",
    choices: [
      { letter: "أ", text: "الجرانيت" },
      { letter: "ب", text: "الأوبسيديان" },
      { letter: "ج", text: "حجر الخفاف" },
      { letter: "د", text: "البازلت" }
    ],
    correct_letter: "أ",
    explanation: "الجرانيت (والجابرو) من الصخور النارية الجوفية التي بردت ببطء في باطن الأرض فتكونت لها بلورات كبيرة."
  },
  {
    id: "R04",
    lesson: "أنواع الصخور",
    type: "figure",
    level: "فهم",
    svg: `<svg viewBox="0 0 280 155" width="280" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="طبقات الصخور الرسوبية">
      <rect width="280" height="155" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="40" y="20" width="200" height="24" fill="#fef3c7" stroke="#d97706"/>
      <text x="140" y="36" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="800" fill="#92400e">الطبقة (4) — الأعلى</text>
      <rect x="40" y="44" width="200" height="24" fill="#fde68a" stroke="#d97706"/>
      <text x="140" y="60" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="800" fill="#92400e">الطبقة (3)</text>
      <rect x="40" y="68" width="200" height="24" fill="#fcd34d" stroke="#d97706"/>
      <text x="140" y="84" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="800" fill="#92400e">الطبقة (2)</text>
      <rect x="40" y="92" width="200" height="24" fill="#f59e0b" stroke="#b45309"/>
      <text x="140" y="108" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="800" fill="#ffffff">الطبقة (1) — الأسفل</text>
      <text x="140" y="138" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">تتابع طبقات رسوبية لم تتعرض للانقلاب</text>
    </svg>`,
    question: "في الشكل المجاور لطبقات صخرية رسوبية لم تتعرض للانقلاب، أي طبقة هي الأقدم عمراً؟",
    choices: [
      { letter: "أ", text: "الطبقة (1) في الأسفل" },
      { letter: "ب", text: "الطبقة (4) في الأعلى" },
      { letter: "ج", text: "الطبقة (3)" },
      { letter: "د", text: "جميع الطبقات لها العمر نفسه" }
    ],
    correct_letter: "أ",
    explanation: "في الطبقات الرسوبية غير المنقلبة تكون الطبقة السفلى (رقم 1) هي الأقدم عمراً، والطبقة العليا هي الأحدث."
  },
  {
    id: "R05",
    lesson: "أنواع الصخور",
    type: "mcq",
    level: "تذكر",
    question: "كيف يتكوّن الملح الصخري (الهاليت) بوصفه صخراً رسوبياً كيميائياً؟",
    choices: [
      { letter: "أ", text: "من تبخر ماء البحر الغني بالمعادن الذائبة." },
      { letter: "ب", text: "من تراص بقايا النباتات في المستنقعات." },
      { letter: "ج", text: "من تبريد اللابة البركانية على الجبال." },
      { letter: "د", text: "من انصهار الحجر الجيري في الأعماق." }
    ],
    correct_letter: "أ",
    explanation: "يتكون الملح الصخري (الهاليت) كصخر رسوبي كيميائي عند تبخر ماء البحر الغني بالأملاح الذائبة."
  },
  {
    id: "R06",
    lesson: "أنواع الصخور",
    type: "mcq",
    level: "تذكر",
    question: "أي الصخور الرسوبية الآتية يُعدّ صخراً رسوبياً عضوياً تكوّن من بقايا النباتات المتراكمة؟",
    choices: [
      { letter: "أ", text: "الفحم الحجري" },
      { letter: "ب", text: "الحجر الرملي" },
      { letter: "ج", text: "ملح الهاليت" },
      { letter: "د", text: "الكونجلوميرات" }
    ],
    correct_letter: "أ",
    explanation: "الفحم الحجري صخر رسوبي عضوي يتكون من بقايا نباتات متراكمة ومتراصة عبر الزمن."
  },
  {
    id: "R07",
    lesson: "أنواع الصخور",
    type: "tf",
    level: "تذكر",
    question: "صح أم خطأ: تُحفظ الأحافير عادةً في الصخور النارية وليس في الصخور الرسوبية.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "ب",
    explanation: "عبارة خاطئة؛ تُحفظ الأحافير في الصخور الرسوبية فقط لأن الصخور النارية تتكون من مصهور حار يتلف البقايا."
  },
  {
    id: "R08",
    lesson: "أنواع الصخور",
    type: "figure",
    level: "فهم",
    svg: `<svg viewBox="0 0 300 135" width="300" height="135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ترتيب الصخور الرسوبية الفتاتية">
      <rect width="300" height="135" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="16" y="34" width="60" height="40" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="46" y="58" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">الغضار</text>
      <text x="84" y="58" font-size="14" font-weight="800" fill="#475569">←</text>
      <rect x="94" y="34" width="62" height="40" rx="8" fill="#dbeafe" stroke="#2563eb"/>
      <text x="125" y="58" text-anchor="middle" font-family="Cairo,sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">الحجر الطيني</text>
      <text x="164" y="58" font-size="14" font-weight="800" fill="#475569">←</text>
      <rect x="174" y="34" width="62" height="40" rx="8" fill="#fef3c7" stroke="#d97706"/>
      <text x="205" y="58" text-anchor="middle" font-family="Cairo,sans-serif" font-size="10.5" font-weight="800" fill="#92400e">الحجر الرملي</text>
      <text x="244" y="58" font-size="14" font-weight="800" fill="#475569">←</text>
      <rect x="254" y="34" width="32" height="40" rx="8" fill="#fee2e2" stroke="#dc2626"/>
      <text x="270" y="58" text-anchor="middle" font-family="Cairo,sans-serif" font-size="14" font-weight="900" fill="#b91c1c">؟</text>
      <text x="150" y="106" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">تدرج حجم الحبيبات من الأصغر إلى الأكبر</text>
    </svg>`,
    question: "في المخطط المجاور الذي يرتب الصخور الرسوبية الفتاتية من الأصغر حبيباتٍ إلى الأكبر، ما الصخر الذي يوضع مكان (؟)؟",
    choices: [
      { letter: "أ", text: "الكونجلوميرات" },
      { letter: "ب", text: "الرخام" },
      { letter: "ج", text: "الأوبسيديان" },
      { letter: "د", text: "الأردواز" }
    ],
    correct_letter: "أ",
    explanation: "الترتيب التصاعدي لحجم الحبيبات في الصخور الرسوبية الفتاتية هو: الغضار ← الحجر الطيني ← الحجر الرملي ← الكونجلوميرات (الأكبر)."
  },
  {
    id: "R09",
    lesson: "أنواع الصخور",
    type: "tf",
    level: "تذكر",
    question: "صح أم خطأ: من شروط حفظ الأحافير احتواء المخلوق على أجزاء صلبة كالعظام والأصداف، ودفنه السريع.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ فالأجزاء الصلبة تقاوم التحلل والدفن السريع يحميها من العوامل الجوية."
  },
  {
    id: "R10",
    lesson: "أنواع الصخور",
    type: "mcq",
    level: "تذكر",
    question: "ما العاملان الأساسيان اللذان يحولان الصخور القديمة إلى صخور متحولة دون أن تنصهر؟",
    choices: [
      { letter: "أ", text: "الضغط الكبير والحرارة المرتفعة" },
      { letter: "ب", text: "التبخر والرياح" },
      { letter: "ج", text: "الأمطار والثلوج" },
      { letter: "د", text: "الانصهار الكلي والتبريد" }
    ],
    correct_letter: "أ",
    explanation: "تتكون الصخور المتحولة بتعرض الصخور القديمة لضغط كبير وحرارة مرتفعة (تحت درجة الانصهار)."
  },
  {
    id: "R11",
    lesson: "أنواع الصخور",
    type: "mcq",
    level: "تطبيق",
    question: "عند تعرض الحجر الجيري لضغط كبير وحرارة مرتفعة دون انصهار، فإنه يتحول إلى صخر متحول غير متورّق هو:",
    choices: [
      { letter: "أ", text: "الرخام" },
      { letter: "ب", text: "النايس" },
      { letter: "ج", text: "الأردواز" },
      { letter: "د", text: "البازلت" }
    ],
    correct_letter: "أ",
    explanation: "يتحول الحجر الجيري إلى الرخام (وهو صخر متحول غير متورّق متجانس اللون)."
  },
  {
    id: "R12",
    lesson: "أنواع الصخور",
    type: "tf",
    level: "تذكر",
    question: "صح أم خطأ: تتميز الصخور المتحولة المتورّقة (مثل الأردواز والنايس) بوجود طبقات ورقية متتالية تشبه الأوراق.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ الصخور المتورقة لها طبقات ورقية وأشرطة ملونة منتظمة، بعكس غير المتورقة كالرخام."
  },
  {
    id: "R13",
    lesson: "أنواع الصخور",
    type: "figure",
    level: "فهم",
    svg: `<svg viewBox="0 0 300 140" width="300" height="140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="دورة الصخر">
      <rect width="300" height="140" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="18" y="42" width="76" height="40" rx="10" fill="#fef2f2" stroke="#dc2626"/>
      <text x="56" y="66" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="800" fill="#991b1b">صخر متحول</text>
      <path d="M 98 62 L 136 62" stroke="#475569" stroke-width="2.2"/>
      <polygon points="136,62 129,58 129,66" fill="#475569"/>
      <text x="117" y="52" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11" font-weight="800" fill="#dc2626">؟</text>
      <rect x="140" y="42" width="60" height="40" rx="10" fill="#ffedd5" stroke="#ea580c"/>
      <text x="170" y="66" text-anchor="middle" font-family="Cairo,sans-serif" font-size="12" font-weight="800" fill="#9a3412">صهارة</text>
      <path d="M 204 62 L 234 62" stroke="#475569" stroke-width="2.2"/>
      <polygon points="234,62 227,58 227,66" fill="#475569"/>
      <rect x="238" y="42" width="48" height="40" rx="10" fill="#fee2e2" stroke="#b91c1c"/>
      <text x="262" y="66" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="800" fill="#7f1d1d">ناري</text>
      <text x="150" y="116" text-anchor="middle" font-family="Cairo,sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">تحوّل الصخر المتحول إلى صخر ناري في دورة الصخر</text>
    </svg>`,
    question: "في المخطط المجاور من دورة الصخر، ما العملية التي تحوّل الصخر المتحول إلى صهارة مكان علامة (؟)؟",
    choices: [
      { letter: "أ", text: "الانصهار الكلي بفعل الحرارة الشديدة" },
      { letter: "ب", text: "التجوية والتعرية" },
      { letter: "ج", text: "التراص والتلاحم" },
      { letter: "د", text: "التبخر والترسيب" }
    ],
    correct_letter: "أ",
    explanation: "يتحول الصخر المتحول إلى صهارة عندما ينصهر كلياً بفعل الحرارة الشديدة في الأعماق، ثم تبرد الصهارة لتعطي صخراً نارياً."
  },
  {
    id: "R14",
    lesson: "أنواع الصخور",
    type: "mcq",
    level: "تذكر",
    question: "ما اسم النموذج الذي يصف تغير الصخور باستمرار من نوع إلى آخر عبر ملايين السنين؟",
    choices: [
      { letter: "أ", text: "دورة الصخر" },
      { letter: "ب", text: "مقياس موهس" },
      { letter: "ج", text: "الشكل البلوري" },
      { letter: "د", text: "الانفصام" }
    ],
    correct_letter: "أ",
    explanation: "دورة الصخر هي النموذج الذي يصف كيفية تحوّل الصخور بين الأنواع الثلاثة (نارية، رسوبية، متحولة) باستمرار."
  },
  {
    id: "R15",
    lesson: "أنواع الصخور",
    type: "tf",
    level: "فهم",
    question: "صح أم خطأ: في الصخور الرسوبية يؤدي ثقل الرسوبيات وتخلل المياه الغنية بالمعادن إلى حدوث التراص والتلاحم.",
    choices: [
      { letter: "أ", text: "صح" },
      { letter: "ب", text: "خطأ" }
    ],
    correct_letter: "أ",
    explanation: "عبارة صحيحة؛ حيث تترص الحبيبات بفعل الوزن وتتلاحم بالمحاليل المعدنية لتصبح صخراً رسوبياً."
  }
];
