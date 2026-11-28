import { lazy, Suspense } from "react";
import { Routes, Route, NavLink, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight, Code2, Layers3, Sparkles, Github, Linkedin, Mail, Menu, X, MoveUpRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";

const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const projects = [
  { n: "01", title: "Brilina Forge AI", type: "AI PRODUCT · WEB APP", desc: "An AI workspace designed to make powerful tools feel simple and accessible.", tag: "AI / SaaS" },
  { n: "02", title: "846 Autos", type: "BUSINESS · WEB EXPERIENCE", desc: "A polished digital presence for an automotive and hospitality business.", tag: "Web design" },
  { n: "03", title: "Bukana Brilliant Schools", type: "EDUCATION · WEBSITE", desc: "A welcoming, responsive school website built around clarity and trust.", tag: "Frontend" }
];

function Header() {
  const [open, setOpen] = useState(false);
  const nav = <><NavLink onClick={() => setOpen(false)} to="/" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink><NavLink onClick={() => setOpen(false)} to="/about" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>About</NavLink><NavLink onClick={() => setOpen(false)} to="/contact" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Contact</NavLink></>;
  return <header className="site-header"><Link to="/" className="brand"><span className="brand-mark">B.</span><span>BRIGHT<span className="brand-muted"> / PORTFOLIO</span></span></Link><nav className="desktop-nav">{nav}</nav><Link to="/contact" className="header-cta">Let's talk <ArrowUpRight size={15}/></Link><button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>{open && <nav className="mobile-nav">{nav}</nav>}</header>;
}
function Footer() { return <footer className="footer"><span>© {new Date().getFullYear()} Bright. Built with intention.</span><span>DESIGN · BUILD · ITERATE</span></footer>; }
function Home() {
  return <main>
    <section className="hero section-wrap">
      <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="hero-copy">
        <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SELECT PROJECTS</div>
        <h1>I turn ideas into <span className="accent">digital</span> experiences.</h1>
        <p className="hero-sub">I'm Bright — an AI-first product builder and web developer focused on building useful, thoughtful digital products that solve real problems.</p>
        <div className="hero-actions"><Link to="/contact"><Button>Start a project <ArrowUpRight size={17}/></Button></Link><Link to="/about"><Button variant="outline">Get to know me</Button></Link></div>
        <div className="hero-meta"><span>BASED IN NIGERIA</span><span className="meta-line"/><span>WORKING WORLDWIDE</span></div>
      </motion.div>
      <motion.div className="hero-art" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.15}}>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-glow"/>
        <div className="code-card"><div className="code-top"><span/><span/><span/><small>bright.js</small></div><div className="code-lines"><p><i>const</i> builder = {'{'}</p><p className="indent">mindset: <b>"solve problems"</b>,</p><p className="indent">approach: <b>"AI + engineering"</b>,</p><p className="indent">focus: <b>"meaningful products"</b></p><p>{'}'};</p><br/><p><i>export default</i> builder;</p></div><div className="code-bottom"><span className="status-dot"/> BUILDING SOMETHING USEFUL</div></div>
        <div className="float-chip chip-top"><Sparkles size={15}/> Curious by design</div><div className="float-chip chip-bottom"><Code2 size={15}/> Build. Learn. Improve.</div>
      </motion.div>
    </section>
    <section className="intro-strip"><span>WHAT I DO</span><p>Strategy-minded thinking. Practical engineering. AI-assisted execution.</p><span className="strip-arrow">↘</span></section>
    <section className="content-section section-wrap"><div className="section-heading"><div><span className="eyebrow">SELECTED WORK</span><h2>Ideas, made <span className="accent">real.</span></h2></div><p>A few projects that reflect how I think, design and build.</p></div>
      <div className="project-grid">{projects.map((p,i)=><motion.div key={p.n} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.12}}><Card className="project-card"><CardContent><div className="project-top"><span>{p.n} / 03</span><span className="project-tag">{p.tag}</span></div><div className="project-symbol">{i===0?<Sparkles/>:i===1?<Layers3/>:<Code2/>}</div><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="project-bottom"><span>CASE STUDY</span><ArrowUpRight size={18}/></div></CardContent></Card></motion.div>)}</div>
    </section>
    <section className="cta-band section-wrap"><div><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let's build what's <span className="accent">next.</span></h2></div><Link to="/contact"><Button>Get in touch <MoveUpRight size={17}/></Button></Link></section>
  </main>;
}
export default function App() { return <div className="app-shell"><Header/><Suspense fallback={<div className="loading">Loading page<span>…</span></div>}><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/></Routes></Suspense><Footer/></div>; }