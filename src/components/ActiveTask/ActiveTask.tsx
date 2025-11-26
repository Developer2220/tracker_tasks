import { useEffect, useState } from 'react';
import { useTaskStore } from '../../store/taskStore';
import { formatTime, formatDuration } from '../../utils/timeFormat';
import styles from './ActiveTask.module.css';

export const ActiveTask = () => {
  const { activeTask, stopTask } = useTaskStore();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!activeTask) {
      setElapsed(0);
      return;
    }

    const updateElapsed = () => {
      const now = new Date();
      const diff = Math.floor((now.getTime() - activeTask.startTime.getTime()) / 1000);
      setElapsed(diff);
    };

    updateElapsed();
    const interval = setInterval(updateElapsed, 1000);

    return () => clearInterval(interval);
  }, [activeTask]);

  if (!activeTask) {
    return null;
  }

  const currentTime = new Date();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.label}>Выполняемые задачи</span>
      </div>
      <div className={styles.content}>
        <div className={styles.taskInfo}>
          <h3 className={styles.taskName}>{activeTask.name}</h3>
          <div className={styles.timeRange}>
            {formatTime(activeTask.startTime)} - {formatTime(currentTime)}
          </div>
        </div>
        <div className={styles.duration}>{formatDuration(elapsed)}</div>
        <button onClick={stopTask} className={styles.stopButton}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="5" y="5" width="10" height="10" fill="currentColor" rx="2" />
          </svg>
        </button>
      </div>
    </div>
  );
};
