# THE LOST KINGDOM
## VR-FIRST DEVELOPMENT REQUIREMENTS

The primary target is Meta Quest 3 running the game in a browser. Preserve WebXR immersive VR, tracked head pose, stereoscopic rendering and metre-scale proportions. Do not override tracked head movement with artificial camera motion.

## VR CONTROLS

LEFT CONTROLLER

- Left stick moves forward, backward and sideways relative to the horizontal headset direction.
- Click the left stick button to toggle continuous Sprint on or off. Sprint is about 2.2 times walking speed.
- Left trigger bashes with an equipped bow or shield.
- Left grip grabs nearby objects. Tracked-hand pinch performs the same object interaction.
- In tracked-hand mode, make and release a left fist to equip or put away the bow in archery mode, or the shield in melee mode.
- X toggles inventory.
- Y equips or returns the left-hand item, which is the bow in archery mode or shield in melee mode.

RIGHT CONTROLLER

- Right stick turns smoothly by default, or in 15-degree steps when snap turn is selected in the menu.
- Right trigger nocks an arrow. Pull back and release to shoot. With a sword, trigger attacks.
- Right grip grabs nearby objects. Tracked-hand pinch performs the same object interaction.
- A right fist equips the sword with empty hands. With the bow equipped, pinch the right thumb and index finger to produce an arrow.
- Bring the pinch to the string, draw back and release to fire. Cancel on tracking loss. Arrows are unlimited. Embed the last ten hits in their surfaces.
- A jumps and clears crouch. Stick click toggles crouch and reduces movement speed.
- B equips or returns the sword and is inactive in archery mode.

In tracked-hand mode, a closed fist shows the weapon assigned to that hand. Outside archery, opening or pinching the hand stows it. Changing from a fist to a pointing gesture keeps the weapon equipped for Point Motion. Releasing a nocked bow draw fires its arrow. In melee mode, the right hand holds the sword and the left hand holds a shield. Controller users can use Y and B for the same left/right equipment actions. Vibrate the matching controller on equip and use a lighter pulse when an item is put away.

## MOVEMENT AND COMFORT

- Walking follows the player's horizontal head direction. Respect terrain slopes, gravity, jumping and collisions with scenery.
- Default to tracked gauntlets. Allow the player to restore the yellow and blue tracking balls from the menu.
- Use teal for Inventory, magenta for Sprint, green for Interact, indigo for Jump and orange for Crouch. Both Interact controls use the same green icon and turn red when a target is in reach.
- Point Motion is the only hand-gesture travel mode. One pointing hand moves in its pointing direction. Two pointing hands move toward the average direction. With at least one hand pointing, bringing both tracked hands together activates sprint and displays a double arrow on the green direction ball.
- Hands brought together without a pointing gesture do not activate travel or display the green direction ball.
- Joystick movement overrides Point Motion. Show a small white indicator for active joystick input. Show hand gesture labels and icons for pinch, point, fist and open.
- Keep pinch recognition active as a distinct gesture. Use OPEN for an extended neutral hand pose, without adding a separate relaxed gesture. A fist equips the weapon for that hand. Open or pinch stows it except for right-hand archery. Pointing after a fist keeps the weapon equipped for travel.
- Face both open palms toward yourself to open Inventory. Keep the left palm facing you while selecting. Tap a card with your right index finger or point and pinch to highlight a selection. Turn the left palm away to close. Point travel pauses during selection. Choosing Apple restores health in VR. Choose Map and spread both hands to unfold it. Pinch both hands together to put it away.

