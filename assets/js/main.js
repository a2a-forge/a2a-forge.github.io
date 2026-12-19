/* A2A Forge — Organization Homepage Scripts */

(function () {
    'use strict';

    var navToggle = document.querySelector('.nav-toggle');
    var navList = document.querySelector('.nav-list');

    if (navToggle && navList) {
        navToggle.addEventListener('click', function () {
            var expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
            navList.classList.toggle('open');
        });

        // Close menu when clicking a link
        var navLinks = navList.querySelectorAll('a');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                navToggle.setAttribute('aria-expanded', 'false');
                navList.classList.remove('open');
            });
        });
    }
})();
