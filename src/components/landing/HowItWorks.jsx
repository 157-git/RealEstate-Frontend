import { Search, FileText, CheckCircle, Users } from 'lucide-react'
import styles from './HowItWorks.module.css'

const steps = [
  { icon: Search,      num: '01', title: 'Search & Discover',    desc: 'Browse verified listings across all Pune localities. Filter by area, budget, BHK type, and amenities.' },
  { icon: Users,       num: '02', title: 'Connect Directly',     desc: 'Talk straight to owners or agents. No middleman markup. Schedule site visits directly through the platform.' },
  { icon: FileText,    num: '03', title: 'Check Documents',      desc: 'View RERA numbers, title documents, and use our stamp duty & ready reckoner calculator before deciding.' },
  { icon: CheckCircle, num: '04', title: 'Close the Deal',       desc: 'Pay token amount securely, sign agreement online, and get assisted to the Haveli office for registration.' },
]

export default function HowItWorks() {
  return (
    <section className={`section-pad ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <span className={`badge badge-saffron ${styles.badge}`}>Simple Process</span>
          <h2>How GharDeal Works</h2>
          <p>Buy, rent or sell in 4 easy steps — no broker hassle, no hidden fees.</p>
        </div>

        <div className={styles.grid}>
          {steps.map((s, i) => (
            <div key={s.num} className={styles.step}>
              <div className={styles.stepNum}>{s.num}</div>
              <div className={styles.iconWrap}>
                <s.icon size={26} strokeWidth={1.8} />
              </div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
              {i < steps.length - 1 && <div className={styles.connector} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
