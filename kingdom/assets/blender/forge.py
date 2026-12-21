import bpy, math, pathlib
from mathutils import Vector
root=pathlib.Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(name,c,m=0):
 a=bpy.data.materials.new(name); a.diffuse_color=(*c,1); a.metallic=m; a.roughness=.34; return a
oak=mat('Yew',(.33,.112,.033)); hide=mat('Cordovan',(.072,.019,.012)); gold=mat('Brass',(.81,.44,.106),.58); steel=mat('Blade',(.53,.65,.72),.66); blue=mat('Enamel',(.018,.13,.155)); ivory=mat('Feather',(.92,.78,.51))
parts=[]
def add(m):
 o=bpy.context.object; o.data.materials.append(m); parts.append(o); return o
def rod(a,b,r,m,t=None,n=12):
 v=Vector(b)-Vector(a)
 bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if t is None else t,depth=v.length,location=Vector(a)+v*.5)
 o=add(m); o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
def ball(p,s,m):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=10,location=p); add(m).scale=s
def finish(name):
 bpy.ops.object.select_all(action='DESELECT')
 for p in parts:p.select_set(True)
 bpy.context.view_layer.objects.active=parts[0]; bpy.ops.object.join(); o=bpy.context.object; o.name=name
 bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); parts.clear()
def grip():
 rod((0,0,-.095),(0,0,.095),.018,hide)
 for i in range(-6,7):
  z=i*.014; rod((0,0,z),(0,0,z+.004),.019,gold if abs(i)==6 else oak)
grip()
for s in (-1,1):
 pts=[(0,y,s*z) for y,z in [(0,.09),(.008,.17),(-.018,.31),(-.088,.46),(-.16,.57),(-.17,.63),(-.14,.69)]]
 for i,(a,b) in enumerate(zip(pts,pts[1:])):rod(a,b,.022-i*.0025,oak if i!=5 else gold,.0195-i*.0025)
 for p in pts[1:]:ball(p,(.014,)*3,gold if abs(p[2])>.6 else oak)
finish('Longbow')
rod((0,0,0),(0,0,.78),.005,oak)
rod((0,0,.77),(0,0,.85),.019,steel,0,4)
for i in range(3):
 a=i*math.tau/3; o=None
 ball((.011*math.cos(a),.011*math.sin(a),.075),(.013,.002,.055),ivory if i else blue); parts[-1].rotation_euler.z=a
rod((0,0,0),(0,0,.025),.007,gold)
finish('Arrow')
grip()
ball((0,0,-.112),(.033,.022,.033),gold)
for s in (-1,1):
 rod((0,0,.104),(s*.128,0,.08),.021,gold,.012)
 ball((s*.128,0,.08),(.016,)*3,gold)
rod((0,0,.104),(0,0,.77),.041,steel,.021,4)
rod((0,0,.77),(0,0,.9),.021,steel,0,4)
for p in parts[-2:]:p.scale.y=.25
ball((0,0,.104),(.029,.027,.029),blue)
finish('Sword')
grip()
for s in (-1,1):rod((0,0,s*.08),(0,.1,s*.08),.016,gold)
rod((0,.09,0),(0,.128,0),.322,oak,n=48)
rod((0,.128,0),(0,.134,0),.305,blue,n=48)
for r,t in [(.317,.016),(.264,.005),(.101,.009)]:
 bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=48,minor_segments=8,location=(0,.134,0),rotation=(math.pi/2,0,0));add(gold)
for i in range(16):
 a=i*math.pi/8
 ball((.288*math.sin(a),.135,.288*math.cos(a)),(.009,)*3,gold)
 if i%2==0:rod((.085*math.sin(a),.135,.085*math.cos(a)),(.242*math.sin(a),.135,.242*math.cos(a)),.029,gold,0,4)
ball((0,.137,0),(.098,.067,.098),steel)
finish('Shield')
bpy.ops.wm.save_as_mainfile(filepath=str(root/'assets/blender/armoury.blend'))
bpy.ops.export_scene.gltf(filepath=str(root/'public/assets/armoury.glb'))
