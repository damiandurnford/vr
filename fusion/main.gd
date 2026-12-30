extends Node3D

var xr_active = false
var origin: XROrigin3D
var xr_camera: XRCamera3D
var hands: Array[XRController3D] = []
var held: Dictionary = {}
var body: Node3D
var camera: Camera3D
var desktop_held: Node3D
var ice: Node3D
var energy: Node3D
var beam: Node3D
var status: Label3D
var hud: Label
var core: MeshInstance3D
var phase = 0
var cooling = 0.0
const TARGET = Vector3(0, 1.25, -1.38)

func _ready():
	build_room()
	reset_puzzle()
	if OS.has_feature("web"):
		setup_desktop()
		setup_web_xr()
		update_status()
		return
	var interface = XRServer.find_interface("OpenXR")
	if interface and interface.initialize():
		xr_active = true
		get_viewport().use_xr = true
		setup_xr()
	else:
		setup_desktop()
	update_status()

func material(color: Color, glow = false) -> StandardMaterial3D:
	var m = StandardMaterial3D.new()
	m.albedo_color = color
	m.metallic = 0.25
	m.roughness = 0.38
	if glow:
		m.emission_enabled = true
		m.emission = color
		m.emission_energy_multiplier = 1.5
	return m

func box(pos: Vector3, size: Vector3, color: Color, glow = false) -> MeshInstance3D:
	var n = MeshInstance3D.new()
	var mesh = BoxMesh.new()
	mesh.size = size
	n.mesh = mesh
	n.material_override = material(color, glow)
	add_child(n)
	n.position = pos
	return n

func label3d(message: String, pos: Vector3, color: Color, pixel = 0.004) -> Label3D:
	var l = Label3D.new()
	l.text = message
	l.font_size = 64
	l.pixel_size = pixel
	l.modulate = color
	l.outline_size = 6
	add_child(l)
	l.position = pos
	return l

func build_room():
	var dark = Color(0.045, 0.07, 0.10)
	var panel = Color(0.10, 0.16, 0.20)
	var cyan = Color(0.13, 0.85, 0.95)
	box(Vector3(0, -0.08, 0), Vector3(5, 0.16, 5), dark)
	box(Vector3(0, 1.5, -2.5), Vector3(5, 3, 0.12), dark)
	box(Vector3(-2.5, 1.5, 0), Vector3(0.12, 3, 5), dark)
	box(Vector3(2.5, 1.5, 0), Vector3(0.12, 3, 5), dark)
	box(Vector3(0, 3, 0), Vector3(5, 0.12, 5), dark)
	for x in [-2.0, -1.0, 0.0, 1.0, 2.0]:
		box(Vector3(x, 0.01, 0), Vector3(0.015, 0.02, 4.8), panel)
	for z in [-2.0, -1.0, 0.0, 1.0, 2.0]:
		box(Vector3(0, 0.01, z), Vector3(4.8, 0.02, 0.015), panel)
	for x in [-2.2, 2.2]:
		box(Vector3(x, 1.5, -2.42), Vector3(0.06, 2.6, 0.04), cyan, true)
	box(Vector3(0, 0.48, -0.45), Vector3(2.4, 0.95, 0.7), panel)
	box(Vector3(0, 0.98, -0.45), Vector3(2.45, 0.06, 0.75), Color(0.15, 0.25, 0.29))
	box(Vector3(0, 0.65, -1.95), Vector3(1.35, 1.3, 0.7), panel)
	core = box(TARGET, Vector3(0.8, 0.8, 0.12), Color(1.0, 0.22, 0.08), true)
	label3d("F U S I O N", Vector3(0, 2.65, -2.38), cyan, 0.006)
	status = label3d("", Vector3(0, 2.2, -2.36), Color(0.9, 0.98, 1.0), 0.0035)
	label3d("ICE", Vector3(-0.65, 1.03, -0.1), Color(0.25, 0.85, 1.0), 0.0025)
	label3d("ENERGY", Vector3(0.65, 1.03, -0.1), Color(1.0, 0.68, 0.16), 0.0025)
	label3d("GRIP / TRIGGER\nGRAB & RELEASE\nLEFT STICK MOVE\nA / X RESET", Vector3(1.55, 1.7, -2.36), Color(0.6, 0.9, 1.0), 0.0018)
	var light = OmniLight3D.new()
	light.position = Vector3(0, 2.5, 0)
	light.light_energy = 3.0
	light.omni_range = 8.0
	add_child(light)
	var env = WorldEnvironment.new()
	var e = Environment.new()
	e.background_mode = Environment.BG_COLOR
	e.background_color = Color(0.02, 0.03, 0.05)
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color(0.35, 0.45, 0.52)
	e.ambient_light_energy = 0.55
	env.environment = e
	add_child(env)

