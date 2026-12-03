function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li style={styles.item}>
      <div style={styles.leftSection}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
          style={{ cursor: 'pointer', width: '18px', height: '18px' }}
        />
        <span
          onClick={() => onToggleTodo(todo.id)}
          style={{
            ...styles.text,
            textDecoration: todo.completed ? 'line-through' : 'none',
            color: todo.completed ? '#888' : '#000'
          }}
        >
          {todo.text}
        </span>
      </div>

      <button
        onClick={() => onDeleteTodo(todo.id)}
        style={styles.deleteBtn}
      >
        Delete
      </button>
    </li>
  );
}

const styles = {
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px',
    marginBottom: '8px',
    backgroundColor: '#f9f9f9',
    border: '1px solid #eee',
    borderRadius: '4px'
  },
  leftSection: { display: 'flex', alignItems: 'center', gap: '10px' },
  text: { fontSize: '16px', cursor: 'pointer' },
  deleteBtn: {
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default TodoItem;