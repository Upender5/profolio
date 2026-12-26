import PortfolioHighlights from '../components/PortfolioHighlights';
import ProfileSection from '../components/ProfileSection';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import SkillsShowcase from '../components/SkillsShowcase';
import EngineeringDecisions from '../components/EngineeringDecisions';
import ArchitectureLab from '../components/ArchitectureLab';
import { projects, featuredSlugs } from '../data/portfolio';

export const metadata = {
  title: 'Kudurupaka Upender · Backend & Full-Stack Engineer',
  description:
    'Backend & Full-Stack Engineer with 4 years 6 months building production SaaS — multi-tenant architecture, REST APIs, Redis, BullMQ, AWS, Docker.',
  keywords: [
    'Backend & Full-Stack Engineer',
    'Backend Engineer',
    'Hyderabad',
    'Node.js',
    'Multi-tenant SaaS',
    'REST APIs',
    'Redis',
    'BullMQ',
    'AWS',
    'Kudurupaka Upender',
  ],
  openGraph: {
    title: 'Kudurupaka Upender · Backend & Full-Stack Engineer',
    description:
      '4 years 6 months building production backend systems — multi-tenant SaaS, event-driven architecture, real-time pipelines on AWS.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kudurupaka Upender · Backend & Full-Stack Engineer',
    description:
      '4 years 6 months building production backend systems — multi-tenant SaaS, event-driven architecture, real-time pipelines on AWS.',
  },
};

export default function HomePage() {
  const featured = featuredSlugs
    .map((slug) => projects.find((p) => p.slug === slug)!)
    .filter(Boolean);

  return (
    <div>
      <ProfileSection />
      <div className="container"><PortfolioHighlights /></div>

      <section className="section" style={{ borderTop: '1px solid var(--border-soft)' }}>
        <div className="container">
          <span className="eyebrow">Selected Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">
            Backend systems with real architecture — multi-tenant SaaS, event-driven workflows, and
            real-time pipelines.
          </p>
          <div className="grid-cards">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <div style={{ marginTop: '2rem' }}>
            <a href="/projects" className="btn btn-ghost">
              See all projects →
            </a>
          </div>
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--border-soft)' }}>
        <div className="container">
          <span className="eyebrow">Thinking</span>
          <h2 className="section-title">Engineering Decisions</h2>
          <p className="section-sub">
            The technical choices behind my systems — problem, decision, trade-off.
          </p>
          <EngineeringDecisions />
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--border-soft)' }}>
        <div className="container">
          <span className="eyebrow">System Design</span>
          <h2 className="section-title">Architecture Lab</h2>
          <p className="section-sub">
            Explore system design exercises, then try the interactive simulations.
          </p>
          <ArchitectureLab />
          <a style={{marginTop: '1.5rem'}} href="/lab" className="btn btn-primary">Open interactive Engineering Lab →</a>
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--border-soft)' }}>
        <div className="container">
          <span className="eyebrow">Toolbox</span>
          <h2 className="section-title">Tech Stack</h2>
          <p className="section-sub">The tools I reach for to build and scale backend services.</p>
          <SkillsShowcase />
        </div>
      </section>

      <Footer />
    </div>
  );
}