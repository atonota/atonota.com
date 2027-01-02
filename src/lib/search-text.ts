/** Lower case without accents, so that "ISTANBUL", "istanbul" and "İstanbul" are the same search word. */
export const normal = (text: string) =>
  text.toLocaleLowerCase(document.documentElement.lang).normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i');