func make_piece(pos: Vector3, color: Color) -> Node3D:
	var root = Node3D.new()
	add_child(root)
	root.position = pos
	var mesh = SphereMesh.new()
	mesh.radius = 0.18
	mesh.height = 0.36
	var visual = MeshInstance3D.new()
	visual.mesh = mesh
	visual.material_override = material(color, true)
	root.add_child(visual)
	return root

func reset_puzzle():
	for piece in [ice, energy, beam]:
		if is_instance_valid(piece):
			piece.queue_free()
	held.clear()
	desktop_held = null
	beam = null
	ice = make_piece(Vector3(-0.65, 1.2, -0.45), Color(0.15, 0.78, 1.0))
	energy = make_piece(Vector3(0.65, 1.2, -0.45), Color(1.0, 0.55, 0.08))
	phase = 0
	cooling = 0.0
	if body:
		body.position = Vector3(0, 0, 1.5)
		body.rotation = Vector3.ZERO
		camera.rotation = Vector3.ZERO
	if core:
		core.material_override = material(Color(1.0, 0.22, 0.08), true)
	if status:
		update_status()

func setup_xr():
	origin = XROrigin3D.new()
	add_child(origin)
	origin.position = Vector3(0, 0, 1.5)
	xr_camera = XRCamera3D.new()
	origin.add_child(xr_camera)
	for side in ["left", "right"]:
		var hand = XRController3D.new()
		hand.tracker = side + "_hand" if OS.has_feature("web") else "/user/hand/" + side
		hand.pose = "grip" if OS.has_feature("web") else "default"
		origin.add_child(hand)
		hand.button_pressed.connect(_on_xr_pressed.bind(hand))
		hand.button_released.connect(_on_xr_released.bind(hand))
		hands.append(hand)
		var hand_mesh = MeshInstance3D.new()
		var sphere = SphereMesh.new()
		sphere.radius = 0.06
		sphere.height = 0.12
		hand_mesh.mesh = sphere
		hand_mesh.material_override = material(Color(0.3, 0.9, 1.0), true)
		hand.add_child(hand_mesh)

func setup_desktop():
	body = Node3D.new()
	add_child(body)
	body.position = Vector3(0, 0, 1.5)
	camera = Camera3D.new()
	body.add_child(camera)
	camera.position.y = 1.6
	camera.current = true
	Input.mouse_mode = Input.MOUSE_MODE_CAPTURED
	var layer = CanvasLayer.new()
	add_child(layer)
	hud = Label.new()
	hud.position = Vector2(24, 24)
	hud.add_theme_font_size_override("font_size", 18)
	layer.add_child(hud)
	var cross = Label.new()
	cross.text = "+"
	cross.add_theme_font_size_override("font_size", 24)
	layer.add_child(cross)
	cross.set_anchors_preset(Control.PRESET_CENTER)
	cross.offset_left = -8
	cross.offset_top = -14
	cross.offset_right = 8
	cross.offset_bottom = 14
	cross.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER

func _unhandled_input(event):
	if xr_active:
		return
	if event is InputEventMouseMotion and Input.mouse_mode == Input.MOUSE_MODE_CAPTURED:
		body.rotate_y(-event.relative.x * 0.0025)
		camera.rotation.x = clamp(camera.rotation.x - event.relative.y * 0.0025, -1.3, 1.3)
	if event is InputEventKey and event.pressed and not event.echo:
		if event.keycode == KEY_ESCAPE:
			Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
		elif event.keycode == KEY_R:
			reset_puzzle()
	if event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
		if Input.mouse_mode != Input.MOUSE_MODE_CAPTURED:
			Input.mouse_mode = Input.MOUSE_MODE_CAPTURED
		else:
			desktop_pick()

func desktop_pick():
	if is_instance_valid(desktop_held):
		desktop_held = null
		return
	var best: Node3D
	var best_dot = 0.92
	var forward = -camera.global_transform.basis.z
	for piece in [ice, energy, beam]:
		if not is_instance_valid(piece):
			continue
		var offset = piece.global_position - camera.global_position
		if offset.length() < 2.3 and offset.length() > 0.01:
			var score = forward.dot(offset.normalized())
			if score > best_dot:
				best_dot = score
				best = piece
	desktop_held = best

func _on_xr_pressed(action, hand: XRController3D):
	if action == "ax_button":
		reset_puzzle()
		return
	if action != "trigger_click" and action != "grip_click":
		return
	if held.has(hand):
		return
	var nearest: Node3D
	var distance = 0.45
	for piece in [ice, energy, beam]:
		if is_instance_valid(piece) and not held.values().has(piece):
			var d = hand.global_position.distance_to(piece.global_position)
			if d < distance:
				distance = d
				nearest = piece
	if nearest:
		held[hand] = nearest

