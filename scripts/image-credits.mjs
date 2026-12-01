// Writes GORSEL-KAYNAKLARI.md (Turkish): source page, author, licence, download date and use of
// every photo, generated from src/data/images.yaml. Usage: npm run images:credits
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { IMAGE_DIR, imageReferences, loadRegistry, photoIsDemo } from '../src/lib/image-registry.mjs';

const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const LICENCES = {
  'Unsplash License': 'Unsplash Lisansı (https://unsplash.com/license)',
  'Pexels License': 'Pexels Lisansı (https://www.pexels.com/license/)',
  'Pixabay Content License': 'Pixabay İçerik Lisansı (https://pixabay.com/service/license-summary/)',
  'CC0 1.0': 'CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)',
  'Public Domain Mark 1.0': 'Kamu Malı İşareti 1.0 (https://creativecommons.org/publicdomain/mark/1.0/)',
};
const ROLES = { head: 'sayfa görseli ve kart görseli', person: 'kişi fotoğrafı', place: 'ofis fotoğrafı', other: 'bölüm görseli' };

/** Status line of one photo, in the same terms as the publish lock. */
function status(e) {
  if (e.demo) return 'örnek içerik (`demo: true`)';
  if (e.licence === 'Own photo') return 'sahibin kendi fotoğrafı';
  if (e.approved) return 'sahibi onayladı (`approved: true`)';
  return 'onay bekliyor (`approved: true` yazılmadı)';
}

/** "2026-12-01" becomes "1 Aralık 2026 Salı". */
export function turkishDate(iso) {
  const d = new Date(`${iso}T12:00:00Z`);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()} ${DAYS[d.getUTCDay()]}`;
}

export function creditsMarkdown(root = '.') {
  const registry = loadRegistry(root);
  const refs = imageReferences(root);
  const lines = [
    '# Görsel kaynakları',
    '',
    'Bu liste `npm run images:credits` komutuyla üretilir. Listeyi elle düzenlemeyin.',
    '',
    'Kaynak bilgisi `src/data/images.yaml` dosyasındadır. Bir fotoğrafı değiştirince önce o dosyayı güncelleyin. Sonra komutu yeniden çalıştırın.',
    '',
    `Sitede ${registry.length} fotoğraf var. Bunların ${registry.filter((e) => e.licence !== 'Own photo').length} tanesi ücretsiz bir fotoğraf sitesinden indirildi.`,
    '',
    `Örnek içerik listesinde ${registry.filter(photoIsDemo).length} fotoğraf var. Liste, onaylanmamış her hazır fotoğrafı gösterir.`,
    '',
    'Hazır bir kişi fotoğrafındaki kişi sitedeki adın sahibi değildir.',
    '',
  ];
  registry.forEach((e, i) => {
    const uses = refs.filter((r) => r.id === e.id).map((r) => `\`${r.path}\` (${ROLES[r.role]}${r.where === 'image' ? '' : `, ${r.where}`})`);
    lines.push(
      `## ${i + 1}. ${e.id}`,
      '',
      `- Dosya: \`${IMAGE_DIR}/${e.file}\``,
      `- Kaynak sayfası: ${e.page}`,
      `- Fotoğrafçı: ${e.author} (${e.author_page})`,
      `- Lisans: ${LICENCES[e.licence] ?? e.licence}`,
      `- İndirme tarihi: ${turkishDate(e.downloaded)}`,
      `- Kullanıldığı yerler: ${uses.length ? uses.join(', ') : 'kullanılmıyor'}`,
      `- Durum: ${status(e)}`,
      '',
    );
  });
  return lines.join('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  writeFileSync('GORSEL-KAYNAKLARI.md', creditsMarkdown());
  console.log(`GORSEL-KAYNAKLARI.md: ${loadRegistry().length} images`);
}
