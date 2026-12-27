const products = [
  "Holiday Candle",
  "Christmas Tree",
  "Santa Claus Doll",
  "Holiday Cap",
  "Holiday Doll",
  "Holiday Candle",
];
const price = 38;
const page = document.body.id;
const get = (id) => document.getElementById(id);
let timer;
function message(text) {
  get("notice").textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => (get("notice").textContent = ""), 2000);
}
function switchPanel(button, panel) {
  get(button).onclick = function () {
    const show = get(panel).hidden;
    closePanels();
    get(panel).hidden = !show;
    this.setAttribute("aria-expanded", show);
    if (show && panel === "searchField") get(panel).focus();
  };
}
function closePanels() {
  get("cartPanel").hidden = true;
  get("accountPanel").hidden = true;
  get("searchField").hidden = true;
  for (const id of ["basket", "accountButton", "search"]) get(id).setAttribute("aria-expanded", "false");
}
switchPanel("accountButton", "accountPanel");
switchPanel("basket", "cartPanel");
switchPanel("search", "searchField");
get("toggle").onclick = function () {
  this.setAttribute("aria-expanded", get("navigation").classList.toggle("open"));
};
get("pages").onclick = function () {
  const open = this.parentElement.classList.toggle("open");
  this.setAttribute("aria-expanded", open);
  this.parentElement.classList.toggle("closed", !open);
};
document.addEventListener("click", (event) => {
  if (!event.target.closest("#top") && !event.target.closest("#search,#searchField")) closePanels();
  if (!event.target.closest("#header")) {
    closePanels();
    get("navigation").classList.remove("open");
    get("toggle").setAttribute("aria-expanded", "false");
    get("pages").parentElement.classList.remove("open");
    get("pages").setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePanels();
    get("pages").parentElement.classList.remove("open");
    get("pages").setAttribute("aria-expanded", "false");
    document.activeElement.blur();
    get("navigation").classList.remove("open");
    get("toggle").setAttribute("aria-expanded", "false");
  }
});
const active = document.querySelector('#navigation a[href="' + page + '.html"]');
if (active) active.setAttribute("aria-current", "page");

get("pages").parentElement.addEventListener("mouseleave", function () {
  this.classList.remove("closed");
});
