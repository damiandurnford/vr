# The Lost Kingdom

The playable area includes Dawnwatch courtyard, the North Road, Brackenford and Mistwatch. It uses Three.js and Vite. Geometry is generated in code and uses metre units.

## Run on your Mac

Install Node.js 22.12 or newer, then open Terminal in this folder.

```zsh
npm install
npm run dev
```

Open the local address printed by Vite, usually `http://127.0.0.1:5173`. Select **Enter Dawnwatch**. Drag to look around, left-click to interact, and press Escape to return to the menu.

Desktop and tablet gameplay keep the yellow movement ball and blue look ball visible in lower-corner 2×2 control grids. All four cells on each side are equal-sized circles. The left grid has Inventory and the yellow joystick on its top row, then Sprint and Interact. The right grid has the blue joystick and Jump on its top row, then Interact and Crouch. Both Interact cells share the green hand-tap icon and turn red when the crosshair targets an object. Grid spacing respects phone safe areas, and the start panel is centered on narrow phone screens.

Use teal for Inventory, magenta for Sprint, green for Interact, indigo for Jump and orange for Crouch. The left and right joystick balls stay yellow and blue. VR controller and hand labels use the same action colors, with nearby Interact targets highlighted red.

On a phone or tablet, the yellow ball moves and the blue ball looks around. Drag the view to look. Joystick indicators light during active input and follow WASD movement or mouse/touch look input. **Menu** opens the start panel. Tap outside it to resume. Landscape phones keep the title and Menu at the top safe area. Sprint, crouch and inventory buttons toggle on every tap. The Inventory and weapon buttons work by touch, and each control shows its keyboard shortcut. The inventory panel stays in front of the view while you move. Target details stay on the Interact buttons, with no centre-screen interaction prompt. On iPad, the title and Menu button sit 1 cm lower to clear the top system area. The game resizes against iOS's visible viewport when browser chrome changes.

Desktop play shows optional fingerless gauntlets and textured Blender weapons. The bow sits below and left of centre and the arrow follows the string through the draw.

A coloured bullseye target on a stand sits in the courtyard for archery practice.

The compact control icon set uses bold, highlighted bow, arrow, sword, running and low-crawl silhouettes inside the existing coloured controls.

In desktop play, drag the yellow on-screen joystick to move and the blue joystick to look. Mouse clicks on either Weapon button equip or stow the corresponding item.

## Install on iPhone

The project includes a web manifest, a matching browser icon, and PNG icons for iOS Home Screen and installable web app shortcuts. Serve it over HTTPS, open the address in Safari, then choose **Share → Add to Home Screen**. The installed app launches in standalone mode.

The current version is shown beside **THE LOST KINGDOM** on the start screen and in the gameplay HUD. **Refresh** reloads the current page to show the latest version and served build.

To preview the touch layout on a computer, append `?touch=1` to the courtyard address.

For network access from a phone or tablet, use the HTTPS address printed by `npm run quest` as described below. The control layout adapts to portrait and landscape. **Interact** picks up an orb in range, throws a held orb, or changes the beacon light when it is centred in view.

| Desktop | Action |
| --- | --- |
| WASD | Move |
| Mouse drag | Look |
| Left-click | Use the highlighted right-hand interaction. In bow mode, hold to draw and release to fire. |
| Shift | Hold to sprint at 2.2 times walking speed. Double-tap to lock sprint. A single tap while locked unlocks it. |
| Space | Jump |
| C | Toggle crouch. Entering crouch cancels Sprint and clears its lock. |
| E | Use the highlighted interaction. In bow mode, hold to draw and release to fire. |
| I | Toggle the inventory panel |
| 1 | Equip or return the left-hand bow or shield |
| 2 | Equip or return the sword in melee mode |
| Q | Use the left-hand interaction. Bash with an equipped bow or shield. |

Space clears crouch. Q performs a short forward bash with an equipped bow or shield. E uses the right-hand interaction, which draws the arrow in bow mode and slashes with a sword in melee mode. When no weapon action applies, the interaction uses the highlighted object action. Equipping the bow with 1 displays it at screen centre. Press 2 to nock an arrow. A short E draw sends a slower, higher lob. A full draw pulls the arrow onto the crosshair and sends it faster. Holding beyond the draw window makes the bow wobble and fire a misaligned shot automatically.

## Quest 3

