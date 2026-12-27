const games = {
  citadel: {
    title: "3D TOWER MAZE",
    tag: "ENCHANTED KEEP LABYRINTH",
    color: "#f0788e",
    desc: "Ascend the ancient castle keep.",
    footer: "CITADEL / MAZE",
    controls:
      "Choose a castle tier, control placement and display mode in the game menu.",
  },
  apricot: {
    title: "APRICOT",
    tag: "ISLAND SANDBOX",
    color: "#f2a65a",
    desc: "Explore the island.",
    footer: "ISLAND / SANDBOX",
    controls:
      "Desktop: WASD or arrows to move, drag to look, Shift to sprint, E for doors and R to reset. Quest: left stick moves, right stick turns, grip sprints.",
  },
  kingdom: {
    title: "THE LOST KINGDOM",
    tag: "DAWNWATCH",
    color: "#d4ad58",
    desc: "Take the North Road and explore Dawnwatch.",
    footer: "DAWNWATCH / NORTH ROAD",
    controls:
      "Desktop: WASD to move, mouse to look, Shift to sprint, Space to jump, C to crouch, I for inventory, 1 and 2 to equip, Q and E to interact, N to knock. VR settings are available in the game.",
  },
  storm: {
    title: "FIGHT THE STORM",
    tag: "VR ADVENTURE",
    color: "#80a7ff",
    desc: "Walk into a villager to take their place.",
    footer: "CASTLE / VILLAGE",
    controls:
      "WASD or left stick to move, Shift to sprint, E for the drawbridge, B to exit a person, R to reset.",
  },
  tower: {
    title: "THE GLASS TOWER",
    tag: "VR ADVENTURE",
    color: "#bb8dff",
    desc: "Bring the princess safely to the arched gate.",
    footer: "TOWER / RESCUE",
    controls:
      "WASD or left stick to move, mouse or right stick to look and turn, R to reset. Use the game's controls for VR.",
  },
  vista: {
    title: "VISTA",
    tag: "VR EXPLORATION",
    color: "#64d7be",
    desc: "Explore the island.",
    footer: "ISLAND / EXPLORATION",
    controls:
      "Desktop: click to look, WASD to move, Shift to sprint, Q and E to turn, Space to jump or swim, C for seated mode, P to pause.",
  },
};
const key =
  document.documentElement.dataset.game ||
  new URL(".", location.href).pathname.split("/").filter(Boolean).pop();
const g = window.vrOpening || games[key];
if (g) {
  document.title = g.title;
  document.documentElement.style.setProperty("--accent", g.color);
  document.body.innerHTML = `<style>*{box-sizing:border-box}body{margin:0;background:#030810;color:white;font:bold 12px monospace;letter-spacing:2px}#menu{min-height:100dvh;background:linear-gradient(90deg,#020611ed,transparent 76%);padding:6vh 6vw;display:flex;flex-direction:column;justify-content:space-between}header,footer,nav{display:flex;align-items:center;gap:16px}header span,footer span{margin-left:auto}small{color:#aec2d9}i{display:inline-block;width:7px;height:7px;border-radius:50%;background:#70f1ce;box-shadow:0 0 12px #54ffcb;margin-right:10px}b{color:var(--accent)}h1{font:1000 clamp(48px,9.4vw,144px)/.95 Arial,sans-serif;margin:22px 0;letter-spacing:-.055em;transform:scaleX(1.08);transform-origin:left}p{font:16px/1.6 Arial,sans-serif;letter-spacing:.3px;color:#c1cfe1;margin:0 0 32px}button{cursor:pointer;padding:17px 22px;font:inherit;letter-spacing:1.5px;color:white;background:#081428cc;border:1px solid #8297ac;border-radius:3px}button.primary{background:var(--accent);color:#080b10;border-color:transparent}button:hover{filter:brightness(1.3)}button:focus-visible{outline:3px solid white;outline-offset:3px}footer{border-top:1px solid #819ab64a;padding-top:20px;font-size:10px}dialog{background:#071321;color:white;border:1px solid #678;padding:32px;max-width:92vw}dialog::backdrop{background:#010513cc}dialog h2{font: bold 16px monospace;letter-spacing:2px;color:var(--accent)}dialog p{max-width:600px;margin:18px 0 24px}dialog nav{flex-wrap:wrap}@media(max-width:750px){nav{flex-wrap:wrap}button{padding:12px}footer span,header span{display:none}h1{font-size:16vw}#menu{background:#020611ed}}h1{font-size:clamp(40px,7vw,120px);transform:none}@media(max-width:750px){h1{font-size:clamp(36px,9vw,68px)}}</style><section id="menu"><header><svg width="42" height="36" viewBox="0 0 42 36" fill="var(--accent)" aria-hidden="true"><path d="M21 0 42 35 21 24 0 35ZM21 12 11 26 21 20 31 26Z" fill-rule="evenodd"/></svg> VR GAMES <span><i></i>SYSTEM ONLINE</span></header><main><b>02 &nbsp; / &nbsp; ${g.tag}</b><h1>${g.title}</h1><p>${g.desc}</p><nav><button class="primary" id="start">▶ &nbsp; START</button><button id="vr">ENTER VR</button><button id="help">CONTROLS</button></nav></main><footer>${g.footer}<span>WEBXR &nbsp; / &nbsp; CONTROLS</span></footer></section><dialog id="guide"><h2 id="guide-title"></h2><p id="guide-text"></p><nav><button id="open-game" class="primary" hidden>OPEN GAME</button><button id="close">CLOSE</button></nav></dialog>`;
  const guide = document.getElementById("guide"),
    open = document.getElementById("open-game");
  const play = () => {
    location.href = g.playURL?.() || "play.html";
  };
  document.getElementById("start").onclick = play;
  document.getElementById("vr").onclick = () => {
    document.getElementById("guide-title").textContent = "ENTER VR";
    document.getElementById("guide-text").textContent =
      "Open the game in your headset browser, then select its VR button.";
    open.hidden = false;
    guide.showModal();
  };
  document.getElementById("help").onclick = () => {
    document.getElementById("guide-title").textContent = "CONTROLS";
    document.getElementById("guide-text").textContent = g.controls;
    open.hidden = true;
    guide.showModal();
  };
  open.onclick = play;
  document.getElementById("close").onclick = () => guide.close();
  g.setup?.(document.getElementById("menu"));
}
