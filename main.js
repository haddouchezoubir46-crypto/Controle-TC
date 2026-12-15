const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
const gotLock = app.requestSingleInstanceLock(); if (!gotLock) app.quit();
let win;
function createWindow() {
  win = new BrowserWindow({ width: 1280, height: 720, fullscreen: false, resizable: true, alwaysOnTop: false,
    autoHideMenuBar: true, title: "Controle-TC", icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, devTools: false } });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'index.html'));
}
app.whenReady().then(() => { if (gotLock) createWindow(); });
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
