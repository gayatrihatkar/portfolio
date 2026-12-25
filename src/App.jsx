import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

const skills = {
  'Programming Languages': ['Python', 'Java', 'C', 'JavaScript', 'C#'],
  'Web Development': [
    'HTML',
    'CSS',
    'React',
    'TypeScript',
    'Node.js',
    'Express.js',
  ],
  'AI & Machine Learning': [
    'Machine Learning',
    'Scikit-learn',
    'XGBoost',
    'Pandas',
    'NumPy',
  ],
  'Databases & Data': [
    'SQL',
    'MySQL',
    'DBMS',
    'Data Analysis',
    'Data Preprocessing',
  ],
  'Tools & Platforms': [
    'Git',
    'GitHub',
    'Streamlit',
    'Google Colab',
    'Jupyter Notebook',
  ],
  'Core Concepts & Practices': [
    'Object-Oriented Programming',
    'REST APIs',
    'Exploratory Data Analysis',
    'Model Evaluation',
    'Responsive Design',
    'Problem Solving',
  ],
};

const projects = [
  {
    number: '01',
    title: 'AI Demand Forecasting',
    category: 'MACHINE LEARNING / DATA SCIENCE',
    description:
      'An intelligent demand forecasting and inventory optimization system that analyses historical sales data and produces demand predictions and inventory recommendations.',
    stack: ['Python', 'XGBoost', 'Pandas', 'Streamlit'],
    link: 'https://github.com/gayatrihatkar/AI-Demand-Forecasting-Inventory-Optimization',
    visual: 'forecast',
    label: 'PREDICT. OPTIMIZE. IMPROVE.',
  },
  {
    number: '02',
    title: 'WanderWise',
    category: 'FULL-STACK DEVELOPMENT',
    description:
      'A travel planning application designed to help users explore destinations and organise their travel experiences.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express'],
    link: 'https://github.com/gayatrihatkar/travelplanner',
    visual: 'travel',
    label: 'PLAN YOUR NEXT JOURNEY.',
  },
  {
    number: '03',
    title: 'Course Web Application',
    category: 'WEB DEVELOPMENT',
    description:
      'A course-focused web application built to explore web development, application structure and user interactions.',
    stack: ['C#', 'HTML', 'CSS'],
    link: 'https://github.com/gayatrihatkar/CourseWebApplication',
    visual: 'course',
    label: 'LEARN. BUILD. GROW.',
  },
];

const technologies = [
  'PYTHON',
  'JAVA',
  'MACHINE LEARNING',
  'REACT',
  'JAVASCRIPT',
  'SQL',
  'DATA SCIENCE',
  'XGBOOST',
  'GITHUB',
];

