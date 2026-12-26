import Link from 'next/link';
import styles from '../styles/ProjectCard.module.css';

const ACCENTS = {
  blue: 'var(--blue)',
  cyan: 'var(--cyan)',
  purple: 'var(--purple)',
  green: 'var(--green)',
  red: 'var(--red)',
};

const short = (s) => (s.length > 12 ? `${s.slice(0, 11)}…` : s);

// A compact animated "data flow" strip — a packet runs along the project's
// architecture nodes so every card shows motion before you click in.
function CardFlow({ project }) {
  const archNodes = project.architecture?.nodes || [];
  const nodes =
    archNodes.length >= 2
      ? archNodes.slice(0, 4).map((n) => ({ label: n.label, accent: n.accent }))
      : (project.stack || []).slice(0, 4).map((label, i) => ({
          label,
          accent: ['blue', 'cyan', 'purple', 'green'][i % 4],
        }));

  if (nodes.length < 2) return null;

  const W = 280;
  const padX = 26;
  const span = W - padX * 2;
  const xs = nodes.map((_, i) => padX + (span * i) / (nodes.length - 1));
  const railY = 15;
  const rail = `M ${xs[0]} ${railY} L ${xs[xs.length - 1]} ${railY}`;

  return (
    <div className={styles.flow} aria-hidden="true">
      <svg viewBox={`0 0 ${W} 40`} xmlns="http://www.w3.org/2000/svg">
        <path d={rail} stroke="var(--border)" strokeWidth="2" fill="none" />
        {/* flowing packet */}
        <circle r="4" fill="var(--cyan)">
          <animateMotion dur="2.6s" repeatCount="indefinite" path={rail} />
          <animate attributeName="opacity" values="0;1;1;0" dur="2.6s" repeatCount="indefinite" />
        </circle>
        {nodes.map((n, i) => {
          const color = ACCENTS[n.accent] || 'var(--cyan)';
          return (
            <g key={i}>
              <circle cx={xs[i]} cy={railY} r="6" fill="var(--surface)" stroke={color} strokeWidth="2" />
              <circle cx={xs[i]} cy={railY} r="2.5" fill={color} />
              <text x={xs[i]} y="35" textAnchor="middle" className={styles.flowLabel}>
                {short(n.label)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function ProjectCard({ project }) {
  return (
    <Link href={`/projects/${project.slug}`} className={`card ${styles.card}`}>
      <div className={styles.head}>
        <h3 className={styles.title}>{project.title}</h3>
        <span className={`chip ${project.kind === 'professional' ? 'tag-pro' : 'tag-personal'}`}>
          {project.status || (project.kind === 'professional' ? 'Professional' : 'Personal')}
        </span>
      </div>
      <p className={styles.tagline}>{project.tagline}</p>
      <p className={styles.summary}>{project.summary}</p>
      <CardFlow project={project} />
      <div className={styles.stack}>
        {project.stack.slice(0, 5).map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
      <span className={styles.link}>View case study →</span>
    </Link>
  );
}
