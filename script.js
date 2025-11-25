/* final terminal engine with boot animation, ascii logo, and themes */
const ARTWORKS = [
  "art/aglaea123.png",
  "art/cat-on-a-pen.jpg",
  "art/F3erjm_bYAAhtyA.jpeg",
  "art/Timefin.png",
  "art/Untitled5_20240217210958.png",
  "art/Untitled67_20220904161021.jpg",
  "art/Untitled70_20220913185617.jpg",
  "art/westfarmreal.png"
];

const terminal = document.getElementById("terminal");

// STATE
let command = "";
let history = [];
let historyIndex = -1;
let ready = false; // false until boot finishes

const cursorHTML = `<span class="cursor"></span>`;

/* ---------- ASCII LOGO (user-provided) ---------- */
const ASCII_LOGO = `
                                                           
                                                           
 $$$$$$\\   $$$$$$\\  $$$$$$\\  $$$$$$$\\   $$$$$$\\  $$\\   $$\\ 
$$  __$$\\ $$  __$$\\ \\____$$\\ $$  __$$\\  \\____$$\\ $$ |  $$ |
$$ /  $$ |$$ |  \\__|$$$$$$$ |$$ |  $$ | $$$$$$$ |$$ |  $$ |
$$ |  $$ |$$ |     $$  __$$ |$$ |  $$ |$$  __$$ |$$ |  $$ |
$$$$$$$  |$$ |     \\$$$$$$$ |$$ |  $$ |\\$$$$$$$ |\\$$$$$$$ |
$$  ____/ \\__|      \\_______|\\__|  \\__| \\_______| \\____$$ |
$$ |                                             $$\\   $$ |
$$ |                                             \\$$$$$$  |
\\__|                                              \\______/ 
ver 1.0
`;

/* ---------- BOOT LINES (medium length) ---------- */
const BOOT_LINES = [
  "[  OK  ] Initializing system...",
  "[  OK  ] Loading kernel modules...",
  "[  OK  ] Checking disk: /dev/sda1",
  "[  OK  ] Starting network manager...",
  "[  OK  ] Mounting virtual filesystem...",
  "[  OK  ] Starting GPU drivers...",
  "[  OK  ] Applying user theme...",
  "[  OK  ] Launching PranayOS Terminal..."
];

/* ---------- WELCOME TEXT ---------- */
const WELCOME_TEXT = [
  "Welcome to P. Pranay's Portfolio",
  "Type 'help' to get started.",
  ""
];


/* ---------- UTILITIES ---------- */
function scrollBottom() {
  window.scrollTo(0, document.body.scrollHeight);
}
function createPromptLine() {
  // create a new prompt line and return the newly-created input span element
  const prompt = `\npranay@portfolio:~$ `;
  terminal.insertAdjacentHTML("beforeend", `${prompt}<span class="input"></span>${cursorHTML}`);
  scrollBottom();
  const inputs = document.querySelectorAll(".input");
  return inputs[inputs.length - 1];
}

/* ---------- BOOT ANIMATION ---------- */
function printLine(text, cls = "") {
  // append a line (not interactive)
  if (cls) terminal.insertAdjacentHTML("beforeend", `<span class="${cls}">${text}</span>\n`);
  else terminal.insertAdjacentText("beforeend", text + "\n");
  scrollBottom();
}

function typeLines(lines, index = 0, delay = 180, onComplete = null) {
  if (index >= lines.length) {
    if (onComplete) onComplete();
    return;
  }
  const line = lines[index];
  // type the line character-by-character for realism
  let i = 0;
  const step = () => {
    if (i <= line.length) {
      // replace last line or append char
      const current = document.querySelector(".boot-typing");
      if (!current) {
        terminal.insertAdjacentHTML("beforeend", `<span class="boot-typing muted"></span>\n`);
      }
      const el = document.querySelectorAll(".boot-typing");
      const last = el[el.length - 1];
      last.textContent = line.slice(0, i);
      scrollBottom();
      i++;
      setTimeout(step, 12 + Math.random() * 20);
    } else {
      // finalize this line (remove boot-typing class)
      const all = document.querySelectorAll(".boot-typing");
      const last = all[all.length - 1];
      last.classList.remove("boot-typing");
      last.classList.add("muted");
      setTimeout(() => typeLines(lines, index + 1, delay, onComplete), delay + Math.random() * 1);
    }
  };
  step();
}

