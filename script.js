// Simple interaction for nav items
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        const title = document.getElementById('main-title');
        const text = document.getElementById('main-text');

        switch (item.textContent.trim()) {
            case 'Contact':
                title.textContent = 'Contact Us';
                text.innerHTML = 'Contact us at <a href="mailto:jon@rgbbanana.de">jon@rgbbanana.de</a> and <a href="mailto:morrow@rgbbanana.de">morrow@rgbbanana.de</a>';
                break;
            case 'Sites':
                title.textContent = 'Sites';
                text.innerHTML = 'Check out our sites list: <a href="https://docs.google.com/document/d/1LsP4nSlKHTITQUavNgyIdhWZVS6o49xgix9qzQlsWa4/edit?pli=1&tab=t.0" target="_blank" rel="noopener">Unblocked Sites & Methods</a>';
                break;
            case 'Games':
                title.textContent = 'Games';
                text.textContent = 'Check out Morrow with over 2900 games';
                break;
            default:
                title.textContent = 'Welcome to RGB Banana';
                text.textContent = 'The Ultimate site for unblocked games, sites, and Chromebook methods!';
        }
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