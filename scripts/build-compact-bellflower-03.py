"""Four-facet Bellflower 3 with the shared compact E27 adapter.
25 degrees is the full angle along opposite corner generators. The four curved
facets transition to the common round shoulder; it is not a circular cone.
"""
from pathlib import Path
from math import tan, radians
import json
from build123d import import_step, export_step, Solid, Plane, Keep, Compound, Color, Edge, Wire, Face, Axis
from bellflower_facets import skinned_part
ROOT=Path(__file__).resolve().parents[1]
CUT=160.0
ANGLE=25.0
EMITTER=70.0
reference=list(import_step(ROOT/'design/bellflower/Bellflower_01_E27_70mm.step').children)
def one(s):
 ss=s.solids();assert len(ss)==1,len(ss)
 return ss[0]
def cyl(r,z,h):return Solid.make_cylinder(r,h,Plane(origin=(0,0,z)))
def revolve(points):
 edges=[Edge.make_line((a,0,b),(c,0,d)) for (a,b),(c,d) in zip(points,points[1:]+points[:1])]
 return Solid.revolve(Face(Wire(edges)),360,Axis.Z)
neck=one(reference[0].split(Plane(origin=(0,0,CUT)),keep=Keep.TOP))
cut_faces=[f for f in neck.faces() if f.bounding_box().size.Z<1e-5 and abs(f.bounding_box().min.Z-CUT)<1e-5]
cut_face=max(cut_faces,key=lambda f:f.area)
radii=sorted(w.bounding_box().size.X/2 for w in cut_face.wires())
assert len(radii)==2,radii
RTOP=radii[-1];WALL=radii[-1]-radii[0]
slope=tan(radians(ANGLE/2))
RBOTTOM=RTOP+CUT*slope
stations=[(RBOTTOM-z*slope,z,fullness,rise) for z,fullness,rise in
          [(0,.766,16.5),(CUT/3,.80,10),(2*CUT/3,.92,3.8),(CUT,1,0)]]
base=skinned_part(stations,[WALL]*4,'A_01_-_Four_panel_shade_with_E27_bayonet')
base.color=Color(.83,.82,.78,1)
neck.label='A_02_-_Crown_mounting_neck'
neck.color=Color(.67,.69,.70,1)
shell=Compound(children=[base,neck])
assert base.is_valid and neck.is_valid
# Replace only the shade. Sketch 3 has an open four-lobed lower rim rather than
# Sketch 1's clear optical cup. The common adapter/holder remains unchanged.
parts=[base,neck]+reference[2:]
assert len(parts)==16 and all(p.is_valid for p in parts)
fixture=Compound(label='Bellflower 03 compact - 25deg - E27 recess 70mm',children=parts)
file=ROOT/'design/bellflower/Bellflower_03_E27_70mm.step'
export_step(fixture,file)
reopened=import_step(file)
assert len(reopened.solids())==16 and all(s.is_valid for s in reopened.solids())
prior=json.loads((ROOT/'design/bellflower/taper-checks.json').read_text())
report={k:prior[k] for k in ['adapter_scale','adapter_min_z_mm','adapter_max_z_mm','socket_bottom_z_mm','socket_top_z_mm']}
report.update(model='bell03v6',opening_full_deg=ANGLE,wall_to_axis_deg=ANGLE/2,
 angle_definition='opposite corner generators; four curved facets blend into a circular shoulder',
 source_z_mm=EMITTER,rim_z_mm=shell.bounding_box().min.Z,
 shell_width_mm=shell.bounding_box().size.X,shell_height_mm=shell.bounding_box().size.Z,
 body_height_to_round_shoulder_mm=CUT,wall_radial_gauge_mm=WALL,
 fixture_height_with_cord_mm=fixture.bounding_box().size.Z,
 fixture_height_without_cord_mm=max(p.bounding_box().max.Z for p in parts[:-1]),variants=[])
assert abs(EMITTER-report['rim_z_mm']-70)<1e-5
assert report['adapter_min_z_mm']<report['socket_bottom_z_mm']<report['socket_top_z_mm']<report['adapter_max_z_mm']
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
(ROOT/'design/bellflower/bell03-taper-checks.json').write_text(json.dumps(report,indent=2)+'\n')
print(report,flush=True)
