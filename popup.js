// Popup script for Random Page Refresher
document.addEventListener('DOMContentLoaded', function () {
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const statusIndicator = document.getElementById('statusIndicator');
    const statusText = document.getElementById('statusText');
    const timerDisplay = document.getElementById('timerDisplay');
    const nextRefreshTime = document.getElementById('nextRefreshTime');

    // Check initial status
    checkStatus();

    // Event listeners
    startBtn.addEventListener('click', startRefresh);
    stopBtn.addEventListener('click', stopRefresh);

    function checkStatus() {
        chrome.runtime.sendMessage({ action: 'getStatus' }, function (response) {
            if (response && response.success) {
                updateUI(response.isActive);
            }
        });
    }

    function startRefresh() {
        chrome.runtime.sendMessage({ action: 'start' }, function (response) {
            if (response && response.success) {
                updateUI(true);
                chrome.storage.local.set({ isActive: true });
                showNotification('Refresh timer started!', 'success');
            }
        });
    }

    function stopRefresh() {
        chrome.runtime.sendMessage({ action: 'stop' }, function (response) {
            if (response && response.success) {
                updateUI(false);
                chrome.storage.local.set({ isActive: false });
                showNotification('Refresh timer stopped!', 'info');
            }
        });
    }

    function updateUI(isActive) {
        if (isActive) {
            statusIndicator.className = 'status-indicator status-active';
            statusText.textContent = 'Active';
            startBtn.disabled = true;
            stopBtn.disabled = false;
            timerDisplay.style.display = 'block';
            updateTimerDisplay();
        } else {
            statusIndicator.className = 'status-indicator status-inactive';
            statusText.textContent = 'Inactive';
            startBtn.disabled = false;
            stopBtn.disabled = true;
            timerDisplay.style.display = 'none';
        }
    }

    function updateTimerDisplay() {
        // Since we can't get exact time from background script easily,
        // we'll show a general message
        nextRefreshTime.textContent = '3-7 minutes';
    }

    function showNotification(message, type) {
        // Create a temporary notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
      position: fixed;
      top: 10px;
      left: 50%;
      transform: translateX(-50%);
      background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
      color: white;
      padding: 10px 20px;
      border-radius: 5px;
      font-size: 12px;
      z-index: 1000;
      animation: slideIn 0.3s ease;
    `;
        notification.textContent = message;

        // Add CSS animation
        const style = document.createElement('style');
        style.textContent = `
      @keyframes slideIn {
        from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
        to { opacity: 1; transform: translateX(-50%) translateY(0); }
      }
    `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 3000);
    }

    // Update status every second when active
    setInterval(() => {
        if (statusIndicator.classList.contains('status-active')) {
            checkStatus();
        }
    }, 1000);
});
