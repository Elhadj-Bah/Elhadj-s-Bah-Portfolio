import React from 'react';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import styles from './Projects.module.css';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-featured online store with shopping cart, user authentication, payment integration, and admin dashboard.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'fullstack'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Productivity application with drag-and-drop functionality, real-time updates, and team collaboration features.',
      tech: ['React', 'Firebase', 'CSS Modules', 'Context API'],
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'frontend'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Interactive weather application with location-based forecasts, charts, and weather alerts.',
      tech: ['React', 'OpenWeather API', 'Chart.js', 'Geolocation'],
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'frontend'
    },
    {
      id: 4,
      title: 'Blog API',
      description: 'RESTful API for a blogging platform with user authentication, CRUD operations, and file uploads.',
      tech: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Multer'],
      github: 'https://github.com',
      live: 'https://demo.com',
      category: 'backend'
    }
  ];

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <p className={styles.sectionSubtitle}>
            Showcasing my recent work and development skills
          </p>
        </div>

        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.projectImage}>
                <div className={styles.imagePlaceholder}>
                  <div className={styles.projectCategory}>
                    {project.category}
                  </div>
                </div>
              </div>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.projectTech}>
                  {project.tech.map((tech, index) => (
                    <span key={index} className={styles.techTag}>{tech}</span>
                  ))}
                </div>
                <div className={styles.projectLinks}>
                  <a 
                    href={project.github} 
                    className={styles.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View code on GitHub"
                  >
                    <FiGithub /> Code
                  </a>
                  <a 
                    href={project.live} 
                    className={styles.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View live demo"
                  >
                    <FiExternalLink /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;