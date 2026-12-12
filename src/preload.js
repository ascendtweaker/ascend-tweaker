const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('ascend', {
  getState: () => ipcRenderer.invoke('app:get-state'),
  saveState: (state) => ipcRenderer.invoke('app:save-state', state),
  runCommand: (command) => ipcRenderer.invoke('app:run-command', command),
  getInfo: () => ipcRenderer.invoke('app:get-info'),
  openExternal: (url) => ipcRenderer.invoke('app:open-external', url),
  quit: () => ipcRenderer.invoke('app:quit'),
  minimize: () => ipcRenderer.invoke('app:minimize'),
  show: () => ipcRenderer.invoke('app:show'),
  confirm: (options) => ipcRenderer.invoke('app:confirm', options)
})
