const birthdays = {
  chai: {
    name: "Raviraj aka Thalapathy",
    deadline: new Date(2026, 11, 26, 11, 59, 0, 0),
    intro: "Maharaja Sayajirao University (MSU) ki masti, chai ki chuski aur doston wali bakchodi—today is all about you. Dher saara pyar, love aur birthday wish! 🎂",
    gifts: [
      { title: "Gift 1: Chai break ☕", message: "Ek unlimited chai break, doston ke saath. Bill birthday boy ke naam pe—mazaak kar rahe hain, treat teri hai! 😄" },
      { title: "Gift 2: MSU memories 🎓", message: "MSU ki yaadein, canteen ki chai aur woh legendary bakchodi—sab tere birthday ke naam!" },
      { title: "Gift 3: Thalapathy mode ⭐", message: "Aaj ka special power: har plan tera, har dost ready, aur cake ka pehla slice tera!" }
    ],
    scratchPrizes: [
      { title: "🥳 Birthday coupon!", message: "Aaj ki chai meri taraf se—bas birthday wali smile ke saath." },
      { title: "🎉 Secret prize!", message: "Ek full day of dosti, pyar, love aur zero boring lectures." }
    ],
    memes: [
      "Maharaja Sayajirao University (MSU) ki bakchodi, ladkiya tadna aur chai pe charcha... Raviraj ke birthday par pyar, love, wish, bakchodi aur chutiyapa unlimited! 😂",
      "Class ka plan: padhai. Thalapathy ka plan: chai, doston ki bakchodi aur thoda sa chutiyapa. Birthday wish ke saath pyar aur love bhi unlimited! ☕",
      "MSU mein attendance kam, chai ke rounds zyada—Raviraj ki dosti mein pyar, love, wish, bakchodi aur chutiyapa full power! 🎓",
      "Aaj Thalapathy bolega 'bas ek chai' aur gang bolegi 'ek aur!' Birthday wish mein pyar, love, bakchodi aur chutiyapa—sab double! 😄"
    ]
  },
  krushi: {
    name: "Renish",
    deadline: new Date(2026, 11, 25, 11, 59, 0, 0),
    intro: "Somnath Science Academy ki yaadein, waha ki masti aur doston wali bakchodi—Renish, tera din aa gaya! Dher saara pyar, love aur birthday wish! 🎂",
    gifts: [
      { title: "Gift 1: Old-school memories 📚", message: "Somnath Science Academy ki masti, purane doston ki yaadein aur ek birthday wali smile—sab tere liye!" },
      { title: "Gift 2: Homework holiday 🎉", message: "Aaj ke liye homework, tension aur jaldi uthna cancel. Bas cake, dosti aur full masti!" },
      { title: "Gift 3: Best buddy pass 🎟️", message: "Ek pass for old-school stories, hasi-mazaak aur woh legendary bakchodi—kabhi bhi redeem kar lena." }
    ],
    scratchPrizes: [
      { title: "🥳 Birthday coupon!", message: "Ek treat aur school ke purane kisse—dono pakke!" },
      { title: "😴 Secret prize!", message: "Aaj ki saari thakaan ka ilaaj: cake khao aur so ja na bhai." }
    ],
    memes: [
      "Somnath Science Academy ki masti yaad hai? Padhai baad mein, pehle doston ki bakchodi! Renish ke liye pyar, love, wish, bakchodi aur chutiyapa—so ja na bhai! 😂",
      "School mein: 'kal se pakka padhai.' Aaj birthday hai, toh pyar, love, wish, bakchodi aur chutiyapa ka full attendance—so ja na bhai! 📚",
      "Somnath Science Academy ke dost mil jaayein toh purani masti aur bakchodi auto-start! Renish, pyar, love, wish, bakchodi aur chutiyapa tere naam—so ja na bhai! 😄",
      "Birthday plan: cake khao, school ke kisse sunao, phir bolo 'bas 5 minute aur.' Pyar, love, wish, bakchodi aur chutiyapa—so ja na bhai! 🎂"
    ]
  }
};

const $ = (id) => document.getElementById(id);
const pad = (value) => String(value).padStart(2, "0");
let activeBirthday;
let memeIndex = -1;

