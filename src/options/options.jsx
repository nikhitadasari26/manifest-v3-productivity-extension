import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './options.css';

const Options = () => {
  const [blockedSites, setBlockedSites] = useState([]);
  const [hostname, setHostname] = useState('');

  useEffect(() => {
    chrome.storage.sync.get('blockedSites', (res) => {
      if (res.blockedSites) setBlockedSites(res.blockedSites);
    });
  }, []);

  const handleAddSite = () => {
    const site = hostname.trim();
    if (site && !blockedSites.includes(site)) {
      const newBlockedSites = [...blockedSites, site];
      chrome.storage.sync.set({ blockedSites: newBlockedSites }, () => {
        setBlockedSites(newBlockedSites);
        setHostname('');
      });
    }
  };

  const handleRemoveSite = (siteToRemove) => {
    const newBlockedSites = blockedSites.filter(site => site !== siteToRemove);
    chrome.storage.sync.set({ blockedSites: newBlockedSites }, () => {
      setBlockedSites(newBlockedSites);
    });
  };

  const handleExportData = () => {
    chrome.storage.local.get(['notes', 'sessions'], (localData) => {
      chrome.storage.sync.get('blockedSites', (syncData) => {
        const exportData = {
          sessions: localData.sessions || {},
          notes: localData.notes || '',
          blockedSites: syncData.blockedSites || []
        };
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'productivity_suite_export.json';
        a.click();
        URL.revokeObjectURL(url);
      });
    });
  };

  return (
    <div className="options-container">
      <header>
        <h1>Productivity Suite Options</h1>
      </header>

      <section className="settings-section">
        <h2>Website Blocker</h2>
        <p className="description">Add hostnames you want to block (e.g., facebook.com)</p>
        
        <div className="add-block-group">
          <input 
            type="text" 
            placeholder="example.com" 
            value={hostname}
            onChange={(e) => setHostname(e.target.value)}
            data-testid="block-hostname-input"
          />
          <button onClick={handleAddSite} data-testid="add-block-btn" className="primary-btn">Add to Blocklist</button>
        </div>

        <div className="blocked-list" data-testid="blocked-sites-list">
          {blockedSites.length === 0 ? (
            <p className="empty-state">No sites blocked yet.</p>
          ) : (
            blockedSites.map((site, index) => (
              <div key={index} className="blocked-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{site}</span>
                <button 
                  onClick={() => handleRemoveSite(site)} 
                  className="secondary-btn" 
                  style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="settings-section">
        <h2>Data Management</h2>
        <p className="description">Export all your notes, sessions, and settings.</p>
        <button onClick={handleExportData} data-testid="export-data-btn" className="secondary-btn">Export Data (JSON)</button>
      </section>
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<Options />);