function ScrollProgress() {
  useEffect(() => {
    const update = () => {
      const available =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = available > 0 ? (window.scrollY / available) * 100 : 0;

      document.documentElement.style.setProperty(
        '--scroll-progress',
        `${progress}%`
      );
    };

    window.addEventListener('scroll', update, { passive: true });
    update();

    return () => window.removeEventListener('scroll', update);
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}

function CustomCursor() {
  const cursor = useRef(null);
  const follower = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const move = (event) => {
      gsap.set(cursor.current, {
        x: event.clientX,
        y: event.clientY,
      });

      gsap.to(follower.current, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.22,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const enter = (event) => {
      if (event.target.closest('a, button, .project-card, .skill-group')) {
        follower.current?.classList.add('is-hovering');
      }
    };

    const leave = () => {
      follower.current?.classList.remove('is-hovering');
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', enter);
    document.addEventListener('mouseout', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', enter);
      document.removeEventListener('mouseout', leave);
    };
  }, []);

  return (
    <>
      <div ref={follower} className="cursor-follower" aria-hidden="true" />
      <div ref={cursor} className="cursor-main" aria-hidden="true" />
    </>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="brand" onClick={close}>
        GH<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Toggle navigation"
      >
        {open ? 'CLOSE −' : 'MENU +'}
      </button>

      <nav className={open ? 'nav-links nav-open' : 'nav-links'}>
        <a href="#about" onClick={close}>
          ABOUT
        </a>
        <a href="#skills" onClick={close}>
          EXPERTISE
        </a>
        <a href="#work" onClick={close}>
          PROJECTS
        </a>
        <a href="#contact" onClick={close}>
          CONTACT
        </a>
      </nav>

      <a href="#contact" className="nav-availability">
        <span className="availability-dot" />
        OPEN TO OPPORTUNITIES
      </a>
    </header>
  );
}

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-meta, .hero-copy > *, .hero-visual, .hero-footer', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.1,
      });

      gsap.to('.hero-portrait', {
        y: -8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-meta">
        <span>PORTFOLIO / 2026—27</span>
        <span>INDEPENDENTLY BUILT · INDIA</span>
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            HELLO, I'M <span className="name-highlight">GAYATRI HATKAR</span> ✳
          </p>

          <h1>
            Driven by
            <br />
            curiosity<span className="pink-period">.</span>
            <br />
            <em className="hero-subline">
              Inspired by
              <br />
              technology.
            </em>
          </h1>

          <p className="hero-description">
            Exploring software development, artificial intelligence and data to
            turn interesting ideas into meaningful digital experiences.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#work">
              EXPLORE MY WORK <span>↗</span>
            </a>

            <a className="button-text" href="#contact">
              LET'S CONNECT ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <span className="portrait-index">GH / 001</span>

          <div className="portrait-backdrop">
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />

            <img
              src="/gayatri-cutout.png"
              alt="Gayatri Hatkar"
              className="hero-portrait"
            />

            <span className="portrait-sticker">THAT'S ME. ♡</span>
          </div>

          <div className="portrait-caption">
            <span>THE PERSON BEHIND THE PIXELS</span>
            <span>✳</span>
          </div>

          <div className="portrait-side-note">
            A little curious.
            <br />A lot creative.
          </div>
        </div>
      </div>

      <div className="hero-footer">
        <span>AI / ML · SOFTWARE · CREATIVE TECHNOLOGY</span>
        <a href="#about">SCROLL TO DISCOVER ↓</a>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="ticker" aria-label="Technologies and interests">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
            {technologies.map((item, index) => (
              <span key={item}>
                {item}
                <b>{index % 2 === 0 ? ' ✳ ' : ' · '}</b>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="about section-padding reveal-section" id="about">
      <div className="section-label">
        <span>01 / ABOUT</span>
        <span>A LITTLE INTRODUCTION</span>
      </div>

      <div className="about-grid">
        <h2>
          A mind full
          <br />
          of <em>possibilities.</em>
        </h2>

        <div className="about-copy">
          <p className="about-lead">
            I'm Gayatri, an MCA student with a background in Information
            Technology and a curiosity for what technology can make possible.
          </p>

          <p>
            I enjoy exploring programming, machine learning, data and web
            technologies. I like understanding problems, experimenting with
            solutions and developing applications that turn ideas into something
            useful.
          </p>

          <div className="education-note">
            <span>EDUCATION</span>
            <strong>Master of Computer Applications</strong>
            <span>B.Sc. Information Technology · CGPA 9.72</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section
      className="skills-section section-padding reveal-section"
      id="skills"
    >
      <div className="section-label">
        <span>02 / EXPERTISE</span>
        <span>TOOLS I WORK WITH</span>
      </div>

      <h2 className="section-heading">
        My technical <em>toolkit.</em>
      </h2>

      <p className="skills-intro">
        A growing collection of technologies, tools and concepts I've explored
        through learning and building projects.
      </p>

      <div className="skills-grid">
        {Object.entries(skills).map(([category, items], index) => (
          <article className="skill-group" key={category}>
            <span className="skill-number">
              {String(index + 1).padStart(2, '0')}
            </span>

            <h3>{category}</h3>

            <div className="skill-tags">
              {items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="work-section section-padding reveal-section" id="work">
      <div className="section-label">
        <span>03 / SELECTED WORK</span>
        <span>IDEAS TURNED INTO PROJECTS</span>
      </div>

      <div className="work-heading">
        <h2>
          Selected <em>work.</em>
        </h2>

        <p>
          A collection of applications, experiments and ideas from my
          development journey.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`project-visual ${project.visual}`}
              aria-label={`Open ${project.title} repository`}
            >
              <span className="project-visual-label">
                PROJECT / {project.number}
              </span>

              <span className="project-visual-word">
                {project.visual === 'forecast' && 'FORECAST'}
                {project.visual === 'travel' && 'WANDER'}
                {project.visual === 'course' && 'LEARN.'}
              </span>

              <span className="project-visual-description">
                {project.label}
              </span>

              <span className="project-visual-symbol">↗</span>
            </a>

            <div className="project-info">
              <div>
                <span className="project-category">{project.category}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-stack">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                VIEW PROJECT ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact-section section-padding" id="contact">
      <div className="section-label">
        <span>04 / CONTACT</span>
        <span>THE NEXT CHAPTER STARTS HERE</span>
      </div>

      <div className="contact-intro">
        <p className="contact-kicker">HAVE SOMETHING IN MIND?</p>

        <h2>
          Let's make
          <br />
          something <em>meaningful.</em>
        </h2>

        <p className="contact-description">
          Interested in opportunities, collaborations or simply talking
          technology? I'd love to hear from you.
        </p>
      </div>

      <div className="contact-showcase">
        <div className="contact-note">
          <span className="note-number">A LITTLE NOTE FROM GAYATRI / 001</span>

          <div className="note-decoration">✳</div>

          <h3>
            Curious minds
            <br />
            make <em>interesting things.</em>
          </h3>

          <p>
            I'm always open to exploring new ideas, meeting interesting people
            and discovering opportunities to grow.
          </p>

          <a
            href="mailto:gayatrihatkar.16@gmail.com?subject=Let's%20Connect"
            className="note-email"
          >
            SAY HELLO TO ME ↗
          </a>
        </div>

        <div className="contact-details">
          <div className="contact-status">
            <span className="availability-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <span className="contact-small-label">
            FIND ME AROUND THE INTERNET
          </span>

          <a href="mailto:gayatrihatkar.16@gmail.com" className="contact-item">
            <span>EMAIL</span>
            <span>gayatrihatkar.16@gmail.com</span>
            <span>↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/gayatri-hatkar-5b92a8360/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            <span>LINKEDIN</span>
            <span>LET'S CONNECT</span>
            <span>↗</span>
          </a>

          <a
            href="https://github.com/gayatrihatkar"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            <span>GITHUB</span>
            <span>EXPLORE MY WORK</span>
            <span>↗</span>
          </a>
        </div>
      </div>

      <div className="contact-signoff">
        <span>THANK YOU FOR MAKING IT THIS FAR.</span>
        <span className="signoff-heart">MADE WITH CURIOSITY ♡</span>
      </div>

      <div className="copyright">
        <span>© 2026 GAYATRI HATKAR</span>
        <a href="#home">BACK TO TOP ↑</a>
        <span>DESIGNED & DEVELOPED WITH INTENTION.</span>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 450);

    window.addEventListener('scroll', update, { passive: true });
    update();

    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <a
      href="#home"
      className={`back-to-top ${visible ? 'back-visible' : ''}`}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      ↑
    </a>
  );
}

export default function App() {
  useEffect(() => {
    const elements = gsap.utils.toArray('.reveal-section');

    const animations = elements.map((element) =>
      gsap.fromTo(
        element,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            once: true,
          },
        }
      )
    );

    return () => {
      animations.forEach((animation) => {
        animation.scrollTrigger?.kill();
        animation.kill();
      });
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      <CustomCursor />

      <div className="site-wrapper">
        <Navbar />

        <main>
          <Hero />
          <Ticker />
          <About />
          <Skills />
          <Projects />
        </main>

        <Contact />
      </div>

      <BackToTop />
    </>
  );
}
