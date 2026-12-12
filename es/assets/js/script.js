// --- Lógica de Biografía (Ver más / Ver menos | See More / See Less) ---
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('see-more-btn');
    const content = document.getElementById('bio-hidden-content');

    if (btn && content) {
        const isEs = (document.documentElement.lang || '').toLowerCase().startsWith('es');
        const labelMore = btn.dataset.more || (isEs ? 'Ver más' : 'See More');
        const labelLess = btn.dataset.less || (isEs ? 'Ver menos' : 'See Less');

        const isInitiallyOpen =
            content.style.display === 'block' ||
            window.getComputedStyle(content).display === 'block';

        btn.textContent = isInitiallyOpen ? labelLess : labelMore;
        btn.setAttribute('aria-expanded', String(isInitiallyOpen));

        btn.addEventListener('click', () => {
            const isOpen =
                content.style.display === 'block' ||
                window.getComputedStyle(content).display === 'block';

            content.style.display = isOpen ? 'none' : 'block';
            btn.textContent = isOpen ? labelMore : labelLess;
            btn.setAttribute('aria-expanded', String(!isOpen));
        });
    }

    // --- Nexo Discreto - Importador de Módulos Académicos ---
    const contenedor = document.getElementById('contenedor-modulos');
    if (contenedor) {
        fetch('aprendizaje.html')
            .then(response => {
                if (!response.ok) throw new Error('Archivo no encontrado');
                return response.text();
            })
            .then(data => {
                contenedor.innerHTML = data;
            })
            .catch(error => {
                console.error('Error detallado:', error);
                contenedor.innerHTML = "<p style='color:white;'>Error al cargar los módulos. Revisa la consola (F12).</p>";
            });
    }
});

// --- Lógica de Perfiles Académicos (Footer) ---
function toggleAcademic() {
    const moreLogos = document.getElementById('more-academic');
    const icon = document.getElementById('academic-icon');
    const btnAcademic = document.querySelector('.btn-show-more');

    if (!moreLogos || !icon || !btnAcademic) return;

    const isOpen = moreLogos.style.display === 'flex';
    moreLogos.style.display = isOpen ? 'none' : 'flex';
    icon.textContent = isOpen ? '+' : '−';
    btnAcademic.style.borderColor = isOpen ? '#444' : '#fff';
}