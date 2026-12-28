// Run with node scripts/sculpture.mjs to regenerate the two local GLBs.
// The three lobes all follow one uninterrupted path. Using a swept ellipse
// lets each turn present a different face to the light.
import { mkdir, writeFile } from "node:fs/promises";
import { Curve, Vector3, TubeGeometry } from "three";

class Ribbon extends Curve {
  getPoint(progress, target = new Vector3()) {
    const angle = progress * Math.PI * 2;
    const radius = 1.32 + 0.52 * Math.cos(3 * angle);
    return target.set(
      radius * Math.cos(2 * angle),
      radius * Math.sin(2 * angle),
      0.67 * Math.sin(3 * angle),
    );
  }
}

function buildMesh(segments, sides) {
  const path = new Ribbon();
  const mesh = new TubeGeometry(path, segments, 1, sides, true);
  const { position, normal, uv } = mesh.attributes;
  for (let step = 0; step <= segments; step++) {
    const fraction = step / segments;
    const center = path.getPointAt(fraction);
    const spin = Math.PI * 2 * fraction + 0.45;
    const width = 0.51 + 0.07 * Math.cos(6 * Math.PI * fraction);
    const height = 0.275;
    for (let side = 0; side <= sides; side++) {
      const index = step * (sides + 1) + side;
      const angle = (side / sides) * Math.PI * 2;
      const basis = (horizontal, vertical) =>
        mesh.normals[step]
          .clone()
          .multiplyScalar(horizontal * Math.cos(spin) - vertical * Math.sin(spin))
          .addScaledVector(
            mesh.binormals[step],
            horizontal * Math.sin(spin) + vertical * Math.cos(spin),
          );
      const point = basis(width * Math.cos(angle), height * Math.sin(angle)).add(
        center,
      );
      const direction = basis(
        Math.cos(angle) / width,
        Math.sin(angle) / height,
      ).normalize();
      position.setXYZ(index, ...point.toArray());
      normal.setXYZ(index, ...direction.toArray());
    }
  }
  mesh.computeBoundingBox();
  const chunks = [],
    bufferViews = [],
    accessors = [];
  let offset = 0;
  function append(attribute, type, bounds = {}) {
    const bytes = Buffer.from(attribute.array.buffer);
    bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: bytes.length });
    accessors.push({
      bufferView: chunks.length,
      componentType: type === "SCALAR" ? 5123 : 5126,
      count: attribute.count,
      type,
      ...bounds,
    });
    chunks.push(bytes);
    offset += bytes.length;
  }
  append(position, "VEC3", {
    min: mesh.boundingBox.min.toArray(),
    max: mesh.boundingBox.max.toArray(),
  });
  append(normal, "VEC3");
  append(uv, "VEC2");
  append(mesh.index, "SCALAR");
  const description = {
    asset: { version: "2.0", generator: "DataVerse" },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0 }],
    meshes: [
      {
        primitives: [
          { attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 }, indices: 3 },
        ],
      },
    ],
    buffers: [{ byteLength: offset }],
    bufferViews,
    accessors,
  };
  const json = JSON.stringify(description);
  const manifest = Buffer.from(json.padEnd(Math.ceil(json.length / 4) * 4));
  const words = (...values) => Buffer.from(new Uint32Array(values).buffer);
  return Buffer.concat([
    words(0x46546c67, 2, 28 + manifest.length + offset, manifest.length, 0x4e4f534a),
    manifest,
    words(offset, 0x004e4942),
    ...chunks,
  ]);
}
await mkdir("public/scenes", { recursive: true });
await writeFile("public/scenes/ribbon.glb", buildMesh(192, 32));
await writeFile("public/scenes/ribbon-small.glb", buildMesh(112, 18));
