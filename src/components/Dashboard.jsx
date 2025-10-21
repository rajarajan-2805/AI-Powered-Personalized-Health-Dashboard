import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const moodValues = {
  // Positive High-Energy
  Excited: 8,
  Proud: 7,
  // Positive Low-Energy
  Happy: 6,
  Grateful: 5,
  Calm: 4,
  // Negative Low-Energy
  Tired: 3,
  Sad: 2,
  Lonely: 1,
  // Negative High-Energy
  Anxious: 0,
  Insecure: -1,
  Angry: -2
};

function Dashboard({ moodHistory }) {
  const chartData = moodHistory.map(entry => ({
    date: new Date(entry.date).toLocaleDateString(),
    mood: moodValues[entry.mood],
    journal: entry.journal
  }));

  return (
    <div className="card">
      <h2>Your Mood Journey</h2>
      {moodHistory.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 5]} ticks={[...Array(6).keys()]} tickFormatter={(value) => Object.keys(moodValues).find(key => moodValues[key] === value)} />
            <Tooltip formatter={(value) => Object.keys(moodValues).find(key => moodValues[key] === value)} />
            <Legend />
            <Line type="monotone" dataKey="mood" stroke="#8884d8" activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <p>Log your mood to see your journey begin.</p>
      )}
    </div>
  );
}

export default Dashboard;
