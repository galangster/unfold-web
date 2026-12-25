import { LightScreen, ScreenBar } from "../screen";

export default class PropheticScreen extends LightScreen {
  src(){ return "precision highp float;\nuniform vec2 u_size;\nuniform float u_t;\nuniform float u_px;\nuniform vec3 u_line;\nuniform vec3 u_light;\nuniform vec3 u_page;\nuniform float u_paper;\nfloat ink(float d, float w) { return clamp((w * 0.5 + u_px * 0.5 - d) / u_px, 0.0, 1.0); }\nfloat comet(float s, float tail) {\n  float p = fract(s);\n  return pow(p, tail) * (1.0 - smoothstep(0.90, 1.0, p));\n}\nfloat ends(float x) { return smoothstep(0.0, 0.16, x) * (1.0 - smoothstep(0.84, 1.0, x)); }\nvec3 grain(vec2 p) { return vec3((fract(52.9829189 * fract(dot(p / u_px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0); }\nvec4 lay(vec2 p, float glow, float line) {\n  vec3 col = mix(u_page, u_light, clamp(glow, 0.0, 1.0));\n  col = mix(col, u_line, clamp(line, 0.0, 1.0));\n  return vec4(col + grain(p), 1.0);\n}\nfloat hash(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }\nfloat stars(vec2 p, float t) {\n  vec2 cell = floor(p / 46.0);\n  vec2 inside = (fract(p / 46.0) - 0.5) * 46.0 - (vec2(hash(cell), hash(cell + 7.3)) - 0.5) * 34.0;\n  float s = step(0.66, hash(cell + 3.1)) * (1.0 - smoothstep(0.4, 1.1, length(inside)));\n  return s * (0.22 + 0.4 * hash(cell + 5.7)) * (0.75 + 0.25 * sin(t * 1.1 + hash(cell) * 40.0));\n}\nvec3 sunlit(vec3 col, vec2 p, vec2 at, float on, float soft) {\n  float r = length(p - at);\n  col = mix(col, u_light, on * (0.40 * exp(-r * r / 32000.0) + 0.42 * exp(-r / (30.0 + soft * 3.0))));\n  return mix(col, vec3(1.0, 0.965, 0.88), on * (1.0 - smoothstep(4.0 - soft * 0.4, 20.0 + soft, r)) * (1.0 - soft * 0.03));\n}\nuniform float u_focus;\nfloat crestOf(float k, float x) {\n  if (k < 0.5) return 604.0 - 30.0 * sin(x * 5.2 + 0.4) - 12.0 * sin(x * 9.4 + 2.0);\n  if (k < 1.5) return 484.0 - 30.0 * sin(x * 6.4 - 1.5) - 10.0 * sin(x * 3.1 + 1.0);\n  return 392.0 - 26.0 * sin(x * 5.6 + 2.6) - 9.0 * sin(x * 11.0 + 0.6);\n}\nvec4 page(vec2 p) {\n  float x = p.x / u_size.x;\n  float far = abs(2.0 - u_focus);\n  vec2 at = vec2(u_size.x * 0.5, 306.0 - u_focus * 4.0);\n  vec3 col = u_page + u_light * stars(p, u_t) * 0.6;\n  col = sunlit(col, p, at, 0.72 + 0.28 * smoothstep(0.0, 2.0, u_focus), far * 6.0);\n  for (int j = 2; j >= 0; j--) {\n    float k = float(j);\n    float off = abs(k - u_focus); float soft = off * 5.0;\n    float move = u_focus * (k < 0.5 ? 26.0 : k < 1.5 ? 11.0 : 2.0);\n    float c = crestOf(k, x) + move;\n    float under = smoothstep(-0.5 - soft, 0.5 + soft, p.y - c);\n    vec3 land = mix(u_page, u_light, (k < 0.5 ? 0.012 : k < 1.5 ? 0.05 : 0.12) * exp(-max(p.y - c, 0.0) / 60.0) + (k < 0.5 ? 0.0 : 0.02 * k));\n    float lines = 0.0;\n    for (int q = 0; q < 7; q++) {\n      float i = float(q); float n = i / 6.0;\n      float swell = sin(x * (5.0 - n) + u_t * 0.16 + i * 0.8 + k) * 3.0 * n;\n      float f = c + i * (9.0 + i * 1.7) * (k < 0.5 ? 0.62 : 1.0) + swell;\n      float slope = (crestOf(k, x + 0.0026) - crestOf(k, x)) / 1.014;\n      float d = abs(p.y - f) / sqrt(1.0 + slope * slope);\n      float run = comet(x * 0.5 * (mod(i + k, 2.0) < 1.0 ? 1.0 : -1.0) - u_t * 0.036 + i * 0.381 + k * 0.21, 5.0);\n      float w = 0.7 + soft * 0.8;\n      float hair = mix(ink(d, q == 0 ? 1.3 : 1.0), exp(-d * d / (w * w * 2.0)) / (1.0 + soft * 0.85), smoothstep(0.0, 0.12, off));\n      lines = max(lines, hair * ((q == 0 ? 0.62 : 0.22) + run * 0.75) * (1.0 - n * 0.92) * mix(1.0, 0.75, min(off, 1.0)));\n    }\n    col = mix(col, mix(land, u_light, lines), under);\n  }\n  return vec4(col + grain(p), 1.0);\n}\n\nvoid main(){ gl_FragColor=page(vec2(gl_FragCoord.x*u_px,u_size.y-gl_FragCoord.y*u_px)); }"; }

