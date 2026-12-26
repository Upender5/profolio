import Footer from '../../components/Footer';
import { profile, experience, education, freelanceExperience } from '../../data/portfolio';
import styles from './about.module.css';

export const metadata = {
  title: 'About · Upender',
  description: profile.summary,
};

export default function AboutPage() {
  return (
    <div>
      <section className="section">
        <div className="container">
          <span className="eyebrow">About</span>
          <h1 className={styles.name}>{profile.name}</h1>
          <p className={styles.role}>
            {profile.title} · {profile.location} · {profile.yearsExperience}
          </p>
          <p className={styles.bio}>{profile.summary}</p>

          <h2 className={styles.h2}>Experience</h2>
          <div className={styles.timeline}>
            {experience.map((job, i) => (
              <div key={i} className={styles.tItem}>
                <div className={styles.tDot} />
                <div className={styles.tBody}>
                  <div className={styles.tHead}>
                    <h3 className={styles.tRole}>{job.role}</h3>
                    <span className={styles.tPeriod}>{job.period}</span>
                  </div>
                  <p className={styles.tCompany}>
                    {job.company} · {job.location}
                  </p>
                  <ul className={styles.tList}>
                    {job.highlights.map((h, j) => (
                      <li key={j}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <h2 className={styles.h2}>Freelance Experience</h2>
          <article className="card" style={{marginBottom: '2rem'}}>
            <span className="chip tag-pro">{freelanceExperience.period}</span>
            <h3 style={{marginTop: '.75rem'}}>{freelanceExperience.role} · {freelanceExperience.project}</h3>
            <div>{freelanceExperience.stack.map(t => <span key={t} className="chip">{t}</span>)}</div>
            <ul className={styles.tList}>{freelanceExperience.highlights.map(h => <li key={h}>{h}</li>)}</ul>
            <a href="/projects/digital-classroom" className="btn btn-ghost">View Digital Classroom →</a>
          </article>

          <h2 className={styles.h2}>Technical Skills</h2>
          <div className={styles.skills}>
            {/* Skills inline to avoid client component for static content */}
            {['Backend', 'Databases', 'Caching', 'Frontend', 'Cloud', 'Security', 'Architecture', 'Freelance development', 'AI integration', 'Currently learning'].map(
              (cat) => (
                <div key={cat} className={styles.skillGroup}>
                  <h4>{cat}</h4>
                  <div className={styles.chips}>
                    {getSkillsForCategory(cat).map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>

          <h2 className={styles.h2}>Education</h2>
          <div className={styles.eduGrid}>
            {education.map((e, i) => (
              <div key={i} className="card">
                <h3 style={{ fontSize: '1.05rem', margin: 0 }}>{e.degree}</h3>
                <p style={{ color: 'var(--muted)', margin: '0.4rem 0 0.2rem' }}>
                  {e.institute}
                </p>
                <span className="chip">{e.period}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

function getSkillsForCategory(cat) {
  const map = {
    Backend: ['Node.js', 'Express.js', 'Koa.js', 'REST APIs'],
    Databases: ['MySQL', 'PostgreSQL', 'MongoDB', 'MS SQL'],
    Caching: ['Redis', 'BullMQ', 'Pub/Sub', 'MQTT'],
    Frontend: ['React', 'JavaScript', 'TypeScript'],
    Cloud: ['AWS', 'Docker', 'CI/CD', 'PM2'],
    Security: ['JWT', 'OAuth2', 'RBAC', 'HMAC-SHA256'],
    Architecture: ['Microservices', 'Event-driven', 'Multi-tenant SaaS'],
    'Freelance development': ['Java', 'Spring Boot', 'React.js'],
    'AI integration': ['Claude API', 'Custom agents', 'Ollama experiments'],
    'Currently learning': ['Next.js fundamentals', 'GraphQL fundamentals', 'LLM evaluation'],
  };
  return map[cat] || [];
}