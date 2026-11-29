import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Task, NewTaskInput } from '../types/task';
import { INITIAL_TASKS } from '../data/tasks';

interface TasksContextValue {
  tasks: Task[];
  addTask: (input: NewTaskInput) => void;
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
  getTaskById: (id: number) => Task | undefined;
}

const TasksContext = createContext<TasksContextValue | undefined>(undefined);

interface TasksProviderProps {
  children: ReactNode;
}

export function TasksProvider({ children }: TasksProviderProps) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const addTask = (input: NewTaskInput): void => {
    const nextId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
    const today = new Date().toISOString().split('T')[0];

    const created: Task = {
      id: nextId,
      title: input.title.trim(),
      notes: input.notes.trim(),
      priority: input.priority,
      completed: false,
      createdAt: today,
    };

    setTasks((prev) => [created, ...prev]);
  };

  const deleteTask = (id: number): void => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleTask = (id: number): void => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const getTaskById = (id: number): Task | undefined => {
    return tasks.find((task) => task.id === id);
  };

  return (
    <TasksContext.Provider
      value={{ tasks, addTask, deleteTask, toggleTask, getTaskById }}
    >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksContextValue {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
}