import styles from './WarningDialog.module.css'

export default function WarningDialog({ title, message, onConfirm, onCancel }) {
  return (
    <div className={styles.backdrop}>
      <div className={styles.dialog}>
        <div className={styles.dialogTitle}>{title}</div>
        <div className={styles.dialogMessage}>{message}</div>
        <div className={styles.dialogActions}>
          <button className={styles.cancelBtn} onClick={onCancel}>Cancel</button>
          <button className={styles.confirmBtn} onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  )
}