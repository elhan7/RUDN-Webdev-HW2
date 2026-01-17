export enum TaskStatus {
  Todo = 0,
  InProgress = 1,
  Done = 2,
}

export interface Task {
  id: number;           
  title: string;
  description?: string; 
  createdAt: Date;
  status: TaskStatus;
}