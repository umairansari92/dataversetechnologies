import {
  BufferGeometry,
  CatmullRomCurve3,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { ServiceDivisionId } from "@/lib/site-config";
import { glassMaterial } from "../home/knot-shaders";
import { stardust, type Sculpture } from "../home/knot-renderer";

function application(compact: boolean): Sculpture {
  const model = new Group();
  const stack = new Group();
  stack.rotation.set(0.49, -0.64, 0.05);
  model.add(stack);
  const plate = new RoundedBoxGeometry(2.82, 0.15, 2.18, compact ? 2 : 4, 0.07);
  const glass = glassMaterial();
  const edge = new MeshBasicMaterial({ color: 0x94e9ff });
  const rail = new RoundedBoxGeometry(0.043, 0.026, 0.043, 1, 0.012);
  const blocks = new InstancedMesh(rail, edge, 12);
  let index = 0;
  for (const horizontal of [-1.23, 1.23])
    for (const depth of [-0.91, 0.91]) {
      blocks.setMatrixAt(
        index++,
        new Matrix4().makeScale(0.5, 64, 0.5).setPosition(horizontal, 0, depth),
      );
    }
  const plates = [-1, 0, 1].map((level) => {
    const layer = new Mesh(plate, glass);
    layer.position.y = level * 0.81;
    stack.add(layer);
    return layer;
  });
  stack.add(blocks);
  const screen = plates[2];
  if (screen) {
    const ui = new Group();
    for (const [width, depth, left, top] of [
      [2.35, 0.065, 0, -0.76],
      [0.57, 1.16, -0.9, 0.09],
      [1.6, 0.48, 0.37, -0.26],
      [0.72, 0.48, -0.08, 0.44],
      [0.75, 0.48, 0.8, 0.44],
    ] as const) {
      const panel = new Mesh(
        new RoundedBoxGeometry(width, 0.026, depth, 2, 0.013),
        new MeshBasicMaterial({
          color: depth === 0.065 ? 0xd9faff : 0x84cfff,
          transparent: true,
          opacity: depth === 0.065 ? 0.96 : 0.54,
        }),
      );
      panel.position.set(left, 0.092, top);
      ui.add(panel);
    }
    screen.add(ui);
  }
  for (let dot = 0; dot < 8; dot++) {
    blocks.setMatrixAt(
      index++,
      new Matrix4()
        .makeScale(1.6, 1.6, 1.6)
        .setPosition(-0.98 + dot * 0.23, 0.12, 1.02),
    );
  }
  return {
    model,
    update(seconds) {
      stack.rotation.y = -0.64 + 0.24 * Math.sin(seconds * 0.36);
      plates.forEach((layer, position) => {
        layer.position.y = (position - 1) * (0.81 + 0.09 * Math.sin(seconds * 1.24));
      });
    },
  };
}
function network(compact: boolean): Sculpture {
  const model = new Group();
  const count = compact ? 86 : 164;
  const nodes = new InstancedMesh(
    new SphereGeometry(0.038, 8, 6),
    new MeshBasicMaterial({ color: 0xc6f4ff }),
    count,
  );
  const points: Vector3[] = [];
  const links: Vector3[] = [];
  for (let index = 0; index < count; index++) {
    const angle = index * 2.399963;
    const height = 1 - (2 * (index + 0.5)) / count;
    const circle = Math.sqrt(1 - height * height);
    const point = new Vector3(
      Math.sin(angle) * circle,
      height,
      Math.cos(angle) * circle,
    ).multiplyScalar(1.64 + 0.13 * Math.cos(3 * angle));
    const scale = 0.5 + (index % 7) * 0.15;
    nodes.setMatrixAt(
      index,
      new Matrix4().makeScale(scale, scale, scale).setPosition(point),
    );
    for (const other of points)
      if (point.distanceToSquared(other) < (compact ? 0.79 : 0.49))
        links.push(other, point);
    if (index % 5 === 0) links.push(point, new Vector3());
    points.push(point);
  }
  const lattice = new LineSegments(
    new BufferGeometry().setFromPoints(links),
    new LineBasicMaterial({ color: 0x729aff, transparent: true, opacity: 0.54 }),
  );
  const core = new Mesh(
    new SphereGeometry(0.81, compact ? 24 : 48, 32),
    glassMaterial(52),
  );
  const outer = new Mesh(
    new TorusGeometry(2.12, 0.014, 6, 136),
    new MeshBasicMaterial({ color: 0x9e94ff }),
  );
  outer.rotation.set(1.16, -0.33, -0.5);
  model.add(nodes, lattice, core, outer);
  return {
    model,
    update(seconds) {
      nodes.rotation.y = lattice.rotation.y = 0.14 * seconds;
      core.rotation.z = seconds * 0.18 + 0.44;
      core.scale.setScalar(1 + 0.052 * Math.sin(seconds * 1.6));
      outer.rotation.y = -0.33 + 0.35 * Math.sin(seconds * 0.35);
    },
  };
}
function pathways(compact: boolean): Sculpture {
  const model = new Group();
  const glass = glassMaterial();
  const station = new RoundedBoxGeometry(0.73, 0.73, 0.48, compact ? 2 : 4, 0.13);
  const routes = new Group();
  routes.rotation.set(-0.32, 0.32, 0.15);
  model.add(routes);
  const ring = new TorusGeometry(0.185, 0.018, 7, 36);
  const pulse = new MeshBasicMaterial({ color: 0xd1f6ff });
  const dot = new SphereGeometry(0.078, 10, 8);
  function hub(point: Vector3, scale = 1) {
    const block = new Mesh(station, glass);
    const inlet = new Mesh(ring, pulse);
    inlet.position.z = 0.26;
    block.add(inlet);
    block.scale.setScalar(scale);
    block.position.copy(point);
    routes.add(block);
  }
  const start = new Vector3(-1.91, 0, 0.36),
    end = new Vector3(1.91, 0, -0.36);
  hub(start, 1.27);
  hub(end, 1.27);
  const paths = [-1, 0, 1].map((level) => {
    const middle = new Vector3(0, level * 1.18, level * 0.46);
    hub(middle);
    const curve = new CatmullRomCurve3([
      start,
      new Vector3(-1.35, level * 0.16, 0.21),
      new Vector3(-0.89, level * 1.09, level * 0.41),
      middle,
      new Vector3(0.89, level * 1.09, level * 0.41),
      new Vector3(1.35, level * 0.16, -0.21),
      end,
    ]);
    const tube = new Mesh(new TubeGeometry(curve, 60, 0.064, 8, false), glass);
    const packet = new Mesh(dot, pulse);
    routes.add(tube, packet);
    return { curve, packet };
  });
  return {
    model,
    update(seconds) {
      routes.rotation.y = 0.32 + 0.2 * Math.sin(seconds * 0.54);
      paths.forEach(({ curve, packet }, index) =>
        curve.getPointAt((seconds * 0.27 + index * 0.31 + 0.19) % 1, packet.position),
      );
    },
  };
}
export function createDivision(id: ServiceDivisionId, compact: boolean) {
  const build = {
    "web-development": application,
    "ai-solutions": network,
    "business-automation": pathways,
  }[id];
  const sculpture = build(compact);
  sculpture.model.add(stardust(compact ? 72 : 184));
  return sculpture;
}
