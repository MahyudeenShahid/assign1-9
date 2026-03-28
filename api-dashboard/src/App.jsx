import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Replace with any public API, using JSONPlaceholder here for mock data
    const fetchData = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUsers(response.data);
        setError(null);
      } catch (err) {
        setError(err.message || 'An error occurred while fetching data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array ensures this runs once on mount

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>API Dashboard</h1>
        <p>Fetching and displaying data using React Hooks & Axios</p>
      </header>

      {/* Conditional Rendering based on state */}
      <main className="dashboard-main">
        {loading && (
          <div className="status-message loading">
            <div className="spinner"></div>
            <p>Loading data...</p>
          </div>
        )}

        {error && (
          <div className="status-message error">
            <h2>Error Fetching Data</h2>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="cards-grid">
            {users.map((user) => (
              <div key={user.id} className="card">
                <div className="card-avatar">
                  {user.name.charAt(0)}
                </div>
                <h3>{user.name}</h3>
                <p className="username">@{user.username}</p>
                <div className="card-details">
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Phone:</strong> {user.phone}</p>
                  <p><strong>Company:</strong> {user.company.name}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
