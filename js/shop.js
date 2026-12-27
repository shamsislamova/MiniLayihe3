// Altı məhsuldan seçilən kartı birinci göstəririk.
const catalog = document.querySelector(".grid");
const cards = document.querySelectorAll(".product");
const buttons = document.querySelectorAll("#pagination button");
let current = 0;
function showProducts(start) {
  current = start;
  for (let i = 0; i < cards.length; i++) {
    catalog.append(cards[(i + start) % cards.length]);
    buttons[i].setAttribute("aria-current", i === start ? "page" : "false");
  }
}
buttons.forEach((button, i) => {
  button.onclick = function () {
    showProducts(i === cards.length ? (current + 1) % cards.length : i);
    catalog.scrollIntoView();
  };
});
showProducts(0);
