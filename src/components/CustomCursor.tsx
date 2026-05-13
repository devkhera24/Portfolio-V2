import { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onEnter = () => setIsHovering(true);
    const onLeave = () => setIsHovering(false);

    window.addEventListener('mousemove', onMove);

    const attach = () => {
      document.querySelectorAll('a, button, [data-cursor-hover]').forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };
    attach();

    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      observer.disconnect();
    };
  }, [x, y, isVisible]);

  return (
    <div className="custom-cursor">
      <motion.div
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          position: 'fixed',
          borderRadius: '50%',
          background: isHovering ? 'transparent' : 'var(--accent)',
          border: isHovering ? '1.5px solid var(--accent)' : 'none',
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          width: isHovering ? 40 : 14,
          height: isHovering ? 40 : 14,
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
      />
    </div>
  );
}
