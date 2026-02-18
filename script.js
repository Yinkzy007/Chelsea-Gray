const flowerButton = document.getElementById("flowerButton");
const hintText = document.getElementById("hintText");
const roseField = document.getElementById("roseField");
const floatGarden = document.getElementById("floatGarden");

const accoladeMessage = document.getElementById("accoladeMessage");
const messageCard = document.getElementById("messageCard");
const closeMessageBtn = document.getElementById("closeMessage");

const slides = Array.from(document.querySelectorAll(".slide"));
const dotsWrap = document.getElementById("carouselDots");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");

let currentSlide = 0;
let sliderTimer = null;
let showerTimer = null;

function createFloatingGarden() {
  const icons = ["\uD83C\uDF39", "\uD83C\uDF38", "\u2764\uFE0F", "\uD83D\uDC96", "\u2728"];
  for (let i = 0; i < 28; i += 1) {
    const item = document.createElement("span");
    item.className = "float-item";
    item.textContent = icons[Math.floor(Math.random() * icons.length)];
    item.style.left = `${Math.random() * 100}vw`;
    item.style.fontSize = `${12 + Math.random() * 18}px`;
    item.style.animationDelay = `${Math.random() * 10}s`;
    item.style.setProperty("--dur", `${12 + Math.random() * 14}s`);
    floatGarden.appendChild(item);
  }
}

function createDots() {
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => {
      showSlide(index);
      restartSlider();
    });
    dotsWrap.appendChild(dot);
  });
}

function updateDots() {
  const dots = dotsWrap.querySelectorAll(".dot");
  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

function showSlide(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
  });
  updateDots();
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function previousSlide() {
  showSlide(currentSlide - 1);
}

function restartSlider() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(nextSlide, 4200);
}

function makeParticle(startX, startY, endX, endY, durationMs) {
  const particle = document.createElement("span");
  const symbols = [
    "\uD83C\uDF39",
    "\uD83C\uDF3A",
    "\uD83D\uDC96",
    "\u2764\uFE0F",
    "\uD83D\uDC98",
    "\uD83C\uDF38"
  ];
  const symbol = symbols[Math.floor(Math.random() * symbols.length)];
  const rotation = Math.floor(Math.random() * 720 - 360);
  const size = 18 + Math.random() * 24;

  particle.className = "love-pop";
  particle.textContent = symbol;
  particle.style.fontSize = `${size}px`;
  particle.style.setProperty("--sx", `${startX.toFixed(1)}px`);
  particle.style.setProperty("--sy", `${startY.toFixed(1)}px`);
  particle.style.setProperty("--ex", `${endX.toFixed(1)}px`);
  particle.style.setProperty("--ey", `${endY.toFixed(1)}px`);
  particle.style.setProperty("--rot", `${rotation}deg`);
  particle.style.setProperty("--dur", `${(durationMs / 1000).toFixed(2)}s`);

  roseField.appendChild(particle);
  setTimeout(() => particle.remove(), durationMs + 100);
}

function burstFromButton(count) {
  const rect = flowerButton.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 110 + Math.random() * (window.innerWidth * 0.42);
    const endX = centerX + Math.cos(angle) * distance;
    const endY = centerY + Math.sin(angle) * distance - Math.random() * 120;
    const duration = 1350 + Math.random() * 1450;
    makeParticle(centerX, centerY, endX, endY, duration);
  }
}

function ambientPop() {
  const count = 2 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i += 1) {
    const startX = Math.random() * window.innerWidth;
    const startY = window.innerHeight + 30 + Math.random() * 70;
    const endX = startX + (Math.random() - 0.5) * 220;
    const endY = -120 - Math.random() * (window.innerHeight * 0.5);
    const duration = 2300 + Math.random() * 2200;
    makeParticle(startX, startY, endX, endY, duration);
  }
}

function startLoveShower() {
  if (showerTimer !== null) return;
  showerTimer = setInterval(ambientPop, 260);
}

function showAccoladeMessage() {
  accoladeMessage.classList.add("show");
  messageCard.classList.remove("pop");
  void messageCard.offsetWidth;
  messageCard.classList.add("pop");
}

function celebrate() {
  burstFromButton(90);
  setTimeout(() => burstFromButton(60), 180);
  setTimeout(() => burstFromButton(48), 350);

  flowerButton.classList.add("pressed");
  hintText.textContent = "Flowers delivered. Tap the card close button when done reading.";

  startLoveShower();
  showAccoladeMessage();
}

if (slides.length) {
  createDots();
  showSlide(0);
  restartSlider();

  prevSlideBtn.addEventListener("click", () => {
    previousSlide();
    restartSlider();
  });

  nextSlideBtn.addEventListener("click", () => {
    nextSlide();
    restartSlider();
  });
}

closeMessageBtn.addEventListener("click", () => {
  accoladeMessage.classList.remove("show");
});

accoladeMessage.addEventListener("click", (event) => {
  if (event.target === accoladeMessage) {
    accoladeMessage.classList.remove("show");
  }
});

flowerButton.addEventListener("click", celebrate);
createFloatingGarden();
