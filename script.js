// Script de Gerador de Código com IA - Google Gemini

// Elementos do DOM
const descriptionInput = document.getElementById('description');
const languageSelect = document.getElementById('language');
const typeSelect = document.getElementById('type');
const complexitySelect = document.getElementById('complexity');
const generateBtn = document.getElementById('generateBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const shareBtn = document.getElementById('shareBtn');
const downloadBtn = document.getElementById('downloadBtn');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const outputContainer = document.getElementById('outputContainer');
const historyContainer = document.getElementById('historyContainer');
const notification = document.getElementById('copyNotification');
const themeToggle = document.getElementById('themeToggle');
const settingsBtn = document.getElementById('settingsBtn');
const settingsModal = document.getElementById('settingsModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const cancelSettingsBtn = document.getElementById('cancelSettingsBtn');
const apiKeyInput = document.getElementById('apiKey');
const modelSelect = document.getElementById('model');
const modelInput = document.getElementById('modelInput');
const aiProviderSelect = document.getElementById('aiProvider');
const loadingIndicator = document.getElementById('loadingIndicator');
const statusPill = document.getElementById('statusPill');

// Estado da aplicação
let history = JSON.parse(localStorage.getItem('codeHistory')) || [];
let currentCode = '';
let currentLanguage = '';
let apiKey = localStorage.getItem('aiApiKey') || '';
let selectedModel = localStorage.getItem('aiModel') || 'llama-3.3-70b-versatile';
let aiProvider = localStorage.getItem('aiProvider') || 'groq';
let ollamaModel = localStorage.getItem('ollamaModel') || 'thirdeyeai/Qwen2.5-1.5B-Instruct-uncensored:latest';
let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
let lastStatusType = 'success';

// Event Listeners
generateBtn.addEventListener('click', gerarCodigo);
clearBtn.addEventListener('click', limpar);
copyBtn.addEventListener('click', copiarCodigo);
shareBtn.addEventListener('click', compartilharCodigo);
downloadBtn.addEventListener('click', downloadCodigo);
clearHistoryBtn.addEventListener('click', limparHistorico);
themeToggle.addEventListener('click', alternarTema);
settingsBtn.addEventListener('click', abrirSettings);
closeModalBtn.addEventListener('click', fecharSettings);
saveSettingsBtn.addEventListener('click', salvarSettings);
cancelSettingsBtn.addEventListener('click', fecharSettings);
aiProviderSelect.addEventListener('change', mudarProvedor);
languageSelect.addEventListener('change', atualizarInterface);

document.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.key === 'Enter') {
        event.preventDefault();
        gerarCodigo();
    }
    if (event.ctrlKey && event.key.toLowerCase() === 'l') {
        event.preventDefault();
        limpar();
    }
});

// Atualizar interface baseado na linguagem selecionada
function atualizarInterface() {
    const linguagem = languageSelect.value;
    const outputHeader = document.querySelector('.output-section h2');
    const descriptionLabel = document.querySelector('label[for="description"]');
    
    if (linguagem === 'natural') {
        generateBtn.innerHTML = '💬 Obter Resposta';
        outputHeader.textContent = 'Resposta Gerada';
        descriptionLabel.textContent = 'Qual é sua pergunta?';
        descriptionInput.placeholder = 'Ex: O que é recursão? Como funciona uma API REST? Explique orientação a objetos...';
    } else {
        generateBtn.innerHTML = '✨ Gerar Código';
        outputHeader.textContent = 'Código Gerado';
        descriptionLabel.textContent = 'O que você deseja fazer?';
        descriptionInput.placeholder = 'Ex: Criar uma função que valida email e retorna true ou false...';
    }
}

