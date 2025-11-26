import { useState } from 'react';
import { useTaskStore } from '../../store/taskStore';
import styles from './TaskInput.module.css';

export const TaskInput = () => {
  const [taskName, setTaskName] = useState('');
  const startTask = useTaskStore((state) => state.startTask);

  const handleSubmit = () => {
    if (taskName.trim()) {
      startTask(taskName.trim());
      setTaskName('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className={styles.container}>
      <input
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Новая задача..."
        className={styles.input}
      />
      <button onClick={handleSubmit} className={styles.playButton}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <path d="M10 8L16 12L10 16V8Z" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
};
