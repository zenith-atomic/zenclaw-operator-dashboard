import { NavLink } from 'react-router-dom'
import styles from './Sidebar.module.css'

const NAV = [
  { to: '/',          label: 'Dashboard',      icon: '◈' },
  { to: '/leads',     label: 'Leads',           icon: '◉' },
  { to: '/approvals', label: 'Approval Inbox',  icon: '◈' },
  { to: '/ops',       label: 'Ops Console',     icon: '◈' },
  { to: '/settings',  label: 'Settings',        icon: '◈' },
]

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.brandIcon}>◎</span>
        <span className={styles.brandName}>Zenclaw</span>
      </div>
      <nav className={styles.nav}>
        {NAV.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className={styles.footer}>
        <span className={styles.version}>v0.1.0</span>
      </div>
    </aside>
  )
}