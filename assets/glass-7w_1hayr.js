import{r as it,j as qt}from"./react-C3hmPqx2.js";const ft=16,Xe=8,So=84e5,ct=[1,0,0,1],ko=[1,2,3,4],K=(t,e=0,o=1)=>Math.min(o,Math.max(e,t)),tt=(t,e,o)=>t+(e-t)*o,ue=(t,e)=>[t[0]*e[0]+t[2]*e[1],t[1]*e[0]+t[3]*e[1],t[0]*e[2]+t[2]*e[3],t[1]*e[2]+t[3]*e[3]],oe=t=>{const e=t[0]*t[3]-t[1]*t[2]||1;return[t[3]/e,-t[1]/e,-t[2]/e,t[0]/e]},Es=t=>[Math.cos(t),Math.sin(t),-Math.sin(t),Math.cos(t)],Pt=(t,e)=>({x:t.x-e,y:t.y-e,w:t.w+e*2,h:t.h+e*2}),ee=(t,e)=>{const o=Math.max(t.x,e.x),s=Math.max(t.y,e.y);return{x:o,y:s,w:Math.min(t.x+t.w,e.x+e.w)-o,h:Math.min(t.y+t.h,e.y+e.h)-s}},Re=(t,e)=>{const o=Math.min(t.x,e.x),s=Math.min(t.y,e.y);return{x:o,y:s,w:Math.max(t.x+t.w,e.x+e.w)-o,h:Math.max(t.y+t.h,e.y+e.h)-s}},Le=(t,e)=>t.x<e.x+e.w&&t.y<e.y+e.h&&t.x+t.w>e.x&&t.y+t.h>e.y,Ie=(t,e)=>t.x<=e.x+.5&&t.y<=e.y+.5&&t.x+t.w>=e.x+e.w-.5&&t.y+t.h>=e.y+e.h-.5,Rs=(t,e)=>Math.abs(t.x-e.x)+Math.abs(t.y-e.y)+Math.abs(t.w-e.w)+Math.abs(t.h-e.h)<.1,Ht=(t=0)=>({value:t,speed:0,target:t}),As=(t,e,o,s)=>{const n=Math.max(1,Math.ceil(s/.004)),a=s/n;for(let r=0;r<n;r++)t.speed+=(e*(t.target-t.value)-o*t.speed)*a,t.value+=t.speed*a;return Math.abs(t.speed)>.002||Math.abs(t.target-t.value)>4e-4?!0:(t.value=t.target,t.speed=0,!1)},ln=(t,e,o)=>{const s=t;let n=!1;for(const[a,r]of Object.entries(e)){const c=typeof r=="number"?r-Number(s[a]??r):0,i=Math.abs(c)<.0015;s[a]=i?r:Number(r)-c*Math.exp(-o*15),n=n||!i}return n},po=t=>Math.sqrt(Math.abs(t[0]*t[3]-t[1]*t[2]))||1,Ot=(t=1,e=1)=>Object.assign(document.createElement("canvas"),{width:t,height:e});let $e=null;const un=()=>{if($e!==null)return $e;const t=Ot(4,4).getContext("2d",{willReadFrequently:!0});return t.fillStyle="rgb(60 143 90)",t.fillRect(0,0,4,4),$e=t.getImageData(0,0,4,4).data.every((e,o)=>e===[60,143,90,255][o%4]),$e},fn=t=>{const e=Ot();return e.style.display="none",t.append(e),e},Rt=(t,e,o)=>t.width===e&&t.height===o?!1:(Object.assign(t,{width:e,height:o}),!0),Ts=`#version 300 es
in vec2 aPosition;
uniform vec2 uSize;
out vec2 vPos;
void main() {
  vPos = (aPosition * 0.5 + 0.5) * uSize;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,Ps=`#version 300 es
