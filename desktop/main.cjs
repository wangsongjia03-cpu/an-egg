/* eslint-disable @typescript-eslint/no-require-imports */
const { app, BrowserWindow, ipcMain, Tray, Menu, dialog, nativeImage, screen } = require("electron");
const fs = require("node:fs");
const path = require("node:path");

const DEFAULT_STATE = {
  version: 2,
  adopted: false,
  eggColor: "cream",
  adoptionChoices: [],
  petId: 1,
  unlockedPets: [],
  milk: 30,
  milkHistory: [],
  unlockedItems: ["food-3", "prop-6"],
  unlockedRecords: ["pure-sister"],
  creatorMode: false,
  tasks: [],
  focus: { status: "idle", duration: 25, remainingMs: 1500000, endAt: null, sessionId: null, rewardedSessions: [], task: "" },
  vocab: { cleared: [], currentLevel: 0, dailyReplay: { date: "", count: 0 } },
  settings: { autoLaunch: false, alwaysOnTop: true, petSize: "small" },
  petPosition: null,
  lastDailyInteraction: null,
};

const PET_WINDOW_SIZES = {
  small: { width: 184, height: 228 },
  medium: { width: 224, height: 286 },
};

let petWindow = null;
let panelWindow = null;
let tray = null;
let state = structuredClone(DEFAULT_STATE);
let isQuitting = false;
let isClosePromptOpen = false;
let dragSession = null;
let reminderTimer = null;

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) app.quit();

function statePath() {
  return path.join(app.getPath("userData"), "an-egg-state.json");
}

function normalizeState(value) {
  const source = value && typeof value === "object" ? value : {};
  const petId = Number(source.petId) || 1;
  const unlockedPets = Array.isArray(source.unlockedPets) ? source.unlockedPets.map(Number) : [];
  if (source.adopted && !unlockedPets.includes(petId)) unlockedPets.push(petId);
  return {
    ...structuredClone(DEFAULT_STATE),
    ...source,
    version: 2,
    petId,
    adoptionChoices: Array.isArray(source.adoptionChoices) ? source.adoptionChoices : [],
    unlockedPets: [...new Set(unlockedPets)],
    milk: Math.max(0, Number(source.milk ?? DEFAULT_STATE.milk) || 0),
    milkHistory: Array.isArray(source.milkHistory) ? source.milkHistory.slice(-80) : [],
    unlockedItems: [...new Set(Array.isArray(source.unlockedItems) ? source.unlockedItems : DEFAULT_STATE.unlockedItems)],
    unlockedRecords: [...new Set(Array.isArray(source.unlockedRecords) ? source.unlockedRecords : DEFAULT_STATE.unlockedRecords)],
    tasks: Array.isArray(source.tasks) ? source.tasks : [],
    focus: { ...DEFAULT_STATE.focus, ...(source.focus || {}), rewardedSessions: Array.isArray(source.focus?.rewardedSessions) ? source.focus.rewardedSessions : [] },
    vocab: {
      ...DEFAULT_STATE.vocab,
      ...(source.vocab || {}),
      cleared: Array.isArray(source.vocab?.cleared) ? source.vocab.cleared : [],
      dailyReplay: { ...DEFAULT_STATE.vocab.dailyReplay, ...(source.vocab?.dailyReplay || {}) },
    },
    settings: { ...DEFAULT_STATE.settings, ...(source.settings || {}) },
  };
}

function readState() {
  try { state = normalizeState(JSON.parse(fs.readFileSync(statePath(), "utf8"))); }
  catch { state = structuredClone(DEFAULT_STATE); }
}

function writeState() {
  const target = statePath();
  const temporary = `${target}.tmp`;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(temporary, JSON.stringify(state, null, 2));
  try { fs.renameSync(temporary, target); }
  catch { fs.copyFileSync(temporary, target); fs.unlinkSync(temporary); }
}

function broadcast(channel, payload) {
  for (const window of [petWindow, panelWindow]) {
    if (window && !window.isDestroyed()) window.webContents.send(channel, payload);
  }
}

