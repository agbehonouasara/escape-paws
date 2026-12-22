"use strict"
const rawPairs = [
{image:"/images/images-flip/flip1.jfif"},
{image:"/images/images-flip/flip2.jfif"},
{image:"/images/images-flip/flip3.jfif"},
{image:"/images/images-flip/flip4.jfif"},
{image:"/images/images-flip/flip5.jfif"}

];

// Génération des cartes : chaque paire génère 1 carte "name" et 1 carte "value"
let cards = [];
rawPairs.forEach((pair, i) => {
  cards.push({image: pair.image, pairId: i });
  cards.push({image: pair.image, pairId: i });
});

// Mélange fisher yates 
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
shuffle(cards);

// Construction du plateau
const board = document.getElementById("board");
let flipped = [];
let matched = 0;
const button = document.getElementById("btn")

cards.forEach((card, index) => {
  const cardContainer = document.createElement("div");
  cardContainer.classList.add("card");

  const cardInner = document.createElement("div");
  cardInner.classList.add("card-inner");

  const cardFront = document.createElement("div");
  cardFront.classList.add("card-front");
  cardFront.textContent = "?";

  const cardBack = document.createElement("div");
  cardBack.classList.add("card-back");

  const img = document.createElement("img");
  img.src = card.image;
  img.alt = "carte";

  cardBack.appendChild(img);

  cardInner.appendChild(cardFront);
  cardInner.appendChild(cardBack);
  cardContainer.appendChild(cardInner);

  cardContainer.dataset.pairId = card.pairId;
  cardContainer.dataset.index = index;

  cardContainer.addEventListener("click", () => flipCard(cardContainer));

  board.appendChild(cardContainer);
});

function flipCard(cardEl) {
  if (cardEl.classList.contains("flipped") ||cardEl.classList.contains("matched") || flipped.length === 2) return;

  cardEl.classList.add("flipped");
  flipped.push(cardEl);

  if (flipped.length === 2) {
    const [card1, card2] = flipped;
    const match = card1.dataset.pairId === card2.dataset.pairId &&
                  card1.dataset.index !== card2.dataset.index;
    if (match) {
      
      card1.classList.add("matched")
      card2.classList.add("matched")
      matched += 2;
      flipped = [];
      
      document.getElementById("message-victoire").textContent = "Bonne paire !";

      if (matched === cards.length) {
        document.getElementById("message-victoire").textContent = " Bravo, toutes les paires sont trouvées !";
        button.classList.remove("hidden");
        button.addEventListener("click",()=>{
          window.location.href ="/porte3"
        })
      }
    } else {
      document.getElementById("message-victoire").textContent = " Mauvaise paire...";
      setTimeout(() => {
        flipped.forEach(card => card.classList.remove("flipped"));
        flipped = [];
        document.getElementById("message-victoire").textContent = "";
      }, 1000);
    }
  }
}