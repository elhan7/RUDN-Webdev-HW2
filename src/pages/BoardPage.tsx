import { Grid, Paper, Typography, Box, CircularProgress } from '@mui/material';
import { useTasks } from '../hooks/useTasks';
import { TaskStatus } from '../types';
import { TaskCard } from '../components/TaskCard/Taskcard.tsx';

export const BoardPage = () => {
  const { tasks, isLoading, isError } = useTasks();

  if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (isError) return <Typography color="error">Ошибка загрузки данных</Typography>;

  
  const columns = [
    { title: 'К выполнению', status: TaskStatus.Todo },
    { title: 'В работе', status: TaskStatus.InProgress },
    { title: 'Выполнено', status: TaskStatus.Done },
  ];

  return (
    <Grid container spacing={3}>
      {columns.map((column) => (
        <Grid xs={12} md={4} key={column.status}>
          <Paper 
            elevation={3} 
            sx={{ 
              p: 2, 
              bgcolor: '#f5f5f5', 
              minHeight: '400px' 
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
              {column.title}
            </Typography>
            
         
            {tasks
              .filter((task) => task.status === column.status)
              .map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
              
            {tasks.filter((task) => task.status === column.status).length === 0 && (
               <Typography variant="body2" color="text.secondary" align="center">
                 Нет задач
               </Typography>
            )}
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};   