import { useState } from 'react';
import TodoList from '../components/TodoList.jsx';

function TodoPage() {
  // State storing an array of todo objects
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React Functional Components', completed: true },
    { id: 2, text: 'Practice Parent-Child Callback Props', completed: false }
  ]);
  const [inputValue, setInputValue] = useState('');

  // 1. Add Todo
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
    setInputValue('');
  };

  // 2. Update Todo (Callback passed to child)
  const handleToggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // 3. Delete Todo (Callback passed to child)
  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <div>
      <h2>My Todo List</h2>

      {/* Add Todo Form */}
      <form onSubmit={handleAddTodo} style={styles.form}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.addBtn}>Add</button>
      </form>

      {/* Passing state array and callback functions to TodoList */}
      <TodoList
        todos={todos}
        onToggleTodo={handleToggleTodo}
        onDeleteTodo={handleDeleteTodo}
      />
    </div>
  );
}

const styles = {
  form: { display: 'flex', gap: '10px', marginBottom: '20px' },
  input: { flex: 1, padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' },
  addBtn: { padding: '10px 20px', fontSize: '16px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }
};

export default TodoPage;