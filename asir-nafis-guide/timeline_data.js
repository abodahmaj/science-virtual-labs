// Official Asir Education Executive Plan Timeline (1448H / 2026-2027)
(function () {
  const PHASES = [
    {
      id: 1,
      title: 'المرحلة الأولى: التقويم التشخيصي المركزي',
      owner: 'إدارة تقويم الأداء المعرفي والمهاري بوزارة التعليم',
      scope: '628 مدرسة',
      start: '2026-09-06',
      end: '2026-10-19',
      hijri: 'صفر – ربيع الآخر 1448هـ',
      greg: '6 سبتمبر – 19 أكتوبر 2026م',
      summary: 'تهيئة الملفات وقاعدة البيانات (6 سبتمبر)، تطبيق التقويم التشخيصي (7–10 سبتمبر)، تدقيق البيانات (13 سبتمبر)، وتحليلها لتوجيه المعالجة (19 أكتوبر).'
    },
    {
      id: 2,
      title: 'المرحلة الثانية: اختبار الأداء المعرفي والمهاري',
      owner: 'إدارة تقويم الأداء المعرفي والمهاري بتعليم عسير',
      scope: '628 مدرسة أولى بالتحسين',
      start: '2026-11-01',
      end: '2026-12-13',
      hijri: '21 – 25 جمادى الأولى 1448هـ (النتائج: 4 رجب)',
      greg: 'نوفمبر 2026م (إتاحة النتائج: 13 ديسمبر 2026م)',
      summary: 'إعداد الاختبار المرحلي وتطبيقه، ومتابعة الرصد الإلكتروني، وتحليل المهارات لتوجيه المعالجة الفردية عبر منصة asirexam.online/school.'
    },
    {
      id: 3,
      title: 'المرحلة الثالثة: الاختبارات الفترية المركزية',
      owner: 'إدارة تقويم الأداء المعرفي والمهاري بوزارة التعليم',
      scope: '628 مدرسة أولى بالتحسين',
      start: '2026-12-01',
      end: '2026-12-10',
      hijri: '21 – 30 جمادى الآخرة 1448هـ',
      greg: '1 – 10 ديسمبر 2026م',
      summary: 'الثالث المتوسط (1–3 ديسمبر: رياضيات، علوم، لغتي) وتسليم الرصد 7 ديسمبر؛ الثالث والسادس الابتدائي (6–8 ديسمبر) وتسليم الرصد 10 ديسمبر.'
    },
    {
      id: 4,
      title: 'المرحلة الرابعة: التوسع في الاختبارات المحاكية الستة',
      owner: 'إدارة تقويم الأداء المعرفي والمهاري بتعليم عسير',
      scope: 'جميع مدارس المنطقة ذات الصفوف المستهدفة',
      start: '2026-12-06',
      end: '2027-04-11',
      hijri: '26 جمادى الآخرة – 4 ذو القعدة 1448هـ',
      greg: '6 ديسمبر 2026م – 11 أبريل 2027م',
      summary: 'الاستعداد (6–10 ديسمبر)، ثم تطبيق 6 اختبارات محاكية (3 إلكترونية + 3 ورقية بالتناوب) بدورة معالجة كل أسبوعين، وتقييم مرحلي (18 فبراير) وختامي (11 أبريل).'
    }
  ];

  const MILESTONES = [
    {
      id: 'prep',
      kind: 'prep',
      title: 'مرحلة الاستعداد والتهيئة',
      mode: 'تهيئة',
      day: 'الأحد – الخميس',
      hijri: '26 جمادى الآخرة – 1 رجب 1448هـ',
      greg: '6 – 10 ديسمبر 2026م',
      date: '2026-12-06',
      endDate: '2026-12-10',
      note: 'اعتماد الخطة، تسمية المنسقين، واللقاء التعريفي يومي 9–10 ديسمبر.'
    },
    {
      id: 'sim1',
      kind: 'test',
      num: 1,
      title: 'الاختبار المحاكي 1',
      mode: 'إلكتروني',
      day: 'الأحد',
      hijri: '4 رجب 1448هـ',
      greg: '13 ديسمبر 2026م',
      date: '2026-12-13',
      note: 'رابط المنصة يُفتح وقت الاختبار ويستمر 24 ساعة؛ التصحيح آلي فوري.'
    },
    {
      id: 'sim2',
      kind: 'test',
      num: 2,
      title: 'الاختبار المحاكي 2',
      mode: 'ورقي',
      day: 'الاثنين',
      hijri: '19 رجب 1448هـ',
      greg: '28 ديسمبر 2026م',
      date: '2026-12-28',
      note: 'ملف PDF يصل قبل الاختبار بيوم؛ الرصد عبر نموذج Forms خلال 48 ساعة.'
    },
    {
      id: 'break1',
      kind: 'break',
      title: 'توقف / إجازة منتصف العام',
      mode: 'توقف',
      day: '—',
      hijri: '23 رجب – 10 شعبان 1448هـ',
      greg: '1 – 18 يناير 2027م',
      date: '2027-01-01',
      endDate: '2027-01-18',
      note: 'تُراعى الإجازة ضمن الجدول الزمني لدورة الأسبوعين.'
    },
    {
      id: 'sim3',
      kind: 'test',
      num: 3,
      title: 'الاختبار المحاكي 3',
      mode: 'إلكتروني',
      day: 'الاثنين',
      hijri: '17 شعبان 1448هـ',
      greg: '25 يناير 2027م',
      date: '2027-01-25',
      note: 'تطبيق إلكتروني في معمل الحاسب أو الأجهزة اللوحية (90 دقيقة للمتوسط والسادس).'
    },
    {
      id: 'sim4',
      kind: 'test',
      num: 4,
      title: 'الاختبار المحاكي 4',
      mode: 'ورقي',
      day: 'الاثنين',
      hijri: '1 رمضان 1448هـ',
      greg: '8 فبراير 2027م',
      date: '2027-02-08',
      note: 'يوافق أول رمضان: يُراعى الدوام الرمضاني ويمكن نقله إلى الأربعاء 3 رمضان (10 فبراير) إن لزم.'
    },
    {
      id: 'mid',
      kind: 'eval',
      title: 'التقييم المرحلي',
      mode: 'تقييم',
      day: 'الخميس',
      hijri: '11 رمضان 1448هـ',
      greg: '18 فبراير 2027م',
      date: '2027-02-18',
      note: 'قياس التقدم النصفي قبل فترة التوقف الممتدة.'
    },
    {
      id: 'break2',
      kind: 'break',
      title: 'توقف / مراجعة ذاتية اختيارية',
      mode: 'مراجعة ذاتية',
      day: '—',
      hijri: '12 رمضان – 7 شوال 1448هـ',
      greg: '19 فبراير – 15 مارس 2027م',
      date: '2027-02-19',
      endDate: '2027-03-15',
      note: 'فاصل 6 أسابيع بين الرابع والخامس؛ تُرسل للطلبة خلالها مراجعة ذاتية اختيارية.'
    },
    {
      id: 'sim5',
      kind: 'test',
      num: 5,
      title: 'الاختبار المحاكي 5',
      mode: 'إلكتروني',
      day: 'الاثنين',
      hijri: '14 شوال 1448هـ',
      greg: '22 مارس 2027م',
      date: '2027-03-22',
      note: 'استئناف الاختبارات المحاكية بعد الإجازة إلكترونياً.'
    },
    {
      id: 'sim6',
      kind: 'test',
      num: 6,
      title: 'الاختبار المحاكي 6 (محاكاة شاملة)',
      mode: 'ورقي · محاكاة',
      day: 'الاثنين',
      hijri: '28 شوال 1448هـ',
      greg: '5 أبريل 2027م',
      date: '2027-04-05',
      note: 'محاكاة شاملة لنافس؛ إذا أُعلن بدء نافس قبل 12 أبريل 2027 يُدرس تقديمه إلى الاثنين 29 مارس.'
    },
    {
      id: 'final',
      kind: 'eval',
      title: 'التقييم الختامي وختام المتابعة',
      mode: 'ختامي',
      day: 'الأحد',
      hijri: '4 ذو القعدة 1448هـ',
      greg: '11 أبريل 2027م',
      date: '2027-04-11',
      note: 'رصد الأثر الختامي قبل انطلاق الاختبارات الوطنية نافس.'
    }
  ];

  function riyadhTodayYMD(refDate) {
    const d = refDate || new Date();
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Riyadh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(d);
    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    return `${map.year}-${map.month}-${map.day}`;
  }

  function parseYMD(ymd) {
    const [y, m, d] = ymd.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  }

  function diffDays(fromYMD, toYMD) {
    return Math.round((parseYMD(toYMD) - parseYMD(fromYMD)) / 86400000);
  }

  function formatRiyadhDates(refDate) {
    const d = refDate || new Date();
    let hijri = '';
    let greg = '';
    try {
      hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
        timeZone: 'Asia/Riyadh',
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(d);
    } catch {
      hijri = '';
    }
    try {
      greg = new Intl.DateTimeFormat('ar-SA', {
        timeZone: 'Asia/Riyadh',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(d);
    } catch {
      greg = riyadhTodayYMD(d);
    }
    return { hijri, greg };
  }

  function getStatus(refDate) {
    const today = riyadhTodayYMD(refDate);
    const dates = formatRiyadhDates(refDate);

    const phases = PHASES.map((p) => {
      let state = 'upcoming';
      if (today > p.end) state = 'done';
      else if (today >= p.start && today <= p.end) state = 'active';
      return { ...p, state };
    });

    const milestones = MILESTONES.map((m) => {
      const end = m.endDate || m.date;
      let state = 'upcoming';
      if (today > end) state = 'done';
      else if (today >= m.date && today <= end) state = 'active';
      const daysUntil = diffDays(today, m.date);
      return { ...m, state, daysUntil };
    });

    const testsOnly = milestones.filter((m) => m.kind === 'test');
    const nextTest = testsOnly.find((m) => m.daysUntil >= 0) || null;
    const activeBreak = milestones.find((m) => m.kind === 'break' && m.state === 'active') || null;
    const activePhase = phases.find((p) => p.state === 'active') || phases[phases.length - 1];
    const completedTestsCount = testsOnly.filter((m) => m.state === 'done').length;

    // Progress along the simulated phase (2026-12-06 .. 2027-04-11)
    const totalSpan = diffDays('2026-12-06', '2027-04-11');
    const elapsed = Math.max(0, Math.min(totalSpan, diffDays('2026-12-06', today)));
    const progressPct = Math.round((elapsed / totalSpan) * 100);

    return {
      today,
      dates,
      phases,
      milestones,
      testsOnly,
      nextTest,
      activeBreak,
      activePhase,
      completedTestsCount,
      progressPct
    };
  }

  function renderCompactBar(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const st = getStatus();
    const next = st.nextTest;
    const countdownLabel = !next
      ? 'اكتملت الاختبارات المحاكية الستة'
      : next.daysUntil === 0
      ? `اليوم موعد ${next.title} (${next.mode})`
      : next.daysUntil === 1
      ? `غداً: ${next.title} (${next.mode})`
      : `متبقي ${next.daysUntil} يوماً على ${next.title} (${next.mode} · ${next.greg})`;

    const rowsHtml = st.testsOnly.map((t) => {
      const badgeCls =
        t.state === 'done'
          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
          : next && t.id === next.id
          ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 border-amber-300 dark:border-amber-700'
          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
      const statusText =
        t.state === 'done' ? 'مكتمل ✓' : next && t.id === next.id ? (t.daysUntil === 0 ? 'اليوم ●' : `بعد ${t.daysUntil} يوم`) : 'قادم';
      return `
        <div class="p-2.5 rounded-xl border ${badgeCls} flex flex-col gap-1">
          <div class="flex items-center justify-between gap-1 text-[11px] font-black">
            <span>${t.title}</span>
            <span>${statusText}</span>
          </div>
          <div class="text-[11px] font-bold opacity-85">${t.mode} · ${t.greg}</div>
          <div class="text-[10px] opacity-75">${t.hijri}</div>
        </div>`;
    }).join('');

    el.innerHTML = `
      <div class="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="space-y-0.5">
            <div class="text-xs font-extrabold text-teal-700 dark:text-teal-300">📅 الجدول الزمني للاختبارات المحاكية (خطة عسير 1448هـ)</div>
            <div class="text-sm font-black text-slate-900 dark:text-slate-100">${countdownLabel}</div>
          </div>
          <button type="button" onclick="this.closest('div').parentElement.nextElementSibling.classList.toggle('hidden')"
            class="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            عرض / إخفاء الجدول (6 اختبارات)
          </button>
        </div>
        <div class="hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">${rowsHtml}</div>
      </div>`;
  }

  window.ASIR_NAFIS_PLAN = {
    PHASES,
    MILESTONES,
    getStatus,
    renderCompactBar
  };
})();