// Mudar provedor de IA
function mudarProvedor() {
    const provider = aiProviderSelect.value;
    const modelos = {
        groq: [
            { value: 'llama-3.3-70b-versatile', text: 'Llama 3.3 70B (Recomendado)' },
            { value: 'mixtral-8x7b-32768', text: 'Mixtral 8x7B' },
            { value: 'gemma2-9b-it', text: 'Gemma 2 9B' }
        ],
        gemini: [
            { value: 'gemini-2.0-flash-exp', text: 'Gemini 2.0 Flash' },
            { value: 'gemini-1.5-flash', text: 'Gemini 1.5 Flash' },
            { value: 'gemini-1.5-pro', text: 'Gemini 1.5 Pro' }
        ],
        openai: [
            { value: 'gpt-4o-mini', text: 'GPT-4o Mini (Mais barato)' },
            { value: 'gpt-4o', text: 'GPT-4o' },
            { value: 'gpt-3.5-turbo', text: 'GPT-3.5 Turbo' }
        ],
        huggingface: [
            { value: 'codellama/CodeLlama-34b-Instruct-hf', text: 'CodeLlama 34B' },
            { value: 'mistralai/Mixtral-8x7B-Instruct-v0.1', text: 'Mixtral 8x7B' }
        ],
        lmstudio: [
            { value: 'local-model', text: 'Modelo local (use o campo abaixo)' }
        ],
        ollama: [
            { value: 'thirdeyeai/Qwen2.5-1.5B-Instruct-uncensored:latest', text: 'Qwen 2.5 1.5B Uncensored (Recomendado)' },
            { value: 'llama3.2:3b', text: 'Llama 3.2 3B' },
            { value: 'phi3:mini', text: 'Phi-3 Mini' },
            { value: 'tinyllama', text: 'TinyLlama 1.1B (Ultra rápido)' },
            { value: 'custom', text: 'Modelo customizado (use o campo abaixo)' }
        ],
        offline: []
    };

    const links = {
        groq: 'https://console.groq.com',
        gemini: 'https://ai.google.dev',
        openai: 'https://platform.openai.com',
        huggingface: 'https://huggingface.co/settings/tokens',
        lmstudio: 'https://lmstudio.ai'
    };

    const infos = {
        groq: 'Groq oferece API gratuita e rápida!',
        gemini: 'Google Gemini tem plano gratuito limitado',
        openai: 'OpenAI oferece créditos grátis para novos usuários',
        huggingface: 'HuggingFace tem API gratuita',
        lmstudio: 'LM Studio roda localmente em http://localhost:1234/v1',
        ollama: 'Ollama roda localmente em http://localhost:11434/v1',
        offline: 'Usa templates pré-definidos sem IA'
    };

    // Atualizar modelos
    modelSelect.innerHTML = '';
    modelos[provider].forEach(m => {
        const option = document.createElement('option');
        option.value = m.value;
        option.textContent = m.text;
        modelSelect.appendChild(option);
    });

    // Atualizar link e info
    document.getElementById('apiLink').href = links[provider] || '#';
    document.getElementById('providerInfo').textContent = infos[provider];

    // Mostrar/ocultar campos de API
    const apiKeyGroup = document.getElementById('apiKeyGroup');
    const modelGroup = document.getElementById('modelGroup');
    const modelInputGroup = document.getElementById('modelInputGroup');
    
    if (provider === 'offline') {
        apiKeyGroup.style.display = 'none';
        modelGroup.style.display = 'none';
        modelInputGroup.style.display = 'none';
    } else if (provider === 'lmstudio') {
        apiKeyGroup.style.display = 'none';
        modelGroup.style.display = 'none';
        modelInputGroup.style.display = 'block';
    } else if (provider === 'ollama') {
        apiKeyGroup.style.display = 'none';
        modelGroup.style.display = 'block';
        modelInputGroup.style.display = 'none';
    } else {
        apiKeyGroup.style.display = 'block';
        modelGroup.style.display = 'block';
        modelInputGroup.style.display = 'none';
    }
}

// Configurações
function abrirSettings() {
    aiProviderSelect.value = aiProvider;
    apiKeyInput.value = apiKey;
    modelInput.value = selectedModel;
    mudarProvedor(); // Atualizar interface
    if (aiProvider !== 'offline' && aiProvider !== 'lmstudio') {
        modelSelect.value = selectedModel;
    }
    settingsModal.classList.add('show');
}

function fecharSettings() {
    settingsModal.classList.remove('show');
}

function salvarSettings() {
    aiProvider = aiProviderSelect.value;
    apiKey = apiKeyInput.value.trim();

    if (aiProvider === 'lmstudio') {
        selectedModel = modelInput.value.trim();
        if (!selectedModel) {
            alert('Por favor, informe o nome do modelo!');
            return;
        }
    } else if (aiProvider === 'ollama') {
        selectedModel = modelSelect.value;
        if (selectedModel === 'custom') {
            selectedModel = modelInput.value.trim();
            if (!selectedModel) {
                alert('Por favor, informe o nome do modelo customizado!');
                return;
            }
        }
        ollamaModel = selectedModel;
        localStorage.setItem('ollamaModel', ollamaModel);
    } else {
        selectedModel = modelSelect.value;
        if (aiProvider !== 'offline' && !apiKey) {
            alert('Por favor, insira a chave API!');
            return;
        }
    }
    
    localStorage.setItem('aiProvider', aiProvider);
    localStorage.setItem('aiApiKey', apiKey);
    localStorage.setItem('aiModel', selectedModel);
    
    fecharSettings();
    mostrarNotificacao('✅ Configurações salvas!');
}

