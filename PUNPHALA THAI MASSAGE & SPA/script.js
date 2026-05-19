// ดักจับเหตุการณ์เมื่อ HTML โหลดเสร็จทั้งหมด
document.addEventListener("DOMContentLoaded", function() {

    // ==========================================
    // 1. Smooth Scrolling (เลื่อนหน้าจอนุ่มนวล)
    // ==========================================
    // เลือกทุกลิงก์ที่ชี้ไปที่ ID ภายในหน้าเดียวกัน (เริ่มด้วย #)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // ยกเลิกการโดดพรวดปกติ

            const targetId = this.getAttribute('href');
            if(targetId === "#") return; // ถ้าเป็นแค่ # เปล่าๆ ไม่ต้องทำอะไร

            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth', // สั่งให้เลื่อนนุ่มนวล
                    block: 'start'
                });
            }
        });
    });

    // ==========================================
    // 2. Active Menu State (เน้นเมนูหน้าปัจจุบัน)
    // ==========================================
    // หา URL ปัจจุบัน
    const currentUrl = window.location.href;
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    // เลือกทุกลิงก์ในเมนู
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        // ถ้า URL ของลิงก์ตรงกับ URL ปัจจุบัน
        if (currentUrl.includes(link.getAttribute('href'))) {
            // เติม class 'active' (ที่เราเขียนเส้นใต้ทองไว้ใน CSS)
            link.classList.add('active');
        } else {
            // ป้องกันหน้าแรกวินิจฉัยผิดพลาด (ถ้าอยู่หน้า root)
            if(currentUrl.endsWith('/') && link.getAttribute('href') === 'index.html'){
                 link.classList.add('active');
            }
        }
    });

    // ==========================================
    // 3. ป๊อปอัป Login/Register (JS เดิมที่คุณมี)
    // ==========================================
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');
    const openLogin = document.getElementById('open-login');
    const openRegister = document.getElementById('open-register');
    const closeLogin = document.getElementById('close-login');
    const closeRegister = document.getElementById('close-register');
    const switchToRegister = document.getElementById('switch-to-register');
    const switchToLogin = document.getElementById('switch-to-login');

    // ฟังก์ชันช่วยเปิด/ปิด
    function openModal(modal) { if (modal) modal.style.display = 'flex'; }
    function closeModal(modal) { if (modal) modal.style.display = 'none'; }

    // Event Listeners (ตรวจสอบความมีอยู่ก่อนเพื่อป้องกัน Error)
    if(openLogin) openLogin.addEventListener('click', (e) => { e.preventDefault(); openModal(loginModal); });
    if(openRegister) openRegister.addEventListener('click', (e) => { e.preventDefault(); openModal(registerModal); });
    if(closeLogin) closeLogin.addEventListener('click', () => closeModal(loginModal));
    if(closeRegister) closeRegister.addEventListener('click', () => closeModal(registerModal));

    // ปิดเมื่อคลิกพื้นหลัง
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) closeModal(loginModal);
        if (e.target === registerModal) closeModal(registerModal);
    });

    // สลับหน้า Modal
    if(switchToRegister) switchToRegister.addEventListener('click', (e) => { e.preventDefault(); closeModal(loginModal); openModal(registerModal); });
    if(switchToLogin) switchToLogin.addEventListener('click', (e) => { e.preventDefault(); closeModal(registerModal); openModal(loginModal); });

});