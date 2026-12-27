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

Use teal for Inventory, magenta for Sprint, green for Interact, indigo for Jump and orange for Crouch. The left and right joystick balls stay yellow and blue.

On a phone or tablet, the yellow ball moves and the blue ball looks around. Drag the view to look. Joystick indicators light during active input and follow WASD movement or mouse/touch look input. **Menu** opens the start panel. Tap outside it to resume. Landscape phones keep the title and Menu at the top safe area. Sprint, crouch and inventory buttons toggle on every tap. The Inventory and weapon buttons work by touch, and each control shows its keyboard shortcut. Inventory pauses travel while you select an item. Target details stay on the Interact buttons, with no centre-screen interaction prompt. On iPad, the title and Menu button sit 1 cm lower to clear the top system area. The game resizes against iOS's visible viewport when browser chrome changes.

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
| 1 | Equip or return the assigned left-hand item |
| 2 | Equip or return the sword in melee mode |
| Q | Use the left-hand interaction. Interact at the left hand. |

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
| Left grip or fist in front | Hold for folded inventory |
| Left Y with Easy Equip | Equip or return the assigned left-hand item |
| Right B with Easy Equip | Equip or return the sword in melee mode |
| Either grip | Draw or stow at the matching shoulder |
| Tracked-hand pinch | Interact at that hand |
| Left trigger | Interact at the left hand |
| Right trigger | Interact at the right hand, or nock, draw and release an arrow |
| Tracked-hand left fist | Draw or stow the left item at the shoulder |
| Tracked-hand right fist | Draw or stow the right item at the shoulder |
| Right pinch with bow | Produce an arrow, bring it to the string, draw back and release to shoot |

Grab at the matching shoulder to draw. With tracked hands, reach back to stow. On controllers, squeeze the grip at the shoulder again. Easy Equip enables instant Y and B shortcuts.

Hold your left grip or fist to keep the pack visible. Grab the blue edge with the right hand, pull, release the edge and grab a card.

Touch the equipped sword with your open left hand to merge the hand indicators into a larger green ball at the grip. The right hand alone controls sword orientation. Pinch with the left hand or pull it away to release support. On desktop, hold E with an arrow nocked. Release when the ring turns green for gravity compensation. Red indicates overdraw.

Flick both hands up together, open or pointing, to jump. Jumping clears crouch. The Point Motion indicator turns orange while crouched. Pinch both hands and flick down to crouch, then pinch both and flick up to stand. Pointing movement remains available while crouched, with sprint disabled.

## Point Motion

Enable hand tracking on Quest. The left ball is yellow and the right ball is blue. Both remain visible while tracked, with bands and dots showing their rotation.

Point with one hand to travel in that direction. Point with both hands to travel toward the average direction between them. With at least one hand pointing, bring both hands close together to sprint. A green direction ball displays the travel direction and a double arrow while sprinting. Bringing hands together without pointing does not activate movement or display the green ball.

Raise the index and middle fingers on one hand with the other fingers tucked to stop both pointing hands. Keep the index aimed and slowly curl the middle finger to increase speed. A full curl restores normal travel and sprint.

Face a nearby villager and wave an empty open hand back and forth at head height. With controllers, wave with grip and trigger released. Their reply floats above them and is saved under Quests. Waving at a seller never buys an apple. Use Interact to purchase.

Moving either joystick overrides Point Motion. A small white dot on the corresponding coloured ball follows the stick. Click the left stick to toggle continuous Sprint at 2.2 times walking speed. The right stick click toggles crouch. The right stick uses the selected turn mode. Use a trigger or pinch on an orb to pick it up, then release to drop or throw it.

The app requests 90 Hz or 72 Hz when the headset reports support. Actual frame rate and comfort need measurement on the headset.

## Foundation checks

