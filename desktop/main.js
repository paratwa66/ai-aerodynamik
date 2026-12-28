const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
if (!app.requestSingleInstanceLock()) app.quit();
let w;
const tu = js => { if (w) w.webContents.executeJavaScript(js, true).catch(() => {}); };
app.on('second-instance', () => { if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
app.whenReady().then(() => {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'Datei', submenu: [{ label: 'Modell öffnen …', accelerator: 'Ctrl+O', click: () => tu("document.getElementById('dop').click()") }, { label: 'Modell speichern …', accelerator: 'Ctrl+S', click: () => tu("document.getElementById('ds').open||document.getElementById('bsp').click();document.getElementById('dsp').click()") }, { type: 'separator' }, { label: 'Drucken', accelerator: 'Ctrl+P', click: () => w && w.webContents.print() }, { type: 'separator' }, { role: 'quit', label: 'Beenden' }] },
    { label: 'Bearbeiten', submenu: [{ role: 'undo', label: 'Rückgängig' }, { role: 'cut', label: 'Ausschneiden' }, { role: 'copy', label: 'Kopieren' }, { role: 'paste', label: 'Einfügen' }, { role: 'selectAll', label: 'Alles markieren' }] },
    { label: 'Ansicht', submenu: [{ role: 'zoomIn', label: 'Größer', accelerator: 'Ctrl+Plus' }, { role: 'zoomOut', label: 'Kleiner' }, { role: 'resetZoom', label: 'Normale Größe' }, { role: 'togglefullscreen', label: 'Vollbild' }, { role: 'reload', label: 'Neu laden' }] }
  ]));
  w = new BrowserWindow({ width: 1320, height: 900, minWidth: 380, title: 'AI Aerodynamik', backgroundColor: '#ffffff', webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true } });
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) e.preventDefault(); });
  w.on('closed', () => { w = null; });
  w.loadFile(path.join(__dirname, 'index.html'));
});
app.on('window-all-closed', () => app.quit());
