const { app, BrowserWindow, Tray, Menu, nativeImage, Notification, ipcMain } = require('electron');
const path = require('path');

// 系统代理（Shadowsocks 端口 7897，根据你的VPN端口修改）
app.commandLine.appendSwitch('proxy-server', 'http=127.0.0.1:7897;https=127.0.0.1:7897');
app.commandLine.appendSwitch('proxy-bypass-list', '<local>');

let mainWindow;
let tradingWindow = null;
let tray;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280, height: 820, minWidth: 900, minHeight: 600,
    title: '全网实时盯盘台',
    backgroundColor: '#0a0a0f',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      nodeIntegration: false, contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: false,
    },
    show: false,
  });
  mainWindow.loadFile(path.join(__dirname, 'src', 'index.html'));
  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.on('close', (e) => {
    if (!app.isQuiting) { e.preventDefault(); mainWindow.hide(); }
  });

  // 菜单
  const appMenu = Menu.buildFromTemplate([
    { label: '功能', submenu: [
      { label: '📊 实时盯盘台', click: () => mainWindow.show() },
      { label: '🤖 AI 自动交易引擎', click: openTradingWindow },
      { type: 'separator' },
      { label: '退出', click: () => { app.isQuiting = true; app.quit(); } }
    ]},
    { label: '视图', submenu: [
      { role: 'reload', label: '刷新页面' },
      { role: 'toggleDevTools', label: '开发者工具' },
      { type: 'separator' },
      { role: 'zoomIn', label: '放大' },
      { role: 'zoomOut', label: '缩小' },
      { role: 'resetZoom', label: '重置' },
    ]},
  ]);
  Menu.setApplicationMenu(appMenu);
}

function openTradingWindow() {
  if (tradingWindow && !tradingWindow.isDestroyed()) { tradingWindow.focus(); return; }
  tradingWindow = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1100, minHeight: 700,
    title: 'AI 自动交易引擎',
    backgroundColor: '#0a0a0f',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      nodeIntegration: false, contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: false,
    },
  });
  tradingWindow.loadFile(path.join(__dirname, 'src', 'trading.html'));
  tradingWindow.on('closed', () => { tradingWindow = null; });
}

function createTray() {
  tray = new Tray(path.join(__dirname, 'assets', 'icon.png'));
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: '📊 显示盯盘台', click: () => mainWindow.show() },
    { label: '🤖 AI 交易引擎', click: openTradingWindow },
    { type: 'separator' },
    { label: '退出', click: () => { app.isQuiting = true; app.quit(); } },
  ]));
  tray.setToolTip('全网实时盯盘台');
  tray.on('click', () => mainWindow.isVisible() ? mainWindow.hide() : mainWindow.show());
}

ipcMain.on('price-alert', (event, { symbol, message }) => {
  if (Notification.isSupported()) {
    new Notification({ title: `⚡ 价格警报 — ${symbol}`, body: message }).show();
  }
});

ipcMain.on('trade-alert', (event, { symbol, message }) => {
  if (Notification.isSupported()) {
    new Notification({ title: `🤖 AI 交易 — ${symbol}`, body: message }).show();
  }
});

app.whenReady().then(() => {
  createWindow();
  createTray();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
