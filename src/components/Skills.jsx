import React from 'react';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, 
  FaGitAlt, FaGithub, FaDatabase, FaServer 
} from 'react-icons/fa';
import { SiExpress, SiMongodb, SiTypescript, SiJest, SiPostman } from 'react-icons/si';
import { FiCode, FiCloud, FiCheckCircle } from 'react-icons/fi';
import styles from './Skills.module.css';

function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <FiCode />,
      skills: [
        { name: 'HTML5', icon: <FaHtml5 />, level: 95 },
        { name: 'CSS3', icon: <FaCss3Alt />, level: 90 },
        { name: 'JavaScript', icon: <FaJs />, level: 85 },
        { name: 'React.js', icon: <FaReact />, level: 80 },
      ]
    },
    {
      title: 'Backend',
      icon: <FaServer />,
      skills: [
        { name: 'Node.js', icon: <FaNodeJs />, level: 75 },
        { name: 'Express.js', icon: <SiExpress />, level: 70 },
        { name: 'REST APIs', icon: <FiCode />, level: 80 },
      ]
    },
    {
      title: 'Databases',
      icon: <FaDatabase />,
      skills: [
        { name: 'MongoDB', icon: <SiMongodb />, level: 70 },
        { name: 'SQL', icon: <FaDatabase />, level: 65 },
      ]
    },
    {
      title: 'Tools & DevOps',
      icon: <FiCloud />,
      skills: [
        { name: 'Git & GitHub', icon: <FaGithub />, level: 85 },
        { name: 'Testing', icon: <SiJest />, level: 60 },
        { name: 'CI/CD', icon: <FiCloud />, level: 60 },
        { name: 'Postman', icon: <SiPostman />, level: 75 },
      ]
    }
  ];

  const additionalSkills = [
    'TypeScript (Knowledge)',
    'Server-side Development',
    'MERN Stack',
    'Responsive Design',
    'Version Control',
    'API Integration',
    'Problem Solving',
    'Team Collaboration'
  ];

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Technical Skills</h2>
          <p className={styles.sectionSubtitle}>
            Technologies and tools I work with
          </p>
        </div>

        <div className={styles.skillsGrid}>
          {skillCategories.map((category, index) => (
            <div key={index} className={styles.categoryCard}>
              <div className={styles.categoryHeader}>
                <div className={styles.categoryIcon}>
                  {category.icon}
                </div>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
              </div>
              <div className={styles.skillList}>
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className={styles.skillItem}>
                    <div className={styles.skillInfo}>
                      <div className={styles.skillIcon}>
                        {skill.icon}
                      </div>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillLevel}>{skill.level}%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div 
                        className={styles.skillProgress}
                        style={{ width: `${skill.level}%` }}
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.additionalSkills}>
          <h3 className={styles.additionalTitle}>
            <FiCheckCircle /> Additional Skills & Knowledge
          </h3>
          <div className={styles.additionalGrid}>
            {additionalSkills.map((skill, index) => (
              <div key={index} className={styles.additionalItem}>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;