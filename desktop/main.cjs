const path = require('node:path');
const { app, BrowserWindow, Menu, session, shell } = require('electron');
const squirrelEvent = require('electron-squirrel-startup');
const { SITE_URL, isSiteUrl, externalWebUrl } = require('./navigation.cjs');

const PARTITION = 'persist:youxu';
const NAVIGATION_TIMEOUT = 15000;
const ERR_ABORTED = -3;

function refresh(window) {
  if (!window || window.isDestroyed()) return;
  const contents = window.webContents;
  if (isSiteUrl(contents.getURL())) contents.reloadIgnoringCache();
  else void window.loadURL(SITE_URL).catch(() => {});
}

function createWindow() {
  const window = new BrowserWindow({
    title: '有序',
    icon: path.join(__dirname, 'assets', 'youxu.ico'),
    width: 1280,
    height: 850,
    webPreferences: {
      partition: PARTITION,
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      webviewTag: false,
    },
  });
  const contents = window.webContents;
  let navigationTimer;
  let showingOffline = false;

  function showOffline() {
    clearTimeout(navigationTimer);
    if (showingOffline || window.isDestroyed()) return;
    showingOffline = true;
    void window.loadFile('offline.html').catch(() => {});
  }

  contents.on('will-attach-webview', (event) => event.preventDefault());
  contents.on('will-frame-navigate', (event) => {
    if (isSiteUrl(event.url)) return;
    event.preventDefault();
    if (event.isMainFrame && event.initiator === contents.mainFrame && isSiteUrl(contents.getURL())) {
      const externalUrl = externalWebUrl(event.url);
      if (externalUrl) void shell.openExternal(externalUrl).catch(() => {});
    }
  });
  contents.on('will-redirect', (event) => {
    if (isSiteUrl(event.url)) return;
    event.preventDefault();
    if (event.isMainFrame) setImmediate(showOffline);
  });
  contents.setWindowOpenHandler(({ url, postBody }) => {
    if (!postBody && isSiteUrl(contents.getURL())) {
      if (isSiteUrl(url)) void window.loadURL(url).catch(() => {});
      else {
        const externalUrl = externalWebUrl(url);
        if (externalUrl) void shell.openExternal(externalUrl).catch(() => {});
      }
    }
    return { action: 'deny' };
  });

  contents.on('did-start-navigation', ({ url, isMainFrame, isSameDocument }) => {
    if (!isMainFrame || isSameDocument || !isSiteUrl(url)) return;
    showingOffline = false;
    clearTimeout(navigationTimer);
    navigationTimer = setTimeout(showOffline, NAVIGATION_TIMEOUT);
  });
  contents.on('did-navigate', (_event, url, status) => {
    clearTimeout(navigationTimer);
    if (isSiteUrl(url) && status >= 500) setImmediate(showOffline);
  });
  contents.on('did-fail-load', (_event, code, _description, url, isMainFrame) => {
    if (isMainFrame && isSiteUrl(url) && code !== ERR_ABORTED) setImmediate(showOffline);
  });
  contents.on('did-stop-loading', () => clearTimeout(navigationTimer));
  window.on('closed', () => clearTimeout(navigationTimer));

  contents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && input.key === 'F5' && !input.isAutoRepeat) {
      event.preventDefault();
      refresh(window);
    }
  });
  refresh(window);
}

if (squirrelEvent || !app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.setAppUserModelId('com.squirrel.Rongdianman.Rongdianman');
  app.on('second-instance', () => {
    const [window] = BrowserWindow.getAllWindows();
    if (window) {
      if (window.isMinimized()) window.restore();
      window.focus();
    }
  });
  app.whenReady().then(() => {
    const siteSession = session.fromPartition(PARTITION);
    siteSession.setPermissionCheckHandler(() => false);
    siteSession.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
    siteSession.setDevicePermissionHandler(() => false);
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      { label: '应用', submenu: [
        { label: '刷新', accelerator: 'Ctrl+R', click: (_item, window) => refresh(window) },
        { role: 'quit', label: '退出' },
      ] },
      { label: '编辑', submenu: [
        { role: 'undo', label: '撤销' }, { role: 'redo', label: '重做' },
        { type: 'separator' },
        { role: 'cut', label: '剪切' }, { role: 'copy', label: '复制' },
        { role: 'paste', label: '粘贴' }, { role: 'selectAll', label: '全选' },
      ] },
    ]));
    createWindow();
  });
  app.on('window-all-closed', () => app.quit());
}
