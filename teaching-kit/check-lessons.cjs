// Usage: node check-lessons.cjs course.json (or a trusted CommonJS lesson array)
const assert = require('node:assert/strict');
const path = require('node:path');

function check(lessons) {
  assert(Array.isArray(lessons) && lessons.length, 'Provide a nonempty lesson array');
  const ids = new Set();
  const clean = value => typeof value === 'string' && value.trim().length > 0;
  for (const lesson of lessons) {
    const {id} = lesson;
    assert(typeof id === 'string' && /^[a-z][a-z0-9-]*$/.test(id) && !ids.has(id), 'Invalid or repeated ID: ' + id);
    ids.add(id);
    for (const key of ['group','title','goal','recall','guest','why','variation','cues','output','bridge'])
      assert(clean(lesson[key]), id + ' needs ' + key);
    assert(Number.isInteger(lesson.minutes) && lesson.minutes > 0, id + ' needs a positive time estimate');
    for (const key of ['phrases','model']) {
      assert(Array.isArray(lesson[key]) && lesson[key].length >= 2, id + ' needs at least two ' + key);
      for (const pair of lesson[key]) assert(Array.isArray(pair) && pair.length === 2 && pair.every(clean), id + ' needs bilingual pairs');
    }
    assert(Array.isArray(lesson.choices) && lesson.choices.length >= 2 && lesson.choices.every(clean) &&
      new Set(lesson.choices).size === lesson.choices.length, id + ' needs distinct choices');
    assert(Number.isInteger(lesson.right) && lesson.right >= 0 && lesson.right < lesson.choices.length, id + ' has an invalid answer');
    assert(Array.isArray(lesson.rubric) && lesson.rubric.length === 3 && lesson.rubric.every(clean), id + ' needs three observable outcomes');
  }
  return ids.size;
}
module.exports = check;
if (require.main === module) {
  if (!process.argv[2]) throw Error('Pass a JSON or CommonJS lesson file');
  console.log('PASS · ' + check(require(path.resolve(process.argv[2]))) + ' lessons');
}
