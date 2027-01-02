// Turkish buttons and choices address the visitor formally: "Açın", never "Aç".
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const INFORMAL = /(^| )(aç|ayır|başla|başlat|bağla|bırak|birleştir|çıkar|devam et|dön|durdur|geç|göster|gönder|indir|iste|kabul et|kal|kapat|kaydet|kopyala|kullan|paylaş|reddet|seç|sırala|tanıt|temizle|tut|ver)$/iu;

test('no Turkish button, link or choice speaks informally (when a build exists)', { skip: !existsSync('dist/tr') }, () => {
  const found = new Set();
  for (const file of readdirSync('dist/tr', { recursive: true }).filter((f) => f.endsWith('.html'))) {
    const html = readFileSync(`dist/tr/${file}`, 'utf8').replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '');
    for (const [, , inner] of html.matchAll(/<(button|summary|a|label)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
      const text = inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (text.length < 80 && INFORMAL.test(text)) found.add(`${file}: ${text}`);
    }
  }
  assert.deepEqual([...found], []);
});
