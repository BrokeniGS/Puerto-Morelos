// Inicializar Iconos Lucide
lucide.createIcons();

// Efecto de Burbujas de fondo
function createBubbles() {
    const container = document.body;
    const bubbleCount = 15;
    
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        const size = Math.random() * 30 + 10 + 'px';
        bubble.style.width = size;
        bubble.style.height = size;
        bubble.style.left = Math.random() * 100 + 'vw';
        bubble.style.animationDuration = Math.random() * 4 + 6 + 's';
        bubble.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(bubble);
    }
}

// Animación al hacer Scroll
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
}

// Control del Navbar al Scroll
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('glass-dark', 'py-4');
        nav.classList.remove('py-6');
    } else {
        nav.classList.remove('glass-dark', 'py-4');
        nav.classList.add('py-6');
    }
    revealOnScroll();
});

// Animaciones iniciales Hero y Burbujas al cargar la ventana
window.onload = () => {
    document.getElementById('hero-subtitle').style.opacity = '1';
    document.getElementById('hero-subtitle').style.transform = 'translateY(0)';
    
    setTimeout(() => {
        document.getElementById('hero-title').style.opacity = '1';
        document.getElementById('hero-title').style.transform = 'translateY(0)';
    }, 300);

    setTimeout(() => {
        document.getElementById('hero-btns').style.opacity = '1';
        document.getElementById('hero-btns').style.transform = 'translateY(0)';
    }, 600);

    createBubbles();
    revealOnScroll();
};

// Menú Móvil (Toggle dropdown)
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenuDropdown = document.getElementById('mobile-menu-dropdown');
if (menuBtn && mobileMenuDropdown) {
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('rotate-90');
        mobileMenuDropdown.classList.toggle('hidden');
    });
}

// Cerrar menú móvil al hacer click en un enlace
document.querySelectorAll('#mobile-menu-dropdown a, #mobile-menu-dropdown button').forEach(link => {
    link.addEventListener('click', () => {
        if (mobileMenuDropdown) mobileMenuDropdown.classList.add('hidden');
        if (menuBtn) menuBtn.classList.remove('rotate-90');
    });
});


/* ==================== CONTROL DEL DROPDOWN (HONORABLE AYUNTAMIENTO) ==================== */
const ayuntamientoBtn = document.getElementById('nav-ayuntamiento-btn');
const ayuntamientoDropdown = document.getElementById('ayuntamiento-dropdown');

if (ayuntamientoBtn && ayuntamientoDropdown) {
    ayuntamientoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        ayuntamientoDropdown.classList.toggle('show');
    });

    // Cerrar dropdown si se hace click fuera
    document.addEventListener('click', () => {
        ayuntamientoDropdown.classList.remove('show');
    });
}


/* ==================== CONTROL DE MODALES INTERACTIVOS ==================== */

// MODAL 1: AYUNTAMIENTO (Directorio Municipal, Valores, Información General)
const ayuntamientoModal = document.getElementById('ayuntamiento-modal');
const ayuntamientoModalContent = document.getElementById('ayuntamiento-modal-content');

