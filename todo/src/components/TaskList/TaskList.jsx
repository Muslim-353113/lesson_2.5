import { useTaskStore } from '../../store/useTaskStore'
import { TaskItem } from '../TaskItem/TaskItem.jsx'
import styles from './TaskList.module.css'

export const TaskList = () => {
  const tasks = useTaskStore((state) => state.tasks)

  if (tasks.length === 0) {
    return (
      <div className={styles.empty}>
        Список пуст — добавьте первую задачу
      </div>
    )
  }

  return (
    <ul className={styles.ul}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}