/* ---------- THEMES ---------- */
const ALLOWED_THEMES = ["green", "matrix", "red", "amber", "white"];
function applyTheme(name, persist = true) {
  name = String(name || "").toLowerCase();
  if (!ALLOWED_THEMES.includes(name)) return false;
  document.body.classList.remove(...ALLOWED_THEMES.map(t => `theme-${t}`));
  document.body.classList.add(`theme-${name}`);
  if (persist && window.localStorage) localStorage.setItem("terminal-theme", name);
  return true;
}

/* ---------- COMMAND HANDLER ---------- */
function handleCommand(cmd) {
  const c = (cmd || "").toLowerCase().trim();
  if (!c) return "";

  const parts = c.split(/\s+/);
  const base = parts[0];

  switch (base) {

    case "help":
      return [
        `<pre>`,
        "Commands:",
        "help                - commands available",
        "about               - who am I",
        "skills              - my skills",
        "hobbies             - stuff I do for fun",
        "projects            - projects list",
        "contact             - contact info",
        "art                 - open art gallery",
        "gallery             - open art gallery",
        "theme <name>           - change theme (green, matrix, red, amber, white)",
        "clear               - clear the screen",
        `</pre>`
      ].join("\n");

    case "art":
    case "arts":
    case "gallery":
      return `
      <div class="art-grid">
        ${ARTWORKS.map(src => `
          <div class="art-item">
            <img src="${src}" class="art-thumb" data-full="${src}" />
          </div>
        `).join("")}
      </div>
      `;
    case "about":
      return "I'm P. Pranay — an ML enthusiast, digital artist, graphic designer, and web developer.\nI love digital art, I'm curious about tech, passionate about AI/ML, enjoy web dev, dabble in game dev, and explore cybersecurity and homelabbing on the side. :)";
    case "skills":
      return "Skills:\n- Python\n- React.js, JavaScript\n- C\n- Java";
    case "projects":
      return "Projects:\n1. Tweet Sentiment Analysis\n2. Fake News Detection\n3. Spotify Roast Generator\n4. Solar System Spotify Visualizer";
    case "contact":
return (
  "Email: <a href='mailto:pakapranay842@gmail.com' target='_blank'>pakapranay842@gmail.com</a>\n" +
  "GitHub: <a href='https://github.com/pranaypaka' target='_blank'>github.com/pranaypaka</a>\n" +
  "LinkedIn: <a href='https://in.linkedin.com/in/pranaypaka' target='_blank'>linkedin.com/in/pranaypaka</a>"
);
    case "hobbies":
      return "Digital Art, Listening to music, Cybersec, Building useless but fun stuff :P";
    case "clear":
      terminal.innerHTML = "";
      return "";
    case "theme":
      if (parts.length < 2) {
        return "Usage: theme <name>\nAvailable: " + ALLOWED_THEMES.join(", ");
      } else {
        const chosen = parts[1].toLowerCase();
        if (applyTheme(chosen)) return `Theme changed to '${chosen}'`;
        else return `Unknown theme '${chosen}'. Available: ${ALLOWED_THEMES.join(", ")}`;
      }
    default:
      return `Command not found: ${cmd}\nType 'help' for commands.`;
  }
}

/* ---------- INPUT / INTERACTION ---------- */
function getCurrentInputSpan() {
  const list = document.querySelectorAll(".input");
  return list[list.length - 1] || null;
}

