// Registra o Service Worker (vamos criar o arquivo sw.js na Fase 2)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registrado com sucesso:', registration);
            })
            .catch(error => {
                console.log('Falha ao registrar o Service Worker:', error);
            });
    });
}

// Lista de jogos. Adicionar um novo jogo aqui o adicionará automaticamente à tela inicial.
const games = [
    {
        name: "Jogo da Velha",
        url: "/jogos/jogo-da-velha/"
    },
    // {
    //     name: "Genius",
    //     url: "/jogos/genius/"
    // },
    // {
    //     name: "Forca",
    //     url: "/jogos/forca/"
    // }
];

const gameListContainer = document.getElementById('game-list');

// Função para renderizar os jogos na tela
function renderGames() {
    gameListContainer.innerHTML = ''; // Limpa a lista antes de renderizar
    games.forEach(game => {
        const gameCard = document.createElement('a');
        gameCard.href = game.url;
        gameCard.className = 'game-card';
        gameCard.textContent = game.name;
        
        gameListContainer.appendChild(gameCard);
    });
}

// Chama a função para exibir os jogos quando a página carregar
window.addEventListener('DOMContentLoaded', renderGames);