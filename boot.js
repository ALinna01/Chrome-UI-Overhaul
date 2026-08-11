(function() {
    const hasWallpaper = localStorage.getItem('hasWallpaper') === '1';
    const bgColor = localStorage.getItem('savedBgColor') || '#000000';
    const root = document.documentElement;
    
    if (hasWallpaper) {
        root.style.backgroundColor = '#050505'; 
        root.classList.add('wallpaper-boot');
    } else {
        root.style.backgroundColor = bgColor; 
        root.classList.add('instant-boot');
    }
})();