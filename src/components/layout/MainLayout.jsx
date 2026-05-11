import Sidebar from './Sidebar'
import styles from './MainLayout.module.css'

export default function MainLayout({ children }) {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <main className={styles.content}>
        {children}
      </main>
    </div>
  )
}