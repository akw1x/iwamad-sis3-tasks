import { Task } from '../types/task';

export const INITIAL_TASKS: Task[] = [
  {
    id: 1,
    title: 'Complete Project Management course project',
    notes: 'Finalize the project charter, WBS schedule, and risk management matrix.',
    priority: 'High',
    completed: false,
    createdAt: '2026-11-30',
  },
  {
    id: 2,
    title: 'Pass SAP certification exam',
    notes: 'Review core ERP modules, practice sample questions, and complete mock test.',
    priority: 'High',
    completed: false,
    createdAt: '2026-11-30',
  },
  {
    id: 3,
    title: 'Finish iOS Development lab work',
    notes: 'Build the SwiftUI interface, test navigation flows, and submit the repository.',
    priority: 'Medium',
    completed: true,
    createdAt: '2026-12-01',
  },
];