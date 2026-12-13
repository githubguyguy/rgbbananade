// Simple interaction for nav items
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});

// Add scroll effect to top bar
window.addEventListener('scroll', () => {
    const topBar = document.querySelector('.top-bar');
    if (window.scrollY > 50) {
        topBar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        topBar.style.background = 'rgba(0, 0, 0, 0.9)';
    }
});

// Log when page loads
console.log('RGB Banana loaded 🍌');