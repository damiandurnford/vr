# BREACH

Run `npm ci` on a fresh checkout, then `npm start` with Python 3 available. Open http://127.0.0.1:8080 in Chrome. Three.js loads locally. Voice lines depend on browser speech synthesis.

## Mission

After red alert, press E or walk to the front of the bridge. Follow the lit path. Stand two or three metres from each terminal, read its sequence, aim at one number at a time and press E. A wrong input resets the sequence. Restore power, reach the transporter and purge the alien core.

WASD moves. Mouse or arrow keys aim. Click or Space freezes for seven seconds. G or right click throws. Cyan diamonds refill grenades. Each boarder contributes 10% breach. Only direct grenade hits remove them. On the hostile vessel each hit sends another boarder home. Loss occurs at 100% breach or zero suit integrity. Escape pauses desktop play.

## Quest

Use a secure WebXR origin. With an authorized USB debugging connection and Android platform tools, run `adb reverse tcp:8080 tcp:8080` and open http://localhost:8080 in the headset browser. Alternatively serve the web files and Three.js build directory over trusted HTTPS. Select Enter VR (supports both **Hand Mode** and **Controller Mode**).

- **Bridge Exit:** After Red Alert, **turn around (180°)**—the sliding opening doors behind you reveal the aft turbolift.
- **Hand Mode:**
  - **FinJ (Finger Joystick, Left Hand):** Move in the direction your index finger points; small tilt (45°) moves slowly, full tilt (90°) moves faster. Move your right hand close to your left hand to **Sprint**.
  - **Crouch:** Pinch both fingers (thumb + index on both hands) and lower.
  - **Jump:** Flick both hands upward in the air.
  - **Gun (Phaser):** Make a gun shape (index + thumb up, other fingers curled) on your right hand to materialize the phaser; curl index slightly to fire.
  - **Grenade:** Make a fist on your right hand to materialize a grenade; open during a forward throw to release.
- **Controller Mode:**
  - **Move:** Left thumbstick (press thumbstick or bring controllers close together to **Sprint**).
  - **Crouch:** Hold both triggers and lower.
  - **Jump:** Flick both controllers upward in the air.
  - **Gun (Phaser):** Hold Right **Grip** to materialize the phaser; pull **Trigger** to fire.
  - **Grenade:** Hold Right **Grip + Trigger** to materialize a grenade; release Trigger while swinging to throw.

Look at each numbered switch for 0.65 seconds. Check your wrists for status. The route runs left to right from Engineering to the transporter. ▲ is your position and ! indicates a boarder.

## Verification and assets

With the server running and Google Chrome installed, run `npm test`. The Playwright test advances timers and positions between checkpoints. It checks freeze, grenade removal, puzzle progression, victory, replay and forced breach loss. It does not measure headset performance or validate physical gestures.

Harbinger.blend is the editable ship. ship.py regenerates the Blender project and ship.json from scratch, overwriting both. The runtime loads ship.json. The rest of the world is procedural Three.js geometry.
