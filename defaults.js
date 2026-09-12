export const DEFAULT_PROVIDERS = [
    {
        id: 'openai',
        name: 'OpenAI',
        apiKey: '',
        baseUrl: 'https://api.openai.com/v1',
        region: null,
        proxyEnabled: false,
        proxyUrl: '',
        models: [
            {
                id: 'gpt-transcribe',
                name: 'GPT Transcribe',
                description: 'Flagship speech-to-text (July 2026) and the recommended model for recorded audio. ~52% lower error rate than whisper-1 across 22 languages. Supports streaming, prompt and keyword biasing.',
                releaseDate: '2026-07',
                price: 0.27,
                currency: 'USD',
                priceUnit: 'hour',
                supportsBatch: true,
                supportsRealtime: false,
                languages: ['auto', 'en', 'zh', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'pt', 'ru']
            },
            {
                id: 'gpt-4o-transcribe',
                name: 'GPT-4o Transcribe',
                description: 'Previous-generation speech-to-text (2025). Still supported for batch and streaming transcription; superseded by GPT Transcribe for accuracy.',
                releaseDate: '2025-03',
                price: 0.36,
                currency: 'USD',
                priceUnit: 'hour',
                supportsBatch: true,
                supportsRealtime: false,
                languages: ['auto', 'en', 'zh', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'pt', 'ru']
            },
            {
                id: 'gpt-4o-mini-transcribe',
                name: 'GPT-4o Mini Transcribe',
                description: 'Cost-efficient transcription model (2025), the cheapest OpenAI batch option. Good accuracy for high-volume dictation.',
                releaseDate: '2025-03',
                price: 0.18,
                currency: 'USD',
                priceUnit: 'hour',
                supportsBatch: true,
                supportsRealtime: false,
                languages: ['auto', 'en', 'zh', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'pt', 'ru']
            },
            {
                id: 'gpt-4o-transcribe-diarize',
                name: 'GPT-4o Diarize',
                description: 'Transcription with native speaker diarization. Identifies different speakers in multi-speaker audio. Best for meetings and interviews.',
                releaseDate: '2025-03',
                price: 0.36,
                currency: 'USD',
                priceUnit: 'hour',
                supportsBatch: true,
                supportsRealtime: false,
                languages: ['auto', 'en', 'zh', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'pt', 'ru']
            },
            {
                id: 'whisper-1',
                name: 'Whisper',
                description: 'Legacy open-source ASR model (2022). Only model supporting English translation and verbose word timestamps. Superseded by GPT Transcribe for accuracy.',
                releaseDate: '2022-09',
                price: 0.36,
                currency: 'USD',
                priceUnit: 'hour',
                supportsBatch: true,
                supportsRealtime: false,
                languages: ['auto', 'en', 'zh', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'pt', 'ru']
            },
            {
                id: 'gpt-live-transcribe',
                name: 'GPT Live Transcribe',
                description: 'Low-latency live transcription (July 2026) via Realtime transcription sessions. Real-time only: transcribes as you speak, best for dictation.',
                releaseDate: '2026-07',
                price: 1.02,
                currency: 'USD',
                priceUnit: 'hour',
                supportsBatch: false,
                supportsRealtime: true,
                languages: ['auto', 'en', 'zh', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'pt', 'ru']
            },
            {
                id: 'gpt-realtime-whisper',
                name: 'GPT Realtime Whisper',
                description: 'Streaming speech-to-text (May 2026) via Realtime transcription sessions. Low-latency live transcription as you speak, best for real-time captions.',
                releaseDate: '2026-05',
                price: 1.02,
                currency: 'USD',
                priceUnit: 'hour',
                supportsBatch: false,
                supportsRealtime: true,
                languages: ['auto', 'en', 'zh', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'pt', 'ru']
            }
        ]
    },
    {
        id: 'alibaba',
        name: 'Alibaba Cloud',
        apiKey: '',
        baseUrl: 'https://dashscope.aliyuncs.com/api/v1',
        region: 'beijing',
        proxyEnabled: false,
        proxyUrl: '',
        models: [
            {
                id: 'qwen3-asr-flash',
                name: 'Qwen3-ASR',
                description: 'Stable batch ASR model, auto-updated to the 2026-02-10 snapshot. Lower WER than GPT-4o-transcribe. Optimized for Chinese with Cantonese and Sichuanese dialect support.',
                releaseDate: '2025-09',
                price: 0.8,
                currency: 'CNY',
                priceUnit: 'hour',
                supportsBatch: true,
                supportsRealtime: false,
                languages: ['auto', 'zh', 'en', 'yue', 'sichuan']
            },
            {
                id: 'qwen3-asr-flash-2026-02-10',
                name: 'Qwen3-ASR (Feb 2026)',
                description: 'Pinned batch snapshot from Feb 2026. Same accuracy as the stable alias but frozen, so results cannot change when the snapshot updates.',
                releaseDate: '2026-02',
                price: 0.8,
                currency: 'CNY',
                priceUnit: 'hour',
                supportsBatch: true,
                supportsRealtime: false,
                languages: ['auto', 'zh', 'en', 'yue', 'sichuan']
            },
            {
                id: 'qwen-audio-3.0-asr-flash',
                name: 'Qwen-Audio-3.0 ASR',
                description: 'Newest-generation ASR (2026), successor of the Qwen3-ASR and Fun-ASR lines. 30+ languages and 16 Chinese dialects, with hot-word and context-prompt support. Max 5 minutes per request.',
                releaseDate: '2026-06',
                price: 0.8,
                currency: 'CNY',
                priceUnit: 'hour',
                supportsBatch: true,
                supportsRealtime: false,
                languages: ['auto', 'zh', 'en', 'ja', 'ko', 'de', 'fr', 'es', 'it', 'pt', 'ru']
            },
            {
                id: 'fun-asr-flash-2026-06-15',
                name: 'Fun-ASR (Jun 2026)',
                description: 'Fun-ASR batch snapshot from Jun 2026, the cheapest Alibaba batch option. 30+ languages with prompt-context biasing. Max 5 minutes per request.',
                releaseDate: '2026-06',
                price: 0.78,
                currency: 'CNY',
                priceUnit: 'hour',
                supportsBatch: true,
                supportsRealtime: false,
                languages: ['auto', 'zh', 'en', 'ja', 'ko', 'de', 'fr', 'es', 'it', 'pt', 'ru']
            },
            {
                id: 'qwen-audio-3.0-asr-flash-streaming',
                name: 'Qwen-Audio-3.0 Realtime',
                description: 'Flagship real-time model (2026): low latency, 30+ languages and 16 Chinese dialects, instant hot words and updatable context. Uses the DashScope inference protocol.',
                releaseDate: '2026-06',
                price: 1.2,
                currency: 'CNY',
                priceUnit: 'hour',
                supportsBatch: false,
                supportsRealtime: true,
                realtimeProtocol: 'inference',
                languages: ['auto', 'zh', 'en', 'ja', 'ko', 'de', 'fr', 'es', 'it', 'pt', 'ru']
            },
            {
                id: 'qwen3-asr-flash-realtime',
                name: 'Qwen3-ASR Realtime',
                description: 'Stable real-time streaming model, auto-updated to the 2026-02-10 snapshot. Low-latency WebSocket streaming with excellent Chinese/English bilingual recognition.',
                releaseDate: '2025-09',
                price: 1.2,
                currency: 'CNY',
                priceUnit: 'hour',
                supportsBatch: false,
                supportsRealtime: true,
                languages: ['auto', 'zh', 'en', 'yue', 'sichuan']
            },
            {
                id: 'qwen3-asr-flash-realtime-2026-02-10',
                name: 'Qwen3-ASR RT (Feb 2026)',
                description: 'Pinned snapshot of Qwen3-ASR-Realtime from Feb 2026. Improved accuracy and latency over the 2025-10-27 snapshot.',
                releaseDate: '2026-02',
                price: 1.2,
                currency: 'CNY',
                priceUnit: 'hour',
                supportsBatch: false,
                supportsRealtime: true,
                languages: ['auto', 'zh', 'en', 'yue', 'sichuan']
            }
        ]
    }
];

