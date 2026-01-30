// ===== LANDING PAGE =====
function iniciarApp() {
    const landingPage = document.getElementById('landingPage');
    const appContainer = document.getElementById('appContainer');
    
    landingPage.classList.add('hidden');
    appContainer.classList.remove('app-hidden');
    
    // Inicializar app
    carregarTema();
    renderizarHistorico();
    aiProviderSelect.value = aiProvider;
    mudarProvedor();
    atualizarInterface();
    renderizarEstatisticas();
}

// ===== FAVORITOS =====
let favorites = JSON.parse(localStorage.getItem('codeFavorites')) || [];

function adicionarAosFavoritos() {
    if (!currentCode) {
        mostrarNotificacao('❌ Gere um código primeiro!');
        return;
    }
    
    const favorite = {
        id: Date.now(),
        descricao: descriptionInput.value,
        linguagem: languageSelect.value,
        codigo: currentCode,
        timestamp: new Date().toLocaleString('pt-BR')
    };
    
    favorites.unshift(favorite);
    if (favorites.length > 50) favorites.pop();
    localStorage.setItem('codeFavorites', JSON.stringify(favorites));
    
    // Atualizar botão
    const favBtn = document.getElementById('favBtn');
    favBtn.classList.add('active');
    mostrarNotificacao('❤️ Adicionado aos favoritos!');
    
    setTimeout(() => {
        favBtn.classList.remove('active');
    }, 2000);
}

function renderizarFavoritos() {
    const favoritesList = document.getElementById('favoritesList');
    
    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p class="placeholder">Nenhum favorito salvo ainda...</p>';
        return;
    }
    
    favoritesList.innerHTML = favorites.map(fav => `
        <div class="favorite-item" onclick="carregarFavorito(${fav.id})">
            <div class="favorite-item-text">
                <strong>${escaparHTML(fav.descricao.substring(0, 40))}</strong>
                <p style="font-size: 0.8em; color: var(--text-secondary); margin-top: 4px;">${fav.linguagem.toUpperCase()}</p>
            </div>
            <button class="favorite-item-delete" onclick="removerFavorito(${fav.id}, event)">Remover</button>
        </div>
    `).join('');
}

function carregarFavorito(id) {
    const fav = favorites.find(f => f.id === id);
    if (fav) {
        descriptionInput.value = fav.descricao;
        languageSelect.value = fav.linguagem;
        currentCode = fav.codigo;
        currentLanguage = fav.linguagem;
        outputContainer.innerHTML = `<code>${escaparHTML(fav.codigo)}</code>`;
        outputContainer.classList.remove('placeholder');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.getElementById('favoritesModal').classList.remove('show');
    }
}

function removerFavorito(id, event) {
    event.stopPropagation();
    favorites = favorites.filter(f => f.id !== id);
    localStorage.setItem('codeFavorites', JSON.stringify(favorites));
    renderizarFavoritos();
    mostrarNotificacao('❌ Removido dos favoritos');
}

// ===== ESTATÍSTICAS =====
let statistics = JSON.parse(localStorage.getItem('codeStats')) || {
    codesGenerated: 0,
    totalTime: 0,
    languagesUsed: {},
    startDate: new Date().toISOString()
};

function atualizarEstatisticas(tempo) {
    statistics.codesGenerated++;
    statistics.totalTime += tempo;
    statistics.languagesUsed[languageSelect.value] = (statistics.languagesUsed[languageSelect.value] || 0) + 1;
    localStorage.setItem('codeStats', JSON.stringify(statistics));
    renderizarEstatisticas();
}

function renderizarEstatisticas() {
    document.getElementById('statCodesGenerated').textContent = statistics.codesGenerated;
    
    const mediaTemps = statistics.codesGenerated > 0 
        ? Math.round(statistics.totalTime / statistics.codesGenerated) 
        : 0;
    document.getElementById('statTimeAverage').textContent = mediaTemps + 's';
    
    document.getElementById('statFavorites').textContent = favorites.length;
    
    const languagesUsed = Object.keys(statistics.languagesUsed).length;
    document.getElementById('statLanguages').textContent = languagesUsed;
}

// ===== SYNTAX HIGHLIGHTING =====
function aplicarSyntaxHighlighting(codigo, linguagem) {
    if (!linguagem || linguagem === 'natural') {
        return `<code>${escaparHTML(codigo)}</code>`;
    }
    
    const linguagensMap = {
        javascript: 'javascript',
        python: 'python',
        java: 'java',
        csharp: 'csharp',
        php: 'php',
        cpp: 'cpp',
        sql: 'sql'
    };
    
    const hlLang = linguagensMap[linguagem] || 'plaintext';
    
    try {
        const highlighted = hljs.highlight(codigo, { language: hlLang }).value;
        return `<pre><code class="hljs language-${hlLang}">${highlighted}</code></pre>`;
    } catch (e) {
        return `<code>${escaparHTML(codigo)}</code>`;
    }
}

// ===== EXPORTAR ZIP =====
function exportarZip() {
    if (!currentCode) {
        mostrarNotificacao('❌ Gere um código primeiro!');
        return;
    }
    
    // Simular download de ZIP (em produção, usar JSZip)
    const conteudo = `# ${descriptionInput.value}\n\n## Linguagem: ${languageSelect.value.toUpperCase()}\n\n\`\`\`\n${currentCode}\n\`\`\`\n\nGerado em: ${new Date().toLocaleString('pt-BR')}`;
    
    const blob = new Blob([conteudo], { type: 'text/markdown' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `codigo_${Date.now()}.md`;
    link.click();
    
    mostrarNotificacao('📦 Arquivo exportado!');
}

// ===== BUSCA NO HISTÓRICO =====
document.getElementById('historySearch')?.addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    const items = document.querySelectorAll('.history-item');
    
    items.forEach(item => {
        const desc = item.querySelector('.history-item-desc').textContent.toLowerCase();
        item.style.display = desc.includes(termo) ? 'block' : 'none';
    });
});

// ===== MODAL DE ESTATÍSTICAS =====
document.getElementById('statsBtn')?.addEventListener('click', () => {
    renderizarEstatisticas();
    document.getElementById('statsModal').classList.add('show');
});

// ===== MODAL DE FAVORITOS =====
document.getElementById('favoritesBtn')?.addEventListener('click', () => {
    renderizarFavoritos();
    document.getElementById('favoritesModal').classList.add('show');
});

// ===== BOTÃO DE FAVORITAR =====
document.getElementById('favBtn')?.addEventListener('click', adicionarAosFavoritos);

// ===== BOTÃO DE EXPORTAR ZIP =====
document.getElementById('exportZipBtn')?.addEventListener('click', exportarZip);

// ===== FECHAR MODAIS AO CLICAR FORA =====
window.addEventListener('click', (e) => {
    const statsModal = document.getElementById('statsModal');
    const favoritesModal = document.getElementById('favoritesModal');
    
    if (e.target === statsModal) {
        statsModal.classList.remove('show');
    }
    if (e.target === favoritesModal) {
        favoritesModal.classList.remove('show');
    }
    if (e.target === settingsModal) {
        fecharSettings();
    }
});

// ===== MELHORAR DISPLAY DO CÓDIGO GERADO =====
const originalMostrarCodigo = mostrarCodigo;
mostrarCodigo = function(codigo, descricao, linguagem, tipo) {
    currentCode = codigo;
    currentLanguage = linguagem;
    
    const highlightedCode = aplicarSyntaxHighlighting(codigo, linguagem);
    outputContainer.innerHTML = highlightedCode;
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
};
