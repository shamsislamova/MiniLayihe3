const dots = document.querySelectorAll("#dots button");
let slide = 0;
function showSlide(number) {
  slide = number;
  get("hero").style.backgroundImage = "url(images/hero/" + (slide + 1) + ".jpg)";
  dots.forEach((dot, i) => dot.setAttribute("aria-pressed", i === slide));
}
dots.forEach((dot, i) => (dot.onclick = () => showSlide(i)));
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => showSlide(1 - slide), 6000);
}
const reviews = [
  ["Betty Moore", get("quote").textContent],
  ["Jane Green", "The little tree fits perfectly on our windowsill."],
  ["John Smith", "The holiday dolls were a lovely surprise for my family."],
];
let review = 0;
function changeReview(step) {
  review = (review + step + reviews.length) % reviews.length;
  get("reviewer").textContent = reviews[review][0];
  get("quote").textContent = reviews[review][1];
}
get("next").onclick = () => changeReview(1);
get("previous").onclick = () => changeReview(-1);
get("subscription").onsubmit = (event) => {
  event.preventDefault();
  message("Demo only · No subscription sent");
};
