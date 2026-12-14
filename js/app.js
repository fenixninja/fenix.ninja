(function () {
    'use strict';

    const HOME_IMAGE = 'src/logo_unicorn-bg.png';

    const ROUTES = {
        home: {
            hash: '#home',
            label: 'FNX',
            title: 'Fenix Ninja',
            panelId: null
        },
        cv: {
            hash: '#cv',
            label: 'CV',
            title: 'CV — Fenix Ninja',
            panelId: 'view-cv'
        },
        skills: {
            hash: '#skills',
            label: 'SKILLS',
            title: 'Skill Reels — Fenix Ninja',
            panelId: 'view-skills'
        },
        contact: {
            hash: '#contact',
            label: 'CONTACT',
            title: 'Contacto — Fenix Ninja',
            panelId: 'view-contact'
        }
    };

    // Aliases accepted in the command bar (with or without leading #)
    const ALIASES = {
        home: 'home',
        inicio: 'home',
        start: 'home',
        cv: 'cv',
        resume: 'cv',
        aboutme: 'cv',
        about: 'cv',
        skills: 'skills',
        skill: 'skills',
        proof: 'skills',
        videos: 'skills',
        reels: 'skills',
        contact: 'contact',
        contacto: 'contact'
    };

    const CANVAS_COMMANDS = new Set([
        '#galaxy',
        '#ring',
        '#countdown',
        '#queue',
        '#explode',
        '#clear',
        '#destroy',
        '#init'
    ]);

    const state = {
        currentRoute: null,
        isTransitioning: false
    };

    const dom = {
        body: document.body,
        input: null,
        feedback: null,
        chips: [],
        panels: [],
        engineBadge: null,
        engineLabel: null,
        viewsShell: null
    };

    function setEngineBadge(mode) {
        if (!dom.engineBadge || !dom.engineLabel) return;
        dom.engineBadge.dataset.state = mode;
        dom.engineLabel.textContent = mode === 'standby' ? 'canvas: standby (0% cpu)' : 'canvas: live';
    }

    function setFeedback(text) {
        if (dom.feedback) {
            dom.feedback.textContent = text;
        }
    }

    function updateActiveNav(routeKey) {
        dom.chips.forEach((chip) => {
            const active = chip.dataset.route === routeKey;
            chip.classList.toggle('is-active', active);
            chip.setAttribute('aria-current', active ? 'page' : 'false');
        });
    }

    function showPanel(panelId) {
        dom.panels.forEach((panel) => {
            panel.classList.toggle('is-active', panel.id === panelId);
        });
        if (dom.viewsShell) {
            dom.viewsShell.scrollTop = 0;
        }
    }

    function resolveHash(rawHash) {
        const cleaned = (rawHash || '').replace(/^#/, '').trim().toLowerCase();
        return ALIASES[cleaned] || 'home';
    }

    function navigateTo(routeKey, { animate = true, updateHash = true } = {}) {
        const route = ROUTES[routeKey] || ROUTES.home;
        const normalizedKey = ROUTES[routeKey] ? routeKey : 'home';

        if (updateHash && window.location.hash !== route.hash) {
            window.history.pushState(null, '', route.hash);
        }

        if (state.currentRoute === normalizedKey && !state.isTransitioning) {
            return;
        }

        state.currentRoute = normalizedKey;
        document.title = route.title;
        updateActiveNav(normalizedKey);

        // Returning to Home: hide panels, wake canvas and restore logo
        if (normalizedKey === 'home') {
            state.isTransitioning = false;
            dom.body.classList.remove('has-view', 'is-transitioning');
            showPanel(null);
            setEngineBadge('live');
            setFeedback('Escribe #cv, #skills, #contact o #help');

            if (window.AICanvas) {
                AICanvas.resume();
                AICanvas.setAmbient(true);
                AICanvas.loadImage(HOME_IMAGE);
            }
            return;
        }

        // Navigating to a content view: run canvas transition then enter standby
        if (!animate || !window.AICanvas) {
            showPanel(route.panelId);
            dom.body.classList.remove('is-transitioning');
            dom.body.classList.add('has-view');
            if (window.AICanvas) {
                AICanvas.clear();
                AICanvas.setAmbient(false);
            }
            setEngineBadge('standby');
            setFeedback(`Vista ${route.hash} activa · Pulsa Esc para volver a #home`);
            return;
        }

        state.isTransitioning = true;
        dom.body.classList.add('is-transitioning');
        dom.body.classList.remove('has-view');
        setEngineBadge('live');
        setFeedback(`Ejecutando ${route.hash}...`);

        AICanvas.transition(route.label, {
            duration: 620,
            standby: true,
            onComplete: () => {
                // Guard in case user switched routes mid-transition
                if (state.currentRoute !== normalizedKey) return;
                state.isTransitioning = false;
                showPanel(route.panelId);
                dom.body.classList.remove('is-transitioning');
                dom.body.classList.add('has-view');
                setEngineBadge('standby');
                setFeedback(`Vista ${route.hash} activa · Pulsa Esc para volver a #home`);
            }
        });
    }

    function executeCommand(raw) {
        const trimmed = (raw || '').trim();
        if (!trimmed) return;

        const lower = trimmed.toLowerCase();
        const withoutHash = lower.replace(/^#/, '');

        if (withoutHash === 'help' || withoutHash === '?') {
            setFeedback('Rutas: #home #cv #skills #contact · FX: #galaxy #ring #countdown #explode #clear');
            return;
        }

        if (ALIASES[withoutHash]) {
            navigateTo(ALIASES[withoutHash], { animate: true, updateHash: true });
            return;
        }

        // Creative canvas commands or free text -> run on Home canvas
        if (state.currentRoute !== 'home') {
            state.currentRoute = 'home';
            document.title = ROUTES.home.title;
            updateActiveNav('home');
            dom.body.classList.remove('has-view', 'is-transitioning');
            showPanel(null);
            if (window.location.hash !== ROUTES.home.hash) {
                window.history.pushState(null, '', ROUTES.home.hash);
            }
        }

        if (window.AICanvas) {
            AICanvas.resume();
            AICanvas.runCommand(CANVAS_COMMANDS.has(lower) ? lower : trimmed);
            setEngineBadge('live');
            setFeedback(`Comando ejecutado: ${trimmed}`);
        }
    }

    function bindEvents() {
        dom.chips.forEach((chip) => {
            chip.addEventListener('click', () => {
                const target = chip.dataset.route;
                if (target) navigateTo(target, { animate: true, updateHash: true });
            });
        });

        if (dom.input) {
            dom.input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const value = dom.input.value;
                    dom.input.value = '';
                    executeCommand(value);
                } else if (e.key === 'Escape') {
                    dom.input.blur();
                }
            });
        }

        window.addEventListener('hashchange', () => {
            const target = resolveHash(window.location.hash);
            navigateTo(target, { animate: true, updateHash: false });
        });

        document.addEventListener('keydown', (e) => {
            const activeTag = document.activeElement && document.activeElement.tagName;
            const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

            if (!isTyping && (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) {
                e.preventDefault();
                if (dom.input) dom.input.focus();
            } else if (e.key === 'Escape' && !isTyping && state.currentRoute !== 'home') {
                navigateTo('home', { animate: false, updateHash: true });
            }
        });
    }

    function init() {
        dom.input = document.getElementById('ai-input');
        dom.feedback = document.getElementById('command-feedback');
        dom.chips = Array.from(document.querySelectorAll('.nav-chip[data-route]'));
        dom.panels = Array.from(document.querySelectorAll('.view-panel'));
        dom.engineBadge = document.getElementById('engine-badge');
        dom.engineLabel = document.getElementById('engine-label');
        dom.viewsShell = document.getElementById('views-shell');

        if (window.AICanvas && typeof AICanvas.init === 'function') {
            // Let app.js own #ai-input so commands and routes don't collide
            AICanvas.init({ containerId: 'ai-canvas-container', inputId: '__app_managed__' });
        }

        bindEvents();

        const initialRoute = resolveHash(window.location.hash);
        navigateTo(initialRoute, {
            animate: initialRoute !== 'home',
            updateHash: !window.location.hash
        });
    }

    document.addEventListener('DOMContentLoaded', init);

    window.FenixApp = {
        navigateTo,
        executeCommand
    };
})();
