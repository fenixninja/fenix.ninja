window.FENIX_FINETUNE = {
    categories: [
        { id: 'all', label: 'Todos' },
        { id: 'reward', label: 'Reward / LLM-as-a-Judge' },
        { id: 'nlp', label: 'Clasificación & NLP' },
        { id: 'lora', label: 'LoRA / LLMs' },
        { id: 'multimodal', label: 'Visión & Multimodal' }
    ],
    items: [
        {
            id: 'llm-preference-classifier',
            name: 'LLM Preference Classifier · Cross-Encoder',
            date: '2026-12-17',
            dateLabel: 'Dic 2026',
            category: 'reward',
            categories: ['reward', 'nlp'],
            categoryLabel: 'Reward Model · LLM-as-a-Judge',
            status: 'Open Source · Apache-2.0',
            image: 'src/finetune/llm-preference-classifier.jpg',
            specs: [
                { label: 'Modelo base', value: 'DeBERTa-v3-Base (~184M)' },
                { label: 'Arquitectura', value: 'Cross-Encoder (A ↔ B)' },
                { label: 'Dataset', value: 'lmarena-ai/arena-55k' },
                { label: 'Hardware', value: 'GPU T4 / L4 / A100' }
            ],
            summary: 'Modelo juez compacto (Reward / Preference Classifier) entrenado para comparar dos respuestas de distintos LLMs ante un mismo prompt y devolver probabilidades calibradas de preferencia humana (Respuesta A, Respuesta B o Empate). Diseñado para pipelines CI/CD privados (LLMOps), Best-of-N reranking y evaluación de sistemas RAG on-premise sin coste por token ni fuga de datos.',
            features: [
                'Cross-Encoder real (Prompt + Respuesta A + Respuesta B en una sola secuencia) con atención cruzada directa A ↔ B y truncado Head & Tail multi-turno.',
                'Validación sin data leakage mediante StratifiedGroupKFold agrupado por prompt.',
                'Swap Augmentation en entrenamiento + Test-Time Augmentation (TTA) en inferencia para eliminar el sesgo de posición.',
                'Entrenamiento optimizado con precisión mixta (mixed_float16), salida float32, acumulación de gradientes y CosineDecay con warmup.'
            ],
            tags: ['Cross-Encoder', 'Fine-Tuning', 'Keras', 'KerasHub', 'TensorFlow', 'DeBERTa-v3', 'Hugging Face', 'scikit-learn', 'Mixed Precision', 'Swap + TTA', 'LLM-as-a-Judge'],
            voiceId: 'lab-llm-judge',
            // Botones opcionales: solo se muestran en la tarjeta los que tengan URL definida
            hfUrl: 'https://huggingface.co/FenixBinario/fenix-ninja-llm-preference-classifier',
            colabUrl: null,
            kaggleUrl: null,
            repoUrl: null,
            demoUrl: null
        }
    ]
};
