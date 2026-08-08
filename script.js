// --- Elements ---
const settingsBtn = document.getElementById('settings-btn');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const editModeToggle = document.getElementById('edit-mode-toggle');
const widget = document.getElementById('search-widget');
const dragHandle = document.querySelector('.drag-handle');
const themeButtons = document.querySelectorAll('.theme-btn');

// --- Settings Panel Toggle ---
settingsBtn.addEventListener('click', () => settingsPanel.classList.remove('hidden'));
closeSettingsBtn.addEventListener('click', () => settingsPanel.classList.add('hidden'));

// --- Theme Switching ---
themeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const theme = e.target.dataset.theme;
        document.body.className = theme; // Replace body class with chosen theme
        localStorage.setItem('savedTheme', theme); // Save to local storage
        
        // Re-apply edit mode if it was active
        if (editModeToggle.checked) document.body.classList.add('edit-mode');
    });
});

// --- Elements ---
// (Make sure to add this line near your other 'const' declarations at the top)
const searchInput = document.getElementById('search-input');
const alignButtons = document.querySelectorAll('.align-btn');

// --- Text Alignment Logic ---
alignButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const alignValue = e.target.dataset.align;
        
        // Apply the alignment directly to the search input
        searchInput.style.textAlign = alignValue;
        
        // Save the choice to local storage
        localStorage.setItem('savedAlign', alignValue);
    });
});

// Load saved alignment on boot
const savedAlign = localStorage.getItem('savedAlign');
if (savedAlign) {
    searchInput.style.textAlign = savedAlign;
}

// Load saved theme on boot
const savedTheme = localStorage.getItem('savedTheme');
if (savedTheme) {
    document.body.className = savedTheme;
}

// --- Edit Mode (Drag & Resize) ---
editModeToggle.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.classList.add('edit-mode');
    } else {
        document.body.classList.remove('edit-mode');
        // Save size and position when exiting edit mode
        localStorage.setItem('widgetWidth', widget.style.width);
        localStorage.setItem('widgetHeight', widget.style.height);
        localStorage.setItem('widgetTop', widget.style.top);
        localStorage.setItem('widgetLeft', widget.style.left);
        localStorage.setItem('widgetTransform', widget.style.transform); // Removes the exact centering
    }
});

// Load saved layout on boot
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

// --- Dragging Logic ---
let isDragging = false;
let offsetX, offsetY;

dragHandle.addEventListener('mousedown', (e) => {
    isDragging = true;
    
    // Get mouse offset relative to the widget
    const rect = widget.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    
    // Remove the center transform once the user starts dragging it manually
    widget.style.transform = 'none';
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    // Calculate new position
    let x = e.clientX - offsetX;
    let y = e.clientY - offsetY;
    
    // Apply position
    widget.style.left = `${x}px`;
    widget.style.top = `${y}px`;
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});