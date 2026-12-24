/** Marks the link to the section being read, in any nav whose links carry data-target. */
export function spySections(nav: HTMLElement, onUpdate?: () => void) {
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[data-target]'));
  const targets = links.map((l) => document.getElementById(l.dataset.target!)).filter((t) => t !== null);
  const pick = () => {
    // Reading line: high enough that a short section is still current after jumping to it.
    const line = window.innerHeight * 0.25;
    const current = targets.findLast((t) => t.getBoundingClientRect().top <= line);
    for (const l of links) {
      const on = !!current && l.dataset.target === current.id;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'location');
      else l.removeAttribute('aria-current');
    }
    onUpdate?.();
  };
  window.addEventListener('scroll', pick, { passive: true });
  window.addEventListener('resize', pick, { passive: true });
  pick();
}
