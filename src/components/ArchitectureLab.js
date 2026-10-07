import { architectureLab } from '../data/portfolio';
import styles from '../styles/ArchitectureLab.module.css';

export default function ArchitectureLab() {
  return (
    <section className="section" style={{ borderTop: '1px solid var(--border-soft)' }}>
      <div className="container">
        {/* <span className="eyebrow">System Design</span>
        <h2 className="section-title">Architecture Lab</h2>
        <p className="section-sub">
          How I would design common backend systems — requirement → architecture → trade-offs.
          These are design exercises, not production projects.
        </p> */}

        <div className={styles.grid}>
          {architectureLab.map((lab) => (
            <div key={lab.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{lab.title}</h3>
              <p className={styles.cardSub}>{lab.subtitle}</p>
              <ol className={styles.steps}>
                {lab.steps.map((s, i) => (
                  <li key={i} className={styles.step}>
                    <span className={styles.stepTag} style={{ '--c': `var(--${s.accent})` }}>
                      {i + 1}
                    </span>
                    <div>
                      <strong>{s.label}</strong>
                      {s.sub && <span>{s.sub}</span>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
