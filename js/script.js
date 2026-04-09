/* =========================================
   Main JavaScript
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Sticky Header --- */
    const header = document.getElementById('header');
    
    const scrollHeader = () => {
        if(window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', scrollHeader);

    /* --- Mobile Menu --- */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');

    if(navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        })
    }

    if(navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        })
    }

    const navLinks = document.querySelectorAll('.nav-link');
    const linkAction = () => {
        navMenu.classList.remove('show-menu');
    }
    navLinks.forEach(n => n.addEventListener('click', linkAction));
    
    /* --- Active Link --- */
    const sections = document.querySelectorAll('main section[id]');
    
    const scrollActive = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const sectionClass = document.querySelector('.nav-menu a[href*=' + sectionId + ']');

            if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                if(sectionClass) sectionClass.classList.add('active');
            } else {
                if(sectionClass) sectionClass.classList.remove('active');
            }
        })
    }
    window.addEventListener('scroll', scrollActive);

});
