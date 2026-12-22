const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
  sendNotification: (payload) => ipcRenderer.invoke('notify', payload)
});
