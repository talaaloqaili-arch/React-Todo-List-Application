import { Link } from 'react-router-dom';

function Home(){
 return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h1>Welcome to the React Todo Dashboard</h1>
      <p>Organize your daily tasks efficiently using React Functional Components.</p>
      <Link to="/todos">
        <button style={buttonStyle}>Go to Todo List</button>
      </Link>
    </div>
  );
}
const buttonStyle={
  marginTop: '15px',
  padding: '10px 20px',
  fontSize: '16px',
  backgroundColor: '#007bff',
  color: '#fff',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};
export default Home;