const { contextBridge, ipcRenderer } = require('electron');

const runtime = ipcRenderer.sendSync('youxu:runtime-info') || {};

contextBridge.exposeInMainWorld('youxuDesktop', {
  platform: typeof runtime.platform === 'string' ? runtime.platform : 'win32',
  version: typeof runtime.version === 'string' ? runtime.version : '',
  onOpenSettings(listener) {
    if (typeof listener !== 'function') return () => {};
    const handler = () => listener();
    ipcRenderer.on('youxu:open-settings', handler);
    return () => ipcRenderer.removeListener('youxu:open-settings', handler);
  },
});
