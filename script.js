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
const radiusSlider = document.getElementById('radius-slider');
const resetBtn = document.getElementById('reset-btn');
const dropzone = document.getElementById('theme-dropzone');
const fileInput = document.getElementById('theme-file-input');

// --- Setup ---
settingsBtn.addEventListener('click', () => settingsPanel.classList.remove('hidden'));
closeSettingsBtn.addEventListener('click', () => settingsPanel.classList.add('hidden'));

// --- Theme Management ---
function setTheme(themeName) {
    // If they click Custom but haven't uploaded anything yet
    if (themeName === 'theme-custom' && !localStorage.getItem('customThemeCSS')) {
        alert("Please upload a .css theme file first!");
        return;
    }

    document.body.className = themeName;
    localStorage.setItem('savedTheme', themeName);

    // Update active UI classes for theme buttons
    themeButtons.forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.theme-btn[data-theme="${themeName}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    // Re-apply edit mode if it was active
    if (editModeToggle.checked) document.body.classList.add('edit-mode');
}

// Attach listeners to theme buttons
themeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        setTheme(e.target.dataset.theme);
    });
});

// --- CSS Theme Importer Logic ---
if (dropzone && fileInput) {
    dropzone.addEventListener('click', () => fileInput.click());

    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files.length) processCSSFile(e.dataTransfer.files[0]);
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) processCSSFile(e.target.files[0]);
    });
}

function processCSSFile(file) {
    if (!file.name.endsWith('.css')) {
        alert("Please upload a standard CSS (.css) file.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(evt) {
        const cssContent = evt.target.result;
        applyCustomTheme(cssContent);
        
        dropzone.querySelector('span').textContent = "Theme Applied!";
        setTimeout(() => dropzone.querySelector('span').textContent = "Click or Drop .css file here", 3000);
    };
    reader.readAsText(file);
}

function applyCustomTheme(cssContent) {
    let styleTag = document.getElementById('custom-css-theme');
    if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.id = 'custom-css-theme';
        document.head.appendChild(styleTag);
    }
    
    // This perfectly overwrites any previous CSS file uploaded
    styleTag.textContent = cssContent; 
    localStorage.setItem('customThemeCSS', cssContent);
    
    // Instantly switch to the custom theme
    setTheme('theme-custom');
}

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

// --- Shape (Border Radius) ---
radiusSlider.addEventListener('input', (e) => {
    const val = e.target.value;
    widget.style.setProperty('--widget-radius', `${val}%`);
    localStorage.setItem('savedRadius', val);
});

// --- Text Alignment Logic ---
let currentHAlign = localStorage.getItem('savedHAlign') || 'left';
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
const savedRadius = localStorage.getItem('savedRadius');

if (savedWidth) widget.style.width = savedWidth;
if (savedHeight) widget.style.height = savedHeight;
if (savedTop) {
    widget.style.top = savedTop;
    widget.style.left = savedLeft;
    widget.style.transform = savedTransform || 'none'; 
}
if (savedRadius) {
    widget.style.setProperty('--widget-radius', `${savedRadius}%`);
    radiusSlider.value = savedRadius;
}

applyAlignment();

const savedCustomCSS = localStorage.getItem('customThemeCSS');
if (savedCustomCSS) {
    // Just create the tag in the background so it's ready if they switch to it
    let styleTag = document.createElement('style');
    styleTag.id = 'custom-css-theme';
    styleTag.textContent = savedCustomCSS;
    document.head.appendChild(styleTag);
}

// Trigger initial theme load
const initialTheme = localStorage.getItem('savedTheme') || 'theme-stealth';
setTheme(initialTheme);


// --- Reset to Defaults ---
resetBtn.addEventListener('click', () => {
    localStorage.clear();
    
    // Wipe custom stylesheet completely on a factory reset
    const styleTag = document.getElementById('custom-css-theme');
    if (styleTag) styleTag.remove();
    if (dropzone) dropzone.querySelector('span').textContent = "Click or Drop .css file here";
    
    editModeToggle.checked = false;
    document.body.classList.remove('edit-mode');
    
    widget.style.width = '600px';
    widget.style.height = '54px';
    widget.style.top = '50%';
    widget.style.left = '50%';
    widget.style.transform = 'translate(-50%, -50%)';
    
    radiusSlider.value = 0;
    widget.style.setProperty('--widget-radius', '2px'); 
    
    currentHAlign = 'left';
    currentVAlign = 'center';
    applyAlignment();
    
    setTheme('theme-stealth');
});