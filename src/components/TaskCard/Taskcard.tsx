import { Card, CardContent, Typography, CardActionArea } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { Task } from '../../types';

interface TaskCardProps {
  task: Task;
}

export const TaskCard = ({ task }: TaskCardProps) => {
  const navigate = useNavigate();

  return (
    <Card sx={{ mb: 2 }}> 
      <CardActionArea onClick={() => navigate(`/task/${task.id}`)}>
        <CardContent>
          <Typography color="text.secondary" gutterBottom>
            ID: {task.id}
          </Typography>
          <Typography variant="h6" component="div">
            {task.title}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};