import styles from './About.module.css'
import photo from '../assets/photo.jpg'

const stats = [
  { value: 'CS', label: 'Student' },
  { value: '10+', label: 'Technologies' },
  { value: '∞', label: 'Curiosity' },
  { value: '☕', label: 'Driven' },
]

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>01 — About</span>
          <h2 className={styles.title}>The Person Behind the Code</h2>
        </div>

        <div className={styles.grid}>
          <div className={styles.photoCol}>
            <div className={styles.photoWrap}>
              <img src={photo} alt="Moazzam Hussain Qadri" className={styles.photo} />
              <div className={styles.photoGlow} />
              <div className={styles.photoBorder} />
            </div>
            <div className={styles.statsGrid}>
              {stats.map((s) => (
                <div key={s.label} className={styles.statCard}>
                  <span className={styles.statValue}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.textCol}>
            <p className={styles.lead}>
              I'm Moazzam Hussain Qadri — a Computer Science student who's passionate
              about building things for the web.
            </p>
            <p className={styles.body}>
              I enjoy working across the full spectrum of web development — from crafting
              pixel-perfect UIs with HTML, CSS, JavaScript and React, to solving algorithmic
              challenges in C++, Java, and Python. I'm always looking to grow and push my
              skills further.
            </p>
            <p className={styles.body}>
              Beyond code, I love exploring new technologies, learning DSA concepts, and
              building projects that actually solve real problems. I believe that consistent
              learning and a curious mindset are the most powerful tools a developer can have.
            </p>

            <div className={styles.highlights}>
              {[
                '🎓 Pursuing B.Tech in Computer Science Engineering',
                '🌐 Focused on Web Development',
                '🚀 Open to internships & collaborations',
                '📚 Currently deepening DSA & system design',
              ].map((item) => (
                <div key={item} className={styles.highlightItem}>{item}</div>
              ))}
            </div>

            <div className={styles.resumeRow}>
              <a href="/resume.pdf" target="_blank" rel="noopener" className={styles.resumeBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
