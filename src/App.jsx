import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Conversation from './components/Conversation';
import Dashboard from './components/Dashboard';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [moodHistory, setMoodHistory] = useLocalStorage('moodHistory', []);

  const handleLogMood = (mood) => {
    const newEntry = { mood, date: new Date().toISOString() };
    setMoodHistory(prevHistory => [...prevHistory, newEntry]);
  };

  const HomePage = () => (
    <>
      <Dashboard moodHistory={moodHistory} />
      <Link to="/chat" className="new-session-button">
        Start New Conversation
      </Link>
    </>
  );

  const ConversationPage = () => (
    <Conversation onLogMood={handleLogMood} />
  );

  return (
    <Router>
      <div className="App">
        <header>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h1>Aura</h1>
            <p>Your personal space for reflection and growth.</p>
          </Link>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/chat" element={<ConversationPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
