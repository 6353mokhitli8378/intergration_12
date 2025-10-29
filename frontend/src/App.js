import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="nav-logo">Student Feedback App</h1>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">Dashboard</Link>
              </li>
              <li className="nav-item">
                <Link to="/submit-feedback" className="nav-link">Submit Feedback</Link>
              </li>
              <li className="nav-item">
                <Link to="/view-feedback" className="nav-link">View Feedback</Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/submit-feedback" element={<FeedbackForm />} />
            <Route path="/view-feedback" element={<FeedbackList />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;