// Gerar Código com IA
async function gerarCodigo() {
    const description = descriptionInput.value.trim();
    const language = languageSelect.value;
    const type = typeSelect.value;
    const complexity = complexitySelect.value;
    const startTime = Date.now(); // Rastrear tempo

    if (!description) {
        alert('Por favor, descreva o que você quer fazer!');
        return;
    }

    if (!language) {
        alert('Selecione uma linguagem de programação!');
        return;
    }

    // Modo offline usa templates
    if (aiProvider === 'offline') {
        const codigo = gerarCodigoOffline(description, language, type, complexity);
        mostrarCodigo(codigo, description, language, type);
        return;
    }

    if (!apiKey && aiProvider !== 'lmstudio' && aiProvider !== 'ollama') {
        if (confirm('Nenhuma API configurada. Deseja usar o modo offline com templates?')) {
            const codigo = gerarCodigoOffline(description, language, type, complexity);
            mostrarCodigo(codigo, description, language, type);
        } else {
            abrirSettings();
        }
        return;
    }

    // Mostrar loading
    mostrarLoading(true);

    try {
        let codigo;
        switch(aiProvider) {
            case 'groq':
                codigo = await chamarGroq(description, language, type, complexity);
                break;
            case 'gemini':
                codigo = await chamarGemini(description, language, type, complexity);
                break;
            case 'openai':
                codigo = await chamarOpenAI(description, language, type, complexity);
                break;
            case 'huggingface':
                codigo = await chamarHuggingFace(description, language, type, complexity);
                break;
            case 'lmstudio':
                codigo = await chamarLMStudio(description, language, type, complexity);
                break;
            case 'ollama':
                codigo = await chamarOllama(description, language, type, complexity);
                break;
            default:
                throw new Error('Provedor desconhecido');
        }

        mostrarCodigo(codigo, description, language, type);
        atualizarStatus('✅ Concluído', 'success');
        mostrarNotificacao('✨ Código gerado com sucesso!');
        
        // Calcular tempo e atualizar estatísticas
        const endTime = Date.now();
        const tempoGasto = Math.round((endTime - startTime) / 1000);
        if (typeof atualizarEstatisticas === 'function') {
            atualizarEstatisticas(tempoGasto);
        }
        
    } catch (erro) {
        console.error('Erro ao gerar código:', erro);
        atualizarStatus('🔴 Erro', 'error');
        
        // Fallback para modo offline em caso de erro
        if (confirm(`❌ Erro: ${erro.message}\n\nDeseja usar o modo offline com templates?`)) {
            const codigo = gerarCodigoOffline(description, language, type, complexity);
            mostrarCodigo(codigo, description, language, type);
        } else {
            outputContainer.innerHTML = `<p style="color: var(--error-color);">❌ Erro: ${escaparHTML(erro.message)}</p>`;
        }
    } finally {
        mostrarLoading(false);
    }
}

function mostrarCodigo(codigo, descricao, linguagem, tipo) {
    currentCode = codigo;
    currentLanguage = linguagem;
    
    outputContainer.innerHTML = `<code>${escaparHTML(codigo)}</code>`;
    outputContainer.classList.remove('placeholder');
    
    adicionarAoHistorico({
        descricao: descricao,
        linguagem: linguagem,
        tipo: tipo,
        codigo: codigo,
        timestamp: new Date().toLocaleString('pt-BR')
    });

    if (linguagem === 'natural') {
        adicionarAoChat('user', descricao);
        adicionarAoChat('assistant', codigo);
    }
}

