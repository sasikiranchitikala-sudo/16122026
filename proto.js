
    const loginCard = document.querySelector('.login-card');
    const loginArt = document.querySelector('.login-art');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!reducedMotion.matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        loginCard.addEventListener('pointermove', (event) => {
            const bounds = loginCard.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;

            loginCard.style.setProperty('--login-card-tilt-x', (y * -4).toFixed(2) + 'deg');
            loginCard.style.setProperty('--login-card-tilt-y', (x * 5).toFixed(2) + 'deg');
            loginCard.style.boxShadow = '0 38px 100px rgba(0, 0, 0, 0.42)';
        });

        loginCard.addEventListener('pointerleave', () => {
            loginCard.style.setProperty('--login-card-tilt-x', '0deg');
            loginCard.style.setProperty('--login-card-tilt-y', '0deg');
            loginCard.style.removeProperty('box-shadow');
        });
    }

    if (loginArt && !reducedMotion.matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        loginArt.addEventListener('pointermove', (event) => {
            const bounds = loginArt.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;

            loginArt.style.setProperty('--login-tilt-x', (y * -10).toFixed(2) + 'deg');
            loginArt.style.setProperty('--login-tilt-y', (x * 12).toFixed(2) + 'deg');
        });

        loginArt.addEventListener('pointerleave', () => {
            loginArt.style.setProperty('--login-tilt-x', '0deg');
            loginArt.style.setProperty('--login-tilt-y', '0deg');
        });
    }

    const portfolioContent = document.getElementById('portfolioContent');
    const portfolioSections = Array.from(portfolioContent.querySelectorAll(':scope > section[id]'));

    function showPortfolioSection(sectionId, updateHistory) {
        const selectedSection = portfolioSections.find((section) => section.id === sectionId);

        if (!selectedSection) {
            return;
        }

        portfolioSections.forEach((section) => {
            section.hidden = section !== selectedSection;
        });

        document.querySelectorAll('.navbar .nav-link').forEach((link) => {
            const isCurrent = link.getAttribute('href') === '#' + sectionId;
            link.classList.toggle('active', isCurrent);

            if (isCurrent) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        if (updateHistory && window.location.hash !== '#' + sectionId) {
            window.history.pushState({ sectionId: sectionId }, '', '#' + sectionId);
        }

        window.scrollTo(0, 0);
    }

    portfolioSections.forEach((section) => {
        section.hidden = section.id !== 'home';
    });

    portfolioContent.addEventListener('click', (event) => {
        const link = event.target.closest('a[href^="#"]');

        if (!link) {
            return;
        }

        const sectionId = link.getAttribute('href').slice(1);

        if (portfolioSections.some((section) => section.id === sectionId)) {
            event.preventDefault();
            showPortfolioSection(sectionId, true);
        }
    });

    window.addEventListener('popstate', () => {
        showPortfolioSection(window.location.hash.slice(1) || 'home', false);
    });

    const loginPassword = document.getElementById('loginPassword');
    const togglePassword = document.getElementById('togglePassword');

    togglePassword.addEventListener('click', () => {
        const isHidden = loginPassword.type === 'password';
        loginPassword.type = isHidden ? 'text' : 'password';
        togglePassword.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
        togglePassword.setAttribute('aria-pressed', String(isHidden));
        togglePassword.querySelector('i').className = isHidden ? 'bi bi-eye-slash' : 'bi bi-eye';
    });

    document.getElementById('loginForm').addEventListener('submit', (event) => {
        event.preventDefault();
        document.getElementById('loginEmail').value = '';
        loginPassword.value = '';
        loginPassword.type = 'password';
        togglePassword.setAttribute('aria-label', 'Show password');
        togglePassword.setAttribute('aria-pressed', 'false');
        togglePassword.querySelector('i').className = 'bi bi-eye';
        document.getElementById('loginScreen').classList.add('d-none');
        portfolioContent.classList.remove('d-none');
        showPortfolioSection('home', true);
        document.getElementById('homeHeading').focus({ preventScroll: true });
    });

    const navbarMenu = document.getElementById('navbarMenu');

    navbarMenu.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            if (window.matchMedia('(max-width: 991.98px)').matches) {
                bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
            }
        });
    });

    document.getElementById('contactForm').addEventListener('submit', (event) => {
        event.preventDefault();
        document.getElementById('formStatus').textContent =
            'Your details are valid, but this demo form is not connected to email, so your message was not sent.';
    });
