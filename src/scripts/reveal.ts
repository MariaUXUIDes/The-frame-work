/*
 * Soft reveal on scroll (GSAP ScrollTrigger): 30px up + fade in.
 *   data-reveal        a block that appears on its own
 *   data-reveal-group  a grid; its [data-reveal-item] cards that enter together appear one by one
 * Blocks already on screen (or above it) when the page opens are left as they are, so nothing
 * flashes. Nothing is hidden without JS or with reduced motion.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const SHIFT = 30;
const DURATION = 0.6;
const STAGGER = 0.1;
// clamp: blocks at the very end of the page still start when the scroll reaches the bottom
const START = 'clamp(top 88%)';

gsap.registerPlugin(ScrollTrigger);

const belowScreen = (el: Element) => el.getBoundingClientRect().top >= window.innerHeight;

// matchMedia reverts everything if the user turns reduced motion on while the page is open
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', (context) => {
  const reveal = (targets: Element[]) => {
    const hidden = targets.filter(belowScreen);
    if (!hidden.length) return;

    gsap.set(hidden, { y: SHIFT, opacity: 0 });
    ScrollTrigger.batch(hidden, {
      start: START,
      once: true,
      onEnter: (batch) =>
        context.add(() => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: DURATION,
            stagger: STAGGER,
            ease: 'power2.out',
            clearProps: 'transform,translate,rotate,scale,opacity',
          });
        }),
    });
  };

  document.querySelectorAll('[data-reveal]').forEach((block) => reveal([block]));
  document
    .querySelectorAll('[data-reveal-group]')
    .forEach((group) => reveal([...group.querySelectorAll('[data-reveal-item]')]));
});
