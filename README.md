# 🚀 CodeGen Pro - Gerador Inteligente de Código com IA

Uma aplicação web moderna e profissional para gerar código automaticamente usando inteligência artificial. Suporta múltiplos provedores de IA e linguagens de programação.

## ✨ Características Principais

### 🎯 Funcionalidades de Código
- ✅ Gera código em **8+ linguagens** (JavaScript, Python, Java, C#, PHP, C++, SQL, etc)
- ✅ Streaming em tempo real - veja o código sendo gerado token por token
- ✅ Syntax highlighting automático com Highlight.js
- ✅ Suporte para Linguagem Natural (responda perguntas em português)
- ✅ Detecção e remoção automática de `<think>` tags

### 🌟 Interface Premium
- ✅ Landing page profissional com animações
- ✅ Tema escuro (dark) e claro (light) adaptável
- ✅ Gradientes e sombras sofisticadas
- ✅ Animações suaves e transições elegantes
- ✅ Layout responsivo (mobile, tablet, desktop)

### 💾 Gerenciamento de Código
- ✅ **Histórico** - Salva últimos 20 códigos gerados
- ✅ **Favoritos** - Marque códigos favoritos para acesso rápido
- ✅ **Busca** - Pesquise no histórico por descrição
- ✅ **Exemplos Rápidos** - Botões para tarefas comuns
- ✅ **Download** - Baixe o código em arquivo
- ✅ **Compartilhamento** - Compartilhe código facilmente

### 📊 Análise e Estatísticas
- ✅ Total de códigos gerados
- ✅ Tempo médio de geração
- ✅ Favoritos salvos
- ✅ Linguagens mais usadas

### 🔌 Provedores de IA Suportados
1. **Groq** (RECOMENDADO) - API rápida e gratuita
2. **Google Gemini** - Suporte a múltiplos modelos
3. **OpenAI** - ChatGPT 3.5/4/4o
4. **HuggingFace** - Modelos de código aberto
5. **LM Studio** - Executar modelos localmente
6. **Ollama** - Modelos locais otimizados
7. **Modo Offline** - Templates pré-definidos

### ⚡ Otimizações de Performance
- Streaming para resposta instantânea
- Parâmetros otimizados (num_ctx: 768, num_predict: 256)
- Temperatura reduzida para código de qualidade
- Suporte a CPU e GPU

## 🎨 Design & UX

### Temas
- **Dark Mode** (padrão) - Tema escuro para conforto visual
- **Light Mode** - Tema claro para ambiente bem iluminado

### Animações
- Fade in/out de elementos
- Slide in para modais
- Float para logo
- Pop in para conteúdo
- Pulse para status pills

### Componentes
- Status pills (Pronto, Carregando, Erro)
- Loading spinners animados
- Toast notifications elegantes
- Modal windows com backdrop
- Grid responsivo automático

## 🛠️ Como Usar

### 1️⃣ Primeira Vez?
1. Abra `index.html` no navegador
2. Clique em "Começar Agora" na landing page
3. Configure um provedor de IA nas configurações (⚙️)
4. Obtenha uma chave API (gratuita)

### 2️⃣ Gerar Código
1. Descreva o que deseja fazer
2. Selecione a linguagem de programação
3. (Opcional) Defina tipo e complexidade
4. Clique em "Gerar Código" ou **Ctrl+Enter**

### 3️⃣ Atalhos de Teclado
- **Ctrl + Enter** - Gerar código
- **Ctrl + L** - Limpar formulário

### 4️⃣ Gerenciar Código
- **Copiar** - Copia para área de transferência
- **Compartilhar** - Compartilha via API nativa
- **Download** - Baixa arquivo
- **Favoritos** - Salva para uso futuro
- **Histórico** - Acesse últimas gerações

## 🔧 Configuração

### Groq (Recomendado)
```
1. Ir a https://console.groq.com
2. Criar conta gratuita
3. Gerar API Key
4. Colar em Configurações > Chave API
```

### Ollama (Local)
```
1. Baixar Ollama em https://ollama.ai
2. Executar no terminal:
   ollama pull thirdeyeai/Qwen2.5-1.5B-Instruct-uncensored:latest
3. Iniciar Ollama
4. Configurar em: Configurações > Ollama
```

### Google Gemini
```
1. Ir a https://ai.google.dev
2. Criar projeto no Google Cloud
3. Gerar API Key
4. Colar em Configurações
```

## 📁 Estrutura de Arquivos

```
gerador-de-codigos/
├── index.html          # HTML principal com landing page
├── script.js           # Lógica principal da aplicação
├── extras.js           # Funcionalidades adicionais (favoritos, stats, etc)
├── styles.css          # Estilos premium e animações
├── favicon.svg         # Ícone do aplicativo
└── README.md           # Este arquivo
```

## 🚀 Recursos Avançados

### Streaming
O código é exibido em tempo real, criando uma experiência mais responsiva. O usuário vê o progresso imediatamente.

### Prompt Engineering
Cada prompting é otimizado para:
- Respostas em português brasileiro
- Código comentado e profissional
- Sem tags de raciocínio interno (`<think>`)
- Estilos específicos por linguagem

### Cache Local
- Histórico salvo no localStorage
- Favoritos persistidos
- Estatísticas acumuladas
- Tema preferido do usuário

### Tratamento de Erros
- Fallback para modo offline
- Mensagens de erro claras
- Sugestões de resolução
- Timeout configurável (120s)

## 🎯 Próximas Melhorias

- [ ] Export para ZIP com múltiplos arquivos
- [ ] Integração com GitHub Gist
- [ ] Modo colaborativo (compartilhar em tempo real)
- [ ] Temas customizáveis
- [ ] Atalhos de prompt predefinidos
- [ ] Autosalvar durante edição
- [ ] Integração com VS Code

## 📊 Estatísticas

Rastreie:
- Total de códigos gerados
- Tempo médio de geração
- Códigos favoritos salvos
- Linguagens mais usadas

## 💡 Dicas de Uso

1. **Seja específico** - Quanto mais detalhes, melhor o resultado
2. **Inclua exemplos** - "Validar email tipo: exemplo@teste.com"
3. **Use favoritos** - Salve padrões que funcionam bem
4. **Combine com IA** - Use como base, customize conforme necessário
5. **Teste offline** - Útil quando sem conexão internet

## ⚙️ Configurações Técnicas

### Ollama (se usar localmente)
```bash
# Permitir requisições cross-origin
set OLLAMA_ORIGINS=*

# Iniciar Ollama
ollama serve

# Puxar modelo
ollama pull thirdeyeai/Qwen2.5-1.5B-Instruct-uncensored:latest
```

### Parâmetros Otimizados
- **temperature**: 0.6 (determinístico, menos criativo)
- **num_ctx**: 768 (contexto reduzido para velocidade)
- **num_predict**: 256 (limite de tokens de saída)
- **top_k**: 30 (sampling otimizado)
- **top_p**: 0.85 (nucleus sampling)
- **repeat_penalty**: 1.1 (evita repetição)

## 🌐 Compatibilidade

✅ Chrome, Firefox, Safari, Edge (versões recentes)
✅ Desktop, Tablet, Mobile
✅ Funciona offline com modo templates

## 📝 Licença

Projeto educacional. Sinta-se livre para usar, modificar e distribuir.

## 🤝 Suporte

Encontrou um bug? Tem uma sugestão?
- Verifique o console do navegador (F12)
- Revise as configurações de IA
- Verifique a chave API
- Teste com outro modelo/provedor

## 🎉 Créditos

Desenvolvido com ❤️ usando:
- Vanilla JavaScript (sem dependências externas)
- Highlight.js para syntax highlighting
- Font Awesome para ícones
- CSS3 com animações modernas

---

**Aproveite o CodeGen Pro! 🚀**
