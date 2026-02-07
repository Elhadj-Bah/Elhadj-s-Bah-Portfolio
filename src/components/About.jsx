import React from 'react';
import { FiUser, FiBook, FiTarget } from 'react-icons/fi';
import styles from './About.module.css';

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <p className={styles.sectionSubtitle}>
            Get to know my background, education, and passion for web development
          </p>
        </div>
        
        <div className={styles.content}>
          <div className={styles.textContent}>
            <div className={styles.intro}>
              <FiUser className={styles.icon} />
              <h3 className={styles.heading}>Professional Summary</h3>
              <p className={styles.paragraph}>
                I'm a dedicated Junior Full Stack Web Developer with a solid foundation 
                in modern web technologies and a passion for creating efficient, 
                user-friendly applications. My background in Computer Science combined 
                with recent intensive training has equipped me with both theoretical 
                knowledge and practical skills.
              </p>
            </div>
            
            <div className={styles.education}>
              <FiBook className={styles.icon} />
              <h3 className={styles.heading}>Education</h3>
              <div className={styles.educationList}>
                <div className={styles.educationItem}>
                  <div className={styles.educationHeader}>
                    <h4>Bachelor's Degree in Computer Science</h4>
                    <span className={styles.year}>2013</span>
                  </div>
                  <p className={styles.educationDesc}>
                    Developed strong foundation in algorithms, data structures, 
                    and software engineering principles.
                  </p>
                </div>
                <div className={styles.educationItem}>
                  <div className={styles.educationHeader}>
                    <h4>Coding Bootcamp – Arizona State University</h4>
                    <span className={styles.year}>Completed May 2025</span>
                  </div>
                  <p className={styles.educationDesc}>
                    Intensive, hands-on training in full-stack web development with 
                    focus on MERN stack, modern frameworks, and industry best practices.
                  </p>
                </div>
              </div>
            </div>
            
            <div className={styles.mindset}>
              <FiTarget className={styles.icon} />
              <h3 className={styles.heading}>Growth Mindset</h3>
              <p className={styles.paragraph}>
                I believe in continuous learning and staying updated with the latest 
                technologies. My approach combines solid Computer Science fundamentals 
                with modern web development practices to create robust, scalable solutions. 
                I'm excited to contribute to innovative projects and grow as a developer.
              </p>
            </div>
          </div>
          
          <div className={styles.imageContent}>
            <div className={styles.aboutImage}>
              {/* <div className={styles.imageWrapper}> */}
                {/* Profile Picture */}
                {/* <img 
                  src="/public/profile.jpeg" 
                  alt="Elhadj Bah" 
                  className={styles.profileImg}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentNode.innerHTML = `
                      <div class="${styles.fallback}">
                        <span class="${styles.fallbackText}">Profile Picture</span>
                      </div>
                    `;
                  }}
                /> */}
              {/* </div> */}
              {/* <div className={styles.imageCaption}>
                <p>Elhadj Bah</p>
                <span>Full Stack Developer</span>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;