// Removed from the catalog: legacy or built on APIs the extension cannot drive.
// Saved copies are dropped on merge instead of lingering in the model list.
const DEPRECATED_MODEL_IDS = new Set([
    'paraformer-realtime-v2',
    'paraformer-v2',
    'qwen3-asr-flash-filetrans',
    'qwen3-asr-flash-realtime-2025-10-27'
]);

export function mergeProviders(savedProviders) {
    if (!savedProviders || savedProviders.length === 0) {
        return JSON.parse(JSON.stringify(DEFAULT_PROVIDERS));
    }

    return savedProviders.map(savedProvider => {
        const defaultProvider = DEFAULT_PROVIDERS.find(p => p.id === savedProvider.id);
        if (!defaultProvider) return savedProvider;

        // Catalog metadata (names, prices, capabilities, protocols) always comes
        // from the defaults so catalog updates propagate to existing installs;
        // only models that were never defaults are treated as custom.
        const models = defaultProvider.models.map(defaultModel => ({ ...defaultModel }));
        savedProvider.models.forEach(savedModel => {
            if (!models.find(m => m.id === savedModel.id) && !DEPRECATED_MODEL_IDS.has(savedModel.id)) {
                models.push(savedModel);
            }
        });

        return {
            ...savedProvider,
            models
        };
    });
}