// Función global para abrir el modal del ayuntamiento
window.openAyuntamientoModal = function(section) {
    let contentHtml = '';
    
    if (section === 'directorio') {
        contentHtml = `
            <h3 class="text-3xl font-bold mb-4 text-white italic flex items-center gap-2">
                <i data-lucide="users" class="text-cyan-400"></i> Directorio Municipal
            </h3>
            <p class="text-gray-400 text-sm mb-6">Integrantes del Cabildo y Gobernación de Puerto Morelos.</p>
            <div class="space-y-4">
                <div class="bg-white/5 border border-white/10 p-4 rounded-2xl flex justify-between items-center">
                    <div>
                        <h4 class="font-bold text-white">C. Blanca Merari Tziu Muñoz</h4>
                        <p class="text-xs text-cyan-400 uppercase tracking-widest font-bold">Presidenta Municipal</p>
                    </div>
                    <span class="text-xs bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full font-bold">Titular</span>
                </div>
                <div class="bg-white/5 border border-white/10 p-4 rounded-2xl flex justify-between items-center">
                    <div>
                        <h4 class="font-bold text-white">Lic. José de Jesús Espinosa Payán</h4>
                        <p class="text-xs text-cyan-400 uppercase tracking-widest font-bold">Secretario General</p>
                    </div>
                    <span class="text-xs bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full font-bold">Secretaría</span>
                </div>
                <div class="bg-white/5 border border-white/10 p-4 rounded-2xl flex justify-between items-center">
                    <div>
                        <h4 class="font-bold text-white">C.P. Ana Isabel Luna García</h4>
                        <p class="text-xs text-cyan-400 uppercase tracking-widest font-bold">Síndico Municipal</p>
                    </div>
                    <span class="text-xs bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full font-bold">Sindicatura</span>
                </div>
            </div>
        `;
    } else if (section === 'valores') {
        contentHtml = `
            <h3 class="text-3xl font-bold mb-4 text-white italic flex items-center gap-2">
                <i data-lucide="shield-check" class="text-cyan-400"></i> Valores Municipales
            </h3>
            <p class="text-gray-400 text-sm mb-6">Los pilares éticos que guían nuestra administración pública.</p>
            <div class="grid sm:grid-cols-2 gap-4">
                <div class="glass p-4 rounded-2xl">
                    <h4 class="font-bold text-cyan-300 flex items-center gap-1"><i data-lucide="check" class="w-4 h-4"></i> Transparencia</h4>
                    <p class="text-xs text-gray-300 mt-1">Garantizamos el acceso claro e inmediato a la información pública.</p>
                </div>
                <div class="glass p-4 rounded-2xl">
                    <h4 class="font-bold text-cyan-300 flex items-center gap-1"><i data-lucide="check" class="w-4 h-4"></i> Compromiso</h4>
                    <p class="text-xs text-gray-300 mt-1">Dedicación plena y profesional para elevar la calidad de vida ciudadana.</p>
                </div>
                <div class="glass p-4 rounded-2xl">
                    <h4 class="font-bold text-cyan-300 flex items-center gap-1"><i data-lucide="check" class="w-4 h-4"></i> Honestidad</h4>
                    <p class="text-xs text-gray-300 mt-1">Conducirse con rectitud, ética e integridad en todas las funciones.</p>
                </div>
                <div class="glass p-4 rounded-2xl">
                    <h4 class="font-bold text-cyan-300 flex items-center gap-1"><i data-lucide="check" class="w-4 h-4"></i> Inclusión</h4>
                    <p class="text-xs text-gray-300 mt-1">Un gobierno abierto e incluyente para todos los sectores sociales sin distinción.</p>
                </div>
            </div>
        `;
    } else if (section === 'info') {
        contentHtml = `
            <h3 class="text-3xl font-bold mb-4 text-white italic flex items-center gap-2">
                <i data-lucide="info" class="text-cyan-400"></i> Información General
            </h3>
            <p class="text-gray-400 text-sm mb-6">Datos de interés general de nuestro municipio.</p>
            <div class="space-y-4">
                <p class="text-sm text-gray-300">
                    <strong>Ubicación:</strong> Zona norte del Estado de Quintana Roo, limitando al norte con Benito Juárez y al sur con Solidaridad.
                </p>
                <p class="text-sm text-gray-300">
                    <strong>Población aproximada:</strong> 37,000 habitantes en crecimiento constante gracias a su gran auge eco-turístico.
                </p>
                <p class="text-sm text-gray-300">
                    <strong>Clima:</strong> Cálido subhúmedo con temperatura media anual de 26°C. El lugar idóneo para visitar todo el año.
                </p>
            </div>
        `;
    }

    if (ayuntamientoModal && ayuntamientoModalContent) {
        ayuntamientoModalContent.innerHTML = contentHtml;
        ayuntamientoModal.classList.remove('hidden');
        // Reinicializar los iconos en el contenido dinámico del modal
        lucide.createIcons();
    }
    if (ayuntamientoDropdown) {
        ayuntamientoDropdown.classList.remove('show');
    }
};

window.closeAyuntamientoModal = function() {
    if (ayuntamientoModal) {
        ayuntamientoModal.classList.add('hidden');
    }
};

// MODAL 2: DIRECTORIO GENERAL
const directorioModal = document.getElementById('directorio-modal');
const navDirectorioBtn = document.getElementById('nav-directorio-btn');
const mobileDirectorioBtn = document.getElementById('mobile-directorio-btn');
const closeDirectorioBtn = document.getElementById('close-directorio-btn');

const openDirectorioModal = () => {
    if (directorioModal) directorioModal.classList.remove('hidden');
    if (mobileMenuDropdown) mobileMenuDropdown.classList.add('hidden');
    if (menuBtn) menuBtn.classList.remove('rotate-90');
};

const closeDirectorioModal = () => {
    if (directorioModal) directorioModal.classList.add('hidden');
};

if (navDirectorioBtn) navDirectorioBtn.addEventListener('click', openDirectorioModal);
if (mobileDirectorioBtn) mobileDirectorioBtn.addEventListener('click', openDirectorioModal);
if (closeDirectorioBtn) closeDirectorioBtn.addEventListener('click', closeDirectorioModal);

// MODAL 3: HISTORIA
const historiaModal = document.getElementById('historia-modal');
const navHistoriaBtn = document.getElementById('nav-historia-btn');
const mobileHistoriaBtn = document.getElementById('mobile-historia-btn');
const closeHistoriaBtn = document.getElementById('close-historia-btn');

const openHistoriaModal = () => {
    if (historiaModal) historiaModal.classList.remove('hidden');
    if (mobileMenuDropdown) mobileMenuDropdown.classList.add('hidden');
    if (menuBtn) menuBtn.classList.remove('rotate-90');
};

