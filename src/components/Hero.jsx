import React from "react";
import { Link as ScrollLink } from "react-scroll"; // Import Link from react-scroll
import { FiChevronRight, FiExternalLink } from "react-icons/fi";
import styles from "./Hero.module.css";
import profileImage from "../assets/profile.jpeg";

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Hi, I'm <span className={styles.highlight}>Elhadj Bah</span>
            <br />
            <span className={styles.subtitle}>
              Junior Full Stack Web Developer
            </span>
          </h1>
          <p className={styles.description}>
            I build exceptional digital experiences that are fast, accessible,
            visually appealing, and responsive. Passionate about learning modern
            web technologies and creating efficient solutions.
          </p>
          <div className={styles.ctaButtons}>
            <ScrollLink
              to="projects"
              className={styles.primaryBtn}
              smooth={true}
              duration={500}
            >
              View Projects <FiChevronRight />
            </ScrollLink>
            <ScrollLink
              to="contact"
              className={styles.secondaryBtn}
              smooth={true}
              duration={500}
            >
              Contact Me <FiExternalLink />
            </ScrollLink>
          </div>
          <div className={styles.location}>
            <span className={styles.locationIcon}>📍</span>
            <span>Phoenix, Arizona</span>
          </div>
        </div>
        <div className={styles.imageContainer}>
          <div className={styles.imageWrapper}>
            <div className={styles.profileImage}>
              {/* Profile Picture */}
              <img
                src={profileImage}
                alt="Elhadj Bah - Full Stack Developer"
                className={styles.profileImg}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = "none";
                  e.target.parentNode.innerHTML = `
                    <div class="${styles.fallback}">
                      <span class="${styles.initials}">EB</span>
                      <span class="${styles.fallbackText}">Add profile.jpg to public folder</span>
                    </div>
                  `;
                }}
              />
            </div>
            <div className={styles.imageDecoration}></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
