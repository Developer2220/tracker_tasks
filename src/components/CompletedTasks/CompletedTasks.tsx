import { useState } from 'react';
import { useTaskStore } from '../../store/taskStore';
import { formatTimeRange, formatDurationShort } from '../../utils/timeFormat';
import { AddTaskModal } from '../AddTaskModal';
import styles from './CompletedTasks.module.css';

export const CompletedTasks = () => {
  const completedTasks = useTaskStore((state) => state.completedTasks);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalDuration = completedTasks.reduce((sum, task) => sum + task.duration, 0);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
        <h2 className={styles.title}>Выполненные задачи</h2>
        <button onClick={() => setIsModalOpen(true)} className={styles.addButton}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 5V15M5 10H15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.totalTime}>{formatDurationShort(totalDuration)}</span>
          
        </div>
      </div>

      {completedTasks.length === 0 ? (
        <div className={styles.empty}>Выполненных задач пока нет</div>
      ) : (
        <div className={styles.taskList}>
          {completedTasks.map((task) => (
            <div key={task.id}>
              <div className={styles.taskItem}>
                <div className={styles.taskInfo}>
                  <div className={styles.taskName}>{task.name}</div>
                  <div className={styles.taskTime}>
                    {task.endTime &&
                      formatTimeRange(task.startTime, task.endTime, task.duration)}
                  </div>
                </div>
                <div className={styles.taskDuration}>{formatDurationShort(task.duration)}</div>
              </div>
              <div className={styles.divider} />
            </div>
          ))}
        </div>
      )}

      {isModalOpen && <AddTaskModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};
