// Runs a callback once per element when it scrolls into view.
// Content is always visible: before the reveal, `.motion-ok` CSS only dims or offsets it,
// a class added in <head> when the visitor has not asked for reduced motion.
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function onReveal(selector: string, run: (el: HTMLElement) => void, threshold = 0.25): void {
  const elements = document.querySelectorAll<HTMLElement>(selector);
  if (elements.length === 0) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.setAttribute('data-revealed', ''));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        el.setAttribute('data-revealed', '');
        run(el);
      }
    },
    { threshold, rootMargin: '0px 0px -10% 0px' },
  );
  elements.forEach((el) => observer.observe(el));
}

/** Ease-out-expo, the one curve every reveal on the site uses. */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
