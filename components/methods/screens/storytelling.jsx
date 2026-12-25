import { LightScreen, ScreenBar } from "../screen";

export default class StorytellingScreen extends LightScreen {
  src(){ return "precision highp float;\nuniform vec2 u_size;\nuniform float u_t;\nuniform float u_px;\nuniform vec3 u_line;\nuniform vec3 u_light;\nuniform vec3 u_page;\nuniform float u_paper;\nfloat ink(float d, float w) { return clamp((w * 0.5 + u_px * 0.5 - d) / u_px, 0.0, 1.0); }\nfloat comet(float s, float tail) {\n  float p = fract(s);\n  return pow(p, tail) * (1.0 - smoothstep(0.90, 1.0, p));\n}\nfloat ends(float x) { return smoothstep(0.0, 0.16, x) * (1.0 - smoothstep(0.84, 1.0, x)); }\nvec3 grain(vec2 p) { return vec3((fract(52.9829189 * fract(dot(p / u_px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0); }\nvec4 lay(vec2 p, float glow, float line) {\n  vec3 col = mix(u_page, u_light, clamp(glow, 0.0, 1.0));\n  col = mix(col, u_line, clamp(line, 0.0, 1.0));\n  return vec4(col + grain(p), 1.0);\n}\nfloat hash(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }\nfloat stars(vec2 p, float t) {\n  vec2 cell = floor(p / 46.0);\n  vec2 inside = (fract(p / 46.0) - 0.5) * 46.0 - (vec2(hash(cell), hash(cell + 7.3)) - 0.5) * 34.0;\n  float s = step(0.66, hash(cell + 3.1)) * (1.0 - smoothstep(0.4, 1.1, length(inside)));\n  return s * (0.22 + 0.4 * hash(cell + 5.7)) * (0.75 + 0.25 * sin(t * 1.1 + hash(cell) * 40.0));\n}\nvec3 sunlit(vec3 col, vec2 p, vec2 at, float on, float soft) {\n  float r = length(p - at);\n  col = mix(col, u_light, on * (0.40 * exp(-r * r / 32000.0) + 0.42 * exp(-r / (30.0 + soft * 3.0))));\n  return mix(col, vec3(1.0, 0.965, 0.88), on * (1.0 - smoothstep(4.0 - soft * 0.4, 20.0 + soft, r)) * (1.0 - soft * 0.03));\n}\nuniform vec2 u_base;\nvec4 page(vec2 p) {\n  vec3 col = u_page + u_light * stars(p, u_t) * 0.35 * (1.0 - smoothstep(120.0, 420.0, p.y));\n  float breath = 1.0 + 0.05 * sin(u_t * 1.7) + 0.03 * sin(u_t * 2.9 + 1.0);\n  vec2 g = (p - u_base + vec2(0.0, 40.0)) / vec2(1.0, 1.15); float r = length(g);\n  vec3 ember = mix(u_light, vec3(0.93, 0.55, 0.22), 0.45);\n  col = mix(col, ember, (0.34 * exp(-r * r / 26000.0) + 0.26 * exp(-r / 60.0)) * breath);\n  vec2 e = vec2(p.x - u_base.x, (p.y - u_base.y - 4.0) * 4.6); float er = length(e);\n  float m = (er - 66.0) / 34.0; float id = floor(m + 0.5);\n  float ground = ink(abs(m - id) * 34.0 / (1.0 + 3.6 * abs(e.y) / max(er, 1.0)), 1.0) * step(-0.5, m) * smoothstep(0.0, 6.0, p.y - u_base.y + 10.0 + er * 0.1);\n  ground *= (0.12 + 0.6 * comet(atan(e.y, e.x) / 6.2831853 - u_t * 0.036 + id * 0.381, 5.0)) * exp(-er / 130.0);\n  float h = (u_base.y - p.y) / 176.0;\n  float lines = 0.0; float body = 0.0;\n  if (h > -0.02 && h < 1.25) {\n    float hh = clamp(h, 0.0, 1.25);\n    float sway = (sin(hh * 4.2 - u_t * 1.3) * 9.0 + sin(hh * 7.5 - u_t * 2.1 + 1.3) * 4.5) * hh;\n    float env = 47.0 * pow(sin(3.14159265 * min(1.0, pow(hh + 0.035, 0.58) * 0.94)), 1.1);\n    float bx = (p.x - u_base.x - sway) / max(env, 1.0);\n    body = exp(-bx * bx * 2.4) * (1.0 - smoothstep(0.05, 1.02, hh)) * smoothstep(-0.02, 0.05, h);\n    for (int k = 0; k < 13; k++) {\n      float i = float(k); float n = i / 6.0 - 1.0;\n      float tall = 1.18 - 0.55 * n * n + 0.10 * sin(u_t * 1.2 + i * 2.4);\n      float hk = hh / tall;\n      float ek = 47.0 * pow(sin(3.14159265 * min(1.0, pow(hk + 0.035, 0.58) * 0.94)), 1.1);\n      float cross = sin(hh * 5.0 - u_t * 0.7 + i * 1.9) * 0.16;\n      float x = u_base.x + sway + ek * (n + cross * (1.0 - n * n) * 2.0);\n      float lean = 0.35 + 0.8 * abs(n) * (hk < 0.12 ? 1.6 : 0.6);\n      float d = abs(p.x - x) / sqrt(1.0 + lean * lean);\n      float run = comet(hk * 0.75 - u_t * 0.26 + i * 0.381, 2.6);\n      float there = (1.0 - smoothstep(0.72, 1.0, hk)) * smoothstep(-0.02, 0.03, h);\n      lines = max(lines, (ink(d, 1.2) * (0.34 + run * 0.8) + exp(-d * d / 9.0) * run * 0.30) * there);\n    }\n  }\n  col = mix(col, vec3(0.95, 0.60, 0.26), body * 0.52 * breath);\n  float heart = length((p - u_base + vec2(0.0, 26.0)) / vec2(1.0, 1.5));\n  col = mix(col, vec3(1.0, 0.94, 0.80), exp(-heart * heart / 330.0) * 0.86);\n  col = mix(col, mix(vec3(0.98, 0.72, 0.36), vec3(1.0, 0.93, 0.76), body), lines);\n  col = mix(col, u_light, ground);\n  return vec4(col + grain(p), 1.0);\n}\n\nvoid main(){ gl_FragColor=page(vec2(gl_FragCoord.x*u_px,u_size.y-gl_FragCoord.y*u_px)); }"; }

