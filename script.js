// Simple interaction for nav items
function showView(view) {
    const title = document.getElementById('main-title');
    const text = document.getElementById('main-text');
    const content = document.querySelector('.content');
    const gamesFrame = document.getElementById('games-frame');
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(i => i.classList.remove('active'));

    switch (view) {
        case 'games':
            content.style.display = 'none';
            gamesFrame.classList.remove('hidden');
            document.querySelector('.nav-item:nth-child(3)').classList.add('active');
            break;
        case 'sites':
            content.style.display = 'block';
            gamesFrame.classList.add('hidden');
            title.textContent = 'Sites';
            text.innerHTML = 'Check out our sites list: <a href="https://docs.google.com/document/d/1LsP4nSlKHTITQUavNgyIdhWZVS6o49xgix9qzQlsWa4/edit?pli=1&tab=t.0" target="_blank" rel="noopener">Unblocked Sites & Methods</a>';
            document.querySelector('.nav-item:nth-child(2)').classList.add('active');
            break;
        case 'contact':
            content.style.display = 'block';
            gamesFrame.classList.add('hidden');
            title.textContent = 'Contact Us';
            text.innerHTML = 'Contact us at <a href="mailto:jon@rgbbanana.de">jon@rgbbanana.de</a> and <a href="mailto:morrow@rgbbanana.de">morrow@rgbbanana.de</a>';
            document.querySelector('.nav-item:nth-child(4)').classList.add('active');
            break;
        default:
            content.style.display = 'block';
            gamesFrame.classList.add('hidden');
            title.textContent = 'Welcome to RGB Banana';
            text.textContent = 'The Ultimate site for unblocked games, sites, and Chromebook methods!';
            document.querySelector('.nav-item:nth-child(1)').classList.add('active');
    }
}

document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const view = item.textContent.trim().toLowerCase();
        const url = view === 'home' ? '/' : `/${view}`;
        history.pushState({ view }, '', url);
        showView(view);
    });
});

// Handle browser back/forward
window.addEventListener('popstate', (e) => {
    if (e.state && e.state.view) {
        showView(e.state.view);
    } else {
        showView('home');
    }
});

// Initialize on load
const initialPath = window.location.pathname.slice(1) || 'home';
showView(initialPath);
if (initialPath !== 'home') {
    history.replaceState({ view: initialPath }, '', window.location.pathname);
}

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