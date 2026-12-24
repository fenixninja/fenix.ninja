window.FENIX_CORPORATE = {
    categories: [
        { id: 'all', label: 'Todos' },
        { id: 'roi', label: 'ROI & FinOps' },
        { id: 'strategy', label: 'Estrategia & Sprints' },
        { id: 'compliance', label: 'Auditoría & UE' }
    ],
    items: [
        {
            id: 'roi-ai',
            name: 'ROI-AI · Plataforma Ejecutiva de ROI para Agentes',
            date: '2026-12-17',
            dateLabel: 'Dic 2026',
            category: 'roi',
            categories: ['roi', 'strategy', 'compliance'],
            categoryLabel: 'FinOps · Arquitectura & Gobernanza IA',
            status: 'Live · corporate.fenix.ninja',
            image: null,
            specs: [
                { label: 'Subdominio', value: 'roi-ai.fenix.ninja' },
                { label: 'Simulador', value: 'FinOps 36m · Multiplicador Agéntico' },
                { label: 'Metodología', value: 'BUILD–LAUNCH–MANAGE + Sprint 5d' },
                { label: 'Audio', value: '74 cápsulas interactivas + CC' }
            ],
            summary: 'Suite ejecutiva interactiva para pasar de pilotos aislados a despliegues de apps y agentes de IA en producción con retorno medible. Incluye simulador FinOps a 36 meses, asistente de arquitectura y runtime, Sprint IA de 5 días, auditoría inalterable RGPD / EU AI Act y 12 prompts de producción.',
            features: [
                'Simulador FinOps a 36 meses con multiplicador de tokens agéntico, Model Routing, Prompt Caching, cost-to-serve y payback.',
                'Sprint IA interactivo de 5 días (Entender → Bocetar → Decidir → Prototipar → Testear) y cartera editable con exportación CSV.',
                'Auditoría append-only, matriz HITL, radar de madurez 6 ejes y puente directo a la suite EU AI Act en europa.fenix.ninja.',
                '11 cápsulas narradas con voz clonada Fenix (eleven_v4) activadas al pasar el ratón (hover-hold) con subtítulos karaoke estilo Reel.'
            ],
            tags: ['ROI', 'FinOps', 'Agentes IA', 'Sprint 5 días', 'EU AI Act', 'RGPD', 'HITL', 'MCP', 'Audio Briefing'],
            voiceId: 'corp-roi-ai',
            demoUrl: 'https://roi-ai.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/ROI-AI',
            extraLinks: [
                { label: 'Hub Corporate ↗', url: 'https://corporate.fenix.ninja/' },
                { label: 'Suite EU AI Act ↗', url: 'https://europa.fenix.ninja/herramientas' },
                { label: 'Guía Agentes ↗', url: '/agentes/' }
            ]
        },
        {
            id: 'qualityops-2026',
            name: 'QualityOps 2026 · Calidad, QA IA y AppSec',
            date: '2026-12-17',
            dateLabel: 'Dic 2026',
            category: 'compliance',
            categories: ['compliance', 'strategy', 'roi'],
            categoryLabel: 'Ingeniería · QA IA & AppSec',
            status: 'Live · corporate.fenix.ninja',
            image: null,
            specs: [
                { label: 'Subdominio', value: 'qualityops.fenix.ninja' },
                { label: 'Laboratorios', value: 'Ruido alertas · Radar · DORA' },
                { label: 'Seguridad IA', value: 'OWASP LLM + Matriz RACI' },
                { label: 'Audio', value: '11 cápsulas interactivas + CC' }
            ],
            summary: 'Plataforma ejecutiva y técnica para controlar la calidad y la seguridad cuando más de la mitad del código se genera con IA. Incluye calculadoras de coste de falsos positivos y fuga de defectos, flujo SDD/TDD, matriz RACI editable, evaluador DORA y auditoría append-only.',
            features: [
                'Lente de Rol Ejecutivo (CTO, QA Lead, CISO, Staff Dev) y radiografía visual 10×10 del pulso de calidad 2026.',
                'Calculadora anual del coste del ruido de alertas (49 % falsos positivos) y fuga de defectos a producción.',
                'Radar de madurez QualityOps (6 ejes), evaluador DORA, matriz OWASP para código/agentes IA y 14 prompts operativos.'
            ],
            tags: ['QualityOps', 'QA IA', 'AppSec', 'DORA', 'OWASP LLM', 'RACI', 'Audio Briefing'],
            demoUrl: 'https://qualityops.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/qualityops',
            extraLinks: [
                { label: 'Hub Corporate ↗', url: 'https://corporate.fenix.ninja/' },
                { label: 'Guía Agentes ↗', url: '/agentes/' }
            ]
        },
        {
            id: 'corporate-ai-mcp',
            name: 'corporate-ai-mcp · Servidor MCP FinOps & QualityOps',
            date: '2026-12-17',
            dateLabel: 'Dic 2026',
            category: 'strategy',
            categories: ['roi', 'strategy', 'compliance'],
            categoryLabel: 'MCP Server · 100 % Local (0 bytes out)',
            status: 'Open Source · MIT',
            image: null,
            specs: [
                { label: 'Herramientas', value: '10 tools deterministas + 2 prompts' },
                { label: 'Auditoría', value: 'Escáner local de repos QualityOps' },
                { label: 'FinOps', value: 'ROI 36m · Payback · Sprint 5 días' },
                { label: 'Privacidad', value: 'stdio 100 % local · 0 bytes out' }
            ],
            summary: 'Servidor MCP (Model Context Protocol) 100 % local y determinista que lleva las calculadoras de ROI-AI y el auditor de QualityOps directamente a Cursor, Claude Desktop, VS Code y Antigravity sin enviar datos fuera de tu máquina.',
            features: [
                'Auditoría local de repositorios (CI/CD, tests, lockfiles, higiene de secretos .env, AppSec y gobernanza) en modo solo lectura.',
                'Cálculo exacto de ROI a 36 meses, coste anual del ruido de alertas AppSec, banda DORA y validación de matrices RACI.',
                'Generador de esquemas JSON append-only con prev_hash, evaluador CISO de Pentesting Agéntico (4 miedos 2026) y scorecard de proveedores IA.'
            ],
            tags: ['MCP', 'stdio', 'FinOps', 'QualityOps', 'AppSec', 'DORA', '0 bytes out', 'TypeScript'],
            demoUrl: 'https://corporate.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/corporate-ai-mcp',
            extraLinks: [
                { label: 'eu-ai-act-mcp ↗', url: 'https://github.com/fenixninja/eu-ai-act-mcp' },
                { label: 'Catálogo MCP ↗', url: '/mcp/' }
            ]
        },
        {
            id: 'streaming-rag',
            name: 'Streaming RAG & Datos Vivos en Producción',
            date: '2026-12-18',
            dateLabel: 'Dic 2026',
            category: 'strategy',
            categories: ['strategy', 'compliance'],
            categoryLabel: 'Arquitectura · Datos Vivos & RAG',
            status: 'Live · corporate.fenix.ninja',
            image: null,
            specs: [
                { label: 'Subdominio', value: 'rag.fenix.ninja' },
                { label: 'Retrieval', value: 'Híbrido (Denso + BM25 + RRF)' },
                { label: 'Seguridad', value: 'ACL Pre-filtro · Sin zombis' },
                { label: 'Audio', value: '7 cápsulas interactivas + CC' }
            ],
            summary: 'Arquitectura abierta agnóstica de proveedor para alimentar agentes con datos frescos en tiempo real: chunking, tombstones, caché semántica, presupuesto de latencia, evaluación RAGAS/Recall@K y permisos en pre-filtro.',
            features: [
                'Criterio pragmático cero humo: cuándo basta un webhook + pgvector y cuándo compensa CDC + streaming.',
                'Laboratorios interactivos de Chunking, Búsqueda Híbrida, Caché Semántica, Waterfall de latencia y OpenTelemetry.',
                '14 prompts de producción, 32 conceptos clave y plan pragmático de despliegue en 90 días.'
            ],
            tags: ['RAG', 'Data Streaming', 'Hybrid Search', 'RAGAS', 'OpenTelemetry', 'ACL Pre-filter'],
            demoUrl: 'https://rag.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/rag',
            extraLinks: [
                { label: 'Hub Corporate ↗', url: 'https://corporate.fenix.ninja/' },
                { label: 'Guía RAG ↗', url: '/rag/' }
            ]
        }
    ]
};
