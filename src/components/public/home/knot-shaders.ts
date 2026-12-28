export const vertexShaderSource = `#version 300 es
precision highp float;
layout(location=0) in vec2 st;
uniform float phase;
uniform vec2 tilt;
out vec3 pos;
out vec3 norm;
out vec2 uv;
out float bend;
#define TAU 6.28318530718
mat2 spin(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
vec3 spine(float a) {
 float t=.10*sin(phase), r=1.59 + .10*cos(a*3.0+phase);
 return vec3(r*(sin(a)+1.92*sin(2.*a)),r*(cos(a)-1.92*cos(2.*a)),1.83*sin(3.*a+t))*.57;
}
vec3 shape(float a, float b) {
 vec3 C=spine(a);
 vec3 T=normalize(spine(a+.002)-spine(a-.002));
 vec3 H=normalize(cross(T,vec3(0,0,1)));
 vec3 V=cross(H,T);
 float angle=a*1.5+.62*sin(a*3.-phase)+.42*sin(phase)+.28;
 vec2 circ=vec2(cos(b),sin(b));
 vec2 crossSect=sign(circ)*pow(abs(circ),vec2(.72));
 vec2 R=spin(angle)*(crossSect*vec2(.97,.52));
 return C+H*R.x+V*R.y;
}
vec3 rotate(vec3 q) {
 q.yz=spin(.23+tilt.y+.18*sin(phase)) * q.yz;
 q.xz=spin(-.27+tilt.x+.35*sin(phase)) * q.xz;
 q.xy=spin(.39+.19*cos(phase))*q.xy;
 return q;
}
void main(){
 float a=st.x*TAU,b=st.y*TAU;
 vec3 Q=shape(a,b);
 vec3 ds=shape(a+.0015,b)-shape(a-.0015,b);
 vec3 dt=shape(a,b+.0015)-shape(a,b-.0015);
 vec3 N=normalize(cross(dt,ds));
 if(dot(N,Q-spine(a))<0.) N=-N;
 pos=rotate(Q);
 norm=rotate(N);
 bend=length(spine(a).xy);
 uv=st;
 float w=1.-pos.z*.037;
 gl_Position=vec4(pos.x*.238,pos.y*.238+.008*w,-pos.z*.12,w);
}`;
export const fragmentShaderSource = `#version 300 es
precision highp float;
in vec3 pos;
in vec3 norm;
in vec2 uv;
in float bend;
uniform float phase;
out vec4 outColor;
float strip(float distance,float width){float x=distance/width;return exp(-x*x);}
void main(){
 vec3 N=normalize(norm),V=normalize(vec3(0,0,26)-pos);
 if(dot(N,V)<0.)N=-N;
 float face=clamp(dot(N,V),0.,1.);
 float fres=pow(1.-face,2.6);
 vec3 ray=reflect(-V,N);
 float f=ray.y+.32*ray.x-.20*ray.z+.25*sin(pos.x*1.7+phase);
 float g=ray.x+.23*ray.y+.08*pos.x;
 float b=ray.z-.23*ray.y+.10*sin(phase);
 float metal=strip(f-.71,.19)*.83+strip(f-.48,.045)*.48+strip(g+.94,.19)*.71+strip(g+.74,.013)*.56+strip(f+.82,.032)*.57+strip(b-.64,.083)*.17;
 float occlusion=smoothstep(.6,2.7,bend+.41*pos.z);
 vec3 cobalt=vec3(.16,.42,1.);
 vec3 cool=vec3(.16,.72,1.);
 vec3 tint=mix(cobalt,cool,smoothstep(.1,2.6,-pos.x-pos.y*.7));
 tint=mix(tint,vec3(.45,.57,1),smoothstep(1.2,3.5,pos.x+pos.y-.5));
 vec3 velour=vec3(.015,.014,.034);
 vec3 c=velour+tint*(.105+.15*ray.x+ .20*strip(b+.33,.35));
 c+=tint*vec3(.61,.58,1.18)*(strip(f+.48,.35)*.78+strip(g-.84,.24)*.72);
 c+=mix(tint,vec3(1),.72)*metal;
 c+=vec3(.91,.96,1.)*strip(f-.675,.061)*.8;
 c+=vec3(.14,.32,1.)*strip(g-.20,.19)*.5;
 c+=vec3(.55,.84,1.)*strip(f+.91,.051)*.62*smoothstep(-2.,.2,pos.x);
 float lat=uv.y*88.;
 float attenuation=1.-smoothstep(.22,.77,fwidth(lat));
 float x=fract(lat);
 float grating=strip(x-.20,.09)*.5+strip(x-.32,.20)*.32-strip(x-.70,.19)*.42;
 c*=1.+grating*attenuation;
 c+=tint*strip(x-.2,.056)*.47*attenuation;
 float edge=abs(cos(uv.y*6.2831853));
 c+=tint*(smoothstep(.918,.999,edge)*.36+fres*.88);
 c+=vec3(1.,.96,1.)*(.9*strip(edge-.991,.005)+.72*pow(fres,3.));
 c*=mix(.43,1.,occlusion)*(.49+.51*smoothstep(-2.,1.,pos.z));
 c+=.075*tint*strip(edge-.90,.04);
 c*=.78; c=c/(1.+.23*c*c)*1.03; outColor=vec4(c,1.);
}`;
