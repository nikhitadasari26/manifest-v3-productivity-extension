import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './popup.css';

const Popup = () => {
  const [notes, setNotes] = useState('');
  const [sessions, setSessions] = useState({});
  const [sessionName, setSessionName] = useState('');
  const [saveStatus, setSaveStatus] = useState('Save Notes');

  useEffect(() => {
    chrome.storage.local.get(['notes', 'sessions'], (res) => {
      if (res.notes) setNotes(res.notes);
      if (res.sessions) setSessions(res.sessions);
    });
  }, []);

  const handleSaveNotes = () => {
    chrome.storage.local.set({ notes }, () => {
      setSaveStatus('Saved!');
      setTimeout(() => setSaveStatus('Save Notes'), 2000);
    });
  };

  const handleSaveSession = () => {
    const name = sessionName.trim() || `Session-${new Date().toISOString()}`;
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const urls = tabs.map(t => t.url);
      const newSessions = { ...sessions, [name]: urls };
      chrome.storage.local.set({ sessions: newSessions }, () => {
        setSessions(newSessions);
        setSessionName('');
      });
    });
  };

  const handleRestoreSession = (name) => {
    const urls = sessions[name];
    if (urls && urls.length > 0) {
      chrome.windows.create({ url: urls });
    }
  };

  const handleOpenOptions = () => {
    if (chrome.runtime.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      window.open(chrome.runtime.getURL('options.html'));
    }
  };

  return (
    <div className="popup-container">
      <header>
        <h1>Productivity Suite</h1>
        <button onClick={handleOpenOptions} data-testid="open-options-btn" className="icon-btn" title="Options">⚙️</button>
      </header>

      <section className="section-notes">
        <h2>Notes</h2>
        <textarea 
          value={notes} 
          onChange={(e) => setNotes(e.target.value)} 
          data-testid="notes-textarea"
          placeholder="Jot down something important..."
        ></textarea>
        <button onClick={handleSaveNotes} data-testid="save-notes-btn" className="primary-btn">{saveStatus}</button>
      </section>

      <section className="section-sessions">
        <h2>Tab Sessions</h2>
        <div className="save-session-group">
          <input 
            type="text" 
            placeholder="Session Name (optional)" 
            value={sessionName}
            onChange={(e) => setSessionName(e.target.value)}
          />
          <button onClick={handleSaveSession} data-testid="save-session-btn" className="primary-btn">Save Session</button>
        </div>
        
        <div className="sessions-list" data-testid="sessions-list">
          {Object.keys(sessions).map(name => (
            <div key={name} className="session-item">
              <span className="session-name">{name}</span>
              <button 
                onClick={() => handleRestoreSession(name)} 
                data-testid={`restore-session-${name}`}
                className="secondary-btn"
              >
                Restore
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<Popup />);
