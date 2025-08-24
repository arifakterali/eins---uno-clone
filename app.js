const colors = ['red', 'blue', 'yellow', 'green']
const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

let deck = []
let playerHand = []
let discardPile = null

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}


function createDeck() {
    deck = [];
    colors.forEach(color => {
        numbers.forEach(number => {
            deck.push({color, number});
        });
    });
    shuffle(deck);
}

function playCard(idx) {
    const card = playerHand[idx];
    if (card.color === discardPile.color || card.number === discardPile.number) {
        discardPile = card;
        playerHand.splice(idx, 1);
        updateDisplay();
        checkWin();
    } else {
        alert('Invalid Card!');
    }
}

function drawCard() {
    playerHand.push(deck.pop());
    updateDisplay();
}

function checkWin() {
    if (playerHand.length === 0) {
        alert('YOU WIN!');
    }
}

function updateDisplay() {
    const playerHandDiv = document.getElementById('player-hand');
    playerHandDiv.innerHTML = '';
    
    playerHand.forEach((card, idx) => {
        const cardSpan = document.createElement('span');
        cardSpan.textContent = card.number;
        cardSpan.style.background = card.color;
        cardSpan.onclick = () => playCard(idx);
        playerHandDiv.appendChild(cardSpan);
    });

    document.getElementById('discard-pile').textContent = `Discarded: ${discardPile.color} ${discardPile.number}`;
    document.getElementById('discard-pile').style.color = discardPile.color;

}

function startGame() {
    createDeck();
    playerHand = deck.splice(0, 7);
    discardPile = deck.pop();
    updateDisplay();
}

document.getElementById('draw-card-btn').onclick = drawCard;
startGame();