function showBirthday(birthday) {
  activeBirthday = birthday;
  $("code-gate").hidden = true;
  $("birthday-content").hidden = false;
  $("birthday-name").textContent = birthday.name;
  $("birthday-intro").textContent = birthday.intro;
  $("birthday-date").textContent = new Intl.DateTimeFormat("en", {
    dateStyle: "full",
    timeStyle: "short"
  }).format(birthday.deadline) + " · your local time";
  $("local-time").textContent = new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(birthday.deadline);
  document.title = `Happy Birthday ${birthday.name}!`;
  renderGifts(birthday.gifts);
  renderScratchCards(birthday.scratchPrizes);
  showNextMeme();
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
}

function renderGifts(gifts) {
  $("gift-grid").replaceChildren(...gifts.map((gift, index) => {
    const card = document.createElement("article");
    card.className = "surprise-card";
    const title = document.createElement("h3");
    title.textContent = gift.title;
    const intro = document.createElement("p");
    intro.className = "card-intro";
    intro.textContent = "Tap the present to open your surprise.";
    const wrap = document.createElement("div");
    wrap.className = "gift-wrap";
    const button = document.createElement("button");
    button.className = "gift-button";
    button.type = "button";
    button.setAttribute("aria-expanded", "false");
    const emoji = document.createElement("span");
    emoji.className = "gift-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = "🎁";
    const hint = document.createElement("span");
    hint.className = "gift-hint";
    hint.textContent = "Open gift";
    button.append(emoji, hint);
    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      message.hidden = isOpen;
      emoji.textContent = isOpen ? "🎁" : "🎉";
      hint.textContent = isOpen ? "Open gift" : "Surprise unlocked!";
      if (!isOpen) celebrate();
    });
    const message = document.createElement("div");
    message.className = "gift-message";
    message.hidden = true;
    message.textContent = gift.message;
    message.id = `gift-message-${index}`;
    button.setAttribute("aria-controls", message.id);
    wrap.append(button);
    card.append(title, intro, wrap, message);
    return card;
  }));
}

function renderScratchCards(prizes) {
  $("scratch-grid").replaceChildren(...prizes.map((prize, index) => {
    const card = document.createElement("article");
    card.className = "surprise-card";
    const title = document.createElement("h3");
    title.textContent = `Scratch surprise ${index + 1} ✨`;
    const intro = document.createElement("p");
    intro.className = "card-intro";
    intro.textContent = "Scratch the cover with your finger or mouse to reveal the prize.";
    const area = document.createElement("div");
    area.className = "scratch-area";
    const reveal = document.createElement("div");
    reveal.className = "scratch-prize";
    const prizeTitle = document.createElement("strong");
    prizeTitle.textContent = prize.title;
    const prizeText = document.createElement("span");
    prizeText.textContent = prize.message;
    reveal.append(prizeTitle, prizeText);
    const canvas = document.createElement("canvas");
    canvas.className = "scratch-cover";
    canvas.setAttribute("aria-label", "Scratch to reveal your birthday prize");
    canvas.setAttribute("role", "button");
    canvas.tabIndex = 0;
    const note = document.createElement("p");
    note.className = "scratch-note";
    note.textContent = "Scratch here to uncover your prize";
    area.append(reveal, canvas);
    card.append(title, intro, area, note);
    setupScratchCard(canvas, note);
    return card;
  }));
}

function updateCountdown() {
  const remaining = activeBirthday.deadline.getTime() - Date.now();
  if (remaining <= 0) {
    $("days").textContent = $("hours").textContent = $("minutes").textContent = $("seconds").textContent = "00";
    return;
  }
  const totalSeconds = Math.floor(remaining / 1000);
  $("days").textContent = pad(Math.floor(totalSeconds / 86400));
  $("hours").textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
  $("minutes").textContent = pad(Math.floor((totalSeconds % 3600) / 60));
  $("seconds").textContent = pad(totalSeconds % 60);
}

