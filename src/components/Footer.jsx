import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <a href="#hero" className={styles.logo}>
            <span className={styles.logoSymbol}>✦</span>
            <span>Moazzam</span>
          </a>
          <p className={styles.tagline}>Building digital experiences with passion.</p>
        </div>
        <div className={styles.divider} />
        <div className={styles.bottom}>
          <p className={styles.copy}>© {year} Moazzam Hussain Qadri. Designed & built with ♥</p>
          <div className={styles.links}>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
