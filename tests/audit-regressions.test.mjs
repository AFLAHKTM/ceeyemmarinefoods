import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const source = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('ERP sale fields have explicit label associations', () => {
  const modal = source('src/components/erp/ErpModals.tsx');
  for (const field of ['item', 'name', 'quantity', 'rate', 'total', 'customer']) {
    const fieldId = '{`${saleFieldPrefix}-' + field + '`}';
    assert.ok(modal.includes('htmlFor=' + fieldId), 'Missing label for ' + field);
    assert.ok(modal.includes('id=' + fieldId), 'Missing control ID for ' + field);
  }
});

test('ERP uses a named native modal and handles cancellation', () => {
  const modal = source('src/components/erp/ErpModals.tsx');
  assert.match(modal, /<dialog\s+ref=\{dialogRef\}\s+aria-labelledby=\{dialogTitleId\}/);
  assert.match(modal, /<h3 id=\{dialogTitleId\}/);
  assert.match(modal, /dialog\.showModal\(\)/);
  assert.match(modal, /onCancel=\{\(event\) => \{\s*event\.preventDefault\(\);\s*onClose\(\);/);
});

test('storefront metadata uses the Ceeyem brand spelling', () => {
  const layout = source('src/app/layout.tsx');
  assert.match(layout, /title: 'Ceeyem Marine Foods \| Fresh From The Sea, Prepared For Modern Life'/);
  assert.doesNotMatch(layout, /Ceeyme Marine Foods/);
});

test('storefront social controls link to configured profiles only', () => {
  const footer = source('src/components/layout/Footer.tsx');
  const gallery = source('src/components/community/SocialGrid.tsx');
  assert.match(footer, /href="https:\/\/instagram\.com\/ceeymemarine"/);
  assert.match(footer, /href="https:\/\/facebook\.com\/ceeymemarine"/);
  assert.match(gallery, /href="https:\/\/instagram\.com\/ceeymemarine"/);
  assert.doesNotMatch(footer + gallery, /href="https:\/\/(instagram|facebook|twitter|linkedin)\.com\/?"/);
  assert.doesNotMatch(gallery, /SOCIAL_POSTS\.map\(.*?=>\s*\(\s*<a\b/s);
});
