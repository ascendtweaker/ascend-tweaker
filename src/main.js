const { app, BrowserWindow, Tray, Menu, nativeImage, ipcMain, shell, dialog } = require('electron')
const path = require('path')
const fs = require('fs')
const { exec, spawn } = require('child_process')

app.disableHardwareAcceleration()

let mainWindow = null
let tray = null
let allowQuit = false

const statePath = path.join(app.getPath('userData'), 'ascend-state.json')

function debugLog(message) {
  try {
    const file = path.join(app.getPath('userData'), 'debug.log')
    fs.appendFileSync(file, new Date().toISOString() + ' ' + message + '\n')
  } catch (error) {}
}

function loadState() {
  try {
    if (fs.existsSync(statePath)) {
      return JSON.parse(fs.readFileSync(statePath, 'utf8'))
    }
  } catch (error) {}
  return { applied: {}, settings: { minimizeToTray: true, runOnStartup: false } }
}

function saveState(state) {
  try {
    fs.mkdirSync(path.dirname(statePath), { recursive: true })
    fs.writeFileSync(statePath, JSON.stringify(state, null, 2), 'utf8')
  } catch (error) {}
}

function runCommand(command) {
  return new Promise((resolve) => {
    exec(command, { windowsHide: true, shell: 'powershell.exe' }, (error, stdout, stderr) => {
      resolve({
        ok: !error,
        output: (stdout || '').toString().trim(),
        error: (stderr || error && error.message || '').toString().trim()
      })
    })
  })
}

