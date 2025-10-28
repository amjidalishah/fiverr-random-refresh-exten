# Random Page Refresher Chrome Extension

A Chrome extension that automatically refreshes browser pages at random intervals between 3-7 minutes to avoid detection patterns.

## Features

- **Random Timing**: Refreshes pages at random intervals between 3-7 minutes
- **User Control**: Start/stop functionality with visual status indicator
- **Modern UI**: Beautiful gradient popup interface
- **Activity Tracking**: Monitors user activity for more natural behavior
- **Persistent State**: Remembers your settings across browser sessions

## Installation

### Method 1: Load as Unpacked Extension (Recommended for Development)

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" by toggling the switch in the top-right corner
3. Click "Load unpacked" button
4. Select the folder containing the extension files
5. The extension should now appear in your extensions list

### Method 2: Manual Installation

1. Download all the extension files to a folder
2. Follow Method 1 steps 1-5

## Usage

1. Click the extension icon in your Chrome toolbar
2. Click "Start" to begin random page refreshing
3. The status indicator will show "Active" when running
4. Click "Stop" to disable the refresh timer
5. The extension only affects the currently active tab

## Files Included

- `manifest.json` - Extension configuration
- `background.js` - Service worker for refresh logic
- `popup.html` - User interface
- `popup.js` - Popup functionality
- `content.js` - Page interaction script
- `icon16.png`, `icon48.png`, `icon128.png` - Extension icons

## How It Works

The extension uses Chrome's service worker to:

1. Generate random refresh intervals between 3-7 minutes
2. Track the currently active tab
3. Automatically refresh the page when the timer expires
4. Schedule the next refresh with a new random interval

## Safety Features

- Only refreshes the currently active tab
- Respects user activity patterns
- Can be easily stopped at any time
- No data collection or external communication

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Permissions**: activeTab, storage, tabs
- **Refresh Range**: 180-420 seconds (3-7 minutes)
- **Randomization**: Uses Math.random() for unpredictable timing

## Disclaimer

This extension is for educational purposes. Please use responsibly and in accordance with the terms of service of any websites you visit.
