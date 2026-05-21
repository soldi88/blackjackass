let playerCards = [];
let dealerCards = [];

let playerDoAMove = false;

let giocataPlayer = "";

let bancoSballato = false;
let playerSballato = false;

let deck = [];

let balance = 500;
document.getElementById("saldo").textContent=balance;
let bet=0;

function sumCard(cards) {
  let sum = 0;
  let aces = 0;

  for (let card of cards) {
    sum += card.value;
    if (card.rank === "A") aces++;
  }

  while (sum > 21 && aces > 0) {
    sum -= 10;
    aces--;
  }

  return sum;
}

function drawCard() {
  return deck.pop();
}

function drawPlayerCards() {
  playerCards.push(drawCard());
  playerCards.push(drawCard());
  if (sumCard(playerCards) === 21) {
    giocataPlayer = "black-jack";
    playerDoAMove = false;
    statusPlayer();
  }
}

function drawDealerCards() {
  dealerCards.push(drawCard());
  dealerCards.push(drawCard());
}

function renderCards(cards) {
  return cards.map((c) => c.rank + c.suit).join(" - ");
}

function cardFinish() {
  if (deck.length === 10 || deck.length < 10) {
    createDeck();
    shuffleDeck();
    drawPlayerCards();
    drawDealerCards();
    updateUI();
  }
}

function updateUI() {
  document.getElementById(
    "deck-count"
  ).textContent = `Carte rimaste: ${deck.length}`;
  cardFinish();

  document.getElementById("player-cards").textContent =
    renderCards(playerCards);
  document.getElementById("player-cards-sum").textContent =
    sumCard(playerCards);

  if (playerDoAMove) {
    document.getElementById("dealer-cards").textContent =
      renderCards(dealerCards);
    document.getElementById("dealer-cards-sum").textContent =
      sumCard(dealerCards);
  } else {
    document.getElementById("dealer-cards").textContent =
      "*  - " + dealerCards[1].rank + dealerCards[1].suit;
    document.getElementById("dealer-cards-sum").textContent =
      dealerCards[1].value;
  }
  document.getElementById("saldo").textContent= `saldo: euro ${balance}`;
  document.getElementById("puntata").textContent=`puntata: euro ${bet}`
}

document.getElementById("hit").onclick = () => {
  playerCards.push(drawCard());
  updateUI();
  if (sumCard(playerCards) > 21) {
    playerSballato = true;
    giocataPlayer = "loose";
    statusPlayer();
    updateUI();
  }
};

document.getElementById("stay").onclick = () => {
  playerDoAMove = true;
  dealerMove();
  dealerPlay();

  if (!bancoSballato && !playerSballato) {
    whoIsWin();
  }

  statusPlayer();
  updateUI();
};

document.getElementById("double").onclick = () => {
  if((bet*2)>balance){}
    playerCards.push(drawCard());
    updateUI();
    playerDoAMove = true;
    if (sumCard(playerCards) > 21) {
      playerSballato = true;
      giocataPlayer = "loose";
      statusPlayer();
      updateUI();
    }
    dealerMove();
    dealerPlay();

    if (!bancoSballato && !playerSballato) {
      whoIsWin();
    }

    statusPlayer();
    updateUI();
};

function dealerMove() {
  while (sumCard(dealerCards) < 17) dealerCards.push(drawCard());
}

function dealerPlay() {
  if (sumCard(dealerCards) > 21) {
    bancoSballato = true;
    if (giocataPlayer !== "loose") {
      giocataPlayer = "win";
    }
  }
}

function whoIsWin() {
  if (sumCard(playerCards) > sumCard(dealerCards)) {
    giocataPlayer = "win";
  } else if (sumCard(playerCards) < sumCard(dealerCards)) {
    giocataPlayer = "loose";
  } else {
    giocataPlayer = "push";
  }
  payBet();
}

function statusPlayer() {
  balance+=payBet();
  document.getElementById("hit").style.display = "none";
  document.getElementById("stay").style.display = "none";
  document.getElementById("double").style.display = "none";

  switch (giocataPlayer) {
    case "loose":
      document.getElementById("player-cards").textContent = "";
      if (playerSballato) {
        document.getElementById("message-player").textContent = "hai sballato!";
        document.getElementById(
          "message-dealer"
        ).textContent = `Il banco ha vinto`;
      } else {
        document.getElementById("message-player").textContent = "hai perso!";
        document.getElementById(
          "message-dealer"
         ).textContent = `Il banco ha vintocon ${sumCard(dealerCards)}`;
      }
      setTimeout(resetGame, 3000);
      break;
    case "win":
      if (bancoSballato === true) {
        document.getElementById(
          "message-dealer"
        ).textContent = `Il banco ha sballato facendo: ${sumCard(dealerCards)}`;

        document.getElementById("message-player").textContent = `hai vinto`;
      } else {
        document.getElementById(
          "message-dealer"
        ).textContent = `Il banco ha perso con: ${sumCard(dealerCards)}`;
        document.getElementById(
          "message-player"
        ).textContent = `hai vinto con: ${sumCard(playerCards)}`;
      }
      setTimeout(resetGame, 3000);
      break;
    case "push":
      document.getElementById(
        "message-player"
      ).textContent = `Hai pareggiato con ${sumCard(playerCards)}`;
      setTimeout(resetGame, 3000);
      break;
    case "black-jack":
      document.getElementById(
        "message-player"
      ).textContent = `Hai fatto BLACK JACK`;
      setTimeout(resetGame, 3000);
      break;
  }
}

function resetGame() {
  playerCards = [];
  dealerCards = [];

  playerDoAMove = false;
  giocataPlayer = "";
  bancoSballato = false;
  playerSballato = false;
  bet=0;

  document.getElementById("hit").style.display = "inline-block";
  document.getElementById("stay").style.display = "inline-block";
    document.getElementById("double").style.display = "inline-block";

  document.getElementById("message-player").textContent = "";
  document.getElementById("message-dealer").textContent = "";
  
  drawPlayerCards();
  drawDealerCards();
  updateUI();
}

function createDeck() {
  const suits = ["♠", "♥", "♦", "♣"];
  const ranks = [
    { rank: "A", value: 11 },
    { rank: "2", value: 2 },
    { rank: "3", value: 3 },
    { rank: "4", value: 4 },
    { rank: "5", value: 5 },
    { rank: "6", value: 6 },
    { rank: "7", value: 7 },
    { rank: "8", value: 8 },
    { rank: "9", value: 9 },
    { rank: "10", value: 10 },
    { rank: "J", value: 10 },
    { rank: "Q", value: 10 },
    { rank: "K", value: 10 },
  ];

  deck = [];

  for (let suit of suits) {
    for (let card of ranks) {
      deck.push({
        rank: card.rank,
        suit: suit,
        value: card.value,
      });
    }
  }
}

function shuffleDeck() {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
}

function addBet(bets){
  if(bets<=balance){
    bet+=bets;
    balance-=bets;
  }
}

function payBet() {
  let earn=0;
  if(giocataPlayer==="win"){
    earn=(bet*2);
  } else if(giocataPlayer==="push"){
    earn=bet;
  }
  return earn;
}

document.getElementById("100").onclick =()=>{
  addBet(100);
  updateUI();
}



createDeck();
shuffleDeck();
drawPlayerCards();
drawDealerCards();
updateUI();