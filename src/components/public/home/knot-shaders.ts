import { DoubleSide, ShaderMaterial } from "three";

// Studio lighting in view space. Reflected strips give the ribbed glass a
// visible edge without shipping environment textures or rendering shadows.
export function glassMaterial(ribCount = 0) {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: { ribs: { value: ribCount }, time: { value: 0 } },
    vertexShader: `
   varying vec2 surface;
   varying vec3 viewNormal;
   varying vec3 viewPosition;
   varying vec3 localPosition;
   void main(){
    surface=uv;
    localPosition=position;
    viewNormal=normalMatrix*normal;
    vec4 vertex=modelViewMatrix*vec4(position,1.);
    viewPosition=vertex.xyz;
    gl_Position=projectionMatrix*vertex;
   }`,
    fragmentShader: `
   varying vec2 surface;
   varying vec3 viewNormal;
   varying vec3 viewPosition;
   varying vec3 localPosition;
   uniform float ribs;
   uniform float time;
   float strip(float x,float width){return exp(-abs(x)*width);}
   void main(){
    vec3 n=normalize(viewNormal);
    vec3 eye=normalize(-viewPosition);
    float edge=1.-max(0.,abs(dot(n,eye)));
    float lines=surface.y*ribs;
    float resolution=1.-smoothstep(.15,.67,fwidth(lines));
    float ridge=cos(lines*6.2831853)*resolution;
    vec3 ref=reflect(-eye,n);
    vec3 point=viewPosition+vec3(0,0,8);
    float spread=clamp(.51+point.x*.29-point.y*.19+.14*n.z,0.,1.);
    vec3 tint=mix(vec3(.035,.39,1.),vec3(.24,.08,.95),smoothstep(.16,.96,spread));
    vec3 ice=mix(vec3(.28,.89,1.),vec3(.73,.55,1.),spread);
    float light=ref.y*.78-ref.x*.37+ref.z*.17+ridge*.028;
    float shine=strip(light-.53,12.)+.81*strip(light+.76,22.)+.84*strip(ref.x-.77,29.);
    float glass=strip(light+.12,6.)+.78*strip(ref.z+.7,11.);
    float depth=smoothstep(-1.12,1.,point.z);
    vec3 base=vec3(.003,.008,.027)+tint*(.045+.26*glass+.3*pow(edge,1.32)+.105*(1.+ridge));
    base+=ice*(.5+.33*ridge)*shine;
    base+=vec3(.94,.99,1.)*(strip(light-.51,65.)+.7*strip(light+.755,78.)+.68*strip(ref.x-.78,100.));
    base+=ice*(.65*pow(edge,4.)+.10*strip(n.x-.12,6.));
    if (ribs>0.){
     float channel=fract(surface.y*4.);
     float pass=fract(surface.x-time*.045);
     float trail=strip(fract(pass*3.)-.5,13.);
     base+=strip(channel-.48,35.)*(ice*.34+trail*vec3(.78,1.,1.));
     base*=.83+.14*ridge;
    }
    base*=.46+.63*depth;
    base+=vec3(.55,.85,1.)*pow(edge,8.);
    gl_FragColor=vec4(base,1.);
   }`,
  });
}
