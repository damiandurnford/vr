# FUSION

A one-room Godot VR puzzle prototype. Fuse Ice and Energy, then hold the resulting fusion at the red reactor panel until the chamber is stable.

## Run

Open this folder's project.godot in Godot 4.8 and run the project (F5). main.tscn is the entry point. OpenXR is enabled for a compatible runtime and headset.

Without a headset, Godot may report that OpenXR could not start and then use the desktop fallback. For a desktop-only run, launch Godot with --path pointing to this folder and --xr-mode off.

## Controls

- Desktop: WASD moves, mouse looks, left click grabs or releases the piece in front of you. Bring one piece to the other; pick up the fusion and bring it to the red panel. R resets; Escape releases the mouse.
- OpenXR: move with the left stick; grip or trigger near a piece to grab, release to let go. A/X resets. Bring Ice and Energy together, then bring the fusion to the panel.

## Status

The desktop puzzle, win state and reset have been tested on macOS. XR controller interaction has not yet been tested on a headset. This is a vertical slice, not a complete multi-chamber game; no Quest or web export preset is included.
