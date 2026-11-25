/*
 * Counter (GSAP ScrollTrigger): the number runs from 0 to data-counter in 2 seconds, once, when the
 * block scrolls into view — 0+ → 640K+ → 1.37M+ → the original text ("2M+").
 * The markup holds the final text, so nothing changes without JS or with reduced motion.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const DURATION = 2;
// same start as the scroll reveal
const START = 'clamp(top 88%)';

gsap.registerPlugin(ScrollTrigger);

const format = (value: number) => {
  // floor: never show a rounded-up figure early
  if (value >= 1e6) return `${(Math.floor(value / 1e4) / 100).toFixed(2)}M+`;
  if (value >= 1e3) return `${Math.floor(value / 1e3)}K+`;
  return `${Math.floor(value)}+`;
};

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const restore = [...document.querySelectorAll<HTMLElement>('[data-counter]')].map((el) => {
    const finalText = el.textContent ?? '';
    const counter = { value: 0 };
    const showFinal = () => {
      el.textContent = finalText;
    };

    el.textContent = format(0);
    gsap.to(counter, {
      value: Number(el.dataset.counter),
      duration: DURATION,
      ease: 'power1.out',
      onUpdate: () => {
        el.textContent = format(counter.value);
      },
      onComplete: showFinal,
      scrollTrigger: { trigger: el, start: START, once: true },
    });

    window.addEventListener('beforeprint', showFinal);
    return () => {
      window.removeEventListener('beforeprint', showFinal);
      showFinal();
    };
  });

  return () => restore.forEach((fn) => fn());
});
