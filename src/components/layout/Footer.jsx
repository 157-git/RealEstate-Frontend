import { Link } from 'react-router-dom'
import { Home, Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>

        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}><Home size={16} /></span>
            <span>Ghar<span>Deal</span></span>
          </div>
          <p>Pune's most trusted property platform. No hidden broker fees. Direct deals between buyers, sellers & tenants.</p>
          <div className={styles.social}>
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="#" aria-label="YouTube"><Youtube size={18} /></a>
          </div>
        </div>

        <div className={styles.links}>
          <div className={styles.col}>
            <h5>Buy & Sell</h5>
            <a href="#">Properties for Sale</a>
            <a href="#">Properties for Rent</a>
            <a href="#">New Projects</a>
            <a href="#">Commercial Properties</a>
            <a href="#">Plot / Land</a>
          </div>
          <div className={styles.col}>
            <h5>Tools</h5>
            <a href="#">Stamp Duty Calculator</a>
            <a href="#">Ready Reckoner</a>
            <a href="#">EMI Calculator</a>
            <a href="#">Auspicious Dates</a>
            <a href="#">Haveli Office Finder</a>
          </div>
          <div className={styles.col}>
            <h5>For Agents</h5>
            <Link to="/agent/register">Register as Agent</Link>
            <Link to="/agent/login">Agent Login</Link>
            <a href="#">RERA Compliance</a>
            <a href="#">Agent Dashboard</a>
          </div>
          <div className={styles.col}>
            <h5>Contact</h5>
            <a href="tel:+912012345678"><Phone size={13} /> 020-12345678</a>
            <a href="mailto:hello@ghardeal.in"><Mail size={13} /> hello@ghardeal.in</a>
            <a href="#"><MapPin size={13} /> Shivajinagar, Pune 411005</a>
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© {new Date().getFullYear()} GharDeal. All rights reserved. | Pune, Maharashtra</p>
        <div className={styles.legal}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
          <a href="#">RERA Info</a>
        </div>
      </div>
    </footer>
  )
}
