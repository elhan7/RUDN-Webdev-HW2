import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Paper, FormControl, InputLabel, Select, MenuItem, type SelectChangeEvent, Divider } from '@mui/material';
import { useTasks } from '../hooks/useTasks';
import { TaskStatus } from '../types';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export const TaskDetailsPage = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const { tasks, updateStatus, deleteTask } = useTasks();

  
  const task = tasks.find((t) => t.id === Number(id));

  
  if (!task) {
    return (
      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="h5">Задача не найдена</Typography>
        <Button onClick={() => navigate('/')} sx={{ mt: 2 }}>На главную</Button>
      </Box>
    );
  }

  
  const handleStatusChange = (event: SelectChangeEvent) => {
    const newStatus = Number(event.target.value);
    
    updateStatus({ 
      id: task.id, 
      newStatus: newStatus 
    });
  };

 
  const handleDelete = () => {
    if (window.confirm('Вы точно хотите удалить эту задачу?')) {
      deleteTask(task.id, {
        onSuccess: () => navigate('/'), 
      });
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4 }}>
     
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')} sx={{ mb: 2 }}>
        Назад к доске
      </Button>

      <Paper sx={{ p: 4 }}>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
           <Typography variant="caption" color="text.secondary">
             ID: {task.id}
           </Typography>
           <Typography variant="caption" color="text.secondary">
             Создано: {new Date(task.createdAt).toLocaleDateString()}
           </Typography>
        </Box>

        <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1976d2' }}>
          {task.title}
        </Typography>

        <Typography variant="body1" sx={{ mb: 4, whiteSpace: 'pre-wrap', minHeight: '60px' }}>
          {task.description || 'Описание отсутствует.'}
        </Typography>

        <Divider sx={{ mb: 3 }} />

       
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          
          
          <FormControl sx={{ minWidth: 220 }}>
            <InputLabel id="status-label">Текущий статус</InputLabel>
            <Select
              labelId="status-label"
              value={String(task.status)}
              label="Текущий статус"
              onChange={handleStatusChange}
            >
              <MenuItem value={TaskStatus.Todo}>📋 К выполнению</MenuItem>
              <MenuItem value={TaskStatus.InProgress}>🚀 В работе</MenuItem>
              <MenuItem value={TaskStatus.Done}>✅ Выполнено</MenuItem>
            </Select>
          </FormControl>

          <Box sx={{ flexGrow: 1 }} />

          <Button 
            variant="outlined" 
            color="error" 
            startIcon={<DeleteIcon />}
            onClick={handleDelete}
          >
            Удалить
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};