function showNextMeme() {
  memeIndex = (memeIndex + 1 + Math.floor(Math.random() * (activeBirthday.memes.length - 1))) % activeBirthday.memes.length;
  $("meme-text").textContent = activeBirthday.memes[memeIndex];
}

function celebrate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#f45b91", "#ffbd69", "#8b70e8", "#50c9a7", "#78b8f5"];
  for (let i = 0; i < 32; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.setAttribute("aria-hidden", "true");
    piece.textContent = i % 4 === 0 ? "✦" : "●";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.color = colors[i % colors.length];
    piece.style.fontSize = `${8 + Math.random() * 12}px`;
    piece.style.setProperty("--drift", `${Math.random() * 150 - 75}px`);
    piece.style.animationDelay = `${Math.random() * .45}s`;
    document.body.append(piece);
    window.setTimeout(() => piece.remove(), 3000);
  }
}

function setupScratchCard(canvas, note) {
  const context = canvas.getContext("2d", { willReadFrequently: true });
  let isScratching = false;
  let isDone = false;

  function paintCover() {
    if (isDone) return;
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(bounds.width * pixelRatio));
    canvas.height = Math.max(1, Math.round(bounds.height * pixelRatio));
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const gradient = context.createLinearGradient(0, 0, bounds.width, bounds.height);
    gradient.addColorStop(0, "#9579e8");
    gradient.addColorStop(.5, "#b39af7");
    gradient.addColorStop(1, "#7d67d3");
    context.globalCompositeOperation = "source-over";
    context.fillStyle = gradient;
    context.fillRect(0, 0, bounds.width, bounds.height);
    context.fillStyle = "rgb(255 255 255 / 20%)";
    for (let x = 12; x < bounds.width; x += 24) {
      for (let y = 12; y < bounds.height; y += 24) {
        context.beginPath();
        context.arc(x, y, 1.4, 0, Math.PI * 2);
        context.fill();
      }
    }
    context.fillStyle = "#fff";
    context.font = "800 16px system-ui, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("Scratch here ✨", bounds.width / 2, bounds.height / 2);
    context.globalCompositeOperation = "destination-out";
  }

  function eraseAt(event) {
    const bounds = canvas.getBoundingClientRect();
    context.beginPath();
    context.arc(event.clientX - bounds.left, event.clientY - bounds.top, 22, 0, Math.PI * 2);
    context.fill();
  }

  function revealPrize() {
    if (isDone) return;
    isDone = true;
    canvas.classList.add("is-done");
    context.clearRect(0, 0, canvas.width, canvas.height);
    note.textContent = "Prize revealed—enjoy! 🥳";
    celebrate();
  }

  function checkProgress() {
    if (isDone) return;
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    const stepX = Math.max(1, Math.floor(canvas.width / 48));
    const stepY = Math.max(1, Math.floor(canvas.height / 32));
    let erased = 0;
    let checked = 0;
    for (let y = 0; y < canvas.height; y += stepY) {
      for (let x = 0; x < canvas.width; x += stepX) {
        checked += 1;
        if (pixels[(y * canvas.width + x) * 4 + 3] < 80) erased += 1;
      }
    }
    if (checked && erased / checked > .42) revealPrize();
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (isDone) return;
    isScratching = true;
    canvas.setPointerCapture(event.pointerId);
    eraseAt(event);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (isScratching && !isDone) eraseAt(event);
  });
  canvas.addEventListener("pointerup", () => {
    if (!isScratching) return;
    isScratching = false;
    checkProgress();
  });
  canvas.addEventListener("pointercancel", () => { isScratching = false; });
  canvas.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && !isDone) {
      event.preventDefault();
      revealPrize();
    }
  });
  paintCover();
  window.addEventListener("resize", paintCover);
}

$("code-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const code = $("birthday-code").value.trim().toLowerCase();
  const birthday = birthdays[code];
  if (!birthday) {
    $("code-error").hidden = false;
    $("birthday-code").setAttribute("aria-invalid", "true");
    $("birthday-code").focus();
    return;
  }
  $("code-error").hidden = true;
  $("birthday-code").removeAttribute("aria-invalid");
  showBirthday(birthday);
});

$("next-meme").addEventListener("click", showNextMeme);
