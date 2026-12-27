# Shared VR modules

Serve the repository root over HTTPS on Quest or localhost on desktop. Keep each game's index.html one level below the collection root for automatic discovery. Escape is the reference implementation. Paths stay relative so the same files work under /vr/.

- For a menu, load a script that sets window.vrOpening before ../opening.js. Supply title, tag, desc, footer, color and controls. Optional setup(menu) inserts game-specific controls. playURL() returns the selected local play page. Existing games keep their built-in menu configuration.
- Copy the import map from escape/play.html. shared/vendor contains the Three.js 0.180.0 ES modules and a bundled GLTFLoader from the same MIT distribution. Keep these versions together.
- Call player(scene, style, {spawn, constrain, select}) once per game page. The player owns the animation loop. Attach enter() to a user gesture. Supply glove and trim colours and optional wire rendering. constrain(position) limits the rig in metres. select(raycaster) handles desktop clicks and XR select events. Games own room geometry and interaction targets.
- pointJoystick() returns a stateful reader. Pass a world-space left index vector, wrist separation in metres and an override flag. Pass null on tracking loss. Defaults for testing are 7° neutral, 14 cm sprint engagement and 19 cm release. The player maps full tilt to 1.45 m/s and sprint to 2.9 m/s. Calibrate on hardware.
- sequence(code) returns a reader with numeric progress, reset, solved and complete results. Only solved should trigger a reward.

Run node --test shared/travel.test.mjs. For the browser test, run python3 -m http.server 8142 --bind 127.0.0.1 from the repository root, then node escape/check.mjs with Chrome and the existing breach Playwright dependencies installed.

On Quest, verify both tracked hands and controller grips, selection rays, neutral drift, diagonal travel, sprint separation, tracking interruption, turn pivot and exit/re-entry. Test every room with both input types. Desktop simulations do not measure headset frame pacing.
