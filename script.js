// --- Elements ---
const settingsBtn = document.getElementById('settings-btn');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const editModeToggle = document.getElementById('edit-mode-toggle');
const widget = document.getElementById('search-widget');
const dragHandle = document.querySelector('.drag-handle');
const themeButtons = document.querySelectorAll('.theme-btn');
const searchInput = document.getElementById('search-input');
const alignButtons = document.querySelectorAll('.align-btn');
const shapeButtons = document.querySelectorAll('.shape-btn');
const resetBtn = document.getElementById('reset-btn');
const paletteButtons = document.querySelectorAll('.palette-btn');
const shortcutsContainer = document.getElementById('shortcuts-container');
const bookmarksBar = document.getElementById('bookmarks-bar');

// Glow Elements
const glowToggle = document.getElementById('glow-toggle');
const globalGlowToggle = document.getElementById('global-glow-toggle');
const glowSlider = document.getElementById('glow-slider');
const glowInput = document.getElementById('glow-input');

// Color Pickers
const colorBg = document.getElementById('color-bg');
const colorWidget = document.getElementById('color-widget');
const colorAccent = document.getElementById('color-accent');

// --- Chrome Integrations (Top Sites & Bookmarks) ---
if (typeof chrome !== 'undefined') {
    
    // 1. Fetch Top Sites (Shortcuts)
    if (chrome.topSites) {
        chrome.topSites.get((sites) => {
            const topEight = sites.slice(0, 8);
            topEight.forEach(site => {
                const a = document.createElement('a');
                a.href = site.url;
                a.className = 'shortcut-item';

                const iconDiv = document.createElement('div');
                iconDiv.className = 'shortcut-icon';
                
                const img = document.createElement('img');
                const url = new URL(chrome.runtime.getURL("/_favicon/"));
                url.searchParams.set("pageUrl", site.url);
                url.searchParams.set("size", "32");
                img.src = url.toString();
                
                const title = document.createElement('div');
                title.className = 'shortcut-title';
                title.textContent = site.title;

                iconDiv.appendChild(img);
                a.appendChild(iconDiv);
                a.appendChild(title);
                shortcutsContainer.appendChild(a);
            });
        });
    }

    // 2. Fetch Bookmarks Bar (Node ID "1" is typically the Bookmarks Bar)
    if (chrome.bookmarks) {
        chrome.bookmarks.getChildren("1", (bookmarks) => {
            bookmarks.forEach(bm => {
                if (bm.url) { // Only render actual links, skip folders for simplicity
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
                    
                    a.appendChild(img);
                    a.appendChild(title);
                    bookmarksBar.appendChild(a);
                }
            });
        });
    }
}

// --- Setup ---
settingsBtn.addEventListener('click', () => settingsPanel.classList.remove('hidden'));
closeSettingsBtn.addEventListener('click', () => settingsPanel.classList.add('hidden'));

// --- Theme Management ---
function setTheme(themeName) {
    document.body.style.removeProperty('--bg-color');
    document.body.style.removeProperty('--widget-bg');
    document.body.style.removeProperty('--accent-color');
    document.body.style.removeProperty('--border-color');
    localStorage.removeItem('customPalette');

    document.body.className = themeName;
    localStorage.setItem('savedTheme', themeName);

    if (glowToggle.checked) document.body.classList.add('glow-enabled');
    if (globalGlowToggle.checked) document.body.classList.add('global-glow-enabled');

    themeButtons.forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.theme-btn[data-theme="${themeName}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    if (editModeToggle.checked) document.body.classList.add('edit-mode');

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

colorBg.addEventListener('input', updatePalette);
colorWidget.addEventListener('input', updatePalette);
colorAccent.addEventListener('input', updatePalette);

paletteButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        colorBg.value = e.currentTarget.dataset.bg;
        colorWidget.value = e.currentTarget.dataset.widget;
        colorAccent.value = e.currentTarget.dataset.accent;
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
    colorBg.value = rgbToHex(styles.getPropertyValue('--bg-color').trim());
    colorWidget.value = rgbToHex(styles.getPropertyValue('--widget-bg').trim());
    colorAccent.value = rgbToHex(styles.getPropertyValue('--accent-color').trim());
}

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

// --- Edit Mode & Position Logic ---
editModeToggle.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.classList.add('edit-mode');
    } else {
        document.body.classList.remove('edit-mode');
        localStorage.setItem('widgetWidth', widget.style.width);
        localStorage.setItem('widgetHeight', widget.style.height);
        localStorage.setItem('widgetTop', widget.style.top);
        localStorage.setItem('widgetLeft', widget.style.left);
        localStorage.setItem('widgetTransform', widget.style.transform);
    }
});

let isDragging = false;
let offsetX, offsetY;

