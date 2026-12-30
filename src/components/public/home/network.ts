import {
  Group,
  ShaderMaterial,
  RepeatWrapping,
  TextureLoader,
  type Texture,
  SphereGeometry,
  Mesh,
  MeshBasicMaterial,
  Vector3,
  QuadraticBezierCurve3,
  TubeGeometry,
  AdditiveBlending,
} from "three";
import type { Sculpture } from "./knot-renderer";

const radiansPerDegree = Math.PI / 180;
// The previous 22 second sway peaked at 0.085 * 2π / 22 radians per second.
// Keep that pace plus 10% throughout the entire eastward rotation.
const radiansPerSecond = (0.085 * Math.PI * 2 * 1.1) / 22;
const initialAngle = -53 * radiansPerDegree;
const axisTilt = 16 * radiansPerDegree;

function destination(latitude: number, longitude: number) {
  const parallel = latitude * radiansPerDegree;
  const meridian = longitude * radiansPerDegree;
  return new Vector3(
    Math.cos(parallel) * Math.cos(meridian),
    Math.sin(parallel),
    -Math.cos(parallel) * Math.sin(meridian),
  ).multiplyScalar(1.94);
}

export async function network(compact: boolean): Promise<Sculpture> {
  const land = await new TextureLoader().loadAsync("/scenes/earth-land.webp");
  return createEarth(compact, land);
}

export function createEarth(compact: boolean, land: Texture): Sculpture {
  const model = new Group();
  const earth = new Group();
  model.add(earth);
  const surface = new Mesh(
    new SphereGeometry(1.87, compact ? 56 : 88, compact ? 36 : 56),
    earthMaterial(land),
  );
  surface.renderOrder = -1;
  earth.add(surface);
  const destinations = [
    destination(40.7, -74),
    destination(51.5, -0.1),
    destination(-23.6, -46.6),
    destination(6.5, 3.4),
    destination(-1.3, 36.8),
    destination(24.9, 67),
    destination(1.3, 103.8),
    destination(35.7, 139.7),
    destination(21.3, -157.8),
    destination(37.8, -122.4),
  ];
  const routes = destinations.map((start, index) => {
    const finish = destinations[(index + 1) % destinations.length] ?? start;
    const midpoint = start.clone().lerp(finish, 0.5);
    const apex = midpoint.clone().setLength(4.12 - midpoint.length());
    const path = new QuadraticBezierCurve3(start, apex, finish);
    const color = index % 2 ? 0x93abff : 0x5edfff;
    const line = new Mesh(
      new TubeGeometry(path, compact ? 22 : 46, 0.0045, 4, false),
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
    earth.add(line, point, node);
    return { point, path };
  });
  return {
    model,
    update(seconds) {
      earth.rotation.set(axisTilt, initialAngle + seconds * radiansPerSecond, 0);
      routes.forEach(({ point, path }, index) => {
        path.getPoint((seconds * 0.115 + index * 0.32) % 1, point.position);
      });
    },
  };
}

// A full longitude wrap keeps the coastlines continuous at the date line.
// Only the land mask turns with the globe. Lighting stays in camera space.
function earthMaterial(land: Texture) {
  land.wrapS = RepeatWrapping;
  const material = new ShaderMaterial({
    uniforms: { land: { value: land } },
    vertexShader: `
      varying vec2 locationUV;
      varying vec3 viewNormal;
      void main() {
        locationUV = uv;
        viewNormal = normalMatrix * normal;
        vec4 vertex = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * vertex;
      }`,
    fragmentShader: `
      uniform sampler2D land;
      varying vec2 locationUV;
      varying vec3 viewNormal;

      // Stable points in map space, with the grid fading at grazing angles.
      float pointLight(vec2 location) {
        vec2 cells = location * vec2(610., 305.);
        vec3 seed = fract(floor(cells).xyx * vec3(.1031, .103, .0973));
        seed += dot(seed, seed.yzx + 33.33);
        float intensity = fract((seed.x + seed.y) * seed.z);
        float point = 1. - smoothstep(.03, .45, length(fract(cells) - .5));
        float footprint = max(fwidth(cells.x), fwidth(cells.y));
        return smoothstep(.69, 1., intensity) * point * (1. - smoothstep(.5, 1.4, footprint));
      }

      void main() {
        vec3 normal = normalize(viewNormal);
        float facing = clamp(normal.z, 0., 1.);
        float sunlight = max(0., dot(normal, vec3(-.45, .8, .39)));
        float rim = pow(1. - facing, 2.7);
        float continent = texture2D(land, locationUV, -.55).r;
        float region = texture2D(land, locationUV, .85).r;
        float shore = 4. * region * (1. - region) * smoothstep(0., .38, facing);
        vec2 grid = locationUV * vec2(24., 12.);
        vec2 derivative = max(fwidth(grid), vec2(.0001));
        vec2 line = abs(fract(grid + .5) - .5) / derivative;
        float meridian = 1. - smoothstep(0., .78, min(line.x, line.y));
        float detail = smoothstep(.12, .6, facing);

        // Continue the two fixed foreground orbits across the moving map.
        float curve = normal.y - .105 * normal.x * normal.x;
        vec2 orbit = abs(vec2(curve + .642, curve + .454));
        float orbitWidth = max(.003, fwidth(curve));
        vec2 band = 1. - smoothstep(vec2(0.), vec2(orbitWidth), orbit);

        vec3 color = vec3(.022, .076, .16) + vec3(.02, .035, .073) * sunlight;
        color += vec3(.08, .155, .26) * continent * (.85 + sunlight);
        color += vec3(.19, .34, .42) * shore;
        color += vec3(.67, .85, .95) * pointLight(locationUV) * continent * detail;
        color += vec3(.037, .081, .12) * meridian * detail;
        color += vec3(.45, .74, .96) * rim;
        color += vec3(.12, .29, .38) * (band.x + .48 * band.y);
        gl_FragColor = vec4(color, 1.);
      }`,
  });
  material.addEventListener("dispose", () => land.dispose());
  return material;
}
