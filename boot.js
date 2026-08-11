(function() {
    const hasWallpaper = localStorage.getItem('hasWallpaper') === '1';
    const bgColor = localStorage.getItem('savedBgColor') || '#000000';
    const root = document.documentElement;
    
    if (hasWallpaper) {
        root.style.backgroundColor = '#050505'; // Dark foundation for cinematic fade
        root.classList.add('wallpaper-boot');
    } else {
        root.style.backgroundColor = bgColor; // Instant custom paint
        root.classList.add('instant-boot');
    }
})();