"""Rounded bell with an integrated E27 neck; all units mm.
Concept envelopes, not electrical or manufacturing approval.
"""
from pathlib import Path
from math import cos,sin,pi
import json
from build123d import Solid,Plane,Edge,Wire,Face,Axis,Compound,Color,import_step,export_step
ROOT=Path(__file__).resolve().parents[1]
EMITTER=70.;NECK_R=26.;NECK_Z=185.;TOP=235.;WALL=3.
def one(s):
 ss=s.solids();assert len(ss)==1,len(ss)
 return ss[0]
def cyl(r,z,h):return Solid.make_cylinder(r,h,Plane(origin=(0,0,z)))
def revolve(points):
 edges=[Edge.make_line((a,0,b),(c,0,d)) for (a,b),(c,d) in zip(points,points[1:]+points[:1])]
 return Solid.revolve(Face(Wire(edges)),360,Axis.Z)
meridian=[(100,0),(113,40),(75,120),(26,160),(26,185)]
outer=Edge.make_bezier(*[(r,0,z) for r,z in meridian])
inner=Edge.make_bezier(*[(r-WALL,0,z) for r,z in reversed(meridian)])
edges=[outer,Edge.make_line((26,0,185),(26,0,TOP)),Edge.make_line((26,0,TOP),(23,0,TOP)),
 Edge.make_line((23,0,TOP),(23,0,185)),inner,Edge.make_line((97,0,0),(100,0,0))]
shell=Solid.revolve(Face(Wire(edges)),360,Axis.Z)
# Eight neck vents leave the fixture envelope unchanged.
for i in range(8):
 a=2*pi*i/8;d=(cos(a),sin(a),0)
 hole=Solid.make_cylinder(2,12,Plane(origin=(19*cos(a),19*sin(a),219),z_dir=d))
 shell=one(shell.cut(hole))
shell.label='Round_Petal_shade_with_integrated_E27_neck';shell.color=Color(.83,.82,.78,1)
cap=one(cyl(27,235,3).fuse(cyl(18,228.3,6.7)).cut(cyl(4.5,227,13)))
cap.label='Cable_cap_with_internal_socket_support';cap.color=Color(.68,.70,.71,1)
reference=list(import_step(ROOT/'design/bellflower/Bellflower_01_E27_70mm.step').children)
old_top=reference[13].bounding_box().max.Z
hardware=[]
for i in (14,15):
 p=reference[i].translate((0,0,238-old_top));p.label=reference[i].label;p.color=reference[i].color;hardware.append(p)
parts=[shell,cap,*hardware]
fixture=Compound(label='Rounded Bellflower - E27 socket in neck - recess 70mm',children=parts)
file=ROOT/'design/bellflower/Bellflower_Round_E27_Neck.step';export_step(fixture,file)
check=import_step(file);assert len(check.solids())==4 and all(s.is_valid for s in check.solids())
report=dict(model='bellRoundE27',source_z_mm=70,rim_z_mm=shell.bounding_box().min.Z,
 shell_width_mm=shell.bounding_box().size.X,shell_height_mm=shell.bounding_box().size.Z,
 neck_inner_diameter_mm=46,neck_outer_diameter_mm=52,neck_start_z_mm=185,
 socket_bottom_z_mm=188.3,socket_top_z_mm=228.3,body_top_z_mm=238,
 neck_vent_count=8,neck_vent_diameter_mm=4,adapter_present=False,
 fixture_height_with_cord_mm=fixture.bounding_box().size.Z,
 fixture_height_without_cord_mm=max(p.bounding_box().max.Z for p in parts[:-1]),variants=[])
for diameter in (65,80,100):
 r=diameter/2;top=EMITTER+118
 lamp=revolve([(0,EMITTER+1.5),(r-5,EMITTER+1.5),(r-5,EMITTER+58),(20,EMITTER+78),
 (20,top),(13.5,top),(13.5,top+26),(0,top+26)])
 for k in range(24):
  fin=Solid.make_box(5.5,1.2,54,Plane(origin=(r-5.3,-.6,EMITTER+3))).rotate(Axis.Z,k*15)
  lamp=one(lamp.fuse(fin))
 window=cyl(r-5,EMITTER,1.5)
 socket=one(cyl(21.5,top+.3,40).cut(cyl(13.9,top,29),cyl(4.5,top,42)))
 clashes=[]
 for label,component in [('lamp',lamp),('window',window),('socket',socket)]:
  for p in parts:
   shared=component.intersect(p)
   volume=sum(s.volume for s in shared.solids()) if shared else 0
   if volume>.02:clashes.append([label,p.label,volume])
 assert not clashes,clashes
 report['variants'].append(dict(diameter_mm=diameter,recess_mm=70,clashes=clashes))
 print(report['variants'][-1],flush=True)
assert abs(EMITTER-report['rim_z_mm']-70)<1e-5
(ROOT/'design/bellflower/rounded-neck-checks.json').write_text(json.dumps(report,indent=2)+'\n')
print(report,flush=True)
