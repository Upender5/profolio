import { engineeringDecisions } from '../data/portfolio';
import styles from '../styles/EngineeringDecisions.module.css';

export default function EngineeringDecisions() {
  return (
    <div className={styles.grid}>
      {engineeringDecisions.map((d) => (
        <details key={d.title} className={styles.card}>
          <summary className={styles.summary}>
            <h3 className={styles.title}>{d.title}</h3>
            <span className={styles.toggle}>Expand</span>
          </summary>
          <div className={styles.body}>
            {d.problem && (
              <div className={styles.row}>
                <span className={styles.tag}>Problem</span>
                <p>{d.problem}</p>
              </div>
            )}
            {d.decision && (
              <div className={styles.row}>
                <span className={`${styles.tag} ${styles.tagDecision}`}>Decision</span>
                <p>{d.decision}</p>
              </div>
            )}
            {d.tradeoff && (
              <div className={styles.row}>
                <span className={`${styles.tag} ${styles.tagTradeoff}`}>Trade-off</span>
                <p>{d.tradeoff}</p>
              </div>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}