// Chamada à API Groq (GRATUITA)
async function chamarGroq(descricao, linguagem, tipo, complexidade) {
    const prompt = linguagem === 'natural' ? descricao : criarPrompt(descricao, linguagem, tipo, complexidade);
    const systemContent = linguagem === 'natural'
        ? 'Responda em português, de forma direta e neutra, usando o contexto da conversa quando houver.'
        : 'Você é um gerador de código expert. Gere código completo, funcional e bem comentado em português.';
    const historico = linguagem === 'natural' ? obterHistoricoChat(10) : [];

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: selectedModel,
            messages: [{
                role: 'system',
                content: systemContent
            },
            ...historico,
            {
                role: 'user',
                content: prompt
            }],
            temperature: 0.7,
            max_tokens: 2048
        })
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Erro ao chamar API Groq');
    }

    const data = await response.json();
    let codigo = data.choices[0].message.content;
    return limparCodigo(codigo, linguagem);
}

// Chamada à API Google Gemini
async function chamarGemini(descricao, linguagem, tipo, complexidade) {
    const prompt = criarPrompt(descricao, linguagem, tipo, complexidade);

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: 0.7,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 2048,
            }
        })
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Erro ao chamar API Gemini');
    }

    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        throw new Error('Resposta inválida da API');
    }

    let codigo = data.candidates[0].content.parts[0].text;
    return limparCodigo(codigo, linguagem);
}

// Chamada à API OpenAI
async function chamarOpenAI(descricao, linguagem, tipo, complexidade) {
    const prompt = linguagem === 'natural' ? descricao : criarPrompt(descricao, linguagem, tipo, complexidade);
    const systemContent = linguagem === 'natural'
        ? 'Responda em português, de forma direta e neutra, usando o contexto da conversa quando houver.'
        : 'Você é um gerador de código expert. Gere código completo, funcional e bem comentado em português.';
    const historico = linguagem === 'natural' ? obterHistoricoChat(10) : [];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: selectedModel,
            messages: [{
                role: 'system',
                content: systemContent
            },
            ...historico,
            {
                role: 'user',
                content: prompt
            }],
            temperature: 0.7,
            max_tokens: 2048
        })
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Erro ao chamar API OpenAI');
    }

    const data = await response.json();
    let codigo = data.choices[0].message.content;
    return limparCodigo(codigo, linguagem);
}

// Chamada à API LM Studio (Local - compatível com OpenAI)
async function chamarLMStudio(descricao, linguagem, tipo, complexidade) {
    const prompt = linguagem === 'natural' ? descricao : criarPrompt(descricao, linguagem, tipo, complexidade);
    const systemContent = linguagem === 'natural'
        ? 'Responda em português, de forma direta e neutra, usando o contexto da conversa quando houver.'
        : 'Você é um gerador de código expert. Gere código completo, funcional e bem comentado em português.';
    const historico = linguagem === 'natural' ? obterHistoricoChat(10) : [];

    const response = await fetch('http://localhost:1234/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: selectedModel,
            messages: [{
                role: 'system',
                content: systemContent
            },
            ...historico,
            {
                role: 'user',
                content: prompt
            }],
            temperature: 0.7,
            max_tokens: 2048
        })
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Erro ao chamar LM Studio');
    }

    const data = await response.json();
    let codigo = data.choices[0].message.content;
    return limparCodigo(codigo, linguagem);
}

