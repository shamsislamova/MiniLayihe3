// Hər element həmin məhsulun sayıdır. İlk məhsulun indeksi 0-dır.
function readList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(data) && data.length === products.length) return data;
  } catch (error) {
    message("Storage unavailable");
  }
  return products.map(() => 0);
}
function saveList(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    message("Storage unavailable");
  }
}
let cart = readList("christCart");
function row(id, action) {
  const url = "product-details.html?id=" + id;
  return (
    '<article class="line"><a href="' +
    url +
    '"><img src="images/product/' +
    id +
    '.jpg" alt="' +
    products[id - 1] +
    '"></a><a href="' +
    url +
    '">' +
    products[id - 1] +
    "</a>" +
    action +
    "</article>"
  );
}
function displayCart() {
  let count = 0;
  let list = "";
  let preview = "";
  cart.forEach((quantity, i) => {
    if (!Number.isSafeInteger(quantity) || quantity < 1) return;
    count += quantity;
    const amount = "<span>" + quantity + " × $" + price + "</span>";
    preview += row(i + 1, amount);
    list += row(
      i + 1,
      amount +
        "<strong>$" +
        quantity * price +
        '</strong><button class="button" data-add="' +
        (i + 1) +
        '">+1</button>',
    );
  });
  get("count").textContent = count;
  const total = "Total $" + count * price;
  get("summary").innerHTML = preview
    ? "<div>" + preview + "</div><strong>" + total + "</strong>"
    : "<p>Your cart is empty.</p>";
  if (page === "cart") {
    get("cartRows").innerHTML = list || "<p>Your cart is empty.</p>";
    get("total").textContent = total;
  }
}
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const index = Number(button.dataset.add) - 1;
  let quantity = 1;
  if (get("quantity")) {
    if (!get("quantity").reportValidity()) return;
    quantity = Number(get("quantity").value);
  }
  cart[index] += quantity;
  message(products[index] + " added to cart");
  saveList("christCart", cart);
  displayCart();
});
displayCart();
