// Simple toggle button for Dark Mode

async function toggleDark(tabId) {
  try {
    await chrome.tabs.sendMessage(tabId, { type: 'TOGGLE_DARK_MODE' });
  } catch (err) {
    // If no listener, inject the content script and retry
    try {
      await chrome.scripting.executeScript({
        target: { tabId },
        files: ['content.js'],
      });
      // Small delay to ensure the script registers its listener
      await new Promise(r => setTimeout(r, 50));
      await chrome.tabs.sendMessage(tabId, { type: 'TOGGLE_DARK_MODE' });
    } catch (injectErr) {
      console.error('Blackout: unable to inject content script', injectErr);
    }
  }
}

document.getElementById('toggle').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.id) {
    await toggleDark(tab.id);
  }
});