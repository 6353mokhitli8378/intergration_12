import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/dashboard');
      setStats(response.data);
    } catch (err) {
      setError('Failed to fetch dashboard data. Make sure the backend server is running.');
      console.error('Error fetching dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="dashboard">
      <h1>Feedback Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats?.totalFeedback || 0}</div>
          <div className="stat-label">Total Feedback Submissions</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-number">
            {stats?.averageRating ? stats.averageRating.toFixed(1) : '0.0'}
          </div>
          <div className="stat-label">Average Rating</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Course Statistics</h3>
          {stats?.courseStats && stats.courseStats.length > 0 ? (
            stats.courseStats.map(course => (
              <div key={course._id} style={{ marginBottom: '1rem', padding: '0.5rem', borderBottom: '1px solid #eee' }}>
                <strong>{course._id}</strong>
                <div>Submissions: {course.count}</div>
                <div>Avg Rating: {course.averageRating?.toFixed(1) || '0.0'}</div>
              </div>
            ))
          ) : (
            <div>No course data available</div>
          )}
        </div>

        <div className="chart-card">
          <h3>Rating Distribution</h3>
          {stats?.ratingDistribution && stats.ratingDistribution.length > 0 ? (
            stats.ratingDistribution.map(rating => (
              <div key={rating._id} style={{ marginBottom: '0.5rem' }}>
                {rating._id} Stars: {rating.count}
              </div>
            ))
          ) : (
            <div>No rating data available</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;