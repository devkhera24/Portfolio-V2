import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Play, GitBranch, ExternalLink, Trophy, Wrench } from 'lucide-react';
import { projects, wipProjects } from '../data/projects';
import VideoModal from '../components/VideoModal';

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

interface ProjectCardProps {
  project: (typeof projects)[number];
  index: number;
  onPlayDemo: (url: string, title: string) => void;
  shouldReduce: boolean | null;
}

function DemoArea({
  demoUrl,
  title,
  onPlayDemo,
}: {
  demoUrl: string;
  title: string;
  onPlayDemo: (url: string, title: string) => void;
}) {
  return (
    <div
      onClick={demoUrl ? () => onPlayDemo(demoUrl, title) : undefined}
      style={{
        width: '100%',
        aspectRatio: '16/9',
        borderRadius: '10px',
        border: `1px solid ${demoUrl ? 'rgba(255,53,86,0.35)' : 'var(--border)'}`,
        background: demoUrl
          ? 'linear-gradient(135deg, rgba(255,53,86,0.08) 0%, rgba(0,0,0,0.5) 100%)'
          : 'rgba(255,255,255,0.02)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
        cursor: demoUrl ? 'pointer' : 'default',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxShadow: demoUrl ? '0 0 40px rgba(255,53,86,0.08)' : 'none',
      }}
      role={demoUrl ? 'button' : undefined}
      aria-label={demoUrl ? `Play ${title} demo` : undefined}
      onMouseEnter={(e) => {
        if (demoUrl) {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,53,86,0.7)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 60px rgba(255,53,86,0.18)';
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = demoUrl ? 'rgba(255,53,86,0.35)' : 'var(--border)';
        (e.currentTarget as HTMLElement).style.boxShadow = demoUrl ? '0 0 40px rgba(255,53,86,0.08)' : 'none';
      }}
    >
      {/* Grid overlay texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none',
        }}
      />

      {/* Play icon */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          background: demoUrl ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
          border: demoUrl ? 'none' : '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1,
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
      >
        <Play
          size={24}
          fill={demoUrl ? '#fff' : 'rgba(255,255,255,0.2)'}
          color={demoUrl ? '#fff' : 'rgba(255,255,255,0.2)'}
          style={{ marginLeft: 3 }}
        />
      </div>

      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: demoUrl ? 'var(--accent)' : 'var(--text-muted)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {demoUrl ? 'Watch Demo' : 'Demo Coming Soon'}
      </span>
    </div>
  );
}

function ProjectCard({ project, index, onPlayDemo, shouldReduce }: ProjectCardProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.06 });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={shouldReduce ? false : { opacity: 0, x: isEven ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE }}
      className="project-card"
      style={{
        minHeight: '80vh',
        padding: 'clamp(2.5rem, 5vw, 5rem) clamp(2rem, 4vw, 4rem)',
        borderRadius: '16px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(2rem, 4vw, 4rem)',
        alignItems: 'center',
        background: 'rgba(15,15,15,0.92)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Left: text content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Tags row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {project.tags.map((tag) => (
            <span key={tag} className="tag-chip">{tag}</span>
          ))}
        </div>

        {/* Badges */}
        {project.badges.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {project.badges.map((badge) => (
              <span key={badge} className="badge">
                <Trophy size={10} aria-hidden="true" />
                {badge}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <div style={{ overflow: 'hidden' }}>
          <motion.h2
            initial={shouldReduce ? false : { y: '105%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4.5vw, 3.75rem)',
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: '-0.04em',
              color: 'var(--text-primary)',
              margin: 0,
            }}
          >
            {project.title}
          </motion.h2>
        </div>

        {/* Impact */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.975rem',
            fontWeight: 500,
            color: 'var(--accent)',
            lineHeight: 1.55,
            borderLeft: '2px solid var(--accent)',
            paddingLeft: '0.875rem',
          }}
        >
          {project.impact}
        </p>

        {/* Description */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            lineHeight: 1.85,
            color: 'var(--text-secondary)',
          }}
        >
          {project.description}
        </p>

        {/* GitHub / Live buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline" aria-label={`${project.title} GitHub`} style={{ fontSize: '0.82rem', padding: '0.6rem 1.2rem' }}>
              <GitBranch size={13} aria-hidden="true" />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-outline" aria-label={`${project.title} live`} style={{ fontSize: '0.82rem', padding: '0.6rem 1.2rem' }}>
              <ExternalLink size={13} aria-hidden="true" />
              Live
            </a>
          )}
        </div>
      </div>

      {/* Right: demo area */}
      <div>
        <DemoArea
          demoUrl={project.demoUrl}
          title={project.title}
          onPlayDemo={onPlayDemo}
        />
      </div>
    </motion.div>
  );
}

function WipCard({ project, index, inView, shouldReduce }: { project: (typeof import('../data/projects').wipProjects)[number]; index: number; inView: boolean; shouldReduce: boolean | null }) {
  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
      style={{
        background: 'rgba(15,15,15,0.9)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '1.75rem',
        borderTop: '1px solid rgba(255,53,86,0.2)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* "Building" indicator */}
      <div
        style={{
          position: 'absolute',
          top: '1.25rem',
          right: '1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
        }}
      >
        <div className="status-dot" style={{ background: 'var(--accent)' }} aria-hidden="true" />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Building
        </span>
      </div>

      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
          fontWeight: 800,
          letterSpacing: '-0.025em',
          color: 'var(--text-primary)',
          marginBottom: '0.75rem',
          paddingRight: '5rem',
          lineHeight: 1.1,
        }}
      >
        {project.title}
      </h3>

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.875rem',
          lineHeight: 1.8,
          color: 'var(--text-secondary)',
          marginBottom: '1.25rem',
        }}
      >
        {project.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
        {project.tags.map((tag) => (
          <span key={tag} className="tag-chip">{tag}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const shouldReduce = useReducedMotion();
  const [modal, setModal] = useState<{ url: string; title: string } | null>(null);
  const { ref: wipRef, inView: wipInView } = useInView({ triggerOnce: true, threshold: 0.06 });

  return (
    <section
      id="projects"
      style={{
        padding: 'clamp(6rem, 12vw, 10rem) 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <SectionHeading text="Selected Work" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: 'clamp(5rem, 10vw, 8rem)' }}>
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onPlayDemo={(url, title) => setModal({ url, title })}
            shouldReduce={shouldReduce}
          />
        ))}
      </div>

      {/* Currently Working On */}
      <div ref={wipRef}>
        <div style={{ overflow: 'hidden', marginBottom: '0.75rem' }}>
          <motion.div
            initial={shouldReduce ? false : { y: '105%' }}
            animate={wipInView ? { y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
          >
            <Wrench size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                color: 'var(--text-primary)',
                margin: 0,
              }}
            >
              Currently Working On
            </h2>
          </motion.div>
        </div>

        <motion.p
          initial={shouldReduce ? false : { opacity: 0, y: 12 }}
          animate={wipInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.95rem',
            color: 'var(--text-secondary)',
            marginBottom: '2rem',
            lineHeight: 1.6,
          }}
        >
          Projects in active development — not shipped yet, but very much real.
        </motion.p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
            gap: '1.25rem',
          }}
        >
          {wipProjects.map((project, i) => (
            <WipCard
              key={project.id}
              project={project}
              index={i}
              inView={wipInView}
              shouldReduce={shouldReduce}
            />
          ))}
        </div>
      </div>

      <VideoModal
        open={modal !== null}
        url={modal?.url ?? ''}
        title={modal?.title ?? ''}
        onClose={() => setModal(null)}
      />
    </section>
  );
}
