import * as T from "../vendor/three.module.min.js";

// The same envelope as the STEP concept: fixed socket datum / emitter height,
// three radiator diameters. Thread and electrical internals are not modelled.
export function customE27Body(source) {
  const group = new T.Group(), r = source.size[0] / 2000;
  const metal = () => new T.MeshStandardMaterial({ color: 0xb9bec1, metalness: 0.75, roughness: 0.3 });
  const profile = [[0, .0015], [r - .005, .0015], [r - .005, .058],
    [.020, .078], [.020, .118], [.0135, .118], [.0135, .144], [0, .144]];
  const body = new T.Mesh(new T.LatheGeometry(profile.map(p => new T.Vector2(...p)), 48), metal());
  body.rotation.x = Math.PI / 2;
  group.add(body);
  for (let i = 0; i < 24; i++) {
    const angle = i * Math.PI / 12, radius = r - .00255;
    const fin = new T.Mesh(new T.BoxGeometry(.0055, .0012, .054), metal());
    fin.position.set(radius * Math.cos(angle), radius * Math.sin(angle), .030);
    fin.rotation.z = angle;
    group.add(fin);
  }
  const socket = new T.Mesh(new T.CylinderGeometry(.0215, .0215, .040, 32, 1, true),
    new T.MeshStandardMaterial({ color: 0xe7e3d8, roughness: .8, side: T.DoubleSide }));
  socket.rotation.x = Math.PI / 2;
  socket.position.z = .1383;
  group.add(socket);
  return group;
}
