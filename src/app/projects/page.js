import Footer from '../../components/Footer';
import ProjectCard from '../../components/ProjectCard';
import { projects } from '../../data/portfolio';

export const metadata = {
  title: 'Projects · Upender',
  description: 'Backend systems and case studies — architecture, ER models, and workflows.',
};

export default function ProjectsPage() {
  const professional = projects.filter((p) => p.kind === 'professional');
  const freelance = projects.filter((p) => p.kind === 'freelance');
  const personal = projects.filter((p) => p.kind === 'personal');

  return (
    <div>
      <section className="section">
        <div className="container">
          <span className="eyebrow">Case Studies</span>
          <h1 className="section-title">Projects</h1>
          <p className="section-sub">
            Explore professional work, freelance delivery and experimental personal projects. Case studies include available technical details and project scope.
          </p>

          <h2 style={{ fontSize: '1.3rem', marginBottom: '1.25rem' }}>Professional Work</h2>
          <div className="grid-cards">
            {professional.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>

          <h2 style={{ fontSize: '1.3rem', margin: '3rem 0 1.25rem' }}>Freelance Projects</h2>
          <div className="grid-cards">
            {freelance.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>

          <h2 style={{ fontSize: '1.3rem', margin: '3rem 0 1.25rem' }}>Personal Projects</h2>
          <div className="grid-cards">
            {personal.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