1. Enter VR and turn your head. Confirm the view tracks naturally and the floor is at the right height.
2. Move with the left stick and click its button once to toggle continuous Sprint on, then again to turn it off.
3. Move the right stick to turn. Select 15-degree snap turn in the menu and confirm each turn is 15 degrees.
4. Walk toward a wall, planter and column. Confirm the player cannot pass through them.
5. Walk up and down the ramp, then check jumping and landing.
6. Try desktop movement, keyboard and touch weapon controls, then interact with the beacon and orb.
7. Assign Bow and equip with a left fist at the shoulder and right pinch, then enable Easy Equip and try left Y and right B on controllers. Nock an arrow by bringing the right pinch close to the bow, pull back and release the pinch to fire. Equip the sword and shield, then test both Interact hands.
8. Grab an Inventory card. Flick both hands upward while pointing and while crouched. Check that one hand alone never jumps.
9. Measure frame timing on Quest 3 before treating 72 FPS as achieved.

## Project files

- `src/world.js` contains the courtyard, surfaces and collision bounds.
- `src/main.js` contains input, locomotion, WebXR and desktop controls.
- `src/prayer-travel.js` contains hand tracking and Point Motion recognition.
- `src/hand-motion.js` detects hand flicks for jump and crouch gestures.
- `src/motion-display.js` draws the balls, symbols and joystick indicators.
- `src/vr-controls.js` handles turn modes and stick input.
- `src/touch-controls.js` handles touch joysticks and buttons.
- `src/style.css` and `index.html` contain the menu and desktop HUD.
- `assets/blender/kingdom-hands.blend` is the Blender source for the first-person hands, weapon meshes and animation clips.
- `public/assets/kingdom-hands.glb` is loaded for desktop hands and animations. The browser attaches lightweight Three.js weapon props to the hands for consistent placement.

### VR equipment

Take Bow & Arrow with the right hand. Release the pack and pass the bow to your left hand if preferred. Use the free trigger or pinch to draw. The editable weapons are in assets/blender/armoury.blend.

Arrows are unlimited. The last ten hits remain embedded. Desktop and VR share the Blender models and procedural material textures.

## v0.1.20 · Beyond Dawnwatch

Start facing the sun seal. Use E, Q, a mouse click or Interact to turn it. In VR, approach the seal, then pinch or pull a trigger within reach. Twisting your wrist speeds the assisted turn. The gate stays open for the session. The courtyard practice equipment is behind the starting position.

- A new Shift press or the desktop Sprint button stands you up before sprinting if there is clearance. Crouch still cancels Sprint.
- Show gauntlets uses live finger poses for hand tracking and posed gloves for controllers and desktop. Disable this option for VR hand balls and a clear desktop view.
- Speak to Una on the left beyond the gate. Use the same interaction as the seal. Hunt three wolves and return to her. Wolf bites reduce health. An equipped shield reduces damage. The healer, baker and innkeeper restore health. At zero health you return to the gate.
- Take the left fork to Brackenford. Follow the road over the timber bridge to Mistwatch. Ask Mara about a delivery for Runa. The valley has two towns, impassable water and furnished buildings. Encounters reset on page reload.


## v0.2.1 · Town life

In Brackenford, look for the Copper Hart, Birch & Barley and the blacksmith. Mistwatch has the Lantern Inn, River Goods and the carpenter. Look for a mug, scales, hammer or saw above each entrance.

Aim at a door and press **N** to knock. Press **E**, click or tap Interact to lower the handle, then walk forward. In VR, tap the door with your fist or a held grip to knock. Grab the brass lever, pull down and push the door with your hand or body. Businesses always open. Knock at a home to find out whether the resident welcomes visitors. Empty homes are unlocked and you can always leave from inside.

The striped stalls sell healing apples while their vendors are behind the counter. Start with five coins and earn another for every wolf defeated. Aim at the seller and use **Apple · 1 coin** to put one in your inventory.


## v0.2.2 · The Forgotten Valley

