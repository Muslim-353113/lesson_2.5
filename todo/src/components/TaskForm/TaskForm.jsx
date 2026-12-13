import { useRef } from 'react'
import { useTaskStore } from '../../store/useTaskStore'
import styles from './TaskForm.module.css'

export const TaskForm = () => {
  const inputRef = useRef(null)
  const addTask = useTaskStore((state) => state.addTask)
  const handleSubmit = (e) => {
    e.preventDefault()

    const value = inputRef.current.value
    if (!value.trim()) return

    addTask(value)
    inputRef.current.value = ''
    inputRef.current.focus()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Что нужно сделать?"
        className={styles.input}
        autoFocus
        maxLength={120}
      />
      <button type="submit" className={styles.button}>
        Добавить
      </button>
    </form>
  )
}