const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
const path = require('path');
const fs = require('fs');
const http = require('http');
const { getMachineId } = require('./license.cjs');
const { OnlineSessionManager } = require('./onlineSession.cjs');
const {
  loadRoleConfig,
  saveRoleConfig,
  getOrCreateTutorProfile,
  startTutorSyncServer,
  stopTutorSyncServer,
  syncStudentToTutor,
  saveSyncedStudentLocally,
  loadAllSyncedStudentsForTutor,
} = require('./sync.cjs');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.woff2': 'font/woff2',
};

let localServer = null;
let baseAppUrl = null;
let mainWindow = null;
let licenseWindow = null;
let onlineSession = null;
let isQuittingCleanly = false;

function startStaticServer(distDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const relPath = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
      const fullPath = path.join(distDir, relPath);
      if (!fullPath.startsWith(distDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        const fallback = path.join(distDir, 'index.html');
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(fallback).pipe(res);
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      const stat = fs.statSync(fullPath);
      const total = stat.size;
      const range = req.headers.range;

      if (range) {
        const parts = range.replace(/bytes=/, '').split('-');
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : total - 1;
        if (Number.isNaN(start) || start >= total || end >= total || start > end) {
          res.writeHead(416, { 'Content-Range': `bytes */${total}` });
          res.end();
          return;
        }
        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${total}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': end - start + 1,
          'Content-Type': contentType,
        });
        fs.createReadStream(fullPath, { start, end }).pipe(res);
        return;
      }

      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': total,
        'Accept-Ranges': 'bytes',
      });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      localServer = server;
      resolve(`http://127.0.0.1:${addr.port}`);
    });
  });
}

async function getAppBaseUrl() {
  if (baseAppUrl) return baseAppUrl;
  const distDir = path.join(__dirname, '..', 'dist');
  const distIndex = path.join(distDir, 'index.html');
  if (process.env.VITE_DEV_SERVER_URL) {
    baseAppUrl = process.env.VITE_DEV_SERVER_URL.replace(/\/+$/, '');
  } else if (fs.existsSync(distIndex)) {
    baseAppUrl = await startStaticServer(distDir);
  } else {
    baseAppUrl = 'http://localhost:5173';
  }
  return baseAppUrl;
}

function getDataDir() {
  const dir = path.join(app.getPath('userData'), 'coding-adventure-1-data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

function getStateFilePath() {
  return path.join(getDataDir(), 'app-state.json');
}

function getUploadsDir() {
  const dir = path.join(getDataDir(), 'homework-files');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

function getAppIconPath() {
  return app.isPackaged
    ? path.join(process.resourcesPath, 'icon.ico')
    : path.join(__dirname, '..', 'build', 'icon.ico');
}

async function createLicenseWindow() {
  if (licenseWindow && !licenseWindow.isDestroyed()) {
    licenseWindow.focus();
    return;
  }
  const url = await getAppBaseUrl();
  licenseWindow = new BrowserWindow({
    width: 540,
    height: 540,
    resizable: false,
    minimizable: true,
    maximizable: false,
    center: true,
    title: 'Coding Adventure 1 — License Activation',
    icon: getAppIconPath(),
    backgroundColor: '#0f172a',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      devTools: !app.isPackaged,
    },
  });
  licenseWindow.setMenuBarVisibility(false);
  if (app.isPackaged) {
    licenseWindow.webContents.on('before-input-event', (event, input) => {
      if (input.key === 'F12' || (input.control && input.shift && ['I', 'J', 'C'].includes(input.key.toUpperCase()))) {
        event.preventDefault();
      }
    });
  }
  licenseWindow.on('closed', () => {
    licenseWindow = null;
  });
  licenseWindow.loadURL(`${url}/?mode=license`);
}

async function createMainWindow() {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.focus();
    return;
  }
  const url = await getAppBaseUrl();
  mainWindow = new BrowserWindow({
    width: 1380,
    height: 880,
    minWidth: 1024,
    minHeight: 700,
    center: true,
    title: 'Coding Adventure 1',
    icon: getAppIconPath(),
    backgroundColor: '#0f172a',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      devTools: !app.isPackaged,
    },
  });

  mainWindow.setMenuBarVisibility(false);
  if (app.isPackaged) {
    mainWindow.webContents.on('before-input-event', (event, input) => {
      if (input.key === 'F12' || (input.control && input.shift && ['I', 'J', 'C'].includes(input.key.toUpperCase()))) {
        event.preventDefault();
      }
    });
  }
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
  mainWindow.loadURL(url);
}

