// --- Elements ---
const settingsBtn = document.getElementById('settings-btn');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const editModeToggle = document.getElementById('edit-mode-toggle');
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

// Workspace Grid & Snap Elements
const gridToggle = document.getElementById('grid-toggle');
const snapToggle = document.getElementById('snap-toggle');
const centerLinesToggle = document.getElementById('center-lines-toggle');
const gridSizeSlider = document.getElementById('grid-size-slider');
const gridSizeInput = document.getElementById('grid-size-input');

// Search Tools
const voiceBtn = document.getElementById('voice-search-btn');
const lensBtn = document.getElementById('lens-search-btn');
const lensFileInput = document.getElementById('lens-file-input');

// Google Apps Drawer
const googleAppsBtn = document.getElementById('google-apps-btn');
const googleAppsMenu = document.getElementById('google-apps-menu');
const appsGrid = document.getElementById('apps-grid');

// Bookmarks & Drag Handles
const bookmarksList = document.getElementById('bookmarks-list'); 
const bmDragHandle = document.getElementById('bm-drag-handle'); 
const bmResizeHandle = document.getElementById('bm-resize-handle'); 
const bmWrapper = document.getElementById('bookmarks-wrapper');

// Tab Group Elements
const newTabGroupBtn = document.getElementById('new-tab-group-btn');
const tabGroupMenu = document.getElementById('tab-group-menu');
const tgColors = document.querySelectorAll('.tg-color');
const tgNameInput = document.getElementById('tg-name-input');
const tgNewTabAction = document.getElementById('tg-new-tab-action');
const tgMoveWindowAction = document.getElementById('tg-move-window-action');
const tgCloseAction = document.getElementById('tg-close-action');
const tgUngroupAction = document.getElementById('tg-ungroup-action');
const tgDeleteAction = document.getElementById('tg-delete-action');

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

// --- Helper: Exact Min Width Calc ---
function getAbsoluteMinBookmarksWidth() {
    let count = bookmarksList.querySelectorAll('.bookmark-item').length;
    let requiredMinW = count > 0 ? (count * 32) + ((count - 1) * 8) + 10 : 0; 
    let handleWidths = (bmDragHandle ? bmDragHandle.offsetWidth : 20) + (bmResizeHandle ? bmResizeHandle.offsetWidth : 20);
    return requiredMinW + handleWidths;
}

// --- MINIMALIST CLOCK LOGIC ---
let currentClockStyle = localStorage.getItem('clockStyle') || 'minimal';

function applyClockStyle(style) {
    document.body.classList.remove('clock-style-minimal', 'clock-style-stacked', 'clock-style-terminal', 'clock-style-calendar');
    document.body.classList.add('clock-style-' + style);
    currentClockStyle = style;
    localStorage.setItem('clockStyle', style);
    
    clockStyleButtons.forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`#clock-style-buttons .shape-btn[data-style="${style}"]`);
    if (activeBtn) activeBtn.classList.add('active');
    
    updateClock(); // Immediately redraw the clock typography
}

clockStyleButtons.forEach(btn => {
    btn.addEventListener('click', (e) => applyClockStyle(e.target.dataset.style));
});

function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    const is24h = clockFormatToggle.checked;

    let ampm = '';
    if (!is24h) {
        ampm = hours >= 12 ? ' PM' : ' AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // 0 becomes 12
    } else {
        hours = hours < 10 ? '0' + hours : hours;
    }
    
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const dateStr = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;

    if (currentClockStyle === 'stacked') {
        clockDisplay.innerHTML = `<div>${hours}</div><div>${minutes}</div>`;
    } else if (currentClockStyle === 'terminal') {
        clockDisplay.textContent = `[ ${hours} : ${minutes} : ${seconds}${ampm} ]`;
    } else if (currentClockStyle === 'calendar') {
        clockDisplay.innerHTML = `<div class="clock-time">${hours}:${minutes}${ampm}</div><div class="clock-date">${dateStr}</div>`;
    } else {
        clockDisplay.textContent = `${hours}:${minutes}${ampm}`;
    }
}
setInterval(updateClock, 1000);
updateClock();

clockToggle.addEventListener('change', (e) => {
    localStorage.setItem('clockEnabled', e.target.checked);
    if (e.target.checked) {
        clockWrapper.style.display = 'flex';
    } else {
        clockWrapper.style.display = 'none';
    }
});

clockFormatToggle.addEventListener('change', (e) => {
    localStorage.setItem('clock24h', e.target.checked);
    updateClock();
});

function updateClockScale() {
    let val = parseFloat(clockScaleSlider.value);
    if (isNaN(val)) val = 1;
    document.documentElement.style.setProperty('--clock-scale', val);
    localStorage.setItem('clockScale', val);
}

clockScaleSlider.addEventListener('input', (e) => {
    clockScaleInput.value = e.target.value;
    updateClockScale();
});
clockScaleInput.addEventListener('input', (e) => {
    clockScaleSlider.value = e.target.value;
    updateClockScale();
});

function updateClockTransparency() {
    let val = parseInt(clockTransparencySlider.value);
    if (isNaN(val)) val = 100;
    if (val > 100) val = 100;
    if (val < 0) val = 0;

    document.documentElement.style.setProperty('--clock-transparency', `${val}%`);
    localStorage.setItem('clockTransparency', val);
}

clockTransparencySlider.addEventListener('input', (e) => {
    clockTransparencyInput.value = e.target.value;
    updateClockTransparency();
});
clockTransparencyInput.addEventListener('input', (e) => {
    clockTransparencySlider.value = e.target.value;
    updateClockTransparency();
});


// Load Clock Settings
const savedClockEnabled = localStorage.getItem('clockEnabled');
if (savedClockEnabled !== null) {
    clockToggle.checked = savedClockEnabled === 'true';
    clockWrapper.style.display = clockToggle.checked ? 'flex' : 'none';
}

const savedClock24h = localStorage.getItem('clock24h');
if (savedClock24h !== null) {
    clockFormatToggle.checked = savedClock24h === 'true';
} else {
    clockFormatToggle.checked = true; // Default 24h
}

const savedClockScale = localStorage.getItem('clockScale');
if (savedClockScale !== null) {
    clockScaleSlider.value = savedClockScale;
    clockScaleInput.value = savedClockScale;
}
updateClockScale();

const savedClockTransparency = localStorage.getItem('clockTransparency');
if (savedClockTransparency !== null) {
    clockTransparencySlider.value = savedClockTransparency;
    clockTransparencyInput.value = savedClockTransparency;
}
updateClockTransparency();

applyClockStyle(currentClockStyle);


// --- Voice Search Implementation (Now Toggleable) ---
if (voiceBtn) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        let isListening = false;

        voiceBtn.addEventListener('click', () => {
            if (isListening) {
                recognition.abort();
                voiceBtn.classList.remove('listening');
                isListening = false;
            } else {
                voiceBtn.classList.add('listening');
                recognition.start();
                isListening = true;
            }
        });

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            searchInput.value = transcript;
            searchForm.submit();
        };

        recognition.onend = () => {
            voiceBtn.classList.remove('listening');
            isListening = false;
        };
        recognition.onerror = () => {
            voiceBtn.classList.remove('listening');
            isListening = false;
        };
    } else {
        voiceBtn.style.display = 'none';
    }
}