const closeHistoriaModal = () => {
    if (historiaModal) historiaModal.classList.add('hidden');
};

if (navHistoriaBtn) navHistoriaBtn.addEventListener('click', openHistoriaModal);
if (mobileHistoriaBtn) mobileHistoriaBtn.addEventListener('click', openHistoriaModal);
if (closeHistoriaBtn) closeHistoriaBtn.addEventListener('click', closeHistoriaModal);


// MODAL 4: LOGIN / REGISTRO
const authModal = document.getElementById('auth-modal');
const navLoginBtn = document.getElementById('nav-login-btn');
const mobileLoginBtn = document.getElementById('mobile-login-btn');
const closeModalBtn = document.getElementById('close-modal-btn');

const loginSection = document.getElementById('login-section');
const registerSection = document.getElementById('register-section');

const toRegisterBtn = document.getElementById('to-register-btn');
const toLoginBtn = document.getElementById('to-login-btn');

const openAuthModal = () => {
    if (authModal) {
        authModal.classList.remove('hidden');
        showLoginSection();
    }
};

const closeAuthModal = () => {
    if (authModal) authModal.classList.add('hidden');
};

const showRegisterSection = () => {
    if (loginSection) loginSection.classList.add('hidden');
    if (registerSection) registerSection.classList.remove('hidden');
};

const showLoginSection = () => {
    if (registerSection) registerSection.classList.add('hidden');
    if (loginSection) loginSection.classList.remove('hidden');
};

if (navLoginBtn) navLoginBtn.addEventListener('click', openAuthModal);
if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', openAuthModal);
if (closeModalBtn) closeModalBtn.addEventListener('click', closeAuthModal);
if (toRegisterBtn) toRegisterBtn.addEventListener('click', showRegisterSection);
if (toLoginBtn) toLoginBtn.addEventListener('click', showLoginSection);

// Cierres automáticos al hacer clic en el fondo oscuro/exterior de los modales
window.addEventListener('click', (e) => {
    if (e.target === authModal) closeAuthModal();
    if (e.target === ayuntamientoModal) closeAyuntamientoModal();
    if (e.target === directorioModal) closeDirectorioModal();
    if (e.target === historiaModal) closeHistoriaModal();
});


/* ==================== ENVÍOS DE FORMULARIOS POR API (FLASK COMPATIBLE) ==================== */
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (loginError) loginError.classList.add('hidden');

        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (data.success) {
                alert(data.message);
                const btnContent = document.getElementById('nav-login-btn');
                btnContent.innerHTML = `<i data-lucide="log-out" class="w-4 h-4"></i> SALIR`;
                lucide.createIcons();
                
                btnContent.onclick = () => {
                    window.location.reload();
                };
                
                closeAuthModal();
            } else {
                if (loginError) {
                    loginError.textContent = data.message;
                    loginError.classList.remove('hidden');
                }
            }
        } catch (err) {
            console.error(err);
            if (loginError) {
                loginError.textContent = 'Ocurrió un error en la conexión.';
                loginError.classList.remove('hidden');
            }
        }
    });
}

const registerForm = document.getElementById('register-form');
const registerStatus = document.getElementById('register-status');

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (registerStatus) registerStatus.classList.add('hidden');

        const nombre = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;

        try {
            const response = await fetch('/api/registro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, email, password })
            });

            const data = await response.json();

            if (data.success) {
                if (registerStatus) {
                    registerStatus.textContent = data.message;
                    registerStatus.className = "text-green-400 text-xs font-bold block";
                }
                registerForm.reset();
                setTimeout(() => {
                    showLoginSection();
                }, 2000);
            } else {
                if (registerStatus) {
                    registerStatus.textContent = data.message;
                    registerStatus.className = "text-red-400 text-xs font-bold block";
                }
            }
        } catch (err) {
            console.error(err);
            if (registerStatus) {
                registerStatus.textContent = 'Ocurrió un error al crear la cuenta.';
                registerStatus.className = "text-red-400 text-xs font-bold block";
            }
        }
    });
}

const newsletterForm = document.getElementById('newsletter-form');
const newsletterMsg = document.getElementById('newsletter-msg');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (newsletterMsg) newsletterMsg.classList.add('hidden');

        const email = document.getElementById('newsletter-email').value;

        try {
            const response = await fetch('/api/contacto', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (data.success) {
                if (newsletterMsg) {
                    newsletterMsg.textContent = data.message;
                    newsletterMsg.className = "text-cyan-400 text-xs mt-3 block font-bold";
                }
                newsletterForm.reset();
            } else {
                if (newsletterMsg) {
                    newsletterMsg.textContent = data.message;
                    newsletterMsg.className = "text-red-400 text-xs mt-3 block font-bold";
                }
            }
        } catch (err) {
            console.error(err);
            if (newsletterMsg) {
                newsletterMsg.textContent = 'Ocurrió un error al enviar tu suscripción.';
                newsletterMsg.className = "text-red-400 text-xs mt-3 block font-bold";
            }
        }
    });
}