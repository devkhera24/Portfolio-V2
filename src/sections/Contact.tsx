import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GitHubIcon, LinkedInIcon, TwitterXIcon, MailIcon } from '../components/SocialIcons';

const EASE: [number, number, number, number] = [0.33, 1, 0.68, 1];

const contactMethods = [
  {
    icon: <MailIcon size={22} />,
    label: 'Email',
    value: 'kheradev4@gmail.com',
    href: 'mailto:kheradev4@gmail.com',
    action: 'Send Mail',
  },
  {
    icon: <LinkedInIcon size={22} />,
    label: 'LinkedIn',
    value: '/in/dev-khera',
    href: 'https://www.linkedin.com/in/dev-khera-522532272/',
    action: 'Connect',
  },
  {
    icon: <TwitterXIcon size={22} />,
    label: 'Twitter',
    value: '@kheradev4',
    href: 'https://twitter.com/kheradev4',
    action: 'Follow',
  },
];

function SectionHeading({ text, accent }: { text: string; accent?: string }) {
  const shouldReduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  return (
    <div ref={ref} style={{ overflow: 'hidden', marginBottom: '1rem' }}>
      <motion.h2
        initial={shouldReduce ? false : { y: '105%' }}
        animate={inView ? { y: 0 } : {}}
        transition={{ duration: 0.75, ease: EASE }}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 7vw, 5.5rem)',
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: '-0.04em',
          color: 'var(--text-primary)',
          margin: 0,
        }}
      >
        {text}
        {accent && (
          <>
            <br />
            <span
              style={{
                background: 'linear-gradient(105deg, #ff3556 0%, #ff7085 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {accent}
            </span>
          </>
        )}
      </motion.h2>
    </div>
  );
}

export default function Contact() {
  const shouldReduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section
      id="contact"
      style={{
        padding: 'clamp(6rem, 12vw, 10rem) 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <SectionHeading text="Let's build" accent="something." />

      <motion.p
        initial={shouldReduce ? false : { opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-secondary)',
          fontSize: '1.05rem',
          marginBottom: '3.5rem',
          maxWidth: '500px',
          lineHeight: 1.7,
        }}
      >
        I'm always up for interesting conversations, collaborations, or just a chat about AI and systems.
      </motion.p>

      <div
        ref={ref}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: '1rem',
          marginBottom: '5rem',
        }}
      >
        {contactMethods.map((method, i) => (
          <motion.a
            key={method.label}
            href={method.href}
            target={method.href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="contact-card"
            style={{ display: 'block', textDecoration: 'none' }}
            aria-label={`${method.action} via ${method.label}`}
            initial={shouldReduce ? false : { opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
          >
            <div style={{ color: 'var(--accent)', marginBottom: '1rem' }}>{method.icon}</div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.1rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                marginBottom: '0.3rem',
              }}
            >
              {method.label}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                marginBottom: '1.25rem',
                wordBreak: 'break-all',
              }}
            >
              {method.value}
            </p>
            <span className="btn-outline" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem', display: 'inline-flex' }}>
              {method.action}
            </span>
          </motion.a>
        ))}
      </div>

      {/* Footer */}
      <footer
        style={{
          paddingTop: '2rem',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.25rem',
          textAlign: 'center',
        }}
      >
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          {[
            { href: 'https://github.com/devkhera24', icon: <GitHubIcon size={18} />, label: 'GitHub' },
            { href: 'https://www.linkedin.com/in/dev-khera-522532272/', icon: <LinkedInIcon size={18} />, label: 'LinkedIn' },
            { href: 'mailto:kheradev4@gmail.com', icon: <MailIcon size={18} />, label: 'Email' },
            { href: 'https://twitter.com/kheradev4', icon: <TwitterXIcon size={18} />, label: 'Twitter' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={s.label}
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s', display: 'flex', alignItems: 'center' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
            >
              {s.icon}
            </a>
          ))}
        </div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
          © 2025 Dev Khera — Built with React
        </p>
      </footer>
    </section>
  );
}
