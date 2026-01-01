// => matugen-zen-watcher/matugenWatcher.js
// Auto-reload matugen colors when file changes

const POLL_INTERVAL = 2000; // Check every 2 seconds

// Dynamically get the chrome directory path
const getMatugenCssUri = () => {
  const chromeDir = Services.dirsvc.get("UChrm", Ci.nsIFile);
  const matugenFile = chromeDir.clone();
  matugenFile.append("matugen-colors.css");
  return Services.io.newFileURI(matugenFile).spec;
};

const MATUGEN_CSS_URI = getMatugenCssUri();

let lastContent = "";

const reloadMatugenStyles = () => {
  try {
    const sss = Cc["@mozilla.org/content/style-sheet-service;1"].getService(Ci.nsIStyleSheetService);
    const uri = Services.io.newURI(MATUGEN_CSS_URI);
    try { sss.unregisterSheet(uri, sss.AGENT_SHEET); } catch(e) {}
    try { sss.unregisterSheet(uri, sss.USER_SHEET); } catch(e) {}
    sss.loadAndRegisterSheet(uri, sss.AGENT_SHEET);
    console.log("[matugen-watcher] Styles reloaded");
  } catch (e) {
    console.error("[matugen-watcher] Failed to reload:", e);
  }
};

const checkForChanges = async () => {
  try {
    const response = await fetch(MATUGEN_CSS_URI + "?t=" + Date.now());
    const content = await response.text();

    if (lastContent && content !== lastContent) {
      console.log("[matugen-watcher] File changed, reloading...");
      reloadMatugenStyles();
    }
    lastContent = content;
  } catch (e) {
    // File might not exist yet, ignore
  }
};

const initMatugenWatcher = () => {
  console.log("[matugen-watcher] Starting file watcher");
  // Initial load
  checkForChanges();
  // Poll for changes
  setInterval(checkForChanges, POLL_INTERVAL);
};

// Start watcher
initMatugenWatcher();
