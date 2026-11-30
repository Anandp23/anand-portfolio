
const Navbar = () => {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Anand<span>.</span>
      </a>

      <div className="nav-links">
        {navLinks.map((link) => (
          <a key={link.name} href={link.href}>
            {link.name}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-button">
        Let's Talk <span>↗</span>
      </a>
    </nav>
  );
};

export default Navbar;
