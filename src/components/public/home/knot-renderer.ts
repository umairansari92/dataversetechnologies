import {
  Group,
  Mesh,
  Points,
  LineSegments,
  InstancedMesh,
  BufferGeometry,
  Float32BufferAttribute,
  PointsMaterial,
  MeshBasicMaterial,
  TorusGeometry,
  SphereGeometry,
  AdditiveBlending,
  type Material,
  type Object3D,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { glassMaterial } from "./knot-shaders";

export type Sculpture = { model: Group; update: (seconds: number) => void };
export function release(root: Object3D) {
  const materials = new Set<Material>();
  const buffers = new Set<BufferGeometry>();
  root.traverse((child) => {
    if (
      child instanceof Mesh ||
      child instanceof Points ||
      child instanceof LineSegments
    ) {
      buffers.add(child.geometry);
      for (const material of [child.material].flat()) materials.add(material);
      if (child instanceof InstancedMesh) child.dispose();
    }
  });
  materials.forEach((material) => material.dispose());
  buffers.forEach((buffer) => buffer.dispose());
}

export function stardust(count: number) {
  const coords = [];
  for (let index = 0; index < count; index++) {
    const theta = index * 2.399963;
    const radius = 0.6 + 2.55 * (((index * 97) % 347) / 347);
    coords.push(
      Math.sin(theta) * radius,
      Math.cos(theta) * radius,
      Math.cos(index * 12.3) * 1.4,
    );
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(coords, 3));
  return new Points(
    geometry,
    new PointsMaterial({
      color: 0x8acbff,
      size: 0.012,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  );
}

export async function ribbon(compact: boolean): Promise<Sculpture> {
  const file = await new GLTFLoader().loadAsync(
    compact ? "/scenes/ribbon-small.glb" : "/scenes/ribbon.glb",
  );
  const model = new Group();
  const glass = glassMaterial(compact ? 38 : 64);
  file.scene.traverse((child) => {
    if (child instanceof Mesh) {
      child.material.dispose();
      child.material = glass;
    }
  });
  file.scene.rotation.z = 0.38;
  model.add(file.scene);
  const halo = new Group();
  const orbit = new Mesh(
    new TorusGeometry(2.56, 0.003, 4, 160),
    new MeshBasicMaterial({ color: 0x8acaff, transparent: true, opacity: 0.43 }),
  );
  const point = new Mesh(
    new SphereGeometry(0.035, 12, 10),
    new MeshBasicMaterial({ color: 0xb9fbff }),
  );
  const satellite = new Mesh(
    new SphereGeometry(0.021, 10, 8),
    new MeshBasicMaterial({ color: 0xb4aaff }),
  );
  halo.rotation.set(0.94, 0.25, 0.22);
  halo.add(orbit, point, satellite);
  const dust = stardust(compact ? 105 : 320);
  const core = new Mesh(new SphereGeometry(0.24, 32, 20), glassMaterial());
  model.add(halo, dust, core);
  return {
    model,
    update(seconds) {
      const angle = seconds * 0.19 + 0.4;
      point.position.set(2.56 * Math.cos(angle), 2.56 * Math.sin(angle), 0);
      satellite.position.copy(point.position).negate();
      file.scene.rotation.z = 0.38 + seconds * 0.043;
      file.scene.rotation.y = 0.14 + 0.21 * Math.sin(seconds * 0.24);
      dust.rotation.z = -seconds * 0.012;
      if (glass.uniforms.time) glass.uniforms.time.value = seconds;
    },
  };
}
