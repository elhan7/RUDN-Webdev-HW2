import axios from 'axios';
import { type Task, TaskStatus } from '../types';

const BASE_URL = 'https://jsonplaceholder.typicode.com/todos';

interface ApiTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export const fetchTasks = async (): Promise<Task[]> => {
 
  const { data } = await axios.get<ApiTodo[]>(`${BASE_URL}?_limit=10`);

  return data.map((todo) => ({
    id: todo.id,
    title: todo.title,
    description: '', 
    createdAt: new Date(),
    status: todo.completed ? TaskStatus.Done : TaskStatus.Todo, 
  }));
};