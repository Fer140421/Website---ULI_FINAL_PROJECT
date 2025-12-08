// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Animación de aparición al hacer scroll
const fadeInOnScroll = function() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
};

// Efecto en la navegación al hacer scroll
const handleNavbarScroll = function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = 'none';
    }
};

// Inicializar todas las funcionalidades
const initWebsite = function() {
    // Ejecutar al cargar la página
    fadeInOnScroll();
    handleNavbarScroll();
    
    // Añadir event listeners
    window.addEventListener('scroll', function() {
        fadeInOnScroll();
        handleNavbarScroll();
    });
    
    // Añadir clase a elementos que deben aparecer inmediatamente
    document.querySelectorAll('.hero-title, .hero-subtitle, .hero-cta').forEach(el => {
        if (el.classList.contains('fade-in')) {
            setTimeout(() => {
                el.classList.add('visible');
            }, 100);
        }
    });
    
    // Mejorar la experiencia de navegación
    document.addEventListener('keydown', function(e) {
        // Navegación con teclado (opcional)
        if (e.key === 'Home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (e.key === 'End') {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
    });
    
    // Manejar elementos que se cargan dinámicamente
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.addedNodes.length) {
                fadeInOnScroll();
            }
        });
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
    
    console.log('✅ Sitio cargado correctamente con todas las funcionalidades');
};

// Ejecutar cuando el DOM esté completamente cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWebsite);
} else {
    initWebsite();
}