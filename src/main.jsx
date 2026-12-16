import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  BrainCircuit,
  Check,
  Code2,
  Github,
  GraduationCap,
  HeartPulse,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  Send,
  Sparkles,
  X,
} from 'lucide-react';

const skills = [
  { name: 'Python', group: 'Programming', icon: Code2 },
  { name: 'Machine Learning', group: 'Core focus', icon: BrainCircuit },
  { name: 'Deep Learning', group: 'Core focus', icon: Network },
  { name: 'Artificial Neural Networks', group: 'Core focus', icon: Layers3 },
  { name: 'Data Science', group: 'Core focus', icon: Sparkles },
  { name: 'Pandas', group: 'Data tools', icon: Layers3 },
  { name: 'NumPy', group: 'Data tools', icon: Layers3 },
  { name: 'Scikit-learn', group: 'ML tools', icon: BrainCircuit },
  { name: 'TensorFlow', group: 'ML tools', icon: Network },
  { name: 'Streamlit', group: 'App development', icon: Code2 },
  { name: 'SQL', group: 'Data tools', icon: Layers3 },
  { name: 'Git and GitHub', group: 'Workflow', icon: Github },
];

const projects = [
  {
    title: 'Titanic Survival Prediction',
    number: '01',
    category: 'Classification',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Passenger ship at sea beneath a warm evening sky',
    icon: Layers3,
    description: 'A binary-classification study exploring passenger survival patterns with an artificial neural network.',
    technologies: ['ANN', 'Python', 'Binary classification'],
  },
  {
    title: 'Student Result Prediction',
    number: '02',
    category: 'Applied ML',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Students learning together in a bright classroom',
    icon: GraduationCap,
    description: 'A decision-tree machine learning concept for predicting student outcomes, presented through Streamlit.',
    technologies: ['Decision Tree', 'Machine Learning', 'Streamlit'],
  },
  {
    title: 'Heart Disease Prediction',
    number: '03',
    category: 'Health data',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Healthcare professional reviewing a digital medical display',
    icon: HeartPulse,
    description: 'A Random Forest classification project exploring heart disease prediction with Python and Scikit-learn.',
    technologies: ['Random Forest', 'Python', 'Scikit-learn'],
  },
  {
    title: 'Image Classification',
    number: '04',
    category: 'Computer vision',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Detailed view of a computer circuit board',
    icon: Network,
    description: 'A deep learning project focused on assigning labels to visual inputs through computer vision.',
    technologies: ['Computer vision', 'Deep learning', 'Image classification'],
  },
];

const services = [
  'Machine Learning Solutions',
  'Data Analysis',
  'AI Model Development',
  'Python Programming',
  'Predictive Modeling',
];

const socialLinks = {
  email: '',
  linkedin: '',
  github: '',
};

const contactEmail = 'your.email@example.com';

