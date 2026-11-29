
import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { initialTasks } from '../data/tasks';
import type { Task } from '../data/tasks';

type TasksContextType = {
  tasks: Task[];
  addTask: (title: string, notes: string) => void;
  deleteTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextType | undefined>(
  undefined
);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function addTask(title: string, notes: string) {
    setTasks((previous) => [
      ...previous,
      {
        id: Date.now(),
        title,
        notes,
      },
    ]);
  }

  function deleteTask(id: number) {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error('useTasks must be used within TasksProvider');
  }

  return context;
}
