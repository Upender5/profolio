import Footer from '../../components/Footer';
import { FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { profile } from '../../data/portfolio';
import styles from './contact.module.css';

export const metadata = {
  title: 'Contact · Upender',
  description: 'Get in touch with Kudurupaka Upender.',
};

export default function ContactPage() {
  return (
    <div>
      <section className="section">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1 className="section-title">Let&apos;s build something</h1>
          <p className="section-sub">
            Available immediately for backend, full-stack and AI integration roles, as well as freelance API development. The fastest way to reach me
            is email or LinkedIn.
          </p>

          <div style={{display:"flex",gap:".7rem",flexWrap:"wrap",marginBottom:"1.5rem"}}><a className="btn btn-primary" href="mailto:kudurupakaupender157@gmail.com?subject=CV%20request">Request CV</a><a className="btn btn-ghost" href="https://www.upwork.com/services/product/2135600375124637067" target="_blank" rel="noopener noreferrer">Freelance API bug fixes ↗</a></div>
          <div className={styles.grid}>
            <a href={profile.socials.email} className={`card ${styles.item}`}>
              <FaEnvelope className={styles.icon} />
              <div>
                <strong>Email</strong>
                <span>{profile.email}</span>
              </div>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className={`card ${styles.item}`}
            >
              <span className={styles.icon}>📞</span>
              <div>
                <strong>Phone</strong>
                <span>{profile.phone}</span>
              </div>
            </a>
            <div className={`card ${styles.item}`}>
              <span className={styles.icon}>📍</span>
              <div>
                <strong>Location</strong>
                <span>{profile.location}</span>
              </div>
            </div>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`card ${styles.item}`}
            >
              <FaLinkedin className={styles.icon} />
              <div>
                <strong>LinkedIn</strong>
                <span>Connect with me</span>
              </div>
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`card ${styles.item}`}
            >
              <FaGithub className={styles.icon} />
              <div>
                <strong>GitHub</strong>
                <span>See my code</span>
              </div>
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
