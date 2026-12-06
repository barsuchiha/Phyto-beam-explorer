"""Compact 25-degree full opening; unchanged E27 envelopes, 70mm recess.
Rebuild with build123d 0.10.0 / ocp_gordon 0.1.17. Angle uses the same full-angle
convention as the fitting room's screen control (half angle to vertical).
"""
from pathlib import Path
from math import tan, radians
import json
from build123d import import_step, export_step, Compound, Solid, Plane, Keep, Edge, Wire, Face, Axis, Color
from bellflower_petals import petal_shell
ROOT=Path(__file__).resolve().parents[1]
OPENING=25.0
SCALE=.7
EMITTER=70.0
SOCKET_BOTTOM=EMITTER+118.3
SOCKET_TOP=EMITTER+158.3
FAC=122/35.4
OLD_CUT=103*FAC
# Preserve the existing bayonet flange at z208, scaling its adapter envelope.
SHIFT=208-391.95060473183*SCALE
JOIN=OLD_CUT*SCALE+SHIFT
original=list(import_step(ROOT/'design/bellflower/Bellflower_01_Adapter_v6.step').children)
def one(s):
 ss=s.solids();assert len(ss)==1,len(ss)
 return ss[0]
def style(s,p):
 s=one(s);s.label=p.label;s.color=p.color;assert s.is_valid
 return s
def cyl(r,z,h):return Solid.make_cylinder(r,h,Plane(origin=(0,0,z)))
def revolve(points):
 edges=[Edge.make_line((a,0,b),(c,0,d)) for (a,b),(c,d) in zip(points,points[1:]+points[:1])]
 return Solid.revolve(Face(Wire(edges)),360,Axis.Z)
# Radius of the exact source meridian at its original cut. This preserves the
# existing top joint; only the lower shade profile is regenerated.
profile=[(53.3,2.1),(57.1,38),(37,88),(17.7,114.3)]
def curve(t,j):return sum(p[j]*w for p,w in zip(profile,((1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3)))
a,b=0.,1.
for _ in range(80):
 t=(a+b)/2
 if curve(t,1)<103:a=t
 else:b=t
RTOP=curve((a+b)/2,0)*FAC*SCALE
WALL=2*FAC*SCALE
GAP=.74*FAC*SCALE
CLEAR_WALL=1.55*FAC*SCALE
BOTTOM_Z=2.1
RBOTTOM=RTOP+(JOIN-BOTTOM_Z)*tan(radians(OPENING/2))
meridian=[(RBOTTOM+(RTOP-RBOTTOM)*t,BOTTOM_Z+(JOIN-BOTTOM_Z)*t) for t in (0,1/3,2/3,1)]
parts=[p.scale(SCALE).translate((0,0,SHIFT)) for p in original]
neck=one(parts[0].split(Plane(origin=(0,0,JOIN)),keep=Keep.TOP))
metal=one(petal_shell(meridian,WALL).fuse(neck))
parts[0]=style(metal,original[0])
# Full clear optical insert behind the petal cutouts, with the original joint
# and retention tabs at the top. Its bottom plane remains at z=0.
ro=RBOTTOM-WALL-GAP;ri=ro-CLEAR_WALL
rt=RTOP-WALL-GAP;rit=rt-CLEAR_WALL
cup=revolve([(0,0),(ro-1,0),(ro,BOTTOM_Z),(rt,JOIN),(rit,JOIN),(ri,BOTTOM_Z),(0,BOTTOM_Z)])
rim=one(parts[1].split(Plane(origin=(0,0,JOIN)),keep=Keep.TOP))
parts[1]=style(one(cup.fuse(rim)),original[1])
# Preserve actual gland and cable diameters instead of scaling hardware.
old_cap=original[13];cap=parts[13]
new_support=cap.bounding_box().max.Z
old_support=old_cap.bounding_box().max.Z
cap=one(cap.cut(cyl(3.86,new_support-20,25)))
# The socket and short hollow holder sit wholly inside the adapter envelope.
end=new_support-.7
holder=one(cyl(8,SOCKET_TOP,end-SOCKET_TOP).cut(cyl(4,SOCKET_TOP-1,end-SOCKET_TOP+2)))
parts[13]=style(one(cap.fuse(holder)),old_cap)
parts[13].label='Cable_centring_cap_with_E27_drop_tube'
for i in (14,15):parts[i]=style(original[i].translate((0,0,new_support-old_support)),original[i])
assert all(p.is_valid and p.volume>0 for p in parts)
fixture=Compound(label='Bellflower 01 compact - full opening 25deg - E27 recess 70mm',children=parts)
file=ROOT/'design/bellflower/Bellflower_01_E27_70mm.step'
export_step(fixture,file)
check=import_step(file)
assert len(check.solids())==16 and all(s.is_valid for s in check.solids())
report=dict(opening_full_deg=OPENING,wall_to_axis_deg=OPENING/2,source_z_mm=EMITTER,
 rim_z_mm=parts[1].bounding_box().min.Z,shell_width_mm=parts[0].bounding_box().size.X,
 shell_height_mm=parts[0].bounding_box().size.Z,adapter_scale=SCALE,
 adapter_min_z_mm=min(p.bounding_box().min.Z for p in parts[2:14]),
 adapter_max_z_mm=new_support,socket_bottom_z_mm=SOCKET_BOTTOM,socket_top_z_mm=SOCKET_TOP,
 fixture_height_with_cord_mm=fixture.bounding_box().size.Z,
 fixture_height_without_cord_mm=max(p.bounding_box().max.Z for p in parts[:-1]),variants=[])
assert report['adapter_min_z_mm']<SOCKET_BOTTOM<SOCKET_TOP<new_support
assert abs(EMITTER-report['rim_z_mm']-70)<1e-5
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
(ROOT/'design/bellflower/taper-checks.json').write_text(json.dumps(report,indent=2)+'\n')
print(report,flush=True)
