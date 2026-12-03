import { BrowserRouter as Router, Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import TodoPage from './pages/TodoPage.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <div style={styles.container}>
        <nav aria-label="Main navigation" style={styles.nav}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/todos" style={styles.link}>Todo List</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todos" element={<TodoPage />} />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
  },
  nav: {
    display: 'flex',
    gap: '20px',
    paddingBottom: '15px',
    borderBottom: '1px solid #ddd',
    marginBottom: '20px',
  },
  link: {
    textDecoration: 'none',
    color: '#007bff',
    fontWeight: 'bold',
    fontSize: '18px',
  },
};

export default App;
