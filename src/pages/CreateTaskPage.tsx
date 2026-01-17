import { useState } from 'react';
import { Box, Typography, TextField, Button, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';

export const CreateTaskPage = () => {
  const navigate = useNavigate();
  const { addTask } = useTasks();

  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return; 

   
    addTask({ 
      title, 
      description 
    }, {
      onSuccess: () => {
        
        navigate('/');
      }
    });
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
          Создание новой задачи
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Название задачи"
            variant="outlined"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label="Описание"
            variant="outlined"
            multiline
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Опишите, что нужно сделать..."
            sx={{ mb: 3 }}
          />

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={() => navigate('/')}>
              Отмена
            </Button>
            <Button type="submit" variant="contained" disabled={!title}>
              Создать
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};