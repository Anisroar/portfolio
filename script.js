document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const themeButton = document.getElementById('bg-toggle');
    const burger = document.getElementById('burger');
    const menu = document.querySelector('.nav-links');
    const header = document.querySelector('.site-header');

    if (!themeButton || !burger || !menu) {
        throw new Error('Theme toggle or mobile navigation elements are missing.');
    }

    const themes = ['theme-dark', 'theme-blue', 'theme-purple', 'theme-green'];
    const initialTheme = themes.find(theme => body.classList.contains(theme));
    let activeThemeIndex = initialTheme ? themes.indexOf(initialTheme) : 0;
    const mobileMenuQuery = window.matchMedia('(max-width: 900px)');
    const menuLinks = menu.querySelectorAll('a');
    const lines = burger.querySelectorAll('.line');

    body.classList.remove(...themes);
    body.classList.add(themes[activeThemeIndex]);

    const setMenuOpen = open => {
        const mobile = mobileMenuQuery.matches;
        const isOpen = mobile && open;

        menu.classList.toggle('active', isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
        burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        menu.setAttribute('aria-hidden', String(mobile && !isOpen));

        menuLinks.forEach(link => {
            link.tabIndex = mobile && !isOpen ? -1 : 0;
        });

        if (lines[0]) {
            lines[0].style.transform = isOpen
                ? 'rotate(45deg) translate(6px, 6px)'
                : 'none';
        }
        if (lines[1]) {
            lines[1].style.opacity = isOpen ? '0' : '1';
        }
        if (lines[2]) {
            lines[2].style.transform = isOpen
                ? 'rotate(-45deg) translate(6px, -6px)'
                : 'none';
        }
    };

    setMenuOpen(false);

    themeButton.addEventListener('click', () => {
        body.classList.remove(...themes);
        activeThemeIndex = (activeThemeIndex + 1) % themes.length;
        body.classList.add(themes[activeThemeIndex]);
        const themeName = themes[activeThemeIndex].replace('theme-', '');
        themeButton.setAttribute('aria-label', `Switch color theme (current: ${themeName})`);
        themeButton.title = `Switch color theme (current: ${themeName})`;
    });

    burger.addEventListener('click', () => {
        setMenuOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    menuLinks.forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', event => {
        if (
            mobileMenuQuery.matches &&
            burger.getAttribute('aria-expanded') === 'true' &&
            !menu.contains(event.target) &&
            !burger.contains(event.target)
        ) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false);
            burger.focus();
        }
    });

    if (header) {
        const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 24);
        updateHeader();
        window.addEventListener('scroll', updateHeader, { passive: true });
    }

    if (typeof mobileMenuQuery.addEventListener === 'function') {
        mobileMenuQuery.addEventListener('change', () => setMenuOpen(false));
    } else {
        mobileMenuQuery.addListener(() => setMenuOpen(false));
    }
});
