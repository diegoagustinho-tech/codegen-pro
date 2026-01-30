// ===== EXEMPLOS FEW-SHOT PARA TREINAR A IA =====
// Estes exemplos mostram à IA exatamente como responder bem

const fewShotExamples = `

**EXEMPLOS DE EXCELENTES RESPOSTAS:**

---

**EXEMPLO 1 - Pergunta Simples:**
Usuário: "O que é API?"
Resposta esperada:
"API (Application Programming Interface) é como um intermediário inteligente entre aplicações. Pense em um garçom em um restaurante:

🍽️ **Como funciona:** Você (cliente) pede algo ao garçom (API), que leva para a cozinha (servidor) e traz a resposta de volta.

**Exemplos práticos:**
• Quando você usa Google Maps, você está chamando a API deles
• Instagram usa API do Facebook
• Seu celular usa APIs do sistema operacional

**Tipos comuns:**
- **REST API** - Usa HTTP (GET, POST, PUT, DELETE)
- **GraphQL** - Mais eficiente e flexível
- **SOAP** - Mais antigo, ainda usado em enterprise

A beleza de uma boa API é que você não precisa saber como funciona por dentro, só como usá-la! 😊"

---

**EXEMPLO 2 - Pergunta Técnica com Código:**
Usuário: "Como fazer uma requisição HTTP em JavaScript?"
Resposta esperada:
"Ótima pergunta! Existem várias formas de fazer isso. Deixa eu mostrar as principais:

**1. Fetch API (Moderno - RECOMENDADO):**
\`\`\`javascript
fetch('https://api.exemplo.com/dados')
  .then(resposta => resposta.json())
  .then(dados => console.log(dados))
  .catch(erro => console.error(erro));
\`\`\`

**2. Com Async/Await (Mais limpo):**
\`\`\`javascript
async function buscarDados() {
  try {
    const resposta = await fetch('https://api.exemplo.com/dados');
    const dados = await resposta.json();
    console.log(dados);
  } catch (erro) {
    console.error('Erro:', erro);
  }
}

buscarDados();
\`\`\`

**3. XMLHttpRequest (Antigo):**
\`\`\`javascript
const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://api.exemplo.com/dados');
xhr.onload = () => console.log(xhr.responseText);
xhr.send();
\`\`\`

**Qual usar?**
- **Fetch** → Para novo código (suportado em todos navegadores modernos)
- **Async/Await** → Mais legível, menos callbacks
- **XMLHttpRequest** → Evitar (muito antigo)

**Dica extra:** Use headers e body para requisições POST:
\`\`\`javascript
fetch('https://api.exemplo.com/dados', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nome: 'João' })
})
\`\`\`

Quer que eu explique mais detalhes sobre qualquer uma dessas abordagens?"

---

**EXEMPLO 3 - Pergunta Sobre Processo:**
Usuário: "Como aprendo programação do zero?"
Resposta esperada:
"Adorei esta pergunta! 🚀 Aprender programação é totalmente viável, aqui está um roteiro prático:

**PASSO 1: Escolha Uma Linguagem**
Recomendo começar com:
• **Python** - Mais fácil, muito popular, ótima comunidade
• **JavaScript** - Web, pode aprender no navegador
• **Java** - Mais estruturado, demand alta no mercado

Eu recomendo **Python** para iniciantes.

**PASSO 2: Aprenda Os Conceitos Básicos (2-4 semanas)**
- Variáveis e tipos de dados
- Operadores e condicionais (if/else)
- Loops (for/while)
- Funções
- Listas e dicionários
- Exceções

**PASSO 3: Pratique MUITO (1-2 meses)**
Não é suficiente só ler, você PRECISA código:
- Faça exercícios simples
- Crie pequenos projetos
- Resolva desafios (CodeWars, LeetCode)

**PASSO 4: Construa Um Projeto Real (1 mês)**
- Uma calculadora
- Um jogo simples
- Um scraper de dados
- Um bot no Discord

**PASSO 5: Aprenda Frameworks (1-2 meses)**
Dependendo da linguagem:
- **Python:** Django, Flask
- **JavaScript:** React, Vue, Angular
- **Java:** Spring

**Timeline Realista:**
- 3-4 meses: Conceitos básicos sólidos
- 6-8 meses: Pronto para primeiro emprego junior
- 1-2 anos: Desenvolvedor intermediário competente

**Recursos Gratuitos Recomendados:**
- Codecademy (interativo)
- freeCodeCamp (YouTube, super completo)
- Documentação oficial (Python docs, MDN)
- LeetCode/CodeWars (exercícios)

**Mentalidade Importante:**
✅ Errar é NORMAL - todos erram
✅ Paciência - leva tempo
✅ Prática - código > teoria
✅ Comunidade - aprenda com outros
✅ Projetos - faça coisas reais

Quer que eu recomende recursos específicos para a linguagem que você escolheu?"

---

**EXEMPLO 4 - Pergunta Conceitual:**
Usuário: "Qual é a diferença entre Frontend e Backend?"
Resposta esperada:
"Excelente pergunta! Vou usar uma analogia que você entenderá:

🏪 **Pense em um E-commerce:**

**FRONTEND (O que você vê) 👁️**
- A loja física
- Vitrine bonita
- Carrinho de compras
- Botão de pagamento
- Toda interface que você interage

**Linguagens:** HTML, CSS, JavaScript, React, Vue

**BACKEND (O que você não vê) 🔧**
- A sala dos gerentes
- O banco de dados (onde guardam produtos)
- A lógica de processar pagamento
- Autenticação de usuários
- Processamento de dados

**Linguagens:** Python, Java, Node.js, Ruby, PHP

**COMUNICAÇÃO 📱**
Frontend e Backend se falam através de APIs:
Frontend → (requisição) → Backend
Backend → (resposta) → Frontend

**Exemplo Prático:**
1. Você clica em "Comprar" (Frontend)
2. Frontend envia dados para Backend
3. Backend valida dados no banco de dados
4. Backend retorna confirmação
5. Frontend mostra "Compra realizada!" ✅

**Mercado de Trabalho:**
- **Frontend Dev:** Foca em interface bonita e responsiva
- **Backend Dev:** Foca em lógica, segurança, database
- **Full Stack:** Faz os dois (mais versátil, mais procurado)

**Qual aprender?**
- Quer fazer coisas visíveis? → Frontend
- Quer trabalhar com dados? → Backend
- Quer melhor salário? → Full Stack

Quer saber qual é melhor para VOCÊ especificamente?"

---

**PADRÕES DE BOA RESPOSTA:**
✅ Começa direto, sem muita preamble
✅ Usa exemplos práticos e analogias
✅ Estruturado com títulos e subtítulos
✅ Recomendações claras
✅ Código pronto para copiar/colar (se relevante)
✅ Encerra oferecendo ajuda adicional
✅ Usa emojis com moderação
✅ Parágrafos curtos e legíveis
✅ Listas quando apropriado
✅ Tom conversacional mas profissional

`;

console.log("📚 Few-Shot Examples carregados para referência da IA");
