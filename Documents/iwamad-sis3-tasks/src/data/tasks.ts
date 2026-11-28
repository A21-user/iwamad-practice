export type Task = {
  id: number;
  title: string;
  notes: string;
};
export const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Finish SIS 3',
    notes: 'Complete the mobile application.',
  },
  {
    id: 2,
    title: 'Prepare presentation',
    notes: 'Prepare slides for university.',
  },
  {
    id: 3,
    title: 'Study for exam',
    notes: 'Review lecture materials.',
  },
];