// --- Google Lens Search Implementation ---
if (lensBtn && lensFileInput) {
    lensBtn.addEventListener('click', () => lensFileInput.click());
    lensFileInput.addEventListener('change', () => {
        if (lensFileInput.files.length > 0) {
            window.open('https://lens.google.com/upload', '_blank');
        }
    });
}

// --- Google Apps Grid Dropdown Toggle ---
if (googleAppsBtn && googleAppsMenu) {
    googleAppsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        googleAppsMenu.classList.toggle('hidden');
    });
}

// --- Dynamic Shortcut & App Drawer Logic ---
let currentEditingIndex = -1;
let currentEditingType = 'main'; 

let customShortcuts = JSON.parse(localStorage.getItem('customShortcuts'));
if (!customShortcuts) {
    customShortcuts = [
        { title: "YouTube", url: "https://www.youtube.com" },
        { title: "GitHub", url: "https://github.com" }
    ];
}

let appDrawerShortcuts = JSON.parse(localStorage.getItem('appDrawerShortcuts'));
if (!appDrawerShortcuts) {
    appDrawerShortcuts = [
        { title: "Search", url: "https://www.google.com" },
        { title: "Maps", url: "https://maps.google.com" },
        { title: "YouTube", url: "https://www.youtube.com" },
        { title: "Gmail", url: "https://mail.google.com" },
        { title: "Drive", url: "https://drive.google.com" },
        { title: "Calendar", url: "https://calendar.google.com" }
    ];
}

function saveShortcuts() {
    localStorage.setItem('customShortcuts', JSON.stringify(customShortcuts));
}

function saveAppDrawer() {
    localStorage.setItem('appDrawerShortcuts', JSON.stringify(appDrawerShortcuts));
}

function renderShortcuts() {
    shortcutsGrid.innerHTML = '';
    
    customShortcuts.forEach((sc, index) => {
        const a = document.createElement('a');
        a.href = sc.url;
        a.className = 'shortcut-item';

        const iconDiv = document.createElement('div');
        iconDiv.className = 'shortcut-icon';
        
        const img = document.createElement('img');
        img.src = `https://www.google.com/s2/favicons?domain=${sc.url}&sz=128`;
        
        const title = document.createElement('div');
        title.className = 'shortcut-title';
        title.textContent = sc.title;
        
        const optsBtn = document.createElement('button');
        optsBtn.className = 'shortcut-opts';
        optsBtn.innerHTML = '⋮';
        
        const menu = document.createElement('div');
        menu.className = 'shortcut-menu hidden';
        menu.innerHTML = `<button class="edit-btn">Edit shortcut</button><button class="remove-btn">Remove</button>`;
        
        optsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            document.querySelectorAll('.shortcut-menu').forEach(m => {
                if (m !== menu) m.classList.add('hidden');
            });
            menu.classList.toggle('hidden');
        });

        menu.querySelector('.edit-btn').addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            menu.classList.add('hidden');
            openShortcutModal(index, 'main');
        });
        
        menu.querySelector('.remove-btn').addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            customShortcuts.splice(index, 1);
            saveShortcuts();
            renderShortcuts();
        });

        iconDiv.appendChild(img);
        a.appendChild(iconDiv);
        a.appendChild(title);
        a.appendChild(optsBtn);
        a.appendChild(menu);
        shortcutsGrid.appendChild(a);
    });

    const addBtn = document.createElement('div');
    addBtn.className = 'shortcut-item add-shortcut';
    
    const addIconDiv = document.createElement('div');
    addIconDiv.className = 'shortcut-icon add-shortcut-btn';
    addIconDiv.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z"/></svg>`;
    
    const addTitle = document.createElement('div');
    addTitle.className = 'shortcut-title';
    addTitle.textContent = 'Add shortcut';
    
    addBtn.appendChild(addIconDiv);
    addBtn.appendChild(addTitle);
    
    addBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openShortcutModal(-1, 'main');
    });
    
    shortcutsGrid.appendChild(addBtn);
}

