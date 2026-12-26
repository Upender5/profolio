import Link from 'next/link';
import styles from '../styles/PortfolioHighlights.module.css';

export default function PortfolioHighlights() {
  return <>
    <section className={styles.evidence} aria-label="Selected engineering achievements">
      <div className={styles.metric}><span>01 / PERFORMANCE</span><strong>500 → &lt;200ms</strong><p>API latency after Redis caching</p></div>
      <div className={styles.metric}><span>02 / API DELIVERY</span><strong>15+ APIs</strong><p>MediaWall platform integration</p></div>
      <div className={styles.metric}><span>03 / REAL-TIME SYSTEMS</span><strong>100+ screens</strong><p>YouTube and Facebook integrations</p></div>
    </section>
    <section className={styles.current} aria-labelledby="current-work">
      <span className="eyebrow">What's on my workbench</span>
      <h2 className="section-title" id="current-work">Currently Building</h2>
      <p className="section-sub">Hands-on projects exploring reliable software, practical AI and accessible learning.</p>
      <div className={styles.projects}>
        <article className={styles.tile}>
          <span className="chip tag-personal">Experimental prototype</span>
          <h3>EIP</h3><p>AI-assisted code review with repository context, deterministic checks and human approval.</p>
          <div className={styles.flow}><span>Scan</span><b>→</b><span>Review</span><b>→</b><span>Test</span></div>
          <Link href="/projects/eip">Case study →</Link>
        </article>
        <article className={styles.tile}>
          <span className="chip tag-personal">In development</span>
          <h3>InvestIQ</h3><p>Student-first financial education, investing simulations and plain-language assistance.</p>
          <div className={styles.flow}><span>Learn</span><b>→</b><span>Simulate</span><b>→</b><span>Reflect</span></div>
          <Link href="/projects/investiq">Project roadmap →</Link>
        </article>
        <article className={styles.tile}>
          <span className="chip tag-pro">Published learning resources</span>
          <h3>Engineering Series</h3><p>Deep technical concepts translated into intuitive everyday examples, across industries.</p>
          <div className={styles.flow}><span>Internals</span><b>→</b><span>Example</span><b>→</b><span>Practice</span></div>
          <Link href="/series">Read the series →</Link>
        </article>
      </div>
    </section>
  </>;
}
