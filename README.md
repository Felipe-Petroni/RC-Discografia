# Discografia Interativa - Roberto Carlos

## 📜 Sobre o Projeto

Este projeto é uma aplicação web interativa que permite aos usuários explorar a vasta discografia do cantor Roberto Carlos. A proposta principal é facilitar a descoberta de informações sobre seus álbuns e músicas de forma rápida e intuitiva.

O usuário pode pesquisar pelo nome de um **álbum**, ano de **lançamento** ou, principalmente, pelo nome de uma **música** para descobrir a qual álbum ela pertence. Ao realizar uma busca por uma canção, a aplicação exibe o card do álbum correspondente com a lista de faixas completa.

## ✨ Funcionalidades Principais

*   **Busca Unificada:** Pesquise por álbuns, anos ou músicas em um único campo de busca.
*   **Renderização Dinâmica:** Os álbuns são carregados a partir de um arquivo `JSON` e exibidos como cards na interface.
*   **Busca por Aproximação:** Utiliza o algoritmo de **distância de Levenshtein** para encontrar correspondências de músicas mesmo que o usuário cometa pequenos erros de digitação.
*   **Navegação Otimizada:** As buscas realizadas na página inicial abrem os resultados em uma nova janela, preservando a navegação original.
*   **Design Responsivo:** A interface se adapta a diferentes tamanhos de tela, proporcionando uma boa experiência em desktops e dispositivos móveis.

## 🚀 Tecnologias Utilizadas

A aplicação foi construída com tecnologias web fundamentais, sem a necessidade de frameworks complexos, focando em performance e simplicidade.

*   **HTML5:** Para a estruturação semântica do conteúdo da página.
*   **CSS3:** Responsável por toda a estilização, layout (utilizando Flexbox para organizar os elementos) e a aparência responsiva da aplicação.
*   **JavaScript (ES6+):** O cérebro do projeto. O JS é responsável por:
    *   Carregar os dados da discografia do arquivo `dados.json` de forma assíncrona com a `Fetch API`.
    *   Manipular o DOM para criar e exibir dinamicamente os cards dos álbuns.
    *   Implementar a lógica de busca, filtragem e o algoritmo de busca por aproximação.
    *   Gerenciar os eventos de clique no botão e de digitação no campo de busca.
*   **JSON (JavaScript Object Notation):** Utilizado como um banco de dados simples para armazenar e fornecer as informações da discografia (álbuns, anos, links e listas de músicas).

## ⚙️ Como Funciona

1.  **Carregamento Inicial:** Ao abrir a página, o `script.js` faz uma requisição `fetch` para o arquivo `dados.json`.
2.  **Renderização Inicial:** Com os dados em mãos, verifica-se se há um termo de busca na URL (`?q=termo`). Se houver, a busca é executada automaticamente; caso contrário, todos os álbuns são exibidos.
3.  **Interação do Usuário:** O usuário digita um termo no campo de busca e confirma.
4.  **Gerenciamento de Janelas:** A função `iniciarBusca` verifica o contexto:
    *   **Home:** Abre uma nova janela/aba com o termo pesquisado na URL.
    *   **Página de Resultados:** Atualiza a URL e o conteúdo da página atual sem recarregar.
5.  **Lógica de Filtragem:** A função `executarBusca` filtra os álbuns por nome, ano ou música (com suporte a erros de digitação via Levenshtein) e exibe os resultados destacados.