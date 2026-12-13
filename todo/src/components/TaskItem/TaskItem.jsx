import { useTaskStore } from '../../store/useTaskStore'
import styles from './TaskItem.module.css'

export const TaskItem = ({ task }) => {
  const toggleTask = useTaskStore((state) => state.toggleTask)
  const deleteTask = useTaskStore((state) => state.deleteTask)

  return (
    <li className={`${styles.item} ${task.done ? styles.done : ''}`}>
      <label className={styles.label}>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => toggleTask(task.id)}
          className={styles.checkbox}
        />
        <span className={styles.text}>{task.text}</span>
      </label>

      <button
        className={styles.deleteBtn}
        onClick={() => deleteTask(task.id)}
        aria-label="Удалить задачу"
      >
        ✕
      </button>
    </li>
  )
}