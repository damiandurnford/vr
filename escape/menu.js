let selected = rooms.find((r) => r.id === location.hash.slice(1)) || rooms[0];
window.vrOpening = {
  title: "ESCAPE",
  tag: "ESCAPE ROOMS",
  color: selected.accent,
  desc: "Every room has a secret. Every secret has a way out.",
  footer: "ESCAPE / V0.1",
  controls:
    "Drag to look, WASD to walk, Shift to sprint. Click to interact. Find three numbered clues around the walls and press the matching symbols in order. In VR, use trigger or pinch. Left stick walks, click to sprint, right stick snap turns. With hands, point your left index up, then lean to walk. Bring your right hand close to sprint.",
  playURL: () => "play.html?room=" + selected.id,
  setup(menu) {
    const choices = document.createElement("div");
    choices.id = "choices";
    menu.querySelector("nav").before(choices);
    function select(room) {
      selected = room;
      location.replace("#" + room.id);
      document.documentElement.style.setProperty("--accent", room.accent);
      document.body.style.backgroundImage = "url(assets/" + room.id + ".jpg)";
      for (const [i, b] of [...choices.children].entries())
        b.setAttribute("aria-pressed", rooms[i] === room);
    }
    rooms.forEach((r, i) => {
      const button = document.createElement("button");
      button.innerHTML = "<b>0" + (i + 1) + "</b> " + r.name;
      button.onclick = () => select(r);
      choices.append(button);
    });
    select(selected);
  },
};
