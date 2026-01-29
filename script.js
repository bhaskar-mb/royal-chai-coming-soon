const countdownEl = document.getElementById("countdown");

// Launch after 7 days
const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 7);

function updateCountdown() {
  const now = new Date();
  const diff = launchDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  countdownEl.textContent = `${days} Days ${hours} Hours ${minutes} Minutes`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

document.querySelector(".email-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you for joining the Royal Chai launch list ☕👑");
});
