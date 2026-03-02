import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, MapPin, ChevronDown } from 'lucide-react'
import styles from './Hero.module.css'

const TABS = ['Buy', 'Rent', 'Commercial', 'Plot / Land']

const LOCATIONS = [
  'Kothrud', 'Baner', 'Wakad', 'Hinjewadi', 'Aundh', 'Shivajinagar',
  'Koregaon Park', 'Viman Nagar', 'Hadapsar', 'Kharadi', 'Pune City',
]

export default function Hero() {
  const [activeTab, setActiveTab] = useState('Buy')
  const [location, setLocation]   = useState('')
  const [propType, setPropType]   = useState('')

  return (
    <section className={styles.hero}>
      {/* Background */}
      <div className={styles.bg}>
        <div className={styles.bgOverlay} />
        <div className={styles.bgPattern} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.eyebrow}>
          <span className={`badge badge-saffron ${styles.badge}`}>
            🏘️ Pune's No-Broker Property Portal
          </span>
        </div>

        <h1 className={styles.heading}>
          Find Your <span className={styles.accent}>Perfect Home</span>
          <br />in Pune
        </h1>
        <p className={styles.sub}>
          Buy, Sell or Rent property directly — without brokers.<br />
          Verified listings across all major Pune localities.
        </p>

        {/* Search Box */}
        <div className={`card ${styles.searchBox}`}>
          {/* Tabs */}
          <div className={styles.tabs}>
            {TABS.map(t => (
              <button
                key={t}
                className={`${styles.tab} ${activeTab === t ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(t)}
              >{t}</button>
            ))}
          </div>

          {/* Inputs */}
          <div className={styles.searchRow}>
            <div className={`form-input-icon ${styles.locationInput}`}>
              <MapPin size={16} className="input-icon" />
              <input
                list="locations"
                className="form-input"
                placeholder="Area, Locality or Pincode in Pune"
                value={location}
                onChange={e => setLocation(e.target.value)}
              />
              <datalist id="locations">
                {LOCATIONS.map(l => <option key={l} value={l} />)}
              </datalist>
            </div>

            <div className={`form-input-icon ${styles.typeInput}`}>
              <select
                className="form-input form-select"
                value={propType}
                onChange={e => setPropType(e.target.value)}
              >
                <option value="">Property Type</option>
                <option>1 BHK</option>
                <option>2 BHK</option>
                <option>3 BHK</option>
                <option>4 BHK+</option>
                <option>Shop / Office</option>
                <option>Plot / Land</option>
                <option>Villa / Bungalow</option>
              </select>
            </div>

            <button className={`btn btn-primary btn-lg ${styles.searchBtn}`}>
              <Search size={18} />
              Search
            </button>
          </div>

          {/* Quick Links */}
          <div className={styles.quickLinks}>
            <span className={styles.quickLabel}>Popular:</span>
            {['Baner', 'Wakad', 'Kothrud', 'Hinjewadi', 'Koregaon Park'].map(area => (
              <button key={area} className={styles.quickPill}>{area}</button>
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <div className={styles.stats}>
          {[
            { num: '12,000+', label: 'Active Listings' },
            { num: '8,500+',  label: 'Happy Families' },
            { num: '₹0',      label: 'Broker Fees' },
            { num: '180+',    label: 'Localities' },
          ].map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className={styles.scrollCue}>
        <ChevronDown size={20} />
      </div>
    </section>
  )
}
