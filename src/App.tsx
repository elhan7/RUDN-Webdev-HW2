import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { BoardPage } from './pages/BoardPage';
import { CreateTaskPage } from './pages/CreateTaskPage';
import { TaskDetailsPage } from './pages/TaskDetailsPage';

function App() {
  return (
    <Routes>
      
      <Route path="/" element={<Layout />}>
        
        <Route index element={<BoardPage />} />
        
        <Route path="create" element={<CreateTaskPage />} />
        
        <Route path="task/:id" element={<TaskDetailsPage />} />
        
        <Route path="*" element={<div>Страница не найдена</div>} />
      </Route>
    </Routes>
  );
}

export default App;