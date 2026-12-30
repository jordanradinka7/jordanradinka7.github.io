let activeRafId: number | null = null;

function cancelActiveScroll() {
  if (activeRafId !== null) {
    window.cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
}

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

export function smoothScrollToHash(hash: string): boolean {
  const target = document.querySelector(hash);
  if (!target) return false;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
    return true;
  }

  cancelActiveScroll();

  const scrollMarginTop = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
  const startY = window.scrollY;
  const targetY = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - scrollMarginTop
  );
  const delta = targetY - startY;

  if (Math.abs(delta) < 2) return true;

  const durationMs = Math.min(1050, Math.max(650, Math.round(Math.abs(delta) * 0.18)));

  const onUserInterrupt = () => {
    cancelActiveScroll();
    cleanupListeners();
  };

  const cleanupListeners = () => {
    window.removeEventListener('wheel', onUserInterrupt);
    window.removeEventListener('touchstart', onUserInterrupt);
  };

  window.addEventListener('wheel', onUserInterrupt, { passive: true, once: true });
  window.addEventListener('touchstart', onUserInterrupt, { passive: true, once: true });

  let startTime: number | null = null;
  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    const eased = easeInOutQuart(progress);

    window.scrollTo({ top: startY + delta * eased, behavior: 'instant' });

    if (progress < 1) {
      activeRafId = window.requestAnimationFrame(step);
    } else {
      activeRafId = null;
      cleanupListeners();
    }
  };

  activeRafId = window.requestAnimationFrame(step);
  return true;
}
