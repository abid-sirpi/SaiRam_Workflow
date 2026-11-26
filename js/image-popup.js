// =====================================================================
// image-popup.js  –  BIG SCREENSHOT POPUP
// Click a card to open it. Previous / Next (or ← →) walk through every
// node in order (screens and their notifications). Esc, ✕ or a click on
// the dark background closes it.
// =====================================================================

const popup = document.getElementById("popup");
const popupImage = document.getElementById("popupImage");
const popupPath = document.getElementById("popupPath");
const popupBadge = document.getElementById("popupBadge");
const popupTitle = document.getElementById("popupTitle");
const popupDescription = document.getElementById("popupDescription");
const popupCounter = document.getElementById("popupCounter");

let openIndex = 0;

const BADGE_TEXT = {
  screen: "Screen",
  notification: "Notification",
  negative: "Notification · Negative path",
};

function openPopup(index) {
  openIndex = (index + allCards.length) % allCards.length;
  const { node, workflow, code, type } = allCards[openIndex];

  popupImage.innerHTML = node.img
    ? `<img src="${node.img}" alt="${safeText(node.title)}">`
    : `<p class="no-picture">No screenshot yet</p>`;

  popupPath.textContent = `UP ${workflow.persona} · WF ${String(workflow.number).padStart(2, "0")}: ${workflow.title}`;
  popupBadge.innerHTML = `<span class="badge ${type}">${BADGE_TEXT[type]}</span>`;
  popupTitle.textContent = `${code} – ${node.title}`;
  popupDescription.innerHTML = makeCaptions(node.caps);
  popupCounter.textContent = (openIndex + 1) + " / " + allCards.length;

  popup.hidden = false;
}

function closePopup() {
  popup.hidden = true;
}

tree.addEventListener("click", (event) => {
  const card = event.target.closest(".card");
  if (card) openPopup(Number(card.dataset.index));
});

tree.addEventListener("keydown", (event) => {
  const card = event.target.closest(".card");
  if (card && event.key === "Enter") openPopup(Number(card.dataset.index));
});

document.getElementById("previousButton").onclick = () => openPopup(openIndex - 1);
document.getElementById("nextButton").onclick = () => openPopup(openIndex + 1);
document.getElementById("closeButton").onclick = closePopup;

popup.addEventListener("click", (event) => {
  if (event.target === popup || event.target === popupImage) closePopup();
});

document.addEventListener("keydown", (event) => {
  if (popup.hidden) return;
  if (event.key === "Escape") closePopup();
  if (event.key === "ArrowRight") openPopup(openIndex + 1);
  if (event.key === "ArrowLeft") openPopup(openIndex - 1);
});
