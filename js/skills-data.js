window.FENIX_SKILLS = {
    intro: {
        eyebrow: '#skills · Skill Reels',
        title: 'Lo que no cabe en un PDF',
        lead: 'Píldoras cortas en vídeo vertical (9:16) y demos técnicas en horizontal (16:9) explicando decisiones de arquitectura, hardware en campo y criterio real.'
    },
    categories: [
        { id: 'all', label: 'Todos' },
        { id: 'ia', label: 'IA & Agentes' },
        { id: 'iot', label: 'IoT & Hardware' },
        { id: 'producto', label: 'Producto & Arquitectura' }
    ],
    reels: [
        {
            id: 'whatauth-qr-engines',
            title: 'Cómo diseñé 3 motores QR en WhatAuth para eliminar los SMS OTP',
            category: 'producto',
            categoryLabel: 'Producto & Arquitectura',
            format: 'vertical',
            duration: '01:40',
            hook: 'Por qué los códigos por SMS sangran margen y cómo lo resolvimos con WhatsApp QR, geolocalización y webhooks hacia CRM.',
            chapters: [
                { time: '00:00', text: 'El problema real del login y la captación de leads verificados' },
                { time: '00:35', text: 'Los 3 motores QR: web, píxel de atribución y cartelería física' },
                { time: '01:10', text: 'Lecciones de escalar a +1.000 usuarios y Top 20 en Meta Hackathon' }
            ],
            tags: ['WhatAuth', 'Passwordless', 'Webhooks', 'SDK'],
            poster: 'src/cv/whatauth-2026.jpg',
            videoUrl: null
        },
        {
            id: 'dxc-iot-gas-ai',
            title: 'Telemetría IoT en contadores de gas + Fine-Tuning sobre datos de campo',
            category: 'iot',
            categoryLabel: 'IoT & Hardware',
            format: 'horizontal',
            duration: '04:20',
            hook: 'Del sensor físico en un depósito de gas hasta la automatización RPA y modelos ajustados para decisiones operativas.',
            chapters: [
                { time: '00:00', text: 'Retos reales de electrónica y cobertura en tanques de gas' },
                { time: '01:25', text: 'Arquitectura híbrida: embebido + cloud + RPA' },
                { time: '02:50', text: 'Fine-tuning sobre series de medición para detectar anomalías' }
            ],
            tags: ['IoT Architect', 'Smart Metering', 'Cloud', 'RPA', 'Fine-tuning'],
            poster: 'src/cv/dxc-2.jpg',
            videoUrl: null
        },
        {
            id: 'camarai-whatsapp-agent',
            title: 'Un agente de IA que toma pedidos y cobra en WhatsApp sin app ni web',
            category: 'ia',
            categoryLabel: 'IA & Agentes',
            format: 'vertical',
            duration: '01:55',
            hook: 'Cómo estructuramos menús dinámicos multi-idioma y TPV cloud en Camarai para cadenas y franquicias.',
            chapters: [
                { time: '00:00', text: 'Flujo completo en 20 segundos desde la mesa del restaurante' },
                { time: '00:48', text: 'Control de alucinaciones y sincronización con cocina/TPV' },
                { time: '01:25', text: 'Gestión centralizada para franquicias con múltiples locales' }
            ],
            tags: ['Camarai', 'IA Conversacional', 'SaaS', 'TPV Cloud'],
            poster: 'src/cv/camarai-2025.jpg',
            videoUrl: null
        },
        {
            id: 'manusa-fog-cloud-scada',
            title: 'De ESP32/STM32 a Azure IoT y SCADA en accesos inteligentes internacionales',
            category: 'iot',
            categoryLabel: 'IoT & Hardware',
            format: 'horizontal',
            duration: '03:50',
            hook: 'Cómo conectar hardware con FreeRTOS en campo con un backend distribuido sin perder fiabilidad.',
            chapters: [
                { time: '00:00', text: 'Fog Computing en FreeRTOS, ESP32 y STM32' },
                { time: '01:30', text: 'Ingesta en Azure IoT, Flask, Cosmos DB y MongoDB' },
                { time: '02:45', text: 'SCADA y app multiplataforma en Ionic para mantenimiento' }
            ],
            tags: ['ESP32', 'STM32', 'FreeRTOS', 'Azure IoT', 'SCADA'],
            poster: 'src/cv/manusa-bottom.jpg',
            videoUrl: null
        },
        {
            id: 'eu-ai-act-sovereignty',
            title: 'Soberanía de datos y EU AI Act aplicados a producto real (sin humo)',
            category: 'ia',
            categoryLabel: 'IA & Agentes',
            format: 'vertical',
            duration: '02:10',
            hook: 'Cómo construir agentes y servidores MCP locales cumpliendo el Reglamento Europeo de IA desde el día uno.',
            chapters: [
                { time: '00:00', text: 'Qué exige realmente el EU AI Act a equipos de producto' },
                { time: '00:50', text: 'Arquitectura local-first, trazabilidad y control humano' },
                { time: '01:35', text: 'Demo rápida de herramientas de cumplimiento en producción' }
            ],
            tags: ['EU AI Act', 'MCP', 'Soberanía de datos', 'Agentes IA'],
            poster: 'src/cv/camarai-team.jpg',
            videoUrl: null
        },
        {
            id: 'cpp-embedded-qa',
            title: 'QA de bajo nivel en C++ y Firmware: cazar bugs antes de salir a campo',
            category: 'producto',
            categoryLabel: 'Producto & Arquitectura',
            format: 'horizontal',
            duration: '03:15',
            hook: 'Gestión de memoria, punteros muertos, límites y pruebas en laboratorio heredadas de proyectos críticos en Indra.',
            chapters: [
                { time: '00:00', text: 'Por qué un bug en firmware cuesta 100x más que en web' },
                { time: '01:10', text: 'Checklist de análisis estático, memoria y STL seguro' },
                { time: '02:20', text: 'Unit testing y bancos de pruebas con hardware real' }
            ],
            tags: ['C++', 'Firmware', 'Linux Qt', 'Unit Testing', 'QA'],
            poster: 'src/cv/indra.jpg',
            videoUrl: null
        }
    ]
};
