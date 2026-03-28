// Luz interativa seguindo o mouse
// Mantém o efeito de luz do CSS por meio de variáveis customizadas
document.addEventListener("mousemove", e => {
    document.body.style.setProperty("--x", `${e.clientX}px`);
    document.body.style.setProperty("--y", `${e.clientY}px`);
});

const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
    const isLight = theme === 'light';
    document.body.classList.toggle('light-theme', isLight);
    themeToggle.textContent = isLight ? 'Modo escuro' : 'Modo claro';
    localStorage.setItem('site-theme', theme);
}

function loadTheme() {
    const saved = localStorage.getItem('site-theme');
    applyTheme(saved === 'light' ? 'light' : 'dark');
}

themeToggle.addEventListener('click', () => {
    const current = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    applyTheme(current === 'light' ? 'dark' : 'light');
});

loadTheme();

function selectProfile(name, image) {
    localStorage.setItem('activeProfile', JSON.stringify({ name: name, image: image }));
    // Redirecionamento já é feito pelo href
}

// Fade-in do conteúdo ao carregar
window.addEventListener("load", () => {
    document.querySelector("main").style.opacity = "1";
});