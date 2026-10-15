// =====================================================================
// image-popup.js  –  BIG SCREENSHOT POPUP
// Click a card to open it. Previous / Next (or ← →) walk through every
// card in order. Esc, ✕ or a click on the dark background closes it.
// =====================================================================

const popup = document.getElementById("popup");
const popupImage = document.getElementById("popupImage");
const popupPath = document.getElementById("popupPath");
const popupBadge = document.getElementById("popupBadge");
const popupTitle = document.getElementById("popupTitle");
const popupDescription = document.getElementById("popupDescription");
const popupCounter = document.getElementById("popupCounter");

let openIndex = 0;   // which card is showing

function openPopup(index) {
  // going past the last card goes back to the first (and the other way)
  openIndex = (index + allCards.length) % allCards.length;

  const { card, workflow, cardNumber, stepNumber } = allCards[openIndex];

  if (card.img) {
    popupImage.innerHTML = `<img src="${card.img}" alt="${safeText(card.title)}">`;
  } else {
    popupImage.innerHTML = `<p class="no-picture">No screenshot yet</p>`;
  }

  popupPath.textContent = `${workflow.code} · ${workflow.title} · Step ${stepNumber} of ${workflow.cards.length}`;
  popupBadge.innerHTML = `<span class="badge ${card.type}">${capital(card.type)} ${cardNumber}</span>`;
  popupTitle.textContent = card.title;
  popupDescription.textContent = card.desc;
  popupCounter.textContent = (openIndex + 1) + " / " + allCards.length;

  popup.hidden = false;
}

function closePopup() {
  popup.hidden = true;
}

// open on click
tree.addEventListener("click", (event) => {
  const card = event.target.closest(".card");
  if (card) openPopup(Number(card.dataset.index));
});

// open with the Enter key (keyboard users)
tree.addEventListener("keydown", (event) => {
  const card = event.target.closest(".card");
  if (card && event.key === "Enter") openPopup(Number(card.dataset.index));
});

document.getElementById("previousButton").onclick = () => openPopup(openIndex - 1);
document.getElementById("nextButton").onclick = () => openPopup(openIndex + 1);
document.getElementById("closeButton").onclick = closePopup;

// click on the dark background closes it
popup.addEventListener("click", (event) => {
  if (event.target === popup || event.target === popupImage) closePopup();
});

// keyboard: Esc, left arrow, right arrow
document.addEventListener("keydown", (event) => {
  if (popup.hidden) return;
  if (event.key === "Escape") closePopup();
  if (event.key === "ArrowRight") openPopup(openIndex + 1);
  if (event.key === "ArrowLeft") openPopup(openIndex - 1);
});
