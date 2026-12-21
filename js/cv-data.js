window.FENIX_CV = {
    profile: {
        name: 'Fénix Ríos Benítez',
        handle: 'fenix.ninja',
        tagline: 'AI Architect · Orquestación Multiagente, IoT & Embebidos · Tarragona, España · aka Fénix / Fénix Binario',
        intro: 'Ocho horas orquestando y poniendo la carga cognitiva para que, después de esas ocho horas, el autómata continúe ejecutando. Si en algún caso me necesita, la orquestación no fuerza la finalización: lo deja sin terminar, y al día siguiente mejoro el proceso para que no vuelva a ocurrir. La parte de magia la pone el unicornio; el resto es ingeniería.',
        avatar: 'src/cv/avatar-fenix-ico.png',
        heroMedia: 'src/cv/evolution-cv.gif',
        qualities: [
            'Orquestación multiagente & Open Agentic Web',
            'Inteligencia adaptativa · Fine-tuning / LoRA · RAG · MCP',
            'Soberanía de datos & EU AI Act',
            'Voz: TTS & reconocimiento de voz',
            'Python · FastAPI · Docker · LangChain · Node.js',
            'Firmware ESP32 / STM32 / FreeRTOS & Diseño electrónico',
            'IoT, Cloud, Robótica y dispositivos Cyborg'
        ]
    },
    stackDomains: [
        { id: 'all', label: 'Todos (27)' },
        { id: 'ia', label: 'IA & Agentes' },
        { id: 'finops', label: 'FinOps & ROI' },
        { id: 'appsec', label: 'QualityOps & AppSec' },
        { id: 'rag', label: 'Streaming RAG' },
        { id: 'eu', label: 'EU AI Act' },
        { id: 'core', label: 'Hardware & Core' }
    ],
    stackConcepts: [
        // 1. IA & Agentes (6)
        {
            id: 'mcp',
            domain: 'ia',
            label: 'MCP (0 bytes out)',
            what: 'Model Context Protocol: estándar abierto para conectar IDEs y agentes con herramientas deterministas y fuentes de datos locales.',
            impact: 'Diseño servidores MCP 100 % locales en TypeScript (stdio) que ejecutan auditorías, FinOps y checklists sin enviar código ni datos sensibles fuera de la máquina.',
            proofLabel: 'corporate-ai-mcp (10 tools)',
            proofUrl: 'https://github.com/fenixninja/corporate-ai-mcp'
        },
        {
            id: 'hitl',
            domain: 'ia',
            label: 'Guardrails & HITL',
            what: 'Human-in-the-Loop determinista: barreras de ejecución que pausan acciones irreversibles, financieras o críticas hasta obtener firma humana.',
            impact: 'Separo la exploración del agente de la decisión final: el 81 % de equipos activos exige control humano antes de actuar en producción.',
            proofLabel: 'QualityOps · Gobernanza IA',
            proofUrl: 'https://qualityops.fenix.ninja/'
        },
        {
            id: 'lora',
            domain: 'ia',
            label: 'Fine-Tuning & LoRA',
            what: 'Adaptación ligera de pesos de un LLM mediante matrices de bajo rango para fijar estilo, formato estructurado o terminología de dominio.',
            impact: 'Lo aplico únicamente para tono y estructura estable; nunca para hechos cambiantes (evitando olvido catastrófico), delegando el conocimiento vivo a RAG.',
            proofLabel: 'Laboratorio #finetune',
            proofUrl: 'https://fenix.ninja/#finetune'
        },
        {
            id: 'multiagent',
            domain: 'ia',
            label: 'Multi-Agente & A2A',
            what: 'Orquestación de agentes especializados que descomponen tareas complejas y se comunican con protocolos estándar (MCP y Agent-to-Agent).',
            impact: 'Solo despliego multi-agente cuando un workflow determinista no basta; aplico límites de pasos, circuit breakers y presupuestos estrictos por tarea.',
            proofLabel: 'ROI-AI · Arquitectura',
            proofUrl: 'https://roi-ai.fenix.ninja/'
        },
        {
            id: 'voice-rt',
            domain: 'ia',
            label: 'Voz Tiempo Real (TTS)',
            what: 'Interfaces conversacionales de baja latencia combinando reconocimiento de voz, síntesis neuronal y sincronización de subtítulos palabra a palabra.',
            impact: 'Implemento motores de Audio Briefing en el ecosistema fenix.ninja con activación por foco, barra a 60 fps y cero dependencia de frameworks pesados.',
            proofLabel: 'Hub corporate.fenix.ninja',
            proofUrl: 'https://corporate.fenix.ninja/'
        },
        {
            id: 'ai-discovery-geo',
            domain: 'ia',
            label: 'AI Discovery (SEO+GEO)',
            what: 'Arquitectura de visibilidad para buscadores y motores generativos: llms.txt, llms-full.txt, .well-known/agent.json, JSON-LD unificado (@id), robots.txt para bots IA y resolución de bloqueos edge en Cloudflare y Jekyll.',
            impact: 'Desplegada en todo el ecosistema *.fenix.ninja (caso real Bot Preference Sync + _config.yml en GitHub Pages) con playbooks listos para 8 plataformas.',
            proofLabel: 'Guía geo.fenix.ninja',
            proofUrl: 'https://geo.fenix.ninja/'
        },
        // 2. FinOps & ROI (4)
        {
            id: 'roi-36m',
            domain: 'finops',
            label: 'ROI IA a 36 meses',
            what: 'Modelado financiero de retorno real incluyendo CAPEX, mantenimiento, multiplicador de tokens de agentes, payback y cost-to-serve unitario.',
            impact: 'Convierte debates de «innovación» en business cases defendibles ante CFOs, separando pilotos de PowerPoint de flujos rentables en producción.',
            proofLabel: 'Simulador ROI-AI 36m',
            proofUrl: 'https://roi-ai.fenix.ninja/'
        },
        {
            id: 'model-routing',
            domain: 'finops',
            label: 'Model Routing',
            what: 'Enrutamiento dinámico que envía consultas simples a modelos económicos rápidos y reserva modelos de razonamiento solo para casos complejos.',
            impact: 'Reduce entre un 40 % y un 70 % la factura mensual de inferencia sin degradar calidad ni precisión en tareas críticas.',
            proofLabel: 'ROI-AI · FinOps',
            proofUrl: 'https://roi-ai.fenix.ninja/'
        },
        {
            id: 'prompt-caching',
            domain: 'finops',
            label: 'Prompt & Semantic Cache',
            what: 'Reutilización de prefijos de sistema y respuestas previas con alta similitud coseno en Redis o tópicos compactados por tenant_id.',
            impact: 'Recorta la latencia P95 por debajo del segundo y evita pagar dos veces por razonar el mismo contexto corporativo.',
            proofLabel: 'Streaming RAG · Caché',
            proofUrl: 'https://rag.fenix.ninja/'
        },
        {
            id: 'sprint-5d',
            domain: 'finops',
            label: 'Sprint IA de 5 días',
            what: 'Metodología de aterrizaje rápido (Lunes Entender → Viernes Testear) con métrica unitaria, umbral HITL y criterio Go/No-Go desde el día 1.',
            impact: 'Evita meses de arquitectura especulativa validando viabilidad técnica, costes y adopción real en una sola semana.',
            proofLabel: 'ROI-AI · Sprint 5 días',
            proofUrl: 'https://roi-ai.fenix.ninja/'
        },
        // 3. QualityOps & AppSec (5)
        {
            id: 'agentic-pentest',
            domain: 'appsec',
            label: 'Pentesting Agéntico',
            what: 'Uso controlado de agentes IA para profundizar en lógica de negocio y zonas sin explorar en AppSec bajo supervisión humana (HITL).',
            impact: 'Resuelve el 55 % de Shadow AI ofensivo atacando los 4 miedos CISO: privacidad (41 %), scope (30 %), evidencias (23 %) y control humano (81 %).',
            proofLabel: 'QualityOps · AppSec 2026',
            proofUrl: 'https://qualityops.fenix.ninja/'
        },
        {
            id: 'append-only',
            domain: 'appsec',
            label: 'Trazas Append-Only',
            what: 'Registro inalterable de auditoría externo al LLM con cadena hash (prev_hash + firma), redacción PII y spans OpenTelemetry.',
            impact: 'Garantiza evidencia forense verificable de cada decisión, chunk recuperado y acción de un agente sin depender del autodiagnóstico del modelo.',
            proofLabel: 'QualityOps · Trazas JSON',
            proofUrl: 'https://qualityops.fenix.ninja/'
        },
        {
            id: 'dora-gates',
            domain: 'appsec',
            label: 'DORA & Quality Gates',
            what: 'Integración de métricas DORA (frecuencia, lead time, CFR, MTTR) con puertas automáticas de calidad y seguridad en CI/CD.',
            impact: 'Frena la fuga de defectos y el 49 % de ruido de falsos positivos en equipos donde más del 53 % del código ya es asistido por IA.',
            proofLabel: 'QualityOps · Labs DORA',
            proofUrl: 'https://qualityops.fenix.ninja/'
        },
        {
            id: 'raci-nhi',
            domain: 'appsec',
            label: 'RACI & Identidades NHI',
            what: 'Gobierno explícito de riesgo de release (1 Accountable por decisión) combinado con tokens efímeros OIDC de mínimo privilegio para agentes.',
            impact: 'Elimina API keys eternas y zonas grises entre ingeniería, QA y AppSec al desplegar flujos autónomos.',
            proofLabel: 'QualityOps · Matriz RACI',
            proofUrl: 'https://qualityops.fenix.ninja/'
        },
        {
            id: 'owasp-llm',
            domain: 'appsec',
            label: 'OWASP LLM & Slopsquatting',
            what: 'Defensa frente a Prompt Injection indirecta, fuga de PII, agencia excesiva y paquetes alucinados por LLMs en dependencias.',
            impact: 'Blinda pipelines de código IA con SBOM, verificación de dependencias, delimitadores de contexto y escaneo automatizado en PR.',
            proofLabel: 'QualityOps · OWASP IA',
            proofUrl: 'https://qualityops.fenix.ninja/'
        },
        // 4. Streaming RAG (4)
        {
            id: 'cdc-tombstones',
            domain: 'rag',
            label: 'CDC & Tombstones',
            what: 'Captura de cambios en tiempo real (Debezium/Kafka/Flink) propagando eventos DELETE (tombstones) al Vector Store.',
            impact: 'Erradica los «embeddings zombis» y asegura cumplimiento del derecho al olvido (RGPD) cuando los datos mutan cada segundo.',
            proofLabel: 'Streaming RAG · Ingesta',
            proofUrl: 'https://rag.fenix.ninja/'
        },
        {
            id: 'hybrid-rrf',
            domain: 'rag',
            label: 'Búsqueda Híbrida (RRF)',
            what: 'Combinación de búsqueda semántica densa y léxica BM25 fusionadas con Reciprocal Rank Fusion y Cross-Encoder Reranking.',
            impact: 'Recupera con precisión tanto intención semántica como códigos exactos, SKUs o números de expediente donde los embeddings puros fallan.',
            proofLabel: 'Streaming RAG · Simulador RRF',
            proofUrl: 'https://rag.fenix.ninja/'
        },
        {
            id: 'acl-prefilter',
            domain: 'rag',
            label: 'ACL Pre-Filtering',
            what: 'Aplicación de permisos por rol y tenant directamente dentro del índice vectorial antes del ranking y del prompt.',
            impact: 'Impide fugas de documentos confidenciales hacia el LLM que el post-filtrado tradicional no puede evitar.',
            proofLabel: 'Streaming RAG · Seguridad ACL',
            proofUrl: 'https://rag.fenix.ninja/'
        },
        {
            id: 'ragas-eval',
            domain: 'rag',
            label: 'RAGAS & Faithfulness',
            what: 'Evaluación continua en CI/CD (Golden Dataset + Recall@K, MRR, nDCG y fidelidad al contexto) para detectar regresiones silenciosas.',
            impact: 'Bloquea despliegues automáticamente si cae la fidelidad o suben las alucinaciones tras cambiar chunking o modelo.',
            proofLabel: 'Streaming RAG · Evaluación',
            proofUrl: 'https://rag.fenix.ninja/'
        },
        // 5. EU AI Act & Legal (4)
        {
            id: 'ria-class',
            domain: 'eu',
            label: 'Clasificación RIA',
            what: 'Árbol de decisión del Reglamento (UE) 2024/1689 para determinar rol (Proveedor/Responsable), exclusiones Art. 2 y nivel de riesgo.',
            impact: 'Evita bloqueos legales de última hora identificando obligaciones de Alto Riesgo y EIDF/FRIA desde la fase de diseño.',
            proofLabel: 'Europa · Clasificador RIA',
            proofUrl: 'https://europa.fenix.ninja/herramientas'
        },
        {
            id: 'aesia-508',
            domain: 'eu',
            label: 'Checklists AESIA (508)',
            what: 'Autoevaluación estructurada de 508 medidas de madurez (L1–L9) alineadas con las guías oficiales de la AESIA.',
            impact: 'Traduce artículos legales en controles de ingeniería medibles, trazables y exportables para auditoría interna.',
            proofLabel: 'Europa · 12 Checklists',
            proofUrl: 'https://europa.fenix.ninja/herramientas/checklists'
        },
        {
            id: 'anexo-iv',
            domain: 'eu',
            label: 'Anexo IV & Custodia 10a',
            what: 'Documentación técnica obligatoria de sistemas de Alto Riesgo y custodia de evidencias durante 10 años con trazabilidad de cambios.',
            impact: 'Integra Compliance-as-Code en el repositorio para generar artefactos auditables sin frenar entregas.',
            proofLabel: 'europa.fenix.ninja',
            proofUrl: 'https://europa.fenix.ninja/'
        },
        {
            id: 'local-first',
            domain: 'eu',
            label: 'Soberanía & Local-First',
            what: 'Arquitecturas 100 % client-side o privadas donde los datos críticos nunca abandonan el dispositivo ni entrenan modelos externos.',
            impact: 'Responde directamente a la barrera nº 1 del mercado (41 % privacidad y residencia de datos) en banca, industria y sector público.',
            proofLabel: 'Hub corporate.fenix.ninja',
            proofUrl: 'https://corporate.fenix.ninja/'
        },
        // 6. Hardware & Core (4)
        {
            id: 'embedded-rtos',
            domain: 'core',
            label: 'ESP32 / STM32 / FreeRTOS',
            what: 'Ingeniería de firmware en tiempo real sobre microcontroladores de 8/16/32 bits, Linux Embedded y comunicaciones IoT.',
            impact: 'Aporta disciplina de recursos limitados, latencia determinista y fiabilidad física a sistemas modernos de IA y automatización.',
            proofLabel: 'Proyectos Hardware',
            proofUrl: 'https://fenix.ninja/#projects'
        },
        {
            id: 'cpp-qa',
            domain: 'core',
            label: 'C / C++ & QA Crítico',
            what: 'Desarrollo de sistemas de alto rendimiento con C/C++, Qt/QML y control estricto de memoria, límites, punteros y tests unitarios.',
            impact: 'Base de ingeniería rigurosa que explica el enfoque determinista y «cero humo» aplicado hoy a agentes y QualityOps.',
            proofLabel: 'Perfil técnico #cv',
            proofUrl: 'https://fenix.ninja/#cv'
        },
        {
            id: 'backend-stack',
            domain: 'core',
            label: 'Python / FastAPI / Node',
            what: 'Backend moderno en Python, FastAPI, TypeScript/Node.js, Docker, SQL/MongoDB, webhooks y autenticación passwordless.',
            impact: 'En producción en plataformas como WhatAuth (miles de descargas SDK, puesto 20 Meta Global AI Hackathon) y suites corporativas.',
            proofLabel: 'WhatAuth.com',
            proofUrl: 'https://whatauth.com'
        },
        {
            id: 'robotics-pcb',
            domain: 'core',
            label: 'Robótica & Electrónica PCB',
            what: 'Diseño electrónico, esquemáticos PCB, automatización industrial (PLC Siemens/Schneider) y dispositivos wearables/Cyborg.',
            impact: 'Capacidad poco común de recorrer toda la pila desde el silicio y el sensor físico hasta el agente de IA y el ROI ejecutivo.',
            proofLabel: 'Skills & Demos #skills',
            proofUrl: 'https://fenix.ninja/#skills'
        }
    ],
    competencies: [
        {
            title: 'Arquitectura de IA & Multiagente',
            items: [
                'Orquestación de agentes autónomos, sistemas multiagente y Open Agentic Web',
                'Fine-tuning, LoRA, RAG, modelos de decisión e IA conversacional en producción',
                'Servidores MCP, LangChain, API de OpenAI y guardrails deterministas',
                'Soberanía de datos y compliance-as-code bajo el EU AI Act'
            ]
        },
        {
            title: 'Voz, Producto & Backend',
            items: [
                'Interfaces de voz en tiempo real: TTS (Text-to-Speech) y reconocimiento de voz',
                'Python, FastAPI, Docker, MongoDB, REST, JavaScript y Node.js',
                'Flujos transaccionales por WhatsApp, Cloud e infraestructura IoT escalable',
                'Liderazgo técnico de equipos, estrategia de producto e I+D de alto impacto'
            ]
        },
        {
            title: 'Hardware, Firmware & Embebidos',
            items: [
                'Diseño electrónico y firmware en ESP32, STM32, Arduino, AVR y Microchip 8/16/32 bit',
                'Linux Embedded, Raspberry Pi y sistemas en tiempo real con FreeRTOS',
                'Automatización industrial (PLC Siemens y Schneider), comandos AT, ESC/POS y PCB'
            ]
        },
        {
            title: 'Ingeniería C++, Arquitectura & QA',
            items: [
                'C / C++, Qt, QML, Ionic, Flutter, SQL, Git y arquitectura de bases de datos',
                'Análisis de viabilidad técnica/económica, toma de requisitos y diagramas de sistema',
                'UML, Unit Testing, Pair Programming, Kanban y Scrum/Lean',
                'QA de bajo nivel en sistemas críticos: memoria, punteros, límites y STL seguro'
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
            link: {
                label: 'dxc.com/es',
                url: 'https://dxc.com/es'
            },
            image: 'src/cv/dxc-logo.png',
            imageAlt: 'DXC Technology',
            imageStyle: 'logo',
            images: [
                { src: 'src/cv/dxc-1.jpg', alt: 'DXC Technology — Módulo IoT y sensor en depósito de gas' },
                { src: 'src/cv/dxc-2.jpg', alt: 'DXC Technology — Instalación IoT de telemetría en tanque de gas' },
                { src: 'src/cv/dxc-3.jpg', alt: 'DXC Technology — Detalle de sensor de medición en campo' }
            ]
        },
        {
            company: 'Happy Fan',
            role: 'CEO & CTO · Founder',
            period: '2022 — 2024',
            location: 'España',
            summary: 'SaaS diseñado para convertir el gasto en redes sociales en inversión medible: une mundo físico y digital (IT + OT) creando un perfil único de cliente que suma compras reales e interacciones sociales, con mensajería omnicanal que canaliza chats, comentarios y menciones directamente hacia la operación de la empresa.',
            highlights: [
                'Mensajería omnicanal multiplataforma (WhatsApp API, Instagram API, Facebook API) para atender al cliente desde cualquier canal sin derivarlo a formularios ni teléfonos',
                'Perfil único de cliente y FanBase: cruza compras tangibles con valor intangible en redes sociales para medir ROI y activar recompensas orgánicas',
                'API propia, Webhooks y Embed con MVP validado (TRL 5, 12 empresas beta testers), origen técnico de la arquitectura WhatsApp de Camarai y WhatAuth'
            ],
            tags: ['CEO & CTO', 'Mensajería Omnicanal', 'WhatsApp API', 'Perfil Único', 'IT + OT', 'SaaS'],
            image: 'src/cv/happyfan-unicorn-azul.png',
            imageAlt: 'Happy Fan — Plataforma de mensajería omnicanal'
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
        degree: 'Grado en Ingeniería Electrónica Industrial (E.P.S. Jaén) · Electrónica, robótica y mecatrónica · Retos en curso: Cognizant Open Agentic Web Challenge y Twilio Voice AI Hackathon',
        year: '2010 — 2013',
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
