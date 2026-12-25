import { LightScreen, ScreenBar } from "../screen";

export default class PoetryScreen extends LightScreen {
  src(){ return "precision highp float;\nuniform vec2 u_size;\nuniform float u_t;\nuniform float u_px;\nuniform vec3 u_line;\nuniform vec3 u_light;\nuniform vec3 u_page;\nuniform float u_paper;\nfloat ink(float d, float w) { return clamp((w * 0.5 + u_px * 0.5 - d) / u_px, 0.0, 1.0); }\nfloat comet(float s, float tail) {\n  float p = fract(s);\n  return pow(p, tail) * (1.0 - smoothstep(0.90, 1.0, p));\n}\nfloat ends(float x) { return smoothstep(0.0, 0.16, x) * (1.0 - smoothstep(0.84, 1.0, x)); }\nvec3 grain(vec2 p) { return vec3((fract(52.9829189 * fract(dot(p / u_px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0); }\nvec4 lay(vec2 p, float glow, float line) {\n  vec3 col = mix(u_page, u_light, clamp(glow, 0.0, 1.0));\n  col = mix(col, u_line, clamp(line, 0.0, 1.0));\n  return vec4(col + grain(p), 1.0);\n}\nuniform float u_split;\nuniform float u_morning;\nuniform float u_top;\nuniform vec3 u_paperTone;\nuniform vec3 u_gold;\nuniform vec3 u_deep;\nfloat hash(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }\nvec4 page(vec2 p) {\n  float x = p.x / u_size.x;\n  float day = smoothstep(-0.5, 0.5, (p.x - u_split) / max(u_px, 0.34));\n  float tall = u_size.y - u_top;\n  float crest = u_top + 34.0 * cos((x - 0.56) * 4.6) * -1.0 + 34.0;\n  vec2 sunAt = vec2(u_size.x * 0.56, u_top + 60.0 - u_morning * 104.0);\n  float away = length(p - sunAt);\n  vec3 gold = min(u_gold * vec3(1.22, 1.16, 1.12), vec3(1.0));\n  vec3 dawn = mix(u_paperTone, gold, 0.16 + 0.52 * smoothstep(0.1, 1.0, p.y / u_size.y));\n  dawn = mix(dawn, u_paperTone, exp(-away * away / 26000.0) * 0.75);\n  float sun = (1.0 - smoothstep(22.0, 27.0, away));\n  dawn = mix(dawn, vec3(1.0), max(sun, exp(-away / 26.0) * 0.7) * smoothstep(0.04, 0.4, u_morning));\n  vec2 cell = floor(p / 46.0);\n  vec2 inside = (fract(p / 46.0) - 0.5) * 46.0 - (vec2(hash(cell), hash(cell + 7.3)) - 0.5) * 34.0;\n  float star = step(0.66, hash(cell + 3.1)) * (1.0 - smoothstep(0.4, 1.1, length(inside)));\n  star *= (0.22 + 0.4 * hash(cell + 5.7)) * (0.75 + 0.25 * sin(u_t * 1.1 + hash(cell) * 40.0));\n  float aside = (p.x - u_size.x * 0.56) / (u_size.x * 0.5);\n  float warm = exp(-aside * aside) * exp(-abs(p.y - u_top - 40.0) / 90.0);\n  vec3 dark = u_page + u_light * (star * step(p.y, crest) + warm * 0.10);\n  float lines = 0.0;\n  float under = smoothstep(-0.5, 0.5, (p.y - crest) / max(u_px, 0.34));\n  for (int k = 0; k < 9; k++) {\n    float i = float(k); float n = i / 8.0;\n    float swell = sin(x * (4.2 - n * 1.6) + u_t * (0.20 - n * 0.06) + i * 0.7) * 5.0 * n + sin(x * 7.4 - u_t * 0.16 + i * 1.3) * 2.2 * n;\n    float f = mix(crest, u_top + 40.0, n * 0.75) + i * (15.0 + i * 1.5) + swell;\n    float d = abs(p.y - f);\n    if (d < 9.0) {\n      float run = comet(x * 0.5 * (mod(i, 2.0) < 1.0 ? 1.0 : -1.0) - u_t * 0.04 + i * 0.381, 5.0);\n      float fade = 1.0 - smoothstep(0.5, 1.0, n);\n      lines = max(lines, (ink(d, k == 0 ? 1.2 : 1.0) * (0.26 + run * 0.74) + exp(-d * d / 10.0) * run * 0.20) * fade);\n    }\n  }\n  dark = mix(mix(dark, u_page + u_light * 0.045, under), u_light, lines);\n  dawn = mix(mix(dawn, mix(u_paperTone, gold, 0.62), under), u_deep, lines * 0.85);\n  float back = u_split - p.x;\n  float open = smoothstep(0.0, 14.0, u_split) * smoothstep(0.0, 6.0, u_size.x - u_split + 6.0);\n  dark = mix(dark, u_gold, exp(-max(back, 0.0) / 34.0) * 0.42 * open);\n  float beam = exp(-abs(back) / 1.4) * (0.55 + 0.45 * comet(p.y / u_size.y * 0.8 - u_t * 0.085, 3.0)) * open;\n  vec3 col = mix(mix(dark, dawn, day), vec3(1.0), beam * 0.9);\n  return vec4(col + grain(p), 1.0);\n}\n\nvoid main(){ gl_FragColor=page(vec2(gl_FragCoord.x*u_px,u_size.y-gl_FragCoord.y*u_px)); }"; }

