import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, copyFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import posts, { blogRoutes, getVisiblePosts } from '../src/data/blog.js';
import { entryEffects } from '../src/data/entryEffects.js';

// Verify the teacher's required article counts and unique, sequential slugs.
assert.equal(posts.length, 8);
assert.equal(posts.filter(post => post.category === 'college').length, 4);
assert.equal(posts.filter(post => post.category === 'ojt').length, 3);
assert.equal(posts.filter(post => post.category === 'reflection').length, 1);
assert.equal(new Set(posts.map(post => post.slug)).size, posts.length);
posts.forEach((post, index) => {
  assert.equal(post.number, String(index + 1).padStart(2, '0'));
  assert.ok(post.sections.length && post.sections.every(section => section.paragraphs.length));
  assert.ok(post.takeaway && post.excerpt);
});
assert.equal(blogRoutes.length, 11);
assert.equal(new Set(blogRoutes.map(([route]) => route)).size, blogRoutes.length);

// Every article should have its own distinct decorative card scene.
assert.deepEqual(Object.keys(entryEffects).sort(), posts.map(post => post.slug).sort());
assert.equal(new Set(Object.values(entryEffects).map(effect => effect.type)).size, posts.length);

// Exercise the same filter function used by the journal archive.
assert.equal(getVisiblePosts('all', '').length, 8);
assert.equal(getVisiblePosts('college', '').length, 4);
assert.equal(getVisiblePosts('ojt', '').length, 3);
assert.equal(getVisiblePosts('reflection', '').length, 1);
assert.ok(getVisiblePosts('all', '  TASKUP ').some(post => post.slug === 'fourth-year'));
assert.equal(getVisiblePosts('all', 'no-such-article-999999').length, 0);

// Test the metadata generator with a temporary HTML fixture, not a Vite build.
const temp = await mkdtemp(join(tmpdir(), 'portfolio-blog-test-'));
try {
  await mkdir(join(temp, 'dist'));
  await copyFile(new URL('../index.html', import.meta.url), join(temp, 'dist/index.html'));
  const result = spawnSync(process.execPath, [resolve('scripts/postbuild.mjs')], {
    cwd: temp,
    env: { ...process.env, SITE_URL: 'https://example.com' },
    encoding: 'utf8'
  });
  assert.equal(result.status, 0, result.stderr);
  const sitemap = await readFile(join(temp, 'dist/sitemap.xml'), 'utf8');
  for (const [route] of blogRoutes) {
    const html = await readFile(join(temp, 'dist', route, 'index.html'), 'utf8');
    assert.ok(html.includes('<title>') && html.includes('Raymond Canela'));
    assert.ok(sitemap.includes(`<loc>https://example.com/${route}</loc>`));
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}
console.log('Passed: article counts, numbering, entry effect mappings, filters, route files, and sitemap generation.');
