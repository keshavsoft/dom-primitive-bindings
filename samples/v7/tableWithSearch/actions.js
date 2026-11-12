export const actions = {
  showRowDetails: (event, matchElement) => {
    const row = matchElement.closest("tr");
    const itemName = row?.querySelector(".item-name")?.textContent.trim() || "";
    const category = row?.querySelector(".item-category")?.textContent.trim() || "";
    const rate = row?.querySelector(".item-rate")?.textContent.trim() || "";
    const logBox = document.getElementById("binding-log");
    if (logBox) {
      logBox.innerHTML = `<strong>[Row Selected]</strong> <span class="text-success fw-bold">Item: "${itemName}", Category: "${category}", Rate: "${rate}"</span>`;
    }
  },

  deleteRow: (event, matchElement) => {
    const row = matchElement.closest("tr");
    const itemName = row?.querySelector(".item-name")?.textContent.trim() || "Item";
    const logBox = document.getElementById("binding-log");
    if (logBox) {
      logBox.innerHTML = `<strong>[Row Deleted]</strong> <span class="text-danger fw-bold">Removed "${itemName}"</span>`;
    }
    if (row) row.remove();
  },

  searchFilter: (event, matchElement) => {
    const query = matchElement.value.toLowerCase().trim();
    const rows = document.querySelectorAll("#itemsTableBody tr");
    let matchCount = 0;
    rows.forEach((row) => {
      const text = row.textContent.toLowerCase();
      const matches = text.includes(query);
      row.style.display = matches ? "" : "none";
      if (matches) matchCount++;
    });
    const logBox = document.getElementById("binding-log");
    if (logBox) {
      logBox.innerHTML = `<strong>[Live Filter]</strong> Filtering by: <span class="text-warning fw-bold">"${query}"</span> &mdash; Showing ${matchCount} match(es)`;
    }
  }
};

export default actions;

