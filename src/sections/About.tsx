import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const EASE: [number, number, number, number] = [0.33, 1, 0.68, 1];

const buildingNow = [
  'Synthetic Data Generation',
  'ETL Pipelines',
  'Multi-Agent Orchestration',
  'AI Keyboard — DSA context awareness',
];

function SectionHeading({ text }: { text: string }) {
  const shouldReduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  return (
    <div ref={ref} style={{ overflow: 'hidden', marginBottom: '2rem' }}>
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

export default function About() {
  const shouldReduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const cardY = useTransform(scrollYProgress, [0, 1], ['30px', '-30px']);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        padding: 'clamp(6rem, 12vw, 10rem) 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <SectionHeading text="My Journey" />

      <div
        ref={ref}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}
      >
        {/* Bio column */}
        <div>
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {[
              "I'm Dev Khera — a developer who fell into programming at 14 and never looked back. What started with learning Java, Python, and C++ basics turned into a deep obsession with building things that actually matter to the industry.",
              "The best feeling in the world is writing something on a machine and watching it execute exactly as you intended. What motivates me is building worthy solutions — not demos, not toys, but real systems.",
              "Right now, I'm deep at the intersection of context engineering and AI infrastructure — figuring out how agents remember, reason, and act reliably at scale.",
            ].map((para, i) => (
              <motion.p
                key={i}
                initial={shouldReduce ? false : { opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.1, ease: EASE }}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.025rem',
                  lineHeight: 1.8,
                  color: 'var(--text-secondary)',
                }}
              >
                {para}
              </motion.p>
            ))}

            <motion.div
              initial={shouldReduce ? false : { opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
              style={{ paddingTop: '0.5rem' }}
            >
              <a
                href="https://drive.google.com/file/d/1U58bidXdH62oavUGzYjbYfcWU69naZrS/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ display: 'inline-flex' }}
              >
                Download CV
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Building now */}
        <motion.div
          style={shouldReduce ? {} : { y: cardY }}
          initial={shouldReduce ? false : { opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
        >
          {/* Status */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '2rem',
              padding: '0.4rem 0.9rem',
              borderRadius: '100px',
              background: 'rgba(34,197,94,0.06)',
              border: '1px solid rgba(34,197,94,0.2)',
            }}
          >
            <div className="status-dot" aria-hidden="true" />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#4ade80', letterSpacing: '0.05em' }}>
              Open to opportunities
            </span>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.8rem',
              fontWeight: 600,
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              marginBottom: '1.25rem',
            }}
          >
            Building now
          </p>

          <div
            style={{
              borderLeft: '1px solid var(--border)',
              paddingLeft: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            {buildingNow.map((item, i) => (
              <motion.div
                key={item}
                initial={shouldReduce ? false : { opacity: 0, x: 16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.08, ease: EASE }}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--accent)',
                    marginTop: '0.25rem',
                    flexShrink: 0,
                  }}
                >
                  →
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                  }}
                >
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
