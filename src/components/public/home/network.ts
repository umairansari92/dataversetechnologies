import {
  Group,
  ShaderMaterial,
  Texture,
  LinearFilter,
  SphereGeometry,
  Mesh,
  MeshBasicMaterial,
  Vector3,
  QuadraticBezierCurve3,
  TubeGeometry,
  AdditiveBlending,
} from "three";
import type { Sculpture } from "./knot-renderer";

// Project the already decoded hero image onto the front of the sphere. At rest
// the map lines up with the still underneath, including the original lighting.
function globeMaterial(poster: HTMLImageElement) {
  const artwork = new Texture(poster);
  artwork.minFilter = LinearFilter;
  artwork.generateMipmaps = false;
  function refreshArtwork() {
    artwork.needsUpdate = true;
  }
  refreshArtwork();
  poster.addEventListener("load", refreshArtwork);
  const material = new ShaderMaterial({
    uniforms: { artwork: { value: artwork } },
    vertexShader: `
      varying vec4 original;
      varying vec4 rotated;
      void main() {
        original = projectionMatrix * viewMatrix * vec4(position, 1.);
        rotated = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        gl_Position = rotated;
      }`,
    fragmentShader: `
      uniform sampler2D artwork;
      varying vec4 original;
      varying vec4 rotated;

      // Match the canvas bounds in hero.module.css. Texture coordinates start
      // at the lower left, while the poster is positioned from the top.
      vec2 posterUV(vec4 clip) {
        return vec2(.497, .578) + clip.xy / clip.w * vec2(.358, .5);
      }
      void main() {
        vec2 current = posterUV(rotated);
        vec2 source = posterUV(original);
        // Keep the rim light and foreground fixed as the continents turn.
        float rim = length(rotated.xy / rotated.w);
        float edge = 1. - smoothstep(.63, .695, rim);
        float lid = max(.615 - current.x + .22 * (current.y - .50),
                        current.y - .50 - .16 * (current.x - .615));
        float movement = edge * smoothstep(.034, .135, lid);
        gl_FragColor = texture2D(artwork, mix(current, source, movement)) * edge;
      }`,
  });
  material.addEventListener("dispose", () => {
    poster.removeEventListener("load", refreshArtwork);
    artwork.dispose();
  });
  return material;
}

export function network(compact: boolean, poster: HTMLImageElement): Sculpture {
  const model = new Group();
  const connections = new Group();
  model.add(connections);
  const surface = new Mesh(
    new SphereGeometry(1.87, compact ? 48 : 72, compact ? 32 : 48),
    globeMaterial(poster),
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
    connections.add(line, point, node);
    return { point, path };
  });
  return {
    model,
    update(seconds) {
      // Keep direct interaction on the routes. A slow, bounded turn preserves
      // the same face of the globe and eases through each change of direction.
      connections.rotation.copy(model.rotation);
      const phase = (seconds * Math.PI * 2) / 22;
      model.rotation.set(0.014 * (1 - Math.cos(phase)), 0.085 * Math.sin(phase), 0);
      routes.forEach(({ point, path }, index) => {
        path.getPoint((seconds * 0.115 + index * 0.32) % 1, point.position);
      });
    },
  };
}
