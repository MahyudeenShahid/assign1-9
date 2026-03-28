import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function PostCard({ title, body }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}

function DataViewer() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
      setData(response.data.slice(0, 10)); // Fetching first 10 posts for demo
    } catch (err) {
      setError('Error fetching data. Please try again later.');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      {loading && <div className="loading">Loading data...</div>}
      
      {error && (
        <div className="error">
          <p>{error}</p>
          <button className="retry-button" onClick={fetchData}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <div className="card-grid">
          {data.map((item) => (
            <PostCard key={item.id} title={item.title} body={item.body} />
          ))}
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>Public API Data Viewer</h1>
      </header>
      <DataViewer />
    </div>
  );
}

export default App;
