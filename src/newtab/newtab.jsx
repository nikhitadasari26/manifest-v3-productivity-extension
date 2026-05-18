import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './newtab.css';

const NewTab = () => {
  const [notes, setNotes] = useState('');
  const [sessions, setSessions] = useState({});

  useEffect(() => {
    chrome.storage.local.get(['notes', 'sessions'], (res) => {
      if (res.notes) setNotes(res.notes);
      if (res.sessions) setSessions(res.sessions);
    });
  }, []);

  const handleRestoreSession = (name) => {
    const urls = sessions[name];
    if (urls && urls.length > 0) {
      chrome.windows.create({ url: urls });
    }
  };

  return (
    <div className="newtab-container">
      <header className="hero">
        <h1>Welcome Back</h1>
        <p>Your productivity hub</p>
      </header>

      <div className="widgets-grid">
        <div className="widget" data-testid="widget-notes">
          <h2>📝 Your Notes</h2>
          <div className="widget-content notes-content">
            {notes ? (
              <pre>{notes}</pre>
            ) : (
              <p className="empty-state">No notes saved yet.</p>
            )}
          </div>
        </div>

        <div className="widget" data-testid="widget-sessions">
          <h2>🗂️ Saved Sessions</h2>
          <div className="widget-content sessions-content">
            {Object.keys(sessions).length === 0 ? (
              <p className="empty-state">No sessions saved yet.</p>
            ) : (
              <ul className="sessions-list">
                {Object.keys(sessions).map((name) => (
                  <li key={name} className="session-item">
                    <span>{name} ({sessions[name].length} tabs)</span>
                    <button onClick={() => handleRestoreSession(name)} className="restore-btn">
                      Restore
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<NewTab />);