  start(){ return {n:0,p:0,w:0}; }
  live(c,dt){ return {w:this.state.w+dt}; }
  demo(c){ const n=Math.floor((c%27)/3), k=(c%27)/3-n, p=n+this.sm(.72,1,k); return {p:Math.min(8,p)}; }
  view(s){
    const L=[['There was a man who sat by the road out of Jericho. His name was Bartimaeus.','From Mark 10:46'],['He knew people by their sandals.','We are imagining this'],['Then a big crowd came, and somebody said the name Jesus.','From Mark 10:47'],['“Son of David, have mercy on me!”','Mark 10:47, BSB',1],['They told him to be quiet. He shouted louder.','From Mark 10:48'],['And Jesus stopped.','From Mark 10:49'],['He threw off his cloak and jumped up. It may have been all he owned.','Mark 10:50. The second part is a guess.'],['“What do you want Me to do for you?”','Mark 10:51, BSB',1],['He asks you, too. What would you say?','']];
    const t=s.w, p=s.p, last=p>7.5;
    return { ls:L.map((l,i)=>{ const q=p-i; return {t:l[0],k:l[1],c:l[2]?'#F3D390':'#F5F0EB',o:q>=0?1-this.sm(0,.42,q):this.sm(-.5,0,q),y:q>=0?-q*70:-q*46}; }), gl:{u_t:s.w+3,u_base:[195,772]},
      emb:Array.from({length:14},(_,i)=>{ const u=(t*.13+i*.0714)%1; return {x:195+Math.sin(i*2.4)*34+Math.sin(u*7+i)*(10+34*u),y:700-u*420,r:1.7-u*.9,o:this.sm(0,.1,u)*(1-u)*.9}; }),
      cue:last?'Tap to hear it again.':'Sit down by the fire. Tap for the next line.',
      next:()=>{ const n=Math.round(this.state.touched?this.state.n:this.state.p), m=n>=8?0:n+1; this.wake({n:m}); this.go({p:m},900); } };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <canvas ref={v.sheet} aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "390px", height: "844px" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              {v.emb?.map((e, i) => (
                <circle key={e.key ?? i} cx={e.x} cy={e.y} r={e.r} fill="#FFC878" opacity={e.o} />
              ))}
              <g strokeLinecap="round">
                <path d="M150 790 L238 770" stroke="#8A6231" strokeWidth="13" />
                <path d="M150 790 L238 770" stroke="#1E150C" strokeWidth="11" />
                <path d="M240 790 L152 770" stroke="#B98645" strokeWidth="13" />
                <path d="M240 790 L152 770" stroke="#2A1D10" strokeWidth="11" />
              </g>
            </svg>
            {v.ls?.map((l, i) => (
              <div key={l.key ?? i} style={{ position: "absolute", left: "34px", right: "34px", top: "176px", height: "400px", display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", opacity: l.o, transform: `translateY(${l.y}px)`, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 32px/40px var(--font-serif), Georgia, serif", textWrap: "balance", color: l.c }}>{l.t}</p>
                <p style={{ margin: "10px 0 0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)" }}>{l.k}</p>
              </div>
            ))}
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <button onClick={v.next} aria-label="Hear the next line" style={{ position: "absolute", left: "0", top: "98px", width: "390px", height: "746px", border: "0", padding: "0", background: "none", cursor: "pointer", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>He threw off his cloak</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Mark 10:46–52, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Next, they came to Jericho. And as Jesus and His disciples were leaving Jericho with a large crowd, a blind beggar named Bartimaeus, the son of Timaeus, was sitting beside the road. When he heard that it was Jesus of Nazareth, he began to cry out, “Jesus, Son of David, have mercy on me!” Many people admonished him to be silent, but he cried out all the louder, “Son of David, have mercy on me!” Jesus stopped and said, “Call him.” So they called the blind man. “Take courage!” they said. “Get up! He is calling for you.” Throwing off his cloak, Bartimaeus jumped up and came to Jesus. “What do you want Me to do for you?” Jesus asked. “Rabboni,” said the blind man, “let me see again.” “Go,” said Jesus, “your faith has healed you.” And immediately he received his sight and followed Jesus along the road.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>A blind man, a loud crowd and a road out of Jericho. Someone told him to be quiet. He got louder.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Jesus asked what he wanted. It is a good question to sit with tonight. What do you want Him to do for you?</p>
          </div>
        ) : null}
        <ScreenBar title="Storytelling" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
