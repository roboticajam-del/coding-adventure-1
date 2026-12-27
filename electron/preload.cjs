const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('codingAdventureAPI', {
  isDesktop: true,
  getMachineId: () => ipcRenderer.invoke('license:getMachineId'),
  getLicenseStatus: () => ipcRenderer.invoke('license:status'),
  activateLicense: (payload) => ipcRenderer.invoke('license:activate', payload),
  deactivateLicense: () => ipcRenderer.invoke('license:deactivate'),

  // Mandatory Online Auth, Heartbeat & 10-Minute Server Session APIs
  getOnlineStatus: () => ipcRenderer.invoke('online:getStatus'),
  verifyOnlineNow: () => ipcRenderer.invoke('online:verifyNow'),
  setBackendServerUrl: (url) => ipcRenderer.invoke('online:setServerUrl', url),
  activateOnlineLicense: (payload) => ipcRenderer.invoke('online:activateLicense', payload),
  startOnlineSession: () => ipcRenderer.invoke('online:startSession'),
  endOnlineSession: (reason) => ipcRenderer.invoke('online:endSession', reason),
  clearOnlineAuth: () => ipcRenderer.invoke('online:clearAuth'),
  getProtectedSolution: (sessionId, exerciseId) =>
    ipcRenderer.invoke('online:getSolution', { sessionId, exerciseId }),
  onOnlineStatusChanged: (callback) => {
    const listener = (_event, snap) => callback(snap);
    ipcRenderer.on('online:status-changed', listener);
    return () => ipcRenderer.removeListener('online:status-changed', listener);
  },

  getRoleConfig: () => ipcRenderer.invoke('role:get'),
  setRoleConfig: (config) => ipcRenderer.invoke('role:set', config),
  getTutorProfile: (tutorName) => ipcRenderer.invoke('tutor:getProfile', tutorName),
  loadSyncedStudents: (tutorId) => ipcRenderer.invoke('tutor:loadSyncedStudents', tutorId),
  saveTutorFeedback: (payload) => ipcRenderer.invoke('tutor:saveStudentFeedback', payload),
  syncStudentToTutor: (payload) => ipcRenderer.invoke('student:syncToTutor', payload),
  onStudentSynced: (callback) => {
    const listener = (_event, student) => callback(student);
    ipcRenderer.on('sync:student-updated', listener);
    return () => ipcRenderer.removeListener('sync:student-updated', listener);
  },
  loadState: () => ipcRenderer.invoke('storage:load'),
  saveState: (state) => ipcRenderer.invoke('storage:save', state),
  getDataPath: () => ipcRenderer.invoke('storage:getDataPath'),
  pickHomeworkFile: () => ipcRenderer.invoke('homework:pickFile'),
  openHomeworkFile: (storedPath) => ipcRenderer.invoke('homework:openFile', storedPath),
  exportReport: (payload) => ipcRenderer.invoke('report:export', payload),
});
