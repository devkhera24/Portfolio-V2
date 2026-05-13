import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/skills';

const EASE: [number, number, number, number] = [0.33, 1, 0.68, 1];

const categoryColor: Record<string, string> = {
  ai: '#ff3556',
  data: '#f97316',
  fullstack: '#a855f7',
};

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

export default function Skills() {
  const shouldReduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.06 });

  return (
    <section
      id="skills"
      style={{
        padding: 'clamp(6rem, 12vw, 10rem) 2rem',
        background: 'rgba(255,255,255,0.015)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <SectionHeading text="What I Build With" />

        <div ref={ref} style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', justifyContent: 'center' }}>
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={shouldReduce ? false : { opacity: 0, scale: 0.88, y: 30 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
              className="skill-card-tilt"
              style={{
                background: 'rgba(17,17,17,0.9)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '1.5rem',
                borderTop: `2px solid ${categoryColor[skill.category] ?? 'var(--accent)'}`,
                cursor: 'default',
                width: 'calc(33.33% - 0.84rem)',
                minWidth: '260px',
                maxWidth: '370px',
                flexGrow: 0,
                flexShrink: 0,
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '0.625rem',
                  letterSpacing: '-0.02em',
                }}
              >
                {skill.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  lineHeight: 1.75,
                  color: 'var(--text-secondary)',
                }}
              >
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
