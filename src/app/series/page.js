import Footer from '../../components/Footer';
export const metadata={title:'Engineering Series · Upender',description:'Understand software engineering from hardware to application, with practical examples.'}
const guides=[
 {title:'JavaScript',sub:'Runtime behavior, language fundamentals and practical interview questions.',href:'https://upender-engineering-series.gardenchalk128.chatgpt.site/'},
 {title:'Node.js',sub:'V8, libuv, the operating system, event loop, networking and production patterns.',href:'https://upender-engineering-series.gardenchalk128.chatgpt.site/nodejs/'}
];
export default function SeriesPage(){return <><section className="section"><div className="container"><span className="eyebrow">Learning in public</span><h1 className="section-title">Engineering Series</h1><p className="section-sub">Understand engineering from the hardware up, with everyday analogies, practical code and examples across business domains.</p><div className="grid-cards">{guides.map(g=><a className="card" key={g.title} href={g.href} target="_blank" rel="noopener noreferrer"><span className="chip tag-pro">Published</span><h2 style={{marginTop:'.7rem'}}>{g.title}</h2><p style={{color:'var(--muted)'}}>{g.sub}</p>Read chapter ↗</a>)}</div></div></section><Footer/></>}
