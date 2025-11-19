// ================================
// SCROLL ANIMATIONS
// ================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar títulos y subtítulos
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.section-title, .section-subtitle, .servicio-card');
    elementsToAnimate.forEach(el => observer.observe(el));
});

// ================================
// NAVBAR SCROLL EFFECT
// ================================
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ================================
// SMOOTH SCROLL PARA ENLACES
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// CONFIGURACIÓN EMAILJS
// ================================
// Inicializar EmailJS con tu Public Key
(function() {
    emailjs.init("IPJHEd2tVcl99h0jU");
})();

// ================================
// FORM VALIDATION & SUBMISSION
// ================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores del formulario
        const formData = {
            nombre: document.getElementById('nombre').value,
            empresa: document.getElementById('empresa').value,
            email: document.getElementById('email').value,
            telefono: document.getElementById('telefono').value,
            servicio: document.getElementById('servicio').value,
            mensaje: document.getElementById('mensaje').value
        };

        // Validación básica
        if (!validateEmail(formData.email)) {
            showMessage('Por favor ingresa un email válido', 'error');
            return;
        }

        if (!validatePhone(formData.telefono)) {
            showMessage('Por favor ingresa un teléfono válido', 'error');
            return;
        }

        // Enviar formulario con EmailJS
        submitFormWithEmailJS(formData);
    });
}

function submitFormWithEmailJS(data) {
    const submitButton = document.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Enviando...';
    submitButton.disabled = true;

    // Parámetros para la plantilla de EmailJS
    const templateParams = {
        to_email: 'sierraconecta@gmail.com',
        from_name: data.nombre,
        from_empresa: data.empresa,
        from_email: data.email,
        from_telefono: data.telefono,
        servicio_interes: data.servicio,
        message: data.mensaje,
        reply_to: data.email
    };

    // Enviar email usando EmailJS con tus credenciales
    emailjs.send('service_e10wufm', 'template_pw01hzq', templateParams)
        .then(function(response) {
            console.log('Email enviado exitosamente!', response.status, response.text);
            showMessage('¡Mensaje enviado exitosamente! Te contactaremos pronto.', 'success');
            contactForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, function(error) {
            console.error('Error al enviar email:', error);
            showMessage('Hubo un error al enviar el mensaje. Por favor intenta de nuevo o contáctanos directamente por WhatsApp.', 'error');
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        });
}

function showMessage(message, type) {
    // Crear elemento de mensaje
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    
    // Estilos del mensaje
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        padding: 20px 30px;
        background: ${type === 'success' ? '#93B06E' : '#d9534f'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
        max-width: 400px;
        font-weight: 500;
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remover después de 5 segundos
    setTimeout(() => {
        messageDiv.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 500);
    }, 5000);
}

// ================================
// PARALLAX EFFECT EN HERO (DESACTIVADO PARA EVITAR EMPALME)
// ================================
// Si quieres reactivar el parallax, descomenta este código:
/*
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
});
*/

// ================================
// ANIMACIONES CSS ADICIONALES
// ================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ================================
// CONTADOR DE CARACTERES PARA TEXTAREA
// ================================
const textarea = document.getElementById('mensaje');
if (textarea) {
    const maxLength = 500;
    const counter = document.createElement('div');
    counter.className = 'char-counter';
    counter.style.cssText = `
        text-align: right;
        color: #666;
        font-size: 0.9rem;
        margin-top: 5px;
    `;
    textarea.parentNode.appendChild(counter);
    
    textarea.addEventListener('input', () => {
        const remaining = maxLength - textarea.value.length;
        counter.textContent = `${textarea.value.length} / ${maxLength} caracteres`;
        
        if (remaining < 50) {
            counter.style.color = '#d9534f';
        } else {
            counter.style.color = '#666';
        }
    });
    
    // Inicializar contador
    counter.textContent = `0 / ${maxLength} caracteres`;
}

// ================================
// MENU MOBILE (HAMBURGER)
// ================================
// Si quieres agregar un menú hamburguesa para móvil, descomenta esto:
/*
const createMobileMenu = () => {
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelector('.nav-links');
    
    // Crear botón hamburguesa
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '☰';
    hamburger.style.cssText = `
        display: none;
        background: none;
        border: none;
        font-size: 2rem;
        color: var(--azul);
        cursor: pointer;
    `;
    
    navContainer.insertBefore(hamburger, navLinks);
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // Estilos responsivos para el menú
    const mobileStyle = document.createElement('style');
    mobileStyle.textContent = `
        @media (max-width: 768px) {
            .hamburger {
                display: block !important;
            }
            .nav-links {
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background: white;
                flex-direction: column;
                padding: 20px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                transform: translateY(-100%);
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            .nav-links.active {
                transform: translateY(0);
                opacity: 1;
                visibility: visible;
            }
        }
    `;
    document.head.appendChild(mobileStyle);
};

createMobileMenu();
*/

// ================================
// LAZY LOADING DE IMÁGENES
// ================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    const lazyImages = document.querySelectorAll('img.lazy');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ================================
// CONSOLE MESSAGE
// ================================
console.log('%c Sierra Conecta ', 'background: #648D97; color: white; font-size: 20px; padding: 10px;');
console.log('%c Marketing auténtico para la Sierra Gorda ', 'color: #93B06E; font-size: 14px;');