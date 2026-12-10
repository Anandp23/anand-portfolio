import { useEffect, useState } from "react";

const navLinks = [
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const Roll = ({ text }: { text: string }) => (
  <span className="roll">
    <span data-t={text}>{text}</span>
  </span>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      setHidden(y > last && y > 240);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map(({ href }) => document.querySelector(href))
      .filter((el): el is Element => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("lock", menuOpen);
    return () => document.body.classList.remove("lock");
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header
      className={`nav ${solid ? "solid" : ""} ${hidden && !menuOpen ? "hide" : ""}`}
    >
      <a href="#top" className="brand" onClick={close}>
        Anand<i>.</i>
      </a>

      <nav className={`links ${menuOpen ? "open" : ""}`}>
        {navLinks.map((l) => (
          <a
            key={l.name}
            href={l.href}
            className={active === l.href.slice(1) ? "on" : ""}
            onClick={close}
          >
            <Roll text={l.name} />
          </a>
        ))}
      </nav>

      <a href="#contact" className="nav-cta" onClick={close}>
        <Roll text="Let's talk ↗" />
      </a>

      <button
        className={`burger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <span />
        <span />
      </button>
    </header>
  );
};

export default Navbar;
