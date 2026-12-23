const { app, BrowserWindow, Menu, shell, ipcMain, protocol, net } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();
let win;
const upd = () => path.join(app.getPath('userData'), 'app-update.html');
const cfg = () => path.join(app.getPath('userData'), 'update-url.txt');
const builtin = () => path.join(__dirname, 'index.html');
const pageFile = () => (fs.existsSync(upd()) ? upd() : builtin());
const reload = () => win && win.webContents.reloadIgnoringCache();
const ok = t => typeof t === 'string' && t.includes('Steam Street') && t.includes('<html');
function create() {
  win = new BrowserWindow({
    width: 1366, height: 820, minWidth: 900, minHeight: 600, backgroundColor: '#F8F3D2', title: 'Steam Street Manager',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, preload: path.join(__dirname, 'preload.js') }
  });
  Menu.setApplicationMenu(null);
  win.loadURL('app://local/index.html');
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  autoCheck();
}
async function check() {
  const u = fs.existsSync(cfg()) ? fs.readFileSync(cfg(), 'utf8').trim() : '';
  if (!u) return 'no-url';
  try {
    const t = await (await fetch(u, { cache: 'no-store' })).text();
    if (!ok(t)) return 'bad';
    if (t === fs.readFileSync(pageFile(), 'utf8')) return 'same';
    fs.writeFileSync(upd(), t); reload(); return 'updated';
  } catch (e) { return 'offline'; }
}
const autoCheck = () => { check().catch(() => {}); };
ipcMain.handle('apply', (e, html) => { if (!ok(html)) return false; fs.writeFileSync(upd(), html); reload(); return true; });
ipcMain.handle('reset', () => { try { fs.unlinkSync(upd()); } catch (e) {} reload(); return true; });
ipcMain.handle('getUrl', () => (fs.existsSync(cfg()) ? fs.readFileSync(cfg(), 'utf8') : ''));
ipcMain.handle('setUrl', (e, u) => { fs.writeFileSync(cfg(), u || ''); return true; });
ipcMain.handle('check', () => check());
app.whenReady().then(() => {
  protocol.handle('app', () => net.fetch(pathToFileURL(pageFile()).toString()));
  create();
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