function renderAppDrawer() {
    appsGrid.innerHTML = '';
    
    appDrawerShortcuts.forEach((app, index) => {
        const a = document.createElement('a');
        a.href = app.url;
        a.className = 'app-item';

        const img = document.createElement('img');
        img.src = `https://www.google.com/s2/favicons?domain=${app.url}&sz=128`;
        
        const title = document.createElement('span');
        title.textContent = app.title;
        
        const optsBtn = document.createElement('button');
        optsBtn.className = 'shortcut-opts';
        optsBtn.innerHTML = '⋮';
        
        const menu = document.createElement('div');
        menu.className = 'shortcut-menu hidden';
        menu.innerHTML = `<button class="edit-btn">Edit</button><button class="remove-btn">Remove</button>`;
        
        optsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            document.querySelectorAll('.shortcut-menu').forEach(m => {
                if (m !== menu) m.classList.add('hidden');
            });
            menu.classList.toggle('hidden');
        });

        menu.querySelector('.edit-btn').addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            menu.classList.add('hidden');
            openShortcutModal(index, 'drawer');
        });
        
        menu.querySelector('.remove-btn').addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            appDrawerShortcuts.splice(index, 1);
            saveAppDrawer();
            renderAppDrawer();
        });

        a.appendChild(img);
        a.appendChild(title);
        a.appendChild(optsBtn);
        a.appendChild(menu);
        appsGrid.appendChild(a);
    });

    const addAppBtn = document.createElement('a');
    addAppBtn.href = '#';
    addAppBtn.className = 'app-add-btn';
    addAppBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z"/>
        </svg>
        <span>Add App</span>
    `;
    
    addAppBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openShortcutModal(-1, 'drawer');
    });

    appsGrid.appendChild(addAppBtn);
}

function openShortcutModal(index, type) {
    currentEditingIndex = index;
    currentEditingType = type;
    const targetArray = type === 'main' ? customShortcuts : appDrawerShortcuts;

    if (index === -1) {
        shortcutTitle.textContent = type === 'main' ? "Add Shortcut" : "Add App";
        shortcutNameInput.value = '';
        shortcutUrlInput.value = '';
    } else {
        shortcutTitle.textContent = type === 'main' ? "Edit Shortcut" : "Edit App";
        shortcutNameInput.value = targetArray[index].title;
        shortcutUrlInput.value = targetArray[index].url;
    }
    shortcutModal.classList.remove('hidden');
    shortcutNameInput.focus();
}

function closeShortcutModal() {
    shortcutModal.classList.add('hidden');
    currentEditingIndex = -1;
}

shortcutCancelBtn.addEventListener('click', closeShortcutModal);
shortcutModal.addEventListener('click', (e) => {
    if (e.target === shortcutModal) closeShortcutModal();
});

shortcutSaveBtn.addEventListener('click', () => {
    let name = shortcutNameInput.value.trim();
    let url = shortcutUrlInput.value.trim();
    
    if (!name || !url) return;
    
    if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
    }
    
    const targetArray = currentEditingType === 'main' ? customShortcuts : appDrawerShortcuts;

    if (currentEditingIndex === -1) {
        targetArray.push({ title: name, url: url });
    } else {
        targetArray[currentEditingIndex] = { title: name, url: url };
    }
    
    if (currentEditingType === 'main') {
        saveShortcuts();
        renderShortcuts();
    } else {
        saveAppDrawer();
        renderAppDrawer();
    }
    closeShortcutModal();
});

renderShortcuts();
renderAppDrawer();

// --- Chrome Integrations (Bookmarks & Tab Groups) ---
if (typeof chrome !== 'undefined') {
    
    if (chrome.bookmarks && bookmarksList) {
        chrome.bookmarks.getChildren("1", (bookmarks) => {
            bookmarks.forEach(bm => {
                if (bm.url) { 
                    const a = document.createElement('a');
                    a.href = bm.url;
                    a.className = 'bookmark-item';
                    
                    const img = document.createElement('img');
                    img.className = 'bookmark-icon';
                    const url = new URL(chrome.runtime.getURL("/_favicon/"));
                    url.searchParams.set("pageUrl", bm.url);
                    url.searchParams.set("size", "16");
                    img.src = url.toString();
                    
                    const title = document.createElement('span');
                    title.textContent = bm.title;
                    
                    const removeBtn = document.createElement('button');
                    removeBtn.className = 'remove-bm';
                    removeBtn.innerHTML = '×';
                    removeBtn.title = 'Remove bookmark';
                    
                    removeBtn.addEventListener('click', (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        a.remove(); 
                    });
                    
                    a.appendChild(img);
                    a.appendChild(title);
                    a.appendChild(removeBtn);
                    bookmarksList.appendChild(a);
                }
            });

            // Run calculations synchronously immediately to prevent visual slide-in
            let bmCurrentWidth = localStorage.getItem('bmWidth') || 'min';
            let bmCurrentLeft = parseInt(localStorage.getItem('bmLeft') || '0', 10);
            let minW = getAbsoluteMinBookmarksWidth();
            
            if (bmCurrentWidth === 'min') {
                bmCurrentWidth = minW;
            } else {
                let widthNum = parseInt(bmCurrentWidth, 10);
                widthNum = Math.max(minW, Math.min(widthNum, bookmarksBar.clientWidth - bmCurrentLeft - 20));
                bmCurrentWidth = widthNum;
            }
            
            bmWrapper.style.width = `${bmCurrentWidth}px`;
            
            let limitRight = bookmarksBar.clientWidth - bmWrapper.clientWidth;
            if (limitRight < 0) limitRight = 0;
            if (bmCurrentLeft > limitRight) bmCurrentLeft = limitRight;
            if (bmCurrentLeft < 0) bmCurrentLeft = 0;
            bmWrapper.style.transform = `translateX(${bmCurrentLeft}px)`;
        });
    }

    if (newTabGroupBtn && tabGroupMenu) {
        let activeGroupId = null;

        const openMenuWithGroup = (groupId) => {
            activeGroupId = groupId;
            tabGroupMenu.classList.remove('hidden');
            
            if (chrome.tabGroups && chrome.tabGroups.get) {
                chrome.tabGroups.get(groupId, (group) => {
                    tgNameInput.value = group.title || '';
                    tgColors.forEach(c => c.classList.remove('active'));
                    const colorBtn = document.querySelector(`.tg-color[data-color="${group.color}"]`);
                    if (colorBtn) colorBtn.classList.add('active');
                });
            }
        };

        newTabGroupBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            if (!tabGroupMenu.classList.contains('hidden')) {
                tabGroupMenu.classList.add('hidden');
                activeGroupId = null;
                return;
            }

            if (chrome.tabs && chrome.tabs.query) {
                chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
                    const currentTab = tabs[0];
                    if (currentTab.groupId !== chrome.tabGroups.TAB_GROUP_ID_NONE) {
                        openMenuWithGroup(currentTab.groupId);
                    } else {
                        chrome.tabs.group({tabIds: currentTab.id}, (groupId) => {
                            chrome.tabGroups.update(groupId, {title: "New Group", color: "grey"}, () => {
                                openMenuWithGroup(groupId);
                            });
                        });
                    }
                });
            }
        });

        tgNameInput.addEventListener('input', (e) => {
            if (activeGroupId && chrome.tabGroups) {
                chrome.tabGroups.update(activeGroupId, {title: e.target.value});
            }
        });

        tgColors.forEach(colorBtn => {
            colorBtn.addEventListener('click', () => {
                tgColors.forEach(c => c.classList.remove('active'));
                colorBtn.classList.add('active');
                if (activeGroupId && chrome.tabGroups) {
                    chrome.tabGroups.update(activeGroupId, {color: colorBtn.dataset.color});
                }
            });
        });

        if (tgNewTabAction) {
            tgNewTabAction.addEventListener('click', () => {
                if (activeGroupId) {
                    chrome.tabs.create({}, (tab) => {
                        chrome.tabs.group({tabIds: tab.id, groupId: activeGroupId});
                        tabGroupMenu.classList.add('hidden');
                    });
                }
            });
        }
        
        if (tgMoveWindowAction) {
            tgMoveWindowAction.addEventListener('click', () => {
                if (activeGroupId && chrome.windows) {
                    chrome.windows.create({focused: true}, (win) => {
                        chrome.tabGroups.move(activeGroupId, {windowId: win.id, index: -1});
                        tabGroupMenu.classList.add('hidden');
                        activeGroupId = null;
                    });
                }
            });
        }

        if (tgCloseAction || tgDeleteAction) {
            const closeFunc = () => {
                if (activeGroupId) {
                    chrome.tabs.query({groupId: activeGroupId}, (tabs) => {
                        chrome.tabs.remove(tabs.map(t => t.id));
                        tabGroupMenu.classList.add('hidden');
                        activeGroupId = null;
                    });
                }
            };
            if (tgCloseAction) tgCloseAction.addEventListener('click', closeFunc);
            if (tgDeleteAction) tgDeleteAction.addEventListener('click', closeFunc);
        }

        if (tgUngroupAction) {
            tgUngroupAction.addEventListener('click', () => {
                if (activeGroupId) {
                    chrome.tabs.query({groupId: activeGroupId}, (tabs) => {
                        chrome.tabs.ungroup(tabs.map(t => t.id));
                        tabGroupMenu.classList.add('hidden');
                        activeGroupId = null;
                    });
                }
            });
        }
    }

    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.shiftKey) {
            if (e.key === 'p' || e.key === 'P') {
                e.preventDefault();
                if (chrome.tabs && chrome.tabs.group) {
                    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
                        chrome.tabs.group({tabIds: tabs[0].id}, (groupId) => {
                            chrome.tabGroups.update(groupId, {title: "New Group", color: "grey"});
                        });
                    });
                }
            }
            if (e.key === 'w' || e.key === 'W') {
                e.preventDefault();
                if (chrome.tabs) {
                    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
                        const currentTab = tabs[0];
                        if (currentTab.groupId !== chrome.tabGroups.TAB_GROUP_ID_NONE) {
                            chrome.tabs.query({groupId: currentTab.groupId}, (groupTabs) => {
                                chrome.tabs.remove(groupTabs.map(t => t.id));
                            });
                        }
                    });
                }
            }
        }
    });
}

document.addEventListener('click', (e) => {
    document.querySelectorAll('.shortcut-menu').forEach(menu => {
        menu.classList.add('hidden');
    });
    
    if (tabGroupMenu && !tabGroupMenu.contains(e.target) && e.target !== newTabGroupBtn) {
        tabGroupMenu.classList.add('hidden');
    }

    if (googleAppsMenu && !googleAppsMenu.contains(e.target) && e.target !== googleAppsBtn) {
        googleAppsMenu.classList.add('hidden');
    }
});


// --- Bookmarks Wrapper Drag & Resize Logic ---
if (bmWrapper) {
    let isDraggingBm = false;
    let isResizingBm = false;
    
    let bmStartX = 0;
    let bmStartWidth = 0;
    
    let bmCurrentLeft = parseInt(localStorage.getItem('bmLeft') || '0', 10);
    let bmCurrentWidth = localStorage.getItem('bmWidth') || 'min';

    bmWrapper.style.transform = `translateX(${bmCurrentLeft}px)`;

    if (bmDragHandle) {
        bmDragHandle.addEventListener('mousedown', (e) => {
            isDraggingBm = true;
            bmStartX = e.clientX - bmCurrentLeft;
            bmDragHandle.style.cursor = 'grabbing';
            document.body.style.userSelect = 'none'; 
            e.stopPropagation();
        });
    }

    if (bmResizeHandle) {
        bmResizeHandle.addEventListener('mousedown', (e) => {
            isResizingBm = true;
            bmStartX = e.clientX;
            bmStartWidth = bmWrapper.getBoundingClientRect().width;
            document.body.style.userSelect = 'none';
            e.stopPropagation();
        });
    }

    document.addEventListener('mousemove', (e) => {
        if (isDraggingBm) {
            let newLeft = e.clientX - bmStartX;
            let limitRight = bookmarksBar.clientWidth - bmWrapper.clientWidth;
            if (limitRight < 0) limitRight = 0; 
            newLeft = Math.max(0, Math.min(newLeft, limitRight));
            bmCurrentLeft = newLeft;
            bmWrapper.style.transform = `translateX(${bmCurrentLeft}px)`;
        }
        
        if (isResizingBm) {
            let diff = e.clientX - bmStartX;
            let newWidth = bmStartWidth + diff; 
            let maxW = bookmarksBar.clientWidth - bmCurrentLeft - 20; 
            let minW = getAbsoluteMinBookmarksWidth();
            
            newWidth = Math.max(minW, Math.min(newWidth, maxW));
            bmCurrentWidth = newWidth;
            bmWrapper.style.width = `${newWidth}px`;
        }
    });

    document.addEventListener('mouseup', () => {
        if (isDraggingBm) {
            isDraggingBm = false;
            if(bmDragHandle) bmDragHandle.style.cursor = 'grab';
            document.body.style.userSelect = '';
            localStorage.setItem('bmLeft', bmCurrentLeft);
        }
        if (isResizingBm) {
            isResizingBm = false;
            document.body.style.userSelect = '';
            localStorage.setItem('bmWidth', bmCurrentWidth);
        }
    });

    window.addEventListener('resize', () => {
        if (bmWrapper && bookmarksBar) {
            let limitRight = bookmarksBar.clientWidth - bmWrapper.clientWidth;
            if (limitRight < 0) limitRight = 0;
            if (bmCurrentLeft > limitRight) bmCurrentLeft = limitRight;
            if (bmCurrentLeft < 0) bmCurrentLeft = 0;
            bmWrapper.style.transform = `translateX(${bmCurrentLeft}px)`;
        }
    });
}

// --- Setup & Custom Settings ---
settingsBtn.addEventListener('click', () => settingsPanel.classList.remove('hidden'));
closeSettingsBtn.addEventListener('click', () => settingsPanel.classList.add('hidden'));

// --- Workspace Grid & Snap Setup ---
let gridSize = parseInt(localStorage.getItem('gridSize') || '50', 10);
let showGridEnabled = localStorage.getItem('showGrid') === 'true';
let snapGridEnabled = localStorage.getItem('snapGrid') === 'true';
let centerLinesEnabled = localStorage.getItem('centerLines') === 'true';

if (gridSizeSlider) gridSizeSlider.value = gridSize;
if (gridSizeInput) gridSizeInput.value = gridSize;

if (showGridEnabled) {
    if (gridToggle) gridToggle.checked = true;
}
if (snapGridEnabled) {
    if (snapToggle) snapToggle.checked = true;
}
if (centerLinesEnabled) {
    if (centerLinesToggle) centerLinesToggle.checked = true;
}

if (gridToggle) {
    gridToggle.addEventListener('change', (e) => {
        showGridEnabled = e.target.checked;
        if (showGridEnabled) {
            document.body.classList.add('show-grid');
            localStorage.setItem('showGrid', 'true');
        } else {
            document.body.classList.remove('show-grid');
            localStorage.setItem('showGrid', 'false');
        }
    });
}

if (snapToggle) {
    snapToggle.addEventListener('change', (e) => {
        snapGridEnabled = e.target.checked;
        localStorage.setItem('snapGrid', snapGridEnabled);
    });
}

if (centerLinesToggle) {
    centerLinesToggle.addEventListener('change', (e) => {
        centerLinesEnabled = e.target.checked;
        if (centerLinesEnabled) {
            document.body.classList.add('highlight-center');
            localStorage.setItem('centerLines', 'true');
        } else {
            document.body.classList.remove('highlight-center');
            localStorage.setItem('centerLines', 'false');
        }
    });
}

function updateGridSize(val) {
    gridSize = Math.max(10, Math.min(100, parseInt(val, 10) || 50));
    document.documentElement.style.setProperty('--grid-size', `${gridSize}px`);
    if (gridSizeSlider) gridSizeSlider.value = gridSize;
    if (gridSizeInput) gridSizeInput.value = gridSize;
    localStorage.setItem('gridSize', gridSize);
}

if (gridSizeSlider) gridSizeSlider.addEventListener('input', (e) => updateGridSize(e.target.value));
if (gridSizeInput) gridSizeInput.addEventListener('input', (e) => updateGridSize(e.target.value));

// --- Menu Button Customization ---
const menuBtnIconMap = {
    'pen': '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
    'gear': '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.43-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg>',
    'sliders': '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z"/></svg>',
    'palette': '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S12.67 5 13.5 5s1.5.67 1.5 1.5S14.33 8 13.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S15.67 9 16.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>'
};

function applyMenuBtnStyle(style) {
    settingsBtn.innerHTML = menuBtnIconMap[style] || menuBtnIconMap['pen'];
    
    menuBtnStyles.forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`#menu-btn-styles .shape-btn[data-style="${style}"]`);
    if (activeBtn) activeBtn.classList.add('active');
    
    localStorage.setItem('menuBtnStyle', style);
}

