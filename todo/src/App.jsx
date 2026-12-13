import { TaskForm, TaskList } from './components'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <h1 className={styles.title}>📝 Мои задачи</h1>
        <TaskForm />
        <TaskList />
      </div>
    </div>
  )
}

export default App