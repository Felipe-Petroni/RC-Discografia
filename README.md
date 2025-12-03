# Discografia Interativa - Roberto Carlos

## 📜 Sobre o Projeto

Este projeto é uma aplicação web interativa que permite aos usuários explorar a vasta discografia do cantor Roberto Carlos. A proposta principal é facilitar a descoberta de informações sobre seus álbuns e músicas de forma rápida e intuitiva.

O usuário pode pesquisar pelo nome de um **álbum**, ano de **lançamento** ou, principalmente, pelo nome de uma **música** para descobrir a qual álbum ela pertence. Ao realizar uma busca por uma canção, a aplicação exibe o card do álbum correspondente com a lista de faixas completa.

## ✨ Funcionalidades Principais

*   **Busca Unificada:** Pesquise por álbuns, anos ou músicas em um único campo de busca.
*   **Renderização Dinâmica:** Os álbuns são carregados a partir de um arquivo `JSON` e exibidos como cards na interface.
*   **Busca por Aproximação:** Utiliza o algoritmo de **distância de Levenshtein** para encontrar correspondências de músicas mesmo que o usuário cometa pequenos erros de digitação.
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
2.  **Renderização Inicial:** Com os dados em mãos, a função `renderizarCards` é chamada para exibir todos os álbuns disponíveis na tela.
3.  **Interação do Usuário:** O usuário digita um termo no campo de busca.
4.  **Lógica de Busca:** A função `iniciarBusca` é acionada. Ela filtra a lista completa de álbuns com base no termo pesquisado, verificando:
    *   Se o nome do álbum ou o ano de lançamento correspondem ao termo.
    *   Se alguma das músicas do álbum corresponde ao termo, usando tanto uma verificação direta (`includes`) quanto o cálculo da distância de Levenshtein para uma busca mais flexível.
5.  **Exibição dos Resultados:** A função `renderizarCards` é chamada novamente, mas desta vez com os dados filtrados. Ela limpa a tela e exibe apenas os álbuns que correspondem à busca, mostrando a lista de músicas e aplicando uma classe CSS para destacar o resultado encontrado.