app.whenReady().then(async () => {
  // Initialize Mandatory Online Session & Heartbeat Manager
  onlineSession = new OnlineSessionManager(getDataDir(), app.getVersion(), (snapshot) => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('online:status-changed', snapshot);
    }
    if (licenseWindow && !licenseWindow.isDestroyed()) {
      licenseWindow.webContents.send('online:status-changed', snapshot);
    }
  });

  ipcMain.handle('online:getStatus', async () => {
    return onlineSession.getSnapshot();
  });

  ipcMain.handle('online:verifyNow', async () => {
    return await onlineSession.startupVerify();
  });

  ipcMain.handle('online:setServerUrl', async (_event, url) => {
    return onlineSession.setServerUrl(url);
  });

  ipcMain.handle('online:activateLicense', async (_event, { key }) => {
    const res = await onlineSession.activateLicense(key);
    if (res.ok) {
      await createMainWindow();
      if (licenseWindow && !licenseWindow.isDestroyed()) {
        licenseWindow.close();
      }
    }
    return res;
  });

  ipcMain.handle('online:startSession', async () => {
    return await onlineSession.startSession();
  });

  ipcMain.handle('online:endSession', async (_event, reason) => {
    return await onlineSession.endSession(reason || 'manual');
  });

  ipcMain.handle('online:clearAuth', async () => {
    await onlineSession.endSession('switch_license');
    onlineSession.clearAuth();
    await createLicenseWindow();
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.close();
    }
    return { ok: true };
  });

  ipcMain.handle('online:getSolution', async (_event, { sessionId, exerciseId }) => {
    return await onlineSession.getProtectedSolution(sessionId, exerciseId);
  });

  // Device ID & Online License Status (server-authoritative; zero local signing secrets)
  ipcMain.handle('license:getMachineId', async () => {
    return getMachineId();
  });

  ipcMain.handle('license:status', async () => {
    const snap = onlineSession.getSnapshot();
    return {
      activated: snap.authorized,
      key: snap.license?.license_key_masked,
      holderName: snap.student?.student_name,
      edition: 'Robotica Online License',
      machineId: getMachineId(),
      singleUserOnly: true,
    };
  });

  // Role & Tutor ID Connection IPC handlers
  ipcMain.handle('role:get', async () => {
    return loadRoleConfig(getDataDir());
  });

  ipcMain.handle('role:set', async (_event, config) => {
    const saved = saveRoleConfig(getDataDir(), config);
    if (config && config.role === 'tutor' && config.tutorId) {
      await startTutorSyncServer(getDataDir(), config.tutorId, (updatedStudent) => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send('sync:student-updated', updatedStudent);
        }
      });
    } else {
      stopTutorSyncServer();
    }
    return saved;
  });

  ipcMain.handle('tutor:getProfile', async (_event, tutorName) => {
    const profile = getOrCreateTutorProfile(getDataDir(), tutorName);
    const serverInfo = await startTutorSyncServer(getDataDir(), profile.tutorId, (updatedStudent) => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('sync:student-updated', updatedStudent);
      }
    });
    return { ...profile, ...serverInfo };
  });

  ipcMain.handle('tutor:loadSyncedStudents', async (_event, tutorId) => {
    return loadAllSyncedStudentsForTutor(getDataDir(), tutorId);
  });

  ipcMain.handle('tutor:saveStudentFeedback', async (_event, { tutorId, student }) => {
    return saveSyncedStudentLocally(getDataDir(), tutorId, student, true);
  });

  ipcMain.handle('student:syncToTutor', async (_event, payload) => {
    return await syncStudentToTutor(getDataDir(), payload);
  });

  // Storage IPC handlers
  ipcMain.handle('storage:load', async () => {
    try {
      const filePath = getStateFilePath();
      if (!fs.existsSync(filePath)) return null;
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw);
    } catch (err) {
      console.error('Failed to load state:', err);
      return null;
    }
  });

  ipcMain.handle('storage:save', async (_event, state) => {
    try {
      const filePath = getStateFilePath();
      const tmpPath = `${filePath}.tmp`;
      fs.writeFileSync(tmpPath, JSON.stringify(state, null, 2), 'utf-8');
      fs.renameSync(tmpPath, filePath);
      return { ok: true, path: filePath };
    } catch (err) {
      console.error('Failed to save state:', err);
      return { ok: false, error: String(err) };
    }
  });

  ipcMain.handle('storage:getDataPath', async () => {
    return getDataDir();
  });

  ipcMain.handle('homework:pickFile', async () => {
    const result = await dialog.showOpenDialog({
      title: 'Select Homework File',
      properties: ['openFile'],
      filters: [
        { name: 'Python & Text Files', extensions: ['py', 'txt', 'md', 'json', 'csv', 'pdf', 'zip'] },
        { name: 'All Files', extensions: ['*'] },
      ],
    });
    if (result.canceled || result.filePaths.length === 0) return null;
    const sourcePath = result.filePaths[0];
    const originalName = path.basename(sourcePath);
    const stat = fs.statSync(sourcePath);
    const storedName = `${Date.now()}_${originalName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const destPath = path.join(getUploadsDir(), storedName);
    fs.copyFileSync(sourcePath, destPath);
    let previewText = '';
    const ext = path.extname(originalName).toLowerCase();
    if (['.py', '.txt', '.md', '.json', '.csv'].includes(ext) && stat.size < 200000) {
      try {
        previewText = fs.readFileSync(destPath, 'utf-8');
      } catch {
        previewText = '';
      }
    }
    return {
      fileName: originalName,
      storedPath: destPath,
      sizeBytes: stat.size,
      previewText,
    };
  });

  ipcMain.handle('homework:openFile', async (_event, storedPath) => {
    if (storedPath && fs.existsSync(storedPath)) {
      await shell.openPath(storedPath);
      return true;
    }
    return false;
  });

  ipcMain.handle('report:export', async (_event, { defaultName, content, extension }) => {
    const result = await dialog.showSaveDialog({
      title: 'Export Progress Report',
      defaultPath: defaultName || `progress-report.${extension || 'html'}`,
      filters: [
        { name: extension === 'md' ? 'Markdown' : 'HTML Report', extensions: [extension || 'html'] },
      ],
    });
    if (result.canceled || !result.filePath) return { ok: false };
    fs.writeFileSync(result.filePath, content, 'utf-8');
    return { ok: true, filePath: result.filePath };
  });

  // Startup: verify online authorization with central server before opening coding environment
  const startupSnap = await onlineSession.startupVerify();
  if (startupSnap.connectionStatus === 'connected' && startupSnap.authorized) {
    await createMainWindow();
  } else {
    await createLicenseWindow();
  }

  app.on('activate', async () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      const snap = await onlineSession.startupVerify();
      if (snap.connectionStatus === 'connected' && snap.authorized) {
        await createMainWindow();
      } else {
        await createLicenseWindow();
      }
    }
  });
});

app.on('before-quit', async (event) => {
  if (!isQuittingCleanly && onlineSession && onlineSession.clientToken) {
    event.preventDefault();
    isQuittingCleanly = true;
    await onlineSession.endSession('app_closed');
    app.quit();
  }
});

app.on('window-all-closed', () => {
  stopTutorSyncServer();
  if (localServer) {
    localServer.close();
    localServer = null;
  }
  if (process.platform !== 'darwin') app.quit();
});
