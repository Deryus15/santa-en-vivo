const { app, BrowserWindow, screen, powerSaveBlocker } = require('electron');
for (const s of ['ignore-gpu-blocklist','enable-gpu-rasterization','disable-renderer-backgrounding','disable-background-timer-throttling'])
  app.commandLine.appendSwitch(s);
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('force_high_performance_gpu');

app.whenReady().then(() => {
  powerSaveBlocker.start('prevent-display-sleep');
  const h = screen.getPrimaryDisplay().workAreaSize.height - 40;
  const win = new BrowserWindow({ width: Math.round(h*9/16), height: h, useContentSize: true,
    title: 'Santa en Vivo', backgroundColor: '#000000', autoHideMenuBar: true,
    webPreferences: { backgroundThrottling: false } });
  win.removeMenu();
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11') win.setFullScreen(!win.isFullScreen());
    if (i.key === 'Escape') win.setFullScreen(false);
    if (i.key === 'F5') win.reload();
  });
  // Solo para pruebas: SANTA_T fija la hora y SANTA_SHOT guarda una captura
  const { SANTA_T, SANTA_SHOT } = process.env;
  win.loadFile('index.html', SANTA_T ? { query: { t: SANTA_T } } : {});
  if (SANTA_SHOT) {
    win.webContents.on('console-message', e => console.log('CONSOLE', e.message));
    setTimeout(async () => {
      require('fs').writeFileSync(SANTA_SHOT, (await win.webContents.capturePage()).toPNG());
      app.quit();
    }, 15000);
  }
});
app.on('window-all-closed', () => app.quit());
