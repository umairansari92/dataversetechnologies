import {
  Group,
  SphereGeometry,
  Mesh,
  MeshBasicMaterial,
  Vector3,
  QuadraticBezierCurve3,
  TubeGeometry,
  AdditiveBlending,
} from "three";
import type { Sculpture } from "./knot-renderer";

// The globe stays legible without WebGL. Render only the routes above its surface.
export function network(compact: boolean): Sculpture {
  const model = new Group();
  const surface = new Mesh(
    new SphereGeometry(1.87, 32, 20),
    new MeshBasicMaterial({ colorWrite: false }),
  );
  surface.renderOrder = -1;
  model.add(surface);
  const destinations = [
    new Vector3(-1.23, 0.74, 1.34),
    new Vector3(0.38, 0.9, 1.7),
    new Vector3(0.54, -0.15, 1.86),
    new Vector3(-0.6, -0.72, 1.7),
    new Vector3(-0.8, 1.36, 1.05),
  ].map((point) => point.normalize().multiplyScalar(1.94));
  const routes = destinations.slice(0, compact ? 3 : 5).map((start, index) => {
    const finish = destinations[(index + 1) % destinations.length] ?? start;
    const apex = start.clone().add(finish).normalize().multiplyScalar(2.38);
    const path = new QuadraticBezierCurve3(start, apex, finish);
    const color = index % 2 ? 0x93abff : 0x5edfff;
    const line = new Mesh(
      new TubeGeometry(path, compact ? 22 : 46, 0.003, 4, false),
      new MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.54,
        blending: AdditiveBlending,
      }),
    );
    const point = new Mesh(
      new SphereGeometry(0.018, 10, 8),
      new MeshBasicMaterial({ color: 0xfaedde }),
    );
    const pulse = new Mesh(
      new SphereGeometry(0.047, 10, 8),
      new MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.24,
        blending: AdditiveBlending,
      }),
    );
    const node = point.clone();
    node.position.copy(start);
    point.add(pulse);
    model.add(line, point, node);
    return { point, path };
  });
  return {
    model,
    update(seconds) {
      routes.forEach(({ point, path }, index) => {
        path.getPoint((seconds * 0.115 + index * 0.32) % 1, point.position);
      });
    },
  };
}
