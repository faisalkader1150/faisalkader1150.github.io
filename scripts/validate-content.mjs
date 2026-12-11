import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const content = JSON.parse(fs.readFileSync(path.join(root, 'content/portfolio.json'), 'utf8'));
const research = JSON.parse(fs.readFileSync(path.join(root, 'content/research.json'), 'utf8'));
assert(content.profile?.name, 'Profile name is required');
assert(Array.isArray(content.projects), 'Projects must be an array');
const localFiles = new Set();
function walk(value) {
  if (typeof value === 'string') {
    assert(!/supabase\.co|\/storage\/v1\//i.test(value), 'Content must not depend on hosted Supabase media');
    if (value.startsWith('/media/')) localFiles.add(value);
  } else if (Array.isArray(value)) value.forEach(walk);
  else if (value && typeof value === 'object') Object.values(value).forEach(walk);
}
walk(content);
walk(research);
assert(research.title && research.supervisor?.name, 'Research title and supervisor are required');
assert.equal(new URL(research.supervisor.url).hostname, 'pure.bit.edu.cn', 'Use the official supervisor profile');
assert.deepEqual(research.gallery.map(group => group.id), ['simulation', 'microscopy', 'raman']);
const researchAssets = [];
function checkResearch(value) {
  if (typeof value === 'string') {
    assert(!/\d|(?:^|\s)[A-Z]:[\\/]|\.mph\b|\.docx\b|\.tiff?\b|\.csv\b/i.test(value.replace(/\.mp4$/, '')), 'Public research text must exclude numbers and private source references');
  } else if (Array.isArray(value)) value.forEach(checkResearch);
  else if (value && typeof value === 'object') Object.values(value).forEach(checkResearch);
}
checkResearch(research);
for (const group of research.gallery) {
  assert(group.images.length > 0, 'Each research category needs an image');
  for (const image of group.images) {
    assert(image.title && image.alt && image.caption, 'Research images need titles, alt text and captions');
    assert(/^\/media\/research\/[a-z-]+\.(?:png|webp)$/.test(image.src), 'Research assets must use neutral names');
    researchAssets.push(image.src);
  }
}
assert.equal(researchAssets.length, new Set(researchAssets).size, 'Duplicate research images');
assert(Array.isArray(research.animations) && research.animations.length > 0, 'Research animations are required');
for (const clip of research.animations) {
  assert(clip.title && clip.caption, 'Research videos need titles and captions');
  assert(/^\/media\/research\/[a-z-]+\.mp4$/.test(clip.src), 'Videos must use neutral names');
  assert(/^\/media\/research\/[a-z-]+\.png$/.test(clip.poster), 'Videos need a redacted poster image');
}
for (const file of localFiles) {
  const target = path.resolve(root, 'public', file.slice(1));
  assert(target.startsWith(path.resolve(root, 'public') + path.sep), 'Invalid local media path');
  const bytes = fs.readFileSync(target);
  assert(bytes.length > 0, `Empty media: ${file}`);
  if (file.endsWith('.pdf')) assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
}
console.log(`Content checked: ${content.projects.length} projects; ${localFiles.size} local media files; ${researchAssets.length} qualitative research images; ${research.animations.length} animations; no numerical research labels or Supabase media URLs.`);