precision highp float;
in vec2 vPos;
uniform sampler2D uSource;
uniform vec2 uAxis;
uniform float uSigma;
uniform float uLod;
out vec4 outColor;
void main() {
  float size = dot(vec2(textureSize(uSource, int(uLod))), uAxis);
  float at = dot(vPos, uAxis) * size - 0.5;
  float first = floor(at);
  float ease = -0.5 / (uSigma * uSigma);
  int reach = int(ceil(uSigma * 1.6));
  vec4 color = vec4(0.0);
  float total = 0.0;
  for (int i = -reach; i <= reach; i++) {
    float texel = first + float(i * 2);
    float a = exp(ease * (texel - at) * (texel - at));
    float b = exp(ease * (texel + 1.0 - at) * (texel + 1.0 - at));
    float weight = a + b;
    float spot = (texel + b / weight + 0.5) / size;
    color += textureLod(uSource, mix(vPos, vec2(spot), uAxis), uLod) * weight;
    total += weight;
  }
  outColor = color / total;
}`,Os=`#version 300 es
precision highp float;
in vec2 vPos;
uniform sampler2D uSource;
uniform mat3 uTone;
uniform float uShift;
uniform float uAlpha;
out vec4 outColor;
void main() {
  vec4 color = texture(uSource, vec2(vPos.x, 1.0 - vPos.y));
  outColor = vec4(clamp(uTone * color.rgb + uShift * color.a, 0.0, color.a), color.a) * uAlpha;
}`,zs=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform sampler2D uOther;
uniform float uAlpha;
out vec4 outColor;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  outColor = mix(texelFetch(uSource, at, 0), texelFetch(uOther, at, 0), uAlpha);
}`,Cs=`#version 300 es
precision highp float;
uniform sampler2D uSource;
out vec4 outColor;
void main() {
  ivec2 size = textureSize(uSource, 0);
  vec4 most = vec4(0.0);
  float least = 1.0;
  for (int y = 0; y < size.y; y++) {
    for (int x = 0; x < size.x; x++) {
      vec4 color = texelFetch(uSource, ivec2(x, y), 0);
      most = max(most, color);
      least = min(least, color.a);
    }
  }
  bool blank = most.a < 0.001 || (most.r + most.g + most.b < 0.001 && least > 0.5);
  outColor = vec4(blank ? 0.0 : 1.0);
}`,Ls=`#version 300 es
precision highp float;
uniform sampler2D uPlate;
uniform vec4 uSpot[${ft}];
uniform float uLod;
out vec4 outColor;
void main() {
  vec4 spot = uSpot[int(gl_FragCoord.x)];
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    vec2 at = (vec2(i % 4, i / 4) + 0.5) / 4.0;
    sum += pow(textureLod(uPlate, spot.xy + spot.zw * at, uLod).rgb, vec3(2.2));
  }
  outColor = vec4(pow(sum / 16.0, vec3(1.0 / 2.2)), 1.0);
}`,dn=`
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

float swell(float s) {
  float up = clamp((s + 0.615) / 0.708, 0.0, 1.0);
  float down = clamp((s - 0.093) / 0.635, 0.0, 1.0);
  float fall = 1.0 - down * down;
  return up * up * fall * fall * fall * fall;
}

vec3 roundBox(vec2 p, vec2 halfSize, float radius) {
  float limit = min(halfSize.x, halfSize.y);
  float r = min(radius, limit);
  vec2 side = vec2(p.x < 0.0 ? -1.0 : 1.0, p.y < 0.0 ? -1.0 : 1.0);
  vec2 q = abs(p) - halfSize + r;
  vec2 room = clamp((halfSize - r) / max(r * 0.528, 0.001), 0.0, 1.0);
  float dent = r * 0.018;
  if (q.x > 0.0 && q.y > 0.0) {
    float l = length(q);
    vec2 g = q / l;
    vec2 s = g * (1.0 + g * g / 6.0);
    return vec3(l - r + dent * (swell(s.x) * room.x + swell(s.y) * room.y), g * side);
  }
  float a = max(q.x, q.y);
  float k = clamp(-a, 0.001, limit * 0.6);
  float t = max(k - abs(q.x - q.y), 0.0) / k;
  float w = 0.5 * t * t;
  vec2 g = q.x > q.y ? vec2(1.0 - w, w) : vec2(w, 1.0 - w);
  float bulge = q.x > q.y ? swell(q.y / max(r, 0.001)) * room.y : swell(q.x / max(r, 0.001)) * room.x;
  return vec3(a + t * t * t * k / 6.0 - r + dent * bulge, normalize(g) * side);
}

float bendAt(float inside, float bevel, float amount) {
  float u = 1.0 - clamp(inside / bevel, 0.0, 1.0);
  return amount * (1.0 - sqrt(max(1.0 - u * u, 0.0)));
}

vec3 vivid(vec3 color, float amount) {
  return mix(vec3(dot(color, LUMA)), color, amount);
}

float below(float x) {
  return 1.0 / (1.0 + exp(-1.7 * x));
}

vec3 glint(vec3 color, float clear) {
  return clamp(mix(vivid(color, 1.176) * 0.9116 + 0.1471, vivid(color, 1.052) * 1.2665 + 0.2, clear), 0.0, 1.0);
}

float gleam(float depth, float along, float scale) {
  float a = degrees(acos(min(abs(along), 1.0)));
  float near = max(1.0 - a / 80.0, 0.0);
  float far = max(1.0 - a / 52.0, 0.0);
  float sharp = 1.57 * exp(-1.35 * depth) * clamp((1.0 - depth) * scale + 0.5, 0.0, 1.0);
  float soft = 0.4 * pow(max(1.0 - depth / 8.0, 0.0), 2.6);
  return sharp * near * (0.82 + 0.18 * near * near * near) + soft * far;
}

vec3 lamp(vec3 color, float wash, float spot) {
  return mix(mix(color, vivid(color, 1.2) + 0.05, wash), vec3(1.0), spot);
}
`,Is=`
vec4 spline(sampler2D map, vec2 uv, float lod) {
  vec2 size = vec2(textureSize(map, int(lod)));
  vec2 p = uv * size - 0.5;
  vec2 f = fract(p);
  p -= f;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 a = w0 + w1;
  vec2 b = w2 + w3;
  vec2 u = (p - 0.5 + w1 / a) / size;
  vec2 v = (p + 1.5 + w3 / b) / size;
  return (textureLod(map, vec2(u.x, u.y), lod) * a.x + textureLod(map, vec2(v.x, u.y), lod) * b.x) * a.y +
    (textureLod(map, vec2(u.x, v.y), lod) * a.x + textureLod(map, vec2(v.x, v.y), lod) * b.x) * b.y;
}
`,Fs=`#version 300 es
precision highp float;
in vec2 vPos;
uniform vec2 uSize;
uniform float uScale;
uniform float uLive;
uniform sampler2D uPlate;
uniform sampler2D uFrosted;
uniform sampler2D uHalf;
uniform sampler2D uFill;
uniform sampler2D uShape;
uniform vec4 uPlateRect;
uniform mat2 uPage;
uniform vec2 uPageOrigin;
uniform vec4 uShapeRect;
uniform int uCount;
uniform vec4 uBox[${ft}];
uniform vec4 uFlex[${ft}];
uniform vec4 uForm[${ft}];
uniform vec4 uMood[${ft}];
uniform vec4 uTint[${ft}];
uniform vec4 uDeep[${ft}];
uniform vec4 uTouch[${ft}];
uniform vec4 uEcho[${ft}];
uniform vec4 uLamp[${ft}];
uniform float uMerge;
uniform float uDensity;
uniform float uZoom;
uniform float uDispersion;
uniform float uHaze;
uniform vec2 uFrost;
uniform float uSaturation;
uniform float uBrightness;
uniform float uShine;
uniform float uShadow;
uniform vec2 uLight;
out vec4 outColor;
${dn}${Is}
float traced(vec2 q, vec2 halfSize) {
  return spline(uShape, q / (2.0 * halfSize * uShapeRect.xy) + 0.5, 0.0).r * 2.0 * halfSize.x;
}

vec3 pieceField(int i, vec2 p) {
  vec4 box = uBox[i];
  vec4 flex = uFlex[i];
  vec2 d = p - box.xy;
  vec2 q = vec2(flex.x * d.x + flex.z * d.y, flex.y * d.x + flex.w * d.y);
  if (uShapeRect.z > 0.0) {
    vec2 e = vec2(1.0, 0.0);
    vec2 g = vec2(traced(q + e.xy, box.zw) - traced(q - e.xy, box.zw), traced(q + e.yx, box.zw) - traced(q - e.yx, box.zw)) * -0.5;
    return vec3(-traced(q, box.zw), flex.x * g.x + flex.y * g.y, flex.z * g.x + flex.w * g.y) / sqrt(max(abs(flex.x * flex.w - flex.y * flex.z), 0.0001));
  }
  vec3 f = roundBox(q, box.zw, uForm[i].x);
  vec2 g = vec2(flex.x * f.y + flex.y * f.z, flex.z * f.y + flex.w * f.z);
  float k = max(length(g), 0.001);
  return vec3(f.x / k, g / k);
}

float spotAt(vec2 at, vec4 touch) {
  vec2 away = at - touch.xy;
  return touch.w * exp(-dot(away, away) / (2.5 * touch.z * touch.z));
}

vec2 localAt(int i, vec2 p) {
  vec4 flex = uFlex[i];
  vec2 d = p - uBox[i].xy;
  return vec2(flex.x * d.x + flex.z * d.y, flex.y * d.x + flex.w * d.y);
}

float outside(vec2 q, vec2 halfSize) {
  vec2 off = abs(q) - halfSize;
  return max(off.x, off.y);
}

float fallAt(vec2 p) {
  float fall = 1e4;
  for (int i = 0; i < uCount; i++) {
    vec2 halfSize = uBox[i].zw;
    vec2 q = localAt(i, p);
    if (outside(q, halfSize) > 72.0) continue;
    float gap = roundBox(q, halfSize, uForm[i].x).x;
    if (uShapeRect.z > 0.0) {
      gap = 0.0;
      for (int k = 0; k < 12; k++) {
        vec2 at = q + vec2(cos(float(k) * 2.4), sin(float(k) * 2.4)) * sqrt(float(k) + 0.5) * 3.2;
        gap -= texture(uShape, at / (2.0 * halfSize * uShapeRect.xy) + 0.5).r * halfSize.x / 6.0;
      }
    }
    fall = min(fall, gap);
  }
  return fall;
}

vec2 toPlate(vec2 p) {
  return (uPage * p + uPageOrigin - uPlateRect.xy) / uPlateRect.zw;
}

vec3 haloAt(vec2 p, float radius) {
  float lod = clamp(floor(log2(max(radius * uDensity, 1.0))), 0.0, 7.0);
  return spline(uPlate, clamp(toPlate(p), 0.0, 1.0), lod).rgb;
}

vec3 stain(vec3 color, vec3 light, vec4 deep) {
  return clamp(mix(deep.rgb, light, mix(vec3(dot(color, LUMA)), color, deep.a)), 0.0, 1.0);
}

float grain(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

void main() {
  vec2 p = vec2(vPos.x, uSize.y - vPos.y);
  vec3 field = vec3(1e4, 0.0, 0.0);
  vec2 center = vec2(0.0);
  vec4 tint = vec4(0.0);
  vec4 deep = vec4(0.0);
  vec3 form = vec3(0.0);
  vec4 mood = vec4(0.0);
  float wash = 0.0;
  float spot = 0.0;
  float mass = 0.0;
  float reach = max(uMerge * 3.0, 0.001);
  float beyond = 1e4;
  int nearest = 0;
  for (int i = 0; i < uCount; i++) {
    float apart = outside(localAt(i, p), uBox[i].zw);
    if (apart > max(uMerge * 6.0, 16.0)) {
      if (apart < beyond) nearest = i;
      beyond = min(beyond, apart);
      continue;
    }
    vec3 f = pieceField(i, p);
    float gap = max(reach - abs(field.x - f.x), 0.0) / reach;
    float w = 0.5 * gap * gap;
    bool first = f.x < field.x;
    float d = min(f.x, field.x) - gap * gap * gap * reach / 6.0;
    vec2 g = first ? mix(f.yz, field.yz, w) : mix(field.yz, f.yz, w);
    field = vec3(d, g);
    float share = exp(-max(f.x, 0.0) / max(uMerge * 0.5, 1.0)) * smoothstep(0.0, 0.05, uForm[i].y) + 1e-5;
    if (uLamp[i].x + uTouch[i].w + uEcho[i].w > 0.0) {
      vec2 d = p - uBox[i].xy;
      vec2 at = vec2(uFlex[i].x * d.x + uFlex[i].z * d.y, uFlex[i].y * d.x + uFlex[i].w * d.y);
      float own = clamp(1.0 - f.x * uScale, 0.0, 1.0);
      if (uLamp[i].z > 0.0) {
        vec2 lit = vec2(uLamp[i].y, uBox[i].w);
        float past = roundBox(at + vec2(uBox[i].z - lit.x, 0.0), lit, uForm[i].x).x;
        own *= 1.0 - smoothstep(-0.5, 0.5, past / uLamp[i].z);
      }
      wash = max(wash, uLamp[i].x * own);
      spot = max(spot, min(spotAt(at, uTouch[i]) + spotAt(at, uEcho[i]), 1.0) * own);
    }
    center += uBox[i].xy * share;
    tint += vec4(uTint[i].rgb * uTint[i].a, uTint[i].a) * share;
    deep += uDeep[i] * uTint[i].a * share;
    form += uForm[i].yzw * share;
    mood += uMood[i] * share;
    mass += share;
  }
  if (mass == 0.0) {
    mass = 1.0;
    form = uForm[nearest].yzw;
    mood = uMood[nearest];
  }
  center /= mass;
  tint /= mass;
  deep /= mass;
  form /= mass;
  mood /= mass;
  if (tint.a > 0.0) {
    tint.rgb /= tint.a;
    deep /= tint.a;
  }

  float presence = form.x;
  float veil = mood.x * presence;
  float shade = mood.y;
  float bulk = clamp((mood.z - 64.0) / 96.0, 0.0, 1.0);
  float edge = field.x * uScale;
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  float side = field.y * uLight.y - field.z * uLight.x;
  side *= side;

  vec4 ground = vec4(0.0);
  if (cover < 1.0) {
    if (uShadow > 0.0) {
      float weight = 0.6 * uShadow * veil * mix(0.04, mix(0.4, 0.6, shade), bulk);
      float dropped = max(uShadow * 2.0 - 1.0, 0.0) * mix(0.3, 0.45, shade) * presence;
      float fall = fallAt(p - vec2(0.0, 8.0));
      ground.a = weight * (1.0 - below(fall / mix(2.83, 17.0, bulk))) + dropped * (1.0 - below(fall / mix(9.0, 17.0, bulk)));
      ground.a = min(ground.a, 1.0);
    }
    float rim = clamp(0.5 - edge + 0.5333 * uScale, 0.0, 1.0);
    if (rim > 0.0) {
      float dark = side * smoothstep(0.04, 0.22, side);
      float light = 0.312 + 0.688 * side * (1.1 - 0.1 * side);
      float weight = 0.9 * mix(light, dark, max(shade, 1.0 - mood.x)) * min(uShine, 1.0);
      vec3 page = uLive > 0.5 ? textureLod(uPlate, toPlate(p), 0.0).rgb : vec3(0.5);
      vec3 line = page * (0.0943 + 0.6077 * page) * (1.0 - ground.a);
      float soak = tint.a * (1.0 - shade);
      line = mix(line, stain(mix(page, line, weight), tint.rgb, deep), soak);
      weight = rim * mix(weight, 1.0, soak) * presence;
      ground = vec4(line, 1.0) * weight + ground * (1.0 - weight);
    }
  }

  if (cover <= 0.0) {
    outColor = ground;
    return;
  }

  float inside = max(-field.x, 0.0);
  float lip = clamp(1.0 - inside, 0.0, 1.0);
  float zoom = mix(1.0, uZoom, presence);
  float amount = form.z * presence;
  float shifted = bendAt(inside, form.y, amount);
  float change = bendAt(inside + 1.0 / uScale, form.y, amount) - shifted;
  vec2 shift = -field.yz * shifted;
  vec2 from = center + (p - center) / zoom;
  vec2 uv = toPlate(from);
  vec2 bend = uPage * shift / zoom / uPlateRect.zw;
  float mist = 4.75 * uFrost.x;
  float blur = 1.0 + lip * mist * 0.6 * uScale;
  vec2 dx = uPage * (vec2(1.0 / uScale, 0.0) + field.yz * field.y * change) * blur / zoom / uPlateRect.zw;
  vec2 dy = uPage * (vec2(0.0, -1.0 / uScale) - field.yz * field.z * change) * blur / zoom / uPlateRect.zw;
  vec4 glass = vec4(mix(vec3(0.94), vec3(0.1), shade), 0.0);

  if (uLive > 0.5) {
    vec3 body = vec3(0.0);
    float haze = 0.0;
    if (uHaze > 0.0) {
      float deep = clamp((inside - 1.0) / max(mood.z * 0.5 - 1.0, 1.0), 0.0, 1.0);
      float level = mix(1.43, 7.6 * bulk, veil) * uFrost.x * mix(0.5, 1.0, deep);
      haze = clamp((level * level + uFrost.y * uFrost.y) / (uHaze * uHaze), 0.0, 1.0) * presence;
    }
    if (haze < 0.25) {
      int taps = uDispersion > 0.0 ? 7 : 1;
      vec3 total = vec3(0.0);
      for (int i = 0; i < taps; i++) {
        float k = taps > 1 ? float(i) - 3.0 : 0.0;
        vec3 weight = taps > 1 ? vec3(max(-k, 0.0) / 6.0, (3.0 - abs(k)) / 9.0, max(k, 0.0) / 6.0) : vec3(1.0);
        body += textureGrad(uPlate, uv + bend * (1.0 + k * 0.08 * uDispersion), dx, dy).rgb * weight;
        total += weight;
      }
      body /= total;
    }
    if (haze > 0.0) {
      float split = 0.24 * uDispersion;
      vec3 mild = spline(uHalf, uv + bend, 0.0).rgb;
      if (split > 0.0) {
        mild.r = spline(uHalf, uv + bend * (1.0 - split), 0.0).r;
        mild.b = spline(uHalf, uv + bend * (1.0 + split), 0.0).b;
      }
      if (haze < 0.25) body = mix(body, mild, haze * 4.0);
      else body = mix(mild, spline(uFrosted, uv + bend, 0.0).rgb, (haze - 0.25) / 0.75);
    }
    if (lip > 0.0 && veil > 0.0) {
      float far = bendAt(inside, 16.0 + 16.0 * bulk, 16.0 + 24.0 * bulk);
      body = mix(body, haloAt(p + field.yz * far, mist), 0.6 * lip * veil);
    }
    float fog = uFrost.x * veil;
    if (fog > 0.0) {
      vec3 fill = spline(uFill, uv, 0.0).rgb;
      body = mix(body, fill, 0.5 * fog);
      body = mix(body, mix(max(body, fill), min(body, fill), shade), 0.9 * fog);
    }
    float luma = dot(body, LUMA);
    float cap = mix(1.0, mix(0.94, mix(0.6, 0.35, clamp(bulk * 2.4, 0.0, 1.0)), shade), veil);
    float dim = 1.0 - (1.0 - cap) * luma;
    body = vec3(dim * luma) + pow(dim, 0.77) * (body - luma);
    luma *= dim;
    float white = mix(1.08, mix(1.03, 1.125, shade), veil);
    float black = mix(0.125, mix(0.4, 0.125, shade), veil);
    float keen = mix(1.06, mix(1.2, 1.3, shade), veil) * uSaturation;
    body = clamp(vec3(mix(black, white, luma)) + keen * (body - luma), 0.0, 1.0);
    body = mix(body, vec3(1.0), 0.2 * veil * (1.0 - shade));
    if (bulk > 0.0 && veil > 0.0) {
      float spread = 0.35 * mood.z;
      vec3 wide = haloAt(p + field.yz * bendAt(inside, spread, spread), 1.95 * spread);
      float glow = dot(wide, LUMA);
      vec3 bleed = vec3(mix(mix(0.9, 0.125, shade), mix(1.0, 0.5, shade), glow)) + mix(1.2, 1.0, shade) * (wide - glow);
      float drift = mix(dot(body, LUMA), 1.0 - dot(body, LUMA), shade);
      drift *= drift;
      body = mix(body, bleed, mix(0.5, 0.8, shade) * bulk * veil * drift * drift);
    }
    glass = vec4(body * uBrightness, 1.0);
  } else glass = vec4(glass.rgb, 1.0) * mix(0.16, 0.5, veil);

  float dip = inside + 8.0 * field.z;
  float ring = 0.06 * veil * (below(dip / 5.0) - below((dip - 4.0) / 5.0));
  glass.rgb *= 1.0 - ring;
  if (tint.a > 0.0) glass = mix(glass, vec4(stain(glass.rgb, tint.rgb, deep), 1.0), tint.a * presence);
  glass = mix(glass, vec4(mix(vec3(0.97), vec3(0.11), shade), 1.0), mood.w * presence);
  float lit = gleam(inside, dot(field.yz, uLight), uScale) * uShine * presence;
  glass.rgb = min(glass.rgb, 1.0);
  glass.rgb = clamp(glass.rgb + lit * (glint(glass.rgb, 1.0 - veil) - glass.rgb), 0.0, 1.0);
  if (wash + spot > 0.0) glass.rgb = clamp(lamp(glass.rgb, wash, spot), 0.0, 1.0);
  glass.rgb += (grain(gl_FragCoord.xy) - 0.5) / 255.0 * glass.a;

  glass = vec4(clamp(glass.rgb, 0.0, 1.0), glass.a) * cover * smoothstep(0.0, 0.35, presence);
  outColor = glass + ground * (1.0 - glass.a);
}`,Bs=`#version 300 es
precision highp float;
in vec2 vPos;
uniform vec2 uSize;
uniform float uScale;
uniform float uLive;
uniform vec2 uOrigin;
uniform sampler2D uPlate;
uniform sampler2D uPrint;
uniform sampler2D uInk;
uniform vec4 uPlateRect;
uniform mat2 uPage;
uniform vec2 uPageOrigin;
uniform vec4 uPrintRect;
uniform vec4 uInkRect;
uniform vec2 uHalf;
uniform vec2 uCenter;
uniform vec4 uBack;
uniform vec2 uHome;
uniform vec4 uTurn;
uniform vec4 uGrid;
uniform vec4 uItems[${Xe}];
uniform int uCount;
uniform vec4 uWarp;
uniform vec4 uBody;
uniform vec4 uReach;
uniform vec2 uSlant;
uniform vec4 uShell;
uniform vec4 uPill;
uniform vec4 uRest;
uniform vec4 uDrop;
uniform float uInkRow;
uniform float uFine;
uniform float uShine;
uniform vec2 uRim;
uniform vec2 uLight;
out vec4 outColor;
${dn}
vec2 turn(vec4 m, vec2 v) {
  return vec2(m.x * v.x + m.z * v.y, m.y * v.x + m.w * v.y);
}

vec4 printAt(vec2 h) {
  vec2 uv = (h - uPrintRect.xy) / uPrintRect.zw;
  vec2 gap = abs(uv - 0.5);
  if (max(gap.x, gap.y) > 0.5) return vec4(0.0);
  return textureLod(uPrint, vec2(uv.x, 1.0 - uv.y), 0.0);
}

vec4 inkAt(vec2 b, float row) {
  vec2 uv = (b - uInkRect.xy) / uInkRect.zw;
  vec2 gap = abs(uv - 0.5);
  if (max(gap.x, gap.y) > 0.5) return vec4(0.0);
  return textureLod(uInk, vec2(uv.x, (uv.y + row) * uInkRow), 0.0);
}

vec3 behind(vec2 q, float bare) {
  vec2 h = uHome + turn(uTurn, q);
  vec4 glass = printAt(h);
  vec3 page = vec3(0.0);
  if (glass.a < 0.999 && uLive > 0.5) {
    vec2 uv = (uPage * h + uPageOrigin - uPlateRect.xy) / uPlateRect.zw;
    page = textureLod(uPlate, uv, 0.0).rgb;
  }
  vec3 color = glass.rgb + page * (1.0 - glass.a);
  if (bare <= 0.0) return color;
  vec4 ink = inkAt(uGrid.xy + uGrid.zw * q, uReach.w) * bare;
  return ink.rgb + color * (1.0 - ink.a);
}

vec4 copyAt(vec2 q) {
  vec2 b = uGrid.xy + uGrid.zw * q;
  vec4 item = vec4(b, 1e4, 1e4);
  float least = 1e9;
  for (int i = 0; i < uCount; i++) {
    float gap = distance(b, uItems[i].xy);
    if (gap >= least) continue;
    least = gap;
    item = uItems[i];
  }
  vec2 off = (b - item.xy) / uWarp.w;
  if (abs(off.x) > item.z || abs(off.y) > item.w) return vec4(0.0);
  return inkAt(item.xy + off, 0.0);
}

vec3 pillOf(vec3 color) {
  vec3 light = vec3(
    dot(color, vec3(1.185, -0.0502, -0.005)),
    dot(color, vec3(-0.0149, 1.15, -0.0051)),
    dot(color, vec3(-0.0149, -0.05, 1.195))
  ) - 0.2;
  vec3 dark = vec3(
    dot(color, vec3(1.13, -0.2361, -0.0237)),
    dot(color, vec3(-0.0701, 0.964, -0.0238)),
    dot(color, vec3(-0.0702, -0.236, 1.176))
  ) - 0.07;
  return clamp(mix(light, dark, uShell.w), 0.0, 1.0);
}

vec3 restAt(vec2 q) {
  if (uRest.y < 0.5) return uPill.rgb;
  vec3 sum = behind(q, uShell.z) * 0.2;
  for (int i = 0; i < 12; i++) {
    float reach = sqrt((float(i) + 0.5) / 12.0);
    float a = float(i) * 2.39996;
    vec2 at = q + vec2(cos(a), sin(a)) * reach * uRest.z * 2.0;
    sum += behind(clamp(at, -uHalf, uHalf), uShell.z) * 0.8 / 12.0;
  }
  return pillOf(sum);
}

vec3 alive(vec3 tone, vec3 under) {
  float high = max(max(tone.r, tone.g), max(tone.b, 0.001));
  float low = min(min(tone.r, tone.g), tone.b);
  float range = high - low;
  float middle = dot(tone, vec3(1.0)) - high - low;
  float turnOf = range > 0.001 ? (middle - low) / range : 0.0;
  float own = 0.5 * low / high;
  vec3 gone = 1.0 - under;
  vec3 rest = 1.0 - tone;
  float still = 1.0 - turnOf;
  float dim = (0.188 - 0.036 * still * still) * dot(gone, rest) / max(dot(rest, vec3(1.0)), 0.001);
  float lift = (0.682 - 0.16 * turnOf) * range / (high * high) * dot(under, tone) / max(dot(tone, vec3(1.0)), 0.001);
  return clamp(mix(tone - dim * (1.0 + tone) - own * gone, tone + lift + own * under, uShell.w), 0.0, 1.0);
}

vec2 leaning(vec3 f, vec2 q) {
  vec2 out2 = q / uHalf;
  return normalize(mix(f.yz, out2 / max(length(out2), 0.001), 0.5));
}

float ringAt(vec2 q) {
  float lift = uBody.w;
  float blur = 1.0 + 2.0 * lift;
  float dip = -roundBox(q - vec2(0.0, 8.0 * lift), uHalf, uHalf.y).x;
  return uShell.x * lift * (below(dip / blur) - below((dip - 4.0 * lift) / blur));
}

float fallAt(vec2 q) {
  float lift = uBody.w;
  if (lift <= 0.0) return 0.0;
  float dip = -roundBox(q - vec2(0.0, 7.0 * lift), uHalf, uHalf.y).x;
  return 0.06 * lift * (1.0 - below(dip / (3.0 * lift)));
}

float outline(float edge) {
  float gap = uRim.x * uBody.w - edge;
  float band = clamp(0.5 + edge * uFine, 0.0, 1.0) - clamp(0.5 - gap * uFine, 0.0, 1.0);
  return band * (1.0 - uRim.y * clamp(gap / max(uBody.w, 0.01), 0.0, 1.0));
}

vec3 shade(vec3 color, vec2 n) {
  float side = sqrt(max(1.0 - pow(dot(n, uLight), 2.0), 0.0));
  float weight = min(uShine, 1.0) * (0.8 + 0.2 * uBody.w) * (1.0 + 1.06 * max(side - 0.5, 0.0));
  return color * (1.0 - weight * (0.6 - 0.4 * color));
}

vec3 whole(vec2 q, vec3 rest) {
  vec3 f = roundBox(q, uHalf, uHalf.y);
  float inside = max(-f.x, 0.0);
  float within = clamp(0.5 - f.x * uFine, 0.0, 1.0);
  vec3 color = rest;
  if (within > 0.0) {
    vec2 a = q - f.yz * bendAt(inside, uBody.y, uBody.x);
    vec3 g = roundBox(a, uHalf, uHalf.y);
    vec2 b = a + leaning(g, a) * bendAt(max(-g.x, 0.0), uWarp.y, uWarp.x);
    color = behind(b, max(uShell.z, clamp(0.5 + roundBox(b, uHalf, uHalf.y).x * uFine, 0.0, 1.0)));
    if (uRest.y > 0.5) color = mix(color, pillOf(color), uRest.x);
    color = mix(color, rest, uRest.x * mix(uPill.a, 1.0, uRest.y));
    color = mix(color, vec3(1.0), uShell.y);
  }
  float solid = max(within, uRest.x * uPill.a * (1.0 - uRest.y));
  if (solid < 1.0) color = mix(behind(q, 1.0), color, solid);
  color *= 1.0 - ringAt(q);
  color = mix(color, shade(color, f.yz), outline(f.x));
  if (within <= 0.0) return color;
  vec2 b = q - f.yz * bendAt(inside, uReach.y, uReach.x);
  float fall = fallAt(b) * within;
  if (uShell.z > 0.5) return color * (1.0 - fall);
  vec3 h = roundBox(b, uHalf, uHalf.y);
  vec4 ink = copyAt(b - leaning(h, b) * bendAt(max(-h.x, 0.0), uReach.z, uWarp.z)) * within;
  if (ink.a > 0.0) {
    if (uRest.w > 0.5) ink.rgb = alive(min(ink.rgb / ink.a, 1.0), color) * ink.a;
    color = ink.rgb + color * (1.0 - ink.a);
  }
  return color * (1.0 - fall);
}

void main() {
  vec2 p = uOrigin + vec2(vPos.x, uSize.y - vPos.y);
  vec2 q = turn(uBack, p - uCenter);
  vec3 f = roundBox(q, uHalf, uHalf.y);
  float cover = clamp(0.5 - f.x * uFine, 0.0, 1.0);
  float lift = uBody.w;
  vec4 ground = vec4(0.0);
  if (cover < 1.0 && uDrop.x > 0.0) {
    ground.a = uDrop.x * below(-roundBox(q - vec2(0.0, uDrop.z), uHalf, uHalf.y).x / uDrop.y);
  }
  if (cover < 1.0 && lift > 0.0) {
    ground.a = max(ground.a, ringAt(q));
    float weight = outline(f.x);
    if (weight > 0.0) {
      ground = vec4(shade(behind(q, 1.0) * (1.0 - ground.a), f.yz), 1.0) * weight + ground * (1.0 - weight);
    }
  }
  if (cover <= 0.0) {
    outColor = ground;
    return;
  }

  float inside = max(-f.x, 0.0);
  vec3 rest = uRest.x > 0.0 ? restAt(q) : vec3(0.0);
  vec3 color = whole(q, rest);
  float split = lift * clamp(1.0 - inside / (uReach.x + 0.45), 0.0, 1.0);
  if (split > 0.0 && uBody.z > 0.0) {
    vec2 slide = vec2(1.1415 * dot(f.zy, uSlant), dot(f.yz, vec2(uSlant.x, -uSlant.y)) / 1.1415) * uBody.z;
    vec3 fan = vec3(0.0, color.g / 3.0, 0.0);
    for (int i = -3; i <= 3; i++) {
      if (i == 0) continue;
      float k = float(i);
      fan += whole(q + slide * k / 3.0, rest) * vec3(max(k, 0.0) / 6.0, (3.0 - abs(k)) / 9.0, max(-k, 0.0) / 6.0);
    }
    color = mix(color, fan, split);
  }

  float shine = gleam(inside, dot(f.yz, uLight), uFine) * uShine * lift * lift;
  color = min(color, 1.0);
  color = clamp(color + shine * (glint(color, 0.0) - color), 0.0, 1.0);
  outColor = vec4(color, 1.0) * cover + ground * (1.0 - cover);
}`,$o=/^-?[\d.]+px$/,hn=["Top","Right","Bottom","Left"],Ds=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"],Ns=["color","fill","stroke","stroke-width","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","fill-opacity","stroke-opacity","fill-rule","stop-color","stop-opacity","display"],_s={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"},H=t=>parseFloat(t||"")||0,lt=(t,e)=>{if(!t.startsWith("calc"))return t.endsWith("%")?H(t)/100*e:H(t);let o=0;for(const[,s,n,a]of t.matchAll(/([-+]?)\s*([\d.]+)(px|%)/g))o+=Number(s+n)*(a==="%"?e/100:1);return o},At=t=>!t||t==="transparent"||/^rgba\(.*, 0\)$/.test(t)||/\/ 0\)$/.test(t),ce=(t,e)=>t.getPropertyValue(e)||t.getPropertyValue(`-webkit-${e}`),go=t=>(t.webkitBackgroundClip||t.backgroundClip)==="text",yt=(t,e=",")=>{const o=[];let s=0,n=0;for(let a=0;a<t.length;a++){const r=t[a];if(r==='"'){do a=t.indexOf('"',a+1);while(t[a-1]==="\\");if(a<0)break}else r==="("?s++:r===")"?s--:r===e&&!s&&(o.push(t.slice(n,a).trim()),n=a+1)}return o.push(t.slice(n).trim()),o.filter(Boolean)},to=t=>{const e=yt(t," ");for(;e.length<2;)e.push("50%");return(/top|bottom/.test(e[0])||/left|right/.test(e[1]))&&e.reverse(),e.map(o=>_s[o]||o)},ge=new Map,mn=t=>{try{return new URL(t,location.href).origin===location.origin}catch{return!0}},pn=(t,e)=>{const o={image:new Image,ready:!1,failed:!1},{image:s}=o,n=a=>()=>{o[a]=!0,$t.loads++,v.pages.forEach(r=>(!e||r.root.contains(e))&&le(r,[e||r.root]))};return/^https?:/.test(t)&&!mn(t)&&(s.crossOrigin="anonymous"),s.onload=n("ready"),s.onerror=n("failed"),s.src=t,o},Eo=t=>{const e=ge.get(t)||pn(t);return ge.delete(t),ge.set(t,e),ge.size>80&&ge.delete(ge.keys().next().value),e},Ye=t=>{const e=t.currentSrc||t.src;return!e||/^(data|blob):/.test(e)||t.crossOrigin!==null||mn(e)},Ke=new WeakMap,Uo=new Map,gn=(t,e)=>{const o=Uo.get(e)||Ot(128,128).getContext("2d",{willReadFrequently:e});return Uo.set(e,o),o.globalCompositeOperation="copy",o.imageSmoothingQuality="medium",o.drawImage(t,0,0,128,128),o},qo=t=>{const{data:e}=gn(t,!0).getImageData(0,0,128,128),o=(n,a)=>a%4<3&&n>0,s=(n,a)=>a%4===3&&n<128;return e.some(o)||e.some(s)&&e.some(n=>n>0)},js=()=>"mozInnerScreenX"in window,$s=t=>t.getContext("2d")?!0:!!(t.getContext("webgl2")||t.getContext("webgl"))?.getContextAttributes()?.preserveDrawingBuffer,Us=()=>{const[t,e]=[0,1].map(()=>Ot().getContext("2d"));return{kept:t,fresh:e,known:!1,lasting:!1,turn:0,due:0}},xn=(t,e)=>{const o=Ke.get(t)||Us();if(Ke.set(t,o),o.lasting||o.turn===v.turn)return;o.turn=v.turn;const s=Math.min(1,Math.sqrt(So/(t.width*t.height))),n=Math.max(1,Math.round(t.width*s)),a=Math.max(1,Math.round(t.height*s)),r=()=>Object.assign(o,{kept:o.fresh,fresh:o.kept});Rt(o.fresh.canvas,n,a)&&(o.fresh.drawImage(o.kept.canvas,0,0,n,a),r(),Rt(o.fresh.canvas,n,a));try{if(Object.assign(o.fresh,{globalCompositeOperation:"copy",imageSmoothingEnabled:!0}),o.fresh.drawImage(t,0,0,n,a),e&&!js()?e.develop(o,gn(o.fresh.canvas,!1).canvas):qo(o.fresh.canvas)&&r(),o.known||performance.now()<o.due||(o.due=performance.now()+250,!qo(o.kept.canvas)))return;Object.assign(o,{known:!0,lasting:$s(t)})}catch{o.lasting=!0}o.lasting&&[o.kept,o.fresh].forEach(({canvas:c})=>Rt(c,1,1))},qs=t=>{if(!t.width||!t.height)return null;oo(t)||xn(t,v.stage);const e=Ke.get(t);return e&&!e.lasting?e.kept.canvas:t},$t={count:0,loads:0,lost:0},Hs=["backgroundColor","backgroundImage","backgroundPosition","backgroundSize","borderColor","borderRadius","borderWidth","boxShadow","clipPath","color","filter","mixBlendMode","objectFit","objectPosition","outline","visibility"],Ho=new WeakMap,ie=new Map,Gs=t=>{const e=ie.get(t)||fetch(t,{cache:"force-cache"}).then(o=>o.blob()).then(o=>createImageBitmap(o));return ie.delete(t),ie.set(t,e),ie.size>4&&ie.delete(ie.keys().next().value),e},Ws=(t,e)=>{const{naturalWidth:o,naturalHeight:s}=t,n=t.currentSrc||t.src,a=Ho.get(t);if(a?.url===n)return a.source||(e<.25?null:t);if(e>.1&&!ie.has(n)||o*s<25e4)return t;const r={url:n,source:null},c=i=>{r.source=i,v.pages.forEach(u=>u.root.contains(t)&&le(u,[t]))};return Ho.set(t,r),Gs(n).then(i=>c(i.width===o&&i.height===s?i:t),()=>c(t)),null},Xs=(t,e=1)=>{if(t instanceof HTMLImageElement){if(!t.complete||!t.naturalWidth)return null;if(Ye(t))return Ws(t,e);const o=Eo(t.currentSrc||t.src);return o.ready?o.image:null}return t instanceof HTMLVideoElement?t.readyState>1&&Ye(t)?t:null:t instanceof HTMLCanvasElement?qs(t):null},Ys=t=>t instanceof HTMLImageElement?[t.naturalWidth,t.naturalHeight]:t instanceof HTMLVideoElement?[t.videoWidth,t.videoHeight]:[t.width,t.height],Ks=(t,e,o,{x:s,y:n,w:a,h:r})=>{const[c,i]=Ys(e),u=o.objectFit||"fill";if(u==="fill"||!c||!i){t.drawImage(e,s,n,a,r);return}const l=Math.min(a/c,r/i);let f=l;u==="cover"?f=Math.max(a/c,r/i):u!=="contain"&&(f=u==="none"?1:Math.min(1,l));const[d,h]=to(o.objectPosition),m=lt(d,a-c*f),x=lt(h,r-i*f),b=Math.max(0,-m/f),p=Math.max(0,-x/f),g=Math.min(c-b,a/f),M=Math.min(i-p,r/f);t.drawImage(e,b,p,g,M,s+Math.max(0,m),n+Math.max(0,x),g*f,M*f)},Ro=(t,e)=>{var n;const o=[];for(const a of t){const[r,...c]=yt(a," ");if(!/^[\d.-]+(%|px|deg)?$/.test(r)){c.length||o.push({color:r,at:NaN});for(const i of c)o.push({color:r,at:i.endsWith("deg")?H(i)/360:lt(i,e)/e})}}if(!o.length)return o;(n=o[0]).at||(n.at=0);const s=o[o.length-1];Number.isNaN(s.at)&&(s.at=1);for(let a=1,r=0;a<o.length;a++){const c=o[a].at;if(Number.isNaN(c))continue;const i=o[r].at;for(let u=r+1;u<a;u++)o[u].at=i+(c-i)*(u-r)/(a-r);r=a}return o},vn=t=>{const e=t[0].at,o=t[t.length-1].at,s=o-e;if(s<.002)return t;const n=Math.floor(-e/s);return Array.from({length:Math.ceil((1-o)/s)-n+1},(r,c)=>(n+c)*s).flatMap(r=>t.map(({color:c,at:i})=>({color:c,at:i+r})))},Ve=(t,e,o)=>{let s=0;return e.forEach(({color:n,at:a},r)=>{const c=Math.max(s,K(a));for(let u=1;u<8&&o&&r;u++){const l=`color-mix(in ${o}, ${e[r-1].color} ${100-u*12.5}%, ${n})`;t.addColorStop(tt(s,c,u/8),l)}let i=n;if(At(n)){const l=[e[r-1],e[r+1]].find(f=>f&&!At(f.color))?.color.match(/^rgba?\(([^)]+)\)/)?.[1].split(",").slice(0,3);l&&(i=`rgba(${l.join(",")},0)`)}t.addColorStop(c,i),s=c}),t},Vs=(t,e,{x:o,y:s,w:n,h:a},r,c)=>{const[i]=e;let u=0,l=1;if(/^(to |[\d.-]+(deg|rad|turn))/.test(i))if(e.shift(),i.startsWith("to ")){const O=Number(i.includes("right"))-Number(i.includes("left")),L=Number(i.includes("bottom"))-Number(i.includes("top"));u=O&&L?O*a:O,l=O&&L?L*n:L}else{let O=H(i)*Math.PI/180;i.endsWith("turn")?O=H(i)*Math.PI*2:i.endsWith("rad")&&(O=H(i)),u=Math.sin(O),l=-Math.cos(O)}const f=Math.hypot(u,l)||1;u/=f,l/=f;const d=(Math.abs(n*u)+Math.abs(a*l))/2,h=o+n/2,m=s+a/2,x=Ro(e,d*2),b={x:h-u*d,y:m-l*d};if(!c){const O=t.createLinearGradient(b.x,b.y,h+u*d,m+l*d);return{paint:Ve(O,x,r)}}const p=x[0].at,g=Math.max(x[x.length-1].at-p,1e-4),M=Math.ceil(K(g*d*2*c,1,4096)),z=Ot(M,1).getContext("2d"),_=x.map(({color:O,at:L})=>({color:O,at:(L-p)/g}));z.fillStyle=Ve(z.createLinearGradient(0,0,M,0),_,r),z.fillRect(0,0,M,1);const N=t.createPattern(z.canvas,"repeat"),V=g*d*2/M,C=p*d*2;return N.setTransform(new DOMMatrix([u*V,l*V,-l*V,u*V,b.x+u*C,b.y+l*C])),{paint:N}},Qs=(t,e,o,{x:s,y:n,w:a,h:r},c,i)=>{const u=/^(circle|ellipse|closest|farthest|at |[\d.]+(px|%))/.test(e[0])&&e.shift()||"",l=u.replace(/at .*$/,"").replace(/circle|ellipse/g,"").trim(),d=l.startsWith("closest")?Math.min:Math.max;let h=d(Math.abs(o.x-s),Math.abs(s+a-o.x)),m=d(Math.abs(o.y-n),Math.abs(n+r-o.y));if(/^[\d.]/.test(l)){const[p,g=p]=l.split(" ");h=lt(p,a),m=lt(g,r)}else u.startsWith("circle")?h=m=l.endsWith("side")?d(h,m):Math.hypot(h,m):l.endsWith("side")||(h*=Math.SQRT2,m*=Math.SQRT2);h=Math.max(h,.01);const x=Math.max(m,.01)/h;let b=Ro(e,h);if(i){const p=Math.max(h,Math.hypot(a,r/x));b=vn(b.map(({color:g,at:M})=>({color:g,at:M*h/p}))),h=p}return{paint:Ve(t.createRadialGradient(0,0,0,0,0,h),b,c),center:o,squash:x}},Zs=(t,e,o,s)=>{const n=e.slice(0,e.indexOf("(")),a=e.slice(e.indexOf("(")+1,-1),[r="",,c]=a.match(/^([^,(]*?)\bin ([\w-]+( \w+ hue)?)/)||[],i=c||(/\b(ok)?(lab|lch)\(|\bcolor\(/.test(a)?"oklab":""),u=yt(a.slice(r.length));r&&u.unshift(...[r.replace(/\bin [\w-]+( \w+ hue)?/,"").trim()].filter(Boolean));const[l]=u,f=n.includes("repeating");if(n.endsWith("linear-gradient"))return Vs(t,u,o,i,f?s:0);const[d,h]=to(l.match(/at ([^,]+)$/)?.[1]||""),m={x:o.x+lt(d,o.w),y:o.y+lt(h,o.h)};if(!n.endsWith("conic-gradient"))return Qs(t,u,m,o,i,f);/^(from|at) /.test(l)&&u.shift();const x=H(l.match(/from ([\d.-]+)deg/)?.[1]),b=t.createConicGradient((x-90)*Math.PI/180,m.x,m.y),p=Ro(u,1);return{paint:Ve(b,f?vn(p):p,i)}},bn=(t,e,o,s)=>{try{return Zs(t,e,o,s)}catch{return null}},Js=(t,e,o,s)=>{const n=bn(t,e,o,s);if(!n)return;const{paint:a,center:r={x:0,y:0},squash:c=1}=n,{x:i,y:u,w:l,h:f}=o;t.save(),t.beginPath(),t.rect(i,u,l,f),t.clip(),t.translate(r.x,r.y),t.scale(1,c),t.fillStyle=a,t.fillRect(i-r.x,(u-r.y)/c,l,f/c),t.restore()},ta=(t,e,o,s)=>{const{naturalWidth:n=0,naturalHeight:a=0}=e?.image||{},r=n&&a?n/a:o/s;if(t==="cover"||t==="contain"){if(!e)return[o,s];const f=o/s>r==(t==="cover")?o:s*r;return[f,f/r]}const[c,i="auto"]=yt(t," "),u=c==="auto"?o:lt(c,o),l=i==="auto"?s:lt(i,s);return!e||c!=="auto"&&i!=="auto"?[u,l]:c==="auto"&&i==="auto"?[n||o,a||s]:c==="auto"?[l*r,l]:[u,u/r]},Ao=(t,e,o,s,n,a)=>{const r=yt(e.backgroundImage),c=(i,u)=>{const l=yt(i||"");return l[u%l.length]||""};for(let i=r.length-1;i>=0;i--){const u=r[i],l=u.match(/^url\("?([\s\S]*?)"?\)$/)?.[1].replace(/\\(.)/g,"$1");if(!l&&!u.includes("gradient("))continue;const f=l?Eo(l):null;if(f&&!f.ready)continue;const d=a&&c(e.backgroundAttachment,i)==="fixed"?a:o,[h,m]=ta(c(e.backgroundSize,i),f,d.w,d.h);if(h<.5||m<.5)continue;const[x,b]=to(c(e.backgroundPosition,i)),p=d.x+lt(x,d.w-h),g=d.y+lt(b,d.h-m),M=(L,X,I)=>{f?L.drawImage(f.image,X,I,h,m):Js(L,u,{x:X,y:I,w:h,h:m},n)},z=c(e.backgroundRepeat,i);if(z==="no-repeat"||Ie({x:p,y:g,w:h,h:m},s)){M(t,p,g);continue}const _=z==="repeat-x",N=z==="repeat-y",V=Ot(Math.max(1,Math.round(h*n)),Math.max(1,Math.round(m*n))),C=V.getContext("2d");C.scale(V.width/h,V.height/m),M(C,0,0);const O=t.createPattern(V,"repeat");O.setTransform(new DOMMatrix([h/V.width,0,0,m/V.height,p,g])),t.fillStyle=O,t.fillRect(N?p:s.x,_?g:s.y,N?h:s.w,_?m:s.h)}},be=(t,e,o,s=0)=>Ds.map(n=>{const[a,r=a]=(t[n]||"0px").split(" ");return{x:Math.max(0,lt(a,e)-s),y:Math.max(0,lt(r,o)-s)}}),Bt=(t,e,o,s,n,a)=>{"roundRect"in t&&a.some(r=>r.x>0)?t.roundRect(e,o,s,n,a):t.rect(e,o,s,n)},De=t=>hn.map(e=>t[`border${e}Style`]==="none"?0:H(t[`border${e}Width`])),wn=(t,e,o)=>{const[s,n,a,r]=De(t),c=new Path2D;return Bt(c,r,s,e-r-n,o-s-a,be(t,e,o,Math.max(s,r))),c},ea=(t,e,o)=>{const[s,n,a,r]=hn.map(i=>H(t[`border${i}Width`])+H(t[`padding${i}`])),c=new Path2D;return c.rect(0,0,e,o),Bt(c,r,s,e-r-n,o-s-a,be(t,e,o,Math.max(s,r))),c},oa=(t,e,o)=>{const s=t.slice(0,t.indexOf("(")),n=t.slice(t.indexOf("(")+1,t.lastIndexOf(")")),a=/^\s*evenodd/.test(n)?"evenodd":"nonzero";if(s==="path")return{path:new Path2D(n.slice(n.indexOf('"')+1,n.lastIndexOf('"'))),rule:a};const r=new Path2D;if(s==="polygon"){for(const c of yt(n)){const[i,u]=yt(c," ");u&&r.lineTo(lt(i,e),lt(u,o))}r.closePath()}else if(s==="inset"){const[c,i="0px"]=n.split(" round "),[u,l=u,f=u,d=l]=yt(c," "),h=lt(d,e),m=lt(u,o),x=lt(yt(i," ")[0],Math.min(e,o)),b=Math.max(0,e-h-lt(l,e)),p=Math.max(0,o-m-lt(f,o));Bt(r,h,m,b,p,Array(4).fill({x,y:x}))}else{const[c,i=""]=n.split("at "),[u,l]=to(i),f=lt(u,e),d=lt(l,o),h=[Math.min(f,e-f),Math.min(d,o-d)],m=yt(c," "),[x,b=x]=(m.length?m:[""]).map((p,g)=>{const M=/^(calc|[\d.])/.test(p);return s==="circle"?M?lt(p,Math.hypot(e,o)/Math.SQRT2):Math.min(...h):M?lt(p,g?o:e):h[g]});r.ellipse(f,d,Math.max(0,x),Math.max(0,b),0,0,Math.PI*2)}return{path:r,rule:a}},te=[1,0,0,0,1,0,0,0,1],fo=[.2126,.7152,.0722,.2126,.7152,.0722,.2126,.7152,.0722],na=[.393,.769,.189,.349,.686,.168,.272,.534,.131],sa=[-.213,-.715,.928,.143,.14,-.283,-.787,.715,.072],aa={brightness:t=>[te.map(e=>e*t)],contrast:t=>[te.map(e=>e*t),(1-t)/2],invert:t=>[te.map(e=>e*(1-2*t)),t],saturate:t=>[te.map((e,o)=>tt(fo[o],e,t))],grayscale:t=>[te.map((e,o)=>tt(e,fo[o],t))],sepia:t=>[te.map((e,o)=>tt(e,na[o],t))],"hue-rotate":t=>{const e=t*Math.PI/180;return[fo.map((o,s)=>o+Math.cos(e)*(te[s]-o)+Math.sin(e)*sa[s])]}},yn=t=>{const e={blur:0,matrix:te,shift:0,alpha:1,shadows:[]};for(const o of yt(t," ")){const s=o.slice(0,o.indexOf("(")),n=o.slice(o.indexOf("(")+1,-1),a=lt(n,1);s==="blur"?e.blur=Math.hypot(e.blur,a):s==="drop-shadow"?e.shadows.push(n):s==="opacity"&&(e.alpha*=a);const[r,c=0]=aa[s]?.(a)||[];if(!r)continue;const i=e.matrix;e.matrix=r.map((u,l)=>{const f=l-l%3;return r[f]*i[l%3]+r[f+1]*i[l%3+3]+r[f+2]*i[l%3+6]}),e.shift=e.shift*(r[0]+r[1]+r[2])+c}return e},Me=t=>yt(t).map(e=>{const o=yt(e," "),[s=0,n=0,a=0,r=0]=o.filter(i=>$o.test(i)).map(H),c=o.find(i=>!$o.test(i)&&i!=="inset");return{x:s,y:n,blur:a,spread:r,color:c||"",inset:o.includes("inset")}}),Ge=t=>t.boxShadow==="none"?1:Math.max(1,...Me(t.boxShadow).map(({x:e,y:o,blur:s,spread:n})=>Math.abs(e)+Math.abs(o)+s+Math.abs(n))),eo=(t,e,o,s,n)=>{const{a,b:r,c,d:i}=t.getTransform();t.shadowColor=e,t.shadowBlur=o*Math.sqrt(Math.abs(a*i-r*c)),t.shadowOffsetX=a*s+c*n,t.shadowOffsetY=r*s+i*n},Go=(t,e,o,s,n)=>{for(const{x:a,y:r,blur:c,spread:i,color:u,inset:l}of Me(e.boxShadow).reverse()){if(l||At(u)||!c&&!i&&!a&&!r)continue;t.save(),t.beginPath(),t.rect(-4e3,-4e3,o+8e3,s+8e3),Bt(t,0,0,o,s,n),t.clip("evenodd"),eo(t,u,c,a+12e3,r);const f=n.map(d=>({x:d.x&&Math.max(0,d.x+i),y:d.y&&Math.max(0,d.y+i)}));t.beginPath(),Bt(t,-12e3-i,-i,o+i*2,s+i*2,f),t.fill(),t.restore()}},ra=(t,e,o,s)=>{const[n,a,r,c]=De(e),i=be(e,o,s,Math.max(n,c));for(const{x:u,y:l,blur:f,spread:d,color:h,inset:m}of Me(e.boxShadow).reverse()){if(!m||At(h))continue;const x=i.map(g=>({x:Math.max(0,g.x-d),y:Math.max(0,g.y-d)})),[b,p]=[o-c-a-d*2,s-n-r-d*2];t.save(),t.clip(wn(e,o,s)),eo(t,h,f,u+12e3,l),t.beginPath(),t.rect(-16e3,-4e3,o+8e3,s+8e3),b>0&&p>0&&Bt(t,c+d-12e3,n+d,b,p,x),t.fill("evenodd"),t.restore()}},xe=new Map,ia=(t,e,o,s,n)=>{const a=xe.get(t),r=Math.ceil(e*s),c=Math.ceil(o*s);if(a===void 0&&r*c<6e5&&xe.set(t,null),xe.size>16&&xe.delete(xe.keys().next().value),a!==null)return a;const i=Ot(r,c).getContext("2d");return i.scale(s,s),n(i),xe.set(t,i.canvas),i.canvas},ca=(t,e,o,s,n)=>{if(Me(e.boxShadow).every(({inset:m,color:x})=>m||At(x)))return;const{a,b:r,c,d:i}=t.getTransform(),u=Math.sqrt(Math.abs(a*i-r*c)),l=Math.ceil(Ge(e)),f=n.map(({x:m,y:x})=>`${m} ${x}`).join(),d=[e.boxShadow,f,o.toFixed(2),s.toFixed(2),u.toFixed(3)].join("|"),h=ia(d,o+l*2,s+l*2,u,m=>{m.translate(l,l),Go(m,e,o,s,n)});h?t.drawImage(h,-l,-l,h.width/u,h.height/u):Go(t,e,o,s,n)},la=(t,e,o,s,n)=>{const[a,r,c,i]=De(e);if(!(a||r||c||i))return;if(a===r&&a===c&&a===i&&e.borderTopColor===e.borderBottomColor){if(At(e.borderTopColor))return;if(t.beginPath(),/dashed|dotted/.test(e.borderTopStyle)){const l=e.borderTopStyle==="dotted";t.save(),Object.assign(t,{lineWidth:a,lineCap:l?"round":"butt",strokeStyle:e.borderTopColor}),t.setLineDash(l?[.01,a*2]:[a*2,a*2]),Bt(t,a/2,a/2,o-a,s-a,be(e,o,s,a/2)),t.stroke(),t.restore();return}Bt(t,0,0,o,s,n),Bt(t,a,a,o-a*2,s-a*2,be(e,o,s,a)),t.fillStyle=e.borderTopColor,t.fill("evenodd");return}const u=(l,f,d,h,m)=>{!h||!m||At(l)||(t.fillStyle=l,t.fillRect(f,d,h,m))};u(e.borderTopColor,0,0,o,a),u(e.borderBottomColor,0,s-c,o,c),u(e.borderLeftColor,0,0,i,s),u(e.borderRightColor,o-r,0,r,s)},Mn=({outlineStyle:t,outlineWidth:e})=>/^(none|auto)?$/.test(t||"")?0:H(e),ua=(t,e,o,s,n)=>{const a=Mn(e);if(!a||At(e.outlineColor))return;const r=H(e.outlineOffset),c=i=>{const u=n.map(({x:l,y:f})=>({x:l&&Math.max(0,l+i),y:f&&Math.max(0,f+i)}));Bt(t,-i,-i,o+i*2,s+i*2,u)};t.beginPath(),c(r+a),c(r),t.fillStyle=e.outlineColor,t.fill("evenodd")},Ue=(t,e,o,s,n,{source:a=null,view:r=void 0,bare:c=go(e)}={})=>{const i=be(e,o,s),u=e.backgroundImage!=="none"&&!c;if(e.boxShadow!=="none"&&ca(t,e,o,s,i),!At(e.backgroundColor)&&!c&&(t.beginPath(),Bt(t,0,0,o,s,i),t.fillStyle=e.backgroundColor,t.fill()),u||a){const[l,f,d,h]=De(e);if(t.save(),t.beginPath(),Bt(t,0,0,o,s,i),t.clip(),u){const m={x:h,y:l,w:o-h-f,h:s-l-d};Ao(t,e,m,{x:0,y:0,w:o,h:s},n,r)}if(a){const m=h+H(e.paddingLeft),x=l+H(e.paddingTop),b=o-m-f-H(e.paddingRight),p=s-x-d-H(e.paddingBottom);Ks(t,a,e,{x:m,y:x,w:b,h:p})}t.restore()}e.boxShadow.includes("inset")&&ra(t,e,o,s),la(t,e,o,s,i),ua(t,e,o,s,i)},Sn=(t,e,o)=>{if(!e.blur&&e.alpha===1&&e.matrix===te)return;const{width:s,height:n}=t.canvas,a=v.stage.tone(t.canvas,e,e.blur*o);t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="copy",t.drawImage(a,0,0,s,n,0,0,s,n),t.restore()},Wo=(t,e,o,s,n,a)=>{const{a:r,b:c,c:i,d:u,e:l,f}=t.getTransform(),{width:d,height:h}=t.canvas,m=yn(e),x=Math.abs(r)*s+Math.abs(i)*n,b=Math.abs(c)*s+Math.abs(u)*n,p={x:l+(r*s+i*n-x)/2,y:f+(c*s+u*n-b)/2,w:x,h:b},g=ee(Pt(p,m.blur*3*a),{x:0,y:0,w:d,h});if(g.w<1||g.h<1)return;const M=Math.floor(g.x),z=Math.floor(g.y),_=Ot(Math.ceil(g.x+g.w)-M,Math.ceil(g.y+g.h)-z).getContext("2d");_.drawImage(t.canvas,-M,-z),Sn(_,m,a),t.save(),t.beginPath(),Bt(t,0,0,s,n,be(o,s,n)),t.clip(),t.setTransform(1,0,0,1,0,0),t.drawImage(_.canvas,M,z),t.restore(),Rt(_.canvas,0,0)},fa=(t,e,o,s)=>{const n=[],a=t.data;e.selectNodeContents(t);const r=[...e.getClientRects()];if(!r.some(s))return n;if(r.length===1)return[{text:/pre|break-spaces/.test(o)?a:a.replace(/\s+/g," "),rect:r[0]}];const c=(u,l,f)=>{e.setStart(t,u),e.setEnd(t,l);const[d,h]=e.getClientRects();if(!d)return;if(h&&l-u>1){for(let x=u;x<l;x++)c(x,x+1,x===u?f:"");return}const m=n[n.length-1];if(m&&Math.abs(m.rect.top-d.top)<d.height*.4){const x=Math.min(m.rect.left,d.left);m.text+=f+a.slice(u,l),m.rect=new DOMRect(x,m.rect.top,Math.max(m.rect.right,d.right)-x,m.rect.height)}else n.push({text:a.slice(u,l),rect:d})},i=[...a.matchAll(/\S+/g)].map(({index:u,0:l})=>[u,u+l.length]);for(let u=0;u<i.length;u+=40){const l=i.slice(u,u+40);if(e.setStart(t,l[0][0]),e.setEnd(t,l[l.length-1][1]),i.length<40||[...e.getClientRects()].some(s))for(const[f,d]of l)c(f,d," ")}return n},da=(t,e)=>e==="uppercase"?t.toUpperCase():e==="lowercase"?t.toLowerCase():e==="capitalize"?t.replace(/(^|\s)\S/g,o=>o.toUpperCase()):t,xo=new Map,To=({fontStyle:t,fontWeight:e,fontSize:o,fontFamily:s})=>{const n=/^(-apple-system|system-ui|blinkmac)/i.test(s)&&Number(e)>=550;return`${t} ${n?Math.max(Number(e),600):e} ${o} ${s}`},ha=t=>{const e=document.createElement("div"),o=document.createElement("span"),s=document.createTextNode("x");e.style.cssText="position:absolute;left:0;top:0;white-space:nowrap",o.style.cssText="display:inline-block;width:0;height:0",Object.assign(e.style,{fontStyle:t.fontStyle,fontWeight:t.fontWeight,fontSize:t.fontSize,fontFamily:t.fontFamily}),e.append(s,o),v.desk.append(e);const n=document.createRange();n.selectNodeContents(s);const{top:a,height:r}=n.getBoundingClientRect(),c=o.getBoundingClientRect().bottom-a;return e.remove(),{rise:c,tall:r}},ma=(t,e)=>{const o=`${To(t)} ${window.devicePixelRatio}`,s=xo.get(o)||ha(t);return xo.set(o,s),(e-s.tall)/2+s.rise},qe=(t,e,o,s,n,{fill:a=null,room:r=0}={})=>{const c=o.webkitTextFillColor||o.color,i=H(o.webkitTextStrokeWidth);if(!a&&!i&&At(c))return;const u=H(o.letterSpacing),l="letterSpacing"in t,f=ma(o,n);t.font=To(o),t.textBaseline="alphabetic",t.textAlign="left",t.direction=o.direction==="rtl"?"rtl":"ltr",l&&(t.letterSpacing=`${u}px`),"fontVariantCaps"in t&&(t.fontVariantCaps=o.fontVariantCaps||"normal");const d=I=>t.measureText(I).width+(l?0:u*I.length),h=I=>s?Math.abs(d(I)-s):-I.length;let m=[e,e.trimStart(),e.trimEnd(),e.trim()].reduce((I,W)=>h(W)<h(I)?W:I);if(r){let I=m.length;for(;I>1&&d(`${m.slice(0,I)}…`)>r;)I--;m=`${m.slice(0,I)}…`,s=0}const x=(I,W,Y)=>{(a||!At(c))&&t.fillText(I,W,Y),i&&(Object.assign(t,{lineWidth:i,lineJoin:"miter",strokeStyle:o.webkitTextStrokeColor}),t.strokeText(I,W,Y))},{b,c:p,d:g,f:M}=t.getTransform(),z=I=>b||p?I:(Math.round(g*I+M)-M)/g,_=z(f);if(t.fillStyle=a||c,o.textShadow!=="none"){const[I]=Me(o.textShadow);eo(t,I.color,I.blur,I.x,I.y)}const N=d(m),V=s&&(o.textAlign==="justify"||H(o.wordSpacing))&&m.includes(" ");if(V||u&&!l){const I=V?m.split(/(?<= )/):[...m],W=V?(s-N)/(I.length-1):0;let Y=0;for(const ot of I)x(ot,Y,_),Y+=d(ot)+W}else if(N>0){const I=s?s/N:1,W=Math.abs(I-1);t.save(),W>.002&&W<.2&&t.scale(I,1),x(m,0,_),t.restore()}const C=H(o.fontSize),O=H(o.textDecorationThickness)||Math.max(1,C/10),L=H(o.textUnderlineOffset)||Math.max(1,Math.ceil(O/2)),X=I=>{const W=z(_+I);t.fillStyle=At(o.textDecorationColor)?c:o.textDecorationColor,t.fillRect(0,W,s||N,z(W+O)-W)};o.textDecorationLine.includes("underline")&&X(L),o.textDecorationLine.includes("line-through")&&X(C*-.3)},We=new WeakMap,pe=new Map,pa=t=>{const{color:e,fill:o,stroke:s,strokeWidth:n,opacity:a,display:r}=getComputedStyle(t);return[e,o,s,n,a,r].join()},ga=({attributes:t})=>[...t].flatMap(({name:e,value:o})=>/href$/.test(e)?[o]:[...o.matchAll(/url\(["']?(#[^"')]+)["']?\)/g)].map(([,s])=>s)),xa=(t,e)=>{const o=document.createElementNS("http://www.w3.org/2000/svg","defs");let s=!1;const n=a=>{for(const r of[a,...a.querySelectorAll("*")].flatMap(ga)){r[0]!=="#"&&(s||(s=!r.startsWith("data:")));const c=r.slice(1);if(r[0]!=="#"||[t,o].some(u=>u.querySelector(`[id="${CSS.escape(c)}"]`)))continue;const i=e.getElementById(c)?.cloneNode(!0);s||(s=!i),i&&(o.append(i),n(i))}};return n(t),o.childElementCount&&t.prepend(o),s},va=t=>{const e=We.get(t);return!e||e.torn||e.photo.failed},ba=(t,e,o,s)=>{const n=[...t.querySelectorAll("*")].slice(0,24).map(pa),a=[t.outerHTML,e.color,e.fill,e.stroke,...n,Math.round(o),Math.round(s)].join("|"),r=We.get(t),c=r?.photo.ready?r.photo.image:r?.last||null;if(r?.key===a)return c;const i=pe.get(a);if(i?.photo.ready)return pe.delete(a),pe.set(a,i),We.set(t,i),i.photo.image;const u=t.cloneNode(!0),l=[t,...t.querySelectorAll("*")],f=[u,...u.querySelectorAll("*")];l.length<240&&l.forEach((x,b)=>{const p=getComputedStyle(x);f[b].removeAttribute("class"),f[b].removeAttribute("style");for(const g of Ns){const M=p.getPropertyValue(g).replace(/url\(["']?[^"')#]*#/g,"url(#").replace(/["']\)/g,")");M&&(b||g!=="opacity")&&f[b].setAttribute(g,M)}}),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(o)),u.setAttribute("height",String(s)),u.getAttribute("viewBox")||u.setAttribute("viewBox",`0 0 ${o} ${s}`);const d=xa(u,t.getRootNode()),h=encodeURIComponent(new XMLSerializer().serializeToString(u)),m={key:a,photo:pn(`data:image/svg+xml;charset=utf-8,${h}`,t),last:c,torn:d};return We.set(t,m),pe.set(a,m),pe.size>80&&pe.delete(pe.keys().next().value),c},wa=/^(SCRIPT|STYLE|LINK|META|TITLE|HEAD|NOSCRIPT|TEMPLATE|AUDIO|BR|WBR)$/,ya=/^(IFRAME|OBJECT|EMBED)$/,Ma={normal:"source-over","plus-lighter":"lighter"},Sa=["transform","translate","rotate","scale","filter","perspective"],ka=()=>"currentCSSZoom"in document.documentElement,vo=t=>{let e=null;const o=c=>{e=e?ue(e,c):c},{rotate:s,scale:n,transform:a,zoom:r}=t;if(r&&r!=="1"&&Number(r)>0&&ka()&&o([Number(r),0,0,Number(r)]),s&&s!=="none"&&o(Es(H(s.split(" ").pop())*Math.PI/180)),n&&n!=="none"){const[c,i=c]=n.split(" ").map(Number);o([c,0,0,i])}if(a&&a!=="none"){const{a:c,b:i,c:u,d:l}=new DOMMatrixReadOnly(a);o([c,i,u,l])}return e},Xo=(t,e,o)=>{const[s,n,a,r]=t.map(Math.abs),c=s*r-n*a;return Math.abs(c)<.05?[e/(s+a),o/(n+r)]:[Math.max(1,(r*e-a*o)/c),Math.max(1,(s*o-n*e)/c)]},kn=t=>Sa.some(e=>(t[e]||"none")!=="none"),Ea=(t,e)=>t.opacity!=="1"||kn(t)||t.mixBlendMode!=="normal"||t.isolation==="isolate"||e!=="none"||(t.clipPath||"none")!=="none"||(ce(t,"backdrop-filter")||"none")!=="none"||/transform|opacity|filter|perspective/.test(t.willChange)||/layout|paint|strict|content/.test(t.contain),ho=t=>[!At(t.backgroundColor),t.backgroundImage!=="none",t.boxShadow!=="none",De(t).some(Boolean)].filter(Boolean).length,mo=t=>ce(t,"mask-image")||"none",oo=t=>t.closest("[data-glass-stage]")!==null,En=t=>t===document.fullscreenElement||(t.tagName==="DIALOG"||t.hasAttribute("popover"))&&[":modal",":popover-open"].some(e=>CSS.supports(`selector(${e})`)&&t.matches(e)),Rn=()=>{const{documentElement:t,body:e}=document,{backgroundColor:o,backgroundImage:s}=getComputedStyle(t);return At(o)&&s==="none"?e:t},An=(t,e,o)=>{const{root:s,reaches:n,bald:a,movers:r}=t,c=s.getBoundingClientRect(),i=window.devicePixelRatio||1,u=y=>Math.round(y*i)/i,l=document.createRange(),f=document.documentElement,d=s===f,h=!CSS.supports("-webkit-touch-callout","none"),m={x:-c.left,y:-c.top,w:f.clientWidth,h:f.clientHeight},x=d?[s,getComputedStyle(s).overflowX==="visible"?document.body:s]:[],b=d?Rn():null,p=[...e.keys()].every(({host:y})=>s.contains(y)||y.contains(s)),g=[],M={m:Fe(so(s)),style:getComputedStyle(s),alpha:1,spill:0,ink:!0,aligned:!1,pinned:!1,clips:[],effects:[],owner:null,anchor:(y,P)=>({x:y,y:P}),textFill:null};let z=null,_=0,N=!1;const V=y=>[...e.values()].some(P=>Le(y,P)),C=({left:y,top:P,width:T,height:B})=>{const k={x:y-c.left,y:P-c.top,w:T,h:B},S=V(k);return S?_++:z=z?Re(z,k):k,S},O=(y,{left:P,top:T,width:B,height:k},S)=>{const $={x:P-c.left,y:T-c.top,w:B,h:k},G=n.get(y),q=G&&Rs(G.home,$)?G.span:null,j=z,et=_;if(N){S();return}if(q&&!V(Pt(q,80))){z=j?Re(j,q):q;return}z=null,S(),z&&_===et?n.set(y,{home:$,span:z}):n.delete(y),z=j&&z?Re(j,z):j||z},L=(y,P,T,B)=>{const k=P===ct,S=(k?u(y.left):y.left)-c.left,$=(k?u(y.top):y.top)-c.top,G=(k?u(y.right):y.right)-c.left,q=(k?u(y.bottom):y.bottom)-c.top,j=k?{w:G-S,h:q-$}:{w:T,h:B};return{x:S,y:$,right:G,bottom:q,cx:(S+G)/2,cy:($+q)/2,m:P,...j}},X=({cx:y,cy:P,w:T,h:B,m:k},S)=>($,G)=>{const q=$+H(S.borderLeftWidth)-T/2,j=G+H(S.borderTopWidth)-B/2;return{x:y+k[0]*q+k[2]*j,y:P+k[1]*q+k[3]*j}},I=(y,P,T,B,k=!1)=>{const S=k?1:Number(P.opacity),$=k?"normal":P.mixBlendMode,G=Ma[$]||$,q=k||P.filter==="none"?null:yn(P.filter),j=P.clipPath||"none",et=T!=="none",st=et&&/exclude|subtract|xor|source-out/.test(ce(P,"mask-composite")),rt=[...y.clips];/^(path|polygon|inset|circle|ellipse)\(/.test(j)&&rt.push({box:B,...oa(j,B.w,B.h)}),st&&rt.push({box:B,path:ea(P,B.w,B.h),rule:"evenodd"});const w={alpha:S,blend:G,tone:q,mask:et&&!st?{box:B,image:T,style:P}:null,clips:q?rt:[],active:S<1||G!=="source-over"||et&&!st||!!q,isolates:!1},R=y.effects.length;R>1&&G!=="source-over"&&(y.effects[R-1].isolates=!0);const A=(q?.shadows.map(F=>Me(F)[0])||[]).reduce((F,{x:D,y:U,blur:J})=>Math.max(F,Math.abs(D)+Math.abs(U)+J),0);return{...y,alpha:y.alpha*S,spill:y.spill+(q?.blur||0)*3+A,clips:q?[]:rt,effects:[...y.effects,w]}},W=(y,P,T,B,k,{pad:S=1,live:$=!1,sealed:G=!1,plain:q=!1,murky:j=!1}={})=>{const et=Pt({x:B.x,y:B.y,w:B.right-B.x,h:B.bottom-B.y},S+T.spill);y.push({node:T.owner||P,state:T,box:B,draw:k,live:$,sealed:G,plain:q,murky:j,reach:et})},Y=(y,P,T)=>{const{m:B,style:k,textFill:S}=P,G=B===ct&&k.textOverflow==="ellipsis"&&k.overflowX!=="visible"?y.parentElement.getBoundingClientRect().right-H(k.paddingRight)-H(k.borderRightWidth):1/0;for(const{text:q,rect:j}of fa(y,l,k.whiteSpace,C)){if(!j.width||!C(j))continue;const[et,st]=Xo(B,j.width,j.height),rt=L(j,B,et,st);if(B===ct){const A=j.left-c.left+j.width/2,F=j.top-c.top+j.height/2;Object.assign(rt,{cx:A,cy:F,w:j.width,h:j.height})}const w=da(q,k.textTransform),R=j.right>G+.5?Math.max(1,G-j.left):0,E=A=>qe(A,w,k,rt.w,rt.h,{fill:S?.(A,rt),room:R});W(T,y.parentElement,P,rt,E,{plain:!0})}},ot=(y,P,T,B)=>{const{style:k}=P,{type:S,value:$,placeholder:G=""}=y,q=y instanceof HTMLSelectElement?y.selectedOptions[0]?.label||"":$;if(/checkbox|radio|range|color|file/.test(S)){ce(k,"appearance")!=="none"&&W(B,y,P,T,()=>$t.lost++);return}if(!(q||G)||S==="hidden")return;const j=H(k.lineHeight)||H(k.fontSize)*1.2,et=y.tagName==="TEXTAREA"?H(k.paddingTop):(T.h-j)/2;W(B,y,P,T,st=>{st.beginPath(),st.rect(0,0,T.w,T.h),st.clip(),st.translate(H(k.paddingLeft)+H(k.borderLeftWidth),et),st.globalAlpha*=q?1:.55,qe(st,(S==="password"?"•".repeat(q.length):q)||G,k,0,j)})},gt=(y,P,T,B)=>{const{style:k}=P,S=y.tagName,$=S==="svg",G=S==="IMG"||S==="VIDEO"||S==="CANVAS",q=y instanceof HTMLVideoElement&&!Ye(y)||y instanceof HTMLImageElement&&!Ye(y)&&Eo(y.currentSrc||y.src).failed,j=ya.test(S)||q,et=ce(k,"backdrop-filter")||"none",st=et!=="none"&&!o.has(y),rt=go(k)||d&&(y===s||y===b),w=Mn(k),R=ho(k)+Number(G||$)+ +(w>0);if(R||j||st){const E=h&&k.backgroundAttachment.includes("fixed"),A=E?{...m,x:m.x-T.x,y:m.y-T.y}:void 0,F=(J,Q)=>{const Z=$?ba(y,k,T.w,T.h):Xs(y,P.alpha);G&&!Z&&$t.count++,$&&va(y)&&$t.lost++,!($&&!Z)&&(st&&Wo(J,et,k,T.w,T.h,Q),Ue(J,k,T.w,T.h,Q,{source:Z,view:A,bare:rt}))},D=S==="VIDEO"?!y.paused:S==="CANVAS"&&!oo(y),U=R<2&&!st;W(B,y,E?{...P,pinned:!0}:P,T,F,{pad:Math.max(Ge(k),w+H(k.outlineOffset)),live:D,sealed:j,plain:U,murky:st})}return/^(INPUT|TEXTAREA|SELECT)$/.test(S)&&ot(y,P,T,B),G||$},Mt=(y,P,T,B,k)=>{const S=T.content.match(/^"([\s\S]+)"$/)?.[1]||"";if(B.m!==ct||T.visibility==="hidden"||!(S.trim()||ho(T)))return;const $=y==="::before";l.selectNodeContents(P);const G=[...l.getClientRects()].filter(Q=>Q.width>0),q=G[$?0:G.length-1],j=P.getBoundingClientRect();Vt??(Vt=Ot().getContext("2d",{willReadFrequently:!0})),Vt.font=To(T);const et=H(T.width)||Vt.measureText(S).width,st=j.left+H(B.style.paddingLeft)+H(B.style.borderLeftWidth),rt=j.top+H(B.style.paddingTop)+H(B.style.borderTopWidth),w=j.height-(rt-j.top)-H(B.style.paddingBottom)-H(B.style.borderBottomWidth),R=H(T.height)||q?.height||w,E=B.aligned?H(B.style.columnGap):0,A=q?$?q.left-H(T.marginRight)-E-et:q.right+H(T.marginLeft)+E:st,F=q?q.top+(q.height-R)/2:rt+(w-R)/2,D=new DOMRect(A,F,et,R);if(!et||!R||!C(D))return;const U=L(D,ct,et,R),J={...B,style:T};ho(T)&&W(k,P,J,U,(Q,Z)=>Ue(Q,T,et,R,Z),{pad:Ge(T)}),S.trim()&&W(k,P,J,U,Q=>qe(Q,S,T,0,R),{plain:!0})},St=(y,P,T,B,k)=>{const S=getComputedStyle(P,y);if(!S.content||/^(none|normal)$/.test(S.content)||S.display==="none")return!1;const $=S.position==="fixed";if(S.opacity==="0")return!0;if(!$&&S.position!=="absolute")return Mt(y,P,S,T,B),!0;const G=(Lt,dt)=>H(Lt)+(S.boxSizing==="border-box"?0:dt.reduce((jt,wt)=>jt+H(wt),0)),q=G(S.width,[S.paddingLeft,S.paddingRight,S.borderLeftWidth,S.borderRightWidth]),j=G(S.height,[S.paddingTop,S.paddingBottom,S.borderTopWidth,S.borderBottomWidth]);if(!q||!j)return!0;const et=vo(S),st=$?ct:T.m,rt=et?ue(st,et):st,[w,R]=S.transformOrigin.split(" ").map(H),[E,A,F,D]=et||ct,U=S.transform==="none"?{e:0,f:0}:new DOMMatrixReadOnly(S.transform),[J="0",Q="0"]=S.translate&&S.translate!=="none"?yt(S.translate," "):[],Z=H(S.left)+H(S.marginLeft)+w+E*(q/2-w)+F*(j/2-R),nt=H(S.top)+H(S.marginTop)+R+A*(q/2-w)+D*(j/2-R),mt={x:Z+U.e+lt(J,q),y:nt+U.f+lt(Q,j)},at=$?{x:m.x+mt.x,y:m.y+mt.y}:T.anchor(mt.x,mt.y),vt=Math.abs(rt[0])*q+Math.abs(rt[2])*j,pt=Math.abs(rt[1])*q+Math.abs(rt[3])*j,Ct=new DOMRect(at.x-vt/2+c.left,at.y-pt/2+c.top,vt,pt);if(!C(Ct))return!0;const bt=L(Ct,rt,q,j),It=I({...T,m:rt,style:S,pinned:T.pinned||$},S,mo(S),bt),_t=S.content.match(/^"(.+)"$/)?.[1],ae=[];return W(ae,P,It,bt,(Lt,dt)=>Ue(Lt,S,bt.w,bt.h,dt),{pad:Ge(S)}),_t&&W(ae,P,It,bt,Lt=>{Lt.translate(H(S.paddingLeft)+H(S.borderLeftWidth),H(S.paddingTop)+H(S.borderTopWidth)),qe(Lt,_t,S,0,H(S.lineHeight)||H(S.fontSize)*1.2)}),k.push({z:Number(S.zIndex)||0,entries:ae}),!0},kt=(y,P)=>{const T=getComputedStyle(y,"::backdrop"),B=ce(T,"backdrop-filter")||"none";if(B==="none"&&At(T.backgroundColor)&&(T.backgroundImage||"none")==="none")return;const k=L(new DOMRect(0,0,m.w,m.h),ct,m.w,m.h);W(P,y,{...M,style:T,pinned:!0},k,(S,$)=>{S.globalAlpha*=Number(T.opacity),B!=="none"&&Wo(S,B,T,k.w,k.h,$),Ue(S,T,k.w,k.h,$)})},Dt=(y,P,T,B)=>{if(y instanceof Text){P.ink&&/\S/.test(y.data)&&Y(y,P,T);return}if(!(y instanceof Element)||wa.test(y.tagName)||y.hasAttribute("data-glass-fps"))return;const k=y,S=getComputedStyle(k);if(S.display==="none"||S.opacity==="0")return;const $=mo(S),G=S.display==="contents",q=G?c:k.getBoundingClientRect(),j=!G&&q.width>0&&q.height>0,et=!G&&(S.overflowX!=="visible"||S.overflowY!=="visible")&&!x.includes(k),st={node:k,style:S,mask:$,rect:q,loose:G,solid:j,cuts:et},rt=N;N||(N=/fixed|sticky/.test(S.position)||r.has(k)),N&&_++,Gt(st,P,T,B),N=rt},Gt=(y,P,T,B)=>{const{node:k,style:S,rect:$,solid:G,cuts:q}=y;if(/fixed|absolute/.test(S.position)&&En(k)){const j=[];g.push(j),kt(k,j),Wt(y,{...M,m:ct,owner:P.owner},j);return}if(G&&!C($)){const j=k.childElementCount;if(q||!j)return;const{scrollWidth:et,scrollHeight:st}=k;if(j>24&&!C(new DOMRect($.left,$.top,et,st)))return;O(k,$,()=>zt(y,P,T,B));return}zt(y,P,T,B)},zt=(y,P,T,B)=>{const{style:k,mask:S,loose:$}=y,G=k.position!=="static"||k.zIndex!=="auto"&&P.aligned,q=G&&k.zIndex!=="auto",j=q||/fixed|sticky/.test(k.position)||Ea(k,S);if($||!(G||j)){ne(y,P,T,T,B);return}const et=[];B.push({z:q?Number(k.zIndex):0,entries:et}),j?Wt(y,P,et):ne(y,P,et,et,B)},Wt=(y,P,T)=>{const B=[],k=[];ne(y,P,T,B,k,!0),k.sort((S,$)=>S.z-$.z);for(const S of k)S.z<0&&T.push(...S.entries);T.push(...B);for(const S of k)S.z>=0&&T.push(...S.entries)},ne=(y,P,T,B,k,S=!1)=>{const{node:$,style:G,mask:q,rect:j,loose:et,solid:st,cuts:rt}=y,w=et?null:vo(G),R=w?ue(P.m,w):P.m,E=$.offsetWidth?[$.offsetWidth,$.offsetHeight]:Xo(R,j.width,j.height),A=L(j,R,E[0],E[1]),F=G.visibility!=="hidden",D=P.pinned||/fixed|sticky/.test(G.position),U={...P,m:R,style:G,ink:F,pinned:D},J=S?I(U,G,q,A,p&&$===s):U,Q=o.get($);if(Q&&T.push({sheet:Q,effects:J.effects}),st&&F&&gt($,J,A,T))return;const Z={...J};if(et||(Z.aligned=/flex|grid/.test(G.display),(G.position!=="static"||kn(G))&&(Z.anchor=X(A,G)),rt&&(Z.clips=[...J.clips,{box:A,path:wn(G,A.w,A.h)}])),go(G)&&G.backgroundImage.includes("gradient(")){const[at]=yt(G.backgroundImage);Z.textFill=(vt,pt)=>bn(vt,at,{x:A.x-pt.x,y:A.y-pt.y,w:A.w,h:A.h},i)?.paint||null}const nt=et||a.has($),mt=nt||!St("::before",$,Z,B,k);$.shadowRoot&&(Z.owner=P.owner||$);for(const at of($.shadowRoot||$).childNodes)if(at instanceof HTMLSlotElement)for(const vt of at.assignedNodes())Dt(vt,Z,B,k);else Dt(at,Z,B,k);!nt&&!St("::after",$,Z,B,k)&&mt&&a.add($)},Nt=[],{style:se}=M,Xt=b&&getComputedStyle(b);if(Xt&&Xt.backgroundImage!=="none"){const y=h&&Xt.backgroundAttachment.includes("fixed"),P=L(c,ct,c.width,c.height),T={x:0,y:0,w:Math.max(P.w,s.scrollWidth),h:Math.max(P.h,s.scrollHeight)},B=(k,S)=>Ao(k,Xt,{...T,w:P.w,h:P.h},T,S,y?m:void 0);W(Nt,s,{...M,pinned:y},P,B,{pad:1e6})}const ut={node:s,style:se,mask:mo(se),rect:c,loose:!1,solid:!0,cuts:!1};Wt(ut,M,Nt),Nt.push(...g.flat());const Zt=new Map;Nt.forEach((y,P)=>{"sheet"in y&&Zt.set(y.sheet,P)});const Et=[...e].some(([y,P])=>Nt.slice(0,Zt.get(y)??Nt.length).some(T=>"node"in T&&T.state.pinned&&Le(T.reach,P)));return{entries:Nt,marks:Zt,pinned:Et}},Po=(t,{cx:e,cy:o,w:s,h:n,m:a})=>{t.translate(e,o),t.transform(...a,0,0),t.translate(-s/2,-n/2)},Ra=(t,{cx:e,cy:o,w:s,h:n,m:a})=>{t.translate(s/2,n/2),t.transform(...oe(a),0,0),t.translate(-e,-o)},Yo=(t,e)=>{for(const{box:o,path:s,rule:n="nonzero"}of e)Po(t,o),t.clip(s,n),Ra(t,o)},Aa=(t,{box:e,image:o,style:s},n)=>{const a=(f,d)=>ce(s,f)||d,r={backgroundImage:o,backgroundSize:a("mask-size","auto"),backgroundPosition:a("mask-position","0% 0%"),backgroundRepeat:a("mask-repeat","repeat")},c=(f,d)=>{const h=yt(f);return h[d%h.length]},u=/intersect|source-in/.test(ce(s,"mask-composite"))?yt(o).map((f,d)=>({backgroundImage:f,backgroundSize:c(r.backgroundSize,d),backgroundPosition:c(r.backgroundPosition,d),backgroundRepeat:c(r.backgroundRepeat,d)})):[r],l={x:0,y:0,w:e.w,h:e.h};for(const f of u){const d=Ot(t.canvas.width,t.canvas.height).getContext("2d");d.setTransform(t.getTransform()),Po(d,e),Ao(d,f,l,l,n),t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="destination-in",t.drawImage(d.canvas,0,0),t.restore(),Rt(d.canvas,0,0)}},Tn={alpha:1,blend:"source-over",tone:null,mask:null,clips:[],active:!1,isolates:!1},Pn=(t,e,o,s,n,a=[],r=ct,c=o)=>{const i=[{ctx:t,area:o,scale:s,effect:null}],u=()=>i[i.length-1],l=new Map,f=e.map(({state:g,reach:M})=>{const z=g.effects.filter(_=>_.isolates||_.active&&!a.includes(_));for(const _ of z){const N=l.get(_);l.set(_,{box:N?Re(N.box,M):M,count:(N?.count||0)+1})}return z}),d=g=>{const{area:M,scale:z}=u(),_=g.tone?.blur||0,N=z/Math.max(1,_*z/8),V=ee(l.get(g).box,Pt(M,_*3)),C=M.x+Math.floor((V.x-M.x)*N)/N,O=M.y+Math.floor((V.y-M.y)*N)/N,L=Math.max(1,Math.ceil((V.x+V.w-C)*N)),X=Math.max(1,Math.ceil((V.y+V.h-O)*N)),I=Ot(L,X).getContext("2d");I.setTransform(N,0,0,N,-C*N,-O*N),i.push({ctx:I,area:{x:C,y:O,w:L/N,h:X/N},scale:N,effect:g})},h=()=>{const{ctx:g,area:M,scale:z,effect:_}=i.pop(),{alpha:N,blend:V,tone:C,mask:O,clips:L}=a.includes(_)?Tn:_,X=u().ctx,I=W=>X.drawImage(g.canvas,M.x-W,M.y,M.w,M.h);C&&Sn(g,C,z),O&&Aa(g,O,z),X.save(),X.imageSmoothingQuality="medium",Yo(X,L),X.globalAlpha=N,X.globalCompositeOperation=V;for(const W of C?.shadows||[]){const[{x:Y,y:ot,blur:gt,color:Mt}]=Me(W);X.save(),eo(X,Mt,gt,Y+12e3,ot),I(12e3),X.restore()}I(0),X.restore(),Rt(g.canvas,0,0)},[m,x,b,p]=r.map(g=>g*s);for(t.setTransform(m,x,b,p,-c.x*s,-c.y*s),n&&(t.fillStyle=n,t.fillRect(o.x,o.y,o.w,o.h)),e.forEach((g,M)=>{const z=L=>g.plain&&!(L.tone||L.mask||L.isolates)&&l.get(L).count===1,_=f[M].filter(z),N=f[M].filter(L=>!z(L));let V=0;for(;V<N.length&&i[V+1]?.effect===N[V];)V++;for(;i.length>V+1;)h();N.slice(V).forEach(d);const{ctx:C,scale:O}=u();C.save(),C.imageSmoothingQuality="medium",Yo(C,g.state.clips),C.globalAlpha=_.reduce((L,X)=>L*X.alpha,1),C.globalCompositeOperation=_.find(({blend:L})=>L!=="source-over")?.blend||"source-over",Po(C,g.box),g.draw(C,O),C.restore()});i.length>1;)h();return e.some(g=>g.live)},Ta=t=>{const e=t===document.documentElement?Rn():t;for(let o=e;o;o=o.parentElement){const{backgroundColor:s}=getComputedStyle(o);if(!At(s))return s}return getComputedStyle(document.documentElement).colorScheme==="dark"?"#121212":"#ffffff"},Ko=(t,e,o,s)=>{const n=(a,r,c,i,u)=>{const l=new Float32Array(a.length);for(let f=0;f<i;f++){const d=f*u;for(let h=0;h<c;h++){let m=a[d+h*r]*s[0];for(let x=1;x<s.length;x++){const b=a[d+Math.max(0,h-x)*r],p=a[d+Math.min(c-1,h+x)*r];m+=(b+p)*s[x]}l[d+h*r]=m}}return l};return n(n(t,1,e,o,e),e,o,e,1)},Vo=t=>{const e=Array.from({length:Math.ceil(t*3)+1},(s,n)=>Math.exp(-n*n/(2*t*t))),o=e.reduce((s,n)=>s+n*2,-1);return e.map(s=>s/o)},Pa=(t,e)=>{const o=K(t*2-1,-.9995,.9995),s=Math.log(1-o*o),n=4.3307+s/2;return Math.sign(o)*Math.sqrt(Math.max(0,Math.sqrt(n*n-s/.147)-n))*e*Math.SQRT2},Oa=(t,e,o)=>{const s=new Int32Array(e*o).fill(-1);for(let i=0;i<e;i++){let u=-1;for(let l=0;l<o;l++)t[l*e+i]&&(u=l),s[l*e+i]=u;u=-1;for(let l=o-1;l>=0;l--){const f=l*e+i;t[f]&&(u=l),u>=0&&(s[f]<0||u-l<l-s[f])&&(s[f]=u)}}const n=new Int32Array(e*o).fill(-1),a=new Int32Array(e),r=new Float64Array(e+1),c=new Float64Array(e);for(let i=0;i<o;i++){let u=-1;for(let l=0;l<e;l++){const f=s[i*e+l];if(f<0)continue;const d=(i-f)**2+l*l;let h=-1/0;for(;u>=0&&(h=(d-c[u])/(2*(l-a[u])),!(h>r[u]));)u--,h=-1/0;u++,a[u]=l,r[u]=h,c[u]=d}if(!(u<0)){r[u+1]=1/0;for(let l=0,f=0;l<e;l++){for(;r[f+1]<l;)f++;n[i*e+l]=s[i*e+a[f]]*e+a[f]}}}return n},za=(t,e,o,s)=>{const n=e+s*2,a=o+s*2,r=Ot(n,a).getContext("2d",{willReadFrequently:!0}),c=t.naturalWidth||e,i=t.naturalHeight||o,u=Math.min(e/c,o/i);r.imageSmoothingQuality="high",r.drawImage(t,s+(e-c*u)/2,s+(o-i*u)/2,c*u,i*u);const{data:l}=r.getImageData(0,0,n,a);let f=0;for(let m=3;m<l.length;m+=4)l[m]<8&&f++;const d=f<n*a-c*u*i*u*.98,h=new Float32Array(n*a);for(let m=0;m<h.length;m++){const x=l[m*4+3]/255,b=.2126*l[m*4]+.7152*l[m*4+1]+.0722*l[m*4+2];h[m]=d?x*(1-b/255):x}return{values:h,w:n,h:a}},Ca=(t,e,o,s)=>{const n=Math.min(2,1100/Math.max(e,o)),a=C=>Math.max(2,Math.round(C*n/2)*2),r=a(e),c=a(o),{values:i,w:u,h:l}=za(t,r,c,a(38)),f=Ko(i,u,l,Vo(1.2)),d=u*l,h=new Uint8Array(d),m=new Float32Array(d),x=new Float32Array(d),b=new Float32Array(d);for(let C=0;C<d;C++){if(b[C]=Pa(f[C],1.234),Math.abs(b[C])>.8)continue;const O=C%u,L=C/u|0,X=f[C+(O<u-1?1:0)]-f[C-(O?1:0)],I=f[C+(L<l-1?u:0)]-f[C-(L?u:0)],W=Math.hypot(X,I);W<.02||(h[C]=1,m[C]=O-b[C]*X/W,x[C]=L-b[C]*I/W)}const p=Oa(h,u,l),g=new Float32Array(d/4);let M=0,z=0;for(let C=0;C<d;C++){const O=C%u,L=C/u|0,X=p[C],I=X<0?1e3:Math.hypot(O-m[X],L-x[X]),W=tt(b[C],f[C]>.5?I:-I,K((Math.abs(b[C])-1)/1.4));g[(L>>1)*(u/2)+(O>>1)]+=W/4,!(W<=0)&&(z+=W,M++)}const _=M?z/M*2:1,N=Ko(g,u/2,l/2,Vo(K(_*.16,1,9)));return{values:g.map((C,O)=>{const L=K((C-1.5)/(_*.6));return tt(C,N[O],L*L*(3-2*L))/r}),w:u/2,h:l/2,x:u/r,y:l/c,thick:_/r,url:s}},La=()=>{const t=Ot(),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!e)return null;const o=e.getExtension("KHR_parallel_shader_compile"),s=e.getExtension("EXT_texture_filter_anisotropic"),n=w=>{const R=e.createProgram(),E=(A,F)=>{const D=e.createShader(A);e.shaderSource(D,F),e.compileShader(D),e.attachShader(R,D)};return E(e.VERTEX_SHADER,Ts),E(e.FRAGMENT_SHADER,w),e.bindAttribLocation(R,0,"aPosition"),e.linkProgram(R),{program:R,slots:new Map,ready:!1}},a=n(Ps),r=n(Ls),c=n(Cs),i=n(Os),u=n(zs),l=n(Fs),f=n(Bs),d=new Set;let h=null;const m=w=>{for(const E of[a,r,c,i,u,l,f]){if(E.ready)continue;const{program:A,slots:F}=E;if(o&&!e.getProgramParameter(A,o.COMPLETION_STATUS_KHR))return!1;if(!e.getProgramParameter(A,e.LINK_STATUS))return e.isContextLost()?!1:"failed";const D=e.getProgramParameter(A,e.ACTIVE_UNIFORMS);for(let U=0;U<D;U++){const{name:J}=e.getActiveUniform(A,U);F.set(J.replace("[0]",""),e.getUniformLocation(A,J))}E.ready=!0}if(h&&e.getSyncParameter(h,e.SYNC_STATUS)!==e.SIGNALED)return!1;h&&e.deleteSync(h),h=null;const R=[l,...w?[f]:[]].find(E=>!d.has(E));return R?(x(R,{uSize:[1,1]}),L(null,0,0,1,1),d.add(R),h=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),!1):!0},x=({program:w,slots:R},E)=>{e.useProgram(w);for(const[A,F]of Object.entries(E)){const D=R.get(A)||null;typeof F=="number"?e.uniform1f(D,F):F.length===2?e.uniform2fv(D,F):F.length===9?e.uniformMatrix3fv(D,!0,F):e.uniform4fv(D,F)}};e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.disable(e.BLEND);const b=(w=e.LINEAR,R=e.CLAMP_TO_EDGE)=>{const E=e.createTexture();return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,E),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,R),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,R),s&&w!==e.LINEAR&&e.texParameterf(e.TEXTURE_2D,s.TEXTURE_MAX_ANISOTROPY_EXT,8),E},p=w=>({texture:b(e.LINEAR,w),frame:e.createFramebuffer(),w:0,h:0}),g=(w,R,E)=>{w.w===R&&w.h===E||(Object.assign(w,{w:R,h:E}),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,w.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,R,E,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,w.frame),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,w.texture,0))},M=b();e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));const z={half:p(),soft:p(),fill:p()},_=p(),N=b(),V=e.createBuffer(),C=e.createFramebuffer(),O=(w,R,E,A)=>{e.activeTexture(e.TEXTURE0+E),e.bindTexture(e.TEXTURE_2D,A||M),e.uniform1i(w.slots.get(R)||null,E)},L=(w,R,E,A,F)=>{e.bindFramebuffer(e.FRAMEBUFFER,w),e.viewport(R,E,A,F),e.drawArrays(e.TRIANGLES,0,3)},X=(w,R)=>{w.sharp??(w.sharp=b(e.LINEAR_MIPMAP_LINEAR,e.MIRRORED_REPEAT)),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,w.sharp),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,R),e.generateMipmap(e.TEXTURE_2D)},I=w=>{const R=b();return e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,w),R},W=(w,{low:R,high:E},A)=>{const{width:F,height:D}=w.canvas;w.sharp||(w.sharp=b(e.LINEAR_MIPMAP_LINEAR,e.MIRRORED_REPEAT),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,F,D,0,e.RGBA,e.UNSIGNED_BYTE,null)),e.bindFramebuffer(e.FRAMEBUFFER,C),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,w.sharp,0),x(u,{uSize:[1,1],uAlpha:A}),O(u,"uSource",0,R),O(u,"uOther",1,E),L(C,0,0,F,D),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,w.sharp),e.generateMipmap(e.TEXTURE_2D)},Y=w=>{w.fade&&(e.deleteTexture(w.fade.low),e.deleteTexture(w.fade.high),w.fade=null)},ot=({values:w,w:R,h:E})=>{const A=b();return e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.R16F,R,E,0,e.RED,e.FLOAT,w),A},gt=(w,R,E)=>{const A=z[E],{width:F,height:D}=w.canvas,U=Math.max(0,Math.floor(Math.log2(Math.max(R,1)/1.9))),J=Math.max(0,U-1),Q=Math.ceil(F/2**U),Z=w[E]??(w[E]=p(e.MIRRORED_REPEAT));g(A,Q,Math.ceil(D/2**J)),g(Z,Q,Math.ceil(D/2**U));const nt=(mt,at,vt,pt)=>{x(a,{uSize:[1,1],uSigma:R/2**J,uAxis:vt,uLod:pt}),O(a,"uSource",0,mt),L(at.frame,0,0,at.w,at.h)};nt(w.sharp,A,[1,0],J),nt(A.texture,Z,[0,1],0)},Mt=new Float32Array(ft*4),St=new Float32Array(ft*4),kt=new Float32Array(ft*4),Dt=new Float32Array(ft*4),Gt=new Float32Array(ft*4),zt=new Float32Array(ft*4),Wt=new Float32Array(ft*4),ne=new Float32Array(ft*4),Nt=new Float32Array(ft*4),se=new Float32Array(ft*4),Xt=new Float32Array(Xe*4),ut={x:0,y:0,row:0,wide:0,jobs:[]},Zt=Ot().getContext("2d"),Et=()=>{const{jobs:w}=ut;let R=t;if(w.length>1){R=Zt.canvas,Rt(R,t.width,t.height);const E=ut.y+ut.row;Zt.globalCompositeOperation="copy";const{wide:A}=ut;Zt.drawImage(t,0,0,A,E,0,0,A,E)}for(const{sheet:E,x:A,y:F,w:D,h:U,at:J}of w){const{canvas:Q,ctx:Z}=E,nt=E.view;if(E.drawn++,J){Z.clearRect(J.x,J.y,D,U),Z.drawImage(R,A,F,D,U,J.x,J.y,D,U);continue}Rt(Q,D,U)||Z.clearRect(0,0,D,U),Z.drawImage(R,A,F,D,U,0,0,D,U),Object.assign(Q.style,{width:`${nt.w}px`,height:`${nt.h}px`,transform:`translate(${nt.x}px,${nt.y}px)`})}Object.assign(ut,{x:0,y:0,row:0,wide:0,jobs:[]})},y={canvas:null,sharp:null,half:null,soft:null,fill:null},P=(w,{matrix:R,shift:E,alpha:A},F)=>{const{width:D,height:U}=w;return Et(),Rt(t,Math.max(t.width,D),Math.max(t.height,U)),y.canvas=w,X(y,w),F>.2&&gt(y,F,"soft"),x(i,{uSize:[1,1],uTone:R,uShift:E,uAlpha:A}),O(i,"uSource",0,F>.2?y.soft.texture:y.sharp),L(null,0,t.height-U,D,U),y.canvas=null,t},T=w=>{const R=D=>Math.ceil(D/64)*64,E=D=>{let[U,J,Q]=[0,0,0];for(const[Z,nt]of w)U+Z>D&&([U,J,Q]=[0,J+Q,0]),U+=Z,Q=Math.max(Q,nt);return J+Q},A=R(Math.max(0,...w.map(([D])=>D)));if(A<=t.width&&E(t.width)<=t.height)return;let F=[Math.max(A,t.width),1/0];for(let D=A;D<=4096;D+=64){const U=R(E(D));U<=4096&&D*U<F[0]*F[1]&&(F=[D,U])}F[1]<1/0&&Rt(t,...F)},B=w=>ut.jobs.some(({sheet:R})=>w.some(E=>E===R||Be(E).includes(R))),k=(w,R,E,A=null)=>{if(ut.x+R>t.width&&Object.assign(ut,{x:0,y:ut.y+ut.row,row:0}),R>t.width||ut.y+E>t.height){const D=ut.jobs.length>0,U=D?Math.min(4096,ut.y+E):0;Et();const J=Q=>Math.ceil(Q/64)*64;Rt(t,Math.max(t.width,J(R),D?2048:0),Math.max(t.height,J(E),J(U)))}const F={sheet:w,x:ut.x,y:ut.y,w:R,h:E,at:A};return ut.jobs.push(F),ut.x+=R,ut.wide=Math.max(ut.wide,ut.x),ut.row=Math.max(ut.row,E),F},S=({canvas:w,view:R},E,A,F)=>{const{x:D,y:U,w:J,h:Q}=R;if(!E||w.width!==A||w.height!==F)return null;const[Z,nt]=[A/J,F/Q],mt=Math.max(0,Math.floor((E.x-D)*Z)),at=Math.max(0,Math.floor((E.y-U)*nt)),vt=Math.min(A,Math.ceil((E.x+E.w-D)*Z))-mt,pt=Math.min(F,Math.ceil((E.y+E.h-U)*nt))-at;if(vt<1||pt<1||vt*pt>A*F*.8)return null;const Ct={x:D+mt/Z,y:U+at/nt,w:vt/Z,h:pt/nt};return{at:{x:mt,y:at},wide:vt,tall:pt,near:Ct}},$=(w,R,E)=>{const{look:A,plate:F,map:D,outline:U,light:J,haze:Q}=w,Z=Pe(w),{area:nt}=F,{m:mt}=D,at=Z.length?[w.view.w,w.view.h].map(dt=>Math.max(1,Math.round(dt*R))):[1,1],vt=S(w,E,at[0],at[1]),{wide:pt,tall:Ct,near:bt}=vt||{wide:at[0],tall:at[1],near:w.view},It=Be(w).length?w.print??(w.print=p()):null;if(It&&g(It,pt,Ct),!Z.length){e.bindFramebuffer(e.FRAMEBUFFER,It?.frame||null),It&&e.clear(e.COLOR_BUFFER_BIT),Rt(w.canvas,1,1),w.printed={...bt};return}const{x:_t,y:ae}=k(w,pt,Ct,vt?.at);Z.forEach((dt,jt)=>{const{coat:wt,press:re,pull:fe}=dt,{veil:de,shade:io,solid:co}=wt,_e=dt.x-bt.x,je=dt.y-bt.y,{own:he,flex:Jt}=dt,Se=po(Jt),[Yt,lo]=[he[0]*fe.x+he[2]*fe.y,he[1]*fe.x+he[3]*fe.y];Mt.set([_e+Yt,je+lo,dt.w/2,dt.h/2],jt*4),St.set(oe(Jt),jt*4),kt.set([wt.r,wt.g,wt.b,wt.a],jt*4),Dt.set([wt.deepR,wt.deepG,wt.deepB,wt.even],jt*4),[Gt,zt].forEach((Ss,ks)=>{const ze=re.spots[ks],jo=ze&&[ze.x.value-dt.w/2,ze.y.value-dt.h/2,ze.size.value/2];Ss.set(jo?[...jo,ze.lamp.value*.393]:[0,0,1,0],jt*4)});const me=pr(dt);se.set([re.wash.value,me/2,me<dt.w?1+6*(1-re.wash.value):0,0],jt*4);const Oe=U?U.thick*dt.w*2:Math.min(dt.w,dt.h),ke=Math.max(.5,Math.min(A.depth,Oe*(U?.5:tt(.36,.25,de)))),uo=A.refraction*Math.min(Oe*tt(.65,.5,de),A.depth*3);Nt.set([dt.radius,dt.presence,ke*Se,uo*Se],jt*4),Wt.set([de,io,Oe,co],jt*4)}),x(l,{uSize:[bt.w,bt.h],uScale:R,uLive:F.sharp?1:0,uPlateRect:nt?[nt.x,nt.y,nt.w,nt.h]:[0,0,1,1],uPageOrigin:[D.x+mt[0]*bt.x+mt[2]*bt.y,D.y+mt[1]*bt.x+mt[3]*bt.y],uShapeRect:U?[U.x,U.y,1,0]:[1,1,0,0],uBox:Mt,uFlex:St,uTint:kt,uDeep:Dt,uTouch:Gt,uEcho:zt,uLamp:se,uForm:Nt,uMood:Wt,uMerge:Z.length>1?A.merge:0,uDensity:F.scale,uZoom:A.zoom,uDispersion:A.dispersion,uHaze:Q,uFrost:[Math.min(A.frost/10,1),Math.max(A.frost-10,0)],uSaturation:A.saturation,uBrightness:A.brightness,uShine:A.shine,uShadow:A.shadow,uLight:[Math.cos(J.value),Math.sin(J.value)]}),e.uniformMatrix2fv(l.slots.get("uPage")||null,!1,mt),e.uniform1i(l.slots.get("uCount")||null,Z.length),O(l,"uPlate",0,F.sharp),O(l,"uFrosted",1,F.soft?.texture),O(l,"uHalf",2,F.half?.texture),O(l,"uFill",3,F.fill?.texture),O(l,"uShape",4,U?.texture);const Lt=t.height-ae-Ct;L(null,_t,Lt,pt,Ct),It&&(e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.frame),e.blitFramebuffer(_t,Lt,_t+pt,Lt+Ct,0,0,pt,Ct,e.COLOR_BUFFER_BIT,e.NEAREST),w.printed={...bt})},G=(w,R,E,A)=>{const{look:F,plate:D,map:U,light:J}=w,{body:Q,copy:Z,full:nt}=E,mt=K(Q.rest),at=Math.max(1-Q.rest,0),vt=tt(Math.PI/2,-Math.PI/12,K(at)),{w:pt,h:Ct,pull:bt,bend:It,own:_t,coat:ae}=R,{tint:Lt,filled:dt,vibrant:jt}=E.settings(),wt=E.view,re=D.area||wt,fe=Math.max(1,Math.round(wt.w*A)),de=Math.max(1,Math.round(wt.h*A)),{x:io,y:co}=k(E,fe,de),_e=Q.x-pt/2,je=ue(It,[Q.sx,0,0,Q.sy]),he=ue(_t,je),Jt={x:It[0]*_e+bt.x,y:It[1]*_e+bt.y},{control:Se}=E.settings(),Yt=Se==="slider"||Se==="switch",lo=Yt&&!dt,me=Ne(Lt==="auto"?"#ffffff":Lt),{m:Oe}=U;Z.items.forEach((ke,uo)=>Xt.set([ke.x,ke.y,ke.w,ke.h],uo*4)),x(f,{uSize:[wt.w,wt.h],uScale:A,uLive:D.sharp?1:0,uOrigin:[wt.x,wt.y],uPlateRect:[re.x,re.y,re.w,re.h],uPageOrigin:[U.x,U.y],uPrintRect:Object.values(w.printed),uInkRect:Z.area?Object.values(Z.area):[0,0,.001,.001],uHalf:[Q.w/2,Q.h/2],uCenter:[pt/2+Jt.x,Ct/2+Jt.y],uBack:oe(je),uHome:[R.x+_t[0]*Jt.x+_t[2]*Jt.y,R.y+_t[1]*Jt.x+_t[3]*Jt.y],uTurn:he,uGrid:[Q.x,Ct/2,Q.sx,Q.sy],uItems:Xt,uWarp:[Q.out,36,Q.face,Q.magnify],uBody:[nt*(Yt?.3:.15)*F.refraction*at,Math.max(nt*(Yt?.18:.1)*at,.01),Yt?0:nt/19*at,at],uReach:[Yt?0:nt*.2*at,Math.max(nt*.16*at,.01),nt*.16,dt?1:0],uSlant:[Math.cos(vt),Math.sin(vt)],uShell:[Yt?tt(.15,.4,ae.shade):.1,Yt?.1*at:0,lo?1:0,ae.shade],uPill:[me.r,me.g,me.b,me.a],uRest:[mt,Lt==="auto"&&!Yt?1:0,2.2,jt?1:0],uDrop:Se==="slider"?[.14*mt,5,1,0]:[0,1,0,0],uInkRow:dt?.5:1,uFine:A*po(he),uShine:F.shine,uRim:[K(2/v.dpr,2/3,1),.7*K(v.dpr-2,0,1)],uLight:[Math.cos(J.value),Math.sin(J.value)]}),e.uniformMatrix2fv(f.slots.get("uPage")||null,!1,Oe),e.uniform1i(f.slots.get("uCount")||null,Z.items.length),O(f,"uPlate",0,D.sharp),O(f,"uPrint",1,w.print.texture),O(f,"uInk",2,Z.texture),L(null,io,t.height-co-de,fe,de)},q=w=>{w.texture??(w.texture=b()),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,w.texture),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,w.canvas)},j=(w,R)=>{const E=w.area;let A=1;R.forEach(({x:D,y:U,w:J,h:Q},Z)=>{ne.set([(D-E.x)/E.w,(U-E.y)/E.h,J/E.w,Q/E.h],Z*4),A=Math.max(A,J,Q)}),g(_,ft,1),x(r,{uSize:[1,1],uSpot:ne,uLod:Math.max(0,Math.log2(A*w.scale/5))}),O(r,"uPlate",0,w.sharp),L(_.frame,0,0,ft,1),e.bindBuffer(e.PIXEL_PACK_BUFFER,V),e.bufferData(e.PIXEL_PACK_BUFFER,ft*4,e.STREAM_READ),e.readPixels(0,0,ft,1,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);const F=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),()=>{if(e.getSyncParameter(F,e.SYNC_STATUS)!==e.SIGNALED)return null;const D=new Uint8Array(ft*4);return e.deleteSync(F),e.bindBuffer(e.PIXEL_PACK_BUFFER,V),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,D),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),D}},et=({kept:w,fresh:R},E)=>{Et(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,N),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,E),x(c,{}),O(c,"uSource",0,N),L(null,0,0,1,1);const A=(F,D)=>{F.globalCompositeOperation=D,F.imageSmoothingEnabled=!1,F.drawImage(t,0,t.height-1,1,1,0,0,F.canvas.width,F.canvas.height)};A(w,"destination-out"),A(R,"destination-in"),w.globalCompositeOperation="source-over",w.drawImage(R.canvas,0,0)},st=w=>{Y(w),w.canvas?.remove(),e.deleteTexture(w.sharp),[w.half,w.soft,w.fill].forEach(rt),Object.assign(w,{sharp:null,half:null,soft:null,fill:null,canvas:null,list:null})},rt=w=>{w&&(e.deleteTexture(w.texture),e.deleteFramebuffer(w.frame))};return{canvas:t,gl:e,ready:m,upload:X,uploadEnd:I,uploadShape:ot,blend:W,endFade:Y,soften:gt,tone:P,draw:$,drawLens:G,stamp:q,flush:Et,plan:T,isWaiting:B,sample:j,develop:et,release:st,discard:rt}},Ut=1/60,On=["x","y"],ve=(t,e,[o,s],n)=>{const a=2*Math.PI/o,r=t.value-e,c=Math.exp(-a*s*n);if(t.target=e,s>=1){const h=t.speed+a*r,m=c*(r+h*n);t.value=e+m,t.speed=c*h-a*m;return}const i=a*Math.sqrt(1-s*s),u=(t.speed+s*a*r)/i,l=Math.cos(i*n),f=Math.sin(i*n),d=c*(r*l+u*f);t.value=e+d,t.speed=c*i*(u*l-r*f)-s*a*d},Te=(t,e)=>Object.assign(t,{value:e,target:e,speed:0}),Ee=(t,[e,o],s)=>{Math.hypot(t.value-t.target,o*t.speed*e/Math.PI)<s&&Te(t,t.target)},Ia=({value:t,target:e,speed:o})=>t===e&&!o,Fa=t=>1-.7**(t/Ut),Ba=(t,e,o,s)=>{let n=e;for(;n>1e-6;){const a=Math.max(Ut-t,0),r=a<n+Ut*.2,c=r?Math.min(a,n):n;if(o(c),t+=c,n-=c,!r)break;s(t),t=0}return t},no=(t,e)=>{const o=Math.max(t,e,1),s=Math.max(Math.min(t,e),1),n=o>=120,a=n?K((s-44)/116):0,r=n?K((o-44)/116):0,c=[tt(.262,.314,r),.625],i=[tt(.4,.36,r),tt(.375,.6,r)];return{hold:c,free:i,swell:tt(16,4,a)/o,give:n?tt(6e3,24e3,a):2e3,wash:1-a,lamp:n?tt(.3,.2,a):1,size:Math.min(s*1.5,160)}},zn=(t=0,e=0,o=0)=>({held:!1,roams:!1,from:{x:t,y:e},at:{x:t,y:e},moved:0,lamp:Ht(),size:Ht(o),x:Ht(t),y:Ht(e)}),we=(t=0)=>({at:t,speed:0,slow:0,pace:0,surge:0}),Da=()=>({since:0,size:null,trip:{x:0,y:0},sx:Ht(1),sy:Ht(1),x:Ht(),y:Ht(),flows:[we(),we()],wash:Ht(),spots:[zn()]}),Cn=({spots:t,x:e,y:o,sx:s,sy:n,trip:a})=>t[0].held?{x:e.value*s.value+a.x,y:o.value*n.value+a.y}:{...a},Na=(t,e,o,s,n)=>{const a=zn(K(e,0,s),K(o,0,n),no(s,n).size),r=t.spots.find(({lamp:i})=>i.value>0);r&&(r.held=!1),Object.assign(a,{held:!0,from:{x:e,y:o},at:{x:e,y:o}}),t.spots=r?[a,r]:[a],t.size={w:s,h:n},t.since=0;const c=Cn(t);t.flows=[we(c.x),we(c.y)]},_a=({spots:[t]},e,o)=>{const{from:s,at:n}=t;Math.abs(e-n.x)+Math.abs(o-n.y)<.01||(t.at={x:e,y:o},t.moved=Math.max(t.moved,1e-6),t.roams||(t.roams=Math.hypot(e-s.x,o-s.y)>50))},ja=t=>{t.spots[0].held=!1,t.since=0,t.flows=[we(t.trip.x),we(t.trip.y)]},Qo=(t,e,o,s)=>{const n=K(e,0,o)-K(t,0,o),a=Math.max(0,Math.abs(e-t)-.75*Math.abs(n));return Math.sign(e-t)*Math.min(32/o,a/s)},$a=(t,e,o)=>{const s=Fa(o),n=Math.abs(t.pace);t.slow=tt(t.slow,t.speed,s),t.pace=tt(t.pace,t.slow,s),t.surge=tt(t.surge,(Math.abs(t.pace)-n)/o,s),t.speed=(e-t.at)/o,t.at=e,Math.max(Math.abs(t.speed),Math.abs(t.slow),Math.abs(t.pace))<.05&&Math.abs(t.surge)<.1&&Object.assign(t,we(e))},Zo=(t,e,o,s)=>{const{flows:n,spots:a,sx:r,sy:c,x:i,y:u}=t,[{held:l,from:f,at:d}]=a,{swell:h,give:m}=no(e,o),[x,b]=l?[Qo(f.x,d.x,e,m),Qo(f.y,d.y,o,m)]:[0,0],p=Math.abs(x)-Math.abs(b),[g,M]=n.map(({surge:V})=>K(V*1e-5,-.25,.25)),[z,_]=[Math.min(1,100/e),Math.min(1,100/o)],N=l?h:0;r.target=1+s*(N+p+(g-M)*z),c.target=1+s*(N-p-(g-M)*_),i.target=s*e*(x-g*z*Math.sign(n[0].pace)/2),u.target=s*o*(b-M*_*Math.sign(n[1].pace)/2)},Ua=({size:t,spots:e},o)=>!e[0].held&&t!==null&&Math.abs(o-t.w)>t.w*.005,qa=(t,e,o,s,n)=>{const{held:a,roams:r,at:c,lamp:i,size:u}=t,l=no(e,o);t.moved&&(t.moved+=s);const f=2*Math.PI*t.moved,d=[tt(.0015,.15,(1+f)*Math.exp(-f)),1],h=a?l.lamp*(r?.5:1):0;return ve(i,h,[a&&!r?.1:n,1],s),ve(u,l.size*(a?r?2:1:4),[.5,1],s),ve(t.x,K(c.x,0,e),d,s),ve(t.y,K(c.y,0,o),d,s),()=>{Ee(i,[.5,1],.01),Ee(u,[.5,1],l.size*(a?.005:.001)),Ee(t.x,d,.645),Ee(t.y,d,.645)}},Ha=(t,e,o,s,n)=>{const{sx:a,sy:r,x:c,y:i,wash:u,flows:l}=t,f=no(e,o),{held:d}=t.spots[0],[h,m]=Ua(t,e)?[[.3,.8],.18]:[f.free,.5],x=d?f.hold:h,b=[d?.1:m,1];let p=[];Zo(t,e,o,s);const g=Math.min(n,.25);t.since=Ba(t.since,g,O=>{for(const L of[a,r,c,i])ve(L,L.target,x,O);ve(u,d?f.wash:0,b,O),p=t.spots.map(L=>qa(L,e,o,O,m))},O=>{for(const X of[a,r,c,i])Ee(X,x,.001);Ee(u,b,.01),p.forEach(X=>X());const L=Cn(t);On.forEach((X,I)=>$a(l[I],L[X],O)),Zo(t,e,o,s)}),t.spots=t.spots.filter(({lamp:O},L)=>!L||O.value>0);const[{lamp:M,size:z,x:_,y:N}]=t.spots,V=M.value>0||d?[M,z,_,N]:[];return l.some(({speed:O,slow:L,pace:X,surge:I})=>O||L||X||I)||t.spots.length>1||![a,r,c,i,u,...V].every(Ia)},v={stage:null,sheets:new Map,pages:new Map,probe:null,desk:null,pointer:null,frame:0,turn:0,time:0,awake:0,dpr:1,running:!1,failed:!1,calm:!1,solid:!1,stark:!1,beforePaint:null,stop:null,retire:void 0,resting:!1,spent:0,pace:{gaps:[],level:0,start:0,hold:0,retry:0,wait:1500,stuck:0,rising:!1},steady:!1,due:0,turns:new Map},ht=(t=260)=>{const e=performance.now();v.awake=Math.max(v.awake,e+t),!(v.frame||!v.sheets.size)&&(e-v.time>100&&(v.time=e-16),v.frame=requestAnimationFrame(Fo))},Jo=new Map;let Vt=null;const Ne=t=>{const e=Jo.get(t);if(e)return e;Vt??(Vt=Ot().getContext("2d",{willReadFrequently:!0})),Vt.fillStyle="#ffffff",Vt.fillStyle=t;const o=/^#(..)(..)(..)$|^rgba\((.+)\)$/.exec(Vt.fillStyle);let s=o?.[4]?.split(",").map(Number)??o?.slice(1,4).map(u=>parseInt(u,16));if(!s){Vt.clearRect(0,0,1,1),Vt.fillRect(0,0,1,1);const[u,l,f,d]=Vt.getImageData(0,0,1,1).data;s=[u,l,f,d/255]}const[n,a,r,c=1]=s,i={r:n/255,g:a/255,b:r/255,a:c};return Jo.set(t,i),i},Ln=({r:t,g:e,b:o})=>.2126*t**2.2+.7152*e**2.2+.0722*o**2.2,so=t=>t.parentElement||t.getRootNode().host||null,In=({host:t})=>Ln(Ne(getComputedStyle(so(t)||t).color))>.4,Fn=t=>t.ink&&t.settings().adaptive?t.ink==="light":In(t),Bn=t=>{const{tint:e,tintOpacity:o}=t.settings(),s=v.stark?.96:v.solid?.88:0,n=e==="auto"||s>0&&o<.3,a=Fn(t),r=Ne(n?a?"#1a1a1b":"#ffffff":e);return{auto:n,dim:a,color:r,cover:Math.max(o,s)*r.a}},Pe=({bodies:t})=>t.filter(({settings:e})=>!e().bare),Dn=t=>K((t-64)/96),Ga=({r:t,g:e,b:o},s)=>{const n=[t,e,o],a=Math.max(t,e,o),r=Math.min(t,e,o),c=(a+r)/2;if(a-r<.004){const p=c*1.1875-.25;return{deepR:p,deepG:p,deepB:p,r:p+.3125,g:p+.3125,b:p+.3125,even:1}}const i=c*(s?1.0877:.6),u=(s?.955:1.2)*(1-Math.abs(2*i-1))/(1-Math.abs(2*c-1)),l=n.map(p=>K(i+(p-c)*u,0,s?1.2:1)),[f,d,h]=n.map((p,g)=>tt(p,l[g],s?-.286:1.1765)),[m,x,b]=n.map((p,g)=>tt(p,l[g],s?1.597:0));return{deepR:f,deepG:d,deepB:h,r:m,g:x,b,even:0}},Wa=t=>{const{auto:e,dim:o,color:s,cover:n}=Bn(t);return{...t.coat,...!e&&Ga(s,o),a:e?0:n,veil:K(n/.7),shade:o?1:0,solid:e?K((n-.7)/.3):0}},Nn=t=>t.hasAttribute("data-glass")||t.childElementCount>0&&[...t.children].every(Nn),Ce=({map:t,body:e})=>{if(!e)return{x:0,y:0,w:0,h:0};const{m:o}=t,s=e.x+e.w/2,n=e.y+e.h/2,a=Math.abs(o[0])*e.w+Math.abs(o[2])*e.h,r=Math.abs(o[1])*e.w+Math.abs(o[3])*e.h;return{x:t.x+o[0]*s+o[2]*n-a/2,y:t.y+o[1]*s+o[3]*n-r/2,w:a,h:r}},Oo=({root:t,sheets:e},o)=>{const s=[...e];if(s.some(({plate:f})=>f.list?.some(d=>o.contains(d.node))))return!0;if(Nn(o))return!1;const n=s.filter(f=>f.visible&&f.body&&!f.host.contains(o));if(!n.length)return!1;const{left:a,top:r,width:c,height:i}=o.getBoundingClientRect(),u=t.getBoundingClientRect(),l={x:a-u.left,y:r-u.top,w:c,h:i};return!c||n.some(f=>Le(l,Pt(Ce(f),70)))},Qe=({reaches:t},e)=>{for(const o of e)for(const s of t.keys())(o.contains(s)||s.contains(o))&&t.delete(s)},Xa=({type:t,attributeName:e,addedNodes:o,removedNodes:s})=>t==="attributes"?/^(style|aria-value)/.test(e):t==="characterData"||[...o,...s].every(n=>n instanceof Text),_n=(t,e=()=>!0,o=!1)=>{var s;for(const{pieces:n}of t)for(const a of n)if(!(!a.lenses.size||!e(a)))for(const r of a.lenses)r.stale=!0,(s=r.copy).due||(s.due=o)},jn=(t=!1)=>{t&&xo.clear();for(const e of v.pages.values())e.shifted=!0,e.bald.clear(),t&&le(e,[e.root]);_n(v.sheets.values(),void 0,t),ht()},le=(t,e,{hover:o=!1,light:s=!1}={})=>{const n=new Set;for(const r of e){const c=r instanceof Element?r:r instanceof Node?r.parentElement:null;c&&!oo(c)&&n.add(c)}if(!n.size)return;const a=[...n];if(_n(t.sheets,({host:r})=>a.some(c=>c!==r&&c.contains(r))),n.size>60)t.shifted=!0,t.bald.clear();else if(o||s)Qe(t,n);else{const r=new Set([...n].map(c=>c.parentElement||c));Qe(t,r);for(const c of r)for(const i of t.bald)c.contains(i)&&t.bald.delete(i)}if(n.size>60)t.touched.add(t.root);else for(const r of n)Oo(t,r)?t.touched.add(r):t.doubt=!0;t.stale||(t.stale=t.touched.size>0),ht()},$n=({root:t})=>t.getAnimations?.({subtree:!0})||[],Un=t=>$n(t).flatMap(({playState:e,effect:o,timeline:s})=>{const n=o instanceof KeyframeEffect?o.target:null;return e==="running"&&n&&s===document.timeline?[n]:[]}),Ya=t=>{const e=v.pages.get(t);if(e)return e;const o={root:t,reaches:new Map,bald:new Set,shifted:!0,linked:!1,sheets:new Set,order:[],entries:[],marks:new Map,pinned:!1,backing:"#ffffff",scanned:[],touched:new Set([t]),changed:new Set,movers:new Set,version:0,stale:!0,doubt:!1,moving:!0,next:0,seen:0,close:()=>{i.disconnect(),u.disconnect(),c.forEach(([l,f])=>t.removeEventListener(l,f,!0)),v.pages.delete(t)}},s=()=>le(o,[t]),n=l=>le(o,[l.target]),a=()=>{o.shifted=!0,o.moving=!0,ht()},r=({target:l,relatedTarget:f})=>{const d=f,h=l,m=(x,b)=>{let p=x;for(;p!==t&&p.parentElement&&!p.parentElement.contains(b);)p=p.parentElement;return p};h.contains(d)||le(o,[m(h,d),d&&t.contains(d)?m(d,h):null],{hover:!0})},c=[...["transitionrun","animationstart"].map(l=>[l,a]),...["load","loadeddata","play","pause","seeked","input","focusin","focusout","toggle","fullscreenchange"].map(l=>[l,n]),["pointerover",r]];c.forEach(([l,f])=>t.addEventListener(l,f,{capture:!0,passive:!0}));const i=new MutationObserver(l=>le(o,new Set(l.map(f=>f.target)),{light:l.every(Xa)}));i.observe(t,{subtree:!0,childList:!0,characterData:!0,attributes:!0});const u=new ResizeObserver(s);return u.observe(t),v.pages.set(t,o),o},Ka=({host:t},{root:e})=>{const o=e.getBoundingClientRect();let s=null,{position:n}=getComputedStyle(t);for(let a=t.parentElement;a&&a!==e&&a!==document.body&&n!=="fixed";a=a.parentElement){const r=getComputedStyle(a),c=r.position!=="static";if(n==="absolute"&&!c||(n=r.position,r.overflowX==="visible"||r.overflowY==="visible"))continue;const{left:i,top:u,width:l,height:f}=a.getBoundingClientRect(),d={x:i-o.left,y:u-o.top,w:l,h:f};s=s?ee(s,d):d}return s},Va=(t,e,o)=>{const s=Ka(t,e),n=Pt(o,200);return s?Re(Pt(o,30),ee(n,s)):n},qn=()=>v.turn%ko[v.pace.level]>0,Qa=(t,e)=>{const{root:o}=t,s=[...t.sheets].filter(i=>i.visible&&i.body);if(!s.length)return;if(t.moving){const i=new Set(Un(t)),u=l=>l.matches("[data-glass]")||l.querySelector("[data-glass]");t.moving=!1;for(const l of new Set([...i,...t.movers])){const f=Oo(t,l);f&&t.touched.add(l),t.moving||(t.moving=i.has(l)&&!!(f||u(l)))}Qe(t,i),t.movers=i,t.stale||(t.stale=t.touched.size>0),t.moving&&ht()}const n=s.map(i=>ee(Pt(Ce(i),60),i.root));if(n.every(i=>t.scanned.some(u=>Ie(u,i)))){if(!t.stale&&!(t.doubt&&e>t.seen+400))return;if(e<t.next||qn()){ht();return}}const a=performance.now(),r=new Map(s.map((i,u)=>[i,Va(i,t,n[u])]));if((t.shifted||t.linked)&&t.reaches.clear(),t.shifted=!1,Object.assign(t,An(t,r,v.sheets),{scanned:[...r.values()],backing:Ta(o),changed:t.touched,touched:new Set,version:t.version+1,stale:!1,doubt:!1,moving:!0,seen:e}),t.version%50===0)for(const i of[t.reaches,t.bald])for(const u of i.keys())u.isConnected||i.delete(u);t.linked=$n(t).some(({timeline:i})=>i!==document.timeline),t.pinned||(t.pinned=t.linked),t.next=e+(performance.now()-a)*4;const c=i=>t.marks.get(i)??t.entries.length;t.order=[...t.sheets].sort((i,u)=>c(i)-c(u))},Fe=t=>{if(!t)return ct;const e=v.turns.get(t);if(e)return e;const o=En(t)?ct:Fe(so(t)),s=vo(getComputedStyle(t)),n=s?ue(o,s):o;return v.turns.set(t,n),n},zo=t=>{const{left:e,top:o,width:s,height:n}=t.getBoundingClientRect(),a=Fe(t),r=a.every((i,u)=>Math.abs(i-ct[u])<1e-5),c=t.clientLeft;return{x:e+s/2,y:o+n/2,w:Math.max(0,(r?s:t.offsetWidth)-c*2),h:Math.max(0,(r?n:t.offsetHeight)-t.clientTop*2),m:r?ct:a,edge:c}},Za=(t,e,o)=>{const{spot:s,seen:n}=t,a=c=>{if(!n||o<.001)return 0;const i=(s[c]-n[c])/o,u=i-e[c]/o;return Math.abs(i)<Math.abs(u)?i:u},r={x:a("x"),y:a("y")};return t.seen={...s},r},Hn=({spot:t,turn:e,w:o,h:s},{x:n,y:a})=>{const r=oe(e),[c,i]=[n-t.x,a-t.y];return[r[0]*c+r[2]*i+o/2,r[1]*c+r[3]*i+s/2]},Ja=(t,e,o,s)=>{const{w:n,h:a,press:r}=t,c=v.calm||e.bare?0:e.elasticity,i=Za(t,o,s);r.trip={x:r.trip.x+i.x*s,y:r.trip.y+i.y*s},t.held&&_a(r,...Hn(t,t.held));const u=Ha(r,n,a,c,s),[l,f]=[r.sx.value,r.sy.value],d={x:r.x.value*l,y:r.y.value*f},h=Math.max(Math.abs(l-1),Math.abs(f-1))<.001&&Math.hypot(d.x,d.y)<.05;t.bend=h?ct:[l,0,0,f],t.pull=h?{x:0,y:0}:d;const{x:m,y:x}=t.pull,b=h?"":`matrix(${l.toFixed(6)},0,0,${f.toFixed(6)},${m.toFixed(4)},${x.toFixed(4)})`;b!==t.css&&Object.assign(t.content.style,{transform:b,willChange:b&&"transform"});const p=Math.round(r.wash.value*(1-t.coat.shade)*100)/100;return p!==t.glow&&t.content.style.setProperty("--glass-press",`${p}`),Object.assign(t,{css:b,glow:p}),t.flex=h?t.own:ue(t.own,t.bend),u},tr=(t,e,o)=>{if(t.presence===1)return!1;e&&(t.age+=o);const s=K((t.age-t.delay)/.8);return t.presence=1-(1-s)**3,t.content.style.opacity=s===1?"":K(s*1.9-.35).toFixed(3),!0},er=(t,{x:e,y:o,w:s,h:n,m:a})=>{const{root:r}=t.page,{left:c,top:i,width:u,height:l}=r.getBoundingClientRect(),f=r===document.documentElement,d=t.corner?{x:c-t.corner.x,y:i-t.corner.y}:{x:0,y:0};return t.root={x:0,y:0,w:f?Math.max(u,r.scrollWidth):u,h:f?Math.max(l,r.scrollHeight):l},t.corner={x:c,y:i},t.map={m:a,x:e-(a[0]*s+a[2]*n)/2-c,y:o-(a[1]*s+a[3]*n)/2-i},t.gain=po(a),d},Gn=(t,e)=>{const s=e?ts(e,t):{background:"",boxShadow:"",backdropFilter:"",webkitBackdropFilter:""},n=e?JSON.stringify(s):"";t.plain!==n&&(t.plain=n,t.content.style.opacity="",Object.assign(t.host.style,s))},or=(t,e,o,s)=>{const n=oe(e.m);let a=!1,[r,c,i,u]=[1/0,1/0,-1/0,-1/0];t.bodies=[];for(const l of t.pieces){const f=l.host===t.host?e:zo(l.host),{w:d,h}=f,m=t.bodies.length===ft;if((m||l.plain)&&Gn(l,m&&!l.settings().bare?t.look:null),!d||!h||m)continue;t.bodies.push(l);const x=l.settings(),b=f.x-e.x,p=f.y-e.y;l.x=n[0]*b+n[2]*p+e.w/2,l.y=n[1]*b+n[3]*p+e.h/2,l.w=d,l.h=h,l.spot={x:f.x,y:f.y},l.turn=f.m,l.own=f===e?ct:ue(n,f.m),l.radius=K(x.borderRadius-f.edge,0,Math.min(d,h)/2),a=ln(l.coat,Wa(l),s)||a,a=Ja(l,x,o,s)||a;for(const N of l.lenses)a=ws(l,N,s)||a;a=tr(l,t.shown,s)||a;const{flex:g,pull:M}=l,z=(Math.abs(g[0])*d+Math.abs(g[2])*h)/2,_=(Math.abs(g[1])*d+Math.abs(g[3])*h)/2;r=Math.min(r,l.x+M.x-z),c=Math.min(c,l.y+M.y-_),i=Math.max(i,l.x+M.x+z),u=Math.max(u,l.y+M.y+_)}return t.body=t.bodies.length?{x:r,y:c,w:i-r,h:u-c}:null,a},Wn=({shadow:t},e)=>t>.5?tt(44,64,e):t>0?tt(17,54,e):3,nr=(t,e)=>{const{look:o,map:s,corner:n,bulk:a}=t,r=Pt(e,Wn(o,a)),c=t.frame;if(!c||!Ie(c,r)||c.w>r.w+90||c.h>r.h+90){const{x:h,y:m,w:x,h:b}=Pt(r,c?16:2);t.frame={x:Math.floor(h),y:Math.floor(m),w:Math.ceil(x)+1,h:Math.ceil(b)+1}}const{x:i,y:u,w:l,h:f}=t.frame,d=h=>s.m===ct?(Math.round(h*v.dpr)-h*v.dpr)/v.dpr:0;t.view={x:i+d(s.x+n.x+i),y:u+d(s.y+n.y+u),w:l,h:f}},Xn=({lightAngle:t})=>(t-90)*Math.PI/180,sr=(t,e,o,s)=>{const{light:n,gain:a}=t,r=Xn(e);let c=0;if(e.followPointer&&v.pointer&&!v.calm){const i=v.pointer.x-o.x,u=v.pointer.y-o.y,l=Math.max(0,Math.abs(i)-o.w*a/2),f=Math.max(0,Math.abs(u)-o.h*a/2),d=K(1-Math.hypot(l,f)/260)*K(Math.hypot(i,u)/60),h=Math.atan2(u,i)-r;c=K(Math.atan2(Math.sin(h),Math.cos(h))*.7,-1.3,1.3)*d*d*(3-2*d)}return n.target=r+c,As(n,40,11,s)},ar=t=>{const{outline:e,look:o}=t,s=Math.min(o.frost/10,1);t.bulk=0,t.haze=0;for(const{w:n,h:a,coat:r}of Pe(t)){const c=Dn(e?e.thick*n*2:Math.min(n,a));t.bulk=Math.max(t.bulk,c),t.haze=Math.max(t.haze,tt(1.43,7.6*c,r.veil)*s)}t.haze=Math.round(Math.hypot(t.haze,Math.max(o.frost-10,0))*8)/8},rr=(t,e)=>{const o=t.material(),s=v.solid?Math.max(o.frost,14):o.frost,n=zo(t.host),a=er(t,n);t.look.merge=o.merge;let r=ln(t.look,{...o,frost:s},e);return r=or(t,n,a,e)||r,t.body?(ar(t),nr(t,t.body),sr(t,o,n,e)||r):r},Yn=t=>{v.stage?.release(t.plate),v.stage?.discard(t.print),Object.assign(t,{print:null,printed:null}),v.probe?.sheet===t&&(v.probe=null),t.panes.splice(0).forEach(e=>e.remove())},Co=t=>{Yn(t),Rt(t.canvas,1,1),Object.assign(t,{sign:[],frame:null})},Lo=({changed:t},e,o,s)=>e?.length===o.length&&o.every(({node:n,box:a,state:r},c)=>{const i=e[c],{x:u,y:l,right:f,bottom:d}=i.box;return a.x===u&&a.y===l&&a.right===f&&a.bottom===d&&n===i.node&&r.alpha===i.state.alpha})&&![...t].some(n=>n!==s&&o.some(a=>n.contains(a.node))),Kn=t=>{const{page:e}=t,o=e.entries[e.marks.get(t)??-1];return o&&"effects"in o?o.effects:[]},bo=(t,e,o,s)=>{const{plate:n,page:a}=t;n.canvas??(n.canvas=fn(t.canvas.parentElement)),Rt(n.canvas,Math.max(1,Math.round(o.w*s)),Math.max(1,Math.round(o.h*s)));const r=n.canvas.getContext("2d",{alpha:!1});return n.live=Pn(r,e,o,s,a.backing,Kn(t)),n.canvas},ir=(t,e,o,s)=>{const n=v.stage;try{return n.endFade(t.plate),n.upload(t.plate,bo(t,e,o,s)),!0}catch{return!1}},Vn=({node:t,box:e,state:{style:o}})=>{const s=t instanceof HTMLImageElement?t.currentSrc:"",n=[e.x,e.y,e.right,e.bottom,...e.m];return[s,...n,...Hs.map(a=>o[a])].join("|")},cr=(t,e,o)=>{const{effects:s,style:n}=o.state,a=s[s.length-1],r=e.filter(c=>c!==o);return Number(n.opacity)<1&&a?.alpha===Number(n.opacity)&&!Kn(t).includes(a)&&!r.some(c=>o.node.contains(c.node))&&!s.some(({tone:c})=>c)&&e.every(({live:c,murky:i,state:u})=>!c&&!i&&u.effects.every(({blend:l})=>l==="source-over"))},lr=(t,e,o,s)=>{const{plate:n,page:a}=t,{area:r,scale:c}=n,i=n.list,u=o.filter(b=>b!==s),l=!i.some(({node:b})=>b===s.node),f=i.filter(({node:b})=>b!==s.node);if(!Lo(a,f,u,s.node)||!cr(t,o,s))return null;const d=s.state.effects[s.state.effects.length-1],{alpha:h}=d,m=$t.count;let x=null;try{d.alpha=1;const b=e.uploadEnd(bo(t,o,r,c));return d.alpha=h,$t.count>m?(e.gl.deleteTexture(b),null):(l?(x=n.sharp,n.sharp=null):x=e.uploadEnd(bo(t,u,r,c)),{node:s.node,look:Vn(s),low:x,high:b})}catch{return d.alpha=h,null}},ur=(t,e,o)=>{const{plate:s,page:n}=t,{fade:a}=s,r=a&&o.find(({node:f})=>f===a.node),[c,i]=[o,s.list].map(f=>f.filter(({node:d})=>d!==a?.node));if(!(a&&Lo(n,i,c,a.node)&&(!r||Vn(r)===a.look))){const f=o.filter(({node:h})=>n.changed.has(h));if(f.length!==1)return!1;const d=lr(t,e,o,f[0]);if(!d)return!1;e.endFade(s),s.fade=d}const l=o.find(({node:f})=>f===s.fade.node);return e.blend(s,s.fade,l?Number(l.state.style.opacity):0),Object.assign(s,{list:o,version:n.version,haze:-1,misty:!1}),wo(t,e),!0},wo=({plate:t,haze:e,bodies:o,look:s},n)=>{const a=t.misty||s.frost>0&&Pe({bodies:o}).some(({coat:r})=>r.veil>0);return t.haze===e&&t.misty===a?!1:(e>0&&t.haze!==e&&(n.soften(t,e*t.scale,"soft"),n.soften(t,e*t.scale*.5,"half")),a&&!t.misty&&n.soften(t,15.5*t.scale,"fill"),Object.assign(t,{haze:e,misty:a}),!0)},fr=(t,e)=>{const{pace:o}=v;if(e<=0||e>1e3){o.gaps=[];return}o.gaps.push(e);const s=o.gaps.reduce((c,i)=>c+i,0);if(o.gaps.length<(s>400?4:10))return;const n=s/o.gaps.length,a=o.gaps.filter(c=>c>20).length>1,r=ko.length-1;if(o.gaps=[],a){if(t<o.hold)return;if(o.level===r){if(n<o.start*.97||++o.stuck<4)return;o.stuck=0,o.level=0,o.hold=t+15e3}else o.level||(o.start=n),o.wait=o.rising?Math.min(o.wait*2,3e4):1500,o.level=Math.min(r,o.level+(n>30?2:1)),o.rising=!1,o.stuck=0,o.retry=t+o.wait}else{if(!o.level||t<o.retry)return;o.level--,o.rising=!0,o.retry=t+o.wait}},dr=()=>v.resting||qn(),hr=(t,e)=>{const{state:o}=t,s={...Tn,alpha:e,active:!0};return{...t,state:{...o,alpha:o.alpha*e,effects:[s,...o.effects]}}},mr=(t,e)=>{const{page:o,plate:s}=t,n=t.corner,a=Ce(t),r=Math.max(1/Math.min(t.look.zoom,t.material().zoom,1)-1,0)*Math.max(a.w,a.h),c=Math.max(tt(44,68,t.bulk),t.haze*2.5+8)+r/2,i=ee(Pt(a,c),t.root);if(!(i.w>=1&&i.h>=1))return!1;const u=o.marks.get(t)??o.entries.length,{cutout:l}=t.look,f=o.order.filter(Y=>Y!==t&&!(l&&Y.host.contains(t.host))),d=new Set(l?o.order.filter(Y=>!f.includes(Y)).map(({canvas:Y})=>Y):[]),h=f.filter(Y=>Y.body&&(o.marks.get(Y)??1/0)<u),m=h.filter(Y=>Le(Ce(Y),a)),x=h.map(Y=>{const ot=ee(Ce(Y),a);return{host:Y.host,alpha:K(Math.min(ot.w,ot.h)/18)}}),b=Y=>o.entries.slice(0,u).flatMap(ot=>{if(!("node"in ot)||d.has(ot.node)||!Le(ot.reach,Y))return[];const gt=x.find(({host:Mt,alpha:St})=>St<1&&Mt.contains(ot.node));return gt?gt.alpha?[hr(ot,gt.alpha)]:[]:[ot]});e.isWaiting(m)&&e.flush();const p=K(t.material().zoom,1,1.6),g=m.every(Y=>s.lower.get(Y)===Y.drawn),M=s.zoom===p&&s.dpr===v.dpr&&s.cut===l,z=s.sharp&&M&&(!s.live||dr())&&s.area&&Ie(s.area,i);if(z&&(s.version===o.version||Lo(o,s.list,b(s.area)))&&(s.version=o.version,g))return s.churn=0,wo(t,e);if(z&&g&&s.list&&ur(t,e,b(s.area)))return!0;s.churn++;const _=Y=>Math.floor(Y*v.dpr)/v.dpr,N=Y=>{const ot=ee(Pt(i,Y),t.root),gt=_(ot.x+n.x)-n.x,Mt=_(ot.y+n.y)-n.y;return{x:gt,y:Mt,w:Math.ceil(ot.x+ot.w-gt),h:Math.ceil(ot.y+ot.h-Mt)}},V=s.area&&!Ie(s.area,i),C=N(120),O=V&&s.churn<3&&!b(C).some(Y=>Y.sealed)?C:N(8),L=b(O),X=Math.min(v.dpr*p,Math.sqrt(So/(O.w*O.h))),I=performance.now();if(t.blind=L.some(Y=>Y.sealed)||!ir(t,L,O,X),s.live&&(v.spent+=performance.now()-I),s.version=o.version,t.blind)return e.release(s),Object.assign(s,{area:null,live:!1}),!0;const W=new Map(h.map(Y=>[Y,Y.drawn]));return Object.assign(s,{area:O,scale:X,list:L,zoom:p,cut:l,lower:W,dpr:v.dpr,haze:-1,misty:!1}),wo(t,e),!0},pr=({w:t,h:e,press:{size:o}})=>o&&t>o.w*1.02?Math.min(t,o.w*e/o.h):t,Qn=({wash:t,spots:e})=>[t.value,...e.flatMap(({lamp:o,x:s,y:n,size:a})=>o.value?[o,s,n,a].map(({value:r},c)=>c?r/50:r):0)],gr=({view:t,map:e,look:o,light:s,gain:n,outline:a,bodies:r,haze:c})=>{const i=[...Object.values(t),e.x,e.y,...e.m,s.value*.05,n,c,a?.id||0];i.push(...Object.values(o).map(Number),r.reduce((l,{lenses:f})=>l+f.size,0));const u=r.map(({x:l,y:f,w:d,h,radius:m,presence:x,flex:b,coat:p,pull:g,press:M,settings:z})=>[l,f,d,h,m,x,Number(z().bare),...b,...Object.values(p),g.x,g.y,...Qn(M)]);return[i,...u].map(l=>l.map(f=>Math.round(f*2e3)).join())},xr=({x:t,y:e,w:o,h:s,flex:n,pull:a},r)=>{const c=Math.abs(n[0])*o+Math.abs(n[2])*s,i=Math.abs(n[1])*o+Math.abs(n[3])*s,u={x:t+a.x-c/2,y:e+a.y-i/2,w:c,h:i};return Pt(u,Math.max(Wn(r,Dn(Math.min(o,s))),r.merge*6,16))},vr=(t,e,o)=>{const s=t.sign;if(Be(t).length||s.length!==e.length||s[0]!==e[0])return null;const n=o.flatMap((a,r)=>s[r+1]===e[r+1]?[]:[a,t.covers[r]]);return n.length?ee(n.reduce(Re),t.view):null},br=(t,e,o)=>{const{plate:s,map:n,look:a,bodies:r}=t,{probe:c}=v;if(c?.sheet===t){const l=c.read();if(!l)return!0;v.probe=null;const f=c.bodies.map(({w:m,h:x})=>m*x),d=f.reduce((m,x)=>m+x,0),h=[0,1,2].map(m=>{const x=f.reduce((b,p,g)=>b+l[g*4+m]*p,0);return K(x/d/255*a.brightness)});for(const m of c.bodies){const{a:x,veil:b}=m.coat,{tint:p,adaptive:g}=m.settings();if(!g)continue;const M=p==="auto",{r:z,g:_,b:N}=Ne(M?"#ffffff":p),[V,C,O]=M?h:[z,_,N].map((W,Y)=>tt(h[Y],W,x)),L=M?tt(.4,In(m)?.42:.12,b):.3,I=Ln({r:V,g:C,b:O})>L*(m.ink==="dark"?.8:1.2)?"dark":"light";I!==m.ink&&m.onInk(I),m.ink=I}}if(!t.inkDue||!s.sharp||!r.some(l=>l.settings().adaptive)||!un())return!1;if(v.probe||o<t.inkAt)return!0;t.inkDue=!1,t.inkAt=o+140;const{m:i}=n,u=r.map(({x:l,y:f,w:d,h})=>({x:n.x+i[0]*l+i[2]*f-d*.4,y:n.y+i[1]*l+i[3]*f-h*.35,w:d*.8,h:h*.7}));return v.probe={sheet:t,bodies:r,read:e.sample(s,u)},!0},Zn=({saturation:t,brightness:e},o,s)=>`blur(${o}px) saturate(${t*(1+1.6*s)}) brightness(${e})`,Jn=t=>{const e=t?`url("${t.replace(/["\\\n]/g,encodeURIComponent)}") center / contain no-repeat`:"";return{mask:e,webkitMask:e}},ts=(t,e,o)=>{const{color:s,cover:n}=Bn(e),[a,r,c]=[s.r,s.g,s.b].map(l=>l*255),i=Zn(t,Math.max(t.frost,6),n),u=(l,f)=>`inset ${l}px ${l}px 0 0.5px rgb(255 255 255 / ${f*t.shine})`;return{borderRadius:o?"":`${e.settings().borderRadius}px`,background:`rgb(${a} ${r} ${c} / ${Math.max(n,s.a*.16)})`,boxShadow:`${u(.5,.4)}, ${u(-.5,.25)}, 0 8px 28px rgb(0 0 0 / ${.26*t.shadow})`,backdropFilter:i,webkitBackdropFilter:i,...Jn(o)}},wr=t=>{const{look:e,canvas:o,outline:s,panes:n,blind:a,haze:r}=t,c=Pe(t);for(;n.length>(a?c.length:0);)n.pop().remove();a&&c.forEach(({x:i,y:u,w:l,h:f,radius:d,pull:h,flex:m,presence:x,coat:b},p)=>{const g=Zn(e,Math.max(r,3),b.veil*.7);n[p]||(n[p]=document.createElement("div"),o.before(n[p]));const M=i+h.x-l/2,z=u+h.y-f/2;Object.assign(n[p].style,{position:"absolute",left:"0",top:"0",width:`${l}px`,height:`${f}px`,borderRadius:`${d}px`,transform:`translate(${M}px,${z}px) matrix(${m.join()},0,0)`,opacity:String(x),pointerEvents:"none",backdropFilter:g,webkitBackdropFilter:g,...Jn(s?.url)})})},yr=({host:t,page:e})=>{for(let o=t;o&&o!==e.root;o=so(o))if(getComputedStyle(o).opacity==="0")return!0;return!1},Mr=t=>!Pe(t).length&&Be(t).every(({body:e,settings:o})=>e.rest===1&&Ne(rs(o())).a===1),es=({visible:t,view:e,body:o,shaped:s,outline:n,flat:a})=>t&&e&&o&&!a&&(!s||n),os=({view:t,gain:e})=>{const{w:o,h:s}=t;return Math.min(v.dpr*Math.max(e,.5),Math.sqrt(So/(o*s)),4032/Math.max(o,s))},Sr=t=>{if(!es(t))return[];const e=Pe(t).length?[Pt(t.view,16)]:[];for(const s of t.bodies)for(const n of s.lenses)cs(s,n),e.push(n.view);const o=os(t);return e.map(({w:s,h:n})=>[Math.round(s*o),Math.round(n*o)])},kr=(t,e,o)=>{if(!es(t))return t.sign.length&&Co(t),!1;if(yr(t))return t.sign.length&&t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height),t.sign=[],!1;const s=Mr(t),n=!s&&mr(t,e),a=!s&&t.plate.live,r=gr(t);let c=!1,i=!1;const u=os(t),l=r.join()!==t.sign.join()||t.scale!==u,f=a&&ko[v.pace.level]>1;if(n&&f&&!l)t.owed=!0;else if(n||l||t.owed){const d=t.bodies.map(m=>xr(m,t.look)),h=!n&&!t.owed&&t.scale===u;e.draw(t,u,h?vr(t,r,d):null),wr(t),c=!t.shown,i=!0,Object.assign(t,{sign:r,scale:u,covers:d,owed:!1,inkDue:!0,shown:!0})}for(const d of t.bodies)for(const h of d.lenses)jr(t,d,h,e,t.scale,i);return br(t,e,o)||a||c},ns=t=>{v.turn++;for(const{root:e}of v.pages.values())for(const o of e.getElementsByTagName("canvas"))!Ke.get(o)?.known&&!oo(o)&&o.width&&o.height&&xn(o,t)},Er=(t,e)=>{const o=K((e-v.time)/1e3,0,.05);let s=!1;v.steady&&fr(e,e-v.time),v.time=e,v.dpr=Math.min(window.devicePixelRatio||1,3),v.turns.clear(),v.resting=performance.now()<v.due,v.spent=0,ns(t);for(const r of v.sheets.values())r.watch(),r.visible&&(s=rr(r,o)||s);const n=[...v.pages.values()];n.forEach(r=>Qa(r,e));const a=n.flatMap(({order:r})=>r);t.plan(a.flatMap(Sr));for(const r of a)s=kr(r,t,e)||s;t.flush(),v.spent>12&&(v.due=performance.now()+Math.min(250,(v.spent-12)*2)),v.steady=s||performance.now()<v.awake,v.steady&&!v.frame&&(v.frame=requestAnimationFrame(Fo))},Rr=({host:t},e,o)=>{const{style:s}=t,n=e??Object.fromEntries(Object.keys(o).map(a=>[a,s[a]??""]));return Object.assign(s,o),n},Ar=({pieces:t,onPlain:e})=>{for(const o of t)o.late&&!o.bared&&e(o)},Tr=({pieces:t})=>{for(const e of t)e.bared&&(Object.assign(e.host.style,e.bared),Object.assign(e,{presence:1,bared:null}))},Io=()=>{v.stop?.(),v.sheets.forEach(Co),Object.assign(v,{stage:null,failed:!0}),v.sheets.forEach(t=>t.pieces.forEach(t.onPlain))},Pr=t=>{if(v.stage)try{Er(v.stage,t)}catch(e){Io(),reportError(e)}},tn=t=>{const e=K((t-v.time)/1e3,0,.05);let o=!1;Object.assign(v,{frame:0,time:t}),v.turns.clear();for(const{pieces:s,visible:n}of v.sheets.values())for(const a of s){if(!n||!a.lenses.size)continue;const{x:r,y:c,w:i,h:u,m:l}=zo(a.host);if(!(!i||!u)){Object.assign(a,{w:i,h:u,turn:l,spot:{x:r,y:c}});for(const f of a.lenses)o=ws(a,f,e)||o,us(a,f)}}o&&v.failed&&(v.frame=requestAnimationFrame(Fo))},Fo=t=>{v.frame=0;const e=[...v.sheets.values()].some(({pieces:s})=>[...s].some(({lenses:n})=>n.size)),o=v.failed?"failed":v.stage?.ready(e);o==="failed"?(Io(),tn(t)):o?(v.running||v.sheets.forEach(Tr),v.running=!0,v.beforePaint?.(()=>Pr(t))):v.stage&&(v.sheets.forEach(Ar),v.beforePaint?.(()=>ns(null)),tn(t),ht())},Or=()=>{const t=document.createElement("div");let e=null;const o=new ResizeObserver(()=>{const s=e;e=null,s?.()});return t.style.cssText="position:fixed;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none;contain:strict",t.dataset.glassStage="",document.body.append(t),o.observe(t),v.desk=t,v.beforePaint=s=>{e=s,t.style.width=t.style.width==="1px"?"2px":"1px"},()=>{o.disconnect(),t.remove(),v.desk=null}},zr=()=>{const t=()=>[window.devicePixelRatio,...document.fonts||[]].filter(s=>typeof s=="number"||s.status==="loaded");let e=[t().length,window.devicePixelRatio].join();const o=setInterval(()=>{const s=[t().length,window.devicePixelRatio].join();if(s!==e&&jn(!0),e=s,v.frame||document.hidden)return;let n=!1;for(const a of v.pages.values()){const r=[...a.sheets].filter(c=>c.visible);if(r.some(c=>c.body)){a.moving=!0;const c=Un(a);Qe(a,c),n||(n=a.doubt||c.some(i=>Oo(a,i)))}for(const c of r){const{left:i,top:u,width:l,height:f}=c.host.getBoundingClientRect(),d=[i,u,l,f].join();n||(n=d!==c.place),c.place=d}}n&&ht()},240);return()=>clearInterval(o)},Cr=()=>{const t=window.matchMedia("(prefers-reduced-motion: reduce)"),e=window.matchMedia("(prefers-reduced-transparency: reduce)"),o=window.matchMedia("(prefers-contrast: more)"),s=window.matchMedia("(prefers-color-scheme: dark)"),n=()=>{Object.assign(v,{calm:t.matches,solid:e.matches,stark:o.matches}),ht()},a=({pointerType:l,clientX:f,clientY:d})=>{l!=="touch"&&(v.pointer={x:f,y:d},[...v.sheets.values()].some(h=>h.visible&&h.material().followPointer)&&ht())},i=[[window,"pointermove",a],[window,"pointerdown",a],[window,"scroll",({target:l})=>{const f=l===document;for(const d of v.pages.values())(f?!d.pinned:!d.root.contains(l))||(d.shifted||(d.shifted=!f),d.touched.add(f?d.root:l),d.stale=!0);ht()}],[window,"resize",()=>jn()],[t,"change",n],[e,"change",n],[o,"change",n],[s,"change",()=>v.pages.forEach(l=>le(l,[l.root]))]];i.forEach(([l,f,d])=>l.addEventListener(f,d,{capture:!0,passive:!0}));const u=[Or(),zr()];clearTimeout(v.retire),n(),v.stop=()=>{i.forEach(([l,f,d])=>l.removeEventListener(f,d,!0)),u.forEach(l=>l()),cancelAnimationFrame(v.frame),Object.assign(v,{frame:0,stop:null}),v.turns.clear(),v.retire=setTimeout(()=>{[ge,xe,ie].forEach(l=>l.clear()),v.stage?.gl.getExtension("WEBGL_lose_context")?.loseContext()},4e3)}},ss=()=>{const t=La(),e=()=>{if(v.sheets.size){if(v.stage??(v.stage=ss()),!v.stage){Io();return}for(const o of v.sheets.values()){Object.assign(o.plate,{sharp:null,half:null,soft:null,fill:null,version:-1}),Object.assign(o,{print:null,printed:null});for(const{copy:s}of Be(o))Object.assign(s,{texture:null,due:!0});o.outline&&(o.outline.texture=v.stage.uploadShape(o.outline)),o.sign=[]}ht()}};return t?.canvas.addEventListener("webglcontextlost",o=>{o.preventDefault(),Object.assign(v,{stage:null,probe:null}),setTimeout(e,300)}),t},Lr=({host:t,canvas:e,pieces:o,root:s,shaped:n,material:a,onPlain:r})=>{v.failed||(v.stage??(v.stage=ss())),v.stage?v.stop||Cr():v.failed=!0;const c=Ya(s),i={host:t,canvas:e,pieces:o,page:c,shaped:n,material:a,onPlain:r,ctx:e.getContext("2d"),bodies:[],look:{},light:Ht(Xn(a())),plate:{canvas:null,sharp:null,half:null,soft:null,fill:null,area:null,list:null,lower:new Map,live:!1,cut:!1,scale:1,zoom:1,dpr:1,haze:-1,misty:!1,version:-1,fade:null,churn:0},panes:[],outline:null,print:null,printed:null,scale:1,root:{x:0,y:0,w:0,h:0},corner:null,map:{m:ct,x:0,y:0},gain:1,bulk:0,haze:0,body:null,frame:null,view:null,place:"",sign:[],covers:[],visible:!0,flat:!1,shown:!1,blind:!1,owed:!1,drawn:0,inkAt:0,inkDue:!1,watch:()=>{for(const{host:d}of o)u.has(d)||(u.add(d),f.observe(d))},setOutline:(d,h=!1)=>{const{stage:m}=v;i.outline&&m?.gl.deleteTexture(i.outline.texture);const x=performance.now();i.outline=d&&m?{...d,id:x,texture:m.uploadShape(d)}:null,i.shaped=!!i.outline,i.flat=h,h&&o.forEach(r),ht()},destroy:()=>{f.disconnect(),i.setOutline(null),Yn(i),v.sheets.delete(t),c.sheets.delete(i),c.order=c.order.filter(d=>d!==i),c.stale=!0,c.sheets.size||c.close(),v.sheets.size||v.stop?.()}},u=new WeakSet,l=new Set,f=new IntersectionObserver(d=>{for(const{target:h,isIntersecting:m}of d)m?l.add(h):l.delete(h);i.visible=l.size>0,i.visible||Co(i),ht()},{rootMargin:"160px"});return v.sheets.set(t,i),c.sheets.add(i),c.order.push(i),c.stale=!0,ht(),i},Ir=({host:t,content:e,settings:o,lenses:s,delay:n,onInk:a})=>{const r=n===null||window.matchMedia("(prefers-reduced-motion: reduce)").matches,c={host:t,content:e,settings:o,onInk:a,ink:null,delay:n||0,age:0,presence:r?1:0,late:!1,bared:null,x:0,y:0,w:0,h:0,radius:0,own:ct,flex:ct,css:"",glow:0,plain:"",coat:{r:1,g:1,b:1,deepR:1,deepG:1,deepB:1,even:0},spot:{x:0,y:0},seen:null,held:null,turn:ct,bend:ct,pull:{x:0,y:0},press:Da(),lenses:s,release:null,leave:()=>{clearTimeout(i),c.release?.(),Gn(c,null),Object.assign(e.style,{transform:"",willChange:""}),e.style.removeProperty("--glass-press")}},i=setTimeout(()=>{v.running||(c.late=!0,ht())},1500);return r&&(e.style.opacity=""),c},Fr=()=>{const t=e=>{e.preventDefault(),e.stopPropagation()};window.addEventListener("click",t,!0),setTimeout(()=>window.removeEventListener("click",t,!0),60)},as=(t,e,o,s=!1)=>{const{pointerId:n,pointerType:a,isTrusted:r}=t,c=["pointerup","pointercancel","contextmenu","blur"],i=f=>{f.pointerId===n&&e(f.clientX,f.clientY,f.timeStamp/1e3)},u=f=>{if(s&&f.type==="contextmenu"&&a==="touch"&&r){f.preventDefault();return}f.type.startsWith("pointer")&&f.pointerId!==n||(l(),o(f.type!=="pointerup",f.timeStamp/1e3))},l=()=>{window.removeEventListener("pointermove",i),c.forEach(f=>window.removeEventListener(f,u))};return window.addEventListener("pointermove",i),c.forEach(f=>window.addEventListener(f,u)),l},Br=(t,e)=>{const o={x:e.clientX,y:e.clientY};t.held||!t.w||(t.held=o,Na(t.press,...Hn(t,o),t.w,t.h),t.release=as(e,(s,n)=>{Object.assign(o,{x:s,y:n}),ht()},()=>{t.held=null,ja(t.press),ht()}),ht())},Be=({bodies:t})=>t.flatMap(({lenses:e})=>[...e]),ye=({control:t})=>t==="slider"||t==="switch",rs=t=>{const{tint:e}=t;return e!=="auto"?e:ye(t)?"#ffffff":"transparent"},Dr=t=>{let e=t;for(;e.firstElementChild;)e=e.firstElementChild;return[t,e].map(o=>getComputedStyle(o).color).join("|")},He='a, button, label, [role="tab"], [role="radio"]',is=t=>{const e=(r,c)=>{const i=r?.closest(c);return!!(i&&i!==t&&t.contains(i))},o=[...t.querySelectorAll(He)].filter(r=>!e(r.parentElement,He)&&!e(r,"[data-glass-stage]")&&!e(r,"[inert]"));if(o.length>1)return o;const s=r=>[...r.children].filter(c=>!c.matches("[data-glass-stage]"));let n=s(t);for(;n.length===1&&n[0].childElementCount&&!n[0].matches(He);)n=s(n[0]);const a=r=>!r.innerHTML.trim()&&!r.matches(`${He}, img, svg, canvas, video`);return n.length===1&&a(n[0])?[]:n},Nr=(t,e,o,s)=>{const{copy:n,box:a,face:r}=o,{filled:c}=o.settings(),{w:i,h:u,spot:l,content:f}=e,d=c?[r,f]:[f],[h]=d,m=Math.max(v.dpr,2),x=Fe(h)===ct,[b,p]=[l.x-i/2,l.y-u/2],g=W=>x?W*m-Math.floor(W*m):0,[M,z]=[g(b)/m,g(p)/m],_=[i,u,m,M.toFixed(2),z.toFixed(2),c,$t.loads,...d.map(Dr)].join();if(!n.due&&n.mark===_)return!1;let N=d.some(W=>W.getAnimations({subtree:!0}).some(({playState:Y})=>Y==="running"));const[V,C]=[$t.lost,$t.count],O={x:-8-M,y:-8-z,w:Math.ceil(i)+17,h:Math.ceil(u)+17},[L,X]=[Math.round(O.w*m),Math.round(O.h*m)];n.canvas??(n.canvas=fn(o.box)),n.area=O,Rt(n.canvas,L,X*d.length);const I=n.canvas.getContext("2d");I.setTransform(1,0,0,1,0,0),I.clearRect(0,0,n.canvas.width,n.canvas.height),d.forEach((W,Y)=>{const ot=W.getBoundingClientRect(),gt=Pt({x:0,y:0,w:ot.width,h:ot.height},40),{entries:Mt}=An({root:W,reaches:new Map,bald:new Set,movers:new Set},new Map([[t,gt]]),v.sheets),St=Mt.filter(zt=>"node"in zt&&(W===r||!a.contains(zt.node)));St.some(({sealed:zt})=>zt)&&$t.lost++,N||(N=St.some(zt=>zt.live));const kt=oe(Fe(W)),[Dt,Gt]=[ot.width/2,ot.height/2];I.save(),I.setTransform(1,0,0,1,0,0),I.beginPath(),I.rect(0,X*Y,L,X),I.clip(),Pn(I,St,gt,m,"",[],kt,{x:O.x-i/2+kt[0]*Dt+kt[2]*Gt,y:O.y-u/2+kt[1]*Dt+kt[3]*Gt-X*Y/m}),I.restore()}),Object.assign(n,{mark:_,due:N,lost:$t.lost>V||$t.count>C}),N&&ht();try{n.lost||s.stamp(n)}catch{n.canvas.remove(),Object.assign(n,{canvas:null,lost:!0})}return!0},_r=({settings:t,spots:e,body:o,copy:s})=>{const n=r=>Math.abs(r.x-o.x),a=t().filled||!ye(t())?e:[];s.items=a.length>Xe?[...a].sort((r,c)=>n(r)-n(c)).slice(0,Xe):a},ao=({box:t,settings:e,spots:o})=>getComputedStyle(t).visibility==="hidden"||!(o.length||ye(e())),cs=(t,e)=>{const{w:o,h:s,bend:n,pull:a,spot:r,turn:c}=t,{body:i}=e,[u,l]=Tt(e,e.motion.index,!0),f=Math.max(i.w,u)*1.25*n[0]/2+6,d=Math.max(i.h,l)*1.15*n[3]/2+5,h=o/2+n[0]*(i.x-o/2)+a.x,m=s/2+a.y,x=(p,g)=>c===ct?Math.floor((p+g)*v.dpr)/v.dpr-g:p,b=p=>Math.ceil(p/8)*8;e.view={x:x(h-f,r.x-o/2),y:x(m-d,r.y-s/2),w:b(f*2+1),h:b(d*2+14)}},jr=(t,e,o,s,n,a)=>{if(ao(o)){o.sign&&o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),o.plain&&yo(e,o),o.sign="";return}const r=t.printed&&!t.blind&&Nr(t,e,o,s);if(!t.printed||t.blind||o.copy.lost){us(e,o);return}cs(e,o),_r(o);const{body:c,view:i}=o,{look:u,light:l}=t,{press:f,coat:d}=e,h=[...Object.values(c),...Object.values(i),...e.bend,e.pull.x,e.pull.y,d.shade];h.push(...Qn(f)),h.push(u.shine,u.refraction,l.value*.05,n);const{tint:m,vibrant:x}=o.settings(),b=`${h.map(M=>Math.round(M*2e3)).join()}|${m}|${x}`;if(!a&&!r&&b===o.sign)return;o.sign=b,s.drawLens(t,e,o,n),t.drawn++;const p=oe(e.bend),g=e.pull;o.box.style.transform=e.bend===ct?"":`matrix(${p[0].toFixed(6)},0,0,${p[3].toFixed(6)},${(-g.x*p[0]).toFixed(4)},${(-g.y*p[3]).toFixed(4)})`,o.plain&&yo(e,o)},ls=({content:t,w:e},{box:o},s)=>{const n=t.getBoundingClientRect();for(const a of t.children){if(!(a instanceof HTMLElement)||a.contains(o))continue;if(!s){a.style.clipPath="";continue}const{left:r,top:c}=a.getBoundingClientRect(),i=n.width/e||1,[u,l]=[s.x-(r-n.left)/i,s.y-(c-n.top)/i],f=Math.min(s.w,s.h)/2,[d,h,m]=[u+f,u+s.w-f,l+s.h].map(p=>p.toFixed(2)),x=`A${f.toFixed(2)} ${f.toFixed(2)} 0 0 1`,b=`M${d} ${l.toFixed(2)}H${h}${x} ${h} ${m}H${d}${x} ${d} ${l.toFixed(2)}Z`;a.style.clipPath=`path(evenodd, "M-999 -999H9999V9999H-999Z${b}")`}},yo=(t,e)=>{e.plain="",Object.assign(e.canvas.style,{background:"",borderRadius:"",boxShadow:""}),Object.assign(e.face.parentElement.style,{opacity:"",clipPath:""}),ls(t,e,null)},us=(t,e)=>{if(ao(e)){e.plain&&yo(t,e);return}const{body:o,canvas:s,face:n}=e,a=e.settings(),[r,c]=[o.w*o.sx,o.h*o.sy],[i,u]=[o.x-r/2,(t.h-c)/2],l=Fn(t)?"rgb(255 255 255 / 0.14)":"rgb(0 0 0 / 0.08)",f=[u,t.w-i-r,t.h-u-c,i].map(x=>`${x.toFixed(2)}px`),d={width:`${r.toFixed(2)}px`,height:`${c.toFixed(2)}px`,transform:`translate(${i.toFixed(2)}px,${u.toFixed(2)}px)`,background:a.tint==="auto"&&!ye(a)?l:rs(a),borderRadius:"999px",boxShadow:ye(a)?"0 1px 8px rgb(0 0 0 / 0.16)":""},h=`inset(${f.join(" ")} round 999px)`,m=JSON.stringify(d);m!==e.plain&&(Object.assign(e,{plain:m,sign:""}),Rt(s,1,1),Object.assign(s.style,d),Object.assign(n.parentElement.style,a.filled?{opacity:"1",clipPath:h}:{opacity:"",clipPath:""}),ls(t,e,a.filled?{x:i,y:u,w:r,h:c}:null))},$r=.22,Ur=.016,Ze=10,qr=110,Ft=1e-6,en=[.4,1],on=[.6,.85],nn={size:[98,54],warp:[0,9,0],rise:[.25,1],fall:[.25,1],kick:[0,0],settle:[.4,.85],follow:[.2,.85],wait:0},sn={size:[37,24],magnify:1,rise:[.27,.625],fall:[.5,.7],kick:[17.33,2.527],follow:[.3,1]},Qt={tabs:{...nn,grow:[16,16],magnify:1.16,snap:t=>Math.floor(t+Ft)},segments:{...nn,grow:[24,16],magnify:1},switch:{...sn,grow:[21,43/3],warp:[50,9,50],settle:[.3,1],wait:Ut,snap:t=>Math.round(t*3)/3},slider:{...sn,grow:[20.35,13.2],warp:[50,0,0],settle:[.4,1],wait:0}},Kt=(t=0)=>({...Ht(t),bounce:[1,1]}),xt=(t,e,o,s=0)=>{t.speed+=s*(e-t.target),Object.assign(t,{target:e,bounce:o})},fs=({value:t,target:e,speed:o},s=.001)=>Math.abs(t-e)<s&&Math.abs(o)<s*10,ds=t=>t*6.6/(12+.55*Math.abs(t)),Bo=({x:t,w:e,h:o,rest:s,out:n,face:a,magnify:r,sx:c,sy:i,drift:u})=>[t,e,o,s,n,a,r,c,i,u],Tt=({spots:t,settings:e},o,s)=>{const{control:n,width:a,height:r}=e(),{size:c,grow:i}=Qt[n],u=ye({control:n})?null:t[o],[l,f]=[a,r].map((d,h)=>Number.isFinite(d)?Number(d):u&&[u.w,u.h][h]||c[h]);return s?[l+i[0],f+i[1]]:[l,f]},Je=({spots:t,settings:e,motion:o},s,n=!1)=>{const a=t.map((c,i)=>i).filter(c=>n||!t[c].off);if(!a.length)return o.index;const r=a.find(c=>Math.abs(s-t[c].x)<=t[c].w/2+Ft);return e().control==="tabs"&&r!==void 0?r:a.reduce((c,i)=>Math.abs(s-t[i].x)<Math.abs(s-t[c].x)?i:c)},ro=(t,e)=>{const{control:o,inset:s}=t.settings(),n=Tt(t,0,!1)[0]/2;if(o==="tabs")return[n,e-n];if(o==="slider")return[s+n,e-s-n];const a=t.spots.map(({x:r})=>r);return[Math.min(...a),Math.max(...a)]},hs=(t,e,o)=>{const[s,n]=ro(t,e);return s+K(o,0,e)/e*(n-s)+ds(o-K(o,0,e))*1.135},Ae=(t,e)=>{const{x:o,sx:s,drift:n}=e.motion;return(e.settings().control==="slider"?hs(e,t.w,o.value):o.value)+s.value*n.value},Hr=({w:t,content:e},o)=>{const{value:s}=o.motion.x,[n,a]=ro(o,t),r=n+K(s,0,t)/t*(a-n),c=u=>K(1-Math.abs(u-r)/5.5),i=`${(r+(t-a)*c(a)-n*c(n)).toFixed(3)}px`;i!==o.mark&&(o.mark=i,o.copy.due=!0,e.style.setProperty("--glass-fill",i))},ms=t=>{const e=t.motion,{rise:o,warp:s,magnify:n,kick:a}=Qt[t.settings().control],[r,c]=Tt(t,e.index,!0);!e.lifted&&fs(e.rest)&&Te(e.out,s[0]),Object.assign(e,{lifted:!0,liftAt:1/0,liftedAt:e.clock}),xt(e.w,r,e.uneven?on:o,a[0]),xt(e.h,c,e.uneven?on:o,a[0]),xt(e.rest,0,o,a[0]),xt(e.out,s[1],o,a[0]),xt(e.face,17.5,o,a[0]),xt(e.magnify,n,o,a[0])},ps=t=>{const e=t.motion,{fall:o,warp:s,kick:n}=Qt[t.settings().control],[a,r]=Tt(t,e.index,!1);Object.assign(e,{lifted:!1,leaving:!1}),xt(e.w,a,o,n[1]),xt(e.h,r,o,n[1]),xt(e.out,s[2],o,n[1]),xt(e.magnify,1,o,n[1]),xt(e.rest,1,en),xt(e.face,0,en)},gs=({clock:t,leaving:e,close:o,liftAt:s,liftedAt:n})=>e&&o&&s===1/0&&t>=n+$r-Ft,Do=t=>!t.leaving&&t.liftAt===1/0&&t.glideAt===1/0&&Bo(t).every((e,o)=>fs(e,o<3?.01:.001)),xs=t=>{const e=t.motion,{wait:o}=Qt[t.settings().control];o?e.liftAt=e.clock+o:ms(t)},No=(t,e,o)=>{const s=t.motion;Math.abs(e-s.x.target)>Ft&&xt(s.x,e,o)},_o=t=>{const e=t.spots[t.motion.index];e&&No(t,e.x,Qt[t.settings().control].settle)},Gr=(t,e,o,s,n)=>{const a=e.motion,{control:r}=e.settings(),{index:c}=a;if(Do(a)&&(a.beatAt=a.clock),Object.assign(a,{held:!0,grabbed:!0,turned:!1,uneven:!1,first:c}),Object.assign(a,{finger:o,reach:0,side:0,movedAt:n,trail:[{time:n,x:o}]}),r==="slider"){if(a.grabbed=Math.abs(o-Ae(t,e))<=Tt(e,0,!1)[0]/2+12,!a.grabbed)return;Te(a.x,a.x.value),Object.assign(a,{origin:a.x.value,glideAt:1/0})}else{const i=s<0?Je(e,o):s;if(r==="segments"?Object.assign(a,{asked:i,grabbed:i===c}):r==="tabs"&&(a.index=i,a.uneven=Math.abs(Tt(e,i,!1)[0]-Tt(e,c,!1)[0])>.01,_o(e)),a.origin=e.spots[a.index]?.x??a.x.value,!a.grabbed)return}Object.assign(a,{leaving:!1,close:!1}),xs(e)},Wr=(t,e,o)=>{const s=t.trail[t.trail.length-1],n=o>s.time+Ft,a=t.trail.filter(r=>r===s?n:r.time>o-.2);e!==s.x&&(t.movedAt=o),t.trail=[...a,{time:n?o:s.time,x:e}]},Xr=(t,e,o,s)=>{const n=e.motion,{control:a}=e.settings(),{follow:r,snap:c}=Qt[a],i=o-n.finger;if(n.reach=Math.max(n.reach,Math.abs(i)),!n.grabbed){a==="segments"&&(n.asked=Je(e,o));return}if(a==="slider"){Wr(n,o,s),n.side?Te(n.x,n.origin+i-n.side*Ze):n.reach>=Ze&&(n.side=Math.sign(i));return}if(!n.reach||!e.spots.length)return;const[u,l]=ro(e,t.w),f=n.origin+i,d=K(f,u,l),h=a==="tabs"?d:d+ds(f-d);if(a==="switch"){const x=f<u-5-Ft?0:f>l+5+Ft?1:n.index;x!==n.index&&Object.assign(n,{index:x,turned:!0})}else{const x=Tt(e,n.index,!1)[0];n.index=Je(e,h);const b=Tt(e,n.index,!1)[0]-x;n.w.value+=b,n.w.target+=b}const m=Tt(e,n.index,!0)[0]/2;No(e,c?c(h-m)+m:h,r)},vs=(t,e)=>{const o=t.findIndex(a=>a.time>=e);if(o<1)return t[0];const[s,n]=[t[o-1],t[o]];return{time:e,x:tt(s.x,n.x,(e-s.time)/(n.time-s.time))}},an=(t,{time:e})=>{const o=t.filter(s=>s.time<e-Ft).pop();return o&&vs(t,Math.min(o.time,e-Ut))},rn=(t,e)=>(e.x-t.x)/(e.time-t.time),Yr=(t,e,o)=>{const s=e.trail[e.trail.length-1],n=an(e.trail,s),a=n&&an(e.trail,n);let r=0;n&&o-e.movedAt<=.04&&(r=rn(n,s),a&&(r=tt(r,rn(a,n),.8)));const c=Math.abs(r)>qr?vs(e.trail,s.time-Ut).x-s.x+.099*r:0;Object.assign(e,{hurl:r,goal:K(e.x.value+c,0,t.w),glideAt:e.clock+.0198})},Kr=(t,e)=>{const o=e.motion,[s,n]=ro(e,t.w);o.goal=K((o.finger-s)/(n-s))*t.w,xt(o.x,o.goal,Qt.slider.settle)},Vr=(t,e,o,s)=>{const n=e.motion,{control:a}=e.settings();let r=!0;if(n.held=!1,a==="slider"){if(n.goal=K(n.x.value,0,t.w),n.side?Yr(t,n,s?1/0:o):!n.grabbed&&!s&&n.reach<Ze&&Kr(t,e),!n.grabbed)return}else s&&n.grabbed?n.index=n.first:a==="segments"&&!n.grabbed&&!s?(n.index=n.asked,xs(e)):a==="switch"&&!n.turned&&(n.index=1-n.index),a==="tabs"&&(r=Math.abs(Ae(t,e)-n.x.target)<8),_o(e);Object.assign(n,{leaving:n.lifted||n.liftAt<1/0,leftAt:n.clock,close:r,asked:n.index}),gs(n)&&ps(e)},Qr=t=>{const e=t.motion;e.glideAt=1/0,xt(e.x,e.goal,Qt.slider.settle),e.x.speed=e.hurl},cn=(t,e)=>{const o=e.motion,{control:s,value:n,onChange:a}=e.settings(),r=K((o.held?o.x.value:o.goal)/t.w),c=s==="slider"?Math.round(r*1e4)/1e4:o.index;c===o.told&&(o.held||n===void 0||n===c)||(o.told=c,a?.(c))},Zr=(t,e,{x:o,y:s})=>{const n=e.motion;gs(n)&&ps(e);const a=v.calm?0:t.settings().elasticity,[r,c]=Tt(e,n.index,n.lifted),i=K((Math.min(r,c)-37)/33),[u,l]=[tt(.1,.15,i),tt(.1,.25,i)],f=[tt(.444,.5,i),tt(.56,.9,i)],d=n.push/tt(2e3,2500,i),h=tt(10,100,i),m=(u+l)/3,x=_=>{const N=K(_,-l,u);return a*(N+m*Math.tanh(.55*(_-N)/m))},b=x(d*Math.min(u,h/r));xt(n.sx,1+b,f),xt(n.sy,1+x(-d*Math.min(l,h/c)),f),xt(n.drift,-Math.sign(n.smooth)*b*r/2,f);const p=Ae(t,e),g=e.settings().control==="slider"?hs(e,t.w,n.x.target):n.x.target,M=o+p*s,z=Math.abs(n.smooth);n.pace=tt(n.pace,n.seen===null?0:(M-n.seen)/Ut,.3),n.smooth=tt(n.smooth,n.pace,.3),n.push=tt(n.push,(Math.abs(n.smooth)-z)/Ut,.3),n.seen=M,n.leaving&&n.clock>=n.leftAt+Ut-Ft&&Math.abs(p-g)<16&&(n.close=!0)},bs=(t,e,o,s)=>{const n=e.motion,a=n.seat??o,r=n.clock,c=r+s;for(;n.clock<c;){const i=n.beatAt<c-Ft?n.beatAt:c,u=Math.max(n.clock,Math.min(c,i,n.liftAt,n.glideAt));for(const f of Bo(n))ve(f,f.target,f.bounce,u-n.clock);if(n.clock=u,u>=n.liftAt-Ft&&ms(e),u>=n.glideAt-Ft&&Qr(e),u>=c||u<n.beatAt-Ft)continue;const l=(u-r)/s;n.beatAt+=Ut,Zr(t,e,{x:tt(a.x,o.x,l),y:tt(a.y,o.y,l)})}n.seat=o},Jr=(t,e,o)=>{const s=e.motion,n=K(o-s.ahead,0,.05);!n||!s.seat||(bs(t,e,s.seat,n),s.ahead+=n)},ti=(t,e)=>{const{control:o,value:s=0}=e.settings(),n=o==="slider"?0:K(Math.round(s),0,Math.max(e.spots.length-1,0)),[a,r]=Tt(e,n,!1);return{clock:0,beatAt:Ut,ahead:0,seat:null,first:n,index:n,asked:n,value:s,told:s,held:!1,grabbed:!1,turned:!1,uneven:!1,lifted:!1,leaving:!1,close:!1,finger:0,origin:0,reach:0,side:0,trail:[],movedAt:0,hurl:0,goal:0,liftAt:1/0,glideAt:1/0,liftedAt:-1/0,leftAt:-1/0,x:Kt(o==="slider"?K(s)*t.w:e.spots[n]?.x),w:Kt(a),h:Kt(r),rest:Kt(1),out:Kt(Qt[o].warp[0]),face:Kt(),magnify:Kt(1),sx:Kt(1),sy:Kt(1),drift:Kt(),seen:null,pace:0,smooth:0,push:0}},ei=(t,e)=>{const{w:o,h:s,turn:n,content:a}=t,{control:r,inset:c,filled:i}=e.settings(),u=e.spots;if(e.stale=!1,r==="slider")return!1;if(r==="switch"){const[p,g]=Tt(e,0,!1),M=c+p/2;return e.spots=[M,o-M].map(z=>({x:z,y:s/2,w:p,h:g,off:!1})),!1}const l=i?e.face:a,f=is(l);(f.length!==e.nodes.length||f.some((p,g)=>p!==e.nodes[g]))&&(e.sizes.disconnect(),f.forEach(p=>e.sizes.observe(p)),e.nodes=f);const d=oe(n),h=l.getBoundingClientRect(),[m,x]=n===ct?[h.width/o,h.height/s]:[1,1];e.spots=f.map(p=>{const g=p.getBoundingClientRect(),M=g.left-h.left+(g.width-h.width)/2,z=g.top-h.top+(g.height-h.height)/2,[_,N]=n===ct?[g.width,g.height]:[p.offsetWidth,p.offsetHeight];return{x:(d[0]*M+d[2]*z)/m+o/2,y:(d[1]*M+d[3]*z)/x+s/2,w:_/m,h:N/x,off:!_||p.matches(':disabled, [aria-disabled="true"]')}});const b=(p,g)=>On.some(M=>Math.abs(p[M]-g[M])>.3)||Math.abs(p.w-g.w)>.3;return u.length>0&&(u.length!==e.spots.length||e.spots.some((p,g)=>b(p,u[g])))},oi=(t,e)=>{const o=e.motion,{control:s,value:n}=e.settings(),a=n!==o.told&&o.clock>o.leftAt+.1;if(n===void 0||o.held||n===o.value&&!a||(o.value=n,n===o.told))return;o.told=n;const{settle:r}=Qt[s];if(s==="slider"){o.goal=K(n)*t.w,o.glideAt===1/0&&No(e,o.goal,r);return}o.index=K(Math.round(n),0,Math.max(e.spots.length-1,0)),o.asked=o.index,xt(o.w,Tt(e,o.index,o.lifted)[0],r),_o(e)},ni=(t,e)=>{const o=e.motion;if(o.held)return;const{control:s,value:n=o.told}=e.settings(),a=Do(o);s!=="slider"&&(o.index=K(Math.round(n),0,Math.max(e.spots.length-1,0)));const[r,c]=Tt(e,o.index,o.lifted),i=s==="slider"?K(n)*t.w:e.spots[o.index]?.x,u=(l,f)=>{Math.abs(f-l.target)<.01||(a?Te(l,f):xt(l,f,l.bounce))};i!==void 0&&u(o.x,i),u(o.w,r),u(o.h,c)},ws=(t,e,o)=>{const{control:s,width:n,height:a,inset:r}=e.settings(),c=[t.w,s,n,a,r].join();if(e.stale||e.fit!==c){const f=ei(t,e);e.motion&&(f||e.fit!==c)&&ni(t,e),f&&(e.copy.due=!0),e.fit=c}const i=e.motion??(e.motion=ti(t,e)),u=t.bend[0];oi(t,e),bs(t,e,{x:t.w/2*(1-u)+t.pull.x,y:u},Math.max(o-i.ahead,0)),i.ahead=Math.max(i.ahead-o,0);const l=!i.held&&Do(i);return l&&(Bo(i).forEach(f=>Te(f,f.target)),Object.assign(i,{clock:0,beatAt:Ut,ahead:0,liftedAt:-1/0,leftAt:-1/0}),Object.assign(i,{seen:null,pace:0,smooth:0,push:0})),e.full=Tt(e,i.index,!0)[1],e.body={x:Ae(t,e),w:Math.max(i.w.value,1),h:Math.max(i.h.value,1),sx:i.sx.value,sy:i.sy.value,rest:i.rest.value,out:i.out.value,face:i.face.value,magnify:i.magnify.value},s==="slider"&&Hr(t,e),!l},ys=({host:t,turn:e,w:o},s,n)=>{const{left:a,top:r,width:c,height:i}=t.getBoundingClientRect(),u=oe(e);return u[0]*(s-a-c/2)+u[2]*(n-r-i/2)+o/2},si=(t,e)=>{const o=ys(t,e.clientX,e.clientY);return[...t.lenses].filter(n=>n.motion&&!ao(n)).sort((n,a)=>Math.abs(Ae(t,n)-o)-Math.abs(Ae(t,a)-o))[0]},ai=(t,e)=>{const{metaKey:o,ctrlKey:s,shiftKey:n,altKey:a}=e,r=t.w&&!(o||s||n||a)?si(t,e):null;if(!r||r.motion.held)return;const c=r.motion,{control:i}=r.settings(),u=ye({control:i}),l=(p,g)=>ys(t,p,g),f=p=>{ht(),Jr(t,r,p-Ur-v.time/1e3)},d=is(t.content),h=d.length===r.spots.length?d.findIndex(p=>p.contains(e.target)):-1,m=e.timeStamp/1e3,x=l(e.clientX,e.clientY);if(!u&&r.spots[h<0?Je(r,x,!0):h].off)return;f(m),Gr(t,r,x,h,m);const b=c.index;r.release=as(e,(p,g,M)=>{f(M),Xr(t,r,l(p,g),M),u&&c.grabbed&&cn(t,r)},(p,g)=>{const M=p||ao(r);f(g),Vr(t,r,g,M),(!M||i==="switch")&&cn(t,r),!M&&(u||c.reach>Ze&&c.index!==b)&&Fr()},!0)},Mo=it.createContext(null),ri=it.createContext(null),ii=({backdrop:t})=>(it.useEffect(()=>{const e=t?.current||document.body,o=document.createElement("span");o.className="glass-surface__fps",o.style.position=e===document.body?"fixed":"absolute",o.dataset.glassFps="",e.append(o);let[s,n,a]=[0,0,0];const r=i=>{c=requestAnimationFrame(r),a++,(!n||i-n>1e3)&&([s,a]=[i,0]),n=i,!(i-s<500)&&(o.textContent=`${Math.round(a*1e3/(i-s))} fps`,[s,a]=[i,0])};let c=requestAnimationFrame(r);return()=>{cancelAnimationFrame(c),o.remove()}},[t]),null),Ms=({hostRef:t,pieces:e,look:o,backdrop:s,shape:n,showFps:a})=>{const r=it.useRef(null),c=it.useRef(null),i=it.useRef(null),u=it.useRef(o);return u.current=o,it.useEffect(()=>()=>{c.current?.destroy(),c.current=null},[t,e,n]),it.useEffect(()=>{const l=s?.current||document.documentElement;if(c.current?.page.root===l)return;c.current?.destroy();const f=Lr({host:t.current,canvas:r.current,pieces:e,root:l,shaped:!!n,material:()=>u.current,onPlain:x=>{const{content:b,bared:p,settings:g}=x;b.style.opacity="",x.bared=g().bare?{}:Rr(x,p,ts(u.current,x,n))}}),{url:d,outline:h=null,flat:m}=i.current||{};n&&d===n&&f.setOutline(h,m),c.current=f}),it.useEffect(()=>{if(!n)return;const l=t.current,f=new Image;let d=!1,h=0,m=0;const x=(g,M=!1)=>{i.current={url:n,outline:g,flat:M},c.current?.setOutline(g,M)},b=()=>{const{offsetWidth:g,offsetHeight:M}=l;!d||!g||!M||Math.abs(m*M-g)<1.5&&g<h*1.3||(h=g,m=g/M,un()?x(Ca(f,g,M,n)):x(null,!0))};/^(data|blob):/.test(n)||(f.crossOrigin="anonymous"),f.onload=()=>{d=!0,b()},f.onerror=()=>x(null),f.src=n;const p=new ResizeObserver(b);return p.observe(l),()=>{f.onload=null,f.onerror=null,p.disconnect()}},[n,t]),qt.jsxs("div",{className:"glass-surface__stage","data-glass-stage":"","aria-hidden":"true",children:[qt.jsx("canvas",{ref:r,className:"glass-surface__canvas"}),a&&qt.jsx(ii,{backdrop:s})]})},ci=it.forwardRef(({children:t,backdrop:e,merge:o=16,refraction:s=1,depth:n=20,zoom:a=1,dispersion:r=0,frost:c=10,saturation:i=1,brightness:u=1,shine:l=1,lightAngle:f=0,shadow:d=.5,followPointer:h=!1,showFps:m=!1,className:x="",...b},p)=>{const g=it.useRef(null),M=it.useMemo(()=>new Set,[]),z={refraction:s,depth:n,zoom:a,dispersion:r,frost:c,saturation:i,brightness:u,shine:l,lightAngle:f,shadow:d};return it.useImperativeHandle(p,()=>g.current,[]),it.useEffect(()=>ht()),qt.jsxs("div",{ref:g,...b,className:`glass-group ${x}`,"data-glass":"",children:[qt.jsx(Ms,{hostRef:g,pieces:M,look:{...z,followPointer:h,merge:o,cutout:!1},backdrop:e,showFps:m}),qt.jsx(Mo.Provider,{value:M,children:t})]})}),li=it.forwardRef(({children:t,width:e=200,height:o=80,borderRadius:s=28,shape:n,backdrop:a,refraction:r=1,depth:c=20,zoom:i=1,dispersion:u=0,frost:l=10,tint:f="auto",tintOpacity:d=.7,cutout:h=!1,bare:m=!1,saturation:x=1,brightness:b=1,shine:p=1,lightAngle:g=0,shadow:M=.5,elasticity:z=1,interactive:_=!0,followPointer:N=!1,adaptive:V=!0,intro:C=!0,introDelay:O=0,showFps:L=!1,className:X="",style:I,onPointerDown:W,...Y},ot)=>{const gt=it.useContext(Mo),Mt=it.useMemo(()=>new Set,[]),St=it.useMemo(()=>new Set,[]),kt=it.useRef(null),Dt=it.useRef(null),Gt=it.useRef(null),zt=it.useMemo(()=>({lenses:St,contentRef:Dt}),[St]),[Wt]=it.useState(C&&!m?O:null),[ne,Nt]=it.useState(null),se={borderRadius:s,tint:f,tintOpacity:d,elasticity:z,interactive:_,bare:m,adaptive:V&&!m},Xt=it.useRef(se);Xt.current=se;const ut={refraction:r,depth:c,zoom:i,dispersion:u,frost:l,saturation:x,brightness:b,shine:p,lightAngle:g,shadow:M};it.useImperativeHandle(ot,()=>kt.current,[]),it.useEffect(()=>{const Et=gt||Mt,y=Ir({host:kt.current,content:Dt.current,settings:()=>Xt.current,lenses:St,onInk:Nt,delay:Wt});return Gt.current=y,Et.add(y),()=>{Et.delete(y),y.leave(),ht()}},[gt,Mt,St,Wt]),it.useEffect(()=>ht());const Zt=Et=>{W?.(Et);const y=Gt.current;!y||Et.button||Et.defaultPrevented||kt.current.contains(Et.target)&&(_&&!m&&Br(y,Et),ai(y,Et))};return qt.jsxs("div",{ref:kt,...Y,className:`glass-surface ${X}`,style:{borderRadius:n?void 0:s,...I,width:e,height:o},onPointerDown:Zt,"data-glass":"","data-ink":V&&!m&&ne||void 0,children:[!gt&&qt.jsx(Ms,{hostRef:kt,pieces:Mt,look:{...ut,followPointer:N,merge:0,cutout:h},backdrop:a,shape:n,showFps:L}),qt.jsx("div",{ref:Dt,className:"glass-surface__content",style:Wt===null?void 0:{opacity:0},children:qt.jsx(ri.Provider,{value:zt,children:qt.jsx(Mo.Provider,{value:null,children:t})})})]})});ci.displayName="GlassGroup";li.displayName="GlassSurface";export{li as G};
