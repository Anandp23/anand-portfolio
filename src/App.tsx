
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import "./App.css";
import profile from "./assets/profile.png";

const skills = [
  {
    category: "Mobile Development",
    items: ["React Native", "Android", "iOS", "Cross-platform Development", "Responsive UI"],
  },
  {
    category: "Programming & State",
    items: ["JavaScript (ES6+)", "TypeScript", "Redux", "Context API"],
  },
  {
    category: "APIs & Backend",
    items: ["REST APIs", "Axios", "Fetch", "JSON", "Firebase Authentication", "Firebase Analytics"],
  },
  {
    category: "SDKs & Monitoring",
    items: ["AppsFlyer", "OneSignal", "Mixpanel", "Adjust", "Sentry"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Android Studio", "Xcode", "VS Code", "Cursor", "Postman"],
  },
  {
    category: "Engineering Practices",
    items: ["Agile/Scrum", "Debugging", "Performance Optimization", "App Release Management"],
  },
];

const projects = [
  {
    name: "Rayi",
    category: "Fintech · Mutual Fund Investment",
    status: "Live on App Store & Play Store",
    description:
      "A mutual fund investment application featuring fund investments, basket investing, goal-based planning, Insta Save and digital gold.",
    tech: ["React Native", "TypeScript", "Firebase", "AppsFlyer", "OneSignal", "Mixpanel", "Adjust"],
    features: [
      "Mutual fund investments",
      "Basket investing",
      "Goal-based planning",
      "Insta Save & digital gold",
      "Firebase authentication and KYC onboarding",
      "Analytics, attribution and push notifications",
    ],
  },
  {
    name: "MINTIT",
    category: "Fintech · Mutual Fund Investment",
    status: "Live on App Store & Play Store",
    description:
      "A mutual fund investment app with fund investing, basket investment, goal-based planning and external fund import.",
    tech: ["React Native", "JavaScript", "Firebase", "Sentry"],
    features: [
      "Mutual fund investment features",
      "Basket investing",
      "Goal-based planning",
      "External fund import",
      "KYC onboarding",
      "REST API integration",
      "Production crash monitoring with Sentry",
    ],
  },
  {
    name: "LABHX",
    category: "Fintech · Gold Investment",
    status: "In Development",
    description:
      "A digital gold investment application designed to support gold transactions and portfolio management.",
    tech: ["React Native", "TypeScript", "Firebase"],
    features: [
      "Digital gold investment",
      "Buy and sell gold",
      "Portfolio management",
      "KYC verification",
      "Firebase Authentication",
      "Gold pricing and transaction API integration",
    ],
  },
  {
    name: "Hemmigway",
    category: "E-commerce · Book Selling & Rental",
    status: "Completed · Not released to production",
    description:
      "A cross-platform book application built for buying, selling and renting books.",
    tech: ["React Native", "JavaScript", "Firebase"],
    features: [
      "Buy and sell books",
      "Book rental functionality",
      "REST API integration",
      "Firebase authentication",
      "Responsive UI components",
    ],
  },
];

const experienceHighlights = [
  "Develop and maintain cross-platform Android and iOS applications using React Native, JavaScript and TypeScript.",
  "Build mutual fund investment workflows including portfolio tracking, NAV updates, SIP management, basket investing, goal-based planning and transaction history.",
  "Implement Firebase Authentication and Firebase Analytics for authentication and event tracking.",
  "Integrate REST APIs for application data and transaction workflows.",
  "Integrate third-party SDKs including AppsFlyer, OneSignal, Mixpanel, Adjust and Sentry.",
  "Develop e-commerce features including product listings, search, cart and order management.",
  "Manage application releases, versioning, submissions and updates through Google Play Console and App Store Connect.",
  "Collaborate with cross-functional teams through sprint planning, stand-ups and code reviews.",
];

const education = [
  {
    degree: "B.Tech in Electrical and Electronics Engineering",
    institution: "LBS College of Engineering, Kasaragod",
    duration: "Aug 2019 – Jun 2022",
  },
  {
    degree: "Diploma in Electrical and Electronics Engineering",
    institution: "Government Polytechnic College, Kasaragod",
    duration: "Aug 2015 – Jun 2018",
  },
];

const languages = [
  ["English", "Professional Proficiency"],
  ["Malayalam", "Native Proficiency"],
  ["Hindi", "Elementary Proficiency"],
  ["Tamil", "Elementary Proficiency"],
];

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const revealItems = document.querySelectorAll(
      ".content-section .section-label, .content-section .section-title, .content-section .section-description, .stat-card, .skill-card, .experience-card, .project-card, .education-card, .language-card, .contact-links, .contact-details"
    );
    revealItems.forEach((item) => {
      item.classList.add("reveal");
      observer.observe(item);
    });

    return () => {
      window.removeEventListener("scroll", updateProgress);
      observer.disconnect();
    };
  }, []);

  return (
    <main>
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <Navbar />

      {/* HERO */}
      <section className="hero section-container" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            React Native Developer
          </div>

          <p className="intro-text">Hi, I'm Anand P Sudhakar 👋</p>

          <h1>
            Building mobile
            <br />
            experiences with
            <br />
            <span className="highlight">React Native.</span>
          </h1>

          <p className="hero-description">
            React Native Mobile Application Developer with 3+ years of experience
            building cross-platform Android and iOS applications across fintech
            and e-commerce domains.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              View My Projects ↗
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="mailto:anandpsudhakar05@gmail.com">Email ↗</a>
            <a
              href="https://www.linkedin.com/in/anandpsudhakar/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="image-glow" />

          <div className="profile-card">
            <img src={profile} alt="Anand P Sudhakar" />

            <div className="profile-card-info">
              <span className="profile-card-name">Anand P Sudhakar</span>
              <span className="profile-card-role">
                React Native Mobile Application Developer
              </span>
            </div>
          </div>

          <div className="floating-card">
            <span className="floating-icon">✦</span>
            <div>
              <strong>3+ Years</strong>
              <p>Professional Experience</p>
            </div>
          </div>

          <div className="tech-badge badge-react">
            ⚛ React Native
          </div>

          <div className="tech-badge badge-typescript">
            TS TypeScript
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STRIP */}
      <section className="tech-stack">
        <p>TECHNOLOGIES I WORK WITH</p>

        <div className="tech-list">
          <span>React Native</span>
          <span>JavaScript</span>
          <span>TypeScript</span>
          <span>Redux</span>
          <span>Firebase</span>
          <span>REST APIs</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="content-section" id="about">
        <div className="section-container">
          <p className="section-label">ABOUT ME</p>
          <h2 className="section-title">
            Turning ideas into
            <span className="highlight"> mobile experiences.</span>
          </h2>

          <p className="section-description">
            I'm a React Native Mobile Application Developer with 3+ years of
            experience building and maintaining Android and iOS applications
            across fintech and e-commerce domains. I work with JavaScript,
            TypeScript, React Native, Redux, Context API, REST APIs and Firebase.
            My experience includes mutual fund investment workflows, secure KYC
            onboarding, third-party SDK integration, application monitoring and
            managing production releases on Google Play Store and Apple App Store.
          </p>

          <div className="about-stats">
            <div className="stat-card">
              <h3>3+</h3>
              <p>Years of Experience</p>
            </div>

            <div className="stat-card">
              <h3>4</h3>
              <p>Project Experiences</p>
            </div>

            <div className="stat-card">
              <h3>2</h3>
              <p>Mobile Platforms</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="content-section" id="skills">
        <div className="section-container">
          <p className="section-label">TECHNICAL SKILLS</p>
          <h2 className="section-title">My tech stack</h2>
          <p className="section-description">
            Technologies, tools and engineering practices I use to build,
            maintain and release mobile applications.
          </p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <article className="skill-card" key={skill.category}>
                <h3>{skill.category}</h3>

                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="content-section" id="experience">
        <div className="section-container">
          <p className="section-label">PROFESSIONAL EXPERIENCE</p>
          <h2 className="section-title">Where I've worked</h2>

          <article className="experience-card">
            <div className="experience-header">
              <div>
                <h3>React Native Developer</h3>
                <p className="company-name">Evoqins Pvt Ltd</p>
              </div>

              <span className="experience-duration">
                Jan 2023 – Present
              </span>
            </div>

            <ul className="experience-list">
              {experienceHighlights.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="content-section" id="projects">
        <div className="section-container">
          <p className="section-label">FEATURED PROJECTS</p>
          <h2 className="section-title">
            Projects I've <span className="highlight">worked on.</span>
          </h2>

          <p className="section-description">
            Mobile applications across fintech and e-commerce, from production
            investment platforms to applications in development.
          </p>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-top">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-features">
                  {project.features.map((feature) => (
                    <span key={feature}>✓ {feature}</span>
                  ))}
                </div>

                <div className="project-tech">
                  {project.tech.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="content-section" id="education">
        <div className="section-container">
          <p className="section-label">EDUCATION</p>
          <h2 className="section-title">Academic background</h2>

          <div className="education-grid">
            {education.map((item) => (
              <article className="education-card" key={item.degree}>
                <span className="education-duration">{item.duration}</span>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="content-section" id="languages">
        <div className="section-container">
          <p className="section-label">LANGUAGES</p>
          <h2 className="section-title">Languages I speak</h2>

          <div className="languages-grid">
            {languages.map(([language, proficiency]) => (
              <article className="language-card" key={language}>
                <h3>{language}</h3>
                <p>{proficiency}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="content-section contact-section" id="contact">
        <div className="section-container">
          <p className="section-label">GET IN TOUCH</p>
          <h2 className="section-title">
            Let's build something
            <span className="highlight"> great together.</span>
          </h2>

          <p className="section-description">
            Interested in working together or have an opportunity?
            Feel free to reach out.
          </p>

          <div className="contact-links">
            <a
              className="primary-button"
              href="mailto:anandpsudhakar05@gmail.com"
            >
              Send Me an Email ↗
            </a>

            <a
              className="secondary-button"
              href="https://www.linkedin.com/in/anand-p-sudhakar-558479267"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn ↗
            </a>
          </div>

          <div className="contact-details">
            <p>
              <span>Email:</span> anandpsudhakar05@gmail.com
            </p>
            <p>
              <span>Phone:</span> +91 8137875854
            </p>
            <p>
              <span>Location:</span> Kasaragod, Kerala, India
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="section-container footer-content">
          <a href="#home" className="logo">
            Anand P Sudhakar
          </a>

          <p>Designed & built by Anand P Sudhakar</p>

          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

export default App;
