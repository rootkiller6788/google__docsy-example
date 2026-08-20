import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// The `layout` front-matter value is a template name, not display text: it
// must never be localized. Docsy ships a `search` layout (theme/layouts/
// search.html) that renders the search-results section on the search pages;
// a translated value (e.g. the Persian "جستجو") resolves to no template, so
// the page silently falls back to the single-page layout and the search
// results never render. This test locks the search pages to the literal
// layout name.

const searchPages = ['content/en/search.md', 'content/fa/search.md', 'content/no/search.md'];

for (const rel of searchPages) {
  test(`search page ${rel} uses the literal "search" layout`, () => {
    const raw = readFileSync(fileURLToPath(new URL(`../${rel}`, import.meta.url)), 'utf8');
    const m = raw.match(/^layout:\s*(\S+)/m);
    assert.ok(m, 'has a layout front-matter field');
    assert.equal(m[1], 'search', 'layout must be the literal "search", not a translation');
  });
}
