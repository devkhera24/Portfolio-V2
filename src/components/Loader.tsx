import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onDone: () => void;
}

export default function Loader({ onDone }: LoaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem('dk-loader-shown');
    if (alreadyShown) {
      setVisible(false);
      onDone();
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('dk-loader-shown', '1');
    }, 1600);

    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
          style={{
            position: 'fixed',
            inset: 0,
            background: '#080808',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          {/* D and K animate in separately */}
          <div style={{ display: 'flex', gap: '0.05em', overflow: 'hidden' }}>
            {['D', 'K'].map((letter, i) => (
              <motion.span
                key={letter}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.18, duration: 0.55, ease: [0.33, 1, 0.68, 1] }}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(5rem, 14vw, 9rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.06em',
                  lineHeight: 1,
                  color: i === 0 ? 'var(--text-primary)' : 'var(--accent)',
                  display: 'block',
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.5, duration: 0.7, ease: 'easeInOut' }}
            style={{
              height: '1px',
              background: 'linear-gradient(to right, transparent, var(--accent), transparent)',
              maxWidth: '200px',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
