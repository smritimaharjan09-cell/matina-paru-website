
// PERSONALIZE YOUR WEBSITE HERE
const SETTINGS = {
  boyfriendName: "PINTU",
  yourName: "PUNTU"
};

// Display the names in the love letter.
document.getElementById("hisNameLetter").textContent =
  SETTINGS.boyfriendName;

document.getElementById("yourNameSign").textContent =
  SETTINGS.yourName;


// CHANGE BETWEEN WEBSITE PAGES
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(section => {
    section.classList.remove("active");
  });

  const next = document.getElementById(id);

  if (next) {
    next.classList.add("active");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// CONNECT THE PAGE NAVIGATION BUTTONS
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.next);
  });
});


// CREATE FLOATING HEARTS
function floatHearts(count = 18) {
  const holder = document.getElementById("floatingHearts");

  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");

    heart.className = "float-heart";

    heart.textContent = ["♡", "♥", "✿"][
      Math.floor(Math.random() * 3)
    ];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
      (16 + Math.random() * 22) + "px";

    heart.style.animationDuration =
      (4 + Math.random() * 4) + "s";

    holder.appendChild(heart);

    window.setTimeout(() => heart.remove(), 8500);
  }
}


// ADD A SMALL FLOATING HEART REGULARLY
window.setInterval(() => floatHearts(1), 2200);


// YES BUTTON
const answer = document.getElementById("answerMessage");

document.getElementById("yesButton").addEventListener("click", () => {
  answer.textContent =
    "You just made my heart the happiest. Here's to us, today and always! ♡";

  floatHearts(45);

  window.setTimeout(() => {
    showScreen("ending");
  }, 2400);
});


// HUG BUTTON
document.getElementById("hugButton").addEventListener("click", () => {
  answer.textContent =
    "A big warm hug, travelling all the way to you. 🤍";

  floatHearts(12);
});


// REPLAY BUTTON
document.getElementById("replayButton").addEventListener("click", () => {
  answer.textContent = "";
  showScreen("intro");
});


// BACKGROUND MUSIC BUTTON
const song = document.getElementById("ourSong");
const musicButton = document.getElementById("musicToggle");

musicButton.addEventListener("click", async () => {
  if (song.paused) {
    try {
      await song.play();

      musicButton.textContent = "♫ Pause our song";

      musicButton.setAttribute("aria-pressed", "true");

    } catch (error) {
      musicButton.textContent = "Add your song first";
    }

  } else {
    song.pause();

    musicButton.textContent = "♫ Play our song";

    musicButton.setAttribute("aria-pressed", "false");
  }
});