Touch the equipped sword with your open left hand to merge the hand indicators into a larger green ball at the grip. The right hand alone controls sword orientation. Pinch with the left hand or pull it away to release support. On desktop, hold E with an arrow nocked. Release when the ring turns green for gravity compensation. Red indicates overdraw.
- Only flicking a fully open hand upward jumps. The Point Motion indicator turns orange while crouched. Pinch both hands and flick down to crouch, then pinch both and flick up to stand. Pointing movement stays available while crouched and sprint is disabled.
- VR Interact is performed at the relevant hand. Grip or pinch grabs an object. The left trigger blocks with the shield, the right trigger attacks with the sword or draws and releases an arrow.
- Support seated play without changing or simulating head tracking. Avoid forced camera movement and camera bobbing. Keep a comfortable horizon and use Quest-compatible rendering settings.
- Target a stable 72 FPS minimum and preferably 90 FPS on Quest 3. Measure the result on the headset before claiming the target is met.

## DESKTOP AND TOUCH SUPPORT

- Desktop movement uses WASD and mouse-look. Left mouse and E activate the highlighted interaction.
- Hold Shift to sprint. Double-tap Shift to lock sprint, then tap Shift once to unlock it. Sprint touch control uses its own toggle. Entering crouch cancels desktop Sprint and clears its lock. Jump clears crouch.
- C toggles crouch. I toggles the camera-relative Inventory panel. Space jumps. Touch Sprint, Crouch and Inventory controls reflect their current state.
- Keyboard 1 equips or returns the left-hand item. Keyboard 2 equips or returns the right-hand item. Bow mode uses a bow and arrow. Melee mode uses a sword and shield.
- Q performs the left-hand action and E performs the right-hand action. In bow mode, Q bashes with the bow and E draws the nocked arrow. A short draw makes a slower lob. Full draw aligns the arrow with the crosshair and increases its speed. Holding past the overdraw window visibly wobbles the bow and automatically fires a misaligned shot. In melee mode, Q bashes with the shield and E slashes with the sword. A normal Interact action remains available when the selected hand has no weapon action.
- Press 1 to equip the bow and show it at screen centre in desktop or touch play. Press 2 to place the arrow on the aim line. Keep the touch Weapon buttons functional and visibly active while the matching item is equipped.
- Keep a visible bullseye archery target on a freestanding stand in the courtyard. In desktop mode keep the bow clear of the crosshair. Keep the nock attached to the drawn string on the Blender bow.
- Keep the yellow movement and blue look balls visible. Arrange the controls in equal circular 2×2 grids at the lower corners. Left grid has Inventory and joystick above Sprint and Interact. Right grid has joystick and Jump above Interact and Crouch. Put a Weapon button above each grid.
- Show the Bow icon on the idle left Weapon button and Sword icon on the idle right button. Update these to Arrow or Shield as the next item to equip changes. Use distinct Bow, Arrow, Sword, running and low-crawl SVG silhouettes.
- In desktop browser play, accept mouse pointer drags on both visible on-screen joysticks even when the browser reports no touch hardware. Yellow joystick moves, blue joystick looks. Accept mouse clicks on both Weapon buttons.
- Both Interact controls share a colour and icon. When an object is targetable, turn both controls red and show its action label on the buttons. Do not show a separate centre-screen interaction message.
- Support portrait and landscape layouts and account for mobile safe areas and the visible viewport. Keep the phone start panel centered. On iPad, lower the title and Menu control by 1 cm.
- Keep visible desktop keyboard instructions on the start panel and hide them during play.

## BLENDER ASSETS

- Keep source Blender assets under `assets/blender/` and exported runtime assets under `public/assets/`.
- `assets/blender/kingdom-hands.blend` is the editable source. `public/assets/kingdom-hands.glb` is the runtime export.
- Preserve the low-poly left and right first-person hands and the BowDraw, BowFire, ShieldBlock and SwordSlash animation clips when revising the export.
- Keep named weapon parts in the Blender source and export for asset editing: Bow stave, Bow string, Arrow shaft, Arrow head, Arrow fletching, Sword blade, Sword guard, Sword hilt, Shield face and Shield boss.
- Keep the Blender hand meshes and animation clips in the asset source. Hide the imported first-person hand meshes during desktop play. Mount runtime weapon props independently so they remain visible without desktop hands. Put the bow hand origin at the stave midpoint, place the string on the near side away from the grip marker, and curve its limbs away toward the target. Animate the arrow on draw and fire it on release. Use the shield block pose for shield bash and the sword slash animation for melee attacks.

## WEB APP AND VERSION

- Serve installable builds over HTTPS. Keep the web manifest, favicon, Apple touch icon and 192-pixel, 512-pixel and maskable PNG icons in `public/`.
- Keep the app name, launch mode, orientation and theme colour in `public/manifest.webmanifest` aligned with the game.
- Read the version from `package.json`, increment the patch for each completed tweak set and show it on the start panel and gameplay HUD. Keep the Refresh buttons beside the version.
- Never include local TLS private keys in an export or deployment.

## DEVELOPMENT CHECKS

1. Run `npm test` and `npm run build` after code changes.
2. On Quest, verify VR entry, head tracking, left stick movement, sprint, 15-degree snap turn, collision, jump and seated mode.
3. Verify left and right fist equip gestures with tracked hands. Test left Y and right B equip shortcuts with controllers. Confirm controller haptics on equip and the lighter return pulse.
4. Test arrow nocking, variable draw speed, the wobble and overdraw misfire, bow bash, shield bash, sword slash, open/pinch stow, point travel while armed, and object grips or pinches.
5. Test Point Motion with one hand and two hands, the close-point sprint double arrow, and joystick override. Bring hands together without pointing and confirm there is no travel ball.
6. Test hand flick jumps, two-hand pinch crouch/stand, both-palms-facing-you Inventory, and point-then-pinch item selection.
7. Test desktop Q and E, left mouse and both Interact buttons. Verify held arrow release fires and crouch disables Sprint. Check the I, Space, Shift, Q, E, C, 1 and 2 key badges.
8. Check iPhone portrait and landscape, iPad touch weapon taps, joystick indicator feedback, target-aware Interact buttons, title/Menu spacing and Home Screen icon.

Do not build the full RPG until the playable environment and core controls remain reliable.

## v0.1.20 · Beyond Dawnwatch

Start facing the sun seal. Use E, Q, a mouse click or Interact to turn it. In VR, approach the seal, then pinch or squeeze a grip within reach. Twisting your wrist speeds the assisted turn. The gate stays open for the session. The courtyard practice equipment is behind the starting position.

- A new Shift press or the desktop Sprint button stands you up before sprinting if there is clearance. Crouch still cancels Sprint.
- Show gauntlets uses live finger poses for hand tracking and posed gloves for controllers and desktop. Disable this option for VR hand balls and a clear desktop view.
- Speak to Una on the left beyond the gate. Use the same interaction as the seal. Hunt three wolves and return to her. Wolf bites reduce health. An equipped shield reduces damage. The healer, baker and innkeeper restore health. At zero health you return to the gate.
- Take the left fork to Brackenford. Follow the road over the timber bridge to Mistwatch. Ask Mara about a delivery for Runa. The valley has two towns, impassable water and furnished buildings. Encounters reset on page reload.

## v0.2.1 · Town life

- After v0.2.9, release v0.3.0. Roll a patch of 9 into the next minor version.
- Keep Una at the gate. Other villagers travel between buildings and market stalls. Players start with five coins, earn one per wolf and can spend one on a healing apple.
- Both towns have a tavern and shop. Brackenford has the blacksmith and Mistwatch has the carpenter. Businesses and exits always open. Use Interact to knock at a home.


## v0.2.2 · The Forgotten Valley

- Press I or tap Inventory. Choose Apple, then use either red Eat Apple control, E or a click. The pack starts with one apple. Map opens the chart. Click the chart to zoom and use Escape, I or the close button to return.
- With controllers press X, move the right stick sideways and press the right trigger to select a card. Spread the controllers to unfold the map. Press X to close.
- Ask an innkeeper, a smith and a shopkeeper about the valley. Find Alden at Moon Lodge in northern Mistwatch. Take the chart from his chest and follow the marked mountain route. After crossing, head east to Ravenfield or west to the woods. Inventory shows the current objective. Discoveries, items and progress last until reload.
