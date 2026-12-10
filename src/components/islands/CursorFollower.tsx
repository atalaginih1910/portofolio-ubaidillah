import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(false);
  const interactiveRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 26, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 26, mass: 0.35 });

  useEffect(() => {
    const fineQuery = window.matchMedia('(pointer: fine)');

    const evaluate = () => {
      setEnabled(fineQuery.matches);
    };

    evaluate();
    fineQuery.addEventListener('change', evaluate);
    return () => fineQuery.removeEventListener('change', evaluate);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;

      const x = e.clientX;
      const y = e.clientY;

      // Core dot snaps instantaneously to exact mouse tip via translate3d
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }

      mouseX.set(x);
      mouseY.set(y);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target;
      const hoveredInteractive =
        target instanceof Element &&
        Boolean(target.closest('a, button, [role="tab"], .bracket-card'));

      if (hoveredInteractive !== interactiveRef.current) {
        interactiveRef.current = hoveredInteractive;
        setIsInteractive(hoveredInteractive);
      }
    };

    const handleHide = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', handleHide);
    document.documentElement.addEventListener('mouseleave', handleHide);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', handleHide);
      document.documentElement.removeEventListener('mouseleave', handleHide);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <MotionConfig reducedMotion="user">
      {/* Outer Spring Ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isInteractive ? 1.45 : 1,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-7 w-7 rounded-full border border-blue-400/50"
      />

      {/* Instant Core Blue Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          opacity: visible ? 1 : 0,
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
        }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_15px_#3B82F6] transition-opacity duration-150"
      />
    </MotionConfig>
  );
}
