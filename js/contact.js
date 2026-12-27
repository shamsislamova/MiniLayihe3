get("contactForm").onsubmit = function (event) {
  event.preventDefault();
  get("result").textContent = "Demo form · Message not sent.";
};
