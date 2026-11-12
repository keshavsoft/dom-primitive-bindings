export const actions = {
  handleButtonAction: (event, matchElement) => {
    event.stopPropagation();
    const action = matchElement.dataset.action;
    const card = matchElement.closest(".product-card");
    const title = card?.querySelector(".card-title")?.textContent.trim() || "Item";
    const price = card?.querySelector(".card-price")?.textContent.trim() || "";

    const logBox = document.getElementById("log-box");
    if (action === "cart") {
      if (logBox) {
        logBox.innerHTML = `<strong>[Cart Action]</strong> <span class="text-success fw-bold">Added "${title}" (${price}) to cart</span>`;
      }
    } else if (action === "delete") {
      if (logBox) {
        logBox.innerHTML = `<strong>[Delete Action]</strong> <span class="text-danger fw-bold">Removed "${title}"</span>`;
      }
      if (card) card.style.opacity = "0.4";
    }
  },

  viewProductDetails: (event, matchElement) => {
    if (event.target.closest(".btn-action")) return;
    const title = matchElement.querySelector(".card-title")?.textContent.trim() || "Item";
    const price = matchElement.querySelector(".card-price")?.textContent.trim() || "";
    const logBox = document.getElementById("log-box");
    if (logBox) {
      logBox.innerHTML = `<strong>[Card Click]</strong> <span class="text-info fw-bold">Inspecting "${title}" (${price})</span>`;
    }
  }
};

export default actions;

