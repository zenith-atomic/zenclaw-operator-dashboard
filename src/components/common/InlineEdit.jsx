import { useState } from 'react'
import styles from './InlineEdit.module.css'

export default function InlineEdit({ value, onSave, placeholder = 'Click to edit', multiline = false }) {
  const [editing, setEditing] = useState(false)
  const [val, setVal] = useState(value || '')

  const save = () => {
    setEditing(false)
    if (val !== value) onSave(val)
  }

  const cancel = () => {
    setVal(value || '')
    setEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !multiline) save()
    if (e.key === 'Escape') cancel()
  }

  if (!editing) {
    return (
      <span className={styles.display} onClick={() => setEditing(true)}>
        {value || <span className={styles.placeholder}>{placeholder}</span>}
      </span>
    )
  }

  if (multiline) {
    return (
      <textarea
        className={styles.input}
        value={val}
        onChange={e => setVal(e.target.value)}
        onBlur={save}
        onKeyDown={e => { if (e.key === 'Escape') cancel() }}
        autoFocus
        rows={3}
      />
    )
  }

  return (
    <input
      className={styles.input}
      value={val}
      onChange={e => setVal(e.target.value)}
      onBlur={save}
      onKeyDown={handleKeyDown}
      autoFocus
    />
  )
}