menuBtnStyles.forEach(btn => {
    btn.addEventListener('click', (e) => {
        applyMenuBtnStyle(e.currentTarget.dataset.style);
    });
});

// --- Theme Management ---
function setTheme(themeName) {
    document.body.style.removeProperty('--bg-color');
    document.body.style.removeProperty('--widget-bg');
    document.body.style.removeProperty('--accent-color');
    document.body.style.removeProperty('--border-color');
    localStorage.removeItem('customPalette');

    // Remove old theme classes, keep clock style classes intact
    document.body.classList.remove('theme-stealth', 'theme-terminal', 'theme-light');
    document.body.classList.add(themeName);
    
    if (showGridEnabled) document.body.classList.add('show-grid');
    if (centerLinesEnabled) document.body.classList.add('highlight-center');
    if (editModeToggle.checked) document.body.classList.add('edit-mode');

    localStorage.setItem('savedTheme', themeName);

    if (glowToggle.checked) document.body.classList.add('glow-enabled');
    if (globalGlowToggle.checked) document.body.classList.add('global-glow-enabled');

    themeButtons.forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.theme-btn[data-theme="${themeName}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    setTimeout(syncPickersToTheme, 50);
}

themeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        setTheme(e.target.dataset.theme);
    });
});

// --- Color Palette Logic ---
function updatePalette() {
    const bg = colorBg.value;
    const widgetBg = colorWidget.value;
    const accent = colorAccent.value;

    document.body.style.setProperty('--bg-color', bg);
    document.body.style.setProperty('--widget-bg', widgetBg);
    document.body.style.setProperty('--accent-color', accent);
    document.body.style.setProperty('--border-color', accent); 

    themeButtons.forEach(btn => btn.classList.remove('active'));

    const palette = { bg, widgetBg, accent };
    localStorage.setItem('customPalette', JSON.stringify(palette));
}

