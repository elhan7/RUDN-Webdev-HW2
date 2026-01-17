import { Typography, Box } from '@mui/material';
import { useParams } from 'react-router-dom';

export const TaskDetailsPage = () => {
  const { id } = useParams(); 

  return (
    <Box>
      <Typography variant="h4">Просмотр задачи №{id}</Typography>
      <Typography>Здесь будет подробное описание и кнопки управления.</Typography>
    </Box>
  );
};