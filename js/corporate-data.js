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
                { label: 'Subdominio', value: 'roi-ai.corporate.fenix.ninja' },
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
            demoUrl: 'https://roi-ai.corporate.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/ROI-AI',
            extraLinks: [
                { label: 'Hub Corporate ↗', url: 'https://corporate.fenix.ninja/' },
                { label: 'Suite EU AI Act ↗', url: 'https://europa.fenix.ninja/herramientas' }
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
                { label: 'Subdominio', value: 'qualityops.corporate.fenix.ninja' },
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
            demoUrl: 'https://qualityops.corporate.fenix.ninja/',
            repoUrl: 'https://github.com/fenixninja/qualityops',
            extraLinks: [
                { label: 'Hub Corporate ↗', url: 'https://corporate.fenix.ninja/' }
            ]
        }
    ]
};