dragHandle.addEventListener('mousedown', (e) => {
    isDragging = true;
    const rect = widget.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    widget.style.transform = 'none';
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    widget.style.left = `${e.clientX - offsetX}px`;
    widget.style.top = `${e.clientY - offsetY}px`;
});

document.addEventListener('mouseup', () => isDragging = false);

// --- Text Alignment Logic ---
let currentHAlign = localStorage.getItem('savedHAlign') || 'center';
let currentVAlign = localStorage.getItem('savedVAlign') || 'center';

function applyAlignment() {
    searchInput.style.textAlign = currentHAlign;
    widget.style.justifyContent = 
        currentVAlign === 'top' ? 'flex-start' : 
        currentVAlign === 'bottom' ? 'flex-end' : 'center';

    alignButtons.forEach(btn => btn.classList.remove('active'));
    const hBtn = document.getElementById(`btn-h-${currentHAlign}`);
    const vBtn = document.getElementById(`btn-v-${currentVAlign}`);
    if (hBtn) hBtn.classList.add('active');
    if (vBtn) vBtn.classList.add('active');

    const isJustify = (currentHAlign === 'center' && currentVAlign === 'center');
    const centerHBtn = document.getElementById('btn-h-center');
    const centerVBtn = document.getElementById('btn-v-center');
    if (centerHBtn) centerHBtn.title = isJustify ? 'Justify' : 'Center Horizontal';
    if (centerVBtn) centerVBtn.title = isJustify ? 'Justify' : 'Center Vertical';

    localStorage.setItem('savedHAlign', currentHAlign);
    localStorage.setItem('savedVAlign', currentVAlign);
}

alignButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const type = e.currentTarget.dataset.type;
        const val = e.currentTarget.dataset.val;
        if (type === 'h') currentHAlign = val;
        if (type === 'v') currentVAlign = val;
        applyAlignment();
    });
});

widget.addEventListener('click', () => searchInput.focus());

// --- Load Saved Data on Boot ---
const savedWidth = localStorage.getItem('widgetWidth');
const savedHeight = localStorage.getItem('widgetHeight');
const savedTop = localStorage.getItem('widgetTop');
const savedLeft = localStorage.getItem('widgetLeft');
const savedTransform = localStorage.getItem('widgetTransform');

if (savedWidth) widget.style.width = savedWidth;
if (savedHeight) widget.style.height = savedHeight;
if (savedTop) {
    widget.style.top = savedTop;
    widget.style.left = savedLeft;
    widget.style.transform = savedTransform || 'none'; 
}

// Load Glow State
const savedGlowEnabled = localStorage.getItem('glowEnabled');
if (savedGlowEnabled !== null) {
    glowToggle.checked = savedGlowEnabled === 'true';
} else {
    glowToggle.checked = true;
}

const savedGlobalGlow = localStorage.getItem('globalGlowEnabled');
if (savedGlobalGlow !== null) {
    globalGlowToggle.checked = savedGlobalGlow === 'true';
} else {
    globalGlowToggle.checked = false;
}

const savedGlowStrength = localStorage.getItem('glowStrength');
if (savedGlowStrength !== null) {
    glowSlider.value = savedGlowStrength;
    glowInput.value = savedGlowStrength;
}

applyGlow();
applyAlignment();
applyShape(currentShape);

const initialTheme = localStorage.getItem('savedTheme') || 'theme-stealth';
document.body.className = initialTheme;
const activeBtn = document.querySelector(`.theme-btn[data-theme="${initialTheme}"]`);
if (activeBtn) activeBtn.classList.add('active');
if (glowToggle.checked) document.body.classList.add('glow-enabled');
if (globalGlowToggle.checked) document.body.classList.add('global-glow-enabled');

const savedPalette = localStorage.getItem('customPalette');
if (savedPalette) {
    const p = JSON.parse(savedPalette);
    colorBg.value = p.bg;
    colorWidget.value = p.widgetBg;
    colorAccent.value = p.accent;
    updatePalette();
} else {
    setTimeout(syncPickersToTheme, 50);
}

// --- Reset to Defaults ---
resetBtn.addEventListener('click', () => {
    localStorage.clear();
    
    document.body.style.removeProperty('--bg-color');
    document.body.style.removeProperty('--widget-bg');
    document.body.style.removeProperty('--accent-color');
    document.body.style.removeProperty('--border-color');
    
    editModeToggle.checked = false;
    document.body.classList.remove('edit-mode');
    
    widget.style.width = '600px';
    widget.style.height = '54px';
    widget.style.top = '50%';
    widget.style.left = '50%';
    widget.style.transform = 'translate(-50%, -50%)';
    
    currentHAlign = 'center';
    currentVAlign = 'center';
    applyAlignment();
    applyShape('pill'); 

    glowToggle.checked = true;
    globalGlowToggle.checked = false;
    glowSlider.value = 8;
    glowInput.value = 8;
    applyGlow();
    
    setTheme('theme-stealth');
    searchInput.value = '';
});