import { useState, useEffect } from 'react';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10');
        if (!response.ok) {
          throw new Error('Ошибка сети: ' + response.status);
        }
        const data = await response.json();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>⏳ Загрузка задач...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <p>😢 {error}</p>
        <button onClick={() => window.location.reload()}>Попробовать снова</button>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task.id} className="task-item">
          <span className="task-title">{task.title}</span>
          <span className="task-status">
            {task.completed ? '✅ Выполнено' : '❌ Не выполнено'}
          </span>
        </li>
      ))}
    </ul>
  );
}
export default TaskList;