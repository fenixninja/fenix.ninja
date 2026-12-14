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
        viewsShell: null,
        cvRoot: null,
        contactRoot: null,
        lightbox: null,
        lightboxImg: null,
        lightboxCaption: null
    };

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function openLightbox(src, caption) {
        if (!dom.lightbox || !dom.lightboxImg) return;
        dom.lightboxImg.src = src;
        dom.lightboxImg.alt = caption || '';
        if (dom.lightboxCaption) dom.lightboxCaption.textContent = caption || '';
        dom.lightbox.classList.add('is-open');
        dom.lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
        if (!dom.lightbox) return;
        dom.lightbox.classList.remove('is-open');
        dom.lightbox.setAttribute('aria-hidden', 'true');
    }

    const isDesktopHorizontal = () => window.innerWidth > 900;

    function shortYear(period) {
        const years = String(period || '').match(/\d{4}/g);
        if (!years || !years.length) return '';
        return years.length > 1 && years[0] !== years[years.length - 1]
            ? `${years[0]}–${years[years.length - 1].slice(2)}`
            : years[0];
    }

    function setActiveTimelineNode(slideId) {
        const nav = document.getElementById('cv-top-timeline');
        if (!nav) return;
        const nodes = nav.querySelectorAll('.cv-tl-node');
        nodes.forEach((btn) => {
            const active = btn.dataset.slideTarget === slideId;
            btn.classList.toggle('is-active', active);
            if (active) {
                btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        });
    }

    function scrollToCvSlide(slideId) {
        const slide = document.getElementById(slideId);
        const track = document.getElementById('cv-track');
        if (!slide) return;
        setActiveTimelineNode(slideId);
        if (isDesktopHorizontal() && track) {
            const targetLeft = Math.max(0, slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2);
            track.scrollTo({ left: targetLeft, behavior: 'smooth' });
        } else {
            slide.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function stepCvSlide(delta) {
        const track = document.getElementById('cv-track');
        if (!track) return;
        const slides = Array.from(track.querySelectorAll('.cv-slide'));
        if (!slides.length) return;

        const center = track.scrollLeft + track.clientWidth / 2;
        let currentIdx = 0;
        let minDist = Infinity;
        slides.forEach((s, idx) => {
            const slideCenter = s.offsetLeft + s.offsetWidth / 2;
            const dist = Math.abs(slideCenter - center);
            if (dist < minDist) {
                minDist = dist;
                currentIdx = idx;
            }
        });

        const nextIdx = Math.max(0, Math.min(slides.length - 1, currentIdx + delta));
        scrollToCvSlide(slides[nextIdx].id);
    }

    function bindCvTimelineInteractions() {
        const nav = document.getElementById('cv-top-timeline');
        const track = document.getElementById('cv-track');
        const prevBtn = document.getElementById('cv-prev');
        const nextBtn = document.getElementById('cv-next');
        if (!nav || !track) return;

        nav.addEventListener('click', (e) => {
            const btn = e.target.closest('.cv-tl-node[data-slide-target]');
            if (btn) scrollToCvSlide(btn.dataset.slideTarget);
        });

        if (prevBtn) prevBtn.addEventListener('click', () => stepCvSlide(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => stepCvSlide(1));

        // Translate vertical mouse wheel anywhere in #cv into horizontal scroll on desktop
        window.addEventListener('wheel', (e) => {
            if (state.currentRoute !== 'cv' || !isDesktopHorizontal()) return;
            if (dom.lightbox && dom.lightbox.classList.contains('is-open')) return;

            // If user is scrolling inside the top timeline bar or bottom command chips, scroll them horizontally
            if (e.target.closest('#cv-top-timeline')) {
                if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                    e.preventDefault();
                    nav.scrollLeft += e.deltaY;
                }
                return;
            }
            if (e.target.closest('.nav-chips')) {
                return;
            }

            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

            // Allow vertical scroll inside a tall slide only if it actually overflows
            const slide = e.target.closest('.cv-slide');
            if (slide && slide.scrollHeight > slide.clientHeight + 4) {
                const atTop = slide.scrollTop <= 0 && e.deltaY < 0;
                const atBottom = slide.scrollTop + slide.clientHeight >= slide.scrollHeight - 4 && e.deltaY > 0;
                if (!atTop && !atBottom) return;
            }

            e.preventDefault();
            track.scrollLeft += e.deltaY * 1.25;
        }, { passive: false });

        // Sync active node while scrolling horizontally
        let scrollTick = null;
        track.addEventListener('scroll', () => {
            if (!isDesktopHorizontal() || scrollTick) return;
            scrollTick = requestAnimationFrame(() => {
                scrollTick = null;
                const slides = track.querySelectorAll('.cv-slide');
                const center = track.scrollLeft + track.clientWidth / 2;
                let closestId = null;
                let minDist = Infinity;
                slides.forEach((s) => {
                    const dist = Math.abs((s.offsetLeft + s.offsetWidth / 2) - center);
                    if (dist < minDist) {
                        minDist = dist;
                        closestId = s.id;
                    }
                });
                if (closestId) setActiveTimelineNode(closestId);
            });
        }, { passive: true });
    }

    function renderCV() {
        if (!dom.cvRoot || !window.FENIX_CV) return;
        const { profile, competencies, timeline, education } = window.FENIX_CV;

        const qualitiesHtml = profile.qualities
            .map((q) => `<span class="cv-pill">${escapeHtml(q)}</span>`)
            .join('');

        const competenciesHtml = competencies
            .map((group) => `
                <article class="cv-comp-card">
                    <h3>${escapeHtml(group.title)}</h3>
                    <ul>
                        ${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                    </ul>
                </article>
            `)
            .join('');

        // Top timeline nodes
        const tlNodes = [
            { id: 'cv-slide-profile', label: 'Perfil', year: '' },
            { id: 'cv-slide-stack', label: 'Stack', year: '' },
            ...timeline.map((item, idx) => ({
                id: `cv-slide-exp-${idx}`,
                label: item.company.split(' ')[0],
                year: shortYear(item.period)
            })),
            { id: 'cv-slide-edu', label: 'UJA', year: education.year }
        ];

        const topTimelineHtml = tlNodes
            .map((node, idx) => `
                <button type="button" class="cv-tl-node${idx === 0 ? ' is-active' : ''}" data-slide-target="${node.id}">
                    <span>${escapeHtml(node.label)}</span>
                    ${node.year ? `<span class="cv-tl-year">${escapeHtml(node.year)}</span>` : ''}
                </button>
            `)
            .join('');

        const timelineSlidesHtml = timeline
            .map((item, idx) => {
                const hasImage = Boolean(item.image);
                const hasGallery = Array.isArray(item.images) && item.images.length > 0;
                const hasSideCarousel = Array.isArray(item.sideCarousel) && item.sideCarousel.length > 0;
                const isBottomImage = hasImage && item.imagePosition === 'bottom';
                const hasRightMedia = hasSideCarousel || (hasImage && !isBottomImage);
                const highlightsHtml = item.highlights && item.highlights.length
                    ? `<ul class="cv-highlights">${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
                    : '';
                const tagsHtml = item.tags && item.tags.length
                    ? `<div class="cv-tags">${item.tags.map((t) => `<span class="cv-tag">${escapeHtml(t)}</span>`).join('')}</div>`
                    : '';
                const linkHtml = item.link
                    ? `<a class="cv-ext-link" href="${escapeHtml(item.link.url)}" target="_blank" rel="noopener noreferrer">↗ ${escapeHtml(item.link.label)}</a>`
                    : '';
                const mediaHtml = hasImage
                    ? `<figure class="${isBottomImage ? 'cv-banner' : 'cv-thumb'}" data-lightbox-src="${escapeHtml(item.image)}" data-lightbox-caption="${escapeHtml(item.imageAlt || item.company)}">
                           <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.company)}" loading="lazy" decoding="async">
                       </figure>`
                    : '';
                const sideCarouselHtml = hasSideCarousel
                    ? `<div class="cv-mini-carousel" data-mini-carousel="0">
                           ${item.sideCarousel.map((img, i) => `
                               <figure class="cv-mini-slide${i === 0 ? ' is-active' : ''}" data-lightbox-src="${escapeHtml(img.src)}" data-lightbox-caption="${escapeHtml(img.alt || item.company)}">
                                   <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || item.company)}" loading="lazy" decoding="async">
                               </figure>
                           `).join('')}
                           <button type="button" class="cv-mini-nav prev" data-mini-step="-1" aria-label="Foto anterior">‹</button>
                           <button type="button" class="cv-mini-nav next" data-mini-step="1" aria-label="Siguiente foto">›</button>
                           <div class="cv-mini-dots">
                               ${item.sideCarousel.map((_, i) => `<button type="button" class="cv-mini-dot${i === 0 ? ' is-active' : ''}" data-mini-goto="${i}" aria-label="Foto ${i + 1}"></button>`).join('')}
                           </div>
                       </div>`
                    : '';
                const galleryHtml = hasGallery
                    ? `<div class="cv-gallery">${item.images.map((img) => `
                           <figure class="cv-thumb" data-lightbox-src="${escapeHtml(img.src)}" data-lightbox-caption="${escapeHtml(img.alt || item.company)}">
                               <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || item.company)}" loading="lazy" decoding="async">
                           </figure>
                       `).join('')}</div>`
                    : '';

                return `
                    <article id="cv-slide-exp-${idx}" class="view-card cv-slide">
                        <div class="cv-item-meta">
                            <span class="cv-period">${escapeHtml(item.period)}</span>
                            <span class="cv-location">${escapeHtml(item.location)}</span>
                        </div>
                        <div class="cv-exp-body${hasRightMedia ? '' : ' no-image'}">
                            <div>
                                <h2 class="cv-company">${escapeHtml(item.company)}</h2>
                                <p class="cv-role">${escapeHtml(item.role)}</p>
                                <p class="cv-summary">${escapeHtml(item.summary)}</p>
                                ${highlightsHtml}
                                ${tagsHtml}
                                ${linkHtml}
                            </div>
                            ${hasSideCarousel ? sideCarouselHtml : (isBottomImage ? '' : mediaHtml)}
                        </div>
                        ${isBottomImage ? mediaHtml : ''}
                        ${galleryHtml}
                    </article>
                `;
            })
            .join('');

        dom.cvRoot.innerHTML = `
            <div class="cv-shell">
                <nav id="cv-top-timeline" class="cv-top-timeline" aria-label="Línea de tiempo de experiencia">
                    ${topTimelineHtml}
                </nav>

                <div class="cv-track-wrap">
                    <button type="button" id="cv-prev" class="cv-arrow prev" aria-label="Experiencia anterior">←</button>
                    <div id="cv-track" class="cv-track">
                        <section id="cv-slide-profile" class="view-card cv-slide is-wide">
                            <div class="cv-hero">
                                <div>
                                    <p class="view-eyebrow">#cv · Curriculum Vitae</p>
                                    <div class="cv-identity">
                                        <img class="cv-avatar" src="${escapeHtml(profile.avatar)}" alt="${escapeHtml(profile.name)}">
                                        <div>
                                            <h1 class="view-title" style="margin-bottom:0;">${escapeHtml(profile.name)}</h1>
                                            <p class="cv-tagline">${escapeHtml(profile.tagline)}</p>
                                        </div>
                                    </div>
                                    <p class="view-lead">${escapeHtml(profile.intro)}</p>
                                    <div class="cv-qualities">${qualitiesHtml}</div>
                                </div>
                                <figure class="cv-hero-media" data-lightbox-src="${escapeHtml(profile.heroMedia)}" data-lightbox-caption="Evolución profesional — Fénix Ríos">
                                    <img src="${escapeHtml(profile.heroMedia)}" alt="Evolución profesional de Fénix Ríos" loading="lazy" decoding="async">
                                </figure>
                            </div>
                        </section>

                        <section id="cv-slide-stack" class="view-card cv-slide is-wide">
                            <div class="cv-section-head">
                                <h2 class="cv-section-title">Capacidades &amp; Stack</h2>
                                <span class="cv-section-note">Hardware · Firmware · Software · QA</span>
                            </div>
                            <div class="cv-competencies">${competenciesHtml}</div>
                        </section>

                        ${timelineSlidesHtml}

                        <section id="cv-slide-edu" class="view-card cv-slide">
                            <div class="cv-section-head">
                                <h2 class="cv-section-title">Educación</h2>
                                <span class="cv-section-note">${escapeHtml(education.year)}</span>
                            </div>
                            <div class="cv-edu">
                                <div>
                                    <h3 class="cv-company">${escapeHtml(education.institution)}</h3>
                                    <p class="cv-role" style="margin-bottom:0;">${escapeHtml(education.degree)}</p>
                                </div>
                                <figure class="cv-thumb" data-lightbox-src="${escapeHtml(education.image)}" data-lightbox-caption="${escapeHtml(education.imageAlt)}">
                                    <img src="${escapeHtml(education.image)}" alt="${escapeHtml(education.imageAlt)}" loading="lazy" decoding="async">
                                </figure>
                            </div>
                            <div class="cv-cta-row">
                                <p class="view-lead" style="font-size:0.9rem;">¿Quieres ver lo que no cabe en un PDF? Pasa a los vídeos de <strong>#skills</strong>.</p>
                                <button type="button" class="btn-accent" data-go-route="skills">Explorar #skills →</button>
                            </div>
                        </section>
                    </div>
                    <button type="button" id="cv-next" class="cv-arrow next" aria-label="Siguiente experiencia">→</button>
                </div>
            </div>
        `;

        bindCvTimelineInteractions();
        initMiniCarousels();
    }

    function initMiniCarousels() {
        const carousels = document.querySelectorAll('.cv-mini-carousel');
        carousels.forEach((el) => {
            const slides = Array.from(el.querySelectorAll('.cv-mini-slide'));
            const dots = Array.from(el.querySelectorAll('.cv-mini-dot'));
            if (slides.length < 2) return;

            let index = 0;
            let hovered = false;

            const show = (next) => {
                index = (next + slides.length) % slides.length;
                slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
                dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
            };

            el.addEventListener('click', (e) => {
                const stepBtn = e.target.closest('[data-mini-step]');
                if (stepBtn) {
                    e.stopPropagation();
                    show(index + Number(stepBtn.dataset.miniStep));
                    return;
                }
                const gotoBtn = e.target.closest('[data-mini-goto]');
                if (gotoBtn) {
                    e.stopPropagation();
                    show(Number(gotoBtn.dataset.miniGoto));
                }
            });

            el.addEventListener('mouseenter', () => { hovered = true; });
            el.addEventListener('mouseleave', () => { hovered = false; });

            setInterval(() => {
                if (!hovered && state.currentRoute === 'cv' && !document.hidden) {
                    show(index + 1);
                }
            }, 4500);
        });
    }

    function renderContact() {
        if (!dom.contactRoot || !window.FENIX_CV || !window.FENIX_CV.links) return;
        const linksHtml = window.FENIX_CV.links
            .map((item) => `
                <a class="contact-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                    <strong>${escapeHtml(item.label)}</strong>
                    <span>${escapeHtml(item.handle)}</span>
                </a>
            `)
            .join('');

        dom.contactRoot.innerHTML = `<div class="contact-grid">${linksHtml}</div>`;
    }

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
        dom.body.classList.toggle('route-cv', normalizedKey === 'cv');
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
            dom.body.classList.remove('has-view', 'is-transitioning', 'route-cv');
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

        document.querySelectorAll('.nav-chip[data-command]').forEach((chip) => {
            chip.addEventListener('click', () => {
                const cmd = chip.dataset.command;
                if (cmd) executeCommand(cmd);
            });
        });

        const navChips = document.querySelector('.nav-chips');
        if (navChips) {
            navChips.addEventListener('wheel', (e) => {
                if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                    e.preventDefault();
                    navChips.scrollLeft += e.deltaY;
                }
            }, { passive: false });
        }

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

        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-lightbox-src]');
            if (trigger) {
                openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxCaption);
                return;
            }
            const routeBtn = e.target.closest('[data-go-route]');
            if (routeBtn) {
                navigateTo(routeBtn.dataset.goRoute, { animate: true, updateHash: true });
                return;
            }
            if (dom.lightbox && dom.lightbox.classList.contains('is-open') && e.target === dom.lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && dom.lightbox && dom.lightbox.classList.contains('is-open')) {
                closeLightbox();
                return;
            }

            const activeTag = document.activeElement && document.activeElement.tagName;
            const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

            if (!isTyping && (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) {
                e.preventDefault();
                if (dom.input) dom.input.focus();
            } else if (!isTyping && state.currentRoute === 'cv' && isDesktopHorizontal() && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
                e.preventDefault();
                stepCvSlide(e.key === 'ArrowRight' ? 1 : -1);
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
        dom.cvRoot = document.getElementById('cv-root');
        dom.contactRoot = document.getElementById('contact-root');
        dom.lightbox = document.getElementById('image-lightbox');
        dom.lightboxImg = document.getElementById('lightbox-img');
        dom.lightboxCaption = document.getElementById('lightbox-caption');

        renderCV();
        renderContact();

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