func _on_xr_released(action, hand: XRController3D):
	if action == "trigger_click" or action == "grip_click":
		held.erase(hand)

func _process(delta):
	if xr_active:
		var axis = hands[0].get_vector2("thumbstick" if OS.has_feature("web") else "primary")
		if axis.length() > 0.2:
			var f = -xr_camera.global_transform.basis.z
			var r = xr_camera.global_transform.basis.x
			f.y = 0
			r.y = 0
			var motion = (r.normalized() * axis.x + f.normalized() * axis.y) * delta * 1.4
			origin.position += motion
			origin.position.x = clamp(origin.position.x, -2.2, 2.2)
			origin.position.z = clamp(origin.position.z, -2.2, 2.2)
		for hand in held.keys():
			if is_instance_valid(held[hand]):
				held[hand].global_position = hand.global_position
	elif body:
		var dir = Vector3.ZERO
		if Input.is_physical_key_pressed(KEY_W):
			dir -= body.global_transform.basis.z
		if Input.is_physical_key_pressed(KEY_S):
			dir += body.global_transform.basis.z
		if Input.is_physical_key_pressed(KEY_A):
			dir -= body.global_transform.basis.x
		if Input.is_physical_key_pressed(KEY_D):
			dir += body.global_transform.basis.x
		body.position += dir.normalized() * delta * 1.8
		body.position.x = clamp(body.position.x, -2.2, 2.2)
		body.position.z = clamp(body.position.z, -2.2, 2.2)
		if is_instance_valid(desktop_held):
			desktop_held.global_position = camera.global_position - camera.global_transform.basis.z * 1.1
	if phase == 0 and is_instance_valid(ice) and is_instance_valid(energy):
		if ice.global_position.distance_to(energy.global_position) < 0.4:
			var fusion_point = (ice.global_position + energy.global_position) * 0.5
			ice.queue_free()
			energy.queue_free()
			ice = null
			energy = null
			held.clear()
			desktop_held = null
			beam = make_piece(fusion_point, Color(0.35, 1.0, 0.8))
			phase = 1
	if phase == 1 and is_instance_valid(beam):
		if beam.global_position.distance_to(TARGET) < 0.55:
			cooling += delta
		else:
			cooling = max(0.0, cooling - delta * 0.3)
		if cooling >= 3.0:
			phase = 2
			core.material_override = material(Color(0.1, 1.0, 0.65), true)
	update_status()

func update_status():
	var message = ""
	if phase == 0:
		message = "REACTOR UNSTABLE\nFuse ICE + ENERGY"
	elif phase == 1:
		message = "COOL THE CORE\nHold fusion at the red panel: %d%%" % int(min(cooling / 3.0, 1.0) * 100.0)
	else:
		message = "REACTOR STABLE\nChamber restored"
	if status:
		status.text = message
	if hud:
		hud.text = message + "\n\nWASD move  |  Mouse look  |  Click grab / release\nR reset  |  Esc release mouse"
var webxr_interface
var web_vr_supported = false
var web_button: Button

func setup_web_xr():
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	var layer = CanvasLayer.new()
	add_child(layer)
	web_button = Button.new()
	web_button.text = "Checking VR..."
	web_button.position = Vector2(24, 200)
	web_button.disabled = true
	layer.add_child(web_button)
	web_button.pressed.connect(_web_enter)
	webxr_interface = XRServer.find_interface("WebXR")
	if webxr_interface == null:
		web_button.text = "VR unavailable"
		return
	webxr_interface.session_supported.connect(_web_supported)
	webxr_interface.session_started.connect(_web_started)
	webxr_interface.session_ended.connect(_web_ended)
	webxr_interface.session_failed.connect(_web_failed)
	webxr_interface.is_session_supported("immersive-vr")

func _web_supported(mode: String, supported: bool):
	if mode != "immersive-vr":
		return
	web_vr_supported = supported
	web_button.disabled = not supported
	web_button.text = "Enter VR" if supported else "VR unavailable"

func _web_enter():
	if not web_vr_supported:
		return
	webxr_interface.session_mode = "immersive-vr"
	webxr_interface.requested_reference_space_types = "local-floor"
	webxr_interface.required_features = "local-floor"
	if not webxr_interface.initialize():
		web_button.text = "VR failed to start"

func _web_started():
	setup_xr()
	xr_camera.current = true
	xr_active = true
	get_viewport().use_xr = true
	hud.get_parent().visible = false
	web_button.visible = false
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE

func _web_ended():
	get_viewport().use_xr = false
	xr_active = false
	held.clear()
	hands.clear()
	origin.queue_free()
	origin = null
	xr_camera = null
	camera.current = true
	hud.get_parent().visible = true
	web_button.visible = true
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	update_status()

func _web_failed(message: String):
	web_button.text = "VR failed; try again"
	push_warning("WebXR: " + message)