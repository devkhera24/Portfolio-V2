import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ChevronDown } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/SocialIcons';
import heroImg from '../assets/portfolio.png';

const EASE: [number, number, number, number] = [0.33, 1, 0.68, 1];

export default function Hero() {
  const shouldReduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const stagger = (i: number) => ({
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.7, ease: EASE },
    },
  });

  return (
    <section
      id="home"
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '64px',
        zIndex: 1,
      }}
    >
      {/* Red glow accent */}
      <div
        style={{
          position: 'absolute',
          top: '5%',
          right: '-8%',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,53,86,0.06) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '3rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Left: text */}
        <motion.div
          style={shouldReduce ? { flex: '1 1 0', minWidth: 0 } : { y: textY, flex: '1 1 0', minWidth: 0 }}
        >
          {/* Name — clip reveal */}
          <div style={{ overflow: 'hidden', marginBottom: '1rem' }}>
            <motion.h1
              initial={shouldReduce ? false : { y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, ease: EASE }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(4rem, 10vw, 9rem)',
                fontWeight: 800,
                lineHeight: 0.92,
                letterSpacing: '-0.045em',
                margin: 0,
              }}
            >
              <span style={{ color: 'var(--text-primary)', display: 'block' }}>Dev</span>
              <span
                style={{
                  display: 'block',
                  background: 'linear-gradient(105deg, #ff3556 0%, #ff7a8a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Khera
              </span>
            </motion.h1>
          </div>

          {/* Typewriter */}
          <motion.div
            variants={stagger(1)}
            initial="hidden"
            animate="show"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1rem, 2.2vw, 1.6rem)',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              marginBottom: '1.1rem',
              minHeight: '2rem',
              letterSpacing: '-0.01em',
            }}
          >
            <TypeAnimation
              sequence={[
                'Context Engineer', 2200,
                'AI Builder', 2000,
                'Hackathon Winner', 2000,
                'Speaker', 2000,
              ]}
              wrapper="span"
              speed={60}
              repeat={Infinity}
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={stagger(2)}
            initial="hidden"
            animate="show"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: 'var(--text-secondary)',
              marginBottom: '2.25rem',
              lineHeight: 1.5,
            }}
          >
            Building systems that think.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={stagger(3)}
            initial="hidden"
            animate="show"
            style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', flexWrap: 'wrap', marginBottom: '2.25rem' }}
          >
            <a
              href="#projects"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View Projects
            </a>
            <a
              href="https://drive.google.com/file/d/1U58bidXdH62oavUGzYjbYfcWU69naZrS/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Download CV
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            variants={stagger(4)}
            initial="hidden"
            animate="show"
            style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}
          >
            {[
              { href: 'https://github.com/devkhera24', icon: <GitHubIcon size={19} />, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/dev-khera-522532272/', icon: <LinkedInIcon size={19} />, label: 'LinkedIn' },
              { href: 'mailto:kheradev4@gmail.com', icon: <MailIcon size={19} />, label: 'Email' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', display: 'flex', alignItems: 'center' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'; }}
              >
                {s.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Photo — 3/4 frame with red offset border */}
        <motion.div
          className="hero-photo-wrap"
          initial={shouldReduce ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.9, ease: EASE }}
          style={shouldReduce ? { flexShrink: 0 } : { y: imgY, flexShrink: 0 }}
        >
          <div
            style={{
              position: 'relative',
              width: 'clamp(200px, 22vw, 320px)',
              aspectRatio: '3/4',
            }}
          >
            {/* Offset accent border behind the image */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                border: '1px solid var(--accent)',
                borderRadius: '4px',
                transform: 'translate(12px, 12px)',
                zIndex: 0,
                opacity: 0.5,
              }}
            />
            <img
              src={heroImg}
              alt="Dev Khera"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                borderRadius: '4px',
                zIndex: 1,
                filter: 'contrast(1.05) brightness(0.95)',
                display: 'block',
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '1.75rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.35rem',
          color: 'var(--text-muted)',
          pointerEvents: 'none',
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={13} />
        </motion.div>
      </motion.div>
    </section>
  );
}
