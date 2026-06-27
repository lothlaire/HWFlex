const burgerMenu = document.getElementById('burgerMenu');
        const navMenu = document.getElementById('navMenu');

        burgerMenu.addEventListener('click', () => {
            burgerMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
            // Забороняємо скрол сторінки, коли меню відкрите
            document.body.classList.toggle('no-scroll');
        });