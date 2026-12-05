import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { grade, lessons } from './week15.mjs';
for (const [slug, expected] of Object.entries({ 'moving-plates': [1,1,0,2,1,0,1,2,1,0], 'representative-elements': [1,2,0,1,2,0,1,2,0,1] })) {
  const lesson = lessons[slug];
  assert.equal(lesson.questions.length, 10);
  assert.deepEqual(lesson.questions.map(q => q[3]), expected);
  assert.equal(grade(lesson, expected).score, 10);
  assert.equal(grade(lesson, expected.map((a, i) => i === 0 ? (a + 1) % 3 : a)).score, 9);
  assert.equal(grade(lesson, expected.map(a => (a + 1) % 3)).score, 0);
  assert.throws(() => grade(lesson, expected.slice(1)));
  assert.throws(() => grade(lesson, expected.map((a,i)=>i===0?99:a)));
  const portal = await readFile(new URL('./index.html', import.meta.url), 'utf8');
  assert.ok(portal.includes(`practice.html?lesson=${slug}`));
  const studio = await readFile(new URL('../studio/index.html', import.meta.url), 'utf8');
  const entry = studio.split(`/${slug}', pages:`)[1]?.split(']},')[0];
  assert.equal((entry?.match(/id:'/g) || []).length, slug === 'moving-plates' ? 8 : 6);
}
console.log('Week 15: both quizzes, grading boundaries, portal and studio catalog verified');
