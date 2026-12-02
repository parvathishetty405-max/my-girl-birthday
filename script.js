"use strict";

// Replace the text in this variable to make the letter your own.
const birthdayLetter = `Happy birthday, my dearest Lavanya!

I hope you know how grateful I am that the universe put you in my life. You have this beautiful way of making everything feel lighter — a silly little story, a late-night chat, or just being right there when I need you.

Thank you for being my safe place, my loudest laugh, my favourite person to do absolutely nothing with, and the friend who makes every version of life a little sweeter. I hope this new year gives back even a fraction of all the love you give to everyone around you.

You deserve the gentlest days, the biggest dreams, and all the happiness your heart can hold. Wherever life takes us, I will always be cheering for you, showing up for you, and saving you the very best seat beside me.

I love you more than this little page could ever say.`;

// The WhatsApp photos stay in assets under their original filenames; edit captions here if desired.
const photoMoments = [
  { src: "assets/WhatsApp Image 2026-12-02 at 11.32.41 PM.jpeg", alt: "Lavanya and her friend together as children", caption: "My favourite kind of day" },
  { src: "assets/WhatsApp Image 2026-12-02 at 11.32.54 PM.jpeg", alt: "Lavanya and her friend wearing blue sarees outdoors", caption: "Us, being us" },
  { src: "assets/WhatsApp Image 2026-12-02 at 11.33.06 PM.jpeg", alt: "Two friends smiling together in a selfie", caption: "A memory I keep close" },
  { src: "assets/WhatsApp Image 2026-12-02 at 11.33.11 PM.jpeg", alt: "Lavanya and her friend taking a selfie", caption: "Always better together" }
];

const gallery = document.querySelector("#photo-gallery");
const dialog = document.querySelector("#photo-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogCaption = document.querySelector("#dialog-caption");
const envelope = document.querySelector("#envelope");
const letter = document.querySelector("#birthday-letter");
const letterPreview = document.querySelector("#letter-preview");
const letterBody = document.querySelector("#letter-body");
const audio = document.querySelector("#birthday-music");
const musicButton = document.querySelector("#music-toggle");
const musicFileInput = document.querySelector("#music-file");
const musicLabel = document.querySelector("#music-label");
const musicStatus = document.querySelector("#music-status");

function renderGallery() {
  photoMoments.forEach((moment) => {
    const card = document.createElement("button");
    card.className = "photo-card";
    card.type = "button";
    card.setAttribute("aria-label", `Enlarge photo: ${moment.caption}`);

    const image = document.createElement("img");
    image.className = "photo-image";
    image.src = moment.src;
    image.alt = moment.alt;
    image.loading = "lazy";

    const caption = document.createElement("span");
    caption.className = "photo-caption";
    caption.textContent = moment.caption;

    card.append(image, caption);
    card.addEventListener("click", () => {
      dialogImage.src = moment.src;
      dialogImage.alt = moment.alt;
      dialogCaption.textContent = moment.caption;
      dialog.showModal();
    });
    gallery.append(card);
  });
}

function renderLetter() {
  const paragraphs = birthdayLetter.split(/\n\s*\n/);
  letterPreview.textContent = paragraphs[0];
  paragraphs.forEach((paragraph) => {
    const element = document.createElement("p");
    element.textContent = paragraph;
    letterBody.append(element);
  });
}

renderGallery();
renderLetter();

envelope.addEventListener("click", () => {
  const isOpen = envelope.getAttribute("aria-expanded") === "true";
  envelope.setAttribute("aria-expanded", String(!isOpen));
  envelope.classList.toggle("is-open", !isOpen);
  letter.hidden = isOpen;
  document.querySelector("#envelope-hint").textContent = isOpen
    ? "click the envelope to open your letter"
    : "a little note, with all my love";
});

document.querySelectorAll(".appreciation-card").forEach((card) => {
  card.addEventListener("click", () => {
    const isOpen = card.getAttribute("aria-expanded") === "true";
    card.setAttribute("aria-expanded", String(!isOpen));
    card.querySelector(".card-reveal").hidden = isOpen;
  });
});

document.querySelector("#sealed-note").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const isOpen = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isOpen));
  document.querySelector("#miss-message").hidden = isOpen;
  button.querySelector(".note-arrow").textContent = isOpen ? "↗" : "♡";
});

const giftButton = document.querySelector("#gift-button");
const giftReveal = document.querySelector("#final-message");
const giftReplay = document.querySelector("#gift-replay");
const giftHint = document.querySelector("#gift-hint");

