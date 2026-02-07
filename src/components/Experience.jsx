import React from "react";
import { FiCalendar, FiMapPin, FiBookOpen, FiAward } from "react-icons/fi";
import styles from "./Experience.module.css";

function Experience() {
  const experiences = [
    {
      id: 1,
      type: "education",
      title: "Bachelor's Degree in Computer Science",
      institution: "University of West London",
      location: "United Kingdom",
      year: "2013",
      description:
        "Gained comprehensive knowledge in algorithms, data structures, software engineering principles, and computer systems.",
      icon: <FiBookOpen />,
      highlights: [
        "Software Engineering Principles",
        "Algorithms & Data Structures",
        "Database Systems",
        "Computer Networks",
      ],
    },
    {
      id: 2,
      type: "education",
      title: "Coding Bootcamp",
      institution: "Arizona State University",
      location: "Phoenix, Arizona",
      year: "Completed May 2025",
      description:
        "Intensive, hands-on training in full-stack web development with focus on modern technologies and industry best practices.",
      icon: <FiAward />,
      highlights: [
        "MERN Stack Development",
        "Agile Methodologies",
        "Team Projects",
        "Industry Best Practices",
      ],
    },
    {
      id: 3,
      type: "skill",
      title: "Technical Skills Development",
      institution: "Continuous Learning",
      location: "Self-directed",
      year: "Ongoing",
      description:
        "Consistently expanding technical skills through personal projects, online courses, and staying updated with industry trends.",
      icon: <FiBookOpen />,
      highlights: [
        "Modern Web Technologies",
        "Cloud Platforms",
        "DevOps Practices",
        "Testing Frameworks",
      ],
    },
  ];

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Education & Development</h2>
          <p className={styles.sectionSubtitle}>
            My educational background and continuous learning journey
          </p>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={exp.id} className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <div className={styles.markerIcon}>{exp.icon}</div>
                {index !== experiences.length - 1 && (
                  <div className={styles.timelineLine}></div>
                )}
              </div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeader}>
                  <h3 className={styles.timelineTitle}>{exp.title}</h3>
                  <span className={styles.timelineYear}>
                    <FiCalendar /> {exp.year}
                  </span>
                </div>
                <div className={styles.timelineSubtitle}>
                  <span className={styles.institution}>{exp.institution}</span>
                  <span className={styles.location}>
                    <FiMapPin /> {exp.location}
                  </span>
                </div>
                <p className={styles.timelineDescription}>{exp.description}</p>
                <div className={styles.highlights}>
                  {exp.highlights.map((highlight, hIndex) => (
                    <span key={hIndex} className={styles.highlight}>
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.learningStatement}>
          <p>
            <strong>Continuous Learning:</strong> I believe in staying current
            with evolving technologies and best practices. My learning journey
            includes ongoing exploration of new frameworks, tools, and
            methodologies to enhance my development skills.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Experience;
