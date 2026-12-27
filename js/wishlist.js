let favorites = readList("christFavorites");
function displayFavorites() {
  if (page === "wishlist") {
    let list = "";
    favorites.forEach((saved, i) => {
      if (saved)
        list += row(
          i + 1,
          "<span>$" +
            price +
            '</span><button class="button" data-add="' +
            (i + 1) +
            '">Add to cart</button><button data-like="' +
            (i + 1) +
            '">Remove</button>',
        );
    });
    get("wishRows").innerHTML = list || "<p>Your wishlist is empty.</p>";
  }
  document.querySelectorAll("[data-like]").forEach((button) => {
    const selected = Boolean(favorites[button.dataset.like - 1]);
    button.setAttribute("aria-pressed", selected);
    const icon = button.querySelector("i");
    if (icon) icon.innerHTML = selected ? "&#xf004;" : "&#xf08a;";
  });
}
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-like]");
  if (!button) return;
  const i = Number(button.dataset.like) - 1;
  favorites[i] = !favorites[i];
  message(favorites[i] ? "Added to wishlist" : "Removed from wishlist");
  saveList("christFavorites", favorites);
  displayFavorites();
});
displayFavorites();
window.addEventListener("pageshow", () => {
  cart = readList("christCart");
  favorites = readList("christFavorites");
  displayCart();
  displayFavorites();
});
// Başqa vərəqdə səbət və ya sevimlilər dəyişəndə bu səhifəni də yenilə.
window.addEventListener("storage", () => {
  cart = readList("christCart");
  favorites = readList("christFavorites");
  displayCart();
  displayFavorites();
});
