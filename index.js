function daysRemaining(targetDate) {
  const now = new Date();
  const target = new Date(targetDate);
  const days = Math.ceil((target - now) / (1000 * 60 * 60 * 24));

  if (days <= 0) return "Expiré";
  if (days === 1) return "1 day left";
  return `${days} days left`;
}

const timeElement = document.querySelector("time");
const targetDate = timeElement.getAttribute("datetime");
timeElement.textContent = daysRemaining(targetDate);
