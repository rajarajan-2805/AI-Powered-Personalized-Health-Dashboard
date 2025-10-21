import React, { useState, useEffect, useRef } from 'react';
import { generateResponse } from '../utils/responseGenerator';
import { speak } from '../utils/speech';

const moods = ['Happy', 'Calm', 'Sad', 'Anxious', 'Excited', 'Tired'];

// Check for SpeechRecognition API
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;
if (recognition) {
  recognition.continuous = false;
  recognition.lang = 'en-US';
  recognition.interimResults = false;
}

function MoodLogger({ onLogMood }) {
  const [selectedMood, setSelectedMood] = useState('');
  const [journal, setJournal] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [lastResponse, setLastResponse] = useState('');

  const handleListen = () => {
    if (!recognition) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  useEffect(() => {
    if (!recognition) return;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setJournal(journal + ' ' + transcript);
      recognition.stop();
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };
  }, [journal]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedMood) {
      alert('Please select a mood.');
      return;
    }
    onLogMood({ mood: selectedMood, journal, date: new Date().toISOString() });
    
    const response = generateResponse(selectedMood);
    setLastResponse(response);
    speak(response);

    setSelectedMood('');
    setJournal('');
  };

  return (
    <div className="card">
      {lastResponse && <p className="ai-response">Aura: {lastResponse}</p>}
      <h2>How are you feeling today?</h2>
      <div className="mood-options">
        {moods.map((mood) => (
          <button
            key={mood}
            className={`mood-btn ${selectedMood === mood ? 'selected' : ''}`}
            onClick={() => setSelectedMood(mood)}
          >
            {mood}
          </button>
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <div className="textarea-container">
          <textarea
            value={journal}
            onChange={(e) => setJournal(e.target.value)}
            placeholder="What's on your mind? (Optional)"
          ></textarea>
          {recognition && (
            <button type="button" className={`mic-btn ${isListening ? 'listening' : ''}`} onClick={handleListen}>
              🎤
            </button>
          )}
        </div>
        <button type="submit" className="submit-btn">Log Mood</button>
      </form>
    </div>
  );
}

export default MoodLogger;