  start(){ return {p:.86,w:0}; }
  demo(c){ const u=c%11; return {p:.86-.56*this.sm(1.4,5,u)*(1-this.sm(7.4,10.4,u))}; }
  live(c,dt){ return {w:this.state.w+dt}; }
  view(s){
    const p=s.p, d=this.drag((q,o,f)=>{ if(f){ this.p0=this.state.p; return; } this.setState({p:this.clamp(this.p0+(q.x-o.x)/390)}); },(q,o,v)=>{ const p=this.state.p, tap=Math.hypot(q.x-o.x,q.y-o.y)<6; if(tap?p>.04:v.x<-.5||(v.x<.5&&p<.4)) this.go({p:0},900); else if(tap||v.x>.5||p>.86) this.go({p:.86},800); });
    const r=1-this.sm(.01,.1,p);
    return { ...d, gl:{u_t:s.w+3,u_split:p*390,u_morning:1-p,u_top:608,u_paperTone:[.98,.969,.949],u_gold:[.784,.647,.361],u_deep:[.47,.376,.169]},
      pct:Math.round(100-p*100), keys:e=>{ const k={ArrowLeft:-.2,ArrowRight:.2}[e.key]; if(k){ this.wake(); this.go({p:this.clamp(p+k,0,.86)},400); } }, cx:p*390, rx:390-p*390, ko:this.clamp(p*12), ro:r, ry:8*(1-r),
      cue:p<.08?'The same God is in both halves.':p<.6?'Every dark line has an answer.':'Slide the morning across.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <canvas ref={v.sheet} aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "390px", height: "844px" }} />
            <div style={{ position: "absolute", inset: "0", clipPath: `inset(0 ${v.rx}px 0 0)`, pointerEvents: "none" }}>
              <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.7)", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
              <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.7)", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
              <p style={{ position: "absolute", left: "28px", top: "226px", margin: "0", whiteSpace: "nowrap", font: "400 31px/38px var(--font-serif), Georgia, serif", color: "#F5F0EB" }}>Weeping may stay the night,</p>
              <p style={{ position: "absolute", left: "28px", top: "324px", margin: "0", whiteSpace: "nowrap", font: "400 31px/38px var(--font-serif), Georgia, serif", color: "#F5F0EB" }}>For His anger is fleeting,</p>
              <p style={{ position: "absolute", left: "28px", top: "422px", margin: "0", whiteSpace: "nowrap", font: "400 31px/38px var(--font-serif), Georgia, serif", color: "#F5F0EB" }}>You turned my mourning</p>
              <p style={{ position: "absolute", left: "28px", top: "506px", margin: "0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.7)" }}>Psalm 30:5, 11, BSB</p>
            </div>
            <div style={{ position: "absolute", inset: "0", clipPath: `inset(0 0 0 ${v.cx}px)`, pointerEvents: "none" }}>
              <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.72)", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
              <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.72)", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
              <p style={{ position: "absolute", left: "28px", top: "226px", margin: "0", whiteSpace: "nowrap", font: "400 31px/38px var(--font-serif), Georgia, serif", color: "#1C1710" }}>but joy comes in the morning.</p>
              <p style={{ position: "absolute", left: "28px", top: "200px", margin: "0", whiteSpace: "nowrap", font: "400 21px/26px var(--font-serif), Georgia, serif", color: "rgba(28,23,16,.72)", opacity: v.ro, transform: `translateY(${v.ry}px)` }}>Weeping may stay the night,</p>
              <p style={{ position: "absolute", left: "28px", top: "324px", margin: "0", whiteSpace: "nowrap", font: "400 31px/38px var(--font-serif), Georgia, serif", color: "#1C1710" }}>but His favor lasts a lifetime.</p>
              <p style={{ position: "absolute", left: "28px", top: "298px", margin: "0", whiteSpace: "nowrap", font: "400 21px/26px var(--font-serif), Georgia, serif", color: "rgba(28,23,16,.72)", opacity: v.ro, transform: `translateY(${v.ry}px)` }}>For His anger is fleeting,</p>
              <p style={{ position: "absolute", left: "28px", top: "422px", margin: "0", whiteSpace: "nowrap", font: "400 31px/38px var(--font-serif), Georgia, serif", color: "#1C1710" }}>into dancing;</p>
              <p style={{ position: "absolute", left: "28px", top: "396px", margin: "0", whiteSpace: "nowrap", font: "400 21px/26px var(--font-serif), Georgia, serif", color: "rgba(28,23,16,.72)", opacity: v.ro, transform: `translateY(${v.ry}px)` }}>You turned my mourning</p>
              <p style={{ position: "absolute", left: "28px", top: "506px", margin: "0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.72)" }}>Psalm 30:5, 11, BSB</p>
            </div>
            <div style={{ position: "absolute", top: "580px", left: "-28px", width: "56px", height: "56px", borderRadius: "99px", background: "#FFFCF5", boxShadow: "0 6px 24px rgba(60,40,10,.28), 0 0 34px 6px rgba(248,214,150,.42)", display: "grid", placeItems: "center", color: "#4A3818", transform: `translateX(${v.cx}px)`, opacity: v.ko, pointerEvents: "none" }}>
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 8l-5 5 5 5M17 8l5 5-5 5" /></svg>
            </div>
            <div role="slider" tabIndex="0" aria-label="Bring the morning across" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>The second line answers the first</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Psalm 30:5, 11, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>For His anger is fleeting, but His favor lasts a lifetime. Weeping may stay the night, but joy comes in the morning. You turned my mourning into dancing; You peeled off my sackcloth and clothed me with joy,</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Hebrew poetry does not rhyme sounds. It pairs ideas. One line speaks, and the next one answers it.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Here every pair turns from night to morning. The night is real. It is also the first half.</p>
          </div>
        ) : null}
        <ScreenBar title="Poetry and Psalms" color="#DEE0E2" blend v={v} />
      </div>
    );
  }
}
