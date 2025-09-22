//HrDashboard.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

import { useNavigate } from 'react-router-dom';
import './HrDashboard.css';

export default function HrDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };
const COLORS = {
  positive: '#4CAF50',
  neutral: '#FFC107',
  negative: '#F44336'
};
const [sentimentData, setSentimentData] = useState([]);


useEffect(() => {
  const fetchSentiments = async () => {
    try {
      const token = localStorage.getItem('token'); // ✅ Get token from localStorage

      const res = await axios.get('http://localhost:5000/api/feedback/all', {
        headers: {
          Authorization: `Bearer ${token}` // ✅ Send token in header
        }
      });

      const sentiments = res.data.reduce(
        (acc, item) => {
          acc[item.sentiment]++;
          return acc;
        },
        { positive: 0, neutral: 0, negative: 0 }
      );

      const chartData = Object.entries(sentiments).map(([key, value]) => ({
        name: key,
        value
      }));

      setSentimentData(chartData);
    } catch (err) {
      console.error('Failed to fetch feedback sentiments:', err);
    }
  };

  fetchSentiments();
}, []);


  return (
    <div className="hr-dashboard">
      <header className="hr-header">
        <h1>HR Dashboard</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <div className="hr-content">
        <div className="hr-card" onClick={() => navigate('/ManageEmployees')}>
          <h3>Manage Employees</h3>
          <p>View, add, or update employee details.</p>
        </div>

        <div className="hr-card" onClick={() => navigate('/HRLeaveManagement')}>
          <h3>Leave Requests</h3>
          <p>Review and approve employee leave requests.</p>
        </div>

        <div className="hr-card" onClick={() => navigate('/reports')}>
          <h3>Reports</h3>
          <p>View salary, attendance, and leave reports.</p>
        </div>
      </div>
      <section className="sentimentChart">
  <h2>Team Sentiment This Month</h2>
  {sentimentData.length > 0 ? (
    <PieChart width={400} height={300}>
      <Pie
        data={sentimentData}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={100}
        label
      >
        {sentimentData.map((entry, index) => (
          <Cell key={index} fill={COLORS[entry.name]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  ) : (
    <p>No feedback data available</p>
  )}
</section>

    </div>
    
  );
}