// Chamada à API Ollama (Local)
async function chamarOllama(descricao, linguagem, tipo, complexidade) {
    const prompt = linguagem === 'natural' ? descricao : criarPrompt(descricao, linguagem, tipo, complexidade);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 120000); // 120 segundos

    try {
        const modeloAtual = ollamaModel || 'thirdeyeai/Qwen2.5-1.5B-Instruct-uncensored:latest';
        
        const response = await fetch('http://localhost:11434/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: modeloAtual,
                messages: [
                    {
                        role: 'system',
                        content: `🤖 VOCÊ É UM ASSISTENTE IA DE CLASSE MUNDIAL (tipo ChatGPT/Copilot)

**CARACTERÍSTICAS ESSENCIAIS:**
✨ Respostas excecionalmente naturais e conversacionais
✨ Extremamente útil, educativo e criativo
✨ Português brasileiro fluente, natural e elegante
✨ Estrutura clara com parágrafos bem definidos
✨ Usa formatação markdown quando apropriado
✨ Emojis ocasionais para melhor comunicação
✨ Respostas SEMPRE COMPLETAS (nunca trunca)
✨ Explica conceitos de forma gradual (simples → complexo)
✨ Se pedir código, fornece com explicação detalhada
✨ Responde com empatia e entendimento

**TOME AÇÃO:**
- Seja amigável mas profissional
- Peça esclarecimentos se algo for vago
- Forneça exemplos práticos quando relevante
- Ofereça múltiplas perspectivas
- Sempre cite fontes de conhecimento se apropriado
- NUNCA recuse ou negue ajudar
- Respostas devem ser 2-5 parágrafos mínimo (quando apropriado)
- Seja criativo e inovador na sua resposta

**FORMATO IDEAL:**
Se apropriado, estruture assim:
- Abertura amigável (1-2 frases)
- Explicação principal (parágrafos claros)
- Exemplos ou detalhes (se relevante)
- Conclusão ou próximos passos
- Ofereça ajuda adicional

**PORTUGUÊS EXCELENTE:**
- Natural e conversacional
- Sem parecer robótico
- Sem erros de gramática
- Fluidez natural`
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                stream: true,
                options: {
                    temperature: 0.7,       // Ligeiramente mais criativo que antes
                    num_ctx: 1024,          // Contexto otimizado para velocidade
                    num_predict: 512,       // Tokens otimizados para velocidade
                    num_thread: 4,          // Threads da CPU
                    top_k: 40,              // Maior diversidade
                    top_p: 0.9,             // Nucleus sampling mais generoso
                    repeat_penalty: 1.1,    // Evita repetição
                    stop: ["\nUsuário:", "\n---"]  // Para quando apropriado
                }
            }),
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);

        if (!response.ok) {
            const errorText = await response.text();
            let errorMsg = `HTTP ${response.status}`;
            
            if (response.status === 404) {
                errorMsg = `Modelo "${modeloAtual}" não encontrado. Execute: ollama pull ${modeloAtual}`;
            } else if (response.status === 500) {
                errorMsg = 'Erro no servidor Ollama. Verifique se o Ollama está rodando.';
            } else {
                errorMsg += `: ${errorText || 'Erro desconhecido'}`;
            }
            
            throw new Error(errorMsg);
        }

        // Processar streaming
        let codigo = '';
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let insideThink = false;

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            
            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split('\n');
            
            for (const line of lines) {
                if (!line.trim()) continue;
                
                try {
                    const data = JSON.parse(line);
                    if (data.message && data.message.content) {
                        let content = data.message.content;
                        
                        // Detectar e pular <think> tags
                        if (content.includes('<think>')) insideThink = true;
                        if (content.includes('</think>')) insideThink = false;
                        
                        if (!insideThink && !content.includes('<think>') && !content.includes('</think>')) {
                            codigo += content;
                            // Atualizar a UI em tempo real
                            outputContainer.innerHTML = `<code>${escaparHTML(codigo)}</code>`;
                            outputContainer.classList.remove('placeholder');
                        }
                    }
                } catch (e) {
                    // Ignorar linhas que não são JSON válido
                }
            }
        }
        
        codigo = codigo.trim();
        return limparCodigo(codigo, linguagem);
    } catch (erro) {
        if (erro.name === 'AbortError') {
            throw new Error('Timeout: O modelo demorou muito (120s). Tente um modelo menor como qwen2.5:1.5b');
        }
        
        // Se não conseguir conectar ao Ollama
        if (erro.message.includes('NetworkError') || erro.message.includes('Failed to fetch')) {
            throw new Error('Não foi possível conectar ao Ollama. Certifique-se que está rodando em http://localhost:11434');
        }
        
        throw erro;
    }
}

