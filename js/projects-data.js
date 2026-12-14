window.FENIX_PROJECTS = {
    categories: [
        { id: 'all', label: 'Todos' },
        { id: 'ia', label: 'IA & MCP' },
        { id: 'whatauth', label: 'WhatAuth Ecosystem' },
        { id: 'apps', label: 'Web Apps & Tools' },
        { id: 'hardware', label: 'Hardware & Robótica' }
    ],
    items: [
        {
            id: 'europa-fenix-ninja',
            name: 'Europa · EU AI Act',
            date: '2026-12-10',
            dateLabel: 'Dic 2026',
            category: 'ia',
            categoryLabel: 'IA & MCP',
            status: 'Live',
            summary: 'Guía práctica, asistente de notificación AESIA, herramientas interactivas y checklists del Reglamento Europeo de Inteligencia Artificial (EU AI Act).',
            tags: ['EU AI Act', 'AESIA', 'Astro', 'React', 'Compliance'],
            image: null,
            liveUrl: 'https://europa.fenix.ninja',
            repoUrl: 'https://github.com/fenixninja/europa-fenix-ninja'
        },
        {
            id: 'eu-ai-act-mcp',
            name: 'EU AI Act MCP Server',
            date: '2026-12-09',
            dateLabel: 'Dic 2026',
            category: 'ia',
            categoryLabel: 'IA & MCP',
            status: 'Open Source',
            summary: 'Servidor MCP 100% local del Reglamento Europeo de IA (AESIA / SEDIA): 9 tools, 5 MCP resources, 2 prompts, 508 medidas y 5 plantillas Markdown.',
            tags: ['MCP', 'TypeScript', 'Local-First', 'EU AI Act', 'LLM Tools'],
            image: null,
            liveUrl: null,
            repoUrl: 'https://github.com/fenixninja/eu-ai-act-mcp'
        },
        {
            id: 'whatauth',
            name: 'WhatAuth',
            date: '2026-09-01',
            dateLabel: 'Sep 2026',
            category: 'whatauth',
            categoryLabel: 'WhatAuth Ecosystem',
            status: 'Producción',
            summary: 'Plataforma de autenticación passwordless y captación de leads verificados por WhatsApp QR, con SDKs para JS/TS y WordPress, geolocalización y webhooks CRM.',
            tags: ['Passwordless', 'WhatsApp QR', 'TypeScript SDK', 'WordPress', 'Webhooks'],
            image: 'src/cv/whatauth-2026.jpg',
            liveUrl: 'https://whatauth.com',
            repoUrl: 'https://github.com/fenixninja/whatauth-js-sdk'
        },
        {
            id: 'metaguard-agent',
            name: 'MetaGuard Agent',
            date: '2026-08-01',
            dateLabel: '2026',
            category: 'ia',
            categoryLabel: 'IA & MCP',
            status: 'Open Source · MIT',
            summary: 'Framework de agentes en producción con Computer Use (CUA), guardrail de seguridad multicapa y harness conversacional.',
            tags: ['AI Agents', 'Computer Use', 'Security Guardrail', 'MIT'],
            image: null,
            liveUrl: null,
            repoUrl: 'https://github.com/fenixninja/metaguard-agent'
        },
        {
            id: 'logistic-whatauth',
            name: 'WhatsAuth Logistic',
            date: '2026-06-01',
            dateLabel: '2026',
            category: 'whatauth',
            categoryLabel: 'WhatAuth Ecosystem',
            status: 'Demo Live',
            summary: 'Terminal de escaneo y reparto con confirmación biométrica y geolocalizada integrada con WhatAuth.',
            tags: ['Logística', 'QR', 'Geolocalización', 'WhatAuth'],
            image: null,
            liveUrl: 'https://logistic.fenix.ninja',
            repoUrl: 'https://github.com/fenixninja/logistic.fenix.ninja'
        },
        {
            id: 'tickees',
            name: 'TICKEES',
            date: '2026-05-01',
            dateLabel: '2026',
            category: 'whatauth',
            categoryLabel: 'WhatAuth Ecosystem',
            status: 'Demo Live',
            summary: 'Demostración de ticketing y control de accesos sin fricción con WhatAuth y WhatsApp QR.',
            tags: ['Ticketing', 'WhatsApp QR', 'Accesos', 'WhatAuth'],
            image: null,
            liveUrl: 'https://tickees.fenix.ninja',
            repoUrl: 'https://github.com/fenixninja/tickees.fenix.ninja'
        },
        {
            id: 'moviola',
            name: 'Moviola Editor',
            date: '2026-03-01',
            dateLabel: '2026',
            category: 'apps',
            categoryLabel: 'Web Apps & Tools',
            status: 'Live',
            summary: 'Editor gráfico y fotográfico profesional de nivel escritorio ejecutado directamente en el navegador web con tecnologías web nativas.',
            tags: ['Canvas', 'Web App', 'Image Editor', 'Zero-Install'],
            image: null,
            liveUrl: 'https://moviola.fenix.ninja',
            repoUrl: 'https://github.com/fenixninja/moviola.fenix.ninja'
        },
        {
            id: 'tokensave',
            name: 'TokenSave',
            date: '2025-11-01',
            dateLabel: '2025',
            category: 'ia',
            categoryLabel: 'IA & MCP',
            status: 'R&D',
            summary: 'Design Head for decision sobre WebGPU y WebCPU orientada a inferencia ligera y optimización de tokens en cliente.',
            tags: ['WebGPU', 'WebCPU', 'Edge AI', 'R&D'],
            image: null,
            liveUrl: null,
            repoUrl: 'https://github.com/fenixninja/TokenSave.fenix.ninja'
        },
        {
            id: 'epub-reader',
            name: 'EPUB Reader',
            date: '2025-06-01',
            dateLabel: '2025',
            category: 'apps',
            categoryLabel: 'Web Apps & Tools',
            status: 'Live',
            summary: 'Lector EPUB estático, rápido y sin backend desplegado en GitHub Pages.',
            tags: ['EPUB', 'Static Web', 'GitHub Pages'],
            image: null,
            liveUrl: 'https://epub.fenix.ninja',
            repoUrl: 'https://github.com/fenixninja/epub.fenix.ninja'
        },
        {
            id: 'camarai',
            name: 'Camarai',
            date: '2024-01-01',
            dateLabel: '2024 — Actualidad',
            category: 'ia',
            categoryLabel: 'IA & MCP',
            status: 'Producción',
            summary: 'SaaS de pedidos por WhatsApp con QR para restaurantes y franquicias: agente de IA multi-idioma, menús dinámicos, pagos y TPV en la nube sin app ni web.',
            tags: ['SaaS', 'Agentes IA', 'Fine-tuning', 'WhatsApp QR', 'TPV Cloud'],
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
            summary: 'Director de Cyborg Foundation Labs durante 32 meses (conocido en prensa e internet como Fénix o Fénix Binario). Dirección técnica e I+D+H de nuevos órganos sensoriales, instrumentos científicos, talleres internacionales y prototipos cibernéticos junto a artistas y pioneros cyborg.',
            tags: ['Director', '32 meses', 'Cyborg Foundation Labs', 'Fénix Binario', 'I+D+H', 'Hardware'],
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
                    label: '▶ Presentación SlidesLive (13:08) ↗',
                    url: 'https://slideslive.com/38918722/sense-of-time?t=788'
                }
            ],
            repoUrl: null
        },
        {
            id: 'exosentido-joe',
            name: 'ExoSentido de Proximidad · Cyborg Joe',
            date: '2019-06-01',
            dateLabel: '2019',
            category: 'hardware',
            categoryLabel: 'Hardware & Robótica',
            status: 'I+D+H · Cyborg',
            summary: 'Nuevo órgano cibernético desarrollado junto a Judit Parés desde Transpecies Society para el receptor cyborg Joe: añade percepción de proximidad de objetos aunque no estén en el campo de visión, ampliando las capacidades sensoriales.',
            tags: ['Cyborg', 'ExoSentido', 'Ultrasonidos', 'Transpecies Society', 'I+D+H', 'Hardware'],
            image: 'src/projects/cyborg-joe-2.jpg',
            gallery: [
                { src: 'src/projects/cyborg-joe-1.jpg', alt: 'Momentos del implante del ExoSentido al receptor cyborg Joe' },
                { src: 'src/projects/cyborg-joe-3.jpg', alt: 'Judit Parés y Fénix Ríos tras el implante del ExoSentido' }
            ],
            liveUrl: 'https://web.archive.org/web/20191117042642/http://www.transpeciessociety.com/',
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
            videos: [
                {
                    label: '▶ Ver vídeo',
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
                    label: '▶ Demo Nibble',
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
                    label: '▶ Vídeo 1',
                    title: 'Nosystat — Control IoT de microclimas (Demo 1)',
                    embedUrl: 'https://www.youtube.com/embed/jjVVsPpfEbE'
                },
                {
                    label: '▶ Vídeo 2',
                    title: 'Nosystat — Control IoT de microclimas (Demo 2)',
                    embedUrl: 'https://www.youtube.com/embed/vwP4K_i5yzo'
                }
            ],
            repoUrl: null
        }
    ]
};
