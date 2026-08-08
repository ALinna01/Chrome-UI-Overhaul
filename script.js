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

// --- Setup ---
settingsBtn.addEventListener('click', () => settingsPanel.classList.remove('hidden'));
closeSettingsBtn.addEventListener('click', () => settingsPanel.classList.add('hidden'));

const savedTheme = localStorage.getItem('savedTheme');
if (savedTheme) document.body.className = savedTheme;

// --- Edit Mode ---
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

// --- Dragging ---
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
const savedRadius = localStorage.getItem('savedRadius');
if (savedRadius) {
    widget.style.setProperty('--widget-radius', `${savedRadius}%`);
    radiusSlider.value = savedRadius;
}

radiusSlider.addEventListener('input', (e) => {
    const val = e.target.value;
    widget.style.setProperty('--widget-radius', `${val}%`);
    localStorage.setItem('savedRadius', val);
});

// --- Text Alignment ---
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

themeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const theme = e.target.dataset.theme;
        document.body.className = theme;
        localStorage.setItem('savedTheme', theme);
        if (editModeToggle.checked) document.body.classList.add('edit-mode');
    });
});

widget.addEventListener('click', () => searchInput.focus());
applyAlignment();

// --- Reset to Defaults ---
resetBtn.addEventListener('click', () => {
    localStorage.clear();
    
    document.body.className = 'theme-stealth';
    editModeToggle.checked = false;
    document.body.classList.remove('edit-mode');
    
    widget.style.width = '600px';
    widget.style.height = '54px';
    widget.style.top = '50%';
    widget.style.left = '50%';
    widget.style.transform = 'translate(-50%, -50%)';
    
    radiusSlider.value = 0;
    widget.style.setProperty('--widget-radius', '2px'); // Back to stealth sharp edge
    
    currentHAlign = 'left';
    currentVAlign = 'center';
    applyAlignment();
});

// --- Theme File Importer Logic ---
const dropzone = document.getElementById('theme-dropzone');
const fileInput = document.getElementById('theme-file-input');

// 1. Handle Click to upload
dropzone.addEventListener('click', () => fileInput.click());

// 2. Handle Drag and Drop visuals
dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
});
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
        processMarkdownFile(e.dataTransfer.files[0]);
    }
});

// 3. Handle File Input selection
fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
        processMarkdownFile(e.target.files[0]);
    }
});

function processMarkdownFile(file) {
    if (!file.name.endsWith('.md')) {
        alert("Please upload a Markdown (.md) file.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(evt) {
        const content = evt.target.result;
        
        // Use Regex to find the :root { ... } block inside the markdown
        const cssMatch = content.match(/:root\s*\{([\s\S]*?)\}/);
        
        if (cssMatch && cssMatch[1]) {
            const cssVariables = cssMatch[1];
            applyCustomTheme(cssVariables);
            dropzone.querySelector('span').textContent = "Theme Applied!";
            setTimeout(() => dropzone.querySelector('span').textContent = "Click or Drop .md file here", 3000);
        } else {
            alert("Could not find a valid CSS :root block in this Markdown file.");
        }
    };
    reader.readAsText(file);
}

function applyCustomTheme(cssVariables) {
    // Look for an existing custom style tag, or create one
    let styleTag = document.getElementById('custom-md-theme');
    if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.id = 'custom-md-theme';
        document.head.appendChild(styleTag);
    }
    
    // Inject the extracted variables
    styleTag.textContent = `:root { ${cssVariables} }`;
    
    // Apply the custom theme class to the body
    document.body.className = 'theme-custom';
    
    // Save state
    localStorage.setItem('savedTheme', 'theme-custom');
    localStorage.setItem('customThemeCSS', cssVariables);
}

// 4. Load saved custom theme on boot
const savedCustomCSS = localStorage.getItem('customThemeCSS');
if (savedTheme === 'theme-custom' && savedCustomCSS) {
    applyCustomTheme(savedCustomCSS);
}

// Update the Reset Button to wipe custom themes
resetBtn.addEventListener('click', () => {
    const styleTag = document.getElementById('custom-md-theme');
    if (styleTag) styleTag.remove();
    dropzone.querySelector('span').textContent = "Click or Drop .md file here";
    // ... (rest of your existing reset logic continues here)
});