function getIconPath() {
  const pngPath = path.join(__dirname, '..', 'assets', 'icon.png')
  if (fs.existsSync(pngPath)) return pngPath
  const icoPath = path.join(__dirname, '..', 'assets', 'icon.ico')
  if (fs.existsSync(icoPath)) return icoPath
  const svgPath = path.join(__dirname, '..', 'assets', 'icon.svg')
  if (fs.existsSync(svgPath)) return svgPath
  return undefined
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 920,
    height: 600,
    resizable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    frame: false,
    backgroundColor: '#0a0a0c',
    show: false,
    autoHideMenuBar: true,
    title: 'Ascend Tweaker',
    icon: getIconPath(),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      spellcheck: false,
      backgroundThrottling: true
    }
  })

  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'))

  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.on('maximize', () => { if (mainWindow) mainWindow.unmaximize() })
  mainWindow.on('enter-full-screen', () => { if (mainWindow) mainWindow.setFullScreen(false) })
  mainWindow.on('close', (event) => {
    const state = loadState()
    const minimizeToTray = state.settings ? state.settings.minimizeToTray !== false : true
    if (!allowQuit && minimizeToTray) {
      event.preventDefault()
      mainWindow.hide()
    }
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

function createTray() {
  const iconPath = getIconPath() || path.join(__dirname, '..', 'assets', 'icon.png')
  let trayIcon = nativeImage.createFromPath(iconPath)
  if (trayIcon.isEmpty()) {
    trayIcon = nativeImage.createFromPath(process.execPath)
  }
  if (!trayIcon.isEmpty()) {
    trayIcon = trayIcon.resize({ width: 16, height: 16, quality: 'best' })
  }
  tray = new Tray(trayIcon)
  const contextMenu = Menu.buildFromTemplate([
    { label: 'Open Ascend Tweaker', click: () => { if (mainWindow) { mainWindow.show(); mainWindow.focus() } } },
    { type: 'separator' },
    { label: 'Quit', click: () => { allowQuit = true; app.quit() } }
  ])
  tray.setToolTip('Ascend Tweaker')
  tray.setContextMenu(contextMenu)
  tray.on('double-click', () => {
    if (mainWindow) {
      mainWindow.show()
      mainWindow.focus()
    }
  })
}

function setupIpc() {
  ipcMain.handle('app:get-state', () => loadState())
  ipcMain.handle('app:save-state', (event, nextState) => {
    saveState(nextState || { applied: {}, settings: {} })
    return { ok: true }
  })
  ipcMain.handle('app:run-command', async (event, command) => {
    if (typeof command !== 'string' || !command.trim()) {
      return { ok: false, error: 'Invalid command' }
    }
    debugLog('run: ' + command.slice(0, 160))
    const result = await runCommand(command)
    debugLog('run-done ok=' + result.ok + ' ' + String(result.output || result.error || '').slice(0, 160))
    return result
  })
  ipcMain.handle('app:get-info', async () => {
    let isAdmin = false
    try {
      const res = await runCommand('([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)')
      isAdmin = String(res.output || '').trim().toLowerCase() === 'true'
    } catch (error) {}
    return {
      version: app.getVersion(),
      platform: process.platform,
      arch: process.arch,
      userData: app.getPath('userData'),
      execPath: process.execPath,
      isAdmin
    }
  })
  ipcMain.handle('app:open-external', async (event, url) => {
    if (typeof url === 'string' && /^https?:\/\//i.test(url)) {
      await shell.openExternal(url)
      return { ok: true }
    }
    return { ok: false }
  })
  ipcMain.handle('app:quit', () => {
    allowQuit = true
    app.quit()
    return { ok: true }
  })
  ipcMain.handle('app:minimize', () => {
    if (mainWindow) mainWindow.hide()
    return { ok: true }
  })
  ipcMain.handle('app:show', () => {
    if (mainWindow) {
      mainWindow.show()
      mainWindow.focus()
    }
    return { ok: true }
  })
  ipcMain.handle('app:confirm', async (event, options) => {
    const result = await dialog.showMessageBox(mainWindow, {
      type: 'question',
      buttons: ['Cancel', 'Apply'],
      defaultId: 1,
      cancelId: 0,
      title: options && options.title ? options.title : 'Confirm',
      message: options && options.message ? options.message : 'Apply this change?',
      detail: options && options.detail ? options.detail : ''
    })
    return { confirmed: result.response === 1 }
  })
}

async function isAdmin() {
  try {
    require('child_process').execFileSync('net', ['session'], { stdio: 'ignore', windowsHide: true })
    return true
  } catch (e) {
    return false
  }
}

function relaunchAsAdmin() {
  const exe = process.execPath
  const tmp = path.join(app.getPath('temp'), 'ascend-elevate.vbs')
  const content = 'Set UAC = CreateObject("Shell.Application")\r\nUAC.ShellExecute "' + exe.replace(/"/g, '""') + '", "", "", "runas", 1\r\n'
  fs.writeFileSync(tmp, content, 'utf8')
  spawn('wscript.exe', [tmp], { detached: true, stdio: 'ignore', windowsHide: true }).unref()
}

function isAdminFast() {
  try {
    require('child_process').execFileSync('net', ['session'], { stdio: 'ignore', windowsHide: true })
    return true
  } catch (e) {
    return false
  }
}

function relaunchAsAdminEarly() {
  const exe = process.execPath
  const tmp = path.join(process.env.TEMP || require('os').tmpdir(), 'ascend-elevate.vbs')
  const content = 'Set UAC = CreateObject("Shell.Application")\r\nUAC.ShellExecute "' + exe.replace(/"/g, '""') + '", "", "", "runas", 1\r\n'
  try {
    fs.writeFileSync(tmp, content, 'utf8')
    require('child_process').execFileSync('wscript.exe', [tmp], { stdio: 'ignore', windowsHide: true })
  } catch (e) {}
}

if (!isAdminFast()) {
  relaunchAsAdminEarly()
  app.exit(0)
}

process.on('uncaughtException', (error) => debugLog('uncaughtException: ' + (error && error.stack ? error.stack : error)))
process.on('unhandledRejection', (error) => debugLog('unhandledRejection: ' + (error && error.stack ? error.stack : error)))
app.on('render-process-gone', (event, webContents, details) => debugLog('app render-process-gone: ' + JSON.stringify(details)))
app.on('child-process-gone', (event, details) => debugLog('child-process-gone: ' + JSON.stringify(details)))

app.whenReady().then(() => {
  debugLog('start v' + app.getVersion() + ' ' + process.execPath)
  setupIpc()
  createWindow()
  createTray()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    if (allowQuit) app.quit()
  }
})