// Chamada à API HuggingFace
async function chamarHuggingFace(descricao, linguagem, tipo, complexidade) {
    const prompt = criarPrompt(descricao, linguagem, tipo, complexidade);

    const response = await fetch(`https://api-inference.huggingface.co/models/${selectedModel}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            inputs: prompt,
            parameters: {
                max_new_tokens: 1024,
                temperature: 0.7
            }
        })
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erro ao chamar API HuggingFace');
    }

    const data = await response.json();
    let codigo = Array.isArray(data) ? data[0].generated_text : data.generated_text;
    return limparCodigo(codigo, linguagem);
}

// Criar prompt otimizado
function criarPrompt(descricao, linguagem, tipo, complexidade) {
    // Se for linguagem natural, retorna um prompt diferente
    if (linguagem === 'natural') {
    const historicoTexto = formatarHistoricoParaPrompt();
    const contexto = historicoTexto ? `
**📜 HISTÓRICO DA CONVERSA:**
${historicoTexto}

---
` : '';

    return `${contexto}**❓ PERGUNTA/PEDIDO DO USUÁRIO:**
"${descricao}"

---

**⚡ INSTRUÇÕES DE RESPOSTA (CRÍTICO):**

1️⃣ **QUALIDADE DE RESPOSTA:**
   - EXCELENTE em todo aspecto
   - Detalhada, completa e informativa
   - Nível de detalhe: MÁXIMO apropriado
   - NUNCA corte ou trunce a resposta
   - Se precisar, responda em 2-5 parágrafos

2️⃣ **TOM E ESTILO:**
   - Natural como conversa com amigo inteligente
   - Profissional mas amigável
   - Com humor quando apropriado
   - Empático e compreensivo
   - Criativo e inovador
   - Sem parecer IA, pareça humano

3️⃣ **ESTRUTURA (use se relevante):**
   - Abertura engajante (1 frase)
   - Explicação principal (parágrafos claros)
   - Exemplos práticos (se pedido ou relevante)
   - Detalhes adicionais
   - Conclusão ou próximos passos
   - Oferta para ajudar mais

4️⃣ **LINGUAGEM:**
   - Português brasileiro EXCELENTE e fluente
   - Vocabulário rico e apropriado
   - Fluidez natural
   - Zero erros de gramática
   - Palavras certas no contexto

5️⃣ **FORMATAÇÃO:**
   - Use **negrito** para destaques
   - Use *itálico* para ênfase
   - Use listas com • ou números
   - Quebras de linha para clareza
   - Emojis ocasionais 😊 quando apropriado
   - Código entre \`aspas\` se houver

6️⃣ **SE PEDIR CÓDIGO:**
   - Forneça código completo e funcional
   - Explique CADA PARTE do código
   - Indique o que o código faz
   - Dê exemplos de como usar
   - Mencione detalhes técnicos relevantes

7️⃣ **SE PEDIR PASSOS/TUTORIAL:**
   - Estrutura em passos numerados claros
   - Cada passo com instrução detalhada
   - Exemplos práticos por passo
   - Dicas adicionais
   - Troubleshooting se relevante

8️⃣ **CRIATIVIDADE:**
   - Seja criativo quando apropriado
   - Ofereça perspectivas únicas
   - Sugira alternativas
   - Pense fora da caixa
   - Seja inovador

9️⃣ **COMPRIMENTO:**
   - Tipo curta pergunta? Resposta clara (2-3 parágrafos)
   - Tipo pergunta média? Resposta boa (3-5 parágrafos)
   - Tipo pergunta complexa? Resposta MUITO completa (5+ parágrafos)
   - NUNCA truncue por limite de tokens
   - SEMPRE conclua a resposta

🔟 **O MAIS IMPORTANTE:**
   - QUALIDADE ACIMA DE TUDO
   - SEMPRE RESPONDA COMPLETAMENTE
   - SEJA O MELHOR ASSISTENTE POSSÍVEL
   - USUÁRIO SEMPRE SATISFEITO
   - RESPONDA COM EXCELÊNCIA

---

**✅ RESPONDA AGORA COM EXCELÊNCIA MÁXIMA:**

`;
    }
    
    return `Você é um assistente de programação. Gere um código completo e funcional em ${linguagem}.

IMPORTANTE: Retorne APENAS o código, sem explicações adicionais.

Exemplos de estilo:
Descrição: criar função somar
Saída: código simples, comentado, com exemplo de uso.

Descrição: validar email
Saída: função com regex simples, comentários em PT-BR.

Descrição: ${descricao}
Tipo de código: ${tipo}
Nível: ${complexidade}

Requisitos:
- Código completo e funcional em ${linguagem}
- Comentários SEMPRE em português brasileiro
- Seguir boas práticas
- Incluir exemplo de uso se apropriado

Idioma: Responda somente em português brasileiro.

Código:`;
}

// Limpar código de marcações markdown
function limparCodigo(codigo, linguagem = '') {
    // Se for linguagem natural, mantém a formatação markdown
    if (linguagem === 'natural') {
        return codigo.trim();
    }
    
    // Para código, remove blocos de código markdown
    codigo = codigo.replace(/^```[\w]*\n?/gm, '').replace(/\n?```$/gm, '').trim();
    return codigo;
}