function Reveal({ children, className = '', delay = 0, ...props }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.58, delay, ease: [0.2, 0.7, 0.2, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, copy, id }) {
  return (
    <div className="section-heading" id={id}>
      <div>
        <p className="eyebrow"><span className="eyebrow-mark" />{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Education', '#education'],
  ];

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Abdul Rasheed, home">
          <span className="brand-mark">AR<span>.</span></span>
          <span className="brand-name">Abdul Rasheed</span>
        </a>
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <ArrowDownRight size={15} aria-hidden="true" />
          </a>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <Reveal>
          <p className="eyebrow"><span className="status-dot" />Aspiring AI Engineer <span className="eyebrow-divider">/</span> Peshawar, Pakistan</p>
          <h1>Hi, I&apos;m <span>Abdul Rasheed</span></h1>
          <p className="hero-statement">Building intelligent solutions with <span>artificial intelligence.</span></p>
          <p className="hero-intro">I&apos;m passionate about AI, machine learning, deep learning, and Python, and curious about how thoughtful technology can solve real-world problems.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my projects <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="button button-quiet" href="#contact">Contact me <ArrowDownRight size={17} aria-hidden="true" /></a>
          </div>
          <a className="scroll-cue" href="#about"><span className="scroll-line" />Scroll to explore <ArrowDown size={14} aria-hidden="true" /></a>
        </Reveal>
      </div>
      <Reveal className="hero-visual" delay={0.12}>
        <div className="hero-image-frame">
          <img
            className="hero-image"
            src="./src/assets/abdul-rasheed.webp"
            alt="Abdul Rasheed, aspiring AI Engineer and Machine Learning Developer"
            fetchPriority="high"
          />
          <div className="image-wash" />
          <div className="image-topline"><span>AI / ML</span><span>01 — 04</span></div>
          <div className="image-caption">
            <span className="caption-icon"><BrainCircuit size={19} aria-hidden="true" /></span>
            <span><strong>Curiosity, made useful.</strong><small>Learning through building</small></span>
            <span className="caption-signal" aria-hidden="true" />
          </div>
          <span className="visual-corner visual-corner-one" aria-hidden="true" />
          <span className="visual-corner visual-corner-two" aria-hidden="true" />
        </div>
        <div className="hero-side-note"><span>01</span><span className="side-note-rule" />Artificial intelligence<br />with a human focus</div>
      </Reveal>
      <div className="hero-bottomline" aria-hidden="true"><span>01 / INTRODUCTION</span><span>SCROLL TO DISCOVER</span></div>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap content-section about-section" id="about">
      <SectionHeading eyebrow="A little about me" title={<>Technology with<br /><span>purpose.</span></>} />
      <div className="about-grid">
        <Reveal className="about-lead">
          <p className="lead-copy">I&apos;m an aspiring AI Engineer who enjoys turning complex ideas into useful, intelligent applications.</p>
          <p className="body-copy">My interests span artificial intelligence, machine learning, deep learning, and data science. I&apos;m building my foundations in Python and exploring how machine learning can help solve meaningful problems in the world around us.</p>
          <a className="text-link" href="#contact">Start a conversation <ArrowRight size={16} aria-hidden="true" /></a>
        </Reveal>
        <Reveal className="about-aside" delay={0.12}>
          <div className="aside-top"><span className="aside-icon"><Sparkles size={18} aria-hidden="true" /></span><span>Areas I&apos;m exploring</span></div>
          <div className="focus-list">
            {['Artificial intelligence', 'Machine learning', 'Deep learning', 'Python & data science'].map((item, index) => (
              <div className="focus-item" key={item}><span className="focus-index">0{index + 1}</span><span>{item}</span><ArrowDownRight size={15} aria-hidden="true" /></div>
            ))}
          </div>
          <div className="location-note"><MapPin size={15} aria-hidden="true" /><span>Based in Peshawar, Pakistan</span></div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-wrap content-section skills-section" id="skills">
      <SectionHeading
        eyebrow="Tools & technology"
        title={<>My technical <span>toolkit.</span></>}
        copy="A growing set of tools and concepts I use to explore data, build models, and bring ideas to life."
      />
      <div className="skills-grid">
        {skills.map(({ name, group, icon: Icon }, index) => (
          <Reveal key={name} delay={(index % 4) * 0.035}>
            <div className="skill-card">
              <span className="skill-icon"><Icon size={18} strokeWidth={1.7} aria-hidden="true" /></span>
              <span className="skill-name">{name}</span>
              <span className="skill-group">{group}</span>
              <ArrowDownRight className="skill-arrow" size={15} aria-hidden="true" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section-wrap content-section projects-section" id="projects">
      <SectionHeading
        eyebrow="Selected work"
        title={<>Learning by <span>building.</span></>}
        copy="A selection of machine learning and AI projects exploring practical applications of data and intelligent systems."
      />
      <div className="projects-grid">
        {projects.map(({ title, number, category, image, imageAlt, icon: Icon, description, technologies }, index) => (
          <Reveal key={title} className="project-card" delay={(index % 2) * 0.08}>
            <div className="project-image-wrap">
              <img src={image} alt={imageAlt} loading="lazy" />
              <span className="project-category">{category}</span>
              <span className="project-number">{number}</span>
              <span className="project-image-icon"><Icon size={19} aria-hidden="true" /></span>
            </div>
            <div className="project-content">
              <div className="project-title-row"><h3>{title}</h3><span className="project-index">/{number}</span></div>
              <p>{description}</p>
              <div className="tech-list">{technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
              <button className="repo-placeholder" type="button" disabled title="Add the GitHub repository URL when available">
                GitHub repository <Github size={15} aria-hidden="true" /><span className="repo-pending">Link to be added</span>
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section-wrap content-section education-section" id="education">
      <SectionHeading eyebrow="Education" title={<>Grounded in <span>learning.</span></>} />
      <Reveal className="education-panel">
        <div className="education-symbol"><GraduationCap size={24} strokeWidth={1.5} aria-hidden="true" /></div>
        <div className="education-details">
          <p className="education-label">University</p>
          <h3>ABASYN University</h3>
          <p className="education-campus">Peshawar Campus</p>
        </div>
        <div className="education-divider" />
        <div className="education-details education-field">
          <p className="education-label">Field of study</p>
          <h3>Artificial Intelligence</h3>
          <p className="education-campus">Academic details can be added here</p>
        </div>
        <span className="education-edit-note">Editable academic details</span>
      </Reveal>
    </section>
  );
}

function Services() {
  return (
    <section className="section-wrap content-section services-section" id="services">
      <SectionHeading eyebrow="How I can help" title={<>Ideas into <span>possibility.</span></>} />
      <div className="services-layout">
        <Reveal className="services-intro">
          <p className="lead-copy">Practical, thoughtful AI and data work for real-world questions.</p>
          <p className="body-copy">These are the areas I&apos;m developing and looking forward to contributing to.</p>
        </Reveal>
        <div className="services-list">
          {services.map((service, index) => (
            <Reveal key={service} delay={index * 0.04}>
              <div className="service-row"><span className="service-index">0{index + 1}</span><span className="service-name">{service}</span><ArrowDownRight size={17} aria-hidden="true" /></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry: ${form.get('name')}`);
    const body = encodeURIComponent(`From: ${form.get('name')} (${form.get('email')})\n\n${form.get('message')}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const contactItems = [
    { label: 'Email', value: 'Add your email address', icon: Mail, href: socialLinks.email || '#contact' },
    { label: 'LinkedIn', value: 'Add your profile URL', icon: Linkedin, href: socialLinks.linkedin || '#contact' },
    { label: 'GitHub', value: 'Add your profile URL', icon: Github, href: socialLinks.github || '#contact' },
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-wrap">
        <Reveal className="contact-heading">
          <p className="eyebrow"><span className="eyebrow-mark" />Get in touch</p>
          <h2>Let&apos;s make<br /><span>something matter.</span></h2>
          <p className="contact-intro">Have an idea, a project, or a question about AI? I&apos;d be glad to hear from you.</p>
          <div className="contact-location"><MapPin size={16} aria-hidden="true" />Peshawar, Pakistan</div>
          <div className="contact-links">
            {contactItems.map(({ label, value, icon: Icon, href }) => (
              <a href={href} key={label} title={`Edit ${label} details in src/main.jsx`}>
                <span className="contact-link-icon"><Icon size={16} aria-hidden="true" /></span>
                <span><small>{label}</small><strong>{value}</strong></span>
                <ArrowDownRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal className="contact-form-shell" delay={0.1}>
          <div className="form-heading"><span>Send a message</span><span className="form-mark"><Send size={16} aria-hidden="true" /></span></div>
          <form onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" placeholder="How should I address you?" autoComplete="name" required />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" placeholder="Tell me a little about it..." rows="4" required />
            <button className="button button-primary form-submit" type="submit">Open email app <ArrowRight size={17} aria-hidden="true" /></button>
            <p className="form-note" role="status">{sent ? <><Check size={14} aria-hidden="true" /> Your email app should open with the message.</> : 'This form opens your email app to send your message.'}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">AR<span>.</span></span><span className="brand-name">Abdul Rasheed</span></a>
          <div className="footer-signoff"><strong>Designed &amp; Built by Abdul Rasheed</strong><span>Turning Ideas into Intelligent Solutions.</span></div>
          <div className="footer-socials" aria-label="Social links">
            <a href={socialLinks.linkedin || '#contact'} aria-label="LinkedIn profile placeholder" title="Add your LinkedIn URL"><Linkedin size={17} /></a>
            <a href={socialLinks.github || '#contact'} aria-label="GitHub profile placeholder" title="Add your GitHub URL"><Github size={17} /></a>
            <a href={socialLinks.email ? `mailto:${socialLinks.email}` : '#contact'} aria-label="Email placeholder" title="Add your email address"><Mail size={17} /></a>
          </div>
          <div className="footer-bottom"><span>© {year} Abdul Rasheed. All rights reserved.</span><a href="#home">Back to top <ArrowDown size={14} aria-hidden="true" /></a></div>
        </div>
      </footer>
      <section className="submission-credit" aria-label="Academic submission credit">
        <div className="submission-inner"><span className="submission-label">Academic submission</span><div><p><span>Submitted By</span>Abdul Rasheed</p><span className="submission-separator" aria-hidden="true" /><p><span>Submitted To</span>Ihsan</p></div></div>
      </section>
    </>
  );
}

function App() {
  return (
    <>
      <Header />
      <main className="min-h-screen font-sans">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);