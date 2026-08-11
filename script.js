// --- Elements ---
const settingsBtn = document.getElementById('settings-btn');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const editModeToggle = document.getElementById('edit-mode-toggle');
const bookmarksToggle = document.getElementById('bookmarks-toggle');
const widget = document.getElementById('search-widget');
const dragHandle = document.getElementById('widget-drag-handle'); 
const themeButtons = document.querySelectorAll('.theme-btn');
const searchInput = document.getElementById('search-input');
const searchForm = document.getElementById('search-form');
const alignButtons = document.querySelectorAll('.align-btn');
const shapeButtons = document.querySelectorAll('.shape-btn[data-shape]'); 
const resetBtn = document.getElementById('reset-btn');
const paletteButtons = document.querySelectorAll('.palette-btn');
const shortcutsWrapper = document.getElementById('shortcuts-wrapper');
const shortcutsGrid = document.getElementById('shortcuts-grid');
const scDragHandle = document.getElementById('sc-drag-handle'); 
const bookmarksBar = document.getElementById('bookmarks-bar'); 
const menuBtnStyles = document.querySelectorAll('#menu-btn-styles .shape-btn');

// Search Engine Elements
const engineSelect = document.getElementById('engine-select');
const searchEngineIcon = document.getElementById('search-engine-icon');

// Clock Elements
const clockWrapper = document.getElementById('clock-wrapper');
const clockDisplay = document.getElementById('clock-display');
const clockDragHandle = document.getElementById('clock-drag-handle'); 
const clockToggle = document.getElementById('clock-toggle');
const clockFormatToggle = document.getElementById('clock-format-toggle');
const clockStyleButtons = document.querySelectorAll('#clock-style-buttons .shape-btn');
const clockScaleSlider = document.getElementById('clock-scale-slider');
const clockScaleInput = document.getElementById('clock-scale-input');
const clockTransparencySlider = document.getElementById('clock-transparency-slider');
const clockTransparencyInput = document.getElementById('clock-transparency-input');

// Top Bar Elements
const topbarTransparencySlider = document.getElementById('topbar-transparency-slider');
const topbarTransparencyInput = document.getElementById('topbar-transparency-input');

// Workspace Grid & Snap Elements
const gridToggle = document.getElementById('grid-toggle');
const snapToggle = document.getElementById('snap-toggle');
const centerLinesToggle = document.getElementById('center-lines-toggle');
const gridSizeSlider = document.getElementById('grid-size-slider');
const gridSizeInput = document.getElementById('grid-size-input');

// Search Tools
const voiceBtn = document.getElementById('voice-search-btn');
const lensBtn = document.getElementById('lens-search-btn');

// Google Apps Drawer
const googleAppsBtn = document.getElementById('google-apps-btn');
const googleAppsMenu = document.getElementById('google-apps-menu');
const appsGrid = document.getElementById('apps-grid');

// Bookmarks & Drag Handles
const bookmarksList = document.getElementById('bookmarks-list'); 
const bmDragHandle = document.getElementById('bm-drag-handle'); 
const bmResizeHandle = document.getElementById('bm-resize-handle'); 
const bmWrapper = document.getElementById('bookmarks-wrapper');

// Modal Elements
const shortcutModal = document.getElementById('shortcut-modal');
const shortcutTitle = document.getElementById('shortcut-modal-title');
const shortcutNameInput = document.getElementById('shortcut-name-input');
const shortcutUrlInput = document.getElementById('shortcut-url-input');
const shortcutCancelBtn = document.getElementById('shortcut-cancel-btn');
const shortcutSaveBtn = document.getElementById('shortcut-save-btn');

// Glow Elements
const glowToggle = document.getElementById('glow-toggle');
const globalGlowToggle = document.getElementById('global-glow-toggle');
const glowSlider = document.getElementById('glow-slider');
const glowInput = document.getElementById('glow-input');

// Transparency Elements
const transparencySlider = document.getElementById('transparency-slider');
const transparencyInput = document.getElementById('transparency-input');

// Color Pickers & Hex Inputs
const colorBg = document.getElementById('color-bg');
const hexBg = document.getElementById('hex-bg');
const colorWidget = document.getElementById('color-widget');
const hexWidget = document.getElementById('hex-widget');
const colorAccent = document.getElementById('color-accent');
const hexAccent = document.getElementById('hex-accent');

// Import / Export Elements
const exportBtn = document.getElementById('export-btn');
const importBtn = document.getElementById('import-btn');
const importFileInput = document.getElementById('import-file-input');

// Wallpaper Elements
const wpFileInput = document.getElementById('wp-file-input');
const uploadWpBtn = document.getElementById('upload-wp-btn');
const removeWpBtn = document.getElementById('remove-wp-btn');
const dimmerSlider = document.getElementById('dimmer-slider');
const dimmerInput = document.getElementById('dimmer-input');
const wpLayer = document.getElementById('wallpaper-layer');

// --- Global Preferences Store (Powered by chrome.storage.local) ---
let prefs = {};
let customShortcuts = [];
let appDrawerShortcuts = [];

function setPref(key, value) {
    prefs[key] = value;
    if (typeof chrome !== 'undefined' && chrome.storage) {
        chrome.storage.local.set({ [key]: value });
    }
}

// RESTORED ICON MAP
const menuBtnIconMap = {
    'pen': '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
    'gear': '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.43-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg>',
    'sliders': '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z"/></svg>',
    'palette': '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S12.67 5 13.5 5s1.5.67 1.5 1.5S14.33 8 13.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S15.67 9 16.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>'
};

// --- TOP 5 SEARCH ENGINES MAP ---
const searchEngines = {
    google: {
        name: 'Google',
        action: 'https://www.google.com/search',
        icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.96.96 6.747 2.64l2.32-2.32C19.013 1.547 16.027 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>'
    },
    duckduckgo: {
        name: 'DuckDuckGo',
        action: 'https://duckduckgo.com/',
        icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.2 15.5c-2.8 0-4.5-1.8-4.5-4.2 0-1.8 1.1-3.2 2.6-3.8-.4-.6-.6-1.3-.6-2 0-1.7 1.3-3 3-3s3 1.3 3 3c0 .7-.2 1.4-.6 2 1.5.6 2.6 2 2.6 3.8 0 2.4-1.7 4.2-4.5 4.2z"/></svg>'
    },
    brave: {
        name: 'Brave',
        action: 'https://search.brave.com/search',
        icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-5.45 9-12V7l-9-5zm0 4.18l5 2.78v4.14c0 3.12-2.15 6.04-5 6.84-2.85-.8-5-3.72-5-6.84V8.96l5-2.78z"/></svg>'
    },
    bing: {
        name: 'Bing',
        action: 'https://www.bing.com/search',
        icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M5 3v16.5l4 2.5 8-4.5V11l-5.5 3-2.5-1.5V5.5L5 3z"/></svg>'
    },
    ecosia: {
        name: 'Ecosia',
        action: 'https://www.ecosia.org/search',
        icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm4-5c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>'
    }
};

// --- INDEXED DB WALLPAPER ENGINE ---
const dbName = "NewTabWorkspaceDB"; const storeName = "wallpapers";
function openDB() { return new Promise((resolve, reject) => { const request = indexedDB.open(dbName, 1); request.onupgradeneeded = (e) => { e.target.result.createObjectStore(storeName); }; request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); }); }
async function saveWallpaperDB(base64Data) { const db = await openDB(); const tx = db.transaction(storeName, "readwrite"); tx.objectStore(storeName).put(base64Data, "bgImage"); return new Promise(resolve => tx.oncomplete = resolve); }
async function loadWallpaperDB() { const db = await openDB(); return new Promise((resolve, reject) => { const tx = db.transaction(storeName, "readonly"); const request = tx.objectStore(storeName).get("bgImage"); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); }); }
async function removeWallpaperDB() { const db = await openDB(); const tx = db.transaction(storeName, "readwrite"); tx.objectStore(storeName).delete("bgImage"); return new Promise(resolve => tx.oncomplete = resolve); }

function applyWallpaper(dataUrl) {
    if(wpLayer) wpLayer.style.backgroundImage = `url(${dataUrl})`; 
    if(removeWpBtn) removeWpBtn.classList.remove('hidden'); 
    if(uploadWpBtn) uploadWpBtn.classList.add('hidden');
    requestAnimationFrame(() => { requestAnimationFrame(() => { if(wpLayer) wpLayer.classList.add('loaded'); }); });
}

// --- BOOT SEQUENCE ---
function startExtension() {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(null, (data) => {
            prefs = data || {};
            bootWorkspace();
        });
    } else {
        prefs = {};
        bootWorkspace();
    }
}

function bootWorkspace() {
    const initialTheme = prefs.savedTheme || 'theme-corporate-dark';
    document.body.classList.add(initialTheme);
    
    if (prefs.customPalette) {
        try {
            const p = JSON.parse(prefs.customPalette);
            document.body.style.setProperty('--bg-color', p.bg); 
            document.body.style.setProperty('--widget-bg', p.widgetBg); 
            document.body.style.setProperty('--accent-color', p.accent); 
            document.body.style.setProperty('--border-color', p.accent);
        } catch(e) {}
    }

    try { customShortcuts = prefs.customShortcuts ? JSON.parse(prefs.customShortcuts) : [{ title: "YouTube", url: "https://www.youtube.com" }, { title: "GitHub", url: "https://github.com" }]; } catch(e) { customShortcuts = []; }
    try { appDrawerShortcuts = prefs.appDrawerShortcuts ? JSON.parse(prefs.appDrawerShortcuts) : [{ title: "Search", url: "https://www.google.com" }, { title: "Maps", url: "https://maps.google.com" }, { title: "YouTube", url: "https://www.youtube.com" }, { title: "Gmail", url: "https://mail.google.com" }, { title: "Drive", url: "https://drive.google.com" }, { title: "Calendar", url: "https://calendar.google.com" }]; } catch(e) { appDrawerShortcuts = []; }

    try {
        initApp();
    } catch (err) {
        console.error("Initialization error:", err);
    }
    
    if (localStorage.getItem('hasWallpaper') === '1') {
        loadWallpaperDB().then(wpData => { 
            if (wpData) applyWallpaper(wpData); 
        }).catch(e => console.error(e)).finally(() => {
            document.documentElement.classList.add('fade-in');
            setTimeout(() => {
                document.documentElement.classList.remove('wallpaper-boot', 'fade-in');
            }, 850);
        });
    } else {
        setTimeout(() => {
            document.documentElement.classList.remove('instant-boot');
        }, 50);
    }
}

startExtension();


// --- INITIALIZATION FUNCTION ---
function initApp() {

    // --- 1. SETTINGS & BASIC UI ---
    settingsBtn.addEventListener('click', () => settingsPanel.classList.remove('hidden'));
    closeSettingsBtn.addEventListener('click', () => settingsPanel.classList.add('hidden'));

    function applyMenuBtnStyle(style) {
        settingsBtn.innerHTML = menuBtnIconMap[style] || menuBtnIconMap['pen'];
        menuBtnStyles.forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.querySelector(`#menu-btn-styles .shape-btn[data-style="${style}"]`); 
        if (activeBtn) activeBtn.classList.add('active');
        setPref('menuBtnStyle', style);
    }
    menuBtnStyles.forEach(btn => { btn.addEventListener('click', (e) => { applyMenuBtnStyle(e.currentTarget.dataset.style); }); });
    applyMenuBtnStyle(prefs.menuBtnStyle || 'pen');

    // --- 2. SEARCH ENGINE LOGIC ---
    function applySearchEngine(key) {
        const engine = searchEngines[key] || searchEngines.google;
        searchForm.action = engine.action;
        searchEngineIcon.innerHTML = engine.icon;
        searchInput.placeholder = "Search"; 
        if (engineSelect) engineSelect.value = key;
        setPref('searchEngine', key);
    }
    if (engineSelect) {
        engineSelect.addEventListener('change', (e) => applySearchEngine(e.target.value));
    }
    applySearchEngine(prefs.searchEngine || 'google');

    // --- 3. SHORTCUTS & APP DRAWER ---
    function saveShortcuts() { setPref('customShortcuts', JSON.stringify(customShortcuts)); }
    function saveAppDrawer() { setPref('appDrawerShortcuts', JSON.stringify(appDrawerShortcuts)); }

    // Improved Favicon Fetcher with Online Fallback option
    function getFaviconUrl(urlStr, preferOnline = false) {
        try {
            const domain = new URL(urlStr).hostname;
            if (preferOnline) {
                return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
            }
            const url = new URL(chrome.runtime.getURL("/_favicon/"));
            url.searchParams.set("pageUrl", urlStr);
            url.searchParams.set("size", "128");
            return url.toString();
        } catch(e) {
            try {
                const domain = new URL(urlStr).hostname;
                return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
            } catch(err) {
                return '';
            }
        }
    }

    function renderShortcuts() {
        shortcutsGrid.innerHTML = '';
        customShortcuts.forEach((sc, index) => {
            const a = document.createElement('a'); a.href = sc.url; a.className = 'shortcut-item';
            const iconDiv = document.createElement('div'); iconDiv.className = 'shortcut-icon';
            const img = document.createElement('img'); img.src = getFaviconUrl(sc.url);
            const title = document.createElement('div'); title.className = 'shortcut-title'; title.textContent = sc.title;
            const optsBtn = document.createElement('button'); optsBtn.className = 'shortcut-opts'; optsBtn.innerHTML = '⋮';
            const menu = document.createElement('div'); menu.className = 'shortcut-menu hidden'; menu.innerHTML = `<button class="edit-btn">Edit shortcut</button><button class="remove-btn">Remove</button>`;
            optsBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); document.querySelectorAll('.shortcut-menu').forEach(m => { if (m !== menu) m.classList.add('hidden'); }); menu.classList.toggle('hidden'); });
            menu.querySelector('.edit-btn').addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); menu.classList.add('hidden'); openShortcutModal(index, 'main'); });
            menu.querySelector('.remove-btn').addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); customShortcuts.splice(index, 1); saveShortcuts(); renderShortcuts(); });
            iconDiv.appendChild(img); a.appendChild(iconDiv); a.appendChild(title); a.appendChild(optsBtn); a.appendChild(menu); shortcutsGrid.appendChild(a);
        });
        const addBtn = document.createElement('div'); addBtn.className = 'shortcut-item add-shortcut';
        const addIconDiv = document.createElement('div'); addIconDiv.className = 'shortcut-icon add-shortcut-btn'; addIconDiv.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z"/></svg>`;
        const addTitle = document.createElement('div'); addTitle.className = 'shortcut-title'; addTitle.textContent = 'Add shortcut';
        addBtn.appendChild(addIconDiv); addBtn.appendChild(addTitle); addBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openShortcutModal(-1, 'main'); }); shortcutsGrid.appendChild(addBtn);
    }

    function renderAppDrawer() {
        appsGrid.innerHTML = '';
        appDrawerShortcuts.forEach((app, index) => {
            const a = document.createElement('a'); a.href = app.url; a.className = 'app-item';
            const img = document.createElement('img'); 
            // Use Google S2 online API for App Drawer so Google Apps (Drive, Calendar, etc.) always load official crisp icons
            img.src = getFaviconUrl(app.url, true);
            const title = document.createElement('span'); title.textContent = app.title;
            const optsBtn = document.createElement('button'); optsBtn.className = 'shortcut-opts'; optsBtn.innerHTML = '⋮';
            const menu = document.createElement('div'); menu.className = 'shortcut-menu hidden'; menu.innerHTML = `<button class="edit-btn">Edit</button><button class="remove-btn">Remove</button>`;
            optsBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); document.querySelectorAll('.shortcut-menu').forEach(m => { if (m !== menu) m.classList.add('hidden'); }); menu.classList.toggle('hidden'); });
            menu.querySelector('.edit-btn').addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); menu.classList.add('hidden'); openShortcutModal(index, 'drawer'); });
            menu.querySelector('.remove-btn').addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); appDrawerShortcuts.splice(index, 1); saveAppDrawer(); renderAppDrawer(); });
            a.appendChild(img); a.appendChild(title); a.appendChild(optsBtn); a.appendChild(menu); appsGrid.appendChild(a);
        });
        const addAppBtn = document.createElement('a'); addAppBtn.href = '#'; addAppBtn.className = 'app-add-btn'; addAppBtn.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z"/></svg><span>Add App</span>`;
        addAppBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openShortcutModal(-1, 'drawer'); }); appsGrid.appendChild(addAppBtn);
    }
    
    renderShortcuts();
    renderAppDrawer();

    let currentEditingIndex = -1; let currentEditingType = 'main'; 
    function openShortcutModal(index, type) {
        currentEditingIndex = index; currentEditingType = type;
        const targetArray = type === 'main' ? customShortcuts : appDrawerShortcuts;
        if (index === -1) { shortcutTitle.textContent = type === 'main' ? "Add Shortcut" : "Add App"; shortcutNameInput.value = ''; shortcutUrlInput.value = ''; } 
        else { shortcutTitle.textContent = type === 'main' ? "Edit Shortcut" : "Edit App"; shortcutNameInput.value = targetArray[index].title; shortcutUrlInput.value = targetArray[index].url; }
        shortcutModal.classList.remove('hidden'); shortcutNameInput.focus();
    }
    function closeShortcutModal() { shortcutModal.classList.add('hidden'); currentEditingIndex = -1; }
    shortcutCancelBtn.addEventListener('click', closeShortcutModal);
    shortcutModal.addEventListener('click', (e) => { if (e.target === shortcutModal) closeShortcutModal(); });

    shortcutSaveBtn.addEventListener('click', () => {
        let name = shortcutNameInput.value.trim(); let url = shortcutUrlInput.value.trim();
        if (!name || !url) return;
        if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
        const targetArray = currentEditingType === 'main' ? customShortcuts : appDrawerShortcuts;
        if (currentEditingIndex === -1) { targetArray.push({ title: name, url: url }); } else { targetArray[currentEditingIndex] = { title: name, url: url }; }
        if (currentEditingType === 'main') { saveShortcuts(); renderShortcuts(); } else { saveAppDrawer(); renderAppDrawer(); }
        closeShortcutModal();
    });

    // --- 4. CLOCK LOGIC ---
    let currentClockStyle = prefs.clockStyle || 'minimal';
    function applyClockStyle(style) {
        document.body.classList.remove('clock-style-minimal', 'clock-style-stacked', 'clock-style-terminal', 'clock-style-calendar');
        document.body.classList.add('clock-style-' + style);
        currentClockStyle = style; setPref('clockStyle', style);
        clockStyleButtons.forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.querySelector(`#clock-style-buttons .shape-btn[data-style="${style}"]`);
        if (activeBtn) activeBtn.classList.add('active');
        updateClock(); 
    }
    clockStyleButtons.forEach(btn => { btn.addEventListener('click', (e) => applyClockStyle(e.currentTarget.dataset.style)); });

    function updateClock() {
        const now = new Date();
        let hours = now.getHours(); let minutes = now.getMinutes(); let seconds = now.getSeconds();
        const is24h = clockFormatToggle.checked;
        let ampm = '';
        if (!is24h) { ampm = hours >= 12 ? ' PM' : ' AM'; hours = hours % 12; hours = hours ? hours : 12; } else { hours = hours < 10 ? '0' + hours : hours; }
        minutes = minutes < 10 ? '0' + minutes : minutes; seconds = seconds < 10 ? '0' + seconds : seconds;
        const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
        const dateStr = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
        if (currentClockStyle === 'stacked') { clockDisplay.innerHTML = `<div>${hours}</div><div>${minutes}</div>`; } 
        else if (currentClockStyle === 'terminal') { clockDisplay.textContent = `[ ${hours} : ${minutes} : ${seconds}${ampm} ]`; } 
        else if (currentClockStyle === 'calendar') { clockDisplay.innerHTML = `<div class="clock-time">${hours}:${minutes}${ampm}</div><div class="clock-date">${dateStr}</div>`; } 
        else { clockDisplay.textContent = `${hours}:${minutes}${ampm}`; }
    }
    setInterval(updateClock, 1000);

    clockToggle.addEventListener('change', (e) => { setPref('clockEnabled', e.target.checked); clockWrapper.style.display = e.target.checked ? 'flex' : 'none'; });
    clockFormatToggle.addEventListener('change', (e) => { setPref('clock24h', e.target.checked); updateClock(); });

    function updateClockScaleVisually(val) { document.body.style.setProperty('--clock-scale', val); }
    clockScaleSlider.addEventListener('input', (e) => { clockScaleInput.value = e.target.value; updateClockScaleVisually(e.target.value); });
    clockScaleInput.addEventListener('input', (e) => { clockScaleSlider.value = e.target.value; updateClockScaleVisually(e.target.value); });
    clockScaleSlider.addEventListener('change', (e) => setPref('clockScale', e.target.value));
    clockScaleInput.addEventListener('change', (e) => setPref('clockScale', e.target.value));

    function updateClockTransVisually(val) { document.body.style.setProperty('--clock-transparency', `${val}%`); }
    clockTransparencySlider.addEventListener('input', (e) => { clockTransparencyInput.value = e.target.value; updateClockTransVisually(e.target.value); });
    clockTransparencyInput.addEventListener('input', (e) => { clockTransparencySlider.value = e.target.value; updateClockTransVisually(e.target.value); });
    clockTransparencySlider.addEventListener('change', (e) => setPref('clockTransparency', e.target.value));
    clockTransparencyInput.addEventListener('change', (e) => setPref('clockTransparency', e.target.value));

    clockToggle.checked = prefs.clockEnabled !== false && prefs.clockEnabled !== 'false';
    clockWrapper.style.display = clockToggle.checked ? 'flex' : 'none';
    clockFormatToggle.checked = prefs.clock24h !== false && prefs.clock24h !== 'false';
    if (prefs.clockScale !== undefined) { clockScaleSlider.value = prefs.clockScale; clockScaleInput.value = prefs.clockScale; updateClockScaleVisually(prefs.clockScale); }
    if (prefs.clockTransparency !== undefined) { clockTransparencySlider.value = prefs.clockTransparency; clockTransparencyInput.value = prefs.clockTransparency; updateClockTransVisually(prefs.clockTransparency); }
    
    applyClockStyle(currentClockStyle); 
    updateClock();

    // --- 5. THEME & PALETTE LOGIC ---
    function syncBgToLocal() {
        setTimeout(() => {
            const styles = getComputedStyle(document.body);
            let bgHex = rgbToHex(styles.getPropertyValue('--bg-color').trim());
            localStorage.setItem('savedBgColor', bgHex);
        }, 50);
    }

    function setTheme(themeName) {
        document.body.style.removeProperty('--bg-color'); 
        document.body.style.removeProperty('--widget-bg'); 
        document.body.style.removeProperty('--accent-color'); 
        document.body.style.removeProperty('--border-color');
        if (typeof chrome !== 'undefined' && chrome.storage) chrome.storage.local.remove('customPalette');
        
        document.body.classList.remove('theme-corporate-dark', 'theme-corporate-light', 'theme-terminal', 'theme-editorial', 'theme-brutalist', 'theme-airy');
        document.body.classList.add(themeName);
        setPref('savedTheme', themeName);
        
        themeButtons.forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.querySelector(`.theme-btn[data-theme="${themeName}"]`); 
        if (activeBtn) activeBtn.classList.add('active');
        
        setTimeout(syncPickersToTheme, 50);
        syncBgToLocal();
    }
    themeButtons.forEach(btn => { btn.addEventListener('click', (e) => { setTheme(e.currentTarget.dataset.theme); }); });
    
    const activeThemeBtn = document.querySelector(`.theme-btn[data-theme="${prefs.savedTheme || 'theme-corporate-dark'}"]`);
    if (activeThemeBtn) activeThemeBtn.classList.add('active');

    function updatePalette() {
        const bg = colorBg.value; const widgetBg = colorWidget.value; const accent = colorAccent.value;
        document.body.style.setProperty('--bg-color', bg); 
        document.body.style.setProperty('--widget-bg', widgetBg); 
        document.body.style.setProperty('--accent-color', accent); 
        document.body.style.setProperty('--border-color', accent); 
        themeButtons.forEach(btn => btn.classList.remove('active'));
        const palette = { bg, widgetBg, accent }; setPref('customPalette', JSON.stringify(palette));
        syncBgToLocal();
    }
    colorBg.addEventListener('input', (e) => { hexBg.value = e.target.value; updatePalette(); });
    colorWidget.addEventListener('input', (e) => { hexWidget.value = e.target.value; updatePalette(); });
    colorAccent.addEventListener('input', (e) => { hexAccent.value = e.target.value; updatePalette(); });

    function isValidHex(hex) { return /^#([0-9A-F]{3}){1,2}$/i.test(hex); }
    [ [hexBg, colorBg], [hexWidget, colorWidget], [hexAccent, colorAccent] ].forEach(([hexIn, colIn]) => {
        hexIn.addEventListener('input', (e) => {
            let val = e.target.value.trim(); if (!val.startsWith('#')) val = '#' + val; e.target.value = val;
            if (isValidHex(val)) { colIn.value = val.length === 4 ? '#' + val[1]+val[1] + val[2]+val[2] + val[3]+val[3] : val; updatePalette(); }
        });
        hexIn.addEventListener('blur', (e) => { if(isValidHex(e.target.value)) { e.target.value = colIn.value; } else { e.target.value = colIn.value; } });
    });

    paletteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            colorBg.value = e.currentTarget.dataset.bg; hexBg.value = e.currentTarget.dataset.bg;
            colorWidget.value = e.currentTarget.dataset.widget; hexWidget.value = e.currentTarget.dataset.widget;
            colorAccent.value = e.currentTarget.dataset.accent; hexAccent.value = e.currentTarget.dataset.accent;
            updatePalette();
        });
    });

    function rgbToHex(rgb) { if (!rgb || typeof rgb !== 'string') return '#000000'; if (rgb.startsWith('#')) return rgb; let match = rgb.match(/\d+/g); if (!match) return '#000000'; return "#" + match.map(x => { const hex = parseInt(x).toString(16); return hex.length === 1 ? "0" + hex : hex; }).join(""); }
    function syncPickersToTheme() {
        const styles = getComputedStyle(document.body);
        colorBg.value = rgbToHex(styles.getPropertyValue('--bg-color').trim()); hexBg.value = colorBg.value;
        colorWidget.value = rgbToHex(styles.getPropertyValue('--widget-bg').trim()); hexWidget.value = colorWidget.value;
        colorAccent.value = rgbToHex(styles.getPropertyValue('--accent-color').trim()); hexAccent.value = colorAccent.value;
        if (!localStorage.getItem('savedBgColor')) syncBgToLocal();
    }

    if (prefs.customPalette) {
        try {
            const p = JSON.parse(prefs.customPalette);
            colorBg.value = p.bg; hexBg.value = p.bg; colorWidget.value = p.widgetBg; hexWidget.value = p.widgetBg; colorAccent.value = p.accent; hexAccent.value = p.accent;
        } catch(e) { setTimeout(syncPickersToTheme, 50); }
    } else { setTimeout(syncPickersToTheme, 50); }


    // --- 6. GRID & WORKSPACE SETUP ---
    let showGridEnabled = prefs.showGrid === true || prefs.showGrid === 'true';
    let snapGridEnabled = prefs.snapGrid === true || prefs.snapGrid === 'true';
    let centerLinesEnabled = prefs.centerLines === true || prefs.centerLines === 'true';

    // --- BOOKMARKS BAR TOGGLE LOGIC ---
    let bookmarksEnabled = prefs.bookmarksEnabled === true || prefs.bookmarksEnabled === 'true';
    if (bookmarksToggle) bookmarksToggle.checked = bookmarksEnabled;
    if (bookmarksBar) bookmarksBar.style.display = bookmarksEnabled ? 'flex' : 'none';

    if (bookmarksToggle) {
        bookmarksToggle.addEventListener('change', (e) => {
            bookmarksEnabled = e.target.checked;
            setPref('bookmarksEnabled', bookmarksEnabled);
            if (bookmarksBar) bookmarksBar.style.display = bookmarksEnabled ? 'flex' : 'none';
        });
    }

    if (showGridEnabled && gridToggle) { gridToggle.checked = true; document.body.classList.add('show-grid'); }
    if (snapGridEnabled && snapToggle) snapToggle.checked = true;
    if (centerLinesEnabled && centerLinesToggle) { centerLinesToggle.checked = true; document.body.classList.add('highlight-center'); }

    if (gridToggle) gridToggle.addEventListener('change', (e) => { showGridEnabled = e.target.checked; if (showGridEnabled) document.body.classList.add('show-grid'); else document.body.classList.remove('show-grid'); setPref('showGrid', showGridEnabled); });
    if (snapToggle) snapToggle.addEventListener('change', (e) => { snapGridEnabled = e.target.checked; setPref('snapGrid', snapGridEnabled); });
    if (centerLinesToggle) centerLinesToggle.addEventListener('change', (e) => { centerLinesEnabled = e.target.checked; if (centerLinesEnabled) document.body.classList.add('highlight-center'); else document.body.classList.remove('highlight-center'); setPref('centerLines', centerLinesEnabled); });

    function updateGridSizeVisually(val) { 
        let parsedGrid = Math.max(10, Math.min(100, parseInt(val, 10) || 50)); 
        document.body.style.setProperty('--grid-size', `${parsedGrid}px`); 
    }
    if (gridSizeSlider) gridSizeSlider.addEventListener('input', (e) => { gridSizeInput.value = e.target.value; updateGridSizeVisually(e.target.value); });
    if (gridSizeInput) gridSizeInput.addEventListener('input', (e) => { gridSizeSlider.value = e.target.value; updateGridSizeVisually(e.target.value); });
    if (gridSizeSlider) gridSizeSlider.addEventListener('change', (e) => setPref('gridSize', e.target.value));
    if (gridSizeInput) gridSizeInput.addEventListener('change', (e) => setPref('gridSize', e.target.value));
    
    if (prefs.gridSize) {
        if (gridSizeSlider) gridSizeSlider.value = prefs.gridSize;
        if (gridSizeInput) gridSizeInput.value = prefs.gridSize;
        updateGridSizeVisually(prefs.gridSize);
    }


    // --- 7. LOAD POSITIONS & DIMENSIONS ---
    if (prefs.widgetWidth) widget.style.width = prefs.widgetWidth;
    if (prefs.widgetHeight) widget.style.height = prefs.widgetHeight;
    if (prefs.widgetTop) { 
        widget.style.top = prefs.widgetTop; 
        widget.style.left = prefs.widgetLeft; 
        widget.style.transform = 'translate(-50%, -50%)'; 
    }
    
    if (prefs.scWidth) shortcutsWrapper.style.width = prefs.scWidth;
    if (prefs.scHeight) shortcutsWrapper.style.height = prefs.scHeight;
    if (prefs.scTop) { 
        shortcutsWrapper.style.top = prefs.scTop; 
        shortcutsWrapper.style.left = prefs.scLeft; 
        shortcutsWrapper.style.transform = 'translateX(-50%)'; 
    }
    
    if (prefs.clockWidth) clockWrapper.style.width = prefs.clockWidth;
    if (prefs.clockHeight) clockWrapper.style.height = prefs.clockHeight;
    if (prefs.clockTop) { 
        clockWrapper.style.top = prefs.clockTop; 
        clockWrapper.style.left = prefs.clockLeft; 
        clockWrapper.style.transform = 'translate(-50%, -100%)'; 
    }


    // --- 8. SHAPE, ALIGNMENT, TRANSPARENCY & GLOW ---
    let currentShape = prefs.savedShape || 'pill';
    const shapeValues = { 'sharp': '0px', 'soft': '12px', 'pill': '999px', 'chat': '24px 24px 24px 0px', 'circle': '999px' };
    
    const measureSpan = document.createElement('span'); 
    measureSpan.style.visibility = 'hidden'; 
    measureSpan.style.position = 'absolute'; 
    measureSpan.style.whiteSpace = 'pre'; 
    document.body.appendChild(measureSpan);
    
    function updateCircleWidth() {
        if (currentShape !== 'circle') return;
        
        const inputStyles = getComputedStyle(searchInput); 
        measureSpan.style.font = inputStyles.font; 
        measureSpan.style.fontSize = inputStyles.fontSize; 
        measureSpan.style.letterSpacing = inputStyles.letterSpacing;
        measureSpan.textContent = searchInput.value || searchInput.placeholder;
        
        let requiredWidth = measureSpan.offsetWidth + 80; 
        let baseDiameter = parseFloat(widget.style.height) || 150;
        
        let newWidth = Math.max(baseDiameter, requiredWidth); 
        newWidth = Math.min(newWidth, Math.min(800, window.innerWidth - 60)); 
        
        widget.style.width = `${newWidth}px`;
    }
    searchInput.addEventListener('input', updateCircleWidth);

    const widgetResizeObserver = new ResizeObserver(() => {
        if (currentShape === 'circle') {
            let currentHeight = widget.style.height;
            if (currentHeight) {
                widget.style.minWidth = currentHeight; 
            }
            updateCircleWidth();
        }
    });
    widgetResizeObserver.observe(widget);

    function applyShape(shape) {
        let oldShape = currentShape; 
        currentShape = shape;
        
        widget.style.setProperty('--widget-radius', shapeValues[shape] || '999px');
        shapeButtons.forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.querySelector(`.shape-btn[data-shape="${shape}"]`); 
        if (activeBtn) activeBtn.classList.add('active');
        
        if (shape === 'circle') {
            widget.classList.add('is-circle');
            let h = widget.style.height || '150px';
            
            if (oldShape !== 'circle' && oldShape !== shape) {
                setPref('preCircleWidth', widget.style.width || '600px'); 
                setPref('preCircleHeight', widget.style.height || '54px'); 
                widget.style.height = '150px';
                h = '150px';
                setPref('widgetHeight', '150px'); 
            }
            
            widget.style.minWidth = h; 
            updateCircleWidth();
        } else {
            widget.classList.remove('is-circle');
            widget.style.minWidth = '100px'; 
            
            if (oldShape === 'circle' && oldShape !== shape) {
                let w = prefs.preCircleWidth || '600px';
                let h = prefs.preCircleHeight || '54px';
                widget.style.width = w; 
                widget.style.height = h;
                setPref('widgetWidth', w);
                setPref('widgetHeight', h);
            }
        }
        setPref('savedShape', shape);
        
        if (!editModeToggle.checked) { 
            setPref('widgetWidth', widget.style.width); 
            setPref('widgetHeight', widget.style.height); 
        }
    }
    shapeButtons.forEach(btn => { btn.addEventListener('click', (e) => { applyShape(e.currentTarget.dataset.shape); }); });
    applyShape(currentShape);

    let currentHAlign = prefs.savedHAlign || 'center';
    function applyAlignment() {
        searchInput.style.textAlign = currentHAlign;
        if (currentHAlign === 'center') widget.classList.add('is-centered'); else widget.classList.remove('is-centered');
        alignButtons.forEach(btn => btn.classList.remove('active')); const hBtn = document.getElementById(`btn-h-${currentHAlign}`); if (hBtn) hBtn.classList.add('active');
        setPref('savedHAlign', currentHAlign);
    }
    alignButtons.forEach(btn => { btn.addEventListener('click', (e) => { currentHAlign = e.currentTarget.dataset.val; applyAlignment(); }); });
    applyAlignment();

    // ELEMENT TRANSPARENCY CONTROLS
    function updateTransVisually(val) { document.body.style.setProperty('--transparency', `${val}%`); }
    transparencySlider.addEventListener('input', (e) => { transparencyInput.value = e.target.value; updateTransVisually(e.target.value); });
    transparencyInput.addEventListener('input', (e) => { transparencySlider.value = e.target.value; updateTransVisually(e.target.value); });
    transparencySlider.addEventListener('change', (e) => setPref('widgetTransparency', e.target.value));
    transparencyInput.addEventListener('change', (e) => setPref('widgetTransparency', e.target.value));
    if (prefs.widgetTransparency !== undefined) { transparencySlider.value = prefs.widgetTransparency; transparencyInput.value = prefs.widgetTransparency; updateTransVisually(prefs.widgetTransparency); }

    function updateTopbarTransVisually(val) { document.body.style.setProperty('--topbar-transparency', `${val}%`); }
    if (topbarTransparencySlider && topbarTransparencyInput) {
        topbarTransparencySlider.addEventListener('input', (e) => { topbarTransparencyInput.value = e.target.value; updateTopbarTransVisually(e.target.value); });
        topbarTransparencyInput.addEventListener('input', (e) => { topbarTransparencySlider.value = e.target.value; updateTopbarTransVisually(e.target.value); });
        topbarTransparencySlider.addEventListener('change', (e) => setPref('topbarTransparency', e.target.value));
        topbarTransparencyInput.addEventListener('change', (e) => setPref('topbarTransparency', e.target.value));
        if (prefs.topbarTransparency !== undefined) { 
            topbarTransparencySlider.value = prefs.topbarTransparency; 
            topbarTransparencyInput.value = prefs.topbarTransparency; 
            updateTopbarTransVisually(prefs.topbarTransparency); 
        } else {
            updateTopbarTransVisually(100); 
        }
    }

    function applyGlowVisually(val) { document.body.style.setProperty('--glow-strength', `${val}px`); }
    function applyGlowToggles() {
        if (glowToggle.checked) { document.body.classList.add('glow-enabled'); } else { document.body.classList.remove('glow-enabled'); }
        if (globalGlowToggle.checked) { document.body.classList.add('global-glow-enabled'); } else { document.body.classList.remove('global-glow-enabled'); }
    }
    
    function forceGlowPreview() { if (glowToggle.checked) widget.classList.add('force-glow'); }
    function removeGlowPreview() { widget.classList.remove('force-glow'); }
    
    glowSlider.addEventListener('pointerdown', forceGlowPreview);
    glowSlider.addEventListener('pointerup', removeGlowPreview);
    glowSlider.addEventListener('pointercancel', removeGlowPreview);
    glowInput.addEventListener('focus', forceGlowPreview);
    glowInput.addEventListener('blur', removeGlowPreview);

    glowToggle.addEventListener('change', () => { applyGlowToggles(); setPref('glowEnabled', glowToggle.checked); if(glowToggle.checked){ forceGlowPreview(); setTimeout(removeGlowPreview, 800); } });
    globalGlowToggle.addEventListener('change', () => { applyGlowToggles(); setPref('globalGlowEnabled', globalGlowToggle.checked); });
    
    glowSlider.addEventListener('input', (e) => { glowInput.value = e.target.value; applyGlowVisually(e.target.value); });
    glowInput.addEventListener('input', (e) => { glowSlider.value = e.target.value; applyGlowVisually(e.target.value); });
    glowSlider.addEventListener('change', (e) => setPref('glowStrength', e.target.value));
    glowInput.addEventListener('change', (e) => setPref('glowStrength', e.target.value));
    
    glowToggle.checked = prefs.glowEnabled !== false && prefs.glowEnabled !== 'false';
    globalGlowToggle.checked = prefs.globalGlowEnabled === true || prefs.globalGlowEnabled === 'true';
    if (prefs.glowStrength !== undefined) { glowSlider.value = prefs.glowStrength; glowInput.value = prefs.glowStrength; }
    applyGlowToggles(); applyGlowVisually(glowSlider.value);


    // --- 9. DRAG & RESIZE LOGIC ---
    editModeToggle.addEventListener('change', (e) => {
        if (e.target.checked) { document.body.classList.add('edit-mode'); } 
        else {
            document.body.classList.remove('edit-mode');
        }
    });

    let isDragging = false, startX, startY, initialLeft, initialTop, currentDragElement;

    function setupDrag(handle, wrapper) {
        handle.addEventListener('pointerdown', (e) => { 
            isDragging = true; 
            currentDragElement = wrapper;
            startX = e.clientX; 
            startY = e.clientY; 
            
            const style = window.getComputedStyle(wrapper);
            initialLeft = parseFloat(style.left);
            initialTop = parseFloat(style.top);
            
            document.body.style.userSelect = 'none'; 
            e.stopPropagation(); 
        });
    }

    setupDrag(dragHandle, widget);
    setupDrag(scDragHandle, shortcutsWrapper);
    setupDrag(clockDragHandle, clockWrapper);

    document.addEventListener('pointermove', (e) => {
        if (!isDragging || !currentDragElement) return;
        
        let isSnap = snapToggle && snapToggle.checked;
        let currentGridSize = parseInt(gridSizeSlider.value) || 50;

        let dx = e.clientX - startX; 
        let dy = e.clientY - startY; 
        let targetLeft = initialLeft + dx; 
        let targetTop = initialTop + dy;

        if (isSnap) {
            let screenCenterX = window.innerWidth / 2; 
            let screenCenterY = window.innerHeight / 2; 
            
            let relX = targetLeft - screenCenterX; 
            let relY = targetTop - screenCenterY; 
            
            let snappedRelX = Math.round(relX / currentGridSize) * currentGridSize; 
            let snappedRelY = Math.round(relY / currentGridSize) * currentGridSize; 
            
            targetLeft = screenCenterX + snappedRelX; 
            targetTop = screenCenterY + snappedRelY;
        }
        
        currentDragElement.style.left = `${targetLeft}px`; 
        currentDragElement.style.top = `${targetTop}px`;
    });

    function stopDragging() {
        if (isDragging && currentDragElement) { 
            isDragging = false; 
            document.body.style.userSelect = ''; 
            
            if (currentDragElement === widget) {
                setPref('widgetWidth', widget.style.width); 
                setPref('widgetHeight', widget.style.height); 
                setPref('widgetTop', widget.style.top); 
                setPref('widgetLeft', widget.style.left); 
            } else if (currentDragElement === shortcutsWrapper) {
                setPref('scWidth', shortcutsWrapper.style.width); 
                setPref('scHeight', shortcutsWrapper.style.height); 
                setPref('scTop', shortcutsWrapper.style.top); 
                setPref('scLeft', shortcutsWrapper.style.left); 
            } else if (currentDragElement === clockWrapper) {
                setPref('clockWidth', clockWrapper.style.width); 
                setPref('clockHeight', clockWrapper.style.height); 
                setPref('clockTop', clockWrapper.style.top); 
                setPref('clockLeft', clockWrapper.style.left); 
            }
            currentDragElement = null;
        }
    }
    
    document.addEventListener('pointerup', stopDragging);
    document.addEventListener('pointercancel', stopDragging);

    // --- 10. WALLPAPER BUTTONS & EXPORT/IMPORT LOGIC ---
    uploadWpBtn.addEventListener('click', () => wpFileInput.click());
    
    wpFileInput.addEventListener('change', (e) => { 
        const file = e.target.files[0]; if (!file) return; 
        const reader = new FileReader(); 
        reader.onload = (event) => { 
            const base64 = event.target.result; 
            saveWallpaperDB(base64).then(() => {
                localStorage.setItem('hasWallpaper', '1'); 
                applyWallpaper(base64); 
            }).catch(err => console.error("Wallpaper save failed", err));
        }; 
        reader.readAsDataURL(file); 
    });
    
    removeWpBtn.addEventListener('click', () => { 
        removeWallpaperDB().then(() => {
            localStorage.setItem('hasWallpaper', '0'); 
            wpLayer.classList.remove('loaded'); 
            setTimeout(() => { wpLayer.style.backgroundImage = 'none'; }, 1000); 
            removeWpBtn.classList.add('hidden'); 
            uploadWpBtn.classList.remove('hidden'); 
        }).catch(err => console.error("Wallpaper remove failed", err));
    });

    function updateDimmerVisually(val) { document.body.style.setProperty('--wallpaper-dim', (val / 100).toFixed(2)); }
    dimmerSlider.addEventListener('input', (e) => { dimmerInput.value = e.target.value; updateDimmerVisually(e.target.value); });
    dimmerInput.addEventListener('input', (e) => { dimmerSlider.value = e.target.value; updateDimmerVisually(e.target.value); });
    dimmerSlider.addEventListener('change', (e) => setPref('wallpaperDim', e.target.value));
    dimmerInput.addEventListener('change', (e) => setPref('wallpaperDim', e.target.value));
    if (prefs.wallpaperDim !== undefined) { dimmerSlider.value = prefs.wallpaperDim; dimmerInput.value = prefs.wallpaperDim; updateDimmerVisually(prefs.wallpaperDim); }

    exportBtn.addEventListener('click', async () => {
        chrome.storage.local.get(null, async (data) => {
            const config = { 
                storageData: data, 
                wallpaperData: await loadWallpaperDB() || null,
                localData: { hasWallpaper: localStorage.getItem('hasWallpaper'), savedBgColor: localStorage.getItem('savedBgColor') }
            };
            const jsonStr = JSON.stringify(config);
            const blob = new Blob([jsonStr], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const downloadAnchorNode = document.createElement('a'); downloadAnchorNode.href = url; downloadAnchorNode.download = "workspace_backup.json";
            document.body.appendChild(downloadAnchorNode); downloadAnchorNode.click(); document.body.removeChild(downloadAnchorNode); URL.revokeObjectURL(url);
        });
    });

    // --- GATEKEEPER IMPORT VALIDATION ---
    function isValidBackup(data) {
        if (!data || typeof data !== 'object') return false;
        
        const hasStorage = data.hasOwnProperty('storageData');
        const hasLocal = data.hasOwnProperty('localData');
        const hasWallpaper = data.hasOwnProperty('wallpaperData');

        if (!hasStorage && !hasLocal && !hasWallpaper) return false;

        if (hasStorage && (typeof data.storageData !== 'object' || data.storageData === null)) return false;
        if (hasLocal && (typeof data.localData !== 'object' || data.localData === null)) return false;

        return true;
    }

    importFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const config = JSON.parse(event.target.result);
                
                if (!isValidBackup(config)) {
                    alert("Invalid backup file! The data structure is corrupted or from an unknown source.");
                    return;
                }

                chrome.storage.local.clear(async () => {
                    if (config.storageData) { await new Promise(r => chrome.storage.local.set(config.storageData, r)); }
                    if (config.localData) {
                        localStorage.setItem('hasWallpaper', config.localData.hasWallpaper || '0');
                        localStorage.setItem('savedBgColor', config.localData.savedBgColor || '#000000');
                    }
                    if (config.wallpaperData !== undefined) {
                        if (config.wallpaperData === null) await removeWallpaperDB(); 
                        else await saveWallpaperDB(config.wallpaperData);
                    }
                    window.location.reload();
                });
            } catch (err) { alert("Invalid backup file! Make sure it is a valid .json file generated by this extension."); }
        };
        reader.readAsText(file);
    });
    importBtn.addEventListener('click', () => importFileInput.click());

    resetBtn.addEventListener('click', () => { 
        chrome.storage.local.clear(() => { 
            localStorage.removeItem('hasWallpaper');
            localStorage.removeItem('savedBgColor');
            window.location.reload(); 
        }); 
    });
    
    // --- Miscellaneous Extras ---
    if (voiceBtn) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition(); recognition.continuous = false; recognition.interimResults = false; let isListening = false;
            voiceBtn.addEventListener('click', () => { if (isListening) { recognition.abort(); voiceBtn.classList.remove('listening'); isListening = false; } else { voiceBtn.classList.add('listening'); recognition.start(); isListening = true; } });
            recognition.onresult = (event) => { searchInput.value = event.results[0][0].transcript; searchForm.submit(); };
            recognition.onend = () => { voiceBtn.classList.remove('listening'); isListening = false; };
            recognition.onerror = (event) => { 
                voiceBtn.classList.remove('listening'); 
                isListening = false; 
                let oldPlaceholder = searchInput.placeholder;
                searchInput.placeholder = event.error === 'not-allowed' ? "Microphone blocked..." : "Voice error...";
                setTimeout(() => searchInput.placeholder = oldPlaceholder, 3000);
            };
        } else { voiceBtn.style.display = 'none'; }
    }
    
    if (lensBtn) {
        lensBtn.addEventListener('click', () => window.open('https://lens.google.com', '_blank'));
    }
    
    if (googleAppsBtn && googleAppsMenu) { googleAppsBtn.addEventListener('click', (e) => { e.stopPropagation(); googleAppsMenu.classList.toggle('hidden'); }); }
    
    document.addEventListener('click', (e) => {
        document.querySelectorAll('.shortcut-menu').forEach(menu => menu.classList.add('hidden'));
        document.querySelectorAll('.bm-folder-menu').forEach(menu => menu.classList.add('hidden'));
        const tabGroupMenu = document.getElementById('tab-group-menu');
        const newTabGroupBtn = document.getElementById('new-tab-group-btn');
        if (tabGroupMenu && !tabGroupMenu.contains(e.target) && e.target !== newTabGroupBtn) tabGroupMenu.classList.add('hidden');
        if (googleAppsMenu && !googleAppsMenu.contains(e.target) && e.target !== googleAppsBtn) googleAppsMenu.classList.add('hidden');
    });

    // --- Bookmarks Bar Logic ---
    if (typeof chrome !== 'undefined' && chrome.bookmarks && bookmarksList) {
        let bmCurrentWidth = prefs.bmWidth || 'min';
        let bmCurrentLeft = parseInt(prefs.bmLeft || '0', 10);
        let bmDragSetupDone = false;

        function getAbsoluteMinBookmarksWidth() {
            let count = bookmarksList.querySelectorAll('.bookmark-item').length;
            let requiredMinW = count > 0 ? (count * 32) + ((count - 1) * 8) + 10 : 0;
            let handleWidths = (bmDragHandle ? bmDragHandle.offsetWidth : 20) + (bmResizeHandle ? bmResizeHandle.offsetWidth : 20);
            return requiredMinW + handleWidths;
        }

        function createFaviconImg(pageUrl, size) {
            const img = document.createElement('img'); img.className = 'bookmark-icon';
            const favUrl = new URL(chrome.runtime.getURL("/_favicon/"));
            favUrl.searchParams.set("pageUrl", pageUrl);
            favUrl.searchParams.set("size", String(size || 16));
            img.src = favUrl.toString();
            return img;
        }

        function createBookmarkLink(bm) {
            const a = document.createElement('a'); a.href = bm.url; a.className = 'bookmark-item';
            const title = document.createElement('span'); title.textContent = bm.title || bm.url;
            const removeBtn = document.createElement('button'); removeBtn.className = 'remove-bm'; removeBtn.innerHTML = '×'; removeBtn.title = 'Remove bookmark';

            removeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                chrome.bookmarks.remove(bm.id);
            });

            a.appendChild(createFaviconImg(bm.url, 16));
            a.appendChild(title);
            a.appendChild(removeBtn);
            return a;
        }

        function createBookmarkFolder(bm) {
            const wrapper = document.createElement('div'); wrapper.className = 'bookmark-item bookmark-folder-item';
            const folderIcon = document.createElement('span'); folderIcon.className = 'bookmark-folder-icon';
            folderIcon.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>';
            const title = document.createElement('span'); title.textContent = bm.title || 'Folder';
            const menu = document.createElement('div'); menu.className = 'bm-folder-menu hidden';

            wrapper.appendChild(folderIcon);
            wrapper.appendChild(title);
            wrapper.appendChild(menu);

            wrapper.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                document.querySelectorAll('.bm-folder-menu').forEach(m => { if (m !== menu) m.classList.add('hidden'); });
                const willOpen = menu.classList.contains('hidden');
                menu.classList.toggle('hidden');
                if (willOpen && !menu.dataset.loaded) {
                    chrome.bookmarks.getChildren(bm.id, (children) => {
                        menu.innerHTML = '';
                        if (!children || children.length === 0) {
                            const empty = document.createElement('div'); empty.className = 'bm-folder-empty'; empty.textContent = 'Empty folder';
                            menu.appendChild(empty);
                        } else {
                            children.forEach(child => {
                                if (child.url) {
                                    const link = document.createElement('a'); link.href = child.url; link.className = 'bm-folder-link';
                                    link.appendChild(createFaviconImg(child.url, 16));
                                    const t = document.createElement('span'); t.textContent = child.title || child.url;
                                    link.appendChild(t);
                                    menu.appendChild(link);
                                } else {
                                    const sub = document.createElement('div'); sub.className = 'bm-folder-sublabel'; sub.textContent = child.title || 'Folder';
                                    menu.appendChild(sub);
                                }
                            });
                        }
                        menu.dataset.loaded = '1';
                    });
                }
            });
            return wrapper;
        }

        function renderBookmarksList(bookmarks) {
            bookmarksList.innerHTML = '';
            bookmarks.forEach(bm => {
                bookmarksList.appendChild(bm.url ? createBookmarkLink(bm) : createBookmarkFolder(bm));
            });
            setupBmDragOnce();
        }

        function loadBookmarks() {
            chrome.bookmarks.getChildren("1", renderBookmarksList);
        }

        function setupBmDragOnce() {
            if (bmDragSetupDone || !bmWrapper) return;
            bmDragSetupDone = true;

            // Precise width calculation subtracting sibling menus
            let getBarWidth = () => {
                if (bookmarksBar.clientWidth) return bookmarksBar.clientWidth;
                
                const topBar = document.querySelector('.top-bar');
                const leftMenu = document.querySelector('.left-menu');
                const rightMenu = document.querySelector('.right-menu');
                
                if (topBar && leftMenu && rightMenu) {
                    return topBar.clientWidth - leftMenu.offsetWidth - rightMenu.offsetWidth - 40;
                }
                return window.innerWidth - 250; 
            };

            let minW = getAbsoluteMinBookmarksWidth();
            if (bmCurrentWidth === 'min') { 
                bmCurrentWidth = minW; 
            } else { 
                let widthNum = parseInt(bmCurrentWidth, 10); 
                widthNum = Math.max(minW, Math.min(widthNum, getBarWidth() - bmCurrentLeft - 20)); 
                bmCurrentWidth = widthNum; 
            }
            bmWrapper.style.width = `${bmCurrentWidth}px`;
            
            let limitRight = getBarWidth() - bmWrapper.clientWidth; 
            if (limitRight < 0) limitRight = 0; 
            if (bmCurrentLeft > limitRight) bmCurrentLeft = limitRight; 
            if (bmCurrentLeft < 0) bmCurrentLeft = 0;
            bmWrapper.style.transform = `translateX(${bmCurrentLeft}px)`;

            let isDraggingBm = false; let isResizingBm = false; let bmStartX = 0; let bmStartWidth = 0;
            
            if (bmDragHandle) { bmDragHandle.addEventListener('pointerdown', (e) => { isDraggingBm = true; bmStartX = e.clientX - bmCurrentLeft; bmDragHandle.style.cursor = 'grabbing'; document.body.style.userSelect = 'none'; e.stopPropagation(); }); }
            if (bmResizeHandle) { bmResizeHandle.addEventListener('pointerdown', (e) => { isResizingBm = true; bmStartX = e.clientX; bmStartWidth = bmWrapper.getBoundingClientRect().width; document.body.style.userSelect = 'none'; e.stopPropagation(); }); }
            
            document.addEventListener('pointermove', (e) => {
                let currentBarWidth = getBarWidth();
                
                if (isDraggingBm) { 
                    let newLeft = e.clientX - bmStartX; 
                    let limitRight2 = currentBarWidth - bmWrapper.clientWidth; 
                    if (limitRight2 < 0) limitRight2 = 0; 
                    newLeft = Math.max(0, Math.min(newLeft, limitRight2)); 
                    bmCurrentLeft = newLeft; 
                    bmWrapper.style.transform = `translateX(${bmCurrentLeft}px)`; 
                }
                
                if (isResizingBm) { 
                    let diff = e.clientX - bmStartX; 
                    let newWidth = bmStartWidth + diff; 
                    let maxW = currentBarWidth - bmCurrentLeft - 20; 
                    let minWNow = getAbsoluteMinBookmarksWidth(); 
                    newWidth = Math.max(minWNow, Math.min(newWidth, maxW)); 
                    bmCurrentWidth = newWidth; 
                    bmWrapper.style.width = `${newWidth}px`; 
                }
            });

            function stopBmDrag() {
                if (isDraggingBm) { isDraggingBm = false; if(bmDragHandle) bmDragHandle.style.cursor = 'grab'; document.body.style.userSelect = ''; setPref('bmLeft', bmCurrentLeft); }
                if (isResizingBm) { isResizingBm = false; document.body.style.userSelect = ''; setPref('bmWidth', bmCurrentWidth); }
            }
            document.addEventListener('pointerup', stopBmDrag);
            document.addEventListener('pointercancel', stopBmDrag);

            window.addEventListener('resize', () => { 
                if (bmWrapper && bookmarksBar) { 
                    let limitRight2 = getBarWidth() - bmWrapper.clientWidth; 
                    if (limitRight2 < 0) limitRight2 = 0; 
                    if (bmCurrentLeft > limitRight2) bmCurrentLeft = limitRight2; 
                    if (bmCurrentLeft < 0) bmCurrentLeft = 0; 
                    bmWrapper.style.transform = `translateX(${bmCurrentLeft}px)`; 
                } 
            });
        }

        loadBookmarks();

        chrome.bookmarks.onCreated.addListener(loadBookmarks);
        chrome.bookmarks.onRemoved.addListener(loadBookmarks);
        chrome.bookmarks.onChanged.addListener(loadBookmarks);
        chrome.bookmarks.onMoved.addListener(loadBookmarks);
        if (chrome.bookmarks.onChildrenReordered) chrome.bookmarks.onChildrenReordered.addListener(loadBookmarks);
    }
    
    // Tab Groups code
    const newTabGroupBtn = document.getElementById('new-tab-group-btn');
    const tabGroupMenu = document.getElementById('tab-group-menu');
    if (typeof chrome !== 'undefined' && newTabGroupBtn && tabGroupMenu) {
        let activeGroupId = null;
        const tgColors = document.querySelectorAll('.tg-color'); const tgNameInput = document.getElementById('tg-name-input'); const tgNewTabAction = document.getElementById('tg-new-tab-action'); const tgMoveWindowAction = document.getElementById('tg-move-window-action'); const tgCloseAction = document.getElementById('tg-close-action'); const tgUngroupAction = document.getElementById('tg-ungroup-action'); const tgDeleteAction = document.getElementById('tg-delete-action');
        const openMenuWithGroup = (groupId) => { activeGroupId = groupId; tabGroupMenu.classList.remove('hidden'); if (chrome.tabGroups && chrome.tabGroups.get) { chrome.tabGroups.get(groupId, (group) => { tgNameInput.value = group.title || ''; tgColors.forEach(c => c.classList.remove('active')); const colorBtn = document.querySelector(`.tg-color[data-color="${group.color}"]`); if (colorBtn) colorBtn.classList.add('active'); }); } };
        newTabGroupBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!tabGroupMenu.classList.contains('hidden')) { tabGroupMenu.classList.add('hidden'); activeGroupId = null; return; }
            if (chrome.tabs && chrome.tabs.query) {
                chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
                    const currentTab = tabs[0];
                    if (currentTab.groupId !== chrome.tabGroups.TAB_GROUP_ID_NONE) { openMenuWithGroup(currentTab.groupId); } 
                    else { chrome.tabs.group({tabIds: currentTab.id}, (groupId) => { chrome.tabGroups.update(groupId, {title: "New Group", color: "grey"}, () => { openMenuWithGroup(groupId); }); }); }
                });
            }
        });
        tgNameInput.addEventListener('input', (e) => { if (activeGroupId && chrome.tabGroups) chrome.tabGroups.update(activeGroupId, {title: e.target.value}); });
        tgColors.forEach(colorBtn => { colorBtn.addEventListener('click', () => { tgColors.forEach(c => c.classList.remove('active')); colorBtn.classList.add('active'); if (activeGroupId && chrome.tabGroups) chrome.tabGroups.update(activeGroupId, {color: colorBtn.dataset.color}); }); });
        if (tgNewTabAction) tgNewTabAction.addEventListener('click', () => { if (activeGroupId) { chrome.tabs.create({}, (tab) => { chrome.tabs.group({tabIds: tab.id, groupId: activeGroupId}); tabGroupMenu.classList.add('hidden'); }); } });
        if (tgMoveWindowAction) tgMoveWindowAction.addEventListener('click', () => { if (activeGroupId && chrome.windows) { chrome.windows.create({focused: true}, (win) => { chrome.tabGroups.move(activeGroupId, {windowId: win.id, index: -1}); tabGroupMenu.classList.add('hidden'); activeGroupId = null; }); } });
        if (tgCloseAction || tgDeleteAction) { const closeFunc = () => { if (activeGroupId) { chrome.tabs.query({groupId: activeGroupId}, (tabs) => { chrome.tabs.remove(tabs.map(t => t.id)); tabGroupMenu.classList.add('hidden'); activeGroupId = null; }); } }; if (tgCloseAction) tgCloseAction.addEventListener('click', closeFunc); if (tgDeleteAction) tgDeleteAction.addEventListener('click', closeFunc); }
        if (tgUngroupAction) tgUngroupAction.addEventListener('click', () => { if (activeGroupId) { chrome.tabs.query({groupId: activeGroupId}, (tabs) => { chrome.tabs.ungroup(tabs.map(t => t.id)); tabGroupMenu.classList.add('hidden'); activeGroupId = null; }); } });
        document.addEventListener('keydown', (e) => {
            if (e.altKey && e.shiftKey) {
                if (e.key === 'p' || e.key === 'P') { e.preventDefault(); if (chrome.tabs && chrome.tabs.group) { chrome.tabs.query({active: true, currentWindow: true}, (tabs) => { chrome.tabs.group({tabIds: tabs[0].id}, (groupId) => { chrome.tabGroups.update(groupId, {title: "New Group", color: "grey"}); }); }); } }
                if (e.key === 'w' || e.key === 'W') { e.preventDefault(); if (chrome.tabs) { chrome.tabs.query({active: true, currentWindow: true}, (tabs) => { const currentTab = tabs[0]; if (currentTab.groupId !== chrome.tabGroups.TAB_GROUP_ID_NONE) { chrome.tabs.query({groupId: currentTab.groupId}, (groupTabs) => { chrome.tabs.remove(groupTabs.map(t => t.id)); }); } }); } }
            }
        });
    }

    // --- 11. ONBOARDING & TOP SITES IMPORT LOGIC ---
    const welcomeBanner = document.getElementById('welcome-banner');
    const welcomeYes = document.getElementById('welcome-yes');
    const welcomeNo = document.getElementById('welcome-no');
    const importTopSitesBtn = document.getElementById('import-topsites-btn');

    function importChromeTopSites() {
        if (typeof chrome !== 'undefined' && chrome.topSites && chrome.topSites.get) {
            chrome.topSites.get((sites) => {
                if (sites && sites.length > 0) {
                    customShortcuts = sites.slice(0, 6).map(site => ({ title: site.title, url: site.url }));
                    saveShortcuts();
                    renderShortcuts();
                }
            });
        } else {
            alert("Chrome Top Sites permission is missing or unavailable.");
        }
    }

    const onboardingStatus = localStorage.getItem('onboardingComplete');
    
    if (!onboardingStatus && welcomeBanner) {
        setTimeout(() => {
            welcomeBanner.classList.remove('hidden');
            void welcomeBanner.offsetWidth; 
            welcomeBanner.classList.add('visible');
        }, 1000);
    }

    function dismissBanner() {
        if(welcomeBanner) {
            welcomeBanner.classList.remove('visible');
            setTimeout(() => welcomeBanner.classList.add('hidden'), 600);
        }
        localStorage.setItem('onboardingComplete', 'true');
    }

    if (welcomeYes) {
        welcomeYes.addEventListener('click', () => {
            importChromeTopSites();
            
            // Enable Bookmarks Bar on Full Transition
            bookmarksEnabled = true;
            if (bookmarksToggle) bookmarksToggle.checked = true;
            if (bookmarksBar) bookmarksBar.style.display = 'flex';
            setPref('bookmarksEnabled', true);
            
            dismissBanner();
        });
    }

    if (welcomeNo) {
        welcomeNo.addEventListener('click', () => {
            // Lock Bookmarks Bar to hidden for the "Fresh Start"
            bookmarksEnabled = false;
            if (bookmarksToggle) bookmarksToggle.checked = false;
            if (bookmarksBar) bookmarksBar.style.display = 'none';
            setPref('bookmarksEnabled', false);
            
            dismissBanner();
        });
    }

    if (importTopSitesBtn) {
        importTopSitesBtn.addEventListener('click', () => {
            if (confirm("This will replace your current Shortcuts Grid with your most visited Chrome sites. Proceed?")) {
                importChromeTopSites();
                if(closeSettingsBtn) closeSettingsBtn.click();
            }
        });
    }
}