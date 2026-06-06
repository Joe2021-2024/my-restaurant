const form = document.querySelector("#reserve-form");
const statusText = document.querySelector("#form-status");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  statusText.textContent = "已收到订位信息，我们会尽快电话确认。";
});
