import { vertexShaderSource, fragmentShaderSource } from "./knot-shaders";

// A UV grid with duplicated seams wraps around the curve in the vertex shader.
function makeGrid() {
  const rows = 400,
    columns = 104,
    stride = columns + 1;
  const coordinates = new Float32Array((rows + 1) * stride * 2);
  const indices = new Uint16Array(rows * columns * 6);
  let offset = 0;
  for (let row = 0; row <= rows; row++) {
    for (let column = 0; column <= columns; column++) {
      const vertex = row * stride + column,
        below = vertex + stride;
      coordinates[vertex * 2] = row / rows;
      coordinates[vertex * 2 + 1] = column / columns;
      if (row === rows || column === columns) continue;
      indices.set([vertex, vertex + 1, below, vertex + 1, below + 1, below], offset);
      offset += 6;
    }
  }
  return { coordinates, indices };
}

export function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  const program = gl.createProgram();
  const vertices = gl.createBuffer(),
    triangles = gl.createBuffer();
  const dispose = () => {
    gl.deleteProgram(program);
    gl.deleteBuffer(vertices);
    gl.deleteBuffer(triangles);
  };
  if (!program || !vertices || !triangles) {
    dispose();
    return null;
  }
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShaderSource],
    [gl.FRAGMENT_SHADER, fragmentShaderSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      dispose();
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return null;
  }
  gl.useProgram(program);
  const { coordinates, indices } = makeGrid();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, coordinates, gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangles);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  const time = gl.getUniformLocation(program, "phase"),
    tilt = gl.getUniformLocation(program, "tilt");
  return {
    dispose,
    resize() {
      const size = Math.min(
        1240,
        Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 1.6)),
      );
      if (size > 0 && (canvas.width !== size || canvas.height !== size)) {
        canvas.width = canvas.height = size;
        gl.viewport(0, 0, size, size);
      }
    },
    draw(phase: number, horizontal: number, vertical: number) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(time, phase);
      gl.uniform2f(tilt, horizontal, vertical);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    },
  };
}
