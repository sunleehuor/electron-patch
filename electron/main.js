const { app, BrowserWindow } = require("electron");
const { autoUpdater } = require("electron-updater");
const path = require("path");

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    }
  });
    const isDev = !app.isPackaged;
    if(isDev) {
      console.log("dev");
      win.loadFile(path.join(__dirname, "../dist/index.html"));
    } else {
      console.log("prod");
      win.loadFile(path.join(process.resourcesPath, "index.html"));
      autoUpdater.checkForUpdatesAndNotify(); // only in prod
    }
}

app.whenReady().then(createWindow);

// Auto update events
autoUpdater.on("update-available", () => {
  console.log("Update available!");
});

autoUpdater.on("update-downloaded", () => {
  console.log("Update downloaded. Installing...");
  autoUpdater.quitAndInstall();
});