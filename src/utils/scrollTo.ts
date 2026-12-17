// Ortak kaydırma yardımcıları: sabit üst menünün (80 px) altında kalmadan bölüme gider.
export const HEADER_OFFSET = 80;

const kaydirmaDavranisi = (): ScrollBehavior =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';

/** Verilen kimlikteki bölüme kaydırır. Bölüm yoksa false döner. */
export const scrollToSection = (id: string): boolean => {
  const element = document.getElementById(id);
  if (!element) return false;
  const top = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top, behavior: kaydirmaDavranisi() });
  return true;
};

/** Sayfanın en üstüne kaydırır. */
export const scrollToTop = (): void => {
  window.scrollTo({ top: 0, behavior: kaydirmaDavranisi() });
};
