/*
 * Photo strip in an endless loop (GSAP). The [data-marquee-track] moves left by its own width and
 * starts over; copies of the set sit next to it in the markup, so the loop has no end.
 *   - the strip's soft edges are a CSS mask (data-marquee = number of photos in the set)
 *   - runs while on screen, pauses under the mouse (touch: a tap pauses and resumes)
 *   - with reduced motion it stands still
 */
import { gsap } from 'gsap';

const SECONDS_PER_PHOTO = 3;
const PAUSE_TIME = 0.3; // slowing down and speeding up

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const cleanups = [...document.querySelectorAll<HTMLElement>('[data-marquee]')].map((strip) => {
    const track = strip.querySelector<HTMLElement>('[data-marquee-track]');
    if (!track) return () => {};

    const loop = gsap.to(track, {
      xPercent: -100,
      duration: Number(strip.dataset.marquee) * SECONDS_PER_PHOTO,
      ease: 'none',
      repeat: -1,
      paused: true,
    });
    const speed = (timeScale: number) => gsap.to(loop, { timeScale, duration: PAUSE_TIME, overwrite: true });

    let held = false;
    const onEnter = (event: PointerEvent) => void (event.pointerType === 'mouse' && speed(0));
    const onLeave = (event: PointerEvent) => void (event.pointerType === 'mouse' && speed(1));
    const onClick = (event: MouseEvent) => {
      if ((event as PointerEvent).pointerType === 'mouse') return;
      held = !held;
      speed(held ? 0 : 1);
    };
    strip.addEventListener('pointerenter', onEnter);
    strip.addEventListener('pointerleave', onLeave);
    strip.addEventListener('click', onClick);

    const observer = new IntersectionObserver(([entry]) => void loop.paused(!entry.isIntersecting));
    observer.observe(strip);

    return () => {
      observer.disconnect();
      strip.removeEventListener('pointerenter', onEnter);
      strip.removeEventListener('pointerleave', onLeave);
      strip.removeEventListener('click', onClick);
    };
  });

  return () => cleanups.forEach((fn) => fn());
});
