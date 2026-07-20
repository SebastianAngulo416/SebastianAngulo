const menuToggle = document.getElementById('menu-toggle');
        const navLinks = document.querySelectorAll('.main-nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.checked = false;
            });
        });

        const contactForm = document.querySelector('.contact-form');
        const modal = document.getElementById('contact-modal');
        const modalClose = document.getElementById('modal-close');
        const modalAccept = document.getElementById('modal-accept');
        const modalOverlay = document.getElementById('modal-overlay');

        function openModal() {
            modal.classList.add('modal--active');
            modal.setAttribute('aria-hidden', 'false');
        }

        function closeModal() {
            modal.classList.remove('modal--active');
            modal.setAttribute('aria-hidden', 'true');
        }

        contactForm.addEventListener('submit', function (event) {
            event.preventDefault(); 

            openModal();
            contactForm.reset(); 
        });
        modalClose.addEventListener('click', closeModal);
        modalAccept.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', closeModal);

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && modal.classList.contains('modal--active')) {
                closeModal();
            }
        });