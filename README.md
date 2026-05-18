# Productivity Suite Chrome Extension

A feature-rich Chrome extension built with React, Webpack, and Manifest V3. This extension offers tab session management, a persistent note-taking system, a website blocker, and a custom new tab page.

## Features

- **Tab Management**: Save your current open tabs as a session and restore them later in a new window.
- **Website Blocker**: Add hostnames to a blocklist to avoid distractions. Attempting to visit a blocked site will show a warning page.
- **Notes**: Quickly jot down notes that persist across sessions. Use the context menu to save a page directly to your notes.
- **Custom New Tab**: Replaces Chrome's default new tab page with a beautiful dashboard displaying your notes and saved sessions.
- **Data Export**: Export all your saved data (notes, sessions, blocklist) to a single JSON file.
- **Keyboard Shortcuts**: Use `Ctrl+Shift+P` (or `Cmd+Shift+P`) to open the popup, and `Ctrl+Shift+S` to instantly save the current tab session.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher recommended)
- npm or yarn

### Installation & Build

1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the project for production:
   ```bash
   npm run build
   ```
   *This will generate a `dist` folder containing the compiled extension ready to be loaded.*

### Loading into Chrome

1. Open Google Chrome and navigate to `chrome://extensions/`.
2. Enable **Developer mode** using the toggle switch in the top right corner.
3. Click the **Load unpacked** button.
4. Select the `dist` directory generated from the build step.
5. The extension should now be installed and ready to use!

## Development

To run the project in development mode with watch enabled:
```bash
npm run dev
```

## Environment Variables

Check the `.env.example` file for details on required environment variables (none are strictly required for core features).
