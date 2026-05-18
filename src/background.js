// background.js

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "add-to-notes",
    title: "Add page to notes",
    contexts: ["page"]
  });

  // Initialize storage if empty
  chrome.storage.local.get(['notes', 'sessions'], (res) => {
    if (res.notes === undefined) chrome.storage.local.set({ notes: '' });
    if (res.sessions === undefined) chrome.storage.local.set({ sessions: {} });
  });

  chrome.storage.sync.get(['blockedSites'], (res) => {
    if (res.blockedSites === undefined) chrome.storage.sync.set({ blockedSites: [] });
  });
});

// Context Menu
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "add-to-notes") {
    chrome.storage.local.get('notes', (data) => {
      const currentNotes = data.notes || '';
      const newNoteEntry = `${tab.title} - ${tab.url}\n`;
      chrome.storage.local.set({ notes: currentNotes + newNoteEntry });
    });
  }
});

// Website Blocker
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading' && tab.url) {
    try {
      const urlObj = new URL(tab.url);
      const hostname = urlObj.hostname;

      chrome.storage.sync.get('blockedSites', (data) => {
        const blockedSites = data.blockedSites || [];
        if (blockedSites.some(site => hostname.includes(site))) {
          chrome.scripting.executeScript({
            target: { tabId: tabId },
            func: () => {
              document.body.innerHTML = `
                <div style="display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #f8d7da; color: #721c24; font-family: sans-serif;">
                  <h1 data-testid="blocked-message">Page Blocked</h1>
                </div>
              `;
              document.body.style.overflow = 'hidden';
            }
          });
        }
      });
    } catch (e) {
      console.error("Invalid URL:", tab.url);
    }
  }
});

// Keyboard Commands
chrome.commands.onCommand.addListener((command) => {
  if (command === "save-session") {
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const urls = tabs.map(t => t.url);
      const sessionName = `Session-${new Date().toISOString()}`;
      
      chrome.storage.local.get('sessions', (data) => {
        const sessions = data.sessions || {};
        sessions[sessionName] = urls;
        chrome.storage.local.set({ sessions });
      });
    });
  }
});
