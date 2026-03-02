import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Building2, Users, Calendar,
  MessageSquare, Calculator, ChevronLeft, ChevronRight,
  Bell, Search, LogOut, Settings, BadgeCheck,
  Star, Menu, X
} from 'lucide-react'
import { agentProfile } from '../../data/mockData.js'
import styles from './DashboardLayout.module.css'

const NAV_ITEMS = [
  { to: '/agent/dashboard',             icon: LayoutDashboard, label: 'Overview',        end: true },
  { to: '/agent/dashboard/listings',    icon: Building2,       label: 'My Listings' },
  { to: '/agent/dashboard/leads',       icon: Users,           label: 'Leads & Inquiries' },
  { to: '/agent/dashboard/visits',      icon: Calendar,        label: 'Site Visits' },
  { to: '/agent/dashboard/messages',    icon: MessageSquare,   label: 'Messages',         badge: 3 },
  { to: '/agent/dashboard/calculator',  icon: Calculator,      label: 'Stamp Duty / RR' },
]

function Avatar({ name, size = 36 }) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  return (
    <div className={styles.avatar} style={{ width: size, height: size, fontSize: size * 0.35 }}>
      {initials}
    </div>
  )
}

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className={`${styles.shell} ${collapsed ? styles.sidebarCollapsed : ''}`}>

      {/* ── Mobile overlay ── */}
      {mobileOpen && <div className={styles.mobileOverlay} onClick={() => setMobileOpen(false)} />}

      {/* ── Sidebar ── */}
      <aside className={`${styles.sidebar} ${mobileOpen ? styles.mobileVisible : ''}`}>

        {/* Sidebar Header */}
        <div className={styles.sidebarHead}>
          <div className={styles.brand} onClick={() => navigate('/')}>
            <div className={styles.brandIcon}>
              <Building2 size={16} strokeWidth={2.5} />
            </div>
            {!collapsed && (
              <span className={styles.brandText}>
                Ghar<span>Deal</span>
              </span>
            )}
          </div>
          <button
            className={styles.collapseBtn}
            onClick={() => setCollapsed(c => !c)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        </div>

        {/* Agent Profile Card */}
        <div className={styles.agentCard}>
          <Avatar name={agentProfile.name} size={collapsed ? 34 : 40} />
          {!collapsed && (
            <div className={styles.agentInfo}>
              <div className={styles.agentName}>
                {agentProfile.name}
                {agentProfile.verified && (
                  <span className={styles.verifiedBadge} title="RERA Verified">
                    <BadgeCheck size={13} />
                  </span>
                )}
              </div>
              <div className={styles.agentMeta}>
                <Star size={11} fill="currentColor" /> {agentProfile.rating} · {agentProfile.city}
              </div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className={styles.nav}>
          {!collapsed && <span className={styles.navSection}>NAVIGATION</span>}
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navActive : ''}`
              }
              title={collapsed ? item.label : undefined}
            >
              <span className={styles.navIcon}><item.icon size={18} strokeWidth={1.8} /></span>
              {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
              {!collapsed && item.badge && (
                <span className={styles.navBadge}>{item.badge}</span>
              )}
              {collapsed && item.badge && (
                <span className={styles.navBadgeDot} />
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className={styles.sidebarFoot}>
          <button className={styles.footBtn} title="Settings">
            <Settings size={17} strokeWidth={1.8} />
            {!collapsed && <span>Settings</span>}
          </button>
          <button className={styles.footBtn} onClick={() => navigate('/agent/login')} title="Logout">
            <LogOut size={17} strokeWidth={1.8} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className={styles.main}>

        {/* Topbar */}
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <button className={styles.mobileMenuBtn} onClick={() => setMobileOpen(o => !o)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className={styles.searchWrap}>
              <Search size={15} className={styles.searchIcon} />
              <input className={styles.searchInput} placeholder="Search listings, leads, clients…" />
            </div>
          </div>
          <div className={styles.topbarRight}>
            <button className={styles.topbarBtn}>
              <Bell size={18} strokeWidth={1.8} />
              <span className={styles.notifDot} />
            </button>
            <div className={styles.topbarProfile}>
              <Avatar name={agentProfile.name} size={32} />
              <span className={styles.topbarName}>{agentProfile.name.split(' ')[0]}</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