- Press I or tap Inventory. Choose Apple, then use either red Eat Apple control, E or a click. The pack starts with one apple. Map opens the chart. Click the chart to zoom and use Escape, I or the close button to return.
- Ask an innkeeper, a smith and a shopkeeper about the valley. Find Alden at Moon Lodge in northern Mistwatch. Take the chart from his chest and follow the marked mountain route. After crossing, head east to Ravenfield or west to the woods. Inventory shows the current objective. Discoveries, items and progress last until reload.

## v0.2.4 · Nights at Dawnwatch

- Each day and night together last four minutes of play. Open Inventory with I, a tap or a left grab.
- The map and torch each take one slot. Apples and draughts each take one more. After three wolf kills, collect Wolfbane from Una. Choose it to drink it and restore health. If the pack is full, use an item and talk to her again.
- Wolves patrol, weave during pursuit and back away after biting. Villagers flee nearby wolves. Una returns to Brackenford after handing over Wolfbane. Villagers go to bed at dusk and return at dawn. Taverns remain accessible overnight.
- Facing the gate, turn right to find Dawnwatch Cottage. Open the door, approach either bed and use Sleep until dawn to restore health and advance to morning. The archery stand is on the left.
- VR compatibility mode keeps dynamic shadows disabled. Turn it off before entering VR to enable sun and moon shadows.


## v0.2.5 · Handheld torch and VR equipment

Enable **Easy Equip** for the Y and B shortcuts. An empty tracked hand can finish grabbing within 450 ms of leaving its shoulder.

- Swing the sword, raise the shield in front of you to block, or thrust the shield or bow to bash. Trigger or pinch interacts with objects in reach before nocking an arrow.
- Interact at either side of the gate, on the opposite courtyard wall, or at the cottage brackets to leave the torch burning. Retrieve it at the same bracket. The pack reserves its space while it is on the wall.

## v0.2.7 · Dawnwatch Training Camp

Turn around at the gate and follow the paved lane past the beacon to the southern practice range. Six boards cover controller and hand archery, the pack, the map, melee and torch brackets.

- Hold your left grip or make a left fist with empty hands. Keep holding throughout. The folded pack follows your wrist.
- Grab the blue edge with your right hand and pull. Release that edge to keep the pack flat. Release your left grip to dismiss it.
- Grab a card with the right hand. Equipment stays equipped and the pack refolds. Hold food or Wolfbane to your mouth to use it, or release to return it.
- The 16 spaces include the map, torch, bow with unlimited arrows, sword and shield. Passing equipment swaps the two shoulder assignments.
- Grab the map with the right hand. Grab the free edge with the left and spread. Release the left or spread past 82 cm to refold. Release the right to dismiss.
- On desktop and touch, click or tap a card. Use the hand selectors above the grid to change the assignments for 1 and 2.

## v0.2.9 · Weapon handoff

Controller hands use the same wrist and finger geometry as tracked hands. Grip curls the fingers around a handle, trigger pinches and both buttons make a fist. The headset continues to drive tracked fingers directly.

Keep your hands side by side at a similar distance from your head for Point Motion and transfers. Staggering them for archery stops pointing travel and hides the direction ball.

Bring an empty open hand close to the weapon, then grip or make a fist. The pass happens immediately, even if the original hand is open. Finish or cancel a bow draw before passing it.

## v0.3.1 · Quieter VR

- Inventory shows your health on each page. Pick a bottom tab by clicking it or grabbing it in VR. Quests keeps the objective and eight recent updates. Grab the text to advance through longer entries. Help covers movement, equipment, doors and food.
- Grab or interact with an apple at the striped markets after dark. It takes one space in the pack and costs no coins. The stalls refill at dawn.
- Enable **Autoload Arrows** on the start panel to nock an arrow when you equip the desktop bow and after each shot. Leave it off for manual nocking with **2**.
## GitHub Pages build

The root opening page launches the static build in `site/`. After changing the game, rebuild and commit `site/` alongside the source:

`npm run build -- --base=./ --outDir=site`
