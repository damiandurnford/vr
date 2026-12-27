import bpy,random,json,os
from mathutils import Vector as V
random.seed(44)
bpy.ops.wm.read_factory_settings(use_empty=True)
points=[V(p) for p in [(0,1.15,0),(-1,-.58,0),(1,-.58,0),(0,0,-1.5)]]
verts=[]; faces=[]; ids=[]
def tri(t,i):
 k=len(verts);verts.extend(t);faces.append((k,k+1,k+2));ids.append(i)
def panel(t,d):
 a,b,c=t;m=(a+b+c)/3;n=(b-a).cross(c-a).normalized()
 if d and (d>2 or random.random()<.81):
  x,y,z=(a+b)/2,(b+c)/2,(c+a)/2
  for s in [(a,x,z),(x,b,y),(y,c,z),(x,y,z)]:panel(s,d-1)
 else:
  h=random.uniform(.002,.029);u=[m+(p-m)*.94+n*h for p in t]
  tri(u,random.choice([1,2,2,3,4]))
  for j in range(3):
   tri([t[j-1],t[j],u[j]],0);tri([u[j],u[j-1],t[j-1]],0)
  if random.random()<.19:
   a,b,c=u; q=(a+b)/2+n*.001
   tri([q,q+(b-a)*.27,q+(c-a)*.045],5)
for f in [(0,1,2),(0,3,1),(1,3,2),(2,3,0)]:
 t=[points[i] for i in f];tri(t,0);panel(t,5)
mesh=bpy.data.meshes.new('Obsidian');mesh.from_pydata(verts,[],faces)
o=bpy.data.objects.new('Harbinger',mesh);bpy.context.collection.objects.link(o)
colors=['090e17','182335','25354a','354761','50647d','ff8833']
for col in colors:
 mat=bpy.data.materials.new(col);mat.diffuse_color=[int(col[i:i+2],16)/255 for i in (0,2,4)]+[1];mesh.materials.append(mat)
foreach=mesh.polygons.foreach_set('material_index',ids)
root=os.path.dirname(__file__)
bpy.ops.wm.save_as_mainfile(filepath=root+'/Harbinger.blend',compress=True)
json.dump([[round(x,5) for p in verts for x in p],ids,colors],open(root+'/ship.json','w'),separators=(',',':'))
