import styles from './Skills.module.css'

const skillCategories = [
  {
    title: 'Frontend',
    icon: '⬡',
    color: '#64ffda',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js'],
  },
  {
    title: 'Programming Languages',
    icon: '◈',
    color: '#7b5ea7',
    skills: ['C', 'C++', 'Java', 'Python', 'PHP'],
  },
  {
    title: 'Computer Science',
    icon: '◉',
    color: '#ff6b6b',
    skills: ['Data Structures', 'Algorithms', 'OOP', 'Problem Solving', 'Logic Building'],
  },
  {
    title: 'Tools & Others',
    icon: '◈',
    color: '#ffd166',
    skills: ['Git', 'GitHub', 'VS Code', 'Linux', 'Responsive Design'],
  },
]

export default function Skills() {
  return (
    <section className={styles.skills} id="skills">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>02 — Skills</span>
          <h2 className={styles.title}>What I Work With</h2>
          <p className={styles.subtitle}>
            A toolkit built through projects, coursework, and relentless curiosity.
          </p>
        </div>
        <div className={styles.grid}>
          {skillCategories.map((cat) => (
            <div key={cat.title} className={styles.card} style={{ '--cat-color': cat.color }}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon} style={{ color: cat.color }}>{cat.icon}</span>
                <h3 className={styles.cardTitle}>{cat.title}</h3>
              </div>
              <div className={styles.tags}>
                {cat.skills.map((skill) => (
                  <span key={skill} className={styles.skillTag}>{skill}</span>
                ))}
              </div>
              <div className={styles.cardGlow} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
