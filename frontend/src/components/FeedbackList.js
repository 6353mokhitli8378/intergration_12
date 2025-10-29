import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FeedbackList = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/feedback');
      setFeedback(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch feedback');
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  if (loading) return <div className="loading">Loading feedback...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1>Student Feedback</h1>
      
      <div className="feedback-list">
        {feedback.length === 0 ? (
          <div className="loading">No feedback submitted yet.</div>
        ) : (
          feedback.map(item => (
            <div key={item._id} className="feedback-item">
              <div className="feedback-header">
                <div>
                  <div className="feedback-student">{item.studentName}</div>
                  <div className="feedback-course">{item.courseCode}</div>
                </div>
                <div className="feedback-rating">
                  <div className="rating-stars">{renderStars(item.rating)}</div>
                  <div>({item.rating}/5)</div>
                </div>
              </div>
              
              <div className="feedback-comments">
                {item.comments}
              </div>
              
              <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#7f8c8d' }}>
                Submitted on: {new Date(item.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FeedbackList;