/* =========================================================
   MAIN APP LOGIC
   Author: Dev.Angelina
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
    // Запускаем все модули по очереди
    initMatrixRain();
    initMobileMenu();
    initDiplomaModal();
    initPageTransitions();
    
    // Плавное появление контента после загрузки
    setTimeout(() => document.body.classList.add('loaded'), 10);
});


/* =========================================================
   1. MATRIX RAIN EFFECT (CANVAS)
   ========================================================= */
function initMatrixRain() {
    const canvas = document.getElementById("matrix-rain");
    if (!canvas) return; // Если канваса нет, выходим, чтобы не было ошибок

    const ctx = canvas.getContext("2d");
    const fontSize = 14;
    const chars = "01"; // Твоя бинарная магия
    let drops = [];

    // Настройка размеров
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        // Пересчитываем колонки при ресайзе
        const columns = canvas.width / fontSize;
        drops = [];
        for (let x = 0; x < columns; x++) {
            drops[x] = Math.random() * -100; // Разбрасываем капли по высоте
        }
    }

    // Рисуем кадр
    function draw() {
        // Полупрозрачный фон для эффекта шлейфа
        ctx.fillStyle = "rgba(6, 5, 14, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#a855ff"; // Твой любимый неон 💜
        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
            const text = chars.charAt(Math.floor(Math.random() * chars.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            // Сброс капли наверх (рандомно)
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    // Запуск
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    setInterval(draw, 95); // 30 FPS cinematic look
}


/* =========================================================
   2. MOBILE MENU (BURGER)
   ========================================================= */
function initMobileMenu() {
    const burger = document.querySelector('.burger-menu');
    const navLinks = document.querySelector('.nav-links');

    if (!burger || !navLinks) return;

    // Открытие/Закрытие
    burger.addEventListener('click', () => {
        const isActive = burger.classList.toggle('active');
        navLinks.classList.toggle('active');
        // Блокируем скролл фона, если меню открыто
        document.body.style.overflow = isActive ? 'hidden' : '';
    });

    // Закрытие при клике на ссылку (чтобы меню уехало)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}


/* =========================================================
   3. DIPLOMA MODAL (POPUP)
   ========================================================= */
function initDiplomaModal() {
    const trigger = document.getElementById('diploma-trigger');
    const modal = document.getElementById('diplomaModal');
    const closeBtn = document.querySelector('.close-modal');

    if (!trigger || !modal) return;

    const closeModal = () => modal.classList.remove('is-open');
    const openModal = () => modal.classList.add('is-open');

    // События
    trigger.addEventListener('click', openModal);
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Закрытие по клику на темный фон
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Закрытие по Escape (для удобства)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
}


/* =========================================================
   4. PAGE TRANSITIONS (FADE IN/OUT)
   ========================================================= */
function initPageTransitions() {
    const links = document.querySelectorAll('a');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Фильтруем ссылки: нам нужны только переходы между страницами (не якоря)
            const isInternalAnchor = href.startsWith('#');
            const isMailOrTel = href.startsWith('mailto:') || href.startsWith('tel:');
            const isNewTab = link.target === '_blank';

            if (!isInternalAnchor && !isMailOrTel && !isNewTab && href) {
                e.preventDefault(); // Стоп, не переходим сразу
                
                // Убираем класс видимости -> запускаем анимацию fade out
                document.body.classList.remove('loaded');

                // Ждем пока пройдет анимация (500мс из CSS), потом переходим
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            }
        });
    });
}
