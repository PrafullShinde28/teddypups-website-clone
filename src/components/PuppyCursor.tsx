import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './PuppyCursor.css';

// Register useGSAP once so GSAP cleans up scoped tweens on unmount.
gsap.registerPlugin(useGSAP);

// Paw silhouette vector matching public/cursor/paw.svg.
const PAW_PATH =
  'M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5z' +
  'M19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71Z' +
  'M29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64Z' +
  'M45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56Z' +
  'M54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z';

export function PuppyCursor(): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Disable the custom cursor on touch devices or when reduced motion is preferred.
      const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!isFinePointer || prefersReducedMotion) {
        return;
      }

      document.body.classList.add('has-custom-cursor');

      const cursorEl = cursorRef.current;
      const trailContainer = trailContainerRef.current;
      if (!cursorEl || !trailContainer) return;

      // Use quickTo setters to update transforms directly without React re-renders.
      const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.12, ease: 'power2.out' });
      const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.12, ease: 'power2.out' });
      const rotTo = gsap.quickTo(cursorEl, 'rotation', { duration: 0.25, ease: 'power2.out' });

      // Track pointer distance to space out alternating paw prints.
      let prevX = NaN;
      let prevY = NaN;
      let accumulatedDistance = 0;
      let stepSide = 1;
      const STEP_DISTANCE = 42;
      const MAX_ACTIVE_PRINTS = 16;
      const activePrints: HTMLElement[] = [];

      // Align the pointer hotspot with the upper-left pad of the 32x32 SVG.
      const HOTSPOT_X = 9;
      const HOTSPOT_Y = 6;

      const handlePointerMove = (e: PointerEvent) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;

        const mouseX = e.clientX;
        const mouseY = e.clientY;

        xTo(mouseX - HOTSPOT_X);
        yTo(mouseY - HOTSPOT_Y);

        if (!cursorEl.classList.contains('is-visible')) {
          cursorEl.classList.add('is-visible');
        }

        // Skip trail calculations on the initial pointer sample.
        if (Number.isNaN(prevX)) {
          prevX = mouseX;
          prevY = mouseY;
          return;
        }

        const dx = mouseX - prevX;
        const dy = mouseY - prevY;
        const distance = Math.hypot(dx, dy);

        // Tilt the cursor slightly toward the current travel direction.
        if (distance > 2) {
          const moveAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
          const tilt = Math.max(-25, Math.min(25, (moveAngle + 18) * 0.15));
          rotTo(tilt);
        }

        accumulatedDistance += distance;

        // Spawn an alternating left/right paw print after each stride threshold.
        if (accumulatedDistance >= STEP_DISTANCE) {
          accumulatedDistance = 0;

          const baseAngle = Math.atan2(dy, dx);
          const walkAngle = baseAngle + Math.PI / 2;
          stepSide = -stepSide;
          const lateralOffset = 7 * stepSide;

          const printX = mouseX + Math.cos(walkAngle) * lateralOffset - 12;
          const printY = mouseY + Math.sin(walkAngle) * lateralOffset - 12;
          const rotationDegrees = (baseAngle * 180) / Math.PI + 90;

          createPawPrint(printX, printY, rotationDegrees);
        }

        prevX = mouseX;
        prevY = mouseY;
      };

      // Spawn a compositor-only paw print element and fade it out over one stride.
      const createPawPrint = (x: number, y: number, rotation: number) => {
        const printEl = document.createElement('div');
        printEl.className = 'puppy-trail-item';
        printEl.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 64 64">
            <path transform="rotate(-18 32 34)" fill="#C2622B" stroke="#2A170E" stroke-width="2.8" stroke-linejoin="round" d="${PAW_PATH}"/>
          </svg>
        `;

        trailContainer.appendChild(printEl);
        activePrints.push(printEl);

        gsap.set(printEl, {
          x,
          y,
          rotation,
          scale: 0.22,
          autoAlpha: 0,
        });

        const tl = gsap.timeline({
          onComplete: () => {
            const idx = activePrints.indexOf(printEl);
            if (idx > -1) activePrints.splice(idx, 1);
            if (printEl.parentNode) {
              printEl.parentNode.removeChild(printEl);
            }
          },
        });

        tl.to(printEl, {
          autoAlpha: 0.42,
          scale: 0.27,
          duration: 0.12,
          ease: 'power1.out',
        }).to(printEl, {
          autoAlpha: 0,
          scale: 0.22,
          duration: 0.5,
          delay: 0.45,
          ease: 'power2.in',
        });

        // Evict the oldest print to bound active DOM nodes and tweens.
        if (activePrints.length > MAX_ACTIVE_PRINTS) {
          const oldest = activePrints.shift();
          if (oldest && oldest.parentNode) {
            gsap.killTweensOf(oldest);
            oldest.parentNode.removeChild(oldest);
          }
        }
      };

      // Hide the custom paw over text inputs and enlarge it over interactive targets.
      const handlePointerOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;

        const isTextInput = target.matches?.(
          'input[type="text"], input[type="search"], input[type="email"], textarea, [contenteditable="true"]'
        );
        if (isTextInput) {
          cursorEl.style.opacity = '0';
          return;
        } else {
          cursorEl.style.opacity = '1';
        }

        const isClickable = target.closest?.(
          'a, button, summary, label, [role="button"], select, input[type="submit"], input[type="checkbox"], input[type="radio"]'
        );

        if (isClickable) {
          cursorEl.classList.add('is-hovering');
        } else {
          cursorEl.classList.remove('is-hovering');
        }
      };

      const handleMouseDown = () => {
        cursorEl.classList.add('is-pressed');
      };

      const handleMouseUp = () => {
        cursorEl.classList.remove('is-pressed');
      };

      const handleMouseLeave = () => {
        cursorEl.classList.remove('is-visible');
        document.body.classList.remove('has-custom-cursor');
      };

      const handleMouseEnter = () => {
        cursorEl.classList.add('is-visible');
        document.body.classList.add('has-custom-cursor');
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerover', handlePointerOver, { passive: true });
      window.addEventListener('mousedown', handleMouseDown, { passive: true });
      window.addEventListener('mouseup', handleMouseUp, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
      document.addEventListener('mouseenter', handleMouseEnter);

      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerover', handlePointerOver as EventListener);
        window.removeEventListener('mousedown', handleMouseDown);
        window.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('mouseleave', handleMouseLeave);
        document.removeEventListener('mouseenter', handleMouseEnter);
        document.body.classList.remove('has-custom-cursor');

        // Cancel any in-flight trail tweens before removing elements.
        activePrints.forEach((el) => {
          gsap.killTweensOf(el);
          if (el.parentNode) el.parentNode.removeChild(el);
        });
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="puppy-cursor-container" aria-hidden="true">
      {/* Container where GSAP-animated walking paw prints are appended */}
      <div ref={trailContainerRef} className="puppy-trail-container" />

      {/* Main Puppy Paw Cursor Element */}
      <div ref={cursorRef} className="puppy-cursor-main">
        <svg
          className="paw-svg"
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 64 64"
        >
          <path
            transform="rotate(-18 32 34)"
            fill="#C2622B"
            stroke="#2A170E"
            strokeWidth="3.4"
            strokeLinejoin="round"
            d={PAW_PATH}
          />
        </svg>
      </div>
    </div>
  );
}

export default PuppyCursor;
