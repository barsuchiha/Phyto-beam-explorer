"""Display-only Blender scene. Quantities come from analyze-pod.mjs, never PNG."""
import bpy,json,math
from pathlib import Path
from mathutils import Vector
ROOT=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene;scene.name='Pod1000_old_vs_LINNEA_DISPLAY_ONLY';scene.unit_settings.system='METRIC'
scene['measurement_method']='Explicit photon transport: scripts/analyze-pod-linnea.mjs; render is illustrative only'
assets={}
for path in ['src/data/pod-assets.js','src/data/pod-linnea-assets.js']:
 assets.update(json.loads((ROOT/path).read_text().split(' = ',1)[1].strip().rstrip(';')))
for model,offset in [('podFloor',-.35),('podLinneaFloor',.35)]:
 pose=json.loads((ROOT/'data/cad'/assets[model]['file']).read_text())[0]
 col=bpy.data.collections.new(model);scene.collection.children.link(col)
 for m in pose['meshes']:
  if m.get('podBeam',0) not in [0,30]:continue
  vertices=[tuple(m['v'][i+j]/10000+(offset if j==0 else 0) for j in range(3)) for i in range(0,len(m['v']),3)]
  faces=[m['t'][i:i+3] for i in range(0,len(m['t']),3)]
  mesh=bpy.data.meshes.new(m['name']);mesh.from_pydata(vertices,[],faces);mesh.validate();mesh.update()
  ob=bpy.data.objects.new(m['name'],mesh);col.objects.link(ob)
  mat=bpy.data.materials.new(m['name']);mat.diffuse_color=tuple(m['color']);mat.use_nodes=True
  bs=mat.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=tuple(m['color']);bs.inputs['Roughness'].default_value=.55
  mesh.materials.append(mat)
  for p in mesh.polygons:p.use_smooth=True
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.006));floor=bpy.context.object
mat=bpy.data.materials.new('Floor');mat.diffuse_color=(.25,.27,.23,1);floor.data.materials.append(mat)
for loc,energy,size in [((1,-3,4),500,4),((-3,-1,2),250,3)]:
 bpy.ops.object.light_add(type='AREA',location=loc);ob=bpy.context.object;ob.data.energy=energy;ob.data.shape='DISK';ob.data.size=size
 ob.rotation_euler=(Vector((0,0,1))-ob.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(2,-4,1.6));cam=bpy.context.object;cam.rotation_euler=(Vector((0,.6,.6))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=1.65;scene.camera=cam
scene.world=bpy.data.worlds.new('Studio');scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.24,.26,.23,1)
scene.render.engine='CYCLES';scene.cycles.samples=24;scene.render.resolution_x=1400;scene.render.resolution_y=1100;scene.render.resolution_percentage=100
scene.render.filepath=str(ROOT/'design/pod1000/linnea30/cad-comparison.png')
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'design/pod1000/linnea30/pod-linnea-study.blend'),compress=True)
bpy.ops.render.render(write_still=True)
