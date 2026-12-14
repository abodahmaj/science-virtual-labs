// Shared UI module for Cognitive Performance Plan (Student & Teacher views)
(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cogBadge(cog) {
    return `<span class="inline-block px-2 py-0.5 rounded-md text-xs font-extrabold bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300 border border-red-200 dark:border-red-800">${esc(cog)}</span>`;
  }

  function getSavedMap(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}') || {};
    } catch {
      return {};
    }
  }

  function setSavedMap(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch {}
  }

  window.renderStudentCognitivePlan = function (containerId, studentCode) {
    const root = document.getElementById(containerId);
    const plan = window.COGNITIVE_PLAN;
    if (!root || !plan) return;

    const code = String(studentCode || '').trim().toUpperCase();
    const st = plan.studentsByCode[code];
    if (!st) {
      root.innerHTML = '';
      root.classList.add('hidden');
      return;
    }
    root.classList.remove('hidden');

    const isPerfect = st.score === 20;
    const missingIdxs = st.pts.map((v, i) => (v === 0 ? i : -1)).filter((i) => i >= 0);
    const storageKey = `cog_plan_done_${code}`;
    const saved = getSavedMap(storageKey);
    const postScore = localStorage.getItem(`cog_post_score_${code}`);

    // Domain pills
    const domPills = plan.domains.map((d) => {
      const got = d.idxs.reduce((acc, idx) => acc + st.pts[idx], 0);
      const tot = d.idxs.length;
      const full = got === tot;
      const cls = full
        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
        : got / tot >= 0.5
        ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300'
        : 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300';
      return `
        <div class="p-3 rounded-xl border ${cls}">
          <div class="text-xs font-bold opacity-85">${esc(d.name)}</div>
          <div class="text-base font-black mt-0.5">${full ? 'متقن بالكامل ✓' : `${got} / ${tot}`}</div>
        </div>`;
    }).join('');

    let bodyHtml = '';
    if (isPerfect) {
      bodyHtml = `
        <div class="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-sm font-bold">
          🌟 تهانينا! أتقنت جميع المهارات الـ 20 (20/20). هذه <strong>بطاقة التميز والإثراء العلمي</strong> الخاصة بك:
        </div>
        <div class="space-y-4">
          ${plan.enrichmentTasks.map((t, idx) => `
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-black px-2.5 py-1 rounded-lg bg-teal-700 text-white">التحدي ${idx + 1}</span>
                ${cogBadge(t.cog)}
              </div>
              <p class="font-bold text-blue-900 dark:text-blue-200 leading-relaxed">${esc(t.q)}</p>
              <textarea rows="2" placeholder="اكتب إجابتك العلمية هنا..." class="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:border-teal-600 focus:outline-none"></textarea>
              <button type="button" onclick="this.nextElementSibling.classList.toggle('hidden')" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
                تحقق من المعيار النموذجي
              </button>
              <div class="hidden p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-200">
                المعيار النموذجي: ${esc(t.ans)}
              </div>
            </div>
          `).join('')}
        </div>`;
    } else {
      const doneCount = missingIdxs.filter((idx) => saved[idx] === true).length;
      const domainsHtml = plan.domains.map((d) => {
        const miss = d.idxs.filter((idx) => st.pts[idx] === 0);
        if (!miss.length) return '';
        const progLink = d.programmed
          ? `<a href="./programmed/index.html?v=20261117&code=${encodeURIComponent(code)}" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition">🧭 راجع الشرح المصور في التعلم المبرمج</a>`
          : '';
        const itemsHtml = miss.map((qi) => {
          const item = plan.questions[qi];
          const prevAns = saved[`ans_${qi}`];
          const isSolvedCorrect = saved[qi] === true;
          return `
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3" id="cog-q-box-${qi}">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-xs font-black px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">مهارة س${item.num}: ${esc(item.skill)}</span>
                  ${cogBadge(item.cog)}
                </div>
                ${isSolvedCorrect ? '<span class="text-xs font-black text-emerald-600">✅ تم الإتقان</span>' : ''}
              </div>
              <p class="font-bold text-blue-900 dark:text-blue-200 text-sm sm:text-base leading-relaxed">${esc(item.q)}</p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${item.opts.map((opt, oi) => {
                  const picked = prevAns === oi;
                  const cls = picked
                    ? (oi === item.ansIdx ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200' : 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200')
                    : 'border-slate-200 dark:border-slate-700 hover:border-amber-500 bg-slate-50 dark:bg-slate-800/60';
                  return `<button type="button" onclick="window.__cogPick('${code}', ${qi}, ${oi})" class="text-right px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 transition ${cls}">${esc(opt)}</button>`;
                }).join('')}
              </div>
              <div id="cog-fb-${qi}" class="${prevAns !== undefined ? '' : 'hidden'} p-3 rounded-xl text-xs font-bold ${isSolvedCorrect ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800' : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800'}">
                ${prevAns !== undefined ? (isSolvedCorrect ? `✅ أحسنت! ${esc(item.exp)}` : `❌ حاول مجدداً — تلميح: ${esc(item.exp)}`) : ''}
              </div>
            </div>`;
        }).join('');

        return `
          <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="text-base font-black text-slate-900 dark:text-white">📌 ${esc(d.name)} <span class="text-xs font-bold text-rose-600 dark:text-rose-400">(${miss.length} مهارات مستهدفة)</span></h4>
              ${progLink}
            </div>
            <div class="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border-r-4 border-amber-500 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              <strong class="text-amber-800 dark:text-amber-300">مفتاح التذكير الذهبي:</strong> ${esc(d.key)}
            </div>
            <div class="space-y-3">${itemsHtml}</div>
          </div>`;
      }).join('');

      bodyHtml = `
        <div class="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs sm:text-sm font-bold text-indigo-900 dark:text-indigo-200">
          <span>تقدمك في المهارات المفقودة: <strong id="cog-prog-lbl">${doneCount} من ${missingIdxs.length}</strong></span>
          <span>الاختبار البعدي (الملحق 3): <strong>${postScore !== null ? `${postScore}/10` : 'لم يُنفذ بعد'}</strong></span>
        </div>
        <div class="space-y-4">${domainsHtml}</div>
        <div class="pt-2 border-t border-slate-200 dark:border-slate-700">
          <button type="button" onclick="window.__togglePostTest('${code}')" class="min-h-[44px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition">
            📝 فتح الاختبار البعدي السريع (10 أسئلة — قياس التحسن)
          </button>
          <div id="cog-post-test-box" class="hidden mt-4 space-y-3"></div>
        </div>`;
    }

    root.innerHTML = `
      <div class="bg-white dark:bg-slate-900 border-2 border-amber-300 dark:border-amber-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="text-xs font-extrabold px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">خطة قياس الأداء المعرفي</span>
            <h3 class="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-1.5">🎯 مساري الشخصي (${st.score} / 20 — ${Math.round(st.score / 20 * 100)}%)</h3>
          </div>
          <button type="button" onclick="document.getElementById('cog-plan-body').classList.toggle('hidden')" class="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-bold transition">
            إظهار / إخفاء التفاصيل
          </button>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">${domPills}</div>
        <div id="cog-asir-timeline-student"></div>
        <div id="cog-plan-body" class="space-y-4">${bodyHtml}</div>
      </div>`;
    if (window.ASIR_NAFIS_PLAN) {
      window.ASIR_NAFIS_PLAN.renderCompactBar('cog-asir-timeline-student');
    }
  };

  window.__cogPick = function (code, qi, oi) {
    const plan = window.COGNITIVE_PLAN;
    const item = plan.questions[qi];
    const storageKey = `cog_plan_done_${code}`;
    const saved = getSavedMap(storageKey);
    saved[`ans_${qi}`] = oi;
    saved[qi] = oi === item.ansIdx;
    setSavedMap(storageKey, saved);
    window.renderStudentCognitivePlan('cognitive-plan-card', code);
  };

  window.__togglePostTest = function (code) {
    const box = document.getElementById('cog-post-test-box');
    if (!box) return;
    box.classList.toggle('hidden');
    if (box.classList.contains('hidden') || box.dataset.built) return;
    box.dataset.built = '1';
    const post = window.COGNITIVE_PLAN.postTest;
    box.innerHTML = `
      <div class="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-4">
        <h4 class="font-black text-base text-indigo-900 dark:text-indigo-200">الاختبار البعدي السريع (10 أسئلة)</h4>
        ${post.map((q, idx) => `
          <div class="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-black text-slate-500">س${q.num} (${esc(q.dom)})</span>
              ${cogBadge(q.cog)}
            </div>
            <p class="font-bold text-sm text-blue-900 dark:text-blue-200">${esc(q.q)}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${q.opts.map((opt, oi) => `
                <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800">
                  <input type="radio" name="post_q_${idx}" value="${oi}" class="accent-indigo-600" />
                  <span>${esc(opt)}</span>
                </label>`).join('')}
            </div>
          </div>`).join('')}
        <button type="button" onclick="window.__gradePostTest('${code}')" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm transition">
          ✅ تصحيح الاختبار البعدي وحساب التحسن
        </button>
        <div id="cog-post-result" class="hidden p-4 rounded-xl font-bold text-sm"></div>
      </div>`;
  };

  window.__gradePostTest = function (code) {
    const post = window.COGNITIVE_PLAN.postTest;
    let score = 0;
    post.forEach((q, idx) => {
      const checked = document.querySelector(`input[name="post_q_${idx}"]:checked`);
      if (checked && Number(checked.value) === q.ansIdx) score++;
    });
    localStorage.setItem(`cog_post_score_${code}`, String(score));
    const res = document.getElementById('cog-post-result');
    if (res) {
      res.classList.remove('hidden');
      res.className = 'p-4 rounded-xl font-bold text-sm bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200';
      res.innerHTML = `نتيجتك في الاختبار البعدي: <strong>${score} / 10 (${score * 10}%)</strong> — ${score >= 8 ? 'تحسن ممتاز! أتقنت المهارات المستهدفة.' : 'تقدّم جيد، راجع المفاتيح الذهبية وحاول مجدداً.'}`;
    }
  };

  window.renderTeacherCognitiveDashboard = function (containerId) {
    const root = document.getElementById(containerId);
    const plan = window.COGNITIVE_PLAN;
    if (!root || !plan) return;

    const students = Object.values(plan.studentsByCode).sort((a, b) => b.score - a.score || a.num - b.num);
    const n = students.length;
    const mean = (students.reduce((s, x) => s + x.score, 0) / n).toFixed(2);
    const passCnt = students.filter((x) => x.score >= 10).length;
    const topCnt = students.filter((x) => x.score >= 18).length;

    const domBars = plan.domains.map((d) => {
      const pct = (students.reduce((acc, s) => acc + d.idxs.reduce((k, idx) => k + s.pts[idx], 0), 0) / (n * d.idxs.length)) * 100;
      const color = pct >= 65 ? 'bg-emerald-500' : pct >= 55 ? 'bg-amber-500' : 'bg-rose-500';
      return `
        <div class="space-y-1">
          <div class="flex justify-between text-xs font-bold">
            <span>${esc(d.name)}</span>
            <span>${pct.toFixed(1)}%</span>
          </div>
          <div class="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div class="h-full ${color}" style="width:${pct.toFixed(1)}%"></div>
          </div>
        </div>`;
    }).join('');

    const weakPills = plan.questions.map((q, qi) => {
      const pct = (students.reduce((acc, s) => acc + s.pts[qi], 0) / n) * 100;
      return { q, pct };
    }).filter((x) => x.pct <= 50).sort((a, b) => a.pct - b.pct).map((x) => `
      <span class="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-bold">
        س${x.q.num} (${x.pct.toFixed(1)}%): ${esc(x.q.skill)}
      </span>`).join('');

    root.innerHTML = `
      <div class="space-y-5">
        <div id="cog-asir-timeline-teacher"></div>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
            <div class="text-xs font-bold text-slate-500">عدد الطلاب (نظيف)</div>
            <div class="text-2xl font-black text-amber-600 mt-1">${n}</div>
          </div>
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
            <div class="text-xs font-bold text-slate-500">المتوسط العام</div>
            <div class="text-2xl font-black text-indigo-600 mt-1">${mean} / 20</div>
          </div>
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
            <div class="text-xs font-bold text-slate-500">نسبة الإتقان (≥10)</div>
            <div class="text-2xl font-black text-emerald-600 mt-1">${(passCnt / n * 100).toFixed(1)}% (${passCnt})</div>
          </div>
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
            <div class="text-xs font-bold text-slate-500">فئة التميز (18–20)</div>
            <div class="text-2xl font-black text-teal-600 mt-1">${(topCnt / n * 100).toFixed(1)}% (${topCnt})</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 class="text-base font-black">📊 إتقان المجالات الأربعة</h3>
            <div class="space-y-3">${domBars}</div>
          </div>
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 class="text-base font-black">⚠️ أضعف 8 مهارات (≤ 50%)</h3>
            <div class="flex flex-wrap gap-2">${weakPills}</div>
          </div>
        </div>

        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-base font-black">📋 مصفوفة المسارات الفردية (22 طالباً)</h3>
            <div class="flex flex-wrap gap-2">
              <input id="cog-t-filter" type="text" placeholder="بحث بالاسم أو الكود..." oninput="window.__filterTeacherCog()"
                class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold" />
              <select id="cog-t-tier" onchange="window.__filterTeacherCog()"
                class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold">
                <option value="all">جميع الفئات</option>
                <option value="top">التميز (20/20)</option>
                <option value="mid">دعم (10–19)</option>
                <option value="low">تدخل عاجل (&lt;10)</option>
              </select>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs sm:text-sm text-right border-collapse">
              <thead>
                <tr class="border-b-2 border-slate-200 dark:border-slate-700 text-slate-500">
                  <th class="py-2 px-2">الكود</th>
                  <th class="py-2 px-2">اسم الطالب</th>
                  <th class="py-2 px-2">الدرجة</th>
                  <th class="py-2 px-2">المهارات المفقودة / المسار</th>
                </tr>
              </thead>
              <tbody id="cog-t-tbody" class="divide-y divide-slate-100 dark:divide-slate-800"></tbody>
            </table>
          </div>
        </div>
      </div>`;

    window.__filterTeacherCog = function () {
      const q = (document.getElementById('cog-t-filter')?.value || '').trim();
      const tier = document.getElementById('cog-t-tier')?.value || 'all';
      const tbody = document.getElementById('cog-t-tbody');
      if (!tbody) return;
      const filtered = students.filter((s) => {
        if (q && !s.name.includes(q) && !s.code.includes(q.toUpperCase())) return false;
        if (tier === 'top' && s.score < 20) return false;
        if (tier === 'mid' && (s.score < 10 || s.score >= 20)) return false;
        if (tier === 'low' && s.score >= 10) return false;
        return true;
      });
      tbody.innerHTML = filtered.map((s) => {
        const miss = s.pts.map((v, i) => (v === 0 ? `س${i + 1}` : null)).filter(Boolean);
        const badge = s.score === 20
          ? '<span class="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-xs font-bold">بطاقة التميز والإثراء</span>'
          : esc(miss.join('، '));
        return `
          <tr>
            <td class="py-2 px-2 font-mono font-bold text-amber-700 dark:text-amber-300">${esc(s.code)}</td>
            <td class="py-2 px-2 font-bold">${esc(s.name)}</td>
            <td class="py-2 px-2 font-black">${s.score}/20</td>
            <td class="py-2 px-2">${badge}</td>
          </tr>`;
      }).join('');
    };
    window.__filterTeacherCog();
    if (window.ASIR_NAFIS_PLAN) {
      window.ASIR_NAFIS_PLAN.renderCompactBar('cog-asir-timeline-teacher');
    }
  };
})();
