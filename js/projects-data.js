window.FENIX_PROJECTS = {
    categories: [
        { id: 'all', label: 'Todos' },
        { id: 'mcp', label: 'MCP' },
        { id: 'compliance', label: 'Compliance' },
        { id: 'ia', label: 'IA' },
        { id: 'whatauth', label: 'WhatAuth' },
        { id: 'apps', label: 'Apps' },
        { id: 'hardware', label: 'Hardware' }
    ],
    items: [
        {
            id: 'ai-discovery-mcp',
            name: 'AI Discovery MCP Server (SEO + AEO + GEO)',
            date: '2026-12-22',
            dateLabel: 'Dic 2026',
            category: 'mcp',
            categories: ['mcp', 'ia'],
            categoryLabel: 'MCP · AI Discovery (SEO + AEO + GEO)',
            status: 'Open Source · npx',
            summary: 'Servidor MCP ejecutable con npx -y github:fenixninja/ai-discovery-mcp para auditar y generar el Pack SEO + AEO + GEO completo desde cualquier IDE o agente IA. Incluye auditoría local AEO (Answer Engine Optimization: respuesta directa answer-first, jerarquía H1→H3, contenido sin JS, tablas ≥3×3, max-snippet, entidades huérfanas y FAQPage), onboarding guiado y detección de Cloudflare Bot Preference Sync, bloqueos 403 y fallos .well-known/ en GitHub Pages.',
            features: [
                '5 tools deterministas: audit_live_domain (solo dominio objetivo), audit_aeo_readiness (auditoría AEO + generador opcional FAQPage), scan_local_repo, check_robots_matrix y generate_discovery_pack (ejecución 100 % local).',
                'Evaluación de los 26 bots oficiales 2026 (OpenAI, Anthropic, Google, Microsoft, Perplexity, Apple, Meta, Amazon, Common Crawl, ByteDance, Mistral y Cohere) y detección de 9 stacks locales.',
                '3 prompts de onboarding guiado (onboarding-ai-discovery, auditar-este-repo-geo, diagnosticar-dominio-live) y 4 resources geo://.'
            ],
            tags: ['MCP', 'AI Discovery', 'SEO', 'AEO', 'GEO', 'Local Tools', 'Cloudflare', 'npx'],
            image: null,
            liveUrl: 'https://geo.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/ai-discovery-mcp'
        },
        {
            id: 'ai-discovery-guide',
            name: 'AI Discovery Guide (SEO + AEO + GEO)',
            date: '2026-12-22',
            dateLabel: 'Dic 2026',
            category: 'apps',
            categories: ['apps', 'ia'],
            categoryLabel: 'SEO + AEO + GEO · Arquitectura Web',
            status: 'Live · Open Source',
            summary: 'Guía técnica interactiva sobre cómo hacer que buscadores (SEO), motores de respuesta (AEO) e inteligencias artificiales (GEO) descubran, entiendan y citen un negocio: marco de 4 capas (SEO, AEO, GEO y B2A), Query Fan-Out, Chunking RAG, matriz de 26 bots 2026, regex GA4 AI Search Extended, caso real en fenix.ninja (Cloudflare Bot Preference Sync / ChatGPT-User / Claude-User y _config.yml en GitHub Pages) y playbooks copiables para 8 plataformas.',
            tags: ['AI Discovery', 'SEO', 'AEO', 'GEO', 'llms.txt', 'agent.json', 'Cloudflare', 'JSON-LD'],
            image: 'src/projects/ai-discovery-guide.png',
            liveUrl: 'https://geo.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/ai-discovery-guide'
        },
        {
            id: 'europa-fenix-ninja',
            name: 'Europa · EU AI Act',
            date: '2026-12-10',
            dateLabel: 'Dic 2026',
            category: 'compliance',
            categories: ['compliance', 'apps'],
            categoryLabel: 'Compliance & Web App',
            status: 'Live · 0% Tracking',
            summary: 'Pensado para equipos directivos, Compliance, Legal y CTOs que necesitan visibilidad real sobre el EU AI Act sin depender de consultoras opacas: el Radar de Cumplimiento RIA mide en 60 segundos la madurez sobre los 6 ejes críticos (Riesgos, Datos, Transparencia, Supervisión Humana, Ciber IA y Logs/Incidentes), prioriza la brecha más urgente por sector y genera informes ejecutivos en Markdown. Incluye asistente de notificación AESIA, 16 módulos prácticos, 508 medidas auditables y 29 plantillas PDF/XLSX con 0% tracking.',
            tags: ['EU AI Act', 'Radar RIA', 'Dirección & Compliance', 'AESIA', 'Astro', '0% Tracking'],
            image: 'src/projects/europa-ria-radar.png',
            liveUrl: 'https://europa.fenix.ninja',
            repoUrl: 'https://github.com/fenixninja/europa-fenix-ninja',
            extraLinks: [
                { label: 'Guía EU AI Act ↗', url: '/eu-ai-act/' }
            ]
        },
        {
            id: 'eu-ai-act-mcp',
            name: 'EU AI Act MCP Server',
            date: '2026-12-09',
            dateLabel: 'Dic 2026',
            category: 'mcp',
            categories: ['mcp', 'compliance'],
            categoryLabel: 'MCP & Compliance IA',
            status: 'Open Source · npx',
            summary: 'Cumplir el Reglamento Europeo de IA suele frenar a los equipos entre PDFs legales interminables, consultorías tardías y LLMs que alucinan artículos. Este servidor MCP convierte la normativa en compliance-as-code dentro del propio IDE (Cursor, Claude Desktop, Antigravity, VS Code, Windsurf) en 10 segundos con npx: 100% local y sin fuga de datos, con 9 tools deterministas, 508 medidas oficiales AESIA/SEDIA y 5 plantillas listas para clasificar riesgos y auditar sistemas mientras se programa.',
            tags: ['MCP', 'Compliance-as-Code', 'EU AI Act', 'AESIA', '100% Local', 'TypeScript', 'npx'],
            image: 'src/projects/eu-ai-act-mcp.png',
            liveUrl: 'https://europa.fenix.ninja/herramientas/mcp',
            repoUrl: 'https://github.com/fenixninja/eu-ai-act-mcp',
            extraLinks: [
                { label: 'Guía EU AI Act ↗', url: '/eu-ai-act/' }
            ]
        },
        {
            id: 'verifactu-mcp',
            name: 'VERI*FACTU + SPFE MCP Server (AEAT)',
            date: '2026-12-08',
            dateLabel: 'Dic 2026',
            category: 'mcp',
            categories: ['mcp', 'compliance'],
            categoryLabel: 'MCP & Compliance Fiscal',
            status: 'Open Source · npx',
            summary: 'Servidor MCP 100% local y determinista para que cualquier agente de código (Cursor, Claude Desktop, Antigravity, VS Code, Windsurf) ayude a implementar y auditar la facturación electrónica oficial de la AEAT en España sin alucinaciones ni fuga de datos. Cubre las dos piezas clave: VERI*FACTU (Sistemas de Emisión de Facturas Verificables, RD 1007/2023 / RRSIF: integridad fiscal mediante registros encadenados SHA-256, código QR tributario y remisión a Hacienda o firma XAdES-EPES) y SPFE (Solución Pública de Facturación Electrónica, Ley Crea y Crece: intercambio B2B en formato UBL y comunicación de estados de aceptación, rechazo, pago, cobro e impago).',
            features: [
                '14 tools deterministas (incl. onboarding paso a paso), 9 resources y 3 prompts listos en 10 s con npx.',
                'Huella SHA-256 oficial (RegistroAlta, RegistroAnulacion y RegistroEvento) + generador/validador de QR tributario.',
                '27 FAQs oficiales AEAT (v1.4, plazo 06/10/2028), 247 códigos de error SOAP y 65 tipos XSD validables.',
                'Soporte SPFE completo: 9 WSDL oficiales, 114 reglas de negocio UBL, ciclo de estados de cobro/pago y factura.xml oficial.',
                'Perfil XAdES-EPES (NO VERI*FACTU), plantilla de Declaración Responsable y vigilancia semanal automática de cambios en la AEAT.'
            ],
            tags: ['MCP', 'VERI*FACTU', 'SPFE', 'AEAT', 'UBL', 'SHA-256 & QR', '100% Local', 'npx'],
            image: 'src/projects/verifactu-mcp.png',
            liveUrl: null,
            repoUrl: 'https://github.com/fenixninja/verifactu-mcp',
            extraLinks: [
                { label: 'Guía VERI*FACTU ↗', url: '/verifactu/' }
            ]
        },
        {
            id: 'whatauth',
            name: 'WhatAuth',
            date: '2026-09-01',
            dateLabel: 'Sep 2026',
            category: 'whatauth',
            categories: ['whatauth', 'mcp'],
            categoryLabel: 'WhatAuth · Agentes & MCP',
            status: 'Producción',
            summary: 'Plataforma de autenticación passwordless, agentes conversacionales, integración MCP y captación de leads verificados por WhatsApp QR, con SDKs para JS/TS y WordPress, geolocalización y webhooks CRM.',
            tags: ['Agentes IA', 'MCP', 'Passwordless', 'WhatsApp QR', 'TypeScript SDK', 'Webhooks'],
            image: 'src/cv/whatauth-2026.jpg',
            liveUrl: 'https://whatauth.com',
            repoUrl: 'https://github.com/fenixninja/whatauth-js-sdk'
        },
        {
            id: 'metaguard-agent',
            name: 'MetaGuard Agent',
            date: '2026-08-01',
            dateLabel: '2026',
            category: 'compliance',
            categories: ['mcp', 'compliance', 'ia'],
            categoryLabel: 'Seguridad IA & Agentes',
            status: 'Open Source · MIT',
            summary: 'Arquitectura de seguridad determinista en 5 capas para desplegar agentes con Computer Use (CUA) en producción sin exponerse a jailbreaks ni secuestro de herramientas: Pre-LLM Guardrail (<5 ms y 0 tokens contra Unicode tags y prompt leaks), inspección Antimalware por Magic Bytes (MZ/ELF/PDF en <10 ms), Prompt Shield Spotlighting contra inyección indirecta, Conversational Harness anti-abuso y verificación de intención antes de ejecutar cualquier tool.',
            tags: ['AI Security', '5-Layer Guardrail', 'Computer Use (CUA)', 'Anti-Injection', '0-Token Filter', 'MIT'],
            image: 'src/projects/metaguard-security.png',
            liveUrl: null,
            repoUrl: 'https://github.com/fenixninja/metaguard-agent'
        },
        {
            id: 'logistic-whatauth',
            name: 'FNX Terminal Logística · WhatAuth PoD',
            date: '2026-06-01',
            dateLabel: '2026',
            category: 'whatauth',
            categoryLabel: 'WhatAuth Ecosystem',
            status: 'Demo Live',
            summary: 'Demo práctica para validar el seguimiento y la entrega certificada de pedidos (Proof of Delivery) por WhatsApp sin apps ni firmas en papel: el repartidor selecciona o escanea el bulto en el terminal móvil y el destinatario confirma la recepción mediante precinto QR WhatAuth con verificación biométrica y geocercado en tiempo real.',
            tags: ['Proof of Delivery', 'WhatsApp QR', 'Logística', 'Geocercado', 'Biometría', 'WhatAuth'],
            image: 'src/projects/logistic-terminal.jpg',
            liveUrl: 'https://logistic.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/logistic.fenix.ninja'
        },
        {
            id: 'tickees',
            name: 'TICKEES · Smart Concert Tickets',
            date: '2026-05-01',
            dateLabel: '2026',
            category: 'whatauth',
            categoryLabel: 'WhatAuth Ecosystem',
            status: 'Demo Live',
            summary: 'Demo de compra de entradas por WhatsApp en tiempo real sin registro ni contraseñas (100% estática, sin backend propio) usando WhatAuth Pixel QR y WebSockets. Modo adaptativo inteligente (QR HD en escritorio y botón directo a WhatsApp en móvil), boletos troquelados en CSS puro, confirmación en milisegundos, Wallet en localStorage, deduplicación por sessionId y 7 idiomas.',
            tags: ['WhatsApp Ticketing', 'WhatAuth Pixel QR', 'WebSockets', 'Wallet', '7 Idiomas'],
            image: 'src/projects/tickees.jpg',
            liveUrl: 'https://tickees.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/tickees.fenix.ninja'
        },
        {
            id: 'moviola',
            name: 'Moviola Editor',
            date: '2026-03-01',
            dateLabel: '2026',
            category: 'apps',
            categoryLabel: 'Web Apps & Tools',
            status: 'Live · Zero-Backend',
            summary: 'Ingeniería de rendimiento extremo en cliente: editor gráfico y fotográfico con motor de capas, histograma en tiempo real, ajustes y flujo de trabajo tipo escritorio corriendo 100% en el navegador con cero instalación, cero backend y latencia local.',
            tags: ['Canvas Engine', 'Zero-Backend', 'Real-Time Histogram', 'Layers', 'Web App'],
            image: 'src/projects/moviola-editor.jpg',
            liveUrl: 'https://moviola.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/moviola.fenix.ninja'
        },
        {
            id: 'tokensave',
            name: 'TokenSafe AI',
            date: '2025-11-01',
            dateLabel: '2025',
            category: 'ia',
            categories: ['ia'],
            categoryLabel: 'IA & Fine-Tuning',
            status: 'Live · Fine-Tuning',
            summary: 'Design Head for decision con modelos fine-tuned ejecutados sobre WebGPU y WebCPU, orientada a inferencia ligera en cliente, evaluación estructurada (POMDP / Guardrails / Scoring) y ahorro drástico de tokens.',
            tags: ['IA', 'Fine-tuning', 'WebGPU', 'WebCPU', 'Edge AI', 'Guardrails', 'POMDP'],
            image: 'src/projects/tokensafe-ai.jpg',
            liveUrl: 'https://tokensave.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/TokenSave.fenix.ninja'
        },
        {
            id: 'epub-reader',
            name: 'FNX EPUB Reader',
            date: '2025-06-01',
            dateLabel: '2025',
            category: 'apps',
            categoryLabel: 'Web Apps & Tools',
            status: 'Live · PWA',
            summary: 'Lector EPUB 100% client-side y PWA offline con modos avanzados: Lectura Rápida (tipografía Fast Sans), BeeLine Reader con degradados cromáticos entre líneas (Sunset, Ocean, Aurora) para no perder la fijación ocular, temas Claro/Sepia/Oscuro, modo paginado o scroll continuo, gestos swipe, i18n, carga Drag & Drop o ?book=URL y desbloqueo con WhatAuth QR.',
            tags: ['EPUB', 'Fast Sans', 'BeeLine Reader', 'PWA Offline', 'WhatAuth QR', 'Client-Side'],
            image: 'src/projects/epub-reader.jpg',
            liveUrl: 'https://epub.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/epub.fenix.ninja'
        },
        {
            id: 'camarai',
            name: 'Camarai',
            date: '2024-01-01',
            dateLabel: '2024 — Actualidad',
            category: 'mcp',
            categories: ['mcp', 'ia', 'whatauth'],
            categoryLabel: 'IA, Agentes & WhatsApp',
            status: 'Producción',
            summary: 'SaaS de pedidos por WhatsApp con QR para restaurantes y franquicias: agentes de IA multi-idioma conectados vía MCP, menús dinámicos, pagos y TPV en la nube sin app ni web.',
            tags: ['Agentes IA', 'MCP', 'Fine-tuning', 'SaaS', 'WhatsApp QR', 'TPV Cloud'],
            image: 'src/cv/camarai-2025.jpg',
            liveUrl: 'https://camarai.es',
            repoUrl: null
        },
        {
            id: 'cyborg-foundation-labs',
            name: 'Cyborg Foundation Labs · Director',
            date: '2019-12-01',
            dateLabel: '32 meses · Director',
            category: 'hardware',
            categoryLabel: 'Hardware & Robótica',
            status: 'Dirección I+D+H · 32 meses',
            summary: 'Director de Cyborg Foundation Labs durante 32 meses (conocido en prensa e internet como Fénix o Fénix Binario). Dirección técnica e I+D+H de nuevos órganos sensoriales, instrumentos científicos, talleres internacionales y prototipos cibernéticos. Citado como referente temprano en publicaciones académicas (Revista Fedro, 2023) y del Ministerio de Defensa (CESEDEN / IEEE).',
            tags: ['Director', '32 meses', 'Cyborg Foundation Labs', 'Fénix Binario', 'I+D+H', 'CESEDEN / IEEE'],
            image: 'src/projects/cyborg-labs-01.jpg',
            maxPreviewThumbs: 2,
            gallery: [
                { src: 'src/projects/cyborg-labs-02.jpg', alt: 'Cyborg Foundation Labs — Reportaje fotográfico (Oriol Segon Torra / NZZ) · 02' },
                { src: 'src/projects/cyborg-labs-03.jpg', alt: 'Cyborg Foundation Labs — Laboratorio de nuevos sentidos · 03' },
                { src: 'src/projects/cyborg-labs-04.jpg', alt: 'Cyborg Foundation Labs — Desarrollo y prototipado · 04' },
                { src: 'src/projects/cyborg-labs-06.jpg', alt: 'Cyborg Foundation Labs — Sesión en laboratorio · 05' },
                { src: 'src/projects/cyborg-labs-07.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 06' },
                { src: 'src/projects/cyborg-labs-08.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 07' },
                { src: 'src/projects/cyborg-labs-09.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 08' },
                { src: 'src/projects/cyborg-labs-10.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 09' },
                { src: 'src/projects/cyborg-labs-11.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 10' },
                { src: 'src/projects/cyborg-labs-12.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 11' },
                { src: 'src/projects/cyborg-labs-13.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 12' },
                { src: 'src/projects/cyborg-labs-14.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 13' },
                { src: 'src/projects/cyborg-labs-15.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 14' },
                { src: 'src/projects/cyborg-labs-16.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 15' },
                { src: 'src/projects/cyborg-labs-17.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 16' },
                { src: 'src/projects/cyborg-labs-18.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 17' },
                { src: 'src/projects/cyborg-labs-19.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 18' },
                { src: 'src/projects/cyborg-labs-20.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 19' },
                { src: 'src/projects/cyborg-labs-21.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 20' },
                { src: 'src/projects/cyborg-labs-22.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 21' },
                { src: 'src/projects/cyborg-labs-23.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 22' },
                { src: 'src/projects/cyborg-labs-24.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 23' },
                { src: 'src/projects/cyborg-labs-25.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 24' },
                { src: 'src/projects/cyborg-labs-26.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 25' },
                { src: 'src/projects/cyborg-labs-27.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 26' },
                { src: 'src/projects/cyborg-labs-28.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 27' },
                { src: 'src/projects/cyborg-labs-29.jpg', alt: 'Cyborg Foundation Labs — Reportaje NZZ · 28' }
            ],
            liveUrl: 'https://cyborgfoundation.org',
            extraLinks: [
                {
                    label: 'SlidesLive ↗',
                    url: 'https://slideslive.com/38918722/sense-of-time?t=788'
                },
                {
                    label: 'El Confidencial ↗',
                    url: 'https://www.elconfidencial.com/cultura/2019-10-07/transhumanismo-ciborg-tecnologia-organos_2261553/'
                },
                {
                    label: 'Veda na dosah ↗',
                    url: 'https://vedanadosah.cvtisr.sk/ludia/dodo-kyborgovia-sa-nepovazuju-za-nieco-viac-nez-ini-ludia-ci-zvierata/'
                },
                {
                    label: 'La City ↗',
                    url: 'https://lacity.com.ar/2022/06/29/ciborg-la-columna-cientifica-de-mariana-gonzalez/'
                },
                {
                    label: 'Revista Fedro ↗',
                    url: 'https://dx.doi.org/10.12795/Fedro/2023.i23.01'
                },
                {
                    label: 'CESEDEN / IEEE ↗',
                    url: 'https://www.defensa.gob.es/ceseden/-/ieee/cambio_de_paradigma_de_la_seguridad_y_la_defensa'
                }
            ],
            repoUrl: null
        },
        {
            id: 'exosentido-joe',
            name: 'ExoSentido de Proximidad · Joe Dekni',
            date: '2018-11-01',
            dateLabel: '2018',
            category: 'hardware',
            categoryLabel: 'Hardware & Robótica',
            status: 'I+D+H · Cyborg',
            summary: 'Nuevo órgano cibernético de ecolocalización y proximidad desarrollado junto a Judit Parés desde Transpecies Society para el artista cyborg Joe Dekni: añade percepción de proximidad de objetos fuera del campo de visión mediante vibraciones. Citado en la revista académica Fedro (2023, p. 7).',
            tags: ['Cyborg', 'ExoSentido', 'Ecolocalización', 'Ultrasonidos', 'Transpecies Society', 'I+D+H'],
            image: 'src/projects/cyborg-joe-2.jpg',
            gallery: [
                { src: 'src/projects/cyborg-joe-1.jpg', alt: 'Momentos del implante del ExoSentido al receptor cyborg Joe Dekni' },
                { src: 'src/projects/cyborg-joe-3.jpg', alt: 'Judit Parés y Fénix Ríos tras el implante del ExoSentido' }
            ],
            liveUrl: 'https://web.archive.org/web/20191117042642/http://www.transpeciessociety.com/',
            extraLinks: [
                {
                    label: 'Revista Fedro ↗',
                    url: 'https://dx.doi.org/10.12795/Fedro/2023.i23.01'
                }
            ],
            repoUrl: null
        },
        {
            id: 'workshop-elisava',
            name: 'Workshop Elisava Barcelona · Nuevos Órganos',
            date: '2018-12-19',
            dateLabel: 'Dic 2018',
            category: 'hardware',
            categoryLabel: 'Hardware & Robótica',
            status: 'Workshop · Elisava',
            summary: 'Workshop impartido en ELISAVA Barcelona sobre diseño y prototipado de nuevos órganos sensoriales y exhibición de 4 prototipos funcionales: Kyklos (actividad lunar por oscilación térmica en la columna), CO-Neck (alerta física ante monóxido de carbono), Wifiception (percepción corporal de radiación WiFi) y Heautoscopia (propiocepción externa de latidos).',
            tags: ['Elisava Barcelona', 'Workshop', 'Cyborg', 'Prototipado', 'Kyklos', 'CO-Neck', 'Wifiception', 'Heautoscopia'],
            image: 'src/projects/elisava-kyklos.jpg',
            gallery: [
                { src: 'src/projects/elisava-coneck.jpg', alt: 'CO-Neck — Órgano sensor de monóxido de carbono (Elisava Barcelona)' },
                { src: 'src/projects/elisava-wifiception.jpg', alt: 'Wifiception — Órgano para sentir la radiación WiFi (Elisava Barcelona)' },
                { src: 'src/projects/elisava-wifi-78.jpg', alt: 'Wifiception — Esquema de radiación corporal (Elisava Barcelona)' }
            ],
            liveUrl: null,
            repoUrl: null
        },
        {
            id: 'baresense-cyborg',
            name: 'BareSense · Exosentido Cyborg',
            date: '2018-06-01',
            dateLabel: '2018',
            category: 'hardware',
            categoryLabel: 'Hardware & Robótica',
            status: 'I+D+H · Cyborg',
            summary: 'Nuevo órgano cibernético e instrumento científico desarrollado junto a Manel Muñoz (Cyborg Foundation / Transpecies Society) usando el propio cerebro como interfaz. Incluye chip incorporado al cuerpo, recepción sensorial, App WiFi (BeatBarometric Sense) con telemetría en tiempo real de temperatura, presión, altura y estímulos, actualización de firmware OTA y modo entrenador.',
            tags: ['Cyborg', 'I+D+H', 'Exosentido', 'OTA Firmware', 'WiFi App', 'Sensores', 'Neurointerfaz'],
            image: 'src/projects/cyborg-lab.jpg',
            gallery: [
                { src: 'src/projects/cyborg-instrument.jpg', alt: 'BareSense — Instrumento científico desarrollado para la creación del nuevo órgano' },
                { src: 'src/projects/cyborg-implant-fit.jpg', alt: 'BareSense — Montaje del exosentido en Manel Muñoz' },
                { src: 'src/projects/cyborg-app.png', alt: 'BeatBarometric Sense — App WiFi para entrenar el órgano y monitorizar en tiempo real' },
                { src: 'src/projects/cyborg-preop-1.jpg', alt: 'BareSense — Instantes previos a la intervención (Fénix y Manel)' },
                { src: 'src/projects/cyborg-preop-2.jpg', alt: 'BareSense — Preparación previa a la intervención' },
                { src: 'src/projects/cyborg-team.jpg', alt: 'BareSense — Sesión de desarrollo con el equipo Cyborg / Transpecies Society' }
            ],
            liveUrl: 'https://cyborgfoundation.org',
            extraLinks: [
                {
                    label: 'VICE ↗',
                    url: 'https://www.vice.com/en/article/manel-de-aguas-cyborg-artist-sense-weather-ear-implants-artifical-organ/'
                },
                {
                    label: 'Metal Magazine ↗',
                    url: 'https://metalmagazine.eu/es/post/manel-munoz-trascender-lo-humano'
                }
            ],
            videos: [
                {
                    label: 'Ver vídeo',
                    title: 'BareSense — Exosentido Cyborg y App entrenadora (Manel Muñoz)',
                    embedUrl: 'https://www.youtube.com/embed/-keQEg-EvXE'
                }
            ],
            repoUrl: null
        },
        {
            id: 'nibble-robot',
            name: 'Nibble',
            date: '2017-06-30',
            dateLabel: 'Jun 2017',
            category: 'hardware',
            categoryLabel: 'Hardware & Robótica',
            status: 'I+D · Robótica',
            summary: 'Robot fácil de montar, replicable y modular para iniciarse en la robótica a coste económico. Incluye brazo con pinzas instalable en el cuerpo del robot o en un vehículo, fabricado con materiales accesibles y CNC.',
            tags: ['Robot', 'Arduino', 'CNC', 'Servo', 'Motor', 'Educación'],
            image: 'src/projects/nibble-collage-1.jpg',
            gallery: [
                { src: 'src/projects/nibble-collage-2.jpg', alt: 'Nibble — Proceso de desarrollo y evolución' },
                { src: 'src/projects/nibble_arm_boceto.jpg', alt: 'Nibble — Boceto del brazo con pinzas' }
            ],
            liveUrl: 'https://fenixbinario.com/2017-06-30-Nibble/',
            videos: [
                {
                    label: 'Demo',
                    title: 'Nibble — Robot modular educativo',
                    embedUrl: 'https://www.youtube.com/embed/a07uvwgNDY4'
                }
            ],
            repoUrl: null
        },
        {
            id: 'nosystat-iot',
            name: 'Dispositivo IoT Nosystat',
            date: '2017-02-26',
            dateLabel: 'Feb 2017',
            category: 'hardware',
            categoryLabel: 'Hardware & Robótica',
            status: 'I+D · IoT',
            summary: 'Dispositivo IoT desarrollado junto a Borja Avi (herpetólogo) para monitorizar y controlar microclimas artificiales: temperatura, humedad, presión atmosférica, lluvia, ventilación y fotoperíodo con salidas AC, junto a una app multiplataforma en Ionic con notificaciones push, gráficos y roles.',
            tags: ['IoT', 'Microclimas', 'Ionic', 'Sensores', 'Salidas AC', 'Hardware'],
            image: 'src/projects/nosystat-device.jpg',
            gallery: [
                { src: 'src/projects/nosystat-app.jpg', alt: 'Nosystat — App multiplataforma Ionic' },
                { src: 'src/projects/nosystat-collage-1.jpg', alt: 'Nosystat — Prototipos y desarrollo I+D' },
                { src: 'src/projects/nosystat-collage-2.jpg', alt: 'Nosystat — Evolución hacia sensores y actuadores' },
                { src: 'src/projects/nosystat-m1.jpg', alt: 'Nosystat — Módulo 1' },
                { src: 'src/projects/nosystat-m2.jpg', alt: 'Nosystat — Módulo 2' },
                { src: 'src/projects/nosystat-m3.jpg', alt: 'Nosystat — Módulo 3' }
            ],
            liveUrl: 'https://fenixbinario.com/2017-02-26-Nosystat/',
            videos: [
                {
                    label: 'Vídeo 1',
                    title: 'Nosystat — Control IoT de microclimas (Demo 1)',
                    embedUrl: 'https://www.youtube.com/embed/jjVVsPpfEbE'
                },
                {
                    label: 'Vídeo 2',
                    title: 'Nosystat — Control IoT de microclimas (Demo 2)',
                    embedUrl: 'https://www.youtube.com/embed/vwP4K_i5yzo'
                }
            ],
            repoUrl: null
        }
    ]
};
