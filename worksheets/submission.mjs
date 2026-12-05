export function lessonIdFor(lesson, slug) {
  return `${lesson.gradeId}_${slug.replaceAll('-', '_')}`;
}

export async function submitWorksheet(endpoint, payload, fetcher = fetch) {
  const url = new URL(endpoint);
  if (url.protocol !== 'https:' || url.hostname !== 'script.google.com' || !url.pathname.endsWith('/exec')) {
    throw new Error('واجهة التسليم غير مهيأة.');
  }
  const response = await fetcher(url, {
    method: 'POST',
    headers: {'Content-Type': 'text/plain;charset=UTF-8'},
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000)
  });
  if (!response.ok) throw new Error('تعذّر تأكيد الحفظ.');
  const result = await response.json();
  if (result?.status === 'duplicate') throw new Error('سُجّل تسليم سابق بهذا الاسم لهذا الدرس. راجع المعلم إن لم تكن قد سلّمت.');
  if (result?.status !== 'ok' || result.lessonId !== payload.lessonId ||
      result.max !== payload.answers.length || !Number.isInteger(result.score) || result.score < 0 || result.score > result.max) {
    throw new Error('لم يُؤكّد حفظ الورقة. حاول مجددًا أو راجع المعلم.');
  }
  return result;
}
