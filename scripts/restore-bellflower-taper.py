"""Restore the original tapered shade; place the E27 face 70mm above its rim.
Run from anywhere with build123d 0.10.0 and ocp_gordon 0.1.17.
The original v6 / shade STEP is the owning geometric reference. Do not flatten
its lower half to achieve an emitter recess: the source and holder move instead.
"""
from pathlib import Path
import json
from build123d import import_step, export_step, Compound, Solid, Plane

ROOT = Path(__file__).resolve().parents[1]
EMITTER = 70.0
SOURCE_HEIGHT = 144.0
SOCKET_TOP = EMITTER + 158.3
parts = list(import_step(ROOT / 'design/bellflower/Bellflower_01_Adapter_v6.step').children)
assert len(parts) == 16

def one(shape):
    solids = shape.solids()
    assert len(solids) == 1, len(solids)
    return solids[0]

# A hollow drop tube connects the lower common socket datum to the existing
# centring cap. The three replaceable lamp bodies retain their original sizes.
cap_index = next(i for i, p in enumerate(parts) if 'centring_cap' in p.label)
cap = parts[cap_index]
top = 535.75
outer = Solid.make_cylinder(8, top - SOCKET_TOP, Plane(origin=(0, 0, SOCKET_TOP)))
inner = Solid.make_cylinder(4, top - SOCKET_TOP + 2, Plane(origin=(0, 0, SOCKET_TOP - 1)))
tube = one(outer.cut(inner))
joined = one(cap.fuse(tube))
assert joined.is_valid
joined.label = 'Cable_centring_cap_with_E27_drop_tube'
joined.color = cap.color
parts[cap_index] = joined

rim = min(parts[1].bounding_box().min.Z, parts[0].bounding_box().min.Z)
assert abs(EMITTER - rim - 70) < 1e-5
shell_box = parts[0].bounding_box()
assert shell_box.size.Z / shell_box.size.X > .9
assembly = Compound(label='Bellflower 01 + v6 - tapered shade - E27 recess 70mm', children=parts)
file = ROOT / 'design/bellflower/Bellflower_01_E27_70mm.step'
export_step(assembly, file)
reopened = import_step(file)
assert len(reopened.solids()) == 16 and all(s.is_valid for s in reopened.solids())

def cylinder(r, z, h):
    return Solid.make_cylinder(r, h, Plane(origin=(0, 0, z)))

def profile(points):
    from build123d import Edge, Wire, Face, Axis
    edges = [Edge.make_line((a, 0, b), (c, 0, d)) for (a, b), (c, d) in zip(points, points[1:] + points[:1])]
    return Solid.revolve(Face(Wire(edges)), 360, Axis.Z)

checks = []
for diameter in (65, 80, 100):
    r = diameter / 2
    top = EMITTER + 118
    lamp = profile([(0, EMITTER + 1.5), (r - 5, EMITTER + 1.5), (r - 5, EMITTER + 58),
                    (20, EMITTER + 78), (20, top), (13.5, top), (13.5, top + 26), (0, top + 26)])
    from build123d import Axis
    for k in range(24):
        fin = Solid.make_box(5.5, 1.2, 54, Plane(origin=(r - 5.3, -.6, EMITTER + 3))).rotate(Axis.Z, k * 15)
        lamp = one(lamp.fuse(fin))
    window = cylinder(r - 5, EMITTER, 1.5)
    socket = one(cylinder(21.5, top + .3, 40).cut(cylinder(13.9, top, 29), cylinder(4.5, top, 42)))
    clashes = []
    for component_name, component in [('lamp', lamp), ('window', window), ('socket', socket)]:
        for p in parts:
            shared = component.intersect(p)
            volume = sum(s.volume for s in shared.solids()) if shared else 0
            if volume > .02:
                clashes.append(dict(component=component_name, fixture=p.label, volume_mm3=volume))
    assert not clashes, clashes
    checks.append(dict(diameter_mm=diameter, recess_mm=EMITTER-rim, clashes=clashes))
    print(checks[-1], flush=True)

result = dict(source_z_mm=EMITTER, rim_z_mm=rim, shell_height_mm=shell_box.size.Z,
              shell_width_mm=shell_box.size.X, socket_top_mm=SOCKET_TOP, variants=checks)
(ROOT / 'design/bellflower/taper-checks.json').write_text(json.dumps(result, indent=2) + '\n')
print('Stored', file, 'taper aspect ratio', shell_box.size.Z / shell_box.size.X, flush=True)