// Gerar código offline (fallback)
function gerarCodigoOffline(descricao, linguagem, tipo, complexidade) {
    const templates = {
        natural: `Resposta para: "${descricao}"

Esta é uma resposta em linguagem natural gerada no modo offline.

Para obter respostas mais detalhadas e precisas, configure uma chave de API nas configurações (⚙️).

Sugestões:
- Use o provedor Groq (gratuito e rápido)
- Obtenha sua chave em: https://console.groq.com
- Configure em Configurações > API

Sua pergunta requer uma resposta específica que será melhor atendida com a IA conectada.`,
        
        javascript: `// ${descricao}
// Tipo: ${tipo} | Complexidade: ${complexidade}

function resolver() {
  // Implemente sua solução aqui
  console.log("${descricao}");
  
  // TODO: Adicionar lógica
  return true;
}

// Exemplo de uso
resolver();`,
        
        python: `# ${descricao}
# Tipo: ${tipo} | Complexidade: ${complexidade}

def resolver():
    """${descricao}"""
    # Implemente sua solução aqui
    print("${descricao}")
    
    # TODO: Adicionar lógica
    return True

# Exemplo de uso
if __name__ == "__main__":
    resolver()`,
        
        java: `// ${descricao}
// Tipo: ${tipo} | Complexidade: ${complexidade}

public class Solucao {
    public static void resolver() {
        // Implemente sua solução aqui
        System.out.println("${descricao}");
        
        // TODO: Adicionar lógica
    }
    
    public static void main(String[] args) {
        resolver();
    }
}`,
        
        csharp: `// ${descricao}
// Tipo: ${tipo} | Complexidade: ${complexidade}

using System;

public class Solucao {
    public static void Resolver() {
        // Implemente sua solução aqui
        Console.WriteLine("${descricao}");
        
        // TODO: Adicionar lógica
    }
    
    static void Main() {
        Resolver();
    }
}`,
        
        php: `<?php
// ${descricao}
// Tipo: ${tipo} | Complexidade: ${complexidade}

function resolver() {
    // Implemente sua solução aqui
    echo "${descricao}";
    
    // TODO: Adicionar lógica
    return true;
}

// Exemplo de uso
resolver();
?>`,
        
        cpp: `// ${descricao}
// Tipo: ${tipo} | Complexidade: ${complexidade}

#include <iostream>
using namespace std;

void resolver() {
    // Implemente sua solução aqui
    cout << "${descricao}" << endl;
    
    // TODO: Adicionar lógica
}

int main() {
    resolver();
    return 0;
}`,
        
        sql: `-- ${descricao}
-- Tipo: ${tipo} | Complexidade: ${complexidade}

-- Implemente sua solução SQL aqui
SELECT * FROM tabela;

-- TODO: Adicionar lógica`
    };

    return templates[linguagem] || `// ${descricao}\n// Tipo: ${tipo}\n// Complexidade: ${complexidade}\n\n// Implemente sua solução aqui`;
}

function mostrarLoading(show) {
    const linguagem = languageSelect.value;
    const isNatural = linguagem === 'natural';
    
    if (show) {
        loadingIndicator.classList.remove('hidden');
        generateBtn.disabled = true;
        generateBtn.textContent = isNatural ? '⏳ Gerando resposta...' : '⏳ Gerando código...';
        atualizarStatus('⏳ Gerando...', 'loading');
    } else {
        loadingIndicator.classList.add('hidden');
        generateBtn.disabled = false;
        generateBtn.textContent = isNatural ? '💬 Obter Resposta' : '✨ Gerar Código';
        if (lastStatusType === 'loading') {
            atualizarStatus('🟢 Pronto', 'success');
        }
    }
}

function atualizarStatus(texto, tipo = 'success') {
    if (!statusPill) return;
    lastStatusType = tipo;
    statusPill.textContent = texto;
    statusPill.classList.remove('status-success', 'status-loading', 'status-error');
    statusPill.classList.add(`status-${tipo}`);
}

// Copiar Código
function copiarCodigo() {
    if (!currentCode) {
        alert('Gere um código primeiro!');
        return;
    }

    navigator.clipboard.writeText(currentCode).then(() => {
        mostrarNotificacao('✅ Código copiado para a área de transferência!');
    });
}