function broadcastState() {
  broadcast("state:changed", state);
}

function projectPath(...segments) {
  return path.join(__dirname, ...segments);
}

function resourcePath(...segments) {
  return app.isPackaged ? path.join(process.resourcesPath, ...segments) : projectPath("..", "docs", ...segments);
}

function iconPath() {
  return app.isPackaged ? path.join(process.resourcesPath, "an-egg.ico") : projectPath("build", "an-egg.ico");
}

function trayIconPath() {
  return app.isPackaged ? path.join(process.resourcesPath, "an-egg-tray.ico") : projectPath("build", "an-egg-tray.ico");
}

function currentPetSize() {
  return PET_WINDOW_SIZES[state.settings.petSize] || PET_WINDOW_SIZES.small;
}

function clampPetPosition(position, size = currentPetSize()) {
  const displays = screen.getAllDisplays();
  const candidate = displays.find((display) => {
    const { x, y, width, height } = display.workArea;
    return position && position.x >= x - size.width && position.x <= x + width && position.y >= y - size.height && position.y <= y + height;
  });
  if (position && candidate) {
    const area = candidate.workArea;
    return {
      x: Math.max(area.x, Math.min(position.x, area.x + area.width - size.width)),
      y: Math.max(area.y, Math.min(position.y, area.y + area.height - size.height)),
    };
  }
  const primary = screen.getPrimaryDisplay().workArea;
  return { x: Math.round(primary.x + primary.width - size.width - 20), y: Math.round(primary.y + primary.height - size.height - 18) };
}

function createPetWindow() {
  const size = currentPetSize();
  const position = clampPetPosition(state.petPosition, size);
  petWindow = new BrowserWindow({
    width: size.width,
    height: size.height,
    x: position.x,
    y: position.y,
    frame: false,
    transparent: true,
    backgroundColor: "#00000000",
    alwaysOnTop: state.settings.alwaysOnTop !== false,
    skipTaskbar: true,
    resizable: false,
    maximizable: false,
    minimizable: false,
    hasShadow: false,
    show: false,
    icon: iconPath(),
    webPreferences: { preload: projectPath("preload.cjs"), contextIsolation: true, nodeIntegration: false, sandbox: false },
  });
  petWindow.setAlwaysOnTop(state.settings.alwaysOnTop !== false, "floating");
  petWindow.loadFile(projectPath("renderer", "pet.html"));
  petWindow.once("ready-to-show", () => petWindow?.showInactive());
  petWindow.on("move", () => {
    if (!petWindow || petWindow.isDestroyed()) return;
    const [x, y] = petWindow.getPosition();
    state.petPosition = { x, y };
    writeState();
  });
  petWindow.on("closed", () => { petWindow = null; });
}

function resizePetWindow(sizeName) {
  const size = PET_WINDOW_SIZES[sizeName] || PET_WINDOW_SIZES.small;
  state.settings.petSize = PET_WINDOW_SIZES[sizeName] ? sizeName : "small";
  if (petWindow && !petWindow.isDestroyed()) {
    const bounds = petWindow.getBounds();
    const intended = { x: bounds.x + bounds.width - size.width, y: bounds.y + bounds.height - size.height };
    const position = clampPetPosition(intended, size);
    petWindow.setBounds({ x: position.x, y: position.y, width: size.width, height: size.height }, true);
    state.petPosition = position;
  }
  writeState();
  broadcastState();
  return state.settings.petSize;
}

