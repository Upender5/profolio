import Footer from '../../components/Footer';
import LiveLab from '../../components/LiveLab';

export const metadata = {title:'Engineering Lab · Upender',description:'Interactive synthetic engineering demos: caching, rate limiting, queues and AI review.'};

export default function LabPage() {
  return <><section className="section"><div className="container">
    <span className="eyebrow">Interactive engineering</span>
    <h1 className="section-title">Engineering Lab</h1>
    <p className="section-sub">Experiment with the mechanics behind modern backend systems. These browser-only simulations use synthetic data, never production services or real customer information.</p>
    <LiveLab/>
  </div></section><Footer/></>;
}