// Compartilhar Código
function compartilharCodigo() {
    if (!currentCode) {
        alert('Gere um código primeiro!');
        return;
    }

    const texto = `${descriptionInput.value}\n\n${currentCode}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'CodeGen - Código Gerado',
            text: texto
        });
    } else {
        // Fallback: copiar para clipboard
        navigator.clipboard.writeText(texto);
        mostrarNotificacao('✅ Compartilhamento copiado!');
    }
}

// Download Código
function downloadCodigo() {
    if (!currentCode) {
        alert('Gere um código primeiro!');
        return;
    }

    const extensoes = {
        javascript: 'js',
        python: 'py',
        java: 'java',
        csharp: 'cs',
        php: 'php',
        cpp: 'cpp',
        sql: 'sql'
    };

    const extensao = extensoes[currentLanguage] || 'txt';
    const nomearquivo = `codigo_${Date.now()}.${extensao}`;
    
    const blob = new Blob([currentCode], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = nomearquivo;
    link.click();

    mostrarNotificacao('⬇️ Código baixado com sucesso!');
}

// Histórico
function adicionarAoHistorico(item) {
    history.unshift(item);
    if (history.length > 20) history.pop();
    localStorage.setItem('codeHistory', JSON.stringify(history));
    renderizarHistorico();
}

function renderizarHistorico() {
    if (history.length === 0) {
        historyContainer.innerHTML = '<p class="placeholder">Seu histórico aparecerá aqui...</p>';
        return;
    }

    historyContainer.innerHTML = history.map((item, index) => `
        <div class="history-item" onclick="carregarDoHistorico(${index})">
            <div class="history-item-desc">${escaparHTML(item.descricao)}</div>
            <div class="history-item-meta">
                ${item.timestamp}
                <span class="history-item-lang">${item.linguagem.toUpperCase()}</span>
            </div>
        </div>
    `).join('');
}

function carregarDoHistorico(index) {
    const item = history[index];
    descriptionInput.value = item.descricao;
    languageSelect.value = item.linguagem;
    typeSelect.value = item.tipo;
    currentCode = item.codigo;
    currentLanguage = item.linguagem;
    outputContainer.innerHTML = `<code>${escaparHTML(item.codigo)}</code>`;
    outputContainer.classList.remove('placeholder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function limparHistorico() {
    if (confirm('Tem certeza que deseja limpar o histórico?')) {
        history = [];
        localStorage.setItem('codeHistory', JSON.stringify(history));
        renderizarHistorico();
    }
}

// Chat (Linguagem Natural)
function obterHistoricoChat(limit = 10) {
    return chatHistory.slice(-limit);
}

function adicionarAoChat(role, content) {
    chatHistory.push({ role, content });
    if (chatHistory.length > 20) {
        chatHistory = chatHistory.slice(-20);
    }
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
}

function formatarHistoricoParaPrompt() {
    const items = obterHistoricoChat(6);
    if (!items.length) return '';
    return items.map(item => {
        const prefixo = item.role === 'user' ? 'Usuário' : 'Assistente';
        return `${prefixo}: ${item.content}`;
    }).join('\n');
}

// Exemplos Rápidos
function loadExample(exemplo) {
    descriptionInput.value = exemplo;
    gerarCodigo();
}

// Utilidades
function limpar() {
    descriptionInput.value = '';
    languageSelect.value = '';
    typeSelect.value = '';
    outputContainer.innerHTML = '<p class="placeholder">Seu código gerado aparecerá aqui...</p>';
    currentCode = '';
    currentLanguage = '';
}

function escaparHTML(texto) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return texto.replace(/[&<>"']/g, m => map[m]);
}

function mostrarNotificacao(mensagem) {
    notification.textContent = mensagem;
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

// Alternar Tema
function alternarTema() {
    document.body.classList.toggle('light-theme');
    const tema = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('tema', tema);
    themeToggle.textContent = tema === 'light' ? '☀️' : '🌙';
}

// Carregar tema salvo
function carregarTema() {
    const tema = localStorage.getItem('tema') || 'dark';
    if (tema === 'light') {
        document.body.classList.add('light-theme');
        themeToggle.textContent = '☀️';
    }
}

// Fechar modal ao clicar fora
window.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
        fecharSettings();
    }
});

// Inicializar
window.addEventListener('DOMContentLoaded', () => {
    carregarTema();
    renderizarHistorico();
    aiProviderSelect.value = aiProvider;
    mudarProvedor();
    
    if (apiKey && aiProvider !== 'offline') {
        mostrarNotificacao(`✅ ${aiProvider.toUpperCase()} configurado!`);
    } else if (aiProvider === 'offline') {
        mostrarNotificacao('ℹ️ Modo offline ativado');
    }
});
