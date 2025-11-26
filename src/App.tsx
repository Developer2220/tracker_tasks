import { TaskInput } from './components/TaskInput';
import { ActiveTask } from './components/ActiveTask';
import { CompletedTasks } from './components/CompletedTasks';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <TaskInput />
        <ActiveTask />
        <CompletedTasks />
      </div>
    </div>
  );
}

export default App;
