(function () {
    'use strict';

    const HOME_IMAGE = 'src/logo_unicorn-bg.png';
    const SKILLS_COMING_SOON = true;

    const ROUTES = {
        home: {
            hash: '#home',
            label: 'FNX',
            title: 'Fénix Ríos Benítez — Frontier AI Architect | Agentes, MCP, FinOps & EU AI Act',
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
        projects: {
            hash: '#projects',
            label: 'PROJECTS',
            title: 'Proyectos — Fenix Ninja',
            panelId: 'view-projects'
        },
        finetune: {
            hash: '#lab-ai',
            label: 'LAB-AI',
            title: 'Lab-AI — Fenix Ninja',
            panelId: 'view-finetune'
        },
        corporate: {
            hash: '#corporate',
            label: 'CORPORATE',
            title: 'Corporate — Fenix Ninja',
            panelId: 'view-corporate'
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
        project: 'projects',
        projects: 'projects',
        proyecto: 'projects',
        proyectos: 'projects',
        'lab-ai': 'finetune',
        labai: 'finetune',
        lab: 'finetune',
        'ai-lab': 'finetune',
        ailab: 'finetune',
        finetune: 'finetune',
        finetuning: 'finetune',
        ft: 'finetune',
        models: 'finetune',
        modelos: 'finetune',
        hf: 'finetune',
        huggingface: 'finetune',
        corporate: 'corporate',
        corp: 'corporate',
        empresa: 'corporate',
        empresas: 'corporate',
        roi: 'corporate',
        'roi-ai': 'corporate',
        roiai: 'corporate',
        finops: 'corporate',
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
        isTransitioning: false,
        skillCategory: 'all',
        skillFormat: 'all',
        projectCategory: 'all',
        finetuneCategory: 'all',
        corporateCategory: 'all',
        lightboxItems: [],
        lightboxIndex: 0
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
        skillsRoot: null,
        projectsRoot: null,
        finetuneRoot: null,
        corporateRoot: null,
        contactRoot: null,
        lightbox: null,
        lightboxImg: null,
        lightboxCaption: null,
        lightboxCounter: null,
        lightboxPrev: null,
        lightboxNext: null,
        videoModal: null,
        videoDialog: null,
        videoBody: null
    };

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderLightboxFrame() {
        if (!dom.lightboxImg || !state.lightboxItems.length) return;
        const item = state.lightboxItems[state.lightboxIndex];
        dom.lightboxImg.src = item.src;
        dom.lightboxImg.alt = item.caption || '';
        if (dom.lightboxCaption) dom.lightboxCaption.textContent = item.caption || '';
        const multi = state.lightboxItems.length > 1;
        if (dom.lightboxCounter) {
            dom.lightboxCounter.textContent = multi ? `${state.lightboxIndex + 1} / ${state.lightboxItems.length}` : '';
        }
        if (dom.lightboxPrev) dom.lightboxPrev.classList.toggle('is-hidden', !multi);
        if (dom.lightboxNext) dom.lightboxNext.classList.toggle('is-hidden', !multi);
    }

    function openLightbox(src, caption) {
        if (!dom.lightbox || !dom.lightboxImg) return;
        state.lightboxItems = [{ src, caption: caption || '' }];
        state.lightboxIndex = 0;
        renderLightboxFrame();
        dom.lightbox.classList.add('is-open');
        dom.lightbox.setAttribute('aria-hidden', 'false');
    }

    function openLightboxGallery(items, startIndex = 0) {
        if (!dom.lightbox || !dom.lightboxImg || !Array.isArray(items) || !items.length) return;
        state.lightboxItems = items;
        state.lightboxIndex = Math.max(0, Math.min(items.length - 1, startIndex));
        renderLightboxFrame();
        dom.lightbox.classList.add('is-open');
        dom.lightbox.setAttribute('aria-hidden', 'false');
    }

    function stepLightbox(delta) {
        if (state.lightboxItems.length <= 1) return;
        state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxItems.length) % state.lightboxItems.length;
        renderLightboxFrame();
    }

    function closeLightbox() {
        if (!dom.lightbox) return;
        dom.lightbox.classList.remove('is-open');
        dom.lightbox.setAttribute('aria-hidden', 'true');
        state.lightboxItems = [];
        state.lightboxIndex = 0;
    }

    const isDesktopHorizontal = () => window.innerWidth > 960;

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

    const EVO_LEVELS = [
        { level: 6, label: 'FENIX NINJA', sub: 'Final Form · Magia Unicornio + Ingeniería' },
        { level: 5, label: 'AI ARCHITECT', sub: '2026 · Orquestación Multiagente' },
        { level: 4, label: 'AGENTS & MCP', sub: '2024–26 · Agentes, LoRA & EU AI Act' },
        { level: 3, label: 'IOT & CLOUD', sub: '2019–25 · Smart Metering, Azure & SCADA' },
        { level: 2, label: 'CYBORG LABS', sub: '2017–20 · Exosentidos & I+D+H' },
        { level: 1, label: 'FIRMWARE C++', sub: '2013–19 · ESP32, STM32, FreeRTOS & Qt' },
        { level: 0, label: 'ELECTRÓNICA', sub: '2010–13 · Circuitos, PCB & UJA' }
    ];

    function buildEvolutionWidgetHtml() {
        const stepsHtml = EVO_LEVELS
            .map((item) => `
                <button type="button" class="cv-evo-step${item.level === 4 ? ' is-active' : ''}" data-evo-level="${item.level}">
                    ${escapeHtml(item.label)}
                </button>
            `)
            .join('');

        return `
            <div id="cv-evo-widget" class="cv-evo-widget" data-level="4" aria-label="Evolución técnica interactiva de Fénix Ríos">
                <div class="cv-evo-stage">
                    <svg class="cv-evo-svg" viewBox="0 0 260 390" role="img" aria-label="Robot evolutivo Fenix Ninja">
                        <defs>
                            <linearGradient id="evo-metal-3d" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#ffffff"/>
                                <stop offset="46%" stop-color="#cfd5e0"/>
                                <stop offset="100%" stop-color="#6e7789"/>
                            </linearGradient>
                            <linearGradient id="evo-armor-dark" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#3a404f"/>
                                <stop offset="55%" stop-color="#1e222b"/>
                                <stop offset="100%" stop-color="#0f1116"/>
                            </linearGradient>
                            <linearGradient id="evo-ninja-armor" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#2b2f3a"/>
                                <stop offset="48%" stop-color="#14161c"/>
                                <stop offset="100%" stop-color="#08090c"/>
                            </linearGradient>
                            <linearGradient id="evo-katana-blade" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#fff4d6"/>
                                <stop offset="45%" stop-color="#ff8d47"/>
                                <stop offset="100%" stop-color="#F25C1F"/>
                            </linearGradient>
                            <linearGradient id="evo-orange-3d" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stop-color="#ff995e"/>
                                <stop offset="50%" stop-color="#F25C1F"/>
                                <stop offset="100%" stop-color="#962904"/>
                            </linearGradient>
                            <radialGradient id="evo-core-3d" cx="38%" cy="34%" r="65%">
                                <stop offset="0%" stop-color="#fff6d6"/>
                                <stop offset="32%" stop-color="#ff9a3c"/>
                                <stop offset="72%" stop-color="#F25C1F"/>
                                <stop offset="100%" stop-color="#7a1c00"/>
                            </radialGradient>
                            <radialGradient id="evo-eye-3d" cx="35%" cy="30%" r="70%">
                                <stop offset="0%" stop-color="#3e485c"/>
                                <stop offset="55%" stop-color="#111318"/>
                                <stop offset="100%" stop-color="#050608"/>
                            </radialGradient>
                            <radialGradient id="evo-floor-shadow" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stop-color="rgba(242, 92, 31, 0.38)"/>
                                <stop offset="58%" stop-color="rgba(0, 0, 0, 0.5)"/>
                                <stop offset="100%" stop-color="rgba(0, 0, 0, 0)"/>
                            </radialGradient>
                        </defs>

                        <!-- 3D Ground shadow (Level 5+) -->
                        <ellipse class="evo-l5" cx="130" cy="376" rx="78" ry="10" fill="url(#evo-floor-shadow)"/>

                        <!-- Level 6: Twin Cyber-Katanas crossed behind the back -->
                        <g class="evo-l6">
                            <!-- Left-to-right katana -->
                            <line x1="48" y1="84" x2="212" y2="278" stroke="url(#evo-katana-blade)" stroke-width="5" stroke-linecap="round"/>
                            <rect x="34" y="64" width="10" height="28" rx="3" transform="rotate(-40 39 78)" fill="#181a20" stroke="#F25C1F" stroke-width="1.8"/>
                            <rect x="44" y="80" width="16" height="4" rx="1.5" transform="rotate(-40 52 82)" fill="#F25C1F"/>
                            <!-- Right-to-left katana -->
                            <line x1="212" y1="84" x2="48" y2="278" stroke="url(#evo-katana-blade)" stroke-width="5" stroke-linecap="round"/>
                            <rect x="216" y="64" width="10" height="28" rx="3" transform="rotate(40 221 78)" fill="#181a20" stroke="#F25C1F" stroke-width="1.8"/>
                            <rect x="200" y="80" width="16" height="4" rx="1.5" transform="rotate(40 208 82)" fill="#F25C1F"/>
                        </g>

                        <!-- Level 5: Fenix dorsal energy wings / thrusters behind torso -->
                        <g class="evo-l5">
                            <path d="M84 152 L22 106 L34 146 L14 166 L68 188 Z" fill="url(#evo-armor-dark)" stroke="#F25C1F" stroke-width="2"/>
                            <path d="M74 158 L32 126 L42 154 L70 174 Z" fill="url(#evo-orange-3d)" opacity="0.88"/>
                            <path d="M176 152 L238 106 L226 146 L246 166 L192 188 Z" fill="url(#evo-armor-dark)" stroke="#F25C1F" stroke-width="2"/>
                            <path d="M186 158 L228 126 L218 154 L190 174 Z" fill="url(#evo-orange-3d)" opacity="0.88"/>
                        </g>

                        <!-- Level 5: Multi-agent orbital halo & unicorn spark -->
                        <g class="evo-l5">
                            <ellipse cx="130" cy="34" rx="58" ry="13" fill="none" stroke="rgba(242, 92, 31, 0.5)" stroke-width="1.8" stroke-dasharray="5 5"/>
                            <circle cx="74" cy="37" r="4.5" fill="url(#evo-core-3d)"/>
                            <circle cx="186" cy="37" r="4.5" fill="url(#evo-core-3d)"/>
                            <circle cx="130" cy="47" r="3.5" fill="#ffffff"/>
                            <path d="M130 6 L135 20 L149 25 L135 30 L130 44 L125 30 L111 25 L125 20 Z" fill="url(#evo-core-3d)"/>
                        </g>

                        <!-- Level 3: Signal waves (IoT / Cloud) -->
                        <g class="evo-l3">
                            <path class="evo-stroke evo-signal" d="M76 54 A72 72 0 0 1 184 54" opacity="0.45"/>
                            <path class="evo-stroke evo-signal" d="M92 64 A52 52 0 0 1 168 64" opacity="0.72"/>
                        </g>

                        <!-- Level 2: Cyborg side sensors + cranial antenna -->
                        <g class="evo-l2">
                            <path class="evo-stroke evo-signal" d="M168 82 C194 74 198 54 186 44"/>
                            <circle class="evo-core-fill evo-stroke" cx="186" cy="44" r="5"/>
                            <rect class="evo-fill-panel evo-stroke" x="62" y="92" width="13" height="38" rx="5"/>
                            <rect class="evo-fill-panel evo-stroke" x="185" y="92" width="13" height="38" rx="5"/>
                        </g>

                        <!-- Head (Level 0 base) -->
                        <rect class="evo-fill-panel evo-stroke" x="75" y="76" width="110" height="68" rx="16"/>
                        <rect class="evo-fill-accent" x="80" y="122" width="100" height="17" rx="5"/>
                        <line class="evo-stroke" x1="92" y1="124" x2="168" y2="124"/>
                        <!-- 3D helmet crest & specular highlight (Level 5) -->
                        <path class="evo-l5" d="M112 76 L118 66 H142 L148 76 Z" fill="url(#evo-orange-3d)" stroke="#F25C1F" stroke-width="1.5"/>
                        <path class="evo-l5" d="M90 84 H170" stroke="rgba(255,255,255,0.75)" stroke-width="3" stroke-linecap="round"/>

                        <!-- Eyes (Level 0 base) -->
                        <circle class="evo-eye-fill evo-stroke" cx="107" cy="103" r="10"/>
                        <circle class="evo-eye-fill evo-stroke" cx="153" cy="103" r="10"/>
                        <!-- 3D optical lens glints (Level 5) -->
                        <g class="evo-l5">
                            <circle cx="104" cy="100" r="2.8" fill="#ffffff" opacity="0.95"/>
                            <circle cx="150" cy="100" r="2.8" fill="#ffffff" opacity="0.95"/>
                        </g>

                        <!-- Level 6: Ninja headband (Hachimaki) with flowing ribbons, glowing eyes & face mask -->
                        <g class="evo-l6">
                            <!-- Flowing ninja ribbons -->
                            <path d="M75 88 Q42 82 22 104 Q44 96 72 98 Z" fill="url(#evo-orange-3d)"/>
                            <path d="M75 94 Q46 98 30 122 Q50 110 74 102 Z" fill="#F25C1F" opacity="0.85"/>
                            <!-- Headband & forehead metal plate -->
                            <rect x="74" y="82" width="112" height="12" rx="4" fill="url(#evo-orange-3d)"/>
                            <rect x="112" y="80" width="36" height="16" rx="4" fill="#181a22" stroke="#F25C1F" stroke-width="1.8"/>
                            <path d="M130 82 L133 88 L130 94 L127 88 Z" fill="#fff4cc"/>
                            <!-- Ninja lower face mask -->
                            <path d="M76 114 H184 V130 Q184 144 170 144 H90 Q76 144 76 130 Z" fill="#101218" stroke="#F25C1F" stroke-width="1.8"/>
                            <path d="M98 126 H162 M106 134 H154" stroke="rgba(242,92,31,0.55)" stroke-width="2" stroke-linecap="round"/>
                            <!-- Fierce glowing ninja eyes -->
                            <path d="M94 102 L118 106 L114 111 L96 108 Z" fill="url(#evo-core-3d)"/>
                            <path d="M166 102 L142 106 L146 111 L164 108 Z" fill="url(#evo-core-3d)"/>
                        </g>

                        <!-- Neck + hydraulic pistons (Level 1) -->
                        <g class="evo-l1">
                            <rect class="evo-fill-panel evo-stroke" x="114" y="144" width="32" height="16" rx="4"/>
                            <line class="evo-l4 evo-stroke" x1="106" y1="146" x2="102" y2="160" opacity="0.8"/>
                            <line class="evo-l4 evo-stroke" x1="154" y1="146" x2="158" y2="160" opacity="0.8"/>
                        </g>

                        <!-- Torso (Level 0 base — heroic V-taper silhouette) -->
                        <path class="evo-fill-panel evo-stroke" d="M76 160 H184 L176 246 Q174 256 164 256 H96 Q86 256 84 246 Z"/>
                        <path class="evo-fill-accent" d="M82 165 H178 L174 194 H86 Z"/>
                        <rect class="evo-fill-accent" x="92" y="232" width="76" height="18" rx="5"/>
                        <!-- 3D armored chest plates & specular bevel (Level 5) -->
                        <g class="evo-l5">
                            <path d="M84 166 H176" stroke="rgba(255,255,255,0.65)" stroke-width="2.5" stroke-linecap="round"/>
                            <path d="M90 218 L106 230 H154 L170 218" fill="none" stroke="rgba(242,92,31,0.55)" stroke-width="2"/>
                        </g>

                        <!-- Level 3: Arc Reactor Core -->
                        <g class="evo-l3">
                            <circle class="evo-core-fill evo-stroke" cx="130" cy="198" r="20"/>
                            <circle class="evo-l5" cx="130" cy="198" r="25" fill="none" stroke="rgba(242, 92, 31, 0.55)" stroke-width="2" stroke-dasharray="6 4"/>
                        </g>

                        <!-- Level 4/5: Muscular Mecha Pauldrons (Armored Shoulders) -->
                        <g class="evo-l4">
                            <path class="evo-fill-accent evo-stroke" d="M44 164 Q56 146 80 154 L78 184 H46 Q40 176 44 164 Z"/>
                            <path class="evo-fill-accent evo-stroke" d="M216 164 Q204 146 180 154 L182 184 H214 Q220 176 216 164 Z"/>
                        </g>

                        <!-- Level 1: Arms, Biceps, Forearms & Gauntlets -->
                        <g class="evo-l1">
                            <!-- Left arm -->
                            <rect class="evo-fill-panel evo-stroke" x="48" y="178" width="24" height="38" rx="9"/>
                            <circle class="evo-fill-panel evo-stroke" cx="60" cy="222" r="9"/>
                            <rect class="evo-fill-panel evo-stroke" x="45" y="228" width="28" height="44" rx="10"/>
                            <rect class="evo-fill-accent evo-stroke" x="47" y="272" width="24" height="20" rx="6"/>
                            <!-- Right arm -->
                            <rect class="evo-fill-panel evo-stroke" x="188" y="178" width="24" height="38" rx="9"/>
                            <circle class="evo-fill-panel evo-stroke" cx="200" cy="222" r="9"/>
                            <rect class="evo-fill-panel evo-stroke" x="187" y="228" width="28" height="44" rx="10"/>
                            <rect class="evo-fill-accent evo-stroke" x="189" y="272" width="24" height="20" rx="6"/>
                        </g>

                        <!-- Level 5: Forearm energy blades / wrist artifacts -->
                        <g class="evo-l5">
                            <rect x="38" y="240" width="7" height="24" rx="3" fill="url(#evo-orange-3d)"/>
                            <rect x="215" y="240" width="7" height="24" rx="3" fill="url(#evo-orange-3d)"/>
                        </g>

                        <!-- Level 0 only: Wheels (basic electronics robot) -->
                        <g class="evo-l0-only">
                            <line class="evo-stroke" x1="94" y1="274" x2="166" y2="274"/>
                            <circle class="evo-fill-panel evo-stroke" cx="94" cy="274" r="18"/>
                            <circle class="evo-stroke" cx="94" cy="274" r="4.5"/>
                            <circle class="evo-fill-panel evo-stroke" cx="166" cy="274" r="18"/>
                            <circle class="evo-stroke" cx="166" cy="274" r="4.5"/>
                        </g>

                        <!-- Level 1: Armored Legs, Knee Pistons & Heavy Boots -->
                        <g class="evo-l1">
                            <!-- Left leg -->
                            <rect class="evo-fill-panel evo-stroke" x="90" y="256" width="28" height="44" rx="9"/>
                            <circle class="evo-fill-accent evo-stroke" cx="104" cy="304" r="10"/>
                            <rect class="evo-fill-panel evo-stroke" x="87" y="310" width="32" height="38" rx="9"/>
                            <rect class="evo-fill-accent evo-stroke" x="76" y="346" width="48" height="22" rx="9"/>
                            <!-- Right leg -->
                            <rect class="evo-fill-panel evo-stroke" x="142" y="256" width="28" height="44" rx="9"/>
                            <circle class="evo-fill-accent evo-stroke" cx="156" cy="304" r="10"/>
                            <rect class="evo-fill-panel evo-stroke" x="141" y="310" width="32" height="38" rx="9"/>
                            <rect class="evo-fill-accent evo-stroke" x="136" y="346" width="48" height="22" rx="9"/>
                        </g>
                    </svg>
                    <p id="cv-evo-caption" class="cv-evo-caption"><strong>AGENTS &amp; MCP</strong> · 2024–26 · Agentes, LoRA &amp; EU AI Act</p>
                </div>

                <div id="cv-evo-slider" class="cv-evo-slider">
                    <div id="cv-evo-rail" class="cv-evo-rail"></div>
                    <div id="cv-evo-thumb" class="cv-evo-thumb" role="slider" aria-label="Nivel de evolución" aria-valuemin="0" aria-valuemax="6" aria-valuenow="5" tabindex="0">
                        <span></span><span></span><span></span>
                    </div>
                    ${stepsHtml}
                </div>
            </div>
        `;
    }

    function initEvolutionWidget() {
        const widget = document.getElementById('cv-evo-widget');
        const slider = document.getElementById('cv-evo-slider');
        const thumb = document.getElementById('cv-evo-thumb');
        const caption = document.getElementById('cv-evo-caption');
        if (!widget || !slider || !thumb) return;

        const MAX_EVO_LEVEL = 6;
        const buttons = Array.from(slider.querySelectorAll('.cv-evo-step'));
        let currentLevel = 5;
        let direction = 1;
        let pausedByUser = false;
        let dragging = false;

        function setLevel(lvl) {
            const clamped = Math.max(0, Math.min(MAX_EVO_LEVEL, Math.round(lvl)));
            currentLevel = clamped;
            widget.dataset.level = String(clamped);
            thumb.setAttribute('aria-valuenow', String(clamped));

            // Top position: level 6 = top (~7%), level 0 = bottom (~93%)
            const pct = 7 + ((MAX_EVO_LEVEL - clamped) / MAX_EVO_LEVEL) * 86;
            thumb.style.top = `${pct}%`;

            buttons.forEach((btn) => {
                btn.classList.toggle('is-active', Number(btn.dataset.evoLevel) === clamped);
            });

            const meta = EVO_LEVELS.find((e) => e.level === clamped);
            if (caption && meta) {
                caption.innerHTML = `<strong>${escapeHtml(meta.label)}</strong> · ${escapeHtml(meta.sub)}`;
            }
        }

        function levelFromClientY(clientY) {
            const rect = slider.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height)));
            return Math.round((1 - ratio) * MAX_EVO_LEVEL);
        }

        slider.addEventListener('click', (e) => {
            const btn = e.target.closest('.cv-evo-step');
            if (btn) {
                setLevel(Number(btn.dataset.evoLevel));
                return;
            }
            if (e.target.closest('#cv-evo-rail')) {
                setLevel(levelFromClientY(e.clientY));
            }
        });

        thumb.addEventListener('pointerdown', (e) => {
            dragging = true;
            pausedByUser = true;
            thumb.setPointerCapture(e.pointerId);
        });

        thumb.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            setLevel(levelFromClientY(e.clientY));
        });

        thumb.addEventListener('pointerup', () => {
            dragging = false;
        });

        widget.addEventListener('mouseenter', () => { pausedByUser = true; });
        widget.addEventListener('mouseleave', () => { if (!dragging) pausedByUser = false; });

        setLevel(currentLevel);

        setInterval(() => {
            if (pausedByUser || dragging || state.currentRoute !== 'cv' || document.hidden) return;
            if (currentLevel >= MAX_EVO_LEVEL) direction = -1;
            else if (currentLevel <= 0) direction = 1;
            setLevel(currentLevel + direction);
        }, 1600);
    }

    function renderCV() {
        if (!dom.cvRoot || !window.FENIX_CV) return;
        const { profile, stackDomains = [], stackConcepts = [], timeline, education } = window.FENIX_CV;

        const qualitiesHtml = profile.qualities
            .map((q) => `<span class="cv-pill">${escapeHtml(q)}</span>`)
            .join('');

        const stackDomainsHtml = stackDomains
            .map((d, i) => `<button type="button" class="cv-stack-filter${i === 0 ? ' is-active' : ''}" data-stack-domain="${escapeHtml(d.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${escapeHtml(d.label)}</button>`)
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
                const thumbClass = isBottomImage
                    ? 'cv-banner'
                    : (item.imageStyle === 'logo' ? 'cv-thumb cv-thumb--logo' : 'cv-thumb');
                const mediaHtml = hasImage
                    ? `<figure class="${thumbClass}" data-lightbox-src="${escapeHtml(item.image)}" data-lightbox-caption="${escapeHtml(item.imageAlt || item.company)}">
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
                                ${buildEvolutionWidgetHtml()}
                            </div>
                        </section>

                        <section id="cv-slide-stack" class="view-card cv-slide is-wide">
                            <div class="cv-section-head">
                                <h2 class="cv-section-title">Capacidades &amp; Stack 2026</h2>
                                <span class="cv-section-note">${stackConcepts.length} conceptos interactivos · Pulsa para inspeccionar</span>
                            </div>
                            <div class="cv-stack-shell">
                                <div class="cv-stack-filters" role="group" aria-label="Filtrar capacidades por dominio">
                                    ${stackDomainsHtml}
                                </div>
                                <div id="cv-stack-buttons" class="cv-stack-buttons" role="listbox" aria-label="Conceptos de stack"></div>
                                <div id="cv-stack-inspector" class="cv-stack-inspector" aria-live="polite"></div>
                            </div>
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
        initCvStackInspector(stackDomains, stackConcepts);
        initMiniCarousels();
        initEvolutionWidget();
    }

    function initCvStackInspector(domains, concepts) {
        const slide = document.getElementById('cv-slide-stack');
        const btnWrap = document.getElementById('cv-stack-buttons');
        const inspector = document.getElementById('cv-stack-inspector');
        if (!slide || !btnWrap || !inspector || !concepts.length) return;

        const domainMap = Object.fromEntries(domains.map((d) => [d.id, d.label]));
        let activeDomain = 'all';
        let activeId = concepts[0].id;

        const renderInspector = (item) => {
            if (!item) return;
            const isInternal = item.proofUrl && item.proofUrl.startsWith('https://fenix.ninja/#');
            const internalRoute = isInternal ? item.proofUrl.split('#')[1] : '';
            const ctaHtml = isInternal
                ? `<button type="button" class="cv-insp-cta" data-go-route="${escapeHtml(internalRoute)}">${escapeHtml(item.proofLabel)} →</button>`
                : `<a href="${escapeHtml(item.proofUrl)}" target="_blank" rel="noopener noreferrer" class="cv-insp-cta">${escapeHtml(item.proofLabel)} ↗</a>`;

            inspector.innerHTML = `
                <div class="cv-insp-head">
                    <span class="cv-insp-domain">${escapeHtml(domainMap[item.domain] || item.domain)}</span>
                    <h3 class="cv-insp-title">${escapeHtml(item.label)}</h3>
                </div>
                <div class="cv-insp-grid">
                    <div class="cv-insp-block">
                        <span class="cv-insp-lbl">Qué es</span>
                        <p>${escapeHtml(item.what)}</p>
                    </div>
                    <div class="cv-insp-block">
                        <span class="cv-insp-lbl">Impacto en producción</span>
                        <p>${escapeHtml(item.impact)}</p>
                    </div>
                    <div class="cv-insp-block is-proof">
                        <span class="cv-insp-lbl">Prueba viva</span>
                        <p>Implementado y verificable en el ecosistema fenix.ninja.</p>
                        ${ctaHtml}
                    </div>
                </div>
            `;
        };

        const renderButtons = () => {
            const list = activeDomain === 'all'
                ? concepts
                : concepts.filter((c) => c.domain === activeDomain);
            if (!list.some((c) => c.id === activeId) && list.length) {
                activeId = list[0].id;
            }
            btnWrap.innerHTML = list
                .map((c) => {
                    const isOn = c.id === activeId;
                    return `<button type="button" class="cv-concept-btn${isOn ? ' is-active' : ''}" data-concept-id="${escapeHtml(c.id)}" aria-selected="${isOn ? 'true' : 'false'}">${escapeHtml(c.label)}</button>`;
                })
                .join('');
            renderInspector(list.find((c) => c.id === activeId) || list[0]);
        };

        slide.addEventListener('click', (e) => {
            const domBtn = e.target.closest('[data-stack-domain]');
            if (domBtn) {
                activeDomain = domBtn.dataset.stackDomain;
                slide.querySelectorAll('[data-stack-domain]').forEach((b) => {
                    const on = b === domBtn;
                    b.classList.toggle('is-active', on);
                    b.setAttribute('aria-pressed', on ? 'true' : 'false');
                });
                renderButtons();
                return;
            }
            const cBtn = e.target.closest('[data-concept-id]');
            if (cBtn) {
                activeId = cBtn.dataset.conceptId;
                renderButtons();
            }
        });

        renderButtons();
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
        const waMsg = 'Hola Fénix, vengo desde fenix.ninja y me gustaría hablar contigo sobre un proyecto de IA / arquitectura.';
        const waUrl = `https://wa.me/34627118121?text=${encodeURIComponent(waMsg)}`;

        const primaryUrls = new Set([
            'https://linkedin.com/in/fenixbinario',
            'https://github.com/fenixninja'
        ]);
        const primaryLinks = window.FENIX_CV.links.filter((l) => primaryUrls.has(l.url));
        const secondaryLinks = window.FENIX_CV.links.filter((l) => !primaryUrls.has(l.url));

        const primaryHtml = primaryLinks
            .map((item) => `
                <a class="contact-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                    <strong>${escapeHtml(item.label)}</strong>
                    <span>${escapeHtml(item.handle)} ↗</span>
                </a>
            `)
            .join('');

        const secondaryHtml = secondaryLinks
            .map((item) => `
                <a class="contact-chip" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)} ↗</a>
            `)
            .join('');

        dom.contactRoot.innerHTML = `
            <div class="view-card">
                <div class="contact-layout">
                    <div>
                        <div class="contact-status">
                            <span class="dot"></span>
                            <span>status: available · Tarragona, España / Remoto</span>
                        </div>
                        <p class="view-eyebrow">#contact · Abierto a nuevas oportunidades</p>
                        <h1 class="view-title">¿Hablamos de tu equipo o producto?</h1>
                        <p class="view-lead">
                            Más allá de escribir código, disfruto ayudando a equipos a llevar la IA y los agentes a producción con criterio, seguridad y sin humo. Si buscáis a alguien técnico, resolutivo y con visión de producto, me encantará conoceros.
                        </p>

                        <div class="contact-pillars">
                            <div class="contact-pillar">
                                <h3>01 · Arquitectura Multiagente &amp; MCP</h3>
                                <p>Orquestación de agentes autónomos en producción, fine-tuning/LoRA y guardrails deterministas.</p>
                            </div>
                            <div class="contact-pillar">
                                <h3>02 · EU AI Act &amp; Soberanía de datos</h3>
                                <p>Cumplimiento técnico accionable (AESIA / Compliance-as-Code) sin frenar el roadmap de producto.</p>
                            </div>
                            <div class="contact-pillar">
                                <h3>03 · Producto End-to-End (IA / WhatsApp / IoT)</h3>
                                <p>De prototipo hardware o MVP hasta plataforma escalable en producción con integración real.</p>
                            </div>
                        </div>
                    </div>

                    <div class="contact-right">
                        <div class="contact-walink-card">
                            <span class="contact-walink-eyebrow">WAlink Directo · WhatsApp</span>
                            <a class="contact-qr-box" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir chat de WhatsApp con Fénix Ríos">
                                <img src="src/contact-walink-qr.png" alt="Código QR WAlink para escribir por WhatsApp a Fénix Ríos" loading="lazy" decoding="async">
                            </a>
                            <p class="contact-walink-note">
                                Escanea el QR desde tu móvil o pulsa el botón para abrir WhatsApp con un mensaje ya preparado.
                            </p>
                            <a class="btn-accent" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">💬 Escribir por WhatsApp ↗</a>
                        </div>

                        <div class="contact-primary-links">
                            ${primaryHtml}
                        </div>

                        <div class="contact-secondary-chips">
                            ${secondaryHtml}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function openVideoModal(reelId) {
        if (!dom.videoModal || !dom.videoDialog || !dom.videoBody || !window.FENIX_SKILLS) return;
        const reel = window.FENIX_SKILLS.reels.find((r) => r.id === reelId);
        if (!reel) return;

        const isVertical = reel.format === 'vertical';
        dom.videoDialog.classList.toggle('is-vertical', isVertical);

        let stageHtml = '';
        if (reel.videoUrl) {
            if (/youtube\.com|youtu\.be|vimeo\.com/i.test(reel.videoUrl)) {
                stageHtml = `<iframe src="${escapeHtml(reel.videoUrl)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
            } else {
                stageHtml = `<video src="${escapeHtml(reel.videoUrl)}" poster="${escapeHtml(reel.poster || '')}" controls autoplay playsinline></video>`;
            }
        } else {
            const firstChapter = reel.chapters && reel.chapters[0] ? reel.chapters[0].text : reel.hook;
            stageHtml = `
                <div class="video-placeholder-stage" style="background-image:url('${escapeHtml(reel.poster || '')}')">
                    <div class="video-placeholder-content">
                        <span class="skill-badge" style="align-self:flex-start;">${isVertical ? '9:16 · REEL' : '16:9 · DEEP DIVE'}</span>
                        <div class="video-sim-bar"><div id="video-sim-fill" class="video-sim-fill"></div></div>
                        <p id="video-sim-caption" class="video-sim-caption">00:00 · ${escapeHtml(firstChapter)}</p>
                        <p class="video-sim-caption" style="opacity:0.6;">Vídeo en edición · Explora los capítulos técnicos de esta píldora</p>
                    </div>
                </div>
            `;
        }

        const chaptersHtml = (reel.chapters || [])
            .map((ch, i) => `
                <li>
                    <button type="button" class="video-modal-chapter-btn${i === 0 ? ' is-active' : ''}" data-chapter-idx="${i}" data-chapter-time="${escapeHtml(ch.time)}" data-chapter-text="${escapeHtml(ch.text)}">
                        <span class="skill-time">${escapeHtml(ch.time)}</span>
                        <span>${escapeHtml(ch.text)}</span>
                    </button>
                </li>
            `)
            .join('');

        dom.videoBody.innerHTML = `
            <div class="video-stage ${isVertical ? 'is-vertical' : 'is-horizontal'}">
                ${stageHtml}
            </div>
            <div>
                <p class="skill-meta-cat">${escapeHtml(reel.categoryLabel)} · ${escapeHtml(reel.duration)}</p>
                <h2 class="skill-title" style="font-size:1.25rem;">${escapeHtml(reel.title)}</h2>
                <p class="skill-hook">${escapeHtml(reel.hook)}</p>
                <div class="cv-tags">${(reel.tags || []).map((t) => `<span class="cv-tag">${escapeHtml(t)}</span>`).join('')}</div>
                <ul class="video-modal-chapters">${chaptersHtml}</ul>
            </div>
        `;

        dom.videoModal.classList.add('is-open');
        dom.videoModal.setAttribute('aria-hidden', 'false');
    }

    function closeVideoModal() {
        if (!dom.videoModal || !dom.videoBody) return;
        dom.videoModal.classList.remove('is-open');
        dom.videoModal.setAttribute('aria-hidden', 'true');
        dom.videoBody.innerHTML = '';
    }

    function renderSkillsCards() {
        const track = document.getElementById('skills-track');
        if (!track || !window.FENIX_SKILLS) return;

        const filtered = window.FENIX_SKILLS.reels.filter((r) => {
            const okCat = state.skillCategory === 'all' || r.category === state.skillCategory;
            const okFmt = state.skillFormat === 'all' || r.format === state.skillFormat;
            return okCat && okFmt;
        });

        if (!filtered.length) {
            track.innerHTML = `<div class="view-card" style="width:100%;"><p class="view-lead">No hay píldoras con este filtro todavía.</p></div>`;
            return;
        }

        track.innerHTML = filtered
            .map((reel) => {
                const isVertical = reel.format === 'vertical';
                const formatBadge = isVertical ? '9:16 · Reel' : '16:9 · Deep Dive';
                const statusText = reel.videoUrl ? 'Ver píldora' : 'Próximamente · Ver capítulos';
                const chaptersHtml = (reel.chapters || [])
                    .map((ch) => `<li><span class="skill-time">${escapeHtml(ch.time)}</span><span>${escapeHtml(ch.text)}</span></li>`)
                    .join('');
                const tagsHtml = (reel.tags || [])
                    .map((t) => `<span class="cv-tag">${escapeHtml(t)}</span>`)
                    .join('');

                return `
                    <article class="view-card skill-card skill-card--${isVertical ? 'vertical' : 'horizontal'}">
                        <div class="skill-card-layout">
                            <div class="skill-video-frame" data-open-reel="${escapeHtml(reel.id)}" role="button" tabindex="0" aria-label="Reproducir ${escapeHtml(reel.title)}">
                                <img src="${escapeHtml(reel.poster)}" alt="${escapeHtml(reel.title)}" loading="lazy" decoding="async">
                                <div class="skill-frame-overlay">
                                    <div class="skill-frame-top">
                                        <span class="skill-badge">${formatBadge}</span>
                                        <span class="skill-duration">${escapeHtml(reel.duration)}</span>
                                    </div>
                                    <span class="skill-play-btn" aria-hidden="true">▶</span>
                                    <span class="skill-frame-status">${statusText}</span>
                                </div>
                            </div>
                            <div>
                                <p class="skill-meta-cat">${escapeHtml(reel.categoryLabel)}</p>
                                <h2 class="skill-title">${escapeHtml(reel.title)}</h2>
                                <p class="skill-hook">${escapeHtml(reel.hook)}</p>
                                <ul class="skill-chapters">${chaptersHtml}</ul>
                                <div class="cv-tags">${tagsHtml}</div>
                            </div>
                        </div>
                    </article>
                `;
            })
            .join('');

        track.scrollLeft = 0;
    }

    function stepSkillsTrack(delta) {
        const track = document.getElementById('skills-track');
        if (!track) return;
        track.scrollBy({ left: delta * 540, behavior: 'smooth' });
    }

    function projectMatchesCategory(p, catId) {
        if (catId === 'all') return true;
        if (Array.isArray(p.categories)) return p.categories.includes(catId);
        return p.category === catId;
    }

    function renderProjectsCards() {
        const track = document.getElementById('projects-track');
        if (!track || !window.FENIX_PROJECTS) return;

        const filtered = window.FENIX_PROJECTS.items
            .filter((p) => projectMatchesCategory(p, state.projectCategory))
            .slice()
            .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

        if (!filtered.length) {
            track.innerHTML = `<div class="view-card" style="width:100%;"><p class="view-lead">No hay proyectos en esta categoría todavía.</p></div>`;
            return;
        }

        track.innerHTML = filtered
            .map((p) => {
                const allProjectImages = [];
                if (p.image) allProjectImages.push({ src: p.image, caption: p.name });
                if (Array.isArray(p.gallery)) {
                    p.gallery.forEach((g) => allProjectImages.push({ src: g.src, caption: g.alt || p.name }));
                }
                const mediaHtml = p.image
                    ? `<figure class="project-media" data-open-project-gallery="${escapeHtml(p.id)}" data-gallery-idx="0">
                           <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async">
                       </figure>`
                    : '';
                const previewGallery = Array.isArray(p.gallery) ? p.gallery.slice(0, p.maxPreviewThumbs || p.gallery.length) : [];
                const extraGalleryHtml = previewGallery.length
                    ? `<div class="cv-gallery" style="margin-top:0;margin-bottom:0.85rem;">${previewGallery.map((g, gIdx) => `
                           <figure class="cv-thumb" data-open-project-gallery="${escapeHtml(p.id)}" data-gallery-idx="${gIdx + (p.image ? 1 : 0)}">
                               <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.alt || p.name)}" loading="lazy" decoding="async">
                           </figure>
                       `).join('')}</div>`
                    : '';
                const galleryBtn = allProjectImages.length > 1
                    ? `<button type="button" class="project-btn" data-open-project-gallery="${escapeHtml(p.id)}" data-gallery-idx="0">🖼 Ver galería (${allProjectImages.length})</button>`
                    : '';
                const tagsHtml = (p.tags || [])
                    .map((t) => `<span class="cv-tag">${escapeHtml(t)}</span>`)
                    .join('');
                const featuresHtml = Array.isArray(p.features) && p.features.length
                    ? `<ul class="project-features">${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
                    : '';
                const liveBtn = p.liveUrl
                    ? `<a class="project-btn project-btn--primary" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Abrir web ↗</a>`
                    : '';
                const extraLinkBtns = Array.isArray(p.extraLinks) && p.extraLinks.length
                    ? p.extraLinks.map((lnk) => `
                          <a class="project-btn" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)}</a>
                      `).join('')
                    : '';
                const videoBtns = Array.isArray(p.videos) && p.videos.length
                    ? p.videos.map((v, vIdx) => `
                          <button type="button" class="project-btn" data-open-project-video="${escapeHtml(p.id)}" data-video-idx="${vIdx}">${escapeHtml(v.label || '▶ Vídeo')}</button>
                      `).join('')
                    : (p.videoUrl ? `<a class="project-btn" href="${escapeHtml(p.videoUrl)}" target="_blank" rel="noopener noreferrer">▶ Vídeo ↗</a>` : '');
                const repoBtn = p.repoUrl
                    ? `<a class="project-btn" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
                    : '';
                const dateMeta = p.dateLabel ? `${escapeHtml(p.dateLabel)} · ` : '';

                return `
                    <article class="view-card project-card">
                        <div>
                            <div class="project-head">
                                <span class="project-cat">${dateMeta}${escapeHtml(p.categoryLabel)}</span>
                                <span class="project-status">${escapeHtml(p.status)}</span>
                            </div>
                            <h2 class="project-name">${escapeHtml(p.name)}</h2>
                            ${mediaHtml}
                            ${extraGalleryHtml}
                            <p class="project-summary">${escapeHtml(p.summary)}</p>
                            ${featuresHtml}
                            <div class="cv-tags">${tagsHtml}</div>
                        </div>
                        <div class="project-actions">
                            ${liveBtn}
                            ${galleryBtn}
                            ${videoBtns}
                            ${extraLinkBtns}
                            ${repoBtn}
                        </div>
                    </article>
                `;
            })
            .join('');

        track.scrollLeft = 0;
    }

    function openProjectVideoModal(projectId, videoIdx) {
        if (!dom.videoModal || !dom.videoDialog || !dom.videoBody || !window.FENIX_PROJECTS) return;
        const project = window.FENIX_PROJECTS.items.find((p) => p.id === projectId);
        if (!project || !Array.isArray(project.videos) || !project.videos[videoIdx]) return;

        const video = project.videos[videoIdx];
        const sep = video.embedUrl.includes('?') ? '&' : '?';
        const src = `${video.embedUrl}${sep}autoplay=1&rel=0`;

        dom.videoDialog.classList.remove('is-vertical');
        dom.videoBody.innerHTML = `
            <div class="video-stage is-horizontal">
                <iframe src="${escapeHtml(src)}" title="${escapeHtml(video.title || project.name)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
            <div>
                <p class="skill-meta-cat">${escapeHtml(project.dateLabel || '')} · ${escapeHtml(project.categoryLabel)}</p>
                <h2 class="skill-title" style="font-size:1.2rem;">${escapeHtml(video.title || project.name)}</h2>
                <p class="skill-hook" style="margin-bottom:0.75rem;">${escapeHtml(project.summary)}</p>
                ${project.videos.length > 1 ? `
                    <div class="project-actions" style="padding-top:0.65rem;">
                        ${project.videos.map((v, i) => `
                            <button type="button" class="project-btn${i === videoIdx ? ' project-btn--primary' : ''}" data-open-project-video="${escapeHtml(project.id)}" data-video-idx="${i}">${escapeHtml(v.label || `▶ Vídeo ${i + 1}`)}</button>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;

        dom.videoModal.classList.add('is-open');
        dom.videoModal.setAttribute('aria-hidden', 'false');
    }

    function stepProjectsTrack(delta) {
        const track = document.getElementById('projects-track');
        if (!track) return;
        track.scrollBy({ left: delta * 460, behavior: 'smooth' });
    }

    function renderProjects() {
        if (!dom.projectsRoot || !window.FENIX_PROJECTS) return;
        const { categories, items } = window.FENIX_PROJECTS;

        const catBtns = categories
            .map((c) => {
                const count = items.filter((p) => projectMatchesCategory(p, c.id)).length;
                return `<button type="button" class="skill-filter-btn${c.id === state.projectCategory ? ' is-active' : ''}" data-project-cat="${c.id}">${escapeHtml(c.label)} (${count})</button>`;
            })
            .join('');

        dom.projectsRoot.innerHTML = `
            <div class="skills-shell">
                <div class="skills-toolbar">
                    <div class="skills-filters" role="group" aria-label="Filtrar proyectos">
                        ${catBtns}
                    </div>
                    <span class="cv-section-note">${items.length} proyectos · ecosistema fenix.ninja</span>
                </div>

                <div class="skills-track-wrap">
                    <button type="button" id="projects-prev" class="cv-arrow prev" aria-label="Proyecto anterior">←</button>
                    <div id="projects-track" class="skills-track"></div>
                    <button type="button" id="projects-next" class="cv-arrow next" aria-label="Siguiente proyecto">→</button>
                </div>
            </div>
        `;

        renderProjectsCards();

        const prevBtn = document.getElementById('projects-prev');
        const nextBtn = document.getElementById('projects-next');
        if (prevBtn) prevBtn.addEventListener('click', () => stepProjectsTrack(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => stepProjectsTrack(1));

        dom.projectsRoot.addEventListener('click', (e) => {
            const catBtn = e.target.closest('[data-project-cat]');
            if (catBtn) {
                state.projectCategory = catBtn.dataset.projectCat;
                dom.projectsRoot.querySelectorAll('[data-project-cat]').forEach((b) => b.classList.toggle('is-active', b === catBtn));
                renderProjectsCards();
            }
        });

        window.addEventListener('wheel', (e) => {
            if (state.currentRoute !== 'projects' || !isDesktopHorizontal()) return;
            if (dom.lightbox && dom.lightbox.classList.contains('is-open')) return;
            if (e.target.closest('.nav-chips') || e.target.closest('.skills-toolbar')) return;
            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

            const card = e.target.closest('.project-card');
            if (card && card.scrollHeight > card.clientHeight + 4) {
                const atTop = card.scrollTop <= 0 && e.deltaY < 0;
                const atBottom = card.scrollTop + card.clientHeight >= card.scrollHeight - 4 && e.deltaY > 0;
                if (!atTop && !atBottom) return;
            }

            const track = document.getElementById('projects-track');
            if (!track) return;
            e.preventDefault();
            track.scrollLeft += e.deltaY * 1.25;
        }, { passive: false });
    }

    function finetuneMatchesCategory(item, catId) {
        if (catId === 'all') return true;
        if (Array.isArray(item.categories)) return item.categories.includes(catId);
        return item.category === catId;
    }

    function renderFinetuneCards() {
        const track = document.getElementById('finetune-track');
        if (!track || !window.FENIX_FINETUNE) return;

        const filtered = window.FENIX_FINETUNE.items
            .filter((item) => finetuneMatchesCategory(item, state.finetuneCategory))
            .slice()
            .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

        if (!filtered.length) {
            track.innerHTML = `<div class="view-card" style="width:100%;"><p class="view-lead">No hay modelos en esta categoría todavía.</p></div>`;
            return;
        }

        track.innerHTML = filtered
            .map((m) => {
                const allImages = [];
                if (m.image) allImages.push({ src: m.image, caption: m.name });
                if (Array.isArray(m.gallery)) {
                    m.gallery.forEach((g) => allImages.push({ src: g.src, caption: g.alt || m.name }));
                }
                const mediaHtml = m.image
                    ? `<figure class="project-media" data-open-finetune-gallery="${escapeHtml(m.id)}" data-gallery-idx="0">
                           <img src="${escapeHtml(m.image)}" alt="${escapeHtml(m.name)}" loading="lazy" decoding="async">
                       </figure>`
                    : '';
                const specsHtml = Array.isArray(m.specs) && m.specs.length
                    ? `<dl class="finetune-specs">${m.specs.map((s) => `
                           <div class="finetune-spec">
                               <dt>${escapeHtml(s.label)}</dt>
                               <dd>${escapeHtml(s.value)}</dd>
                           </div>
                       `).join('')}</dl>`
                    : '';
                const featuresHtml = Array.isArray(m.features) && m.features.length
                    ? `<ul class="project-features">${m.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
                    : '';
                const tagsHtml = (m.tags || [])
                    .map((t) => `<span class="cv-tag">${escapeHtml(t)}</span>`)
                    .join('');

                // Botones opcionales: solo se renderizan los configurados en el ítem
                const actionButtons = [];
                if (m.hfUrl) {
                    actionButtons.push(`<a class="project-btn project-btn--primary" href="${escapeHtml(m.hfUrl)}" target="_blank" rel="noopener noreferrer">Hugging Face ↗</a>`);
                }
                if (m.colabUrl) {
                    actionButtons.push(`<a class="project-btn${actionButtons.length ? '' : ' project-btn--primary'}" href="${escapeHtml(m.colabUrl)}" target="_blank" rel="noopener noreferrer">Google Colab ↗</a>`);
                }
                if (m.kaggleUrl) {
                    actionButtons.push(`<a class="project-btn" href="${escapeHtml(m.kaggleUrl)}" target="_blank" rel="noopener noreferrer">Kaggle ↗</a>`);
                }
                if (m.demoUrl) {
                    actionButtons.push(`<a class="project-btn" href="${escapeHtml(m.demoUrl)}" target="_blank" rel="noopener noreferrer">Abrir demo ↗</a>`);
                }
                if (m.repoUrl) {
                    actionButtons.push(`<a class="project-btn" href="${escapeHtml(m.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`);
                }
                if (allImages.length > 1) {
                    actionButtons.push(`<button type="button" class="project-btn" data-open-finetune-gallery="${escapeHtml(m.id)}" data-gallery-idx="0">🖼 Ver galería (${allImages.length})</button>`);
                }
                if (Array.isArray(m.extraLinks) && m.extraLinks.length) {
                    m.extraLinks.forEach((lnk) => {
                        actionButtons.push(`<a class="project-btn" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)}</a>`);
                    });
                }

                const actionsHtml = actionButtons.length
                    ? `<div class="project-actions">${actionButtons.join('')}</div>`
                    : '';
                const dateMeta = m.dateLabel ? `${escapeHtml(m.dateLabel)} · ` : '';

                return `
                    <article class="view-card project-card finetune-card">
                        <div>
                            <div class="project-head">
                                <span class="project-cat">${dateMeta}${escapeHtml(m.categoryLabel)}</span>
                                <span class="project-status">${escapeHtml(m.status)}</span>
                            </div>
                            <h2 class="project-name">${escapeHtml(m.name)}</h2>
                            ${mediaHtml}
                            ${specsHtml}
                            <p class="project-summary">${escapeHtml(m.summary)}</p>
                            ${featuresHtml}
                            <div class="cv-tags">${tagsHtml}</div>
                            ${m.voiceId ? `<div class="card-voice-slot" data-voice-key="${escapeHtml(m.voiceId)}"></div>` : ''}
                        </div>
                        ${actionsHtml}
                    </article>
                `;
            })
            .join('');

        if (window.CORP_AUDIO && window.FENIX_VOICE_DATA) {
            track.querySelectorAll('.card-voice-slot[data-voice-key]').forEach((slot) => {
                const item = window.FENIX_VOICE_DATA[slot.dataset.voiceKey];
                const card = slot.closest('.project-card');
                if (item && card) window.CORP_AUDIO.mount(slot, item, { compact: true, hoverZoneEl: card });
            });
        }

        track.scrollLeft = 0;
    }

    function stepFinetuneTrack(delta) {
        const track = document.getElementById('finetune-track');
        if (!track) return;
        track.scrollBy({ left: delta * 460, behavior: 'smooth' });
    }

    function renderFinetune() {
        if (!dom.finetuneRoot || !window.FENIX_FINETUNE) return;
        const { categories, items } = window.FENIX_FINETUNE;

        const catBtns = categories
            .map((c) => {
                const count = items.filter((item) => finetuneMatchesCategory(item, c.id)).length;
                return `<button type="button" class="skill-filter-btn${c.id === state.finetuneCategory ? ' is-active' : ''}" data-finetune-cat="${c.id}">${escapeHtml(c.label)} (${count})</button>`;
            })
            .join('');

        const countLabel = items.length === 1 ? '1 modelo' : `${items.length} modelos`;

        dom.finetuneRoot.innerHTML = `
            <div class="skills-shell">
                <div class="skills-toolbar">
                    <div class="skills-filters" role="group" aria-label="Filtrar modelos de Lab-AI">
                        ${catBtns}
                    </div>
                    <span class="cv-section-note">${countLabel} · Lab-AI · fenix.ninja</span>
                </div>

                <div class="skills-track-wrap">
                    <button type="button" id="finetune-prev" class="cv-arrow prev" aria-label="Modelo anterior">←</button>
                    <div id="finetune-track" class="skills-track"></div>
                    <button type="button" id="finetune-next" class="cv-arrow next" aria-label="Siguiente modelo">→</button>
                </div>
            </div>
        `;

        renderFinetuneCards();

        const prevBtn = document.getElementById('finetune-prev');
        const nextBtn = document.getElementById('finetune-next');
        if (prevBtn) prevBtn.addEventListener('click', () => stepFinetuneTrack(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => stepFinetuneTrack(1));

        dom.finetuneRoot.addEventListener('click', (e) => {
            const catBtn = e.target.closest('[data-finetune-cat]');
            if (catBtn) {
                state.finetuneCategory = catBtn.dataset.finetuneCat;
                dom.finetuneRoot.querySelectorAll('[data-finetune-cat]').forEach((b) => b.classList.toggle('is-active', b === catBtn));
                renderFinetuneCards();
            }
        });

        window.addEventListener('wheel', (e) => {
            if (state.currentRoute !== 'finetune' || !isDesktopHorizontal()) return;
            if (dom.lightbox && dom.lightbox.classList.contains('is-open')) return;
            if (e.target.closest('.nav-chips') || e.target.closest('.skills-toolbar')) return;
            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

            const card = e.target.closest('.project-card');
            if (card && card.scrollHeight > card.clientHeight + 4) {
                const atTop = card.scrollTop <= 0 && e.deltaY < 0;
                const atBottom = card.scrollTop + card.clientHeight >= card.scrollHeight - 4 && e.deltaY > 0;
                if (!atTop && !atBottom) return;
            }

            const track = document.getElementById('finetune-track');
            if (!track) return;
            e.preventDefault();
            track.scrollLeft += e.deltaY * 1.25;
        }, { passive: false });
    }

    function corporateMatchesCategory(item, catId) {
        if (catId === 'all') return true;
        if (Array.isArray(item.categories)) return item.categories.includes(catId);
        return item.category === catId;
    }

    function renderCorporateCards() {
        const track = document.getElementById('corporate-track');
        if (!track || !window.FENIX_CORPORATE) return;

        const filtered = window.FENIX_CORPORATE.items
            .filter((item) => corporateMatchesCategory(item, state.corporateCategory))
            .slice()
            .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

        if (!filtered.length) {
            track.innerHTML = `<div class="view-card" style="width:100%;"><p class="view-lead">No hay soluciones corporativas en esta categoría todavía.</p></div>`;
            return;
        }

        track.innerHTML = filtered
            .map((item) => {
                const mediaHtml = item.image
                    ? `<figure class="project-media" data-lightbox-src="${escapeHtml(item.image)}" data-lightbox-caption="${escapeHtml(item.name)}">
                           <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async">
                       </figure>`
                    : '';
                const specsHtml = Array.isArray(item.specs) && item.specs.length
                    ? `<dl class="finetune-specs">${item.specs.map((s) => `
                           <div class="finetune-spec">
                               <dt>${escapeHtml(s.label)}</dt>
                               <dd>${escapeHtml(s.value)}</dd>
                           </div>
                       `).join('')}</dl>`
                    : '';
                const featuresHtml = Array.isArray(item.features) && item.features.length
                    ? `<ul class="project-features">${item.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
                    : '';
                const tagsHtml = (item.tags || [])
                    .map((t) => `<span class="cv-tag">${escapeHtml(t)}</span>`)
                    .join('');

                const actionButtons = [];
                if (item.demoUrl) {
                    actionButtons.push(`<a class="project-btn project-btn--primary" href="${escapeHtml(item.demoUrl)}" target="_blank" rel="noopener noreferrer">Abrir ROI-AI ↗</a>`);
                }
                if (item.repoUrl) {
                    actionButtons.push(`<a class="project-btn" href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`);
                }
                if (Array.isArray(item.extraLinks) && item.extraLinks.length) {
                    item.extraLinks.forEach((lnk) => {
                        actionButtons.push(`<a class="project-btn" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)}</a>`);
                    });
                }

                const actionsHtml = actionButtons.length
                    ? `<div class="project-actions">${actionButtons.join('')}</div>`
                    : '';
                const dateMeta = item.dateLabel ? `${escapeHtml(item.dateLabel)} · ` : '';

                return `
                    <article class="view-card project-card finetune-card">
                        <div>
                            <div class="project-head">
                                <span class="project-cat">${dateMeta}${escapeHtml(item.categoryLabel)}</span>
                                <span class="project-status">${escapeHtml(item.status)}</span>
                            </div>
                            <h2 class="project-name">${escapeHtml(item.name)}</h2>
                            ${mediaHtml}
                            ${specsHtml}
                            <p class="project-summary">${escapeHtml(item.summary)}</p>
                            ${featuresHtml}
                            <div class="cv-tags">${tagsHtml}</div>
                            ${item.voiceId ? `<div class="card-voice-slot" data-voice-key="${escapeHtml(item.voiceId)}"></div>` : ''}
                        </div>
                        ${actionsHtml}
                    </article>
                `;
            })
            .join('');

        if (window.CORP_AUDIO && window.FENIX_VOICE_DATA) {
            track.querySelectorAll('.card-voice-slot[data-voice-key]').forEach((slot) => {
                const vItem = window.FENIX_VOICE_DATA[slot.dataset.voiceKey];
                const card = slot.closest('.project-card');
                if (vItem && card) window.CORP_AUDIO.mount(slot, vItem, { compact: true, hoverZoneEl: card });
            });
        }

        track.scrollLeft = 0;
    }

    function stepCorporateTrack(delta) {
        const track = document.getElementById('corporate-track');
        if (!track) return;
        track.scrollBy({ left: delta * 460, behavior: 'smooth' });
    }

    function renderCorporate() {
        if (!dom.corporateRoot || !window.FENIX_CORPORATE) return;
        const { categories, items } = window.FENIX_CORPORATE;

        const catBtns = categories
            .map((c) => {
                const count = items.filter((item) => corporateMatchesCategory(item, c.id)).length;
                return `<button type="button" class="skill-filter-btn${c.id === state.corporateCategory ? ' is-active' : ''}" data-corporate-cat="${c.id}">${escapeHtml(c.label)} (${count})</button>`;
            })
            .join('');

        const countLabel = items.length === 1 ? '1 plataforma' : `${items.length} plataformas`;

        dom.corporateRoot.innerHTML = `
            <div class="skills-shell">
                <div class="skills-toolbar">
                    <div class="skills-filters" role="group" aria-label="Filtrar soluciones Corporate">
                        ${catBtns}
                    </div>
                    <span class="cv-section-note">${countLabel} · corporate.fenix.ninja</span>
                </div>

                <div class="skills-track-wrap">
                    <button type="button" id="corporate-prev" class="cv-arrow prev" aria-label="Elemento anterior">←</button>
                    <div id="corporate-track" class="skills-track"></div>
                    <button type="button" id="corporate-next" class="cv-arrow next" aria-label="Siguiente elemento">→</button>
                </div>
            </div>
        `;

        renderCorporateCards();

        const prevBtn = document.getElementById('corporate-prev');
        const nextBtn = document.getElementById('corporate-next');
        if (prevBtn) prevBtn.addEventListener('click', () => stepCorporateTrack(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => stepCorporateTrack(1));

        dom.corporateRoot.addEventListener('click', (e) => {
            const catBtn = e.target.closest('[data-corporate-cat]');
            if (catBtn) {
                state.corporateCategory = catBtn.dataset.corporateCat;
                dom.corporateRoot.querySelectorAll('[data-corporate-cat]').forEach((b) => b.classList.toggle('is-active', b === catBtn));
                renderCorporateCards();
            }
        });

        window.addEventListener('wheel', (e) => {
            if (state.currentRoute !== 'corporate' || !isDesktopHorizontal()) return;
            if (dom.lightbox && dom.lightbox.classList.contains('is-open')) return;
            if (e.target.closest('.nav-chips') || e.target.closest('.skills-toolbar')) return;
            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

            const card = e.target.closest('.project-card');
            if (card && card.scrollHeight > card.clientHeight + 4) {
                const atTop = card.scrollTop <= 0 && e.deltaY < 0;
                const atBottom = card.scrollTop + card.clientHeight >= card.scrollHeight - 4 && e.deltaY > 0;
                if (!atTop && !atBottom) return;
            }

            const track = document.getElementById('corporate-track');
            if (!track) return;
            e.preventDefault();
            track.scrollLeft += e.deltaY * 1.25;
        }, { passive: false });
    }

    function renderSkills() {
        if (!dom.skillsRoot || !window.FENIX_SKILLS) return;

        if (SKILLS_COMING_SOON) {
            dom.body.classList.add('skills-coming-soon');
            dom.skillsRoot.innerHTML = `
                <div class="skills-coming-card view-card">
                    <span class="project-status" style="display:inline-block;margin-bottom:0.9rem;">Estreno · 18 de diciembre</span>
                    <p class="view-eyebrow">#skills · Próximamente</p>
                    <h1 class="view-title">Skill Reels — Lo que no cabe en un PDF</h1>
                    <p class="view-lead">
                        El <strong>18 de diciembre</strong> publico las primeras píldoras en vídeo (9:16 y 16:9) explicando decisiones reales de arquitectura multiagente, MCP, fine-tuning, cumplimiento EU AI Act y hardware en campo.
                    </p>
                    <div class="project-actions" style="margin-top:1.5rem;">
                        <button type="button" class="btn-accent" data-go-route="projects">Explorar #projects →</button>
                        <button type="button" class="project-btn" data-go-route="cv">Ver #cv →</button>
                    </div>
                </div>
            `;
            return;
        }

        const { categories } = window.FENIX_SKILLS;

        const catBtns = categories
            .map((c) => `<button type="button" class="skill-filter-btn${c.id === state.skillCategory ? ' is-active' : ''}" data-skill-cat="${c.id}">${escapeHtml(c.label)}</button>`)
            .join('');

        dom.skillsRoot.innerHTML = `
            <div class="skills-shell">
                <div class="skills-toolbar">
                    <div class="skills-filters" role="group" aria-label="Filtrar por categoría">
                        ${catBtns}
                    </div>
                    <div class="skills-format-filters" role="group" aria-label="Filtrar por formato de vídeo">
                        <button type="button" class="skill-filter-btn is-active" data-skill-fmt="all">Todos</button>
                        <button type="button" class="skill-filter-btn" data-skill-fmt="vertical">9:16 Vertical</button>
                        <button type="button" class="skill-filter-btn" data-skill-fmt="horizontal">16:9 Horizontal</button>
                    </div>
                </div>

                <div class="skills-track-wrap">
                    <button type="button" id="skills-prev" class="cv-arrow prev" aria-label="Vídeo anterior">←</button>
                    <div id="skills-track" class="skills-track"></div>
                    <button type="button" id="skills-next" class="cv-arrow next" aria-label="Siguiente vídeo">→</button>
                </div>
            </div>
        `;

        renderSkillsCards();

        const prevBtn = document.getElementById('skills-prev');
        const nextBtn = document.getElementById('skills-next');
        if (prevBtn) prevBtn.addEventListener('click', () => stepSkillsTrack(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => stepSkillsTrack(1));

        dom.skillsRoot.addEventListener('click', (e) => {
            const catBtn = e.target.closest('[data-skill-cat]');
            if (catBtn) {
                state.skillCategory = catBtn.dataset.skillCat;
                dom.skillsRoot.querySelectorAll('[data-skill-cat]').forEach((b) => b.classList.toggle('is-active', b === catBtn));
                renderSkillsCards();
                return;
            }
            const fmtBtn = e.target.closest('[data-skill-fmt]');
            if (fmtBtn) {
                state.skillFormat = fmtBtn.dataset.skillFmt;
                dom.skillsRoot.querySelectorAll('[data-skill-fmt]').forEach((b) => b.classList.toggle('is-active', b === fmtBtn));
                renderSkillsCards();
                return;
            }
            const reelTrigger = e.target.closest('[data-open-reel]');
            if (reelTrigger) {
                openVideoModal(reelTrigger.dataset.openReel);
            }
        });

        // Translate vertical mouse wheel anywhere in #skills into horizontal scroll on desktop
        window.addEventListener('wheel', (e) => {
            if (state.currentRoute !== 'skills' || !isDesktopHorizontal()) return;
            if (dom.videoModal && dom.videoModal.classList.contains('is-open')) return;
            if (e.target.closest('.nav-chips') || e.target.closest('.skills-toolbar')) return;
            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

            const card = e.target.closest('.skill-card');
            if (card && card.scrollHeight > card.clientHeight + 4) {
                const atTop = card.scrollTop <= 0 && e.deltaY < 0;
                const atBottom = card.scrollTop + card.clientHeight >= card.scrollHeight - 4 && e.deltaY > 0;
                if (!atTop && !atBottom) return;
            }

            const track = document.getElementById('skills-track');
            if (!track) return;
            e.preventDefault();
            track.scrollLeft += e.deltaY * 1.25;
        }, { passive: false });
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
        dom.body.classList.toggle('route-skills', normalizedKey === 'skills');
        dom.body.classList.toggle('route-projects', normalizedKey === 'projects');
        dom.body.classList.toggle('route-finetune', normalizedKey === 'finetune');
        dom.body.classList.toggle('route-corporate', normalizedKey === 'corporate');
        updateActiveNav(normalizedKey);

        // Returning to Home: hide panels, wake canvas and restore logo
        if (normalizedKey === 'home') {
            state.isTransitioning = false;
            dom.body.classList.remove('has-view', 'is-transitioning');
            showPanel(null);
            setEngineBadge('live');
            setFeedback('Escribe #cv, #skills, #projects, #lab-ai, #corporate, #contact o #help');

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
            setFeedback('Rutas: #home #cv #skills #projects #lab-ai #corporate #contact · FX: #galaxy #ring #countdown #explode #clear');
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
            dom.body.classList.remove('has-view', 'is-transitioning', 'route-cv', 'route-skills', 'route-projects', 'route-finetune', 'route-corporate');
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
            const projGalleryTrigger = e.target.closest('[data-open-project-gallery]');
            if (projGalleryTrigger && window.FENIX_PROJECTS) {
                const proj = window.FENIX_PROJECTS.items.find((p) => p.id === projGalleryTrigger.dataset.openProjectGallery);
                if (proj) {
                    const items = [];
                    if (proj.image) items.push({ src: proj.image, caption: proj.name });
                    if (Array.isArray(proj.gallery)) {
                        proj.gallery.forEach((g) => items.push({ src: g.src, caption: g.alt || proj.name }));
                    }
                    openLightboxGallery(items, Number(projGalleryTrigger.dataset.galleryIdx || 0));
                }
                return;
            }
            const finetuneGalleryTrigger = e.target.closest('[data-open-finetune-gallery]');
            if (finetuneGalleryTrigger && window.FENIX_FINETUNE) {
                const model = window.FENIX_FINETUNE.items.find((m) => m.id === finetuneGalleryTrigger.dataset.openFinetuneGallery);
                if (model) {
                    const items = [];
                    if (model.image) items.push({ src: model.image, caption: model.name });
                    if (Array.isArray(model.gallery)) {
                        model.gallery.forEach((g) => items.push({ src: g.src, caption: g.alt || model.name }));
                    }
                    openLightboxGallery(items, Number(finetuneGalleryTrigger.dataset.galleryIdx || 0));
                }
                return;
            }
            const trigger = e.target.closest('[data-lightbox-src]');
            if (trigger) {
                openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxCaption);
                return;
            }
            const projVideoBtn = e.target.closest('[data-open-project-video]');
            if (projVideoBtn) {
                openProjectVideoModal(projVideoBtn.dataset.openProjectVideo, Number(projVideoBtn.dataset.videoIdx || 0));
                return;
            }
            const routeBtn = e.target.closest('[data-go-route]');
            if (routeBtn) {
                navigateTo(routeBtn.dataset.goRoute, { animate: true, updateHash: true });
                return;
            }
            if (dom.lightbox && dom.lightbox.classList.contains('is-open')) {
                if (e.target === dom.lightbox || e.target.closest('#lightbox-close')) {
                    closeLightbox();
                    return;
                }
                if (e.target.closest('#lightbox-prev')) {
                    stepLightbox(-1);
                    return;
                }
                if (e.target.closest('#lightbox-next')) {
                    stepLightbox(1);
                    return;
                }
            }
            if (dom.videoModal && dom.videoModal.classList.contains('is-open')) {
                if (e.target === dom.videoModal || e.target.closest('#video-modal-close')) {
                    closeVideoModal();
                    return;
                }
                const chBtn = e.target.closest('.video-modal-chapter-btn');
                if (chBtn) {
                    const all = dom.videoBody.querySelectorAll('.video-modal-chapter-btn');
                    all.forEach((b) => b.classList.toggle('is-active', b === chBtn));
                    const idx = Number(chBtn.dataset.chapterIdx || 0);
                    const pct = Math.min(95, Math.round(((idx + 1) / Math.max(1, all.length)) * 85));
                    const fill = document.getElementById('video-sim-fill');
                    const cap = document.getElementById('video-sim-caption');
                    if (fill) fill.style.width = `${pct}%`;
                    if (cap) cap.textContent = `${chBtn.dataset.chapterTime} · ${chBtn.dataset.chapterText}`;
                }
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && dom.videoModal && dom.videoModal.classList.contains('is-open')) {
                closeVideoModal();
                return;
            }
            if (dom.lightbox && dom.lightbox.classList.contains('is-open')) {
                if (e.key === 'Escape') {
                    closeLightbox();
                    return;
                }
                if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    stepLightbox(1);
                    return;
                }
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    stepLightbox(-1);
                    return;
                }
            }

            const activeTag = document.activeElement && document.activeElement.tagName;
            const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

            if (!isTyping && (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) {
                e.preventDefault();
                if (dom.input) dom.input.focus();
            } else if (!isTyping && state.currentRoute === 'cv' && isDesktopHorizontal() && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
                e.preventDefault();
                stepCvSlide(e.key === 'ArrowRight' ? 1 : -1);
            } else if (!isTyping && state.currentRoute === 'skills' && isDesktopHorizontal() && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
                e.preventDefault();
                stepSkillsTrack(e.key === 'ArrowRight' ? 1 : -1);
            } else if (!isTyping && state.currentRoute === 'projects' && isDesktopHorizontal() && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
                e.preventDefault();
                stepProjectsTrack(e.key === 'ArrowRight' ? 1 : -1);
            } else if (!isTyping && state.currentRoute === 'finetune' && isDesktopHorizontal() && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
                e.preventDefault();
                stepFinetuneTrack(e.key === 'ArrowRight' ? 1 : -1);
            } else if (!isTyping && state.currentRoute === 'corporate' && isDesktopHorizontal() && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
                e.preventDefault();
                stepCorporateTrack(e.key === 'ArrowRight' ? 1 : -1);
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
        dom.skillsRoot = document.getElementById('skills-root');
        dom.projectsRoot = document.getElementById('projects-root');
        dom.finetuneRoot = document.getElementById('finetune-root');
        dom.corporateRoot = document.getElementById('corporate-root');
        dom.contactRoot = document.getElementById('contact-root');
        dom.lightbox = document.getElementById('image-lightbox');
        dom.lightboxImg = document.getElementById('lightbox-img');
        dom.lightboxCaption = document.getElementById('lightbox-caption');
        dom.lightboxCounter = document.getElementById('lightbox-counter');
        dom.lightboxPrev = document.getElementById('lightbox-prev');
        dom.lightboxNext = document.getElementById('lightbox-next');
        dom.videoModal = document.getElementById('video-modal');
        dom.videoDialog = document.getElementById('video-modal-dialog');
        dom.videoBody = document.getElementById('video-modal-body');

        renderCV();
        renderSkills();
        renderProjects();
        renderFinetune();
        renderCorporate();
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
