// Background script for random page refresher
let refreshTimer = null;

// Generate random time between 3-7 minutes (180-420 seconds)
function getRandomRefreshTime() {
    const minTime = 3 * 60 * 1000; // 3 minutes in milliseconds
    const maxTime = 7 * 60 * 1000; // 7 minutes in milliseconds
    return Math.floor(Math.random() * (maxTime - minTime + 1)) + minTime;
}

// Start the refresh timer
async function startRefreshTimer() {
    if (refreshTimer) {
        clearTimeout(refreshTimer);
    }

    const refreshTime = getRandomRefreshTime();
    console.log(`Next refresh in ${Math.round(refreshTime / 1000)} seconds`);

    refreshTimer = setTimeout(() => {
        refreshCurrentTab();
    }, refreshTime);

    // Save the next refresh time to storage for persistence
    const nextRefreshTime = Date.now() + refreshTime;
    await chrome.storage.local.set({ nextRefreshTime });

    // Set an alarm as backup when service worker is suspended
    const alarmTime = refreshTime / 1000; // Convert to seconds for alarm API
    chrome.alarms.create('refreshTimer', { delayInMinutes: alarmTime / 60 });
}

// Refresh the current active tab
async function refreshCurrentTab() {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab && tab.id) {
            await chrome.tabs.reload(tab.id);
            console.log('Page refreshed');

            // Check if still active and schedule next refresh
            const result = await chrome.storage.local.get(['isActive']);
            if (result.isActive) {
                await startRefreshTimer();
            }
        }
    } catch (error) {
        console.error('Error refreshing tab:', error);
    }
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'start') {
        chrome.storage.local.set({ isActive: true });
        startRefreshTimer();
        sendResponse({ success: true, message: 'Refresh timer started' });
    } else if (request.action === 'stop') {
        chrome.storage.local.set({ isActive: false });
        if (refreshTimer) {
            clearTimeout(refreshTimer);
            refreshTimer = null;
        }
        // Clear the alarm
        chrome.alarms.clear('refreshTimer');
        sendResponse({ success: true, message: 'Refresh timer stopped' });
    } else if (request.action === 'getStatus') {
        chrome.storage.local.get(['isActive'], (result) => {
            sendResponse({
                success: true,
                isActive: result.isActive || false,
                nextRefresh: refreshTimer ? 'Scheduled' : 'Not scheduled'
            });
        });
        return true; // Keep the message channel open for async response
    }
});

// Save state when extension is installed/updated
chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.set({ isActive: false });
});

// Listen for alarm (when service worker wakes up)
chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'refreshTimer') {
        console.log('Alarm triggered - refreshing page');
        refreshCurrentTab();
    }
});

// Initialize when service worker starts
chrome.runtime.onStartup.addListener(async () => {
    const result = await chrome.storage.local.get(['isActive']);
    if (result.isActive) {
        console.log('Resuming refresh timer');
        await startRefreshTimer();
    }
});
