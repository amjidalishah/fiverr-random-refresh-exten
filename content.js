// Content script for Random Page Refresher
// This script runs on every page and can interact with the page content

console.log('Random Page Refresher content script loaded');

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'refresh') {
        // The background script handles the actual refresh
        // This is just for any page-specific logic if needed
        console.log('Page refresh requested');
        sendResponse({ success: true });
    }
});

// Optional: Add a visual indicator when refresh is about to happen
// This could be useful for debugging or user awareness
function showRefreshIndicator() {
    const indicator = document.createElement('div');
    indicator.id = 'refresh-indicator';
    indicator.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: rgba(76, 175, 80, 0.9);
    color: white;
    padding: 10px 15px;
    border-radius: 5px;
    font-family: Arial, sans-serif;
    font-size: 12px;
    z-index: 10000;
    box-shadow: 0 2px 10px rgba(0,0,0,0.3);
    animation: fadeInOut 2s ease-in-out;
  `;

    indicator.textContent = '🔄 Page will refresh soon...';

    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
    @keyframes fadeInOut {
      0% { opacity: 0; transform: translateY(-10px); }
      50% { opacity: 1; transform: translateY(0); }
      100% { opacity: 0; transform: translateY(-10px); }
    }
  `;

    document.head.appendChild(style);
    document.body.appendChild(indicator);

    // Remove indicator after animation
    setTimeout(() => {
        indicator.remove();
        style.remove();
    }, 2000);
}

// Optional: Track page activity to make refreshes more natural
let lastActivity = Date.now();
let activityTimeout;

function resetActivityTimer() {
    lastActivity = Date.now();
    clearTimeout(activityTimeout);

    // If user is inactive for more than 5 minutes, we could adjust refresh timing
    activityTimeout = setTimeout(() => {
        console.log('User inactive for 5+ minutes');
        // Could send message to background script to adjust timing
    }, 5 * 60 * 1000);
}

// Track user activity
['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
    document.addEventListener(event, resetActivityTimer, true);
});

// Initialize activity tracking
resetActivityTimer();

// Optional: Add page load timestamp for analytics
window.addEventListener('load', () => {
    console.log('Page loaded at:', new Date().toISOString());
});
