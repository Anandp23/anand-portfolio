
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import "./App.css";
import profile from "./assets/profile-cutout.png";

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


const roles = ["React Native Developer", "Mobile Engineer", "Fintech Apps", "iOS + Android"];

function Marquee({ items, outline, reverse }: { items: string[]; outline?: boolean; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee ${outline ? "outline" : ""} ${reverse ? "rev" : ""}`} aria-hidden="true">
      <div className="track">
        {row.concat(row).map((t, i) => (
          <span key={i}>
            {t}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".rv").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main id="top">
      <div className="bg" aria-hidden="true">
        <span className="orb o1" />
        <span className="orb o2" />
        <span className="orb o3" />
        <span className="grid" />
      </div>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="status wrap">
          <span>
            <b className="dot" /> Open to work · React Native roles
          </span>
          <span>Kasaragod, Kerala · IST</span>
        </div>

        <div className="stage">
          <Marquee items={["Anand P Sudhakar"]} />
          <div className="card-wrap">
            <div className="portrait">
              <img src={profile} alt="Anand P Sudhakar, React Native developer" />
              <span className="note">me — probably fixing a build error</span>
            </div>
            <div className="badge" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <text>
                  <textPath href="#circ">OPEN TO WORK • OPEN TO WORK • OPEN TO WORK •</textPath>
                </text>
              </svg>
              <b>✦</b>
            </div>
          </div>
          <Marquee items={roles} outline reverse />
        </div>

        <div className="wrap hero-copy">
          <p className="hi">
            Hi, I'm Anand <span>👋</span>
          </p>
          <h1>
            React Native Developer
            <br />
            building mobile apps that feel <em>effortless.</em>
          </h1>
          <p className="lead">
            3+ years shipping cross-platform Android and iOS apps across{" "}
            <b>fintech &amp; e-commerce</b> — from KYC onboarding to live investment platforms.
          </p>
          <div className="btns">
            <a href="#work" className="btn primary">
              See my work
            </a>
            <a href="#contact" className="btn ghost">
              Get in touch
            </a>
            <a href="#about" className="scroll">
              Scroll ↓
            </a>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="sec" id="work">
        <div className="wrap">
          <p className="eyebrow rv">Selected work</p>
          <h2 className="rv">
            {projects.length} apps across fintech &amp; e-commerce.
          </h2>
          <p className="sub rv">Hover a strip to open it.</p>

          <div className="reel rv">
            {projects.map((p, i) => (
              <article
                key={p.name}
                className={`strip ${open === i ? "open" : ""}`}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
                tabIndex={0}
              >
                <span className="no">0{i + 1}</span>
                <h3 className="pj">{p.name}</h3>
                <div className="body">
                  <span className="status-pill">{p.status}</span>
                  <p className="cat">{p.category}</p>
                  <p>{p.description}</p>
                  <ul>
                    {p.features.slice(0, 4).map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <div className="chips">
                    {p.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="sec band" id="about">
        <div className="wrap about">
          <div>
            <p className="eyebrow rv">About</p>
            <h2 className="rv">
              I turn ideas into <em>mobile experiences.</em>
            </h2>
            <p className="rv para">
              I'm a React Native developer with 3+ years of experience building and maintaining
              Android and iOS applications across fintech and e-commerce. I work with JavaScript,
              TypeScript, Redux, REST APIs and Firebase.
            </p>
            <p className="rv para">
              My work spans mutual fund investment workflows, secure KYC onboarding, third-party
              SDK integration, crash monitoring and managing production releases on Google Play
              and the App Store.
            </p>
          </div>

          <aside className="pass rv" aria-label="Developer pass">
    <div className="pass-top">
      <span>DEV PASS</span>
      <span>Since 2023</span>
    </div>
    <h3>Anand P Sudhakar</h3>
    <dl>
      <div>
        <dt>Status</dt>
        <dd>Open to work</dd>
      </div>
      <div>
        <dt>Role</dt>
        <dd>React Native</dd>
      </div>
      <div>
        <dt>Experience</dt>
        <dd>3+ years</dd>
      </div>
      <div>
        <dt>Platforms</dt>
        <dd>iOS · Android</dd>
      </div>
    </dl>
    <div className="pass-langs">
      <span>Languages</span>
      <ul>
        {languages.map(([l, p]) => (
          <li key={l}>
            <b>{l}</b>
            <small>{p}</small>
          </li>
        ))}
      </ul>
    </div>
    <div className="pass-foot">
      B.Tech EEE · LBS College of Engineering
      <small>Kasaragod, Kerala</small>
    </div>
          </aside>
        </div>

        <div className="wrap stats">
          {[
            ["3+", "Years of experience"],
            ["4", "Apps built"],
            ["2", "Mobile platforms"],
            ["2", "Store releases live"],
          ].map(([n, l]) => (
            <div key={l} className="stat rv">
              <b>{n}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS — ledger */}
      <section className="sec" id="skills">
        <div className="wrap">
          <p className="eyebrow rv">Skills</p>
          <h2 className="rv">The balance sheet.</h2>
          <p className="sub rv">Everything I bring to a mobile team, itemised.</p>

          <div className="ledger rv">
            <div className="lhead">
              <b>Assets</b>
              <span>Technical skills</span>
            </div>
            {skills.map((s) => (
              <div className="lrow" key={s.category}>
                <h3>{s.category}</h3>
                <div className="chips">
                  {s.items.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </div>
              </div>
            ))}
            <div className="total">
              <b>Net position: one developer, ready to ship.</b>
              <span className="stamp">Audited</span>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="sec band" id="experience">
        <div className="wrap">
          <p className="eyebrow rv">Experience</p>
          <h2 className="rv">Where I've worked.</h2>

          <div className="timeline">
            <div className="tl rv">
              <span className="when">Jan 2023 – Present</span>
              <div>
                <h3>React Native Developer</h3>
                <p className="co">Evoqins Pvt Ltd</p>
                <ul>
                  {experienceHighlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="sec" id="education">
        <div className="wrap">
          <p className="eyebrow rv">Education</p>
          <h2 className="rv">Where I studied.</h2>

          <div className="timeline">
            {education.map((e) => (
              <div className="tl rv" key={e.degree}>
                <span className="when">{e.duration}</span>
                <div>
                  <h3>{e.degree}</h3>
                  <p className="co">{e.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sec contact" id="contact">
        <div className="wrap">
          <p className="eyebrow rv">Contact</p>
          <h2 className="big rv">
            Got an app idea?
            <br />
            Let's make it <em>real.</em>
          </h2>

          <div className="cards">
            <a className="cc rv" href="mailto:anandpsudhakar05@gmail.com">
              <small>Email</small>
              <b>anandpsudhakar05@gmail.com</b>
              <span>↗</span>
            </a>
            <a
              className="cc rv"
              href="https://www.linkedin.com/in/anandpsudhakar/"
              target="_blank"
              rel="noreferrer"
            >
              <small>LinkedIn</small>
              <b>/in/anandpsudhakar</b>
              <span>↗</span>
            </a>
            <a className="cc rv" href="tel:+918137875854">
              <small>Phone</small>
              <b>+91 8137875854</b>
              <span>↗</span>
            </a>
            <div className="cc rv static">
              <small>Based in</small>
              <b>Kasaragod, Kerala, India</b>
            </div>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap">
          <svg className="wordmark" viewBox="0 0 1000 200" aria-hidden="true">
            <text x="0" y="185" textLength="1000" lengthAdjust="spacingAndGlyphs">
              ANAND
            </text>
          </svg>
          <div className="foot-row">
            <p>© {new Date().getFullYear()} Anand P Sudhakar · React Native developer, India</p>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
