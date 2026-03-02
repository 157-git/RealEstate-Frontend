import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, ChevronDown } from 'lucide-react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isLanding = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  const navClass = [
    styles.navbar,
    isLanding && !scrolled ? styles.transparent : styles.solid,
    scrolled ? styles.scrolled : ''
  ].join(' ')

  return (
    <header className={navClass}>
      <div className={`container ${styles.inner}`}>

        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <Home size={18} strokeWidth={2.5} />
          </span>
          <span className={styles.logoText}>
            Ghar<span className={styles.logoAccent}>Deal</span>
          </span>
          <span className={styles.logoPune}>Pune</span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          <Link to="/" className={styles.navLink}>Buy</Link>
          <Link to="/" className={styles.navLink}>Rent</Link>
          <Link to="/" className={styles.navLink}>Sell</Link>
          <div className={styles.navDrop}>
            <button className={styles.navLink}>
              More <ChevronDown size={14} />
            </button>
            <div className={styles.dropMenu}>
              <a href="#">Stamp Duty Calculator</a>
              <a href="#">Ready Reckoner</a>
              <a href="#">EMI Calculator</a>
              <a href="#">Auspicious Dates</a>
            </div>
          </div>
        </nav>

        {/* CTA */}
        <div className={styles.actions}>
          <Link to="/agent/login" className={`btn btn-ghost ${styles.agentLink}`}>
            Agent Login
          </Link>
          <Link to="/agent/register" className="btn btn-primary btn-sm">
            List Property
          </Link>
          <button
            className={styles.hamburger}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${open ? styles.mobileOpen : ''}`}>
        <Link to="/" className={styles.mobileLink}>Buy Property</Link>
        <Link to="/" className={styles.mobileLink}>Rent Property</Link>
        <Link to="/" className={styles.mobileLink}>Sell Property</Link>
        <Link to="/" className={styles.mobileLink}>Stamp Duty Calculator</Link>
        <Link to="/" className={styles.mobileLink}>Ready Reckoner</Link>
        <div className={styles.mobileCta}>
          <Link to="/agent/login" className="btn btn-outline btn-full">Agent Login</Link>
          <Link to="/agent/register" className="btn btn-primary btn-full">List Property Free</Link>
        </div>
      </div>
    </header>
  )
}
