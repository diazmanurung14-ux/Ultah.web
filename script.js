// =========================
// CONFIG
// =========================

const PASSWORD = "2606";
const WHATSAPP_NUMBER = "6283115168795";

// =========================
// SCREEN CONTROL
// =========================

const screens = document.querySelectorAll(".screen");

// =========================
// LOADING
// =========================

window.addEventListener("load", () => {
let progress = 0;

const bar = document.getElementById("progressBar");

const interval = setInterval(() => {
progress += 2;

if (bar) bar.style.width = progress + "%";

if (progress >= 100) {
clearInterval(interval);

setTimeout(() => {
showScreen("safePage");
}, 500);
}

}, 30);
});

// =========================
// SHOW SCREEN
// =========================

function showScreen(id) {
screens.forEach(s => s.classList.remove("active"));

const target = document.getElementById(id);
if (target) target.classList.add("active");
}

// =========================
// AUTO PIN MOVE
// =========================

const pins = document.querySelectorAll(".pin");

pins.forEach((pin, i) => {
pin.addEventListener("input", () => {
if (pin.value && i < pins.length - 1) {
pins[i + 1].focus();
}
});

pin.addEventListener("keydown", (e) => {
if (e.key === "Backspace" && !pin.value && i > 0) {
pins[i - 1].focus();
}
});
});

// =========================
// CHECK PASSWORD
// =========================

function checkPassword() {

let value = "";
pins.forEach(p => value += p.value);

const msg = document.getElementById("passwordMessage");
const safeCard = document.querySelector(".safe-card");

if (value === PASSWORD) {

msg.innerHTML = `<div class="success">✔ Password Benar</div>`;

createConfetti();

setTimeout(() => {
showScreen("birdPage");
}, 1500);

} else {

msg.innerHTML = `<div class="error">✖ Password Salah</div>`;

safeCard.classList.add("shake");

setTimeout(() => {
safeCard.classList.remove("shake");
}, 500);
}
}

// =========================
// OPEN LETTER
// =========================

function openLetter() {
createConfetti();

setTimeout(() => {
showScreen("letterPage");
}, 800);
}

// =========================
// WISH PAGE
// =========================

function showWishForm() {
showScreen("wishPage");
}

// =========================
// WHATSAPP SEND
// =========================

function sendToWhatsapp() {

const text = document.getElementById("wishText").value.trim();

if (!text) {
alert("Tulis harapan terlebih dahulu ❤️");
return;
}

showScreen("sendPage");

const message =
`💌 Harapan & Doa Untuk Masa Depan:

${text}

— dikirim dari Website Ulang Tahun ❤️`;

const url =
`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

setTimeout(() => {
window.open(url, "_blank");
}, 3500);
}

// =========================
// HEARTS ANIMATION
// =========================

setInterval(() => {

const heart = document.createElement("div");
heart.classList.add("heart");

heart.innerHTML = Math.random() > 0.5 ? "❤️" : "💖";

heart.style.left = Math.random() * 100 + "vw";
heart.style.fontSize = (15 + Math.random() * 20) + "px";
heart.style.animationDuration = (4 + Math.random() * 3) + "s";

document.getElementById("hearts-container").appendChild(heart);

setTimeout(() => {
heart.remove();
}, 7000);

}, 500);

// =========================
// CONFETTI
// =========================

function createConfetti() {

for (let i = 0; i < 80; i++) {

const confetti = document.createElement("div");
confetti.classList.add("confetti");

confetti.style.left = Math.random() * 100 + "vw";
confetti.style.background = randomColor();
confetti.style.width = (5 + Math.random() * 6) + "px";
confetti.style.height = confetti.style.width;
confetti.style.position = "absolute";
confetti.style.top = "-10px";
confetti.style.animation = `fall ${2 + Math.random() * 3}s linear forwards`;

document.body.appendChild(confetti);

setTimeout(() => {
confetti.remove();
}, 5000);
}
}

// =========================
// RANDOM COLOR
// =========================

function randomColor() {
const colors = [
"#ec4899",
"#8b5cf6",
"#facc15",
"#38bdf8",
"#22c55e",
"#ffffff"
];

return colors[Math.floor(Math.random() * colors.length)];
}

// =========================
// EXTRA SPARKLE
// =========================

setInterval(() => {

const sparkle = document.createElement("div");
sparkle.innerHTML = "✨";
sparkle.style.position = "fixed";
sparkle.style.left = Math.random() * 100 + "vw";
sparkle.style.top = Math.random() * 100 + "vh";
sparkle.style.fontSize = "16px";
sparkle.style.opacity = "0.7";
sparkle.style.pointerEvents = "none";
sparkle.style.zIndex = "0";

document.body.appendChild(sparkle);

setTimeout(() => sparkle.remove(), 2000);

}, 600);

// =========================
// KEY ENTER SUPPORT
// =========================

document.addEventListener("keydown", (e) => {
if (e.key === "Enter") {
const safe = document.getElementById("safePage");
if (safe.classList.contains("active")) {
checkPassword();
}
}
});