// Sync text input when native picker is used
colorBg.addEventListener('input', (e) => { hexBg.value = e.target.value; updatePalette(); });
colorWidget.addEventListener('input', (e) => { hexWidget.value = e.target.value; updatePalette(); });
colorAccent.addEventListener('input', (e) => { hexAccent.value = e.target.value; updatePalette(); });

// Hex Validation & Syncing
function isValidHex(hex) {
    return /^#([0-9A-F]{3}){1,2}$/i.test(hex);
}

[ [hexBg, colorBg], [hexWidget, colorWidget], [hexAccent, colorAccent] ].forEach(([hexIn, colIn]) => {
    hexIn.addEventListener('input', (e) => {
        let val = e.target.value.trim();
        if (!val.startsWith('#')) val = '#' + val;
        e.target.value = val;
        
        if (isValidHex(val)) {
            // Expand 3-char hex to 6-char so the native picker can read it properly
            colIn.value = val.length === 4 ? 
                '#' + val[1]+val[1] + val[2]+val[2] + val[3]+val[3] : val;
            updatePalette();
        }
    });
    
    // Auto-correct formatting on blur
    hexIn.addEventListener('blur', (e) => {
        if(isValidHex(e.target.value)) {
            e.target.value = colIn.value; 
        } else {
            e.target.value = colIn.value; // Revert to last valid color if broken
        }
    });
});

paletteButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        colorBg.value = e.currentTarget.dataset.bg;
        hexBg.value = e.currentTarget.dataset.bg;
        
        colorWidget.value = e.currentTarget.dataset.widget;
        hexWidget.value = e.currentTarget.dataset.widget;
        
        colorAccent.value = e.currentTarget.dataset.accent;
        hexAccent.value = e.currentTarget.dataset.accent;
        
        updatePalette();
    });
});

function rgbToHex(rgb) {
    if (rgb.startsWith('#')) return rgb;
    let match = rgb.match(/\d+/g);
    if (!match) return '#000000';
    return "#" + match.map(x => {
        const hex = parseInt(x).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
    }).join("");
}

function syncPickersToTheme() {
    const styles = getComputedStyle(document.body);
    const bgHex = rgbToHex(styles.getPropertyValue('--bg-color').trim());
    const widgetHex = rgbToHex(styles.getPropertyValue('--widget-bg').trim());
    const accentHex = rgbToHex(styles.getPropertyValue('--accent-color').trim());

    colorBg.value = bgHex; hexBg.value = bgHex;
    colorWidget.value = widgetHex; hexWidget.value = widgetHex;
    colorAccent.value = accentHex; hexAccent.value = accentHex;
}

// --- Transparency Logic ---
function updateTransparency() {
    let val = parseInt(transparencySlider.value);
    if (isNaN(val)) val = 0;
    if (val > 100) val = 100;
    if (val < 0) val = 0;

    document.documentElement.style.setProperty('--transparency', `${val}%`);
    localStorage.setItem('widgetTransparency', val);
}

transparencySlider.addEventListener('input', (e) => {
    transparencyInput.value = e.target.value;
    updateTransparency();
});

transparencyInput.addEventListener('input', (e) => {
    transparencySlider.value = e.target.value;
    updateTransparency();
});


// --- Glow Logic ---
function applyGlow() {
    if (glowToggle.checked) {
        document.body.classList.add('glow-enabled');
    } else {
        document.body.classList.remove('glow-enabled');
    }

    if (globalGlowToggle.checked) {
        document.body.classList.add('global-glow-enabled');
    } else {
        document.body.classList.remove('global-glow-enabled');
    }
    
    document.body.style.setProperty('--glow-strength', `${glowSlider.value}px`);
    
    localStorage.setItem('glowEnabled', glowToggle.checked);
    localStorage.setItem('globalGlowEnabled', globalGlowToggle.checked);
    localStorage.setItem('glowStrength', glowSlider.value);
}

function forceGlowPreview() {
    if (glowToggle.checked) widget.classList.add('force-glow');
}
function removeGlowPreview() {
    widget.classList.remove('force-glow');
}

glowSlider.addEventListener('mousedown', forceGlowPreview);
glowSlider.addEventListener('mouseup', removeGlowPreview);
glowSlider.addEventListener('touchstart', forceGlowPreview);
glowSlider.addEventListener('touchend', removeGlowPreview);
glowInput.addEventListener('focus', forceGlowPreview);
glowInput.addEventListener('blur', removeGlowPreview);

glowToggle.addEventListener('change', () => {
    applyGlow();
    if (glowToggle.checked) {
        forceGlowPreview();
        setTimeout(removeGlowPreview, 800);
    }
});

globalGlowToggle.addEventListener('change', applyGlow);

glowSlider.addEventListener('input', (e) => {
    glowInput.value = e.target.value;
    applyGlow();
});

glowInput.addEventListener('input', (e) => {
    let val = parseInt(e.target.value);
    if (isNaN(val)) val = 0;
    if (val > 100) val = 100;
    if (val < 0) val = 0;
    glowSlider.value = val;
    applyGlow();
});

// --- Dynamic Text Measuring Setup ---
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
    const textWidth = measureSpan.offsetWidth;
    
    let newWidth = Math.max(150, textWidth + 80);
    
    const maxWidth = Math.min(800, window.innerWidth - 60);
    newWidth = Math.min(newWidth, maxWidth);
    
    widget.style.width = `${newWidth}px`;
}

searchInput.addEventListener('input', updateCircleWidth);

// --- Shape Preset Logic ---
let currentShape = localStorage.getItem('savedShape') || 'pill';

const shapeValues = {
    'sharp': '0px',
    'soft': '12px',
    'pill': '999px',
    'chat': '24px 24px 24px 0px',
    'circle': '999px' 
};

function applyShape(shape) {
    let oldShape = currentShape;
    currentShape = shape;
    
    if (shape === 'circle' && oldShape !== 'circle') {
        localStorage.setItem('preCircleWidth', widget.style.width || '600px');
        localStorage.setItem('preCircleHeight', widget.style.height || '54px');
        widget.style.height = '150px';
        updateCircleWidth(); 
    } else if (shape !== 'circle' && oldShape === 'circle') {
        widget.style.width = localStorage.getItem('preCircleWidth') || '600px';
        widget.style.height = localStorage.getItem('preCircleHeight') || '54px';
    }

    widget.style.setProperty('--widget-radius', shapeValues[shape]);

    shapeButtons.forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.shape-btn[data-shape="${shape}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    if (shape === 'circle') {
        widget.classList.add('is-circle');
    } else {
        widget.classList.remove('is-circle');
    }

    localStorage.setItem('savedShape', shape);
    
    if (!editModeToggle.checked) {
        localStorage.setItem('widgetWidth', widget.style.width);
        localStorage.setItem('widgetHeight', widget.style.height);
    }
}

shapeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        applyShape(e.currentTarget.dataset.shape);
    });
});

// --- Edit Mode & Centered Grid-Snapping Drag Logic ---
editModeToggle.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.classList.add('edit-mode');
    } else {
        document.body.classList.remove('edit-mode');
        
        // Save Search Widget position
        localStorage.setItem('widgetWidth', widget.style.width);
        localStorage.setItem('widgetHeight', widget.style.height);
        localStorage.setItem('widgetTop', widget.style.top);
        localStorage.setItem('widgetLeft', widget.style.left);
        localStorage.setItem('widgetTransform', widget.style.transform);
        
        // Save Shortcuts Container position & RESIZE dimensions
        localStorage.setItem('scWidth', shortcutsWrapper.style.width);
        localStorage.setItem('scHeight', shortcutsWrapper.style.height);
        localStorage.setItem('scTop', shortcutsWrapper.style.top);
        localStorage.setItem('scLeft', shortcutsWrapper.style.left);
        localStorage.setItem('scTransform', shortcutsWrapper.style.transform);

        // Save Clock Position & RESIZE dimensions
        localStorage.setItem('clockWidth', clockWrapper.style.width);
        localStorage.setItem('clockHeight', clockWrapper.style.height);
        localStorage.setItem('clockTop', clockWrapper.style.top);
        localStorage.setItem('clockLeft', clockWrapper.style.left);
        localStorage.setItem('clockTransform', clockWrapper.style.transform);
    }
});

// 1. Search Widget Drag Logic
let isDragging = false;
let startX, startY;
let initialWidgetLeft, initialWidgetTop;

dragHandle.addEventListener('mousedown', (e) => {
    isDragging = true;
    const rect = widget.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    
    widget.style.transform = 'none'; 
    initialWidgetLeft = rect.left;
    initialWidgetTop = rect.top;
    
    widget.style.left = `${initialWidgetLeft}px`;
    widget.style.top = `${initialWidgetTop}px`;
    
    document.body.style.userSelect = 'none';
    e.stopPropagation();
});

// 2. Shortcuts Container Drag Logic
let isDraggingSc = false;
let scStartX, scStartY;
let initialScLeft, initialScTop;

scDragHandle.addEventListener('mousedown', (e) => {
    isDraggingSc = true;
    const rect = shortcutsWrapper.getBoundingClientRect();
    scStartX = e.clientX;
    scStartY = e.clientY;
    
    shortcutsWrapper.style.transform = 'none'; 
    initialScLeft = rect.left;
    initialScTop = rect.top;
    
    shortcutsWrapper.style.left = `${initialScLeft}px`;
    shortcutsWrapper.style.top = `${initialScTop}px`;
    
    document.body.style.userSelect = 'none';
    e.stopPropagation();
});

// 3. Clock Drag Logic
let isDraggingClock = false;
let clockStartX, clockStartY;
let initialClockLeft, initialClockTop;

clockDragHandle.addEventListener('mousedown', (e) => {
    isDraggingClock = true;
    const rect = clockWrapper.getBoundingClientRect();
    clockStartX = e.clientX;
    clockStartY = e.clientY;
    
    clockWrapper.style.transform = 'none'; 
    initialClockLeft = rect.left;
    initialClockTop = rect.top;
    
    clockWrapper.style.left = `${initialClockLeft}px`;
    clockWrapper.style.top = `${initialClockTop}px`;
    
    document.body.style.userSelect = 'none';
    e.stopPropagation();
});

document.addEventListener('mousemove', (e) => {
    // Search Widget
    if (isDragging) {
        let dx = e.clientX - startX;
        let dy = e.clientY - startY;
        let targetLeft = initialWidgetLeft + dx;
        let targetTop = initialWidgetTop + dy;
        
        if (snapToggle && snapToggle.checked) {
            let widgetWidth = widget.offsetWidth;
            let widgetHeight = widget.offsetHeight;
            let currentCenterX = targetLeft + (widgetWidth / 2);
            let currentCenterY = targetTop + (widgetHeight / 2);
            let screenCenterX = window.innerWidth / 2;
            let screenCenterY = window.innerHeight / 2;
            let relX = currentCenterX - screenCenterX;
            let relY = currentCenterY - screenCenterY;
            
            let snappedRelX = Math.round(relX / gridSize) * gridSize;
            let snappedRelY = Math.round(relY / gridSize) * gridSize;
            let snappedCenterX = screenCenterX + snappedRelX;
            let snappedCenterY = screenCenterY + snappedRelY;
            
            targetLeft = snappedCenterX - (widgetWidth / 2);
            targetTop = snappedCenterY - (widgetHeight / 2);
        }
        
        widget.style.left = `${targetLeft}px`;
        widget.style.top = `${targetTop}px`;
    }

    // Shortcuts Wrapper
    if (isDraggingSc) {
        let dx = e.clientX - scStartX;
        let dy = e.clientY - scStartY;
        let targetLeft = initialScLeft + dx;
        let targetTop = initialScTop + dy;
        
        if (snapToggle && snapToggle.checked) {
            let scWidth = shortcutsWrapper.offsetWidth;
            let scHeight = shortcutsWrapper.offsetHeight;
            let currentCenterX = targetLeft + (scWidth / 2);
            let currentCenterY = targetTop + (scHeight / 2);
            let screenCenterX = window.innerWidth / 2;
            let screenCenterY = window.innerHeight / 2;
            let relX = currentCenterX - screenCenterX;
            let relY = currentCenterY - screenCenterY;
            
            let snappedRelX = Math.round(relX / gridSize) * gridSize;
            let snappedRelY = Math.round(relY / gridSize) * gridSize;
            let snappedCenterX = screenCenterX + snappedRelX;
            let snappedCenterY = screenCenterY + snappedRelY;
            
            targetLeft = snappedCenterX - (scWidth / 2);
            targetTop = snappedCenterY - (scHeight / 2);
        }
        
        shortcutsWrapper.style.left = `${targetLeft}px`;
        shortcutsWrapper.style.top = `${targetTop}px`;
    }

    // Clock Wrapper
    if (isDraggingClock) {
        let dx = e.clientX - clockStartX;
        let dy = e.clientY - clockStartY;
        let targetLeft = initialClockLeft + dx;
        let targetTop = initialClockTop + dy;
        
        if (snapToggle && snapToggle.checked) {
            let cWidth = clockWrapper.offsetWidth;
            let cHeight = clockWrapper.offsetHeight;
            let currentCenterX = targetLeft + (cWidth / 2);
            let currentCenterY = targetTop + (cHeight / 2);
            let screenCenterX = window.innerWidth / 2;
            let screenCenterY = window.innerHeight / 2;
            let relX = currentCenterX - screenCenterX;
            let relY = currentCenterY - screenCenterY;
            
            let snappedRelX = Math.round(relX / gridSize) * gridSize;
            let snappedRelY = Math.round(relY / gridSize) * gridSize;
            let snappedCenterX = screenCenterX + snappedRelX;
            let snappedCenterY = screenCenterY + snappedRelY;
            
            targetLeft = snappedCenterX - (cWidth / 2);
            targetTop = snappedCenterY - (cHeight / 2);
        }
        
        clockWrapper.style.left = `${targetLeft}px`;
        clockWrapper.style.top = `${targetTop}px`;
    }
});

