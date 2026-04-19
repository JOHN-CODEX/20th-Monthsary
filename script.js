// =========================
// PAGE 1 SCROLL
// =========================
const items = document.querySelectorAll(".frame");
const button = document.querySelector(".bottom");

function handleScroll() {
  items.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < window.innerHeight * 0.85) {
      el.classList.add("show");
    } else {
      el.classList.remove("show");
    }
  });

  const nearBottom =
    window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;

  if (nearBottom) button.classList.add("show");
  else button.classList.remove("show");
}

window.addEventListener("scroll", handleScroll);

// =========================
// HEARTS
// =========================
const hearts = document.getElementById("hearts");

function createHeart() {
  const h = document.createElement("div");
  h.classList.add("heart");
  h.innerHTML = "❤️";
  h.style.left = Math.random()*100+"vw";
  h.style.animationDuration = Math.random()*5+3+"s";
  hearts.appendChild(h);
  setTimeout(()=>h.remove(),8000);
}

setInterval(createHeart,200);

// =========================
// PAGE 2 SENTENCE REVEAL
// =========================
const lines = document.querySelectorAll(".line");

function reveal() {
  const trigger = window.innerHeight * 0.85;

  lines.forEach(line => {
    const top = line.getBoundingClientRect().top;
    if (top < trigger) line.classList.add("show");
  });
}

window.addEventListener("scroll", reveal);