function createPanelWindow(show = true) {
  if (panelWindow && !panelWindow.isDestroyed()) {
    if (show) { panelWindow.show(); panelWindow.focus(); }
    return panelWindow;
  }
  panelWindow = new BrowserWindow({
    width: 1240,
    height: 820,
    minWidth: 800,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#f4f0e7",
    title: "An Egg · 领养一颗蛋",
    icon: iconPath(),
    webPreferences: { preload: projectPath("preload.cjs"), contextIsolation: true, nodeIntegration: false, sandbox: false },
  });
  panelWindow.loadFile(resourcePath("demo", "index.html"));
  panelWindow.once("ready-to-show", () => { if (show) panelWindow?.show(); });
  panelWindow.on("close", (event) => {
    if (isQuitting) return;
    event.preventDefault();
    if (isClosePromptOpen) return;
    isClosePromptOpen = true;
    dialog.showMessageBox(panelWindow, {
      type: "question",
      title: "关闭 An Egg",
      message: "要完全退出 An Egg 吗？",
      detail: "选择“留在托盘”后，日程提醒和桌宠会继续运行。",
      buttons: ["完全退出", "留在托盘", "取消"],
      defaultId: 0,
      cancelId: 2,
      noLink: true,
    }).then(({ response }) => {
      isClosePromptOpen = false;
      if (response === 0) {
        isQuitting = true;
        app.quit();
      } else if (response === 1) {
        panelWindow?.hide();
      }
    }).catch(() => { isClosePromptOpen = false; });
  });
  panelWindow.on("closed", () => { panelWindow = null; });
  return panelWindow;
}

function showPet() {
  if (!petWindow || petWindow.isDestroyed()) createPetWindow();
  petWindow?.showInactive();
}

function togglePet() {
  if (!petWindow || petWindow.isDestroyed()) { createPetWindow(); return; }
  if (petWindow.isVisible()) petWindow.hide(); else petWindow.showInactive();
}

function trayMenu() {
  return Menu.buildFromTemplate([
    { label: "打开 An Egg", click: () => createPanelWindow(true) },
    { label: "显示 / 隐藏桌宠", click: togglePet },
    { type: "separator" },
    { label: "小小一只", type: "radio", checked: state.settings.petSize === "small", click: () => resizePetWindow("small") },
    { label: "稍微大些", type: "radio", checked: state.settings.petSize === "medium", click: () => resizePetWindow("medium") },
    { type: "separator" },
    { label: "开机自动启动", type: "checkbox", checked: Boolean(state.settings.autoLaunch), click: (item) => setAutoLaunch(item.checked) },
    { type: "separator" },
    { label: "退出 An Egg", click: () => { isQuitting = true; app.quit(); } },
  ]);
}

function createTray() {
  const image = nativeImage.createFromPath(trayIconPath());
  tray = new Tray(image);
  tray.setToolTip("An Egg · 领养一颗蛋");
  tray.setContextMenu(trayMenu());
  tray.on("click", () => createPanelWindow(true));
}

function refreshTray() {
  tray?.setContextMenu(trayMenu());
}

function setAutoLaunch(enabled) {
  state.settings.autoLaunch = Boolean(enabled);
  const settings = { openAtLogin: Boolean(enabled) };
  if (process.platform === "win32") { settings.path = process.execPath; settings.args = ["--hidden"]; }
  app.setLoginItemSettings(settings);
  writeState();
  broadcastState();
  refreshTray();
  return state.settings.autoLaunch;
}

function resetApplication() {
  state = structuredClone(DEFAULT_STATE);
  app.setLoginItemSettings({ openAtLogin: false });
  const size = currentPetSize();
  const position = clampPetPosition(null, size);
  state.petPosition = position;
  writeState();
  if (petWindow && !petWindow.isDestroyed()) {
    petWindow.setAlwaysOnTop(true, "floating");
    petWindow.setBounds({ ...position, ...size }, true);
    petWindow.webContents.reload();
  }
  broadcastState();
  refreshTray();
  return structuredClone(state);
}

function checkReminders() {
  const now = Date.now();
  let changed = false;
  for (const task of state.tasks) {
    if (task.completed || task.notified || !task.date || !task.time) continue;
    const dueAt = new Date(`${task.date}T${task.time}:00`).getTime();
    if (Number.isFinite(dueAt) && dueAt <= now) {
      task.notified = true;
      changed = true;
      const message = `该去完成「${task.title}」啦。`;
      showPet();
      petWindow?.webContents.send("reminder", message);
      panelWindow?.webContents.send("reminder", message);
    }
  }
  if (changed) { writeState(); broadcastState(); }
}

