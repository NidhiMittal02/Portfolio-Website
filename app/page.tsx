"use client";

import { useEffect, useState } from "react";
import { portfolio } from "./data/portfolio";

function MailIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.2-.4 6.5-1.6 6.5-7A5.4 5.4 0 0 0 19 4.8 5 5 0 0 0 18.9 1S17.7.6 15 2.4a13.4 13.4 0 0 0-7 0C5.3.6 4.1 1 4.1 1A5 5 0 0 0 4 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.5 7A4.8 4.8 0 0 0 8 18v4" />
      <path d="M8 18c-3 .9-3-1.5-4.2-1.8" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M14 3h7v7" />
      <path d="M10 14 21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </svg>
  );
}

function ArrowIcon() {
  return <span className="arrow-icon">↗</span>;
}

export default function Home() {
  /*
   * INTRO SEQUENCE
   *
   * 3 → rocket
   * 2 → rocket
   * 1 → rocket
   * portfolio
   */
  const [introNumber, setIntroNumber] = useState(3);
  const [rocketLaunch, setRocketLaunch] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    let currentNumber = 3;

    const runSequence = () => {
      setIntroNumber(currentNumber);
      setRocketLaunch(false);

      // Rocket appears shortly after the number
      setTimeout(() => {
        setRocketLaunch(true);
      }, 180);

      // Move to next number after rocket launch
      if (currentNumber > 1) {
        setTimeout(() => {
          currentNumber -= 1;
          runSequence();
        }, 1150);
      } else {
        // After 1 + rocket launch, show website
        setTimeout(() => {
          setIntroDone(true);
        }, 1250);
      }
    };

    runSequence();

    return () => {};
  }, []);

  return (
    <>
      {!introDone && (
        <div className="intro-screen">
          <div
            key={introNumber}
            className="intro-number"
          >
            {introNumber}
          </div>

          <div
            key={`rocket-${introNumber}`}
            className={`intro-rocket ${
              rocketLaunch ? "launching" : ""
            }`}
          >
            🚀
          </div>
        </div>
      )}

      <main
        className={`site ${
          introDone ? "site-visible" : ""
        }`}
      >
        {/* BACKGROUND */}
        <div className="space-background">
          <span className="planet planet-one" />
          <span className="planet planet-two" />
          <span className="planet planet-three" />
        </div>

        <div className="stars" />

        {/* NAVBAR */}
        <nav className="navbar">
          <a href="#" className="logo">
            &lt;NM /&gt;
          </a>

          <div className="nav-links">
            <a href="#stats">Stats</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#achievements">Achievements</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>

          <a
            href={`mailto:${portfolio.contact.email}`}
            className="nav-say-hello"
          >
            say hello
          </a>
        </nav>

        {/* HERO */}
        <section className="hero">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              available for opportunities
            </div>

            <h1 className="hero-title">
              <span>Nidhi</span>{" "}
              <span>Mittal</span>
            </h1>

            <p className="hero-subtitle">
              {portfolio.role}
            </p>

            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot-red" />
                  <span className="dot-yellow" />
                  <span className="dot-green" />
                </div>

                <span className="terminal-name">
                  ~/nidhi-mittal/portfolio
                </span>
              </div>

              <div className="terminal-body">
                <p>
                  <span className="terminal-purple">
                    const
                  </span>{" "}
                  <span className="terminal-white">
                    name
                  </span>{" "}
                  <span className="terminal-white">
                    =
                  </span>{" "}
                  <span className="terminal-yellow">
                    &quot;Nidhi Mittal&quot;
                  </span>
                  <span className="cursor">|</span>
                </p>

                <p>
                  <span className="terminal-purple">
                    const
                  </span>{" "}
                  <span className="terminal-white">
                    role
                  </span>{" "}
                  <span className="terminal-white">
                    =
                  </span>{" "}
                  <span className="terminal-yellow">
                    &quot;AI/ML Engineer&quot;
                  </span>
                </p>

                <p>
                  <span className="terminal-purple">
                    const
                  </span>{" "}
                  <span className="terminal-white">
                    passion
                  </span>{" "}
                  <span className="terminal-white">
                    =
                  </span>{" "}
                  <span className="terminal-yellow">
                    &quot;Building intelligent solutions&quot;
                  </span>
                </p>

                <p>
                  <span className="terminal-purple">
                    return
                  </span>{" "}
                  <span className="terminal-white">
                    passion + creativity;
                  </span>
                </p>
              </div>
            </div>

            <p className="hero-description">
              {portfolio.passion}
            </p>
          </div>
        </section>

        {/* STATS */}
        <section id="stats" className="section stats-section">
          <div className="section-heading">
            <p className="section-label">
              // competitive_profile
            </p>

            <h2>
              Quick <span>Snapshot</span>
            </h2>
          </div>

          <div className="stats-grid">
            {portfolio.stats.map((stat, index) => {
              const content = (
                <>
                  <div className="stat-value">
                    {stat.value}
                  </div>

                  <div className="stat-label">
                    {stat.label}
                  </div>
                </>
              );

              if (stat.link) {
                return (
                  <a
                    href={stat.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stat-card clickable-card"
                    key={index}
                  >
                    {content}

                    <ArrowIcon />
                  </a>
                );
              }

              return (
                <div
                  className="stat-card"
                  key={index}
                >
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="section"
        >
          <div className="section-heading">
            <p className="section-label">
              // experience
            </p>

            <h2>
              Where I&apos;ve{" "}
              <span>Contributed</span>
            </h2>
          </div>

          <div className="experience-list">
            {portfolio.experience.map(
              (item, index) => (
                <article
                  className="experience-item"
                  key={index}
                >
                  <div className="experience-marker">
                    <span />
                  </div>

                  <div className="experience-card">
                    <div className="experience-top">
                      <div>
                        <h3>
                          <span className="experience-code">
                            &lt;/&gt;
                          </span>

                          {item.role}
                        </h3>

                        <div className="experience-company">
                          {item.company}
                        </div>
                      </div>

                      <div className="experience-period">
                        {item.period}
                      </div>
                    </div>

                    <p className="experience-description">
                      {item.description}
                    </p>

                    <ul>
                      {item.points.map(
                        (point, pointIndex) => (
                          <li key={pointIndex}>
                            {point}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </article>
              )
            )}
          </div>
        </section>

                {/* PROJECTS */}
        <section
          id="projects"
          className="section"
        >
          <div className="section-heading">
            <p className="section-label">
              // projects
            </p>

            <h2>
              Things I&apos;ve{" "}
              <span>Built</span>
            </h2>
          </div>

          <div className="projects-grid">
            {portfolio.projects.map(
              (project, index) => (
                <article
                  className="project-card"
                  key={index}
                >
                  <div className="project-top">
                    <span className="project-index">
                      0{index + 1}
                    </span>

                    {/* GitHub */}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-github"
                      >
                        <ExternalIcon />
                      </a>
                    )}
                  </div>

                  <h3>{project.title}</h3>

                  <p className="project-subtitle">
                    {project.subtitle}
                  </p>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="skill-tags project-tags">
                    {project.technologies.map(
                      (technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      )
                    )}
                  </div>

                  {/* Live Demo */}
                  {project.LiveLink && (
                    <a
                      href={project.LiveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="live-demo"
                    >
                      Live Demo
                      <ArrowIcon />
                    </a>
                  )}
                </article>
              )
            )}
          </div>

          <div className="projects-more">
            <a
              href={portfolio.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="outline-button"
            >
              Explore More Projects{" "}
              <ArrowIcon />
            </a>
          </div>
        </section>
        {/* ACHIEVEMENTS */}
        <section
          id="achievements"
          className="section"
        >
          <div className="section-heading">
            <p className="section-label">
              // achievements
            </p>

            <h2>
              Achieve<span>ments</span>
            </h2>
          </div>

          <div className="achievement-card">
            <div className="achievement-icon">
              ✦
            </div>

            <div className="achievement-content">
              <h3>
                {portfolio.achievement.title}
              </h3>

              <p>
                {portfolio.achievement.description}
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          className="section"
        >
          <div className="section-heading">
            <p className="section-label">
              // skills
            </p>

            <h2>
              Tech <span>Arsenal</span>
            </h2>
          </div>

          <div className="skills-container">
            <SkillGroup
              title="Languages"
              items={
                portfolio.skills.languages
              }
            />

            <SkillGroup
              title="AI / ML"
              items={
                portfolio.skills.aiMl
              }
            />

            <SkillGroup
              title="Frontend"
              items={
                portfolio.skills.frontend
              }
            />

            <SkillGroup
              title="Backend"
              items={
                portfolio.skills.backend
              }
            />

            <SkillGroup
              title="Databases"
              items={
                portfolio.skills.databases
              }
            />

            <SkillGroup
              title="Tools"
              items={
                portfolio.skills.tools
              }
            />

            <SkillGroup
              title="Core Skills"
              items={
                portfolio.skills.core
              }
            />
          </div>
        </section>

        {/* EDUCATION */}
        <section
          id="education"
          className="section"
        >
          <div className="section-heading">
            <p className="section-label">
              // education
            </p>

            <h2>
              Where I <span>Study</span>
            </h2>
          </div>

          <div className="education-list">
            {portfolio.education.map(
              (item, index) => (
                <article
                  className="education-item"
                  key={index}
                >
                  <div className="education-icon">
                    <span>⌂</span>
                  </div>

                  <div className="education-content">
                    <div className="education-top">
                      <div>
                        <h3>
                          {item.institution}
                        </h3>

                        <p className="education-degree">
                          {item.degree}
                        </p>
                      </div>

                      <div className="education-period">
                        {item.period}
                      </div>
                    </div>

                    <p className="education-location">
                      {item.location}
                    </p>

                    <span className="education-score">
                      {item.score}
                    </span>
                  </div>
                </article>
              )
            )}
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="contact-section"
        >
          <div className="contact-inner">
            <p className="contact-label">
              // contact
            </p>

            <h2 className="contact-title">
              Let&apos;s{" "}
              <span>Connect</span>
            </h2>

            <p className="contact-description-new">
              Open to internships,
              collaborations, and
              competitive programming
              discussions.
            </p>

            <div className="contact-links">
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="contact-card email-card"
              >
                <MailIcon />

                <span>
                  {portfolio.contact.email}
                </span>
              </a>

              <a
                href={portfolio.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card linkedin-card"
              >
                <LinkedinIcon />

                <span>LinkedIn</span>
              </a>

              <a
                href={portfolio.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card github-card"
              >
                <GithubIcon />

                <span>GitHub</span>
              </a>

              <a
                href={portfolio.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card leetcode-card"
              >
                <ExternalIcon />

                <span>LeetCode</span>
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <p>
            Designed &amp; built by{" "}
            <span>Nidhi Mittal</span>
          </p>

          <p>© 2026</p>
        </footer>

        <div className="keyboard-hint">
          <span>⌘</span>
          <span>⌘K</span>
        </div>
      </main>
    </>
  );
}

function SkillGroup({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="skill-group">
      <h3>{title}</h3>

      <div className="skill-tags">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}