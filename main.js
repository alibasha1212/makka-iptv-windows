const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 720, backgroundColor: '#000000',
    title: 'MAKKA IPTV', icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      webSecurity: false,            // يسمح بالاتصال بأي سيرفر IPTV (http و CORS)
      allowRunningInsecureContent: true,
      contextIsolation: true
    }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') win.setFullScreen(!win.isFullScreen());
    if (i.type === 'keyDown' && i.key === 'Escape' && win.isFullScreen()) win.setFullScreen(false);
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    require('electron').shell.openExternal(url); return { action: 'deny' };
  });
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
