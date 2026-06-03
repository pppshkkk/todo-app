import { Routes, Route } from 'react-router-dom';
import TasksPage from './pages/TasksPage';
import AboutPage from './pages/AboutPage';
import Header from './components/Header';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <h1>✨ Мой список задач ✨</h1>
      <Header />
      <Routes>
        <Route path="/" element={<TasksPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </div>
  );
}
export default App;