import { useState } from 'react';
import { useTaskStore } from '../../store/taskStore';
import styles from './AddTaskModal.module.css';

interface AddTaskModalProps {
  onClose: () => void;
}

export const AddTaskModal = ({ onClose }: AddTaskModalProps) => {
  const [taskName, setTaskName] = useState('');
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('0');
  const addManualTask = useTaskStore((state) => state.addManualTask);

  const handleSubmit = () => {
    if (taskName.trim()) {
      const h = parseInt(hours) || 0;
      const m = parseInt(minutes) || 0;

      if (h > 0 || m > 0) {
        addManualTask(taskName.trim(), h, m);
        onClose();
      }
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h3 className={styles.title}>Добавить задачу</h3>
          <button onClick={onClose} className={styles.closeButton}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 5L15 15M5 15L15 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Название задачи</label>
            <input
              type="text"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="Введите название..."
              className={styles.input}
              autoFocus
            />
          </div>

          <div className={styles.durationField}>
            <label className={styles.label}>Длительность</label>
            <div className={styles.durationInputs}>
              <div className={styles.timeInput}>
                <input
                  type="number"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  min="0"
                  className={styles.input}
                />
                <span className={styles.unit}>ч</span>
              </div>
              <div className={styles.timeInput}>
                <input
                  type="number"
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                  min="0"
                  max="59"
                  className={styles.input}
                />
                <span className={styles.unit}>м</span>
              </div>
            </div>
          </div>

          <button onClick={handleSubmit} className={styles.submitButton}>
            Добавить
          </button>
        </div>
      </div>
    </div>
  );
};