document.addEventListener('mouseup', () => {
    if (isDragging) {
        isDragging = false;
        document.body.style.userSelect = '';
        localStorage.setItem('widgetWidth', widget.style.width);
        localStorage.setItem('widgetHeight', widget.style.height);
        localStorage.setItem('widgetTop', widget.style.top);
        localStorage.setItem('widgetLeft', widget.style.left);
        localStorage.setItem('widgetTransform', widget.style.transform);
    }
    if (isDraggingSc) {
        isDraggingSc = false;
        document.body.style.userSelect = '';
        localStorage.setItem('scWidth', shortcutsWrapper.style.width);
        localStorage.setItem('scHeight', shortcutsWrapper.style.height);
        localStorage.setItem('scTop', shortcutsWrapper.style.top);
        localStorage.setItem('scLeft', shortcutsWrapper.style.left);
        localStorage.setItem('scTransform', shortcutsWrapper.style.transform);
    }
    if (isDraggingClock) {
        isDraggingClock = false;
        document.body.style.userSelect = '';
        localStorage.setItem('clockTop', clockWrapper.style.top);
        localStorage.setItem('clockLeft', clockWrapper.style.left);
        localStorage.setItem('clockTransform', clockWrapper.style.transform);
    }
});

// --- Text Alignment Logic ---
let currentHAlign = localStorage.getItem('savedHAlign') || 'center';

function applyAlignment() {
    searchInput.style.textAlign = currentHAlign;

    if (currentHAlign === 'center') {
        widget.classList.add('is-centered');
    } else {
        widget.classList.remove('is-centered');
    }

    alignButtons.forEach(btn => btn.classList.remove('active'));
    const hBtn = document.getElementById(`btn-h-${currentHAlign}`);
    if (hBtn) hBtn.classList.add('active');

    localStorage.setItem('savedHAlign', currentHAlign);
}

alignButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const type = e.currentTarget.dataset.type;
        const val = e.currentTarget.dataset.val;
        if (type === 'h') currentHAlign = val;
        applyAlignment();
    });
});

widget.addEventListener('click', () => searchInput.focus());


// --- WALLPAPER & INDEXED DB LOGIC ---
const dbName = "NewTabWorkspaceDB";
const storeName = "wallpapers";

function openDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(dbName, 1);
        request.onupgradeneeded = (e) => {
            e.target.result.createObjectStore(storeName);
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function saveWallpaperDB(base64Data) {
    const db = await openDB();
    const tx = db.transaction(storeName, "readwrite");
    tx.objectStore(storeName).put(base64Data, "bgImage");
    return new Promise(resolve => tx.oncomplete = resolve);
}

async function loadWallpaperDB() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readonly");
        const request = tx.objectStore(storeName).get("bgImage");
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function removeWallpaperDB() {
    const db = await openDB();
    const tx = db.transaction(storeName, "readwrite");
    tx.objectStore(storeName).delete("bgImage");
    return new Promise(resolve => tx.oncomplete = resolve);
}

const wpFileInput = document.getElementById('wp-file-input');
const uploadWpBtn = document.getElementById('upload-wp-btn');
const removeWpBtn = document.getElementById('remove-wp-btn');
const dimmerSlider = document.getElementById('dimmer-slider');
const dimmerInput = document.getElementById('dimmer-input');
const wpLayer = document.getElementById('wallpaper-layer');

function applyWallpaper(dataUrl) {
    wpLayer.style.backgroundImage = `url(${dataUrl})`;
    removeWpBtn.classList.remove('hidden');
    uploadWpBtn.classList.add('hidden');
    
    // Give the browser a microsecond to render the heavy base64 string
    // before triggering the smooth CSS transition, preventing stutter.
    setTimeout(() => {
        wpLayer.classList.add('loaded');
    }, 50);
}

uploadWpBtn.addEventListener('click', () => wpFileInput.click());

wpFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
        const base64 = event.target.result;
        applyWallpaper(base64);
        await saveWallpaperDB(base64);
    };
    reader.readAsDataURL(file);
});

removeWpBtn.addEventListener('click', async () => {
    await removeWallpaperDB();
    wpLayer.classList.remove('loaded');
    setTimeout(() => {
        wpLayer.style.backgroundImage = 'none';
    }, 1000); // match CSS transition duration
    removeWpBtn.classList.add('hidden');
    uploadWpBtn.classList.remove('hidden');
});

function updateDimmer() {
    let val = parseInt(dimmerSlider.value);
    if (isNaN(val)) val = 0;
    if (val > 100) val = 100;
    if (val < 0) val = 0;
    
    document.documentElement.style.setProperty('--wallpaper-dim', (val / 100).toFixed(2));
    localStorage.setItem('wallpaperDim', val);
}

dimmerSlider.addEventListener('input', (e) => {
    dimmerInput.value = e.target.value;
    updateDimmer();
});

dimmerInput.addEventListener('input', (e) => {
    dimmerSlider.value = e.target.value;
    updateDimmer();
});

// --- IMPORT / EXPORT BACKUP LOGIC ---
exportBtn.addEventListener('click', async () => {
    const config = {
        localStorageData: {},
        wallpaperData: null
    };

    const keysToSave = [
        'customShortcuts', 'appDrawerShortcuts', 'widgetWidth', 'widgetHeight', 
        'widgetTop', 'widgetLeft', 'widgetTransform', 'scWidth', 'scHeight', 
        'scTop', 'scLeft', 'scTransform', 'glowEnabled', 'globalGlowEnabled', 
        'glowStrength', 'customPalette', 'savedHAlign', 'savedShape', 
        'menuBtnStyle', 'bmLeft', 'bmWidth', 'gridSize', 'showGrid', 
        'snapGrid', 'centerLines', 'wallpaperDim', 'widgetTransparency', 'savedTheme',
        'clockTop', 'clockLeft', 'clockTransform', 'clockWidth', 'clockHeight',
        'clockEnabled', 'clock24h', 'clockStyle', 'clockScale', 'clockTransparency'
    ];

    keysToSave.forEach(key => {
        const val = localStorage.getItem(key);
        if (val !== null) config.localStorageData[key] = val;
    });

    config.wallpaperData = await loadWallpaperDB() || null;

    const jsonStr = JSON.stringify(config);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.href = url;
    downloadAnchorNode.download = "workspace_backup.json";
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    document.body.removeChild(downloadAnchorNode);
    URL.revokeObjectURL(url);
});

importFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
        try {
            const config = JSON.parse(event.target.result);
            
            // 1. WIPE THE CANVAS CLEAN FIRST to prevent Frankenstein layouts
            const uiKeys = [
                'savedTheme', 'widgetWidth', 'widgetHeight', 'widgetTop', 'widgetLeft', 
                'widgetTransform', 'scWidth', 'scHeight', 'scTop', 'scLeft', 'scTransform', 
                'glowEnabled', 'globalGlowEnabled', 'glowStrength', 'customPalette', 
                'savedHAlign', 'savedShape', 'menuBtnStyle', 'bmLeft', 'bmWidth', 
                'gridSize', 'showGrid', 'snapGrid', 'centerLines', 'wallpaperDim',
                'widgetTransparency', 'clockTop', 'clockLeft', 'clockTransform', 
                'clockWidth', 'clockHeight', 'clockEnabled', 'clock24h', 'clockStyle', 
                'clockScale', 'clockTransparency'
            ];
            uiKeys.forEach(key => localStorage.removeItem(key));

            // 2. APPLY THE IMPORTED DATA
            if (config.localStorageData) {
                for (const [key, value] of Object.entries(config.localStorageData)) {
                    localStorage.setItem(key, value);
                }
            }

            // 3. APPLY THE WALLPAPER
            if (config.wallpaperData !== undefined) {
                if (config.wallpaperData === null) {
                    await removeWallpaperDB();
                } else {
                    await saveWallpaperDB(config.wallpaperData);
                }
            }

            // 4. REBOOT
            window.location.reload();
        } catch (err) {
            alert("Invalid backup file! Make sure it is a valid .json file generated by this extension.");
        }
    };
    reader.readAsText(file);
});

importBtn.addEventListener('click', () => importFileInput.click());

// --- INITIALIZATION & ASYNC RESOLUTION ---

// Initialize Sliders to match localStorage data mapped in the <head>
const savedGlowEnabled = localStorage.getItem('glowEnabled');
if (savedGlowEnabled !== null) glowToggle.checked = savedGlowEnabled === 'true';

const savedGlobalGlow = localStorage.getItem('globalGlowEnabled');
if (savedGlobalGlow !== null) globalGlowToggle.checked = savedGlobalGlow === 'true';

const savedGlowStrength = localStorage.getItem('glowStrength');
if (savedGlowStrength !== null) { glowSlider.value = savedGlowStrength; glowInput.value = savedGlowStrength; }

const savedDim = localStorage.getItem('wallpaperDim');
if (savedDim !== null) { dimmerSlider.value = savedDim; dimmerInput.value = savedDim; }

const savedTransparency = localStorage.getItem('widgetTransparency');
if (savedTransparency !== null) { transparencySlider.value = savedTransparency; transparencyInput.value = savedTransparency; }

// Fallback logic incase variables missed inline script hook
applyGlow();
applyAlignment();
applyShape(currentShape);

const initialTheme = localStorage.getItem('savedTheme') || 'theme-stealth';
const activeThemeBtn = document.querySelector(`.theme-btn[data-theme="${initialTheme}"]`);
if (activeThemeBtn) activeThemeBtn.classList.add('active');

const savedMenuBtnStyle = localStorage.getItem('menuBtnStyle') || 'pen';
applyMenuBtnStyle(savedMenuBtnStyle);

const savedPalette = localStorage.getItem('customPalette');
if (savedPalette) {
    const p = JSON.parse(savedPalette);
    colorBg.value = p.bg; hexBg.value = p.bg;
    colorWidget.value = p.widgetBg; hexWidget.value = p.widgetBg;
    colorAccent.value = p.accent; hexAccent.value = p.accent;
    updatePalette();
} else {
    setTimeout(syncPickersToTheme, 50);
}

// RESOLVE THE WALLPAPER AND REMOVE FOUC LOCK
loadWallpaperDB().then(data => {
    if (data) applyWallpaper(data);
}).finally(() => {
    // The moment the wallpaper is retrieved (or failed), we remove the preload lock.
    // The CSS transition handles the rest gracefully over 1 second.
    setTimeout(() => {
        document.body.classList.remove('preload');
    }, 50);
});

// --- Isolated Reset Logic ---
resetBtn.addEventListener('click', () => {
    // 1. CLEAR LOCAL STORAGE
    const uiKeys = [
        'savedTheme', 'widgetWidth', 'widgetHeight', 'widgetTop', 'widgetLeft', 
        'widgetTransform', 'scWidth', 'scHeight', 'scTop', 'scLeft', 'scTransform', 
        'glowEnabled', 'globalGlowEnabled', 'glowStrength', 'customPalette', 
        'savedHAlign', 'savedShape', 'menuBtnStyle', 'bmLeft', 'bmWidth', 
        'gridSize', 'showGrid', 'snapGrid', 'centerLines', 'wallpaperDim',
        'widgetTransparency', 'clockTop', 'clockLeft', 'clockTransform', 
        'clockWidth', 'clockHeight', 'clockEnabled', 'clock24h', 'clockStyle', 
        'clockScale', 'clockTransparency'
    ];
    uiKeys.forEach(key => localStorage.removeItem(key));

    // 2. DESTROY THE INJECTED SCRIPT CAUSING THE OVERLAPS
    const injectedStyles = document.getElementById('injected-init-styles');
    if (injectedStyles) injectedStyles.remove();

    // 3. WIPE ALL INLINE DRAGGED POSITIONS/SIZES SO CSS CLASSES CAN TAKE OVER
    widget.removeAttribute('style');
    shortcutsWrapper.removeAttribute('style');
    clockWrapper.removeAttribute('style');

    // 4. RESET CSS VARIABLES AND DOM CLASSES
    document.body.style.removeProperty('--bg-color');
    document.body.style.removeProperty('--widget-bg');
    document.body.style.removeProperty('--accent-color');
    document.body.style.removeProperty('--border-color');
    document.documentElement.style.removeProperty('--transparency');
    document.documentElement.style.removeProperty('--clock-transparency');
    document.documentElement.style.removeProperty('--clock-scale');
    
    editModeToggle.checked = false;
    if (gridToggle) gridToggle.checked = false;
    if (snapToggle) snapToggle.checked = false;
    if (centerLinesToggle) centerLinesToggle.checked = false;
    
    showGridEnabled = false;
    snapGridEnabled = false;
    centerLinesEnabled = false;
    
    document.body.classList.remove('edit-mode', 'show-grid', 'highlight-center');
    
    // 5. RESTORE DEFAULT SETTINGS & UI
    clockToggle.checked = true;
    clockFormatToggle.checked = true;
    clockWrapper.style.display = 'flex';
    
    clockScaleSlider.value = 1;
    clockScaleInput.value = 1;
    updateClockScale();

    clockTransparencySlider.value = 100;
    clockTransparencyInput.value = 100;
    updateClockTransparency();

    applyClockStyle('minimal');
    updateClock();
    
    gridSize = 50;
    updateGridSize(50);
    
    currentHAlign = 'center';
    applyAlignment();
    applyShape('pill'); 
    applyMenuBtnStyle('pen');

    if (bmWrapper) {
        bmCurrentLeft = 0;
        bmCurrentWidth = getAbsoluteMinBookmarksWidth();
        bmWrapper.style.transform = `translateX(0px)`;
        bmWrapper.style.width = `${bmCurrentWidth}px`;
    }

    glowToggle.checked = true;
    globalGlowToggle.checked = false;
    glowSlider.value = 8;
    glowInput.value = 8;
    applyGlow();
    
    dimmerSlider.value = 0;
    dimmerInput.value = 0;
    updateDimmer();

    transparencySlider.value = 0;
    transparencyInput.value = 0;
    updateTransparency();
    
    setTheme('theme-stealth');
    searchInput.value = '';
});