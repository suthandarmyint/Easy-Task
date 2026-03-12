export interface TaskObj {
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate: string;
}

export interface NewTaskObj {
  title: string;
  summary: string;
  date: string;
}
