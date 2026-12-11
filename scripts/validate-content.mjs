import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const content = JSON.parse(fs.readFileSync(path.join(root, 'content/portfolio.json'), 'utf8'));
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
for (const file of localFiles) {
  const target = path.resolve(root, 'public', file.slice(1));
  assert(target.startsWith(path.resolve(root, 'public') + path.sep), 'Invalid local media path');
  const bytes = fs.readFileSync(target);
  assert(bytes.length > 0, `Empty media: ${file}`);
  if (file.endsWith('.pdf')) assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
}
console.log(`Content checked: ${content.projects.length} projects; ${localFiles.size} local media files; no Supabase media URLs.`);