  start(){ return {p:0,w:0}; }
  live(c,dt){ return {w:this.state.w+dt}; }
  demo(c){ const u=c%12; return {p:u<9?this.sm(1.4,2.8,u)+this.sm(5,6.4,u):2*(1-this.sm(10,11.6,u))}; }
  view(s){
    const p=s.p, T=[['Then','“The people walking in darkness have seen a great light.”','Isaiah 9:2, BSB. Galilee had been invaded.'],['Fulfilled','Jesus moves to Galilee, and Matthew quotes this line.','Matthew 4:13–16'],['Still ahead','A morning when no one is left walking in the dark.','What we are waiting for']];
    const d=this.drag((q,o,f)=>{ if(f) this.p0=this.state.p; this.setState({p:this.clamp(this.p0+(o.y-q.y)/150,0,2)}); },(q,o,v)=>this.go({p:this.step(this.state.p,-v.y,0,2)},500));
    const Y=[588,478,392], i=Math.min(1,Math.floor(p)), y=this.mix(Y[i],Y[i+1],p-i), sc=1.12-.08*Math.sin((p-i)*Math.PI);
    return { ...d, gl:{u_t:s.w+3,u_focus:p}, pct:Math.round(p*50), keys:e=>{ const k={ArrowUp:1,ArrowDown:-1}[e.key]; if(k){ this.wake(); this.go({p:this.clamp(Math.round(p)+k,0,2)},700); } }, ring:'translate(195 '+y+') scale('+sc+') rotate('+(p*45)+')',
      ts:T.map((t,k)=>({h:t[0],t:t[1],r:t[2],o:this.clamp(1-Math.abs(k-p)*2),b:Math.min(8,Math.abs(k-p)*12)})), cue:p>1.9?'Near hills, far hills, one light.':'Swipe up to focus on the hills farther away.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <canvas ref={v.sheet} aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "390px", height: "844px" }} />
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.ts?.map((t, i) => (
              <div key={t.key ?? i} style={{ position: "absolute", left: "30px", right: "30px", top: "664px", textAlign: "center", opacity: t.o, filter: `blur(${t.b}px)`, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "600 15px/20px var(--font-sans), system-ui, sans-serif", color: "#F3D390" }}>{t.h}</p>
                <p style={{ margin: "8px 0 0", font: "400 27px/33px var(--font-serif), Georgia, serif", textWrap: "balance" }}>{t.t}</p>
                <p style={{ margin: "8px 0 0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", textWrap: "balance" }}>{t.r}</p>
              </div>
            ))}
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              <g transform={v.ring}><circle r="33" fill="none" stroke="#FFF6E0" strokeWidth="1.6" strokeDasharray="22 30" strokeDashoffset="11" /><circle r="2.6" fill="#FFF6E0" /></g>
            </svg>
            <div role="slider" tabIndex="0" aria-label="Change the focus" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Near hills and far hills</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Isaiah 9:2 and Matthew 4:16, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>The people walking in darkness have seen a great light; on those living in the land of the shadow of death, a light has dawned. the people living in darkness have seen a great light; on those living in the land of the shadow of death, a light has dawned.”</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>From a distance, two mountains can look like one. Prophets often saw it that way. There was help for their own people, and something much bigger behind it.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Ask three questions. What did it mean then? Where did it come true? What are we still waiting for?</p>
          </div>
        ) : null}
        <ScreenBar title="Prophetic literature" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
