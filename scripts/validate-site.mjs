import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const pages = [
  'index.html',
  'notes/index.html',
  'solutions/index.html',
  'solutions/types/index.html',
  'practicals/index.html',
];
const errors = [];
const exists = async (file) => {
  try {
    const info = await stat(file);
    if (info.isDirectory()) {
      await stat(path.join(file, 'index.html'));
    }
    return true;
  } catch {
    return false;
  }
};
const resolveLocal = (from, target) => {
  const clean = target.split(/[?#]/, 1)[0];
  if (!clean || clean.startsWith('#') || /^(?:[a-z]+:|\/\/)/i.test(clean)) return null;
  return path.resolve(root, path.dirname(from), decodeURIComponent(clean));
};

for (const page of pages) {
  const html = await readFile(path.join(root, page), 'utf8');
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const target = match[1];
    const resolved = resolveLocal(page, target);
    if (resolved && !(await exists(resolved))) errors.push(`${page}: missing local link or asset "${target}"`);
  }
  for (const match of html.matchAll(/href=["']#([^"']+)["']/gi)) {
    if (!new RegExp(`\\bid=["']${match[1]}["']`).test(html)) {
      errors.push(`${page}: fragment "#${match[1]}" has no matching element`);
    }
  }
  if (!/<main\\b[^>]*id=["']main-content["']/.test(html)) errors.push(`${page}: missing main-content landmark`);
}

const jsFiles = [
  'assets/js/notes.js',
  'assets/js/solutions.js',
  'assets/js/solution-types.js',
  'assets/js/practicals.js',
];
for (const jsFile of jsFiles) {
  const source = await readFile(path.join(root, jsFile), 'utf8');
  for (const match of source.matchAll(/fetch\\(\\s*["']([^"']+)["']/g)) {
    const target = path.resolve(root, path.dirname(jsFile), match[1]);
    if (!(await exists(target))) errors.push(`${jsFile}: fetch target does not exist "${match[1]}"`);
  }
}

const notes = JSON.parse(await readFile(path.join(root, 'data/notes.json'), 'utf8'));
const solutions = JSON.parse(await readFile(path.join(root, 'data/solutions.json'), 'utf8'));
const activities = JSON.parse(await readFile(path.join(root, 'data/activities.json'), 'utf8'));
const chapterMap = JSON.parse(await readFile(path.join(root, 'data/chapter-map.json'), 'utf8'));
const canonical = new Map(chapterMap.units.map((unit) => [unit.unit_id, unit]));

for (const unit of notes.units) {
  if (!canonical.has(unit.unit_id)) errors.push(`notes.json: unit ${unit.unit_id} is absent from chapter-map.json`);
}
for (const unit of activities.chapters) {
  if (!canonical.has(unit.unit)) errors.push(`activities.json: unit ${unit.unit} is absent from chapter-map.json`);
  else if (canonical.get(unit.unit).activities_unit_id !== unit.unit) errors.push(`activities.json: unit ${unit.unit} does not match its canonical mapping`);
}
for (const chapter of solutions.chapters) {
  const parent = chapter.chapter_id.replace(/[a-z]$/, '');
  const mapping = canonical.get(parent);
  if (!mapping || !mapping.solution_chapter_ids.includes(chapter.chapter_id)) {
    errors.push(`solutions.json: chapter ${chapter.chapter_id} is not mapped to a canonical unit`);
  }
}
for (const unit of chapterMap.units) {
  if (!notes.units.some((item) => item.unit_id === unit.notes_unit_id)) errors.push(`chapter-map: missing notes unit ${unit.notes_unit_id}`);
  if (!activities.chapters.some((item) => item.unit === unit.activities_unit_id)) errors.push(`chapter-map: missing activity unit ${unit.activities_unit_id}`);
  for (const id of unit.solution_chapter_ids) {
    if (!solutions.chapters.some((item) => item.chapter_id === id)) errors.push(`chapter-map: missing solution chapter ${id}`);
  }
}

if (errors.length) {
  console.error('Site validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  const questionCount = solutions.chapters.reduce((total, chapter) =>
    total + chapter.sections.reduce((subtotal, section) => subtotal + section.items.length, 0), 0);
  console.log(`Site validation passed: ${pages.length} pages, ${chapterMap.units.length} canonical units, ${questionCount} solution questions, and all local navigation/data references resolved.`);
}
