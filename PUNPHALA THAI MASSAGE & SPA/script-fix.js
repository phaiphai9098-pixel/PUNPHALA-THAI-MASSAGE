function safeAddListener(element, event, handler) {
    if (element) {
        element.addEventListener(event, handler);
    }
}

function openModal(modal) {
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeModal(modal) {
    if (modal) {
        modal.style.display = 'none';
    }
}

function handleLogin(event) {
    if (event && event.preventDefault) {
        event.preventDefault();
    }
    closeModal(document.getElementById('login-modal'));
    alert('Login successful (demo only)');
    return false;
}

function handleRegister(event) {
    if (event && event.preventDefault) {
        event.preventDefault();
    }
    closeModal(document.getElementById('register-modal'));
    alert('Registration successful (demo only)');
    return false;
}

window.handleLogin = handleLogin;
window.handleRegister = handleRegister;

document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    let currentPage = window.location.pathname.split('/').pop();
    if (!currentPage) {
        currentPage = 'index.html';
    }
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (href === 'index.html' && currentPage === 'index.html')) {
            link.classList.add('active');
        }
    });

    const promoModal = document.getElementById('promo-modal');
    const closePromoButton = document.getElementById('close-promo');
    if (promoModal) {
        safeAddListener(closePromoButton, 'click', () => closeModal(promoModal));
        safeAddListener(promoModal, 'click', event => {
            if (event.target === promoModal) {
                closeModal(promoModal);
            }
        });
    }

    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');
    const openLogin = document.getElementById('open-login');
    const openRegister = document.getElementById('open-register');
    const closeLogin = document.getElementById('close-login');
    const closeRegister = document.getElementById('close-register');
    const switchToRegister = document.getElementById('switch-to-register');
    const switchToLogin = document.getElementById('switch-to-login');

    if (openLogin) safeAddListener(openLogin, 'click', event => { event.preventDefault(); openModal(loginModal); });
    if (openRegister) safeAddListener(openRegister, 'click', event => { event.preventDefault(); openModal(registerModal); });
    if (closeLogin) safeAddListener(closeLogin, 'click', () => closeModal(loginModal));
    if (closeRegister) safeAddListener(closeRegister, 'click', () => closeModal(registerModal));
    if (loginModal) safeAddListener(loginModal, 'click', event => { if (event.target === loginModal) closeModal(loginModal); });
    if (registerModal) safeAddListener(registerModal, 'click', event => { if (event.target === registerModal) closeModal(registerModal); });
    if (switchToRegister) safeAddListener(switchToRegister, 'click', event => { event.preventDefault(); closeModal(loginModal); openModal(registerModal); });
    if (switchToLogin) safeAddListener(switchToLogin, 'click', event => { event.preventDefault(); closeModal(registerModal); openModal(loginModal); });

    const bookingModal = document.getElementById('booking-modal');
    const openBookingButtons = document.querySelectorAll('.open-booking-btn');
    const closeBookingButton = document.getElementById('close-booking');
    if (bookingModal && openBookingButtons.length) {
        openBookingButtons.forEach(button => safeAddListener(button, 'click', event => { event.preventDefault(); openModal(bookingModal); }));
        safeAddListener(closeBookingButton, 'click', () => closeModal(bookingModal));
        safeAddListener(bookingModal, 'click', event => { if (event.target === bookingModal) closeModal(bookingModal); });
    }
});
