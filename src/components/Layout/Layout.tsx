import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard'; 
import { useNavigate, Outlet } from 'react-router-dom';

export const Layout = () => {
  const navigate = useNavigate();

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          
          <DashboardIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Доска задач
          </Typography>

         
          <Button color="inherit" onClick={() => navigate('/')}>
            Задачи
          </Button>
          <Button color="inherit" onClick={() => navigate('/create')}>
            Создать задачу
          </Button>
        </Toolbar>
      </AppBar>
      
      
      <Container sx={{ mt: 4 }}>
        <Outlet /> 
      </Container>
    </>
  );
};