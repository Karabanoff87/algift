/* =============================================
   С НОВЫМ ГОДОМ, ЛЮБИМАЯ! — скрипты
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

    // === СНЕЖИНКИ ===
    function createSnowflakes() {
        var container = document.getElementById('snowflakes');
        var chars = ['❄', '❅', '❆', '•', '◦'];

        for (var i = 0; i < 50; i++) {
            var flake = document.createElement('div');
            flake.className = 'snowflake';
            flake.textContent = chars[Math.floor(Math.random() * chars.length)];
            flake.style.left = Math.random() * 100 + '%';
            flake.style.fontSize = (Math.random() * 1.2 + 0.4) + 'em';
            flake.style.opacity = (Math.random() * 0.6 + 0.2).toString();
            flake.style.animationDuration = (Math.random() * 8 + 5) + 's';
            flake.style.animationDelay = (Math.random() * 10) + 's';
            container.appendChild(flake);
        }
    }

    // === ЗВЁЗДЫ ===
    function createStars() {
        var container = document.getElementById('stars');

        for (var i = 0; i < 80; i++) {
            var star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = (Math.random() * 3) + 's';
            star.style.animationDuration = (Math.random() * 3 + 2) + 's';
            container.appendChild(star);
        }
    }

    // === ГИРЛЯНДА ===
    function createGarland() {
        var container = document.getElementById('garlandLights');
        container.innerHTML = '';
        var count = Math.floor(window.innerWidth / 40);

        for (var i = 0; i < count; i++) {
            var light = document.createElement('div');
            light.className = 'light';
            container.appendChild(light);
        }
    }

    // === ФЕЙЕРВЕРКИ ===
    function createFirework(x, y) {
        var container = document.getElementById('fireworks');
        var colors = ['#ff4444', '#44ff44', '#4444ff', '#ffdd44', '#ff44ff', '#44ffff', '#ff8844', '#d4af37'];
        var particleCount = 30;

        for (var i = 0; i < particleCount; i++) {
            var particle = document.createElement('div');
            particle.className = 'firework-particle';

            var angle = (Math.PI * 2 / particleCount) * i;
            var velocity = 50 + Math.random() * 80;
            var tx = Math.cos(angle) * velocity;
            var ty = Math.sin(angle) * velocity;

            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');

            var color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.background = color;
            particle.style.boxShadow = '0 0 6px ' + color;

            container.appendChild(particle);

            // Удаляем частицу после завершения анимации
            (function (p) {
                setTimeout(function () { p.remove(); }, 1500);
            })(particle);
        }
    }

    // Автоматические фейерверки каждые 3 секунды
    function startAutoFireworks() {
        setInterval(function () {
            var x = Math.random() * window.innerWidth;
            var y = Math.random() * (window.innerHeight * 0.5);
            createFirework(x, y);
        }, 3000);
    }

    // Фейерверк по клику
    function enableClickFireworks() {
        document.addEventListener('click', function (e) {
            createFirework(e.clientX, e.clientY);
        });
    }

    // === АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ ===
    function revealOnScroll() {
        var reveals = document.querySelectorAll('.reveal');

        reveals.forEach(function (el) {
            var windowHeight = window.innerHeight;
            var elementTop = el.getBoundingClientRect().top;
            var revealPoint = 150;

            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('visible');
            }
        });
    }

    // === ИНИЦИАЛИЗАЦИЯ ===
    createSnowflakes();
    createStars();
    createGarland();
    startAutoFireworks();
    enableClickFireworks();
    revealOnScroll();

    window.addEventListener('scroll', revealOnScroll);

    // Обновление гирлянды при ресайзе
    var resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            createGarland();
        }, 250);
    });
});
