import React, { useState } from "react";
import { FiSend, FiMail, FiLinkedin, FiGithub } from "react-icons/fi";
import styles from "./Contact.module.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({
    submitted: false,
    submitting: false,
    error: false,
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({
      submitted: false,
      submitting: true,
      error: false,
      message: "",
    });

    try {
      const formDataToSend = new FormData();
      formDataToSend.append(
        "access_key",
        "dc342ad7-c32a-4ea4-8f69-ad568e8b7fb0"
      );
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("message", formData.message);

      // Optional (helps you identify emails)
      formDataToSend.append(
        "subject",
        "New Message from Portfolio Contact Form"
      );

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          submitted: true,
          submitting: false,
          error: false,
          message: "Thank you! Your message has been sent successfully.",
        });

        setFormData({ name: "", email: "", message: "" });

        setTimeout(() => {
          setStatus({
            submitted: false,
            submitting: false,
            error: false,
            message: "",
          });
        }, 3000);
      } else {
        setStatus({
          submitted: false,
          submitting: false,
          error: true,
          message: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      setStatus({
        submitted: false,
        submitting: false,
        error: true,
        message: "Network error. Please check your connection and try again.",
      });
    }
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Get In Touch</h2>
          <p className={styles.sectionSubtitle}>
            I'm currently open to new opportunities and would love to connect
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.contactInfo}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Contact Information</h3>
              <p className={styles.infoText}>
                Feel free to reach out for collaborations, opportunities, or
                just to say hello!
              </p>

              <div className={styles.contactDetails}>
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}>
                    <FiMail />
                  </div>
                  <div>
                    <h4>Email</h4>
                    <a
                      href="mailto:elhadjamadoubah@gmail.com"
                      className={styles.contactLink}
                    >
                      elhadjamadoubah@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className={styles.socialLinks}>
                <h4>Connect with me</h4>
                <div className={styles.socialIcons}>
                  <a
                    href="https://github.com/Elhadj-Bah"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialIcon}
                    aria-label="GitHub"
                  >
                    <FiGithub />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/elhadj-bah-b5a91b274/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialIcon}
                    aria-label="LinkedIn"
                  >
                    <FiLinkedin />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.contactForm}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.formLabel}>
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.formInput}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.formLabel}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.formInput}
                  placeholder="Your email"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.formLabel}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={styles.formTextarea}
                  placeholder="Your message"
                  rows="5"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={status.submitting}
              >
                {status.submitting ? (
                  "Sending..."
                ) : (
                  <>
                    <FiSend /> Send Message
                  </>
                )}
              </button>

              {status.submitted && (
                <div className={styles.successMessage}>{status.message}</div>
              )}

              {status.error && (
                <div className={styles.errorMessage}>{status.message}</div>
              )}
            </form>
          </div>
        </div>

        <div className={styles.ctaSection}>
          <p className={styles.ctaText}>
            <strong>For Recruiters & Hiring Managers:</strong> I'm actively
            seeking Junior Full Stack Developer positions. My combination of
            Computer Science education and recent intensive training makes me a
            strong candidate ready to contribute and grow with your team.
          </p>

          <a
            href="/src/assets/Ehadj Bah's Resume.docx.pdf"
            download
            className={styles.resumeBtn}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
