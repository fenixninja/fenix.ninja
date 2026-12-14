window.FENIX_CV = {
    profile: {
        name: 'Fénix Ríos',
        handle: 'fenix.ninja',
        tagline: 'Ingeniero Electrónico Industrial · Software, Firmware, IoT & IA · aka Fénix / Fénix Binario',
        intro: 'Te contaré todo acerca de mi evolución de una manera amena y sin relleno, ¡espero no saltarme muchos detalles! Si me buscas en internet probablemente me encuentres como Fénix o Fénix Binario.',
        avatar: 'src/cv/avatar-fenix-ico.png',
        heroMedia: 'src/cv/evolution-cv.gif',
        qualities: [
            'Diseño de circuitos electrónicos',
            'Programación en C, C++, Arduino, Python, Dart y JavaScript',
            'Firmware sobre microcontroladores ESP32, Atmel, Microchip, ST e Hitachi',
            'Capturar, procesar y mostrar DATOS',
            'Creación y diseño de Apps',
            'Diseño y fabricación de dispositivos IoT',
            'Creación y diseño de Robots',
            'Dispositivos para la salud y tecnología Cyborg'
        ]
    },
    competencies: [
        {
            title: 'Industrias y Desempeño',
            items: [
                'Desarrollo de software, electrotécnica, automática e IoT',
                'Consultoría, Investigación y Desarrollo de prototipos',
                'Viabilidad técnica y económica',
                'Toma de requisitos, análisis funcional y diagramas de arquitectura'
            ]
        },
        {
            title: 'Ingeniería de Software',
            items: [
                'Arquitectura software y de bases de datos',
                'C / C++, Python, JavaScript, SQL, Git',
                'Qt, QML, Ionic, Flutter',
                'Protocolos y comandos: AT, ESC/POS, PCB'
            ]
        },
        {
            title: 'PLC, Microcontroladores y OS',
            items: [
                'ESP32, STM32, Arduino, Microchip 8/16/32 bit, AVR',
                'Linux Embedded, Raspberry Pi, FreeRTOS',
                'PLC Siemens y Schneider'
            ]
        },
        {
            title: 'Metodologías y QA Testing',
            items: [
                'UML, Unit Testing, Pair Programming, R.A.D., Kanban, Scrum/Lean, Canvas',
                'QA de bajo nivel: gestión de memoria, punteros nulos/muertos, desbordamientos, límites y uso seguro de STL'
            ]
        }
    ],
    timeline: [
        {
            company: 'WhatAuth',
            role: 'Building WhatAuth.com',
            period: 'Sep 2026 — Actualidad',
            location: 'En remoto',
            summary: 'Plataforma de autenticación passwordless y captación de leads verificados a través de WhatsApp: el usuario escanea un QR o pulsa un botón y queda verificado sin contraseñas, sin email de confirmación y sin costes de SMS OTP.',
            highlights: [
                'Tres motores QR —login web, píxel de atribución para landings y cartelería física con geolocalización— con webhooks hacia CRM',
                'En producción con más de mil usuarios identificados y miles de descargas de su SDK y APIs',
                'Puesto 20 en el Meta Global AI Developer Hackathon entre más de 20.000 participantes',
                'Enfoque en soberanía de datos y cumplimiento del Reglamento de IA europeo (EU AI Act)'
            ],
            tags: ['Passwordless', 'WhatsApp QR', 'SDK & APIs', 'Webhooks', 'EU AI Act', 'Agentes IA'],
            link: {
                label: 'whatauth.com',
                url: 'https://whatauth.com'
            },
            image: 'src/cv/whatauth-2026.jpg',
            imageAlt: 'WhatAuth — Instant Message Auth',
            imagePosition: 'bottom'
        },
        {
            company: 'Camarai',
            role: 'CEO & Cofundador',
            period: 'Ene 2024 — Actualidad (3 años)',
            location: 'Alicante, España · Presencial',
            summary: 'SaaS de pedidos por WhatsApp con QR para restaurantes: el cliente escanea, pide en su idioma con un agente de IA y paga por WhatsApp, sin app ni web para el restaurante.',
            highlights: [
                'CEO - Camarai (Feb 2025 — Actualidad): menús dinámicos y TPV en la nube para cadenas y franquicias con gestión centralizada entre locales',
                'CEO - Cofundador (Ene 2024 — Actualidad): IA conversacional, fine-tuning de modelos y liderazgo de equipos'
            ],
            tags: ['CEO', 'SaaS', 'IA Conversacional', 'Fine-tuning', 'WhatsApp QR', 'TPV Cloud', 'Liderazgo'],
            link: {
                label: 'camarai.es',
                url: 'https://camarai.es'
            },
            image: 'src/cv/camarai-2025.jpg',
            imageAlt: 'Camarai — Inteligencia artificial para restaurantes y franquicias',
            imagePosition: 'bottom',
            sideCarousel: [
                { src: 'src/cv/camarai-team.jpg', alt: 'Equipo cofundador de Camarai' },
                { src: 'src/cv/camarai-tarta.jpg', alt: 'Celebración Camarai' }
            ]
        },
        {
            company: 'DXC Technology',
            role: 'Software Engineer - IoT Architect',
            period: 'Jun 2023 — May 2025 (2 años)',
            location: 'Sant Cugat del Vallès · En remoto',
            summary: 'Arquitectura IoT para contadores inteligentes de gas, combinando sistemas embebidos, cloud y automatización RPA.',
            highlights: [
                'Diseño de arquitectura IoT end-to-end para smart metering de gas (sistemas embebidos + cloud + RPA)',
                'Aplicación de IA y fine-tuning de modelos sobre datos de medición para convertir datos de campo en decisiones operativas'
            ],
            tags: ['IoT Architect', 'Sistemas embebidos', 'Cloud', 'RPA', 'IA', 'Fine-tuning'],
            image: null,
            imageAlt: '',
            images: [
                { src: 'src/cv/dxc-1.jpg', alt: 'DXC Technology — Módulo IoT y sensor en depósito de gas' },
                { src: 'src/cv/dxc-2.jpg', alt: 'DXC Technology — Instalación IoT de telemetría en tanque de gas' },
                { src: 'src/cv/dxc-3.jpg', alt: 'DXC Technology — Detalle de sensor de medición en campo' }
            ]
        },
        {
            company: 'Manusa',
            role: 'I+D Ingeniero Electrónico IoT',
            period: '2019 — 2022',
            location: 'Internacional',
            summary: 'Despliegue de IoT para accesos inteligentes a escala internacional, cubriendo desde el firmware en campo hasta la nube y SCADA.',
            highlights: [
                'Fog Computing: FreeRTOS, Simba y Pumba, ESP32, STM32, Python, MicroPython y C++',
                'Cloud & API: Azure IoT Management, Python (Flask), Node.js',
                'Big Data: Cosmos DB, MongoDB, MySQL y GraphQL',
                'App & SCADA: Ionic (iOS, Android, Windows Desktop) + Python Flask'
            ],
            tags: ['ESP32', 'STM32', 'FreeRTOS', 'Azure IoT', 'Python', 'C++', 'Ionic'],
            image: 'src/cv/manusa-2019.jpg',
            imageAlt: 'Fénix Ríos en Manusa (2019-2022)',
            images: [
                { src: 'src/cv/manusa-bottom.jpg', alt: 'Manusa — Despliegue IoT de accesos inteligentes' }
            ]
        },
        {
            company: 'Indra',
            role: 'Senior Software Engineer',
            period: 'Dic 2017 — Dic 2019 (2 años)',
            location: 'Barcelona',
            summary: 'Desarrollo de kit de actualización para automática a cliente TMB en laboratorio, abarcando hardware, firmware, middleware y documentación de viabilidad.',
            highlights: [
                'Hardware: AVR, PIC, KiCad y diagramas electrónicos',
                'Software: firmware, PLC, interfaz, middleware, patrones de diseño y UML',
                'Documentación de viabilidad técnica y económica'
            ],
            tags: ['C++', 'Linux', 'Qt', 'MySQL', 'Unit Testing', 'KiCad', 'AVR/PIC'],
            image: 'src/cv/indra.jpg',
            imageAlt: 'Fénix Ríos en Indra (2017-2019)'
        },
        {
            company: 'RocaSalvatella',
            role: 'Ingeniero de Software',
            period: 'Feb 2016 — Dic 2017 (1 año 11 meses)',
            location: 'Barcelona y alrededores',
            summary: 'Desarrollo y ejecución de proyectos a medida para grandes empresas combinando IoT, minería de datos, apps y SCADA.',
            highlights: [
                'Simba y Pumba, ESP32, STM32, Python, MicroPython y C++',
                'Data Mining, Apps y sistemas SCADA'
            ],
            tags: ['ESP32', 'STM32', 'Python', 'MicroPython', 'C++', 'Data Mining', 'SCADA'],
            image: 'src/cv/rs-fenix-2015.jpg',
            imageAlt: 'Fénix Ríos en RocaSalvatella (2016-2017)'
        },
        {
            company: 'Factorsim',
            role: 'Ingeniero de Software',
            period: 'Sep 2015 — Feb 2016 (6 meses)',
            location: 'Barcelona y alrededores',
            summary: 'Desarrollo de sistemas embebidos, firmware y middleware sobre Linux y C++.',
            highlights: [
                'Firmware, Embedded Systems, Socket I2C y Middleware',
                'C++, Linux Qt, MySQL, Unit Testing y Visual Studio'
            ],
            tags: ['C++', 'Firmware', 'Embedded', 'I2C', 'Linux Qt', 'MySQL'],
            image: null,
            imageAlt: ''
        },
        {
            company: 'BeRepublic',
            role: 'Ingeniero de Software · QA & Operations Team',
            period: 'May 2013 — Oct 2014 (1 año 6 meses)',
            location: 'Barcelona y alrededores',
            summary: 'Ingeniería de software en el equipo de QA y Operaciones combinando C++, Linux Qt y diseño electrónico.',
            highlights: [
                'QA & Operations Team',
                'C++, MySQL, Linux, Qt, Visual Studio y KiCad'
            ],
            tags: ['C++', 'Linux', 'Qt', 'MySQL', 'KiCad', 'QA'],
            image: 'src/cv/berepublic.gif',
            imageAlt: 'Etapa en BeRepublic (2013-2014)'
        },
        {
            company: 'BeRepublic',
            role: 'Developer Manager',
            period: 'Ene 2013 — Feb 2013 (2 meses)',
            location: 'Barcelona y alrededores',
            summary: 'Proyecto ABA English en la web oficial (abaenglish.com), interviniendo como gestor de servidores y middleware C++.',
            highlights: [
                'Gestión de servidores para ABA English',
                'Middleware en C++'
            ],
            tags: ['Developer Manager', 'Servidores', 'C++ Middleware'],
            image: 'src/cv/br-fenix.jpg',
            imageAlt: 'Fénix Ríos en BeRepublic (2013)'
        },
        {
            company: 'Roomtab',
            role: 'Ingeniero de Software',
            period: 'Ago 2012 — Ene 2013 (6 meses)',
            location: 'Barcelona y alrededores',
            summary: 'Desarrollo de la versión lite de la App de Roomtab en C++ junto con firmware y tecnología contactless.',
            highlights: [
                'App Roomtab Lite en C++',
                'Firmware, MySQL y tecnología Contactless'
            ],
            tags: ['C++', 'Firmware', 'Contactless', 'MySQL'],
            image: 'src/cv/rt-2013.jpg',
            imageAlt: 'Fénix Ríos en Roomtab (2012-2013)'
        },
        {
            company: 'Freelance Technology Consultant',
            role: 'Software Engineer',
            period: 'Dic 2009 — Jul 2012 (2 años 8 meses)',
            location: 'Consultoría independiente',
            summary: 'Ejecución de proyectos tecnológicos personalizados orientados a servicios web, vídeo en streaming y middleware.',
            highlights: [
                'WebServices, Vídeo Streaming y Middleware a medida'
            ],
            tags: ['WebServices', 'Video Streaming', 'Middleware'],
            image: 'src/cv/fenix-freelance.jpg',
            imageAlt: 'Fénix Ríos etapa Freelance (2009-2012)'
        },
        {
            company: 'Nueva Hispania Films S.L.',
            role: 'Ingeniero de Software',
            period: 'Ene 2005 — Nov 2009 (4 años 11 meses)',
            location: 'Jaén y alrededores',
            summary: 'Ejecución de proyecto tecnológico en startup audiovisual con desarrollo en C++, APIs y Video Streaming.',
            highlights: [
                'Desarrollo core en C++, API y plataforma de Video Streaming'
            ],
            tags: ['C++', 'API', 'Video Streaming', 'Startup'],
            link: {
                label: 'Archivo histórico (Wayback Machine)',
                url: 'https://web.archive.org/web/20091223152642/http://www.nuevahispania.es/'
            },
            image: 'src/cv/nh-2-2010.jpg',
            imageAlt: 'Fénix Ríos en Nueva Hispania Films (2005-2009)'
        }
    ],
    education: {
        institution: 'Universidad de Jaén (UJA)',
        degree: 'Grado en Ingeniería Electrónica Industrial (E.P.S. Jaén)',
        year: '2005',
        image: 'src/cv/estudiante-2009.jpg',
        imageAlt: 'Etapa universitaria en la Universidad de Jaén'
    },
    links: [
        { label: 'LinkedIn', handle: 'in/fenixbinario', url: 'https://linkedin.com/in/fenixbinario' },
        { label: 'GitHub (Fenix Ninja)', handle: 'github.com/fenixninja', url: 'https://github.com/fenixninja' },
        { label: 'GitHub (Fenix Binario)', handle: 'github.com/fenixbinario', url: 'https://github.com/fenixbinario' },
        { label: 'YouTube', handle: 'youtube.com/fenixbinario', url: 'https://www.youtube.com/fenixbinario' },
        { label: 'Telegram', handle: '@fenixbinario', url: 'https://t.me/fenixbinario' },
        { label: 'Twitter / X', handle: '@fenixbinario', url: 'https://twitter.com/fenixbinario' },
        { label: 'Instagram', handle: '@fenixbinario', url: 'https://www.instagram.com/fenixbinario' },
        { label: 'Web anterior', handle: 'fenixbinario.com', url: 'https://fenixbinario.com/' }
    ]
};
