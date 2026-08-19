/* eslint-disable @typescript-eslint/no-require-imports */
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("anEgg", {
  isDesktop: true,
  getState: () => ipcRenderer.invoke("state:get"),
  saveState: (state) => ipcRenderer.invoke("state:save", state),
  setAutoLaunch: (enabled) => ipcRenderer.invoke("settings:auto-launch", enabled),
  setAlwaysOnTop: (enabled) => ipcRenderer.invoke("settings:always-on-top", enabled),
  setPetSize: (sizeName) => ipcRenderer.invoke("settings:pet-size", sizeName),
  resetApp: () => ipcRenderer.invoke("app:reset"),
  quitApp: () => ipcRenderer.invoke("app:quit"),
  saveImage: (dataUrl) => ipcRenderer.invoke("image:save", dataUrl),
  openPanel: () => ipcRenderer.send("window:open-panel"),
  showPet: () => ipcRenderer.send("window:show-pet"),
  setClickThrough: (ignore) => ipcRenderer.send("window:click-through", ignore),
  getCursorDirection: () => ipcRenderer.invoke("pet:cursor-direction"),
  celebrate: (message) => ipcRenderer.send("pet:celebrate", message),
  startDrag: (x, y) => ipcRenderer.send("pet:drag-start", { x, y }),
  moveDrag: (x, y) => ipcRenderer.send("pet:drag-move", { x, y }),
  endDrag: () => ipcRenderer.send("pet:drag-end"),
  onState: (callback) => ipcRenderer.on("state:changed", (_event, state) => callback(state)),
  onReminder: (callback) => ipcRenderer.on("reminder", (_event, message) => callback(message)),
  onCelebrate: (callback) => ipcRenderer.on("celebrate", (_event, message) => callback(message)),
});
