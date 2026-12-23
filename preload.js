const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('ssDesktop', {
  apply: h => ipcRenderer.invoke('apply', h), reset: () => ipcRenderer.invoke('reset'),
  getUrl: () => ipcRenderer.invoke('getUrl'), setUrl: u => ipcRenderer.invoke('setUrl', u),
  check: () => ipcRenderer.invoke('check')
});
