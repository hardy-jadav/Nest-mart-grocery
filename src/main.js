document.addEventListener('DOMContentLoaded', () => {

    // STICKY HEADER
    const header = document.querySelector('.main-header');
    const stickyPoint = header ? header.offsetTop + 100 : 100;

    window.addEventListener('scroll', () => {
        header.classList.toggle('is-sticky', window.scrollY > stickyPoint);
    }, { passive: true });


    // SLIDE PANEL UTILITY
    const focusableSelectors = [
        'a[href]', 'button:not([disabled])', 'input:not([disabled])',
        'select:not([disabled])', 'textarea:not([disabled])',
        '[tabindex]:not([tabindex="-1"])'
    ].join(', ');

    function getFocusable(container) {
        return [...container.querySelectorAll(focusableSelectors)];
    }
    function openPanel(wrap, inner, toggleBtn, closeBtn) {
        wrap.classList.add('panel-open');
        wrap.removeAttribute('aria-hidden');
        document.body.style.overflow = 'hidden';
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');

        // Focus close button after transition starts
        requestAnimationFrame(() => {
            if (closeBtn) closeBtn.focus();
        });

        // Focus trap
        function trapFocus(e) {
            if (e.key !== 'Tab') return;
            const focusable = getFocusable(inner);
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault(); last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault(); first.focus();
            }
        }
        wrap._trapFocus = trapFocus;
        wrap.addEventListener('keydown', trapFocus);
    }

    function closePanel(wrap, toggleBtn) {
        wrap.classList.remove('panel-open');
        wrap.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (toggleBtn) {
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.focus();
        }
        if (wrap._trapFocus) {
            wrap.removeEventListener('keydown', wrap._trapFocus);
            wrap._trapFocus = null;
        }
    }



    // 3. MOBILE USER PANEL (profile icon in header)

    const userToggle = document.getElementById('mobile-user-toggle');
    const userPanel = document.getElementById('mobile-user-panel');
    const userPanelInner = document.getElementById('mobile-user-panel-inner');
    const closeUserBtn = document.getElementById('close-user-panel');
    const userBackdrop = document.getElementById('user-panel-backdrop');

    if (userToggle && userPanel) {
        userToggle.addEventListener('click', () =>
            openPanel(userPanel, userPanelInner, userToggle, closeUserBtn));
    }
    if (closeUserBtn) {
        closeUserBtn.addEventListener('click', () =>
            closePanel(userPanel, userToggle));
    }
    if (userBackdrop) {
        userBackdrop.addEventListener('click', () =>
            closePanel(userPanel, userToggle));
    }



    // 4. MOBILE NAV PANEL (hamburger in secondary nav)

    const navToggle = document.getElementById('mobile-nav-toggle');
    const navPanel = document.getElementById('mobile-nav-panel');
    const navPanelInner = document.getElementById('mobile-nav-panel-inner');
    const closeNavBtn = document.getElementById('close-nav-panel');
    const navBackdrop = document.getElementById('nav-panel-backdrop');

    if (navToggle && navPanel) {
        navToggle.addEventListener('click', () =>
            openPanel(navPanel, navPanelInner, navToggle, closeNavBtn));
    }
    if (closeNavBtn) {
        closeNavBtn.addEventListener('click', () =>
            closePanel(navPanel, navToggle));
    }
    if (navBackdrop) {
        navBackdrop.addEventListener('click', () =>
            closePanel(navPanel, navToggle));
    }



    // 5. ESCAPE KEY — closes whichever panel is open

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (userPanel && userPanel.classList.contains('panel-open'))
            closePanel(userPanel, userToggle);
        if (navPanel && navPanel.classList.contains('panel-open'))
            closePanel(navPanel, navToggle);
    });



    // 6. DEALS COUNTDOWN TIMER

    const countdownElements = document.querySelectorAll('.countdown-timer');

    function updateCountdown() {
        const now = Date.now();
        countdownElements.forEach(timer => {
            const target = new Date(timer.dataset.date).getTime();
            const distance = target - now;

            if (distance < 0) {
                timer.textContent = 'Deal Ended';
                timer.removeAttribute('aria-live');
                return;
            }

            const days = Math.floor(distance / 86400000);
            const hours = Math.floor((distance % 86400000) / 3600000);
            const minutes = Math.floor((distance % 3600000) / 60000);
            const seconds = Math.floor((distance % 60000) / 1000);

            const set = (cls, val) => {
                const el = timer.querySelector('.' + cls);
                if (el) el.textContent = String(val).padStart(2, '0');
            };
            set('days', days);
            set('hours', hours);
            set('mins', minutes);
            set('secs', seconds);

            // Update accessible label once per minute
            if (seconds === 0) {
                timer.setAttribute('aria-label',
                    `Deal ends in ${days} days, ${hours} hours, ${minutes} minutes`);
            }
        });
    }

    if (countdownElements.length) {
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }



    // 7. SEARCH FORMS — block empty submissions

    document.querySelectorAll('form[role="search"]').forEach(form => {
        form.addEventListener('submit', e => {
            const input = form.querySelector('input[type="text"]');
            if (input && !input.value.trim()) {
                e.preventDefault();
                input.focus();
            }
        });
    });



    // 8. CATEGORY DROPDOWN — keyboard support

    const categoryBtn = document.getElementById('browse-categories-btn');
    if (categoryBtn) {
        categoryBtn.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                categoryBtn.setAttribute('aria-expanded', 'false');
                categoryBtn.focus();
            }
            if (e.key === 'Enter' || e.key === ' ') {
                const expanded = categoryBtn.getAttribute('aria-expanded') === 'true';
                categoryBtn.setAttribute('aria-expanded', String(!expanded));
            }
        });
    }



    // 9. DUAL-HANDLE PRICE RANGE SLIDER

    const priceMin = document.getElementById('price-min');
    const priceMax = document.getElementById('price-max');
    const fill = document.getElementById('price-slider-fill');
    const minDisplay = document.getElementById('price-min-display');
    const maxDisplay = document.getElementById('price-max-display');

    function updatePriceSlider() {
        if (!priceMin || !priceMax || !fill) return;

        const min = parseInt(priceMin.value);
        const max = parseInt(priceMax.value);
        const rangeMin = parseInt(priceMin.min);
        const rangeMax = parseInt(priceMin.max);
        const range = rangeMax - rangeMin;

        // Position the green fill between the two thumbs
        const leftPct = ((min - rangeMin) / range) * 100;
        const rightPct = ((max - rangeMin) / range) * 100;

        fill.style.left = leftPct + '%';
        fill.style.width = (rightPct - leftPct) + '%';

        // Update displayed labels
        if (minDisplay) minDisplay.textContent = '$' + min.toLocaleString();
        if (maxDisplay) maxDisplay.textContent = '$' + max.toLocaleString();

        // Keep aria values in sync
        priceMin.setAttribute('aria-valuenow', min);
        priceMax.setAttribute('aria-valuenow', max);
    }

    if (priceMin && priceMax) {
        priceMin.addEventListener('input', () => {
            // Never let min exceed max - 10
            if (parseInt(priceMin.value) >= parseInt(priceMax.value)) {
                priceMin.value = parseInt(priceMax.value) - 10;
            }
            updatePriceSlider();
        });

        priceMax.addEventListener('input', () => {
            // Never let max go below min + 10
            if (parseInt(priceMax.value) <= parseInt(priceMin.value)) {
                priceMax.value = parseInt(priceMin.value) + 10;
            }
            updatePriceSlider();
        });

        // Initialise on load
        updatePriceSlider();
    }


    // 10. PRODUCT FILTER TABS — arrow-key navigation


    const filterTabs = [...document.querySelectorAll('[role="tab"]')];
    filterTabs.forEach(tab => {
        tab.addEventListener('click', e => {
            e.preventDefault();
            filterTabs.forEach(t => {
                t.setAttribute('aria-selected', 'false');
                t.classList.remove('text-primary');
            });
            tab.setAttribute('aria-selected', 'true');
            tab.classList.add('text-primary');
        });

        tab.addEventListener('keydown', e => {
            const idx = filterTabs.indexOf(tab);
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                filterTabs[(idx + 1) % filterTabs.length].focus();
            }
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                filterTabs[(idx - 1 + filterTabs.length) % filterTabs.length].focus();
            }
        });
    });

});
