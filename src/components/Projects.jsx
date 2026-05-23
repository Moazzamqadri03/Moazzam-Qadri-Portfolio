import { useState } from 'react'
import styles from './Projects.module.css'

const projects = [
  {
    title: 'Portfolio Website',
    description:
      'This very portfolio — built from scratch with React and Vite. Features particle animations, custom cursor, typing effect, glowing project cards, and full mobile responsiveness.',
    tags: ['React', 'Vite', 'CSS Modules', 'JavaScript'],
    github: 'https://github.com/Moazzamqadri03',
    live: null,
    comingSoon: false,
    gradient: 'linear-gradient(135deg, #64ffda22, #7b5ea733)',
    accentColor: '#64ffda',
  },
  {
    title: 'DSA Practice Hub',
    description:
      'A curated collection of Data Structures & Algorithms solutions in C++ and Java. Covers arrays, linked lists, trees, graphs, dynamic programming and more.',
    tags: ['C++', 'Java', 'DSA', 'Algorithms'],
    github: 'https://github.com/Moazzamqadri03',
    live: null,
    comingSoon: false,
    gradient: 'linear-gradient(135deg, #7b5ea733, #ff6b6b22)',
    accentColor: '#7b5ea7',
  },
  {
    title: 'Weather App',
    description:
      'A responsive live weather dashboard that shows current conditions, temperature, humidity, pressure, wind speed, sunrise, and sunset for any city.',
    tags: ['React', 'OpenWeather API', 'JavaScript', 'Responsive'],
    github: null,
    live: 'https://weather-app-j36y.vercel.app',
    comingSoon: false,
    gradient: 'linear-gradient(135deg, #4facfe33, #00f2fe33)',
    accentColor: '#4facfe',
  },
  {
    title: 'Web App Project ✦',
    description:
      'An exciting full-stack web application currently in active development. Stay tuned — something great is coming soon.',
    tags: ['React', 'Node.js', 'PHP', '???'],
    github: null,
    live: null,
    comingSoon: true,
    gradient: 'linear-gradient(135deg, #ff6b6b22, #ffd16622)',
    accentColor: '#ff6b6b',
  },
  {
    title: 'Next Big Thing',
    description:
      'A brand new idea taking shape. Combining modern web tech with creative problem-solving to build something truly useful.',
    tags: ['TBA', 'TBA'],
    github: null,
    live: null,
    comingSoon: true,
    gradient: 'linear-gradient(135deg, #ffd16622, #64ffda22)',
    accentColor: '#ffd166',
  },
]

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div
      className={`${styles.card} ${project.comingSoon ? styles.cardSoon : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      style={{ '--accent-color': project.accentColor }}
    >
      {hovered && !project.comingSoon && (
        <div
          className={styles.cursorGlow}
          style={{
            left: mousePos.x,
            top: mousePos.y,
            background: `radial-gradient(300px circle at center, ${project.accentColor}18, transparent)`,
          }}
        />
      )}

      {project.comingSoon && (
        <div className={styles.soonOverlay}>
          <div className={styles.soonBadge}>
            <span className={styles.soonText}>Coming Soon</span>
            <div className={styles.soonDots}>
              <span /><span /><span />
            </div>
          </div>
        </div>
      )}

      <div className={styles.cardInner} style={{ background: project.gradient }}>
        <div className={styles.cardTop}>
          <div className={styles.folderIcon}>
            <svg width="36" height="32" viewBox="0 0 36 32" fill="none">
              <path d="M14.5 2H4a2 2 0 0 0-2 2v22a2 2 0 0 0 2 2h28a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H18l-3.5-4z"
                fill="none" stroke={project.accentColor} strokeWidth="1.5"/>
            </svg>
          </div>
          {!project.comingSoon && (
            <div className={styles.cardLinks}>
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener" className={styles.iconLink} aria-label="GitHub">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener" className={styles.iconLink} aria-label="Live Demo">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>
              )}
            </div>
          )}
        </div>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.description}</p>
        <div className={styles.cardTags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>03 — Projects</span>
          <h2 className={styles.title}>Things I've Built</h2>
          <p className={styles.subtitle}>
            A selection of my recent work — with more always in progress.
          </p>
        </div>
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
        <div className={styles.footer}>
          <a href="https://github.com/Moazzamqadri03" target="_blank" rel="noopener" className={styles.moreLink}>
            See more on GitHub
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </section>
  )
}