Open the app in Meta Quest Browser from a trusted HTTPS address and select **Enter VR**. The desktop browser on the Mac can display the desktop view. Virtual Desktop on macOS generally streams a flat desktop, so use Quest Browser for the initial immersive checks. [Meta's testing guide](https://developers.meta.com/vr/documentation/iwsdk/guides/02-testing-experience/) explains secure origins.

For seated play, enable **Seated mode** on the courtyard menu and sit upright before entering VR. The view height is calibrated when the headset session starts. The setting is saved in the browser.

The menu defaults to **Smooth turn**. Select **15° snap turn** for discrete turns. Your choice is saved in the browser.

For local network testing, put `kingdom.pem` and `kingdom-key.pem` in the project folder. The certificate must cover the Mac's current LAN IP and be trusted by the headset. Stop any server already using port 8080, then run

```zsh
npm run quest
```

Open `https://<your-mac-ip>:8080` on the headset while both devices are on the same network. `npm run quest` builds the app and serves the compiled files over HTTPS. If the IP changes, generate a certificate for the new IP. Keep private keys out of `dist` and source control.

`mkcert` trusts its certificate authority on the Mac after installation. Quest Browser may not trust that authority. If you see a certificate warning, check the headset's certificate trust options or use an HTTPS host with a publicly trusted certificate. Never share `rootCA-key.pem` or `kingdom-key.pem`.

Alternatively, build with `npm run build` and host the contents of `dist` on an HTTPS site accessible to the headset. Avoid serving the project root with a plain static server because the source requires Vite processing.

### If VR shows a black screen

Leave **VR compatibility mode** checked on the menu. It lowers the render resolution and disables shadows in VR. Normal entry does not display a centering or connection message. If controls or rendering fail, the headset may show a diagnostic message. Session startup errors appear on the menu after exiting VR.

After updating, stop the old server with Control+C and run `npm run quest` again. Reload the headset page before selecting **Enter VR**. If it stays black, note whether the courtyard appears before entering VR and whether the connection message appears in VR.

| Quest control | Action |
| --- | --- |
| Left stick | Move in the direction of the headset |
| Left stick click | Toggle continuous Sprint on or off. |
| Right stick left or right | Smooth turn, or 15-degree snap turn if selected in the menu |
| Right stick click | Toggle crouch, moving at 55% of walking speed |
| Right A | Jump |
| Left X | Toggle inventory panel |
| Left Y | Equip or return the left-hand bow or shield |
| Right B | Equip or return the sword in melee mode |
| Either grip | Interact with a nearby object using that hand. Grip an orb to hold it, then release to drop or throw |
| Tracked-hand pinch | Interact with a nearby object using that hand, or select the pointed inventory item |
| Left trigger | Bash with an equipped bow or shield |
| Right trigger | Slash with a sword, or hold to nock, pull back and release to shoot |
| Tracked-hand left fist | Show the left-hand bow or shield while the fist is closed |
| Tracked-hand right fist | Equip the sword from empty hands |
| Right pinch with bow | Produce an arrow, bring it to the string, draw back and release to shoot |

In tracked-hand mode, a closed fist equips the item for that hand. Outside archery, opening or pinching that hand puts its weapon away. Switching from fist to point keeps the weapon visible so Point Motion can be used while armed. Pinch remains available for VR Interact. The left Y and right B controller buttons equip or return their matching items. A controller vibrates on equip and gives a lighter pulse when an item is put away. X toggles Inventory.

Face both open palms toward yourself to open Inventory. Keep the left palm facing you while selecting. Tap a card with your right index finger or point and pinch to highlight a selection. Turn the left palm away to close. Point travel pauses during selection. Cards are previews only.

Touch the equipped sword with your open left hand to merge the hand indicators into a larger green ball at the grip. The right hand alone controls sword orientation. Pinch with the left hand or pull it away to release support. On desktop, hold E with an arrow nocked. Release when the ring turns green for gravity compensation. Red indicates overdraw.

Only flicking a fully open hand upward jumps. The Point Motion indicator turns orange while crouched. Pinch both hands and flick down to crouch, then pinch both and flick up to stand. Pointing movement remains available while crouched, with sprint disabled.

## Point Motion

Enable hand tracking on Quest. The left ball is yellow and the right ball is blue. Both remain visible while tracked, with bands and dots showing their rotation.

Point with one hand to travel in that direction. Point with both hands to travel toward the average direction between them. With at least one hand pointing, bring both hands close together to sprint. A green direction ball displays the travel direction and a double arrow while sprinting. Bringing hands together without pointing does not activate movement or display the green ball.

Moving either joystick overrides Point Motion. A small white dot on the corresponding coloured ball follows the stick. Button labels show pressed controls such as trigger, grab, bow, arrow, shield, sword, sprint and crouch. Click the left stick to toggle continuous Sprint at 2.2 times walking speed. The right stick click toggles crouch. The right stick uses the selected turn mode. Tracked hands show individual gesture labels and icons for pinch, point, fist and open. Grip or pinch an orb to pick it up, then release to drop or throw it.

The app requests 90 Hz or 72 Hz when the headset reports support. Actual frame rate and comfort need measurement on the headset.

## Foundation checks

1. Enter VR and turn your head. Confirm the view tracks naturally and the floor is at the right height.
2. Move with the left stick and click its button once to toggle continuous Sprint on, then again to turn it off.
3. Move the right stick to turn. Select 15-degree snap turn in the menu and confirm each turn is 15 degrees.
4. Walk toward a wall, planter and column. Confirm the player cannot pass through them.
5. Walk up and down the ramp, then check jumping and landing.
6. Try desktop movement, keyboard and touch weapon controls, then interact with the beacon and orb.
7. Equip with a left fist and right pinch, then try left Y and right B on controllers. Nock an arrow by bringing the right pinch close to the bow, pull back and release the pinch to fire. Equip the sword and shield, then test both Interact hands.
8. In hand mode, point-then-pinch an Inventory card, flick an open hand upward, and try the two-hand pinch crouch/stand gesture.
9. Measure frame timing on Quest 3 before treating 72 FPS as achieved.

## Project files

- `src/world.js` contains the courtyard, surfaces and collision bounds.
- `src/main.js` contains input, locomotion, WebXR and desktop controls.
- `src/prayer-travel.js` contains hand tracking and Point Motion recognition.
- `src/hand-motion.js` detects hand flicks for jump and crouch gestures.
- `src/motion-display.js` draws the balls, symbols and joystick indicators.
- `src/vr-controls.js` handles turn modes and controller labels.
- `src/touch-controls.js` handles touch joysticks and buttons.
- `src/style.css` and `index.html` contain the menu and desktop HUD.
- `assets/blender/kingdom-hands.blend` is the Blender source for the first-person hands, weapon meshes and animation clips.
- `public/assets/kingdom-hands.glb` is loaded for desktop hands and animations. The browser attaches lightweight Three.js weapon props to the hands for consistent placement.

### VR equipment

Use a left fist followed by a right pinch, or Y then hold the right trigger for archery. The trigger nocks immediately. With hands, bring the pinch to the string. Pull back and release to fire. Pull sideways to disengage. Draw distance controls power. For melee start with the right fist or B, then add the shield with the left fist or Y. The editable weapons are in assets/blender/armoury.blend.

Arrows are unlimited. The last ten hits remain embedded. Desktop and VR share the Blender models and procedural material textures.

## v0.1.20 · Beyond Dawnwatch

Start facing the sun seal. Use E, Q, a mouse click or Interact to turn it. In VR, approach the seal, then pinch or squeeze a grip within reach. Twisting your wrist speeds the assisted turn. The gate stays open for the session. The courtyard practice equipment is behind the starting position.

- A new Shift press or the desktop Sprint button stands you up before sprinting if there is clearance. Crouch still cancels Sprint.
- Show gauntlets uses live finger poses for hand tracking and posed gloves for controllers and desktop. Disable this option for VR hand balls and a clear desktop view.
- Speak to Una on the left beyond the gate. Use the same interaction as the seal. Hunt three wolves and return to her. Wolf bites reduce health. An equipped shield reduces damage. The healer, baker and innkeeper restore health. At zero health you return to the gate.
- Take the left fork to Brackenford. Follow the road over the timber bridge to Mistwatch. Ask Mara about a delivery for Runa. The valley has two towns, impassable water and furnished buildings. Encounters reset on page reload.


## v0.2.1 · Town life

In Brackenford, look for the Copper Hart, Birch & Barley and the blacksmith. Mistwatch has the Lantern Inn, River Goods and the carpenter. Look for a mug, scales, hammer or saw above each entrance.

Aim at a door and press **E**, click or tap Interact. In VR, pinch or squeeze a grip at the door. Businesses always open. Knock at a home to find out whether the resident welcomes visitors. Empty homes are unlocked and you can always leave from inside.

The striped stalls sell healing apples while their vendors are behind the counter. Start with five coins and earn another for every wolf defeated. Aim at the seller and use **Apple · 1 coin** to buy one and restore health.
