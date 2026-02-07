import React, { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { FiMenu, FiX } from "react-icons/fi";
import styles from "./Header.module.css";

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <ScrollLink
          to="home"
          className={styles.logo}
          smooth={true}
          duration={500}
          onClick={closeMenu}
        >
          <span className={styles.logoText}>EB</span>
        </ScrollLink>

        <button
          className={styles.menuToggle}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.open : ""}`}>
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <ScrollLink
                to="about"
                smooth={true}
                duration={500}
                onClick={closeMenu}
              >
                About
              </ScrollLink>
            </li>
            <li className={styles.navItem}>
              <ScrollLink
                to="skills"
                smooth={true}
                duration={500}
                onClick={closeMenu}
              >
                Skills
              </ScrollLink>
            </li>
            <li className={styles.navItem}>
              <ScrollLink
                to="projects"
                smooth={true}
                duration={500}
                onClick={closeMenu}
              >
                Projects
              </ScrollLink>
            </li>
            <li className={styles.navItem}>
              <ScrollLink
                to="experience"
                smooth={true}
                duration={500}
                onClick={closeMenu}
              >
                Experience
              </ScrollLink>
            </li>
            <li className={styles.navItem}>
              <ScrollLink
                to="contact"
                smooth={true}
                duration={500}
                onClick={closeMenu}
                className={styles.contactLink}
              >
                Contact
              </ScrollLink>
            </li>
            <li className={styles.navItem}>
              <a
                href="/src/assets/Ehadj Bah's Resume.docx.pdf"
                download
                className={styles.resumeBtn}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
