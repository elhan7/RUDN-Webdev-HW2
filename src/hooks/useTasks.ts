import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchTasks } from '../api/taskApi';
import { type Task, TaskStatus } from '../types';

const TASKS_KEY = ['tasks'];

export const useTasks = () => {
  const queryClient = useQueryClient();

  const { data: tasks, isLoading, isError } = useQuery({
    queryKey: TASKS_KEY,
    queryFn: fetchTasks,
    
    staleTime: Infinity, 
  });

  const addTaskMutation = useMutation({
    mutationFn: async (newTask: Omit<Task, 'id' | 'createdAt' | 'status'>) => {

      const createdTask: Task = {
        ...newTask,
        id: Date.now(), 
        createdAt: new Date(),
        status: TaskStatus.Todo, 
      };
      return createdTask;
    },
    onSuccess: (newTask) => {

      queryClient.setQueryData<Task[]>(TASKS_KEY, (oldTasks) => {
        return oldTasks ? [...oldTasks, newTask] : [newTask];
      });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (id: number) => id, 
    onSuccess: (deletedId) => {
      queryClient.setQueryData<Task[]>(TASKS_KEY, (oldTasks) => {
        return oldTasks ? oldTasks.filter((task) => task.id !== deletedId) : [];
      });
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, newStatus }: { id: number; newStatus: TaskStatus }) => {
      return { id, newStatus };
    },
    onSuccess: ({ id, newStatus }) => {
      queryClient.setQueryData<Task[]>(TASKS_KEY, (oldTasks) => {
        return oldTasks
          ? oldTasks.map((task) =>
              task.id === id ? { ...task, status: newStatus } : task
            )
          : [];
      });
    },
  });

  return {
    tasks: tasks || [],
    isLoading,
    isError,
    addTask: addTaskMutation.mutate,
    deleteTask: deleteTaskMutation.mutate,
    updateStatus: updateStatusMutation.mutate,
  };
};