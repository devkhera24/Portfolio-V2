import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { education } from '../data/education';

const EASE: [number, number, number, number] = [0.33, 1, 0.68, 1];

function SectionHeading({ text }: { text: string }) {
  const shouldReduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  return (
    <div ref={ref} style={{ overflow: 'hidden', marginBottom: '3rem' }}>
      <motion.h2
        initial={shouldReduce ? false : { y: '105%' }}
        animate={inView ? { y: 0 } : {}}
        transition={{ duration: 0.75, ease: EASE }}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
          color: 'var(--text-primary)',
          margin: 0,
        }}
      >
        {text}
      </motion.h2>
    </div>
  );
}

export default function Education() {
  const shouldReduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section
      id="education"
      style={{
        padding: 'clamp(6rem, 12vw, 10rem) 2rem',
        background: 'rgba(255,255,255,0.015)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <SectionHeading text="Education" />

        <div
          ref={ref}
          style={{
            position: 'relative',
            paddingLeft: '2.5rem',
            maxWidth: '720px',
          }}
        >
          {/* Vertical timeline line */}
          <motion.div
            className="timeline-line"
            initial={shouldReduce ? false : { scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, ease: EASE }}
            style={{ transformOrigin: 'top' }}
          />

          {education.map((entry, i) => (
            <motion.div
              key={entry.institution}
              initial={shouldReduce ? false : { opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.12, ease: EASE }}
              style={{
                position: 'relative',
                paddingBottom: i < education.length - 1 ? '2.75rem' : 0,
                paddingLeft: '1.5rem',
              }}
            >
              <div
                className="timeline-dot"
                style={{ position: 'absolute', left: '-1.25rem', top: '0.3rem' }}
                aria-hidden="true"
              />

              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--accent)',
                  letterSpacing: '0.1em',
                  display: 'block',
                  marginBottom: '0.35rem',
                }}
              >
                {entry.years}
              </span>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                  marginBottom: '0.5rem',
                }}
              >
                {entry.institution}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  lineHeight: 1.75,
                  color: 'var(--text-secondary)',
                }}
              >
                {entry.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