document.addEventListener("keydown", (e) => {
  // Ignore input until boot finished
  if (!ready) return;

  const inputSpan = getCurrentInputSpan();
  if (!inputSpan) return;

  // BACKSPACE
  if (e.key === "Backspace") {
    e.preventDefault();
    if (command.length > 0) {
      command = command.slice(0, -1);
      inputSpan.textContent = command;
    }
    return;
  }

  // ENTER
  if (e.key === "Enter") {
    e.preventDefault();

    // remove only the last cursor on the screen
    const cursors = document.querySelectorAll(".cursor");
    if (cursors.length) cursors[cursors.length - 1].remove();

    terminal.insertAdjacentText("beforeend", "\n");

const output = handleCommand(command);
if (output) terminal.insertAdjacentHTML("beforeend", output + "<br>");


    history.push(command);
    historyIndex = history.length;
    command = "";

    // render new prompt
    createPromptLine();
    return;
  }

  // ARROW UP / DOWN (history)
  if (e.key === "ArrowUp") {
    e.preventDefault();
    if (history.length === 0) return;
    if (historyIndex <= 0) historyIndex = history.length - 1;
    else historyIndex--;
    command = history[historyIndex] || "";
    const cur = getCurrentInputSpan();
    if (cur) cur.textContent = command;
    return;
  }
  if (e.key === "ArrowDown") {
    e.preventDefault();
    if (history.length === 0) return;
    if (historyIndex >= history.length - 1) historyIndex = 0;
    else historyIndex++;
    command = history[historyIndex] || "";
    const cur = getCurrentInputSpan();
    if (cur) cur.textContent = command;
    return;
  }

  // Printable characters
  if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
    command += e.key;
    inputSpan.textContent = command;
    scrollBottom();
    return;
  }
});

/* ---------- STARTUP SEQUENCE ---------- */
function startup() {
  // restore theme if set
  const saved = window.localStorage ? localStorage.getItem("terminal-theme") : null;
  if (saved && ALLOWED_THEMES.includes(saved)) applyTheme(saved, false);

  // boot: type boot lines, then print ASCII logo, then welcome, then prompt
typeLines(BOOT_LINES, 0, 1, () => {
  setTimeout(() => {

    // print ascii logo
    terminal.insertAdjacentText("beforeend", ASCII_LOGO + "\n");
const tri = document.getElementById("topRightInfo");
tri.style.display = "block";   // ← first show
setTimeout(() => {
  tri.style.opacity = "1";     // ← then fade in
}, 50);

    document.getElementById("pokemonContainer").style.display = "inline-block";


    // 🎵 start music right after ASCII is shown
    const bgm = document.getElementById("bgm");
    if (bgm) {
     bgm.volume = 0.10; // 👈 set volume here (0.0 to 1.0)
      bgm.play();
}   


    // welcome text
    WELCOME_TEXT.forEach(l => terminal.insertAdjacentText("beforeend", l + "\n"));
    document.getElementById("pokemonSprite").style.display = "block";


    // now allow typing
    ready = true;

    // show prompt
    createPromptLine();

  }, 260);
});
}

// ⭐ Celebi cry on click
document.addEventListener("DOMContentLoaded", () => {
  const sprite = document.getElementById("pokemonSprite");
  const cry = document.getElementById("celebiCry");

  sprite.addEventListener("click", () => {
    cry.currentTime = 0; // restart sound if already playing
    cry.volume = 0.2;    // adjust volume (0.0 — 1.0)
    cry.play();
  });
});

// Fullscreen Art Preview
document.addEventListener("click", (e) => {
  // When thumbnail clicked
  if (e.target.classList && e.target.classList.contains("art-thumb")) {
    const src = e.target.getAttribute("data-full");
    const overlay = document.getElementById("artPreviewOverlay");
    const img = document.getElementById("artPreviewImg");

    img.src = src;
    overlay.classList.add("active");
  }

  // When overlay clicked → close
  if (e.target.id === "artPreviewOverlay") {
    e.target.classList.remove("active");
  }
});

/* run */
startup();
