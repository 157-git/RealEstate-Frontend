import { Link } from 'react-router-dom'
import { BadgeCheck, TrendingUp, Users, Shield } from 'lucide-react'
import styles from './AgentCTA.module.css'

const perks = [
  { icon: TrendingUp, text: 'Manage & showcase your listings in one dashboard' },
  { icon: Users,      text: 'Connect with verified buyers & tenants directly' },
  { icon: BadgeCheck, text: 'RERA-verified agent badge builds trust instantly' },
  { icon: Shield,     text: 'Transparent commission tracking per deal' },
]

export default function AgentCTA() {
  return (
    <section className={`section-pad ${styles.section}`}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left}>
            <span className={`badge badge-saffron`}>For Licensed Agents</span>
            <h2 className={styles.heading}>
              Grow Your Real Estate Business with GharDeal
            </h2>
            <p className={styles.sub}>
              Join 500+ Pune agents already closing deals faster. List unlimited properties,
              manage leads, and build your verified profile — all in one platform.
            </p>
            <ul className={styles.perks}>
              {perks.map(p => (
                <li key={p.text}>
                  <span className={styles.perkIcon}><p.icon size={15} /></span>
                  {p.text}
                </li>
              ))}
            </ul>
            <div className={styles.ctas}>
              <Link to="/agent/register" className="btn btn-primary btn-lg">
                Register as Agent — Free
              </Link>
              <Link to="/agent/login" className="btn btn-outline btn-lg">
                Already registered? Login
              </Link>
            </div>
          </div>
          <div className={styles.right}>
            <div className={styles.agentCard}>
              <div className={styles.agentCardHeader}>Agent Dashboard Preview</div>
              <div className={styles.agentStats}>
                <div className={styles.agentStat}>
                  <span>24</span>
                  <small>Active Listings</small>
                </div>
                <div className={styles.agentStat}>
                  <span>8</span>
                  <small>Open Leads</small>
                </div>
                <div className={styles.agentStat}>
                  <span>₹2.1L</span>
                  <small>Commission MTD</small>
                </div>
              </div>
              <div className={styles.agentPipeline}>
                <div className={styles.pipelineLabel}>Deal Pipeline</div>
                {[
                  { stage: 'Site Visit Scheduled', count: 5, color: 'var(--saffron)' },
                  { stage: 'Negotiation', count: 3, color: 'var(--warning)' },
                  { stage: 'Token Received', count: 2, color: 'var(--success)' },
                ].map(p => (
                  <div key={p.stage} className={styles.pipelineRow}>
                    <span>{p.stage}</span>
                    <span className={styles.pipelineCount} style={{ background: p.color + '22', color: p.color }}>{p.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