function registerIpc() {
  ipcMain.handle("state:get", () => state);
  ipcMain.handle("state:save", (_event, nextState) => { state = normalizeState(nextState); writeState(); broadcastState(); refreshTray(); return state; });
  ipcMain.handle("settings:auto-launch", (_event, enabled) => setAutoLaunch(enabled));
  ipcMain.handle("settings:always-on-top", (_event, enabled) => {
    state.settings.alwaysOnTop = Boolean(enabled);
    petWindow?.setAlwaysOnTop(Boolean(enabled), "floating");
    writeState(); broadcastState(); return state.settings.alwaysOnTop;
  });
  ipcMain.handle("settings:pet-size", (_event, sizeName) => resizePetWindow(sizeName));
  ipcMain.handle("pet:cursor-direction", () => {
    if (!petWindow || petWindow.isDestroyed()) return { x: 0, y: 0 };
    const cursor = screen.getCursorScreenPoint();
    const bounds = petWindow.getBounds();
    const centerX = bounds.x + bounds.width / 2;
    const centerY = bounds.y + bounds.height / 2;
    const clamp = (value) => Math.max(-1, Math.min(1, value));
    return {
      x: clamp((cursor.x - centerX) / 360),
      y: clamp((cursor.y - centerY) / 280),
    };
  });
  ipcMain.handle("app:reset", () => resetApplication());
  ipcMain.handle("app:quit", () => {
    isQuitting = true;
    setImmediate(() => app.quit());
    return true;
  });
  ipcMain.handle("image:save", async (_event, dataUrl) => {
    const result = await dialog.showSaveDialog(panelWindow ?? undefined, {
      title: "保存 An Egg 纪念卡",
      defaultPath: `an-egg-${new Date().toISOString().slice(0, 10)}.png`,
      filters: [{ name: "PNG 图片", extensions: ["png"] }],
    });
    if (result.canceled || !result.filePath) return { saved: false };
    const content = String(dataUrl).replace(/^data:image\/png;base64,/, "");
    fs.writeFileSync(result.filePath, Buffer.from(content, "base64"));
    return { saved: true, filePath: result.filePath };
  });
  ipcMain.on("window:open-panel", () => createPanelWindow(true));
  ipcMain.on("window:show-pet", showPet);
  ipcMain.on("window:click-through", (_event, ignore) => petWindow?.setIgnoreMouseEvents(Boolean(ignore), { forward: true }));
  ipcMain.on("pet:celebrate", (_event, message) => { showPet(); petWindow?.webContents.send("celebrate", message); });
  ipcMain.on("pet:drag-start", (_event, pointer) => {
    if (!petWindow || petWindow.isDestroyed()) return;
    const [windowX, windowY] = petWindow.getPosition();
    dragSession = { pointerX: pointer.x, pointerY: pointer.y, windowX, windowY };
  });
  ipcMain.on("pet:drag-move", (_event, pointer) => {
    if (!dragSession || !petWindow || petWindow.isDestroyed()) return;
    petWindow.setPosition(Math.round(dragSession.windowX + pointer.x - dragSession.pointerX), Math.round(dragSession.windowY + pointer.y - dragSession.pointerY), false);
  });
  ipcMain.on("pet:drag-end", () => { dragSession = null; });
}

app.on("second-instance", () => createPanelWindow(true));

app.whenReady().then(() => {
  if (process.platform === "win32") app.setAppUserModelId("studio.anegg.desktop");
  readState();
  registerIpc();
  createPetWindow();
  createTray();
  createPanelWindow(!process.argv.includes("--hidden"));
  reminderTimer = setInterval(checkReminders, 15000);
  checkReminders();
});

app.on("activate", () => createPanelWindow(true));
app.on("before-quit", () => { isQuitting = true; if (reminderTimer) clearInterval(reminderTimer); });
app.on("window-all-closed", () => { /* Tray keeps reminders and the desktop pet alive. */ });
