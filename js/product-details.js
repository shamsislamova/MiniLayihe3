const requested = Number(new URLSearchParams(location.search).get("id"));
const id = Number.isInteger(requested) && requested >= 1 && requested <= products.length ? requested : 1;
const title = products[id - 1];
const descriptions = [
  "Choose from four festive candle arrangements with greenery and gold details.",
  "A miniature evergreen tree with a star, colourful decorations and tiny presents.",
  "A cheerful Santa Claus doll in a bright red suit for the holiday season.",
  "A soft red Christmas hat finished with a white cuff and a fluffy pom-pom.",
  "A smiling snowman with a cosy red scarf and a little gold bell.",
  "A trio of golden candles with a ribbon and a sprig of winter greenery.",
];
get("name").textContent = title;
get("descriptionText").textContent = descriptions[id - 1];
get("add").dataset.add = id;
get("favorite").dataset.like = id;
displayFavorites();
const large = get("large");
large.alt = title;
function selectPhoto(index) {
  const candle = id === 1;
  large.src = candle
    ? "images/product-details/" + (index + 1) + ".jpg"
    : "images/product/" + id + ".jpg";
  large.style.objectPosition = ["center", "top", "center", "bottom"][index];
  large.style.objectFit = candle || index === 0 ? "contain" : "cover";
  large.style.transform = candle || index === 0 ? "none" : "scale(1.45)";
  large.style.transformOrigin = ["center", "top", "center", "bottom"][index];
  document
    .querySelectorAll("#thumbs button")
    .forEach((button, i) => button.setAttribute("aria-pressed", i === index));
}
for (let i = 0; i < 4; i++) {
  const thumb = document.createElement("button");
  const image = document.createElement("img");
  image.src =
    id === 1 ? "images/product-details/thumb-" + (i + 1) + ".jpg" : "images/product/" + id + ".jpg";
  image.alt = title + " view " + (i + 1);
  if (id !== 1 && i > 0) {
    image.style.transform = "scale(1.6)";
    image.style.transformOrigin = ["center", "top", "center", "bottom"][i];
  }
  thumb.append(image);
  thumb.onclick = () => selectPhoto(i);
  get("thumbs").append(thumb);
}
selectPhoto(0);
const quantity = get("quantity");
get("more").onclick = () => quantity.stepUp();
get("less").onclick = () => quantity.stepDown();
get("print").onclick = () => window.print();
const address = encodeURIComponent(location.href);
get("email").href = "mailto:?subject=" + encodeURIComponent(title) + "&body=" + address;
get("facebook").href = "https://www.facebook.com/sharer/sharer.php?u=" + address;
get("twitter").href = "https://twitter.com/intent/tweet?url=" + address;
const tabs = document.querySelectorAll("#tabs button");
const text = [
  descriptions[id - 1],
  "Product: " + title + " · Category: Catalog · Price: $38",
  "No customer reviews yet.",
];
tabs.forEach((button, index) => {
  button.onclick = () => {
    tabs.forEach((item) => item.setAttribute("aria-pressed", item === button));
    get("tabText").textContent = text[index];
  };
});
tabs[0].click();
