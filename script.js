document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const toggle = document.getElementById('themeToggle');

    function setTheme(theme) {
        if (theme === 'light') {
            body.classList.add('light-mode');
            toggle.classList.add('light');
            toggle.classList.remove('dark');
            toggle.setAttribute('aria-pressed', 'true');
            toggle.textContent = '🌙';
            localStorage.setItem('netflixTheme', 'light');
        } else {
            body.classList.remove('light-mode');
            toggle.classList.add('dark');
            toggle.classList.remove('light');
            toggle.setAttribute('aria-pressed', 'false');
            toggle.textContent = '☀️';
            localStorage.setItem('netflixTheme', 'dark');
        }
    }

    const savedTheme = localStorage.getItem('netflixTheme');

    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        setTheme(prefersLight ? 'light' : 'dark');
    }

    toggle.addEventListener('click', () => {
        setTheme(body.classList.contains('light-mode') ? 'dark' : 'light');
    });
});