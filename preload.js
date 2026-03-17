const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  sendAlert: (symbol, message) => ipcRenderer.send('price-alert', { symbol, message }),
});
