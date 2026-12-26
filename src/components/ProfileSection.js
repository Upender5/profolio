import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import styles from '../styles/HeroSection.module.css';
import { profile } from '../data/portfolio';

export default function ProfileSection() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <div className={styles.avatarRow}>
            <img src="/upender.jpg" alt={profile.name} className={styles.avatar} />
            <span className={styles.available}>
              <span className={styles.availableDot} />
              Immediate joiner
            </span>
          </div>
          <span className="eyebrow">{profile.tagline}</span>
          <h1 className={styles.name}>
            {profile.name.split(' ')[0]}{' '}
            <span className="gradient-text">
              {profile.name.split(' ').slice(1).join(' ')}
            </span>
          </h1>
          <p className={styles.role}>{profile.title}</p>
          <p className={styles.summary} style={{fontSize:".86rem",fontWeight:600,marginBottom:".85rem"}}>{profile.yearsExperience} experience · Hyderabad, India</p>
          <p className={styles.summary}>{profile.summary}</p>

          <div className={styles.actions}>
            <a href="/projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="mailto:kudurupakaupender157@gmail.com?subject=CV%20request" className="btn btn-ghost">Request CV</a>
            <a href="/contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>

          <div className={styles.social}>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a href={profile.socials.email} aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.window}>
            <div className={styles.windowBar}>
              <span /> <span /> <span />
              <code>backend-profile</code>
            </div>
            <svg
              viewBox="0 0 420 320"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.diagram}
              role="img"
              aria-label="Backend architecture overview"
            >
              {[
                { d: 'M 105 68 L 105 95' },
                { d: 'M 105 143 L 105 170' },
                { d: 'M 105 218 L 105 245' },
                { d: 'M 190 269 L 230 269' },
                { d: 'M 190 194 L 230 156', dashed: true },
              ].map((c, i) => (
                <g key={i}>
                  <path
                    d={c.d}
                    stroke="var(--border)"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray={c.dashed ? '5 5' : 'none'}
                  />
                  <circle r="4" fill={c.dashed ? 'var(--red)' : 'var(--cyan)'}>
                    <animateMotion
                      dur="1.8s"
                      repeatCount="indefinite"
                      path={c.d}
                      begin={`${i * 0.3}s`}
                    />
                    <animate
                      attributeName="opacity"
                      values="0;1;1;0"
                      dur="1.8s"
                      repeatCount="indefinite"
                      begin={`${i * 0.3}s`}
                    />
                  </circle>
                </g>
              ))}
              {[
                { x: 20, y: 20, label: 'React', sub: 'browser', c: 'var(--blue)' },
                { x: 20, y: 95, label: 'Express API', sub: 'JWT · RBAC', c: 'var(--cyan)' },
                { x: 20, y: 170, label: 'Service Layer', sub: 'business logic', c: 'var(--purple)' },
                { x: 20, y: 245, label: 'Repository', sub: 'Database access', c: 'var(--purple)' },
                { x: 230, y: 132, label: 'Redis · BullMQ', sub: 'cache · jobs', c: 'var(--red)' },
                { x: 230, y: 245, label: 'PostgreSQL', sub: 'persisted data', c: 'var(--green)' },
              ].map((n, i) => (
                <g key={i}>
                  <rect
                    x={n.x}
                    y={n.y}
                    width="170"
                    height="48"
                    rx="10"
                    fill="var(--surface)"
                    stroke={n.c}
                    strokeWidth="1.5"
                  />
                  <rect x={n.x} y={n.y} width="4" height="48" rx="2" fill={n.c} />
                  <text x={n.x + 16} y={n.y + 22} className="node-label">
                    {n.label}
                  </text>
                  <text x={n.x + 16} y={n.y + 38} className="node-sub">
                    {n.sub}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}