function scatterBirthdayMagic() {
  const colors = ["#d9c2f0", "#f4bfd4", "#ffffff", "#a886c6", "#e7c8f0", "#f8d8e6", "#c9a7e7"];
  const bounds = giftButton.getBoundingClientRect();
  const originX = bounds.left + bounds.width / 2;
  const originY = bounds.top + bounds.height / 2;
  const symbols = ["♡", "♥", "✦", "✧", "✿", "❀", "⋆"];
  const particles = [];

  for (let index = 0; index < 104; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 130 + Math.random() * 430;
    const particle = document.createElement("span");
    const size = 6 + Math.random() * 9;
    particle.className = "celebration-particle celebration-particle--sprinkle";
    particle.style.backgroundColor = colors[index % colors.length];
    particle.style.width = `${size}px`;
    particle.style.height = `${size * (1.1 + Math.random() * 0.7)}px`;
    particle.style.setProperty("--origin-x", `${originX}px`);
    particle.style.setProperty("--origin-y", `${originY}px`);
    particle.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);
    particle.style.setProperty("--spin", `${Math.random() * 900 - 450}deg`);
    particle.style.setProperty("--flight-time", `${1.7 + Math.random() * 1.1}s`);
    particle.style.animationDelay = `${Math.random() * 0.16}s`;
    particles.push(particle);
  }

  for (let index = 0; index < 46; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 100 + Math.random() * 390;
    const particle = document.createElement("span");
    particle.className = "celebration-particle celebration-particle--symbol";
    particle.textContent = symbols[index % symbols.length];
    particle.style.color = colors[index % colors.length];
    particle.style.setProperty("--particle-size", `${15 + Math.random() * 16}px`);
    particle.style.setProperty("--origin-x", `${originX}px`);
    particle.style.setProperty("--origin-y", `${originY}px`);
    particle.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);
    particle.style.setProperty("--spin", `${Math.random() * 180 - 90}deg`);
    particle.style.setProperty("--flight-time", `${1.9 + Math.random() * 1.1}s`);
    particle.style.animationDelay = `${Math.random() * 0.2}s`;
    particles.push(particle);
  }

  const fragment = document.createDocumentFragment();
  particles.forEach((particle) => {
    particle.setAttribute("aria-hidden", "true");
    particle.addEventListener("animationend", () => particle.remove(), { once: true });
    window.setTimeout(() => particle.remove(), 3400);
    fragment.append(particle);
  });
  document.body.append(fragment);
}

function openBirthdayGift() {
  if (giftButton.getAttribute("aria-expanded") === "true") return;
  giftButton.setAttribute("aria-expanded", "true");
  giftButton.classList.add("is-open");
  giftHint.textContent = "a wish from my heart to yours";
  scatterBirthdayMagic();
  window.setTimeout(() => {
    giftReveal.hidden = false;
  }, 720);
}

giftButton.addEventListener("click", openBirthdayGift);
giftReplay.addEventListener("click", () => {
  if (giftReplay.disabled) return;
  giftReplay.disabled = true;
  giftButton.setAttribute("aria-expanded", "false");
  giftButton.classList.remove("is-open");
  giftReveal.hidden = true;
  giftHint.textContent = "tap the gift to open your surprise";
  document.querySelectorAll(".celebration-particle").forEach((particle) => particle.remove());
  window.setTimeout(() => {
    openBirthdayGift();
    giftReplay.disabled = false;
  }, 720);
});

document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  dialogImage.removeAttribute("src");
});

// Choose your own assets/music.mp3 (or another audio file) when prompted. Nothing plays before a tap.
let musicIsPlaying = false;
function resetMusicSelection() {
  if (audio.src.startsWith("blob:")) URL.revokeObjectURL(audio.src);
  audio.removeAttribute("src");
  audio.load();
  musicIsPlaying = false;
  musicButton.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "Choose our song";
}

musicButton.addEventListener("click", async () => {
  if (musicIsPlaying) {
    audio.pause();
    musicIsPlaying = false;
    musicButton.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Play our song";
    musicStatus.textContent = "Music paused.";
    return;
  }

  if (!audio.src) {
    musicStatus.textContent = "Choose your own song (for example, assets/music.mp3) from your device.";
    musicFileInput.click();
    return;
  }

  try {
    await audio.play();
    musicIsPlaying = true;
    musicButton.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "Pause our song";
    musicStatus.textContent = "Music is playing.";
  } catch {
    resetMusicSelection();
    musicStatus.textContent = "Could not play that song. Please choose a supported audio file.";
  }
});

musicFileInput.addEventListener("change", async () => {
  const [file] = musicFileInput.files;
  musicFileInput.value = "";
  if (!file) return;

  if (audio.src.startsWith("blob:")) URL.revokeObjectURL(audio.src);
  audio.src = URL.createObjectURL(file);
  try {
    await audio.play();
    musicIsPlaying = true;
    musicButton.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "Pause our song";
    musicStatus.textContent = "Music is playing.";
  } catch {
    resetMusicSelection();
    musicStatus.textContent = "Could not play that song. Please choose a supported audio file.";
  }
});

audio.addEventListener("ended", () => {
  musicIsPlaying = false;
  musicButton.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "Play our song";
  musicStatus.textContent = "Music finished.";
});
