const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const yesSound = document.getElementById("yesSound");
const card = document.getElementById("card");

/* FAST escape inside card */
function moveNoButton() {
  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const padding = 12;

  const maxX = cardRect.width - btnRect.width - padding;
  const maxY = cardRect.height - btnRect.height - padding;

  const x = Math.random() * maxX;
  const y = Math.random() * (maxY - 60) + 60; // avoid YES area

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

/* Escape EARLY + FAST */
["mousemove", "mouseenter", "touchstart"].forEach(event =>
  noBtn.addEventListener(event, moveNoButton, { passive: true })
);

/* Floating hearts */
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 600);

/* Confetti */
function confettiExplosion() {
  for (let i = 0; i < 80; i++) {
    const c = document.createElement("div");
    c.style.position = "fixed";
    c.style.width = "6px";
    c.style.height = "6px";
    c.style.backgroundColor = `hsl(${Math.random() * 360},100%,50%)`;
    c.style.left = "50%";
    c.style.top = "50%";
    c.style.borderRadius = "50%";
    c.style.zIndex = 9999;

    document.body.appendChild(c);

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 240;

    c.animate([
      { transform: "translate(-50%, -50%)" },
      {
        transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`,
        opacity: 0
      }
    ], { duration: 900, easing: "ease-out" });

    setTimeout(() => c.remove(), 900);
  }
}

/* YES click */
yesBtn.addEventListener("click", async () => {
  try { await yesSound.play(); } catch {}

  confettiExplosion();

  setTimeout(() => {
    window.location.href = "love.html";
  }, 800);
});
