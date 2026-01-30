# 🎨 CodeGen Pro - Guia de Personalizações

## Cores e Temas

### Variáveis CSS (root)

```css
:root {
    /* Cores de Fundo */
    --bg-primary: #0d1117;      /* Fundo principal */
    --bg-secondary: #161b22;    /* Fundo secundário */
    --bg-tertiary: #21262d;     /* Fundo terciário */
    
    /* Texto */
    --text-primary: #e6edf3;    /* Texto principal */
    --text-secondary: #8b949e;  /* Texto secundário */
    
    /* Acentos */
    --accent-color: #58a6ff;    /* Azul principal */
    --accent-hover: #79c0ff;    /* Azul hover */
    --success-color: #3fb950;   /* Verde sucesso */
    --error-color: #f85149;     /* Vermelho erro */
    --warning-color: #d29922;   /* Amarelo aviso */
    
    /* Efeitos */
    --shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.2);
    --shadow-md: 0 12px 30px rgba(0, 0, 0, 0.35);
    --shadow-lg: 0 20px 50px rgba(0, 0, 0, 0.5);
    
    /* Formato */
    --radius-md: 10px;          /* Border radius médio */
    --radius-lg: 14px;          /* Border radius grande */
    --transition: 0.3s ease-in-out;  /* Velocidade de animações */
}
```

### Customizar Cores

**Para mudar cores principais:**

1. Abra `styles.css`
2. Procure por `:root { ... }`
3. Modifique os valores HEX
4. Exemplos:
   - Azul mais forte: `--accent-color: #0969da;`
   - Verde mais claro: `--success-color: #4ade80;`
   - Vermelho mais suave: `--error-color: #f87171;`

**Paleta recomendada (Catppuccin Dark):**
```css
--accent-color: #89b4fa;    /* Blue */
--success-color: #a6e3a1;   /* Green */
--error-color: #f38ba8;     /* Red */
--warning-color: #f9e2af;   /* Yellow */
```

## Animações

### Keyframes Disponíveis

1. **slideInUp** - Desliza para cima com fade
2. **popIn** - Pop explosivo com escala
3. **float** - Flutuação suave (logo)
4. **fadeInUp** - Fade com slide leve
5. **slideDown** - Desliza para baixo
6. **spin** - Rotação (loading)
7. **pulse** - Pulsação (status pill)

### Adicionar Novas Animações

```css
@keyframes nomeAnimacao {
    0% {
        opacity: 0;
        transform: translateX(-20px);
    }
    100% {
        opacity: 1;
        transform: translateX(0);
    }
}

.seu-elemento {
    animation: nomeAnimacao 0.5s ease-in-out;
}
```

## Velocidade de Transições

Mudar em `--transition`:
- **Mais rápido**: `0.1s ease-in-out`
- **Normal**: `0.3s ease-in-out`
- **Mais lento**: `0.5s ease-in-out`

## Sombras (Depth)

```css
--shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.2);     /* Sutil */
--shadow-md: 0 12px 30px rgba(0, 0, 0, 0.35);   /* Médio */
--shadow-lg: 0 20px 50px rgba(0, 0, 0, 0.5);    /* Profundo */
```

Aumentar profundidade:
```css
--shadow-lg: 0 30px 60px rgba(0, 0, 0, 0.8);
```

## Responsive Design

### Breakpoints

```css
/* Tablet e menor */
@media (max-width: 1024px) { }

/* Mobile */
@media (max-width: 768px) { }

/* Mobile pequeno */
@media (max-width: 480px) { }
```

## Prompt Engineering

### Modificar Comportamento da IA

Arquivo: `script.js` → Função `criarPrompt()`

```javascript
const historicoTexto = formatarHistoricoParaPrompt();
const contexto = historicoTexto ? `
Contexto da conversa:
${historicoTexto}
` : '';

return `Responda em português...
${contexto}
Pedido do usuário: ${descricao}
...`;
```

**Exemplos de customizações:**

1. **Mais criativo:**
   ```javascript
   return `Você é um assistente criativo. ${prompt}`;
   ```

2. **Mais formal:**
   ```javascript
   return `Você é um assistente profissional. ${prompt}`;
   ```

3. **Com raciocínio explícito:**
   ```javascript
   return `Primeiro pense no problema, depois responda. ${prompt}`;
   ```

## Parâmetros de Modelo (Ollama)

No arquivo `script.js`, função `chamarOllama()`:

```javascript
options: {
    temperature: 0.6,       // 0-2: 0=determinístico, 2=aleatório
    num_ctx: 768,          // Tamanho do contexto (tokens)
    num_predict: 256,      // Máximo de tokens de saída
    num_thread: 4,         // Threads da CPU
    top_k: 30,             // Diversidade de amostragem
    top_p: 0.85,           // Nucleus sampling
    repeat_penalty: 1.1    // Evitar repetição
}
```

### Recomendações:

- **Mais rápido**: `num_ctx: 512, num_predict: 128`
- **Mais longo**: `num_ctx: 2048, num_predict: 512`
- **Mais criativo**: `temperature: 0.8, top_p: 0.95`
- **Mais consistente**: `temperature: 0.3, top_p: 0.8`

## Modificar Landing Page

Arquivo: `index.html`

```html
<!-- Título principal -->
<h1>Seu Novo Título</h1>

<!-- Subtítulo -->
<p class="landing-subtitle">Sua descrição aqui</p>

<!-- Features -->
<div class="feature-item">
    <i class="fas fa-seu-icone"></i>
    <span>Seu feature</span>
</div>
```

## Ícones (Font Awesome)

Trocar ícones no HTML:

```html
<!-- Exemplos -->
<i class="fas fa-rocket"></i>      <!-- Foguete -->
<i class="fas fa-code"></i>        <!-- Código -->
<i class="fas fa-heart"></i>       <!-- Coração -->
<i class="fas fa-star"></i>        <!-- Estrela -->
<i class="fas fa-download"></i>    <!-- Download -->
<i class="fas fa-trash"></i>       <!-- Lixo -->
<i class="fas fa-chart-bar"></i>   <!-- Gráfico -->
<i class="fas fa-history"></i>     <!-- Histórico -->
```

[Lista completa: https://fontawesome.com/icons](https://fontawesome.com/icons)

## Tipografia

### Fontes

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 
    'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 
    'Helvetica Neue', sans-serif;
```

### Mudar Fonte

```css
body {
    font-family: 'Inter', 'Helvetica Neue', sans-serif;
}

/* Fonte monoespacial para código */
.output-container {
    font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;
}
```

## Dark Mode - Light Mode

### Ativar Light Mode por Padrão

No arquivo `script.js`, função `carregarTema()`:

```javascript
function carregarTema() {
    const tema = localStorage.getItem('tema') || 'light'; // Mude para 'light'
    if (tema === 'light') {
        document.body.classList.add('light-theme');
        themeToggle.textContent = '☀️';
    }
}
```

### Adicionar Novo Tema

Adicione em `styles.css`:

```css
body.high-contrast {
    --bg-primary: #000000;
    --text-primary: #ffffff;
    --accent-color: #ffff00;
    --border-color: #ffffff;
}
```

## Tamanhos e Espaçamentos

### Ajustar Padding/Margin

Arquivo: `styles.css`

```css
.input-section, .output-section {
    padding: 25px;  /* Aumente para mais espaço */
    gap: 20px;      /* Espaço entre itens */
}
```

### Ajustar Tamanho de Fonte

```css
.input-section h2 {
    font-size: 1.5em;  /* 1em = padrão, 1.5em = 50% maior */
}
```

## Performance

### Otimizar Animações

Menos animações = mais rápido

```css
/* Desativar animações */
* {
    animation: none !important;
    transition: none !important;
}

/* Ou ativar apenas em hover */
@media (prefers-reduced-motion: reduce) {
    * {
        animation: none !important;
    }
}
```

### Reduzir Sombras

```css
--shadow-md: 0 4px 8px rgba(0, 0, 0, 0.1);
```

## Syntax Highlighting

Cores em `styles.css`:

```css
.hljs-string { color: #a8e6cf; }     /* Verde */
.hljs-number { color: #ffd3a5; }     /* Laranja */
.hljs-keyword { color: #aa96da; }    /* Roxo */
.hljs-function { color: #fcbad3; }   /* Rosa */
```

Mudar tema Highlight.js:
1. Substitua CDN em `index.html`
2. Opções: atom-one-dark, atom-one-light, github, monokai, etc

## Exemplo Completo de Customização

### Tema Neon

```css
:root {
    --bg-primary: #0a0e27;
    --bg-secondary: #16213e;
    --accent-color: #00ff88;      /* Verde Neon */
    --success-color: #00ff88;
    --error-color: #ff006e;       /* Rosa Neon */
    --warning-color: #ffbe0b;     /* Amarelo Neon */
}

body {
    background: radial-gradient(circle at 50% 50%, 
        rgba(0, 255, 136, 0.1), transparent),
        var(--bg-primary);
    text-shadow: 0 0 10px rgba(0, 255, 136, 0.3);
}
```

## Dicas Finais

1. **Sempre fazer backup** antes de alterar `styles.css`
2. **Testar em navegadores diferentes** (Chrome, Firefox, Safari)
3. **Usar DevTools** para visualizar mudanças em tempo real (F12)
4. **Manter consistência** nas cores e espaciamentos
5. **Otimizar para mobile** ao fazer mudanças

---

**Happy Customizing! 🎨**
