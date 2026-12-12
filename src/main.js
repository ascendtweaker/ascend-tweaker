const { app, BrowserWindow, Tray, Menu, nativeImage, ipcMain, shell, dialog } = require('electron')
const path = require('path')
const fs = require('fs')
const { exec, spawn } = require('child_process')

let mainWindow = null
let tray = null
let allowQuit = false

const statePath = path.join(app.getPath('userData'), 'ascend-state.json')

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
  const svgPath = path.join(__dirname, '..', 'assets', 'icon.svg')
  if (fs.existsSync(svgPath)) return svgPath
  return undefined
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 1040,
    minHeight: 700,
    backgroundColor: '#090b10',
    show: false,
    autoHideMenuBar: true,
    title: 'Ascend Tweaker',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  })

  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'))

  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })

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
  const icon = nativeImage.createFromPath(getIconPath() || '')
  const trayIcon = icon.isEmpty() ? nativeImage.createEmpty() : icon.resize({ width: 16, height: 16 })
  tray = new Tray(trayIcon)
  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Open Ascend Tweaker',
      click: () => {
        if (mainWindow) {
          mainWindow.show()
          mainWindow.focus()
        }
      }
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        allowQuit = true
        app.quit()
      }
    }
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
    return runCommand(command)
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
  const result = await runCommand('([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)')
  return String(result.output || '').trim().toLowerCase() === 'true'
}

function relaunchAsAdmin() {
  const exe = process.execPath
  const args = process.argv.slice(1)
  const argList = args.length
    ? "-ArgumentList " + args.map((a) => "'" + String(a).replace(/'/g, "''") + "'").join(',')
    : ''
  const script = "Start-Process -FilePath '" + exe.replace(/'/g, "''") + "' " + argList + " -Verb RunAs"
  const child = spawn('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-Command', script], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true
  })
  child.unref()
}

const gotLock = app.requestSingleInstanceLock()
if (!gotLock) {
  app.quit()
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore()
      mainWindow.show()
      mainWindow.focus()
    }
  })

  app.whenReady().then(async () => {
    setupIpc()
    const admin = await isAdmin()
    if (!admin) {
      const choice = await dialog.showMessageBox({
        type: 'warning',
        title: 'Ascend Tweaker',
        message: 'Administrator access required',
        detail: 'Ascend Tweaker needs to be run as administrator so system tweaks can be applied correctly.',
        buttons: ['Run as administrator', 'Quit'],
        defaultId: 0,
        cancelId: 1,
        noLink: true
      })
      if (choice.response === 0) {
        relaunchAsAdmin()
      }
      allowQuit = true
      app.quit()
      return
    }
    createWindow()
    createTray()
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
  })
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    if (allowQuit) app.quit()
  }
})

