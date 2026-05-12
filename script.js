// --- Selección de elementos del DOM ---
const themeToggle = document.getElementById('theme-toggle');
const fontIncrease = document.getElementById('font-increase');
const fontDecrease = document.getElementById('font-decrease');
const htmlElement = document.documentElement;

// --- Funcionalidad Modo Oscuro ---
// Verificamos si ya hay un tema guardado en el navegador
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
    const theme = htmlElement.getAttribute('data-theme');
    const newTheme = theme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme); // Guardamos preferencia
});

// --- Funcionalidad Tamaño de Fuente ---
// Tamaños mínimo (14px), normal (16px) y máximo (22px)
const sizes = [14, 16, 18, 20, 22];
let currentSizeIndex = sizes.indexOf(parseInt(localStorage.getItem('fontSize')) || 16);

// Aplicamos tamaño guardado al cargar la página
if (localStorage.getItem('fontSize')) {
    htmlElement.style.fontSize = localStorage.getItem('fontSize') + 'px';
}

fontIncrease.addEventListener('click', () => {
    if (currentSizeIndex < sizes.length - 1) {
        currentSizeIndex++;
        updateFontSize();
    }
});

fontDecrease.addEventListener('click', () => {
    if (currentSizeIndex > 0) {
        currentSizeIndex--;
        updateFontSize();
    }
});

function updateFontSize() {
    const newSize = sizes[currentSizeIndex];
    htmlElement.style.fontSize = newSize + 'px';
    localStorage.setItem('fontSize', newSize); // Guardamos preferencia
}

// --- Botón Volver Arriba (aparece en páginas largas) ---
const btnTop = document.createElement('button');
btnTop.innerHTML = '↑';
btnTop.classList.add('btn-access');
btnTop.style.position = 'fixed';
btnTop.style.bottom = '20px';
btnTop.style.right = '20px';
btnTop.style.borderRadius = '50%';
btnTop.style.opacity = '0';
btnTop.style.visibility = 'hidden';
btnTop.style.transition = 'all 0.3s';
document.body.appendChild(btnTop);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        btnTop.style.opacity = '1';
        btnTop.style.visibility = 'visible';
    } else {
        btnTop.style.opacity = '0';
        btnTop.style.visibility = 'hidden';
    }
});

btnTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});