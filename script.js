// --- SELEÇÃO DE ELEMENTOS DO DOM ---
const cardContainer = document.querySelector(".card-container"); // Seleciona a seção que vai conter os cards dos álbuns.
const campoBusca = document.getElementById("campoBusca"); // Seleciona o campo de input onde o usuário digita a busca.
const botaoBusca = document.getElementById("botaoBusca"); // Seleciona o botão de busca.
let dados = []; // Cria um array vazio que irá armazenar os dados dos álbuns carregados do dados.json.

/**
 * Calcula a distância de Levenshtein entre duas strings.
 * Esta é uma medida do número de edições (inserções, exclusões ou substituições)
 * necessárias para transformar uma string na outra.
 * Quanto menor o valor, mais similares são as strings.
 * Usado para encontrar músicas mesmo com pequenos erros de digitação.
 */
function distanciaLevenshtein(a, b) {
    if (a.length === 0) return b.length; // Se a primeira string for vazia, o custo é o tamanho da segunda.
    if (b.length === 0) return a.length; // Se a segunda string for vazia, o custo é o tamanho da primeira.

    // Cria uma matriz para armazenar os custos de transformação.
    const matrix = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(null));

    // Preenche a primeira coluna da matriz.
    for (let i = 0; i <= a.length; i++) matrix[i][0] = i; 
    // Preenche a primeira linha da matriz.
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j; 

    // Itera sobre a matriz para calcular os custos.
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            // Se os caracteres forem iguais, o custo é 0, senão é 1.
            const custo = a[i - 1] === b[j - 1] ? 0 : 1; 
            // Calcula o custo mínimo entre deleção, inserção e substituição.
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,      // Custo da deleção.
                matrix[i][j - 1] + 1,      // Custo da inserção.
                matrix[i - 1][j - 1] + custo // Custo da substituição.
            );
        }
    }
    return matrix[a.length][b.length]; // Retorna o custo final na última célula da matriz.
}

// --- FUNÇÕES PRINCIPAIS ---

/**
 * Executa a lógica de filtro e renderização com base no termo fornecido.
 */
function executarBusca(termo) {
    const termoBusca = termo.toLowerCase().trim(); 
    
    // Define um limite para a busca por aproximação (Levenshtein). Só ativa para termos com mais de 3 caracteres.
    const limiteAproximacao = termoBusca.length > 3 ? 2 : 0; 

    // Filtra o array 'dados' para encontrar itens que correspondam ao termo de busca.
    const dadosFiltrados = dados.filter(dado => {
        const nomeAlbum = dado.nome.toLowerCase(); // Nome do álbum em minúsculas.
        const anoLancamento = dado.lançamento.toString(); // Ano de lançamento como string.

        // Verifica se alguma música no álbum corresponde ao termo de busca.
        const temMusica = dado.musicas && dado.musicas.some(musica => 
            musica.toLowerCase().includes(termoBusca) || // Busca exata (se o termo está contido no nome da música).
            (limiteAproximacao > 0 && distanciaLevenshtein(musica.toLowerCase(), termoBusca) <= limiteAproximacao) // Busca por aproximação.
        );

        // Retorna true se o termo de busca for encontrado no nome do álbum, no ano ou em alguma música.
        return nomeAlbum.includes(termoBusca) || 
               anoLancamento.includes(termoBusca) ||
               temMusica;
    });

    renderizarCards(dadosFiltrados, true, termoBusca); // Chama a função para renderizar os cards filtrados, mostrando as músicas.
}

/**
 * Gerencia a ação de busca. Abre nova janela ou atualiza a atual.
 */
function iniciarBusca() {
    const termo = campoBusca.value.trim();
    if (!termo) return;

    const params = new URLSearchParams(window.location.search);
    
    if (params.has('q')) {
        // Se já estamos em uma janela de busca, atualiza a URL e o conteúdo sem recarregar
        const novaUrl = `${window.location.pathname}?q=${encodeURIComponent(termo)}`;
        window.history.pushState({}, '', novaUrl);
        executarBusca(termo);
    } else {
        // Se estamos na home, abre nova janela
        window.open(`index.html?q=${encodeURIComponent(termo)}`, '_blank');
    }
}

/**
 * Renderiza os cards dos álbuns na tela.
 * @param {Array} dadosParaRenderizar - O array de álbuns a ser exibido.
 * @param {boolean} mostrarMusicas - Se true, exibe a lista de músicas do álbum.
 * @param {string} termoBusca - O termo usado na busca, para destacar as músicas correspondentes.
 */
function renderizarCards(dadosParaRenderizar, mostrarMusicas = false, termoBusca = "") {
    cardContainer.innerHTML = ""; // Limpa o conteúdo atual do contêiner de cards.
    
    // Se nenhum álbum for encontrado, exibe uma mensagem.
    if (dadosParaRenderizar.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum álbum encontrado.</p>";
    } else {
        // Itera sobre cada álbum nos dados para criar um card.
        for (let dado of dadosParaRenderizar) {
            if (!dado.nome) continue; // Pula o item se ele não tiver um nome (evita erros).

            let musicasHtml = ''; // Variável para armazenar o HTML da lista de músicas.
            // Se for para mostrar as músicas e o álbum tiver músicas...
            if (mostrarMusicas && dado.musicas && dado.musicas.length > 0) {
                musicasHtml = `
                    <div class="musicas-container">
                        <h3>Músicas:</h3>
                        <ul>
                            ${dado.musicas.map(musica => {
                                // Verifica se a música deve ser destacada.
                                const ehDestaque = termoBusca && (musica.toLowerCase().includes(termoBusca) || (termoBusca.length > 3 && distanciaLevenshtein(musica.toLowerCase(), termoBusca) <= 2));
                                const classeDestaque = ehDestaque ? ' class="destaque"' : ''; // Adiciona a classe 'destaque' se for o caso.
                                return `<li${classeDestaque}>${musica}</li>`; // Retorna o item da lista (li) com ou sem a classe.
                            }).join('')} 
                        </ul>
                    </div>
                `;
            }

            // Adiciona o HTML do card completo ao contêiner.
            cardContainer.innerHTML += `
                <article class="card">
                    <h2>${dado.nome}</h2>
                    <p>${dado.lançamento}</p>
                    ${musicasHtml} <!-- Insere a lista de músicas, se houver -->
                    <a href="${dado.link}" target="_blank">Ouça Agora!</a>
                </article>
            `;
        }
    }
}

/**
 * Carrega os dados do arquivo JSON e inicia a renderização inicial.
 */
async function carregarEExibirDados() {
    try {
        const resposta = await fetch("dados.json"); // Faz a requisição para o arquivo JSON.
        dados = await resposta.json(); // Converte a resposta em um objeto JavaScript e armazena na variável 'dados'.
        
        const params = new URLSearchParams(window.location.search);
        const termoUrl = params.get('q');

        if (termoUrl) {
            campoBusca.value = termoUrl;
            executarBusca(termoUrl);
        } else {
            renderizarCards(dados); // Renderiza todos os álbuns na tela ao carregar a página.
        }
    } catch (error) {
        console.error("Erro ao buscar dados:", error); // Exibe um erro no console se a requisição falhar.
        cardContainer.innerHTML = "<p>Erro ao carregar os dados.</p>"; // Mostra uma mensagem de erro na página.
    }
}

carregarEExibirDados(); // Chama a função para carregar os dados assim que o script é executado.

// --- OUVINTES DE EVENTOS (EVENT LISTENERS) ---

// Adiciona um "ouvinte" de evento de clique ao botão de busca. Quando clicado, chama a função 'iniciarBusca'.
botaoBusca.addEventListener('click', iniciarBusca); 

// Adiciona um "ouvinte" ao campo de busca que dispara a cada vez que o usuário digita algo.
campoBusca.addEventListener('input', (event) => {
    // Se o campo de busca ficar vazio, renderiza todos os álbuns novamente.
    if (event.target.value === "") {
        renderizarCards(dados);
    }
});

// Adiciona um "ouvinte" que permite ao usuário pressionar a tecla "Enter" no campo de busca para iniciar a pesquisa.
campoBusca.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') { // Verifica se a tecla pressionada foi 'Enter'.
        iniciarBusca();
    }
});