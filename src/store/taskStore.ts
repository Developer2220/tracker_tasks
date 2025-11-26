import { create } from 'zustand';

export interface Task {
  id: string;
  name: string;
  startTime: Date;
  endTime?: Date;
  duration: number; 
}

interface ActiveTask {
  id: string;
  name: string;
  startTime: Date;
}

interface TaskStore {
  activeTask: ActiveTask | null;
  completedTasks: Task[];

  startTask: (name: string) => void;
  stopTask: () => void;
  addManualTask: (name: string, hours: number, minutes: number) => void;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  activeTask: null,
  completedTasks: [],

  startTask: (name: string) => {
    const { activeTask } = get();

    if (activeTask) {
      get().stopTask();
    }

    set({
      activeTask: {
        id: Date.now().toString(),
        name,
        startTime: new Date(),
      },
    });
  },

  stopTask: () => {
    const { activeTask } = get();

    if (!activeTask) return;

    const endTime = new Date();
    const duration = Math.floor((endTime.getTime() - activeTask.startTime.getTime()) / 1000);

    const completedTask: Task = {
      id: activeTask.id,
      name: activeTask.name,
      startTime: activeTask.startTime,
      endTime,
      duration,
    };

    set((state) => ({
      activeTask: null,
      completedTasks: [completedTask, ...state.completedTasks],
    }));
  },

  addManualTask: (name: string, hours: number, minutes: number) => {
    const duration = hours * 3600 + minutes * 60;
    const endTime = new Date();
    const startTime = new Date(endTime.getTime() - duration * 1000);

    const newTask: Task = {
      id: Date.now().toString(),
      name,
      startTime,
      endTime,
      duration,
    };

    set((state) => ({
      completedTasks: [newTask, ...state.completedTasks],
    }));
  },
}));
