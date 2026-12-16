// Tailwind CDN -> paketlenmiş v4 taşıması (bulgu 6) için derleme çıktısı testleri.
// Çalıştırma: npm run build && node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const kok = new URL('..', import.meta.url).pathname;
const oku = (p) => readFileSync(join(kok, p), 'utf8');

assert.ok(existsSync(join(kok, 'dist/assets')), 'dist yok: önce npm run build');
const cssDosya = readdirSync(join(kok, 'dist/assets')).find((f) => f.endsWith('.css'));
const css = cssDosya ? oku('dist/assets/' + cssDosya) : '';
const kaynakHtml = oku('index.html');
const distHtml = oku('dist/index.html');

test('derlenmiş CSS dosyası var ve boş değil', () => {
  assert.ok(cssDosya);
  assert.ok(css.length > 5000);
});

test('index.html: Tailwind CDN, tailwind.config ve satır içi <style> yok', () => {
  assert.doesNotMatch(kaynakHtml, /cdn\.tailwindcss\.com/);
  assert.doesNotMatch(kaynakHtml, /tailwind\.config/);
  assert.doesNotMatch(kaynakHtml, /<style[\s>]/i);
});

test('dist/index.html: CDN betiği yok, CSS ve JS paketi bağlı', () => {
  assert.doesNotMatch(distHtml, /cdn\.tailwindcss\.com/);
  assert.match(distHtml, /<link[^>]+rel="stylesheet"[^>]+\.css/);
  assert.match(distHtml, /<script[^>]+type="module"[^>]+\.js/);
});

for (const sinif of ['animate-blob', 'animate-marquee', 'font-display', 'bg-brand-500', 'glass-dark', 'glass-card', 'mask-gradient']) {
  test(`CSS içinde .${sinif} var`, () => {
    assert.ok(css.includes(sinif), sinif);
  });
}

test('CSS içinde @keyframes marquee ve blob tanımlı', () => {
  assert.match(css, /@keyframes marquee/);
  assert.match(css, /@keyframes blob/);
});

test('tema değişkenleri: brand renkleri ve yazı tipleri', () => {
  assert.match(css, /--color-brand-500/);
  assert.match(css, /--font-display/);
  assert.match(css, /--font-sans/);
});

test('animasyon değişkenleri tanımlı (5 adet)', () => {
  const adet = (css.match(/--animate-[a-z-]+:/g) || []).length;
  assert.ok(adet >= 5, `bulunan: ${adet}`);
});

test('Tailwind temel (preflight) katmanı CSS içinde', () => {
  assert.match(css, /box-sizing:\s*border-box/);
});

test('[regresyon] importmap hâlâ duruyor (Y5 yönetici kararı; sessizce silinmemeli)', () => {
  assert.match(kaynakHtml, /type="importmap"/);
});
