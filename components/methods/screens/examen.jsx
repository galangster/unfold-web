import { Fragment } from "react";
import { LightScreen, ScreenBar } from "../screen";

export default class ExamenScreen extends LightScreen {
  swaps = ["cue", "ask"];

  src(){ return "precision highp float;\nuniform vec2 u_size;\nuniform float u_t;\nuniform float u_px;\nuniform vec3 u_line;\nuniform vec3 u_light;\nuniform vec3 u_page;\nuniform float u_paper;\nfloat ink(float d, float w) { return clamp((w * 0.5 + u_px * 0.5 - d) / u_px, 0.0, 1.0); }\nfloat comet(float s, float tail) {\n  float p = fract(s);\n  return pow(p, tail) * (1.0 - smoothstep(0.90, 1.0, p));\n}\nfloat ends(float x) { return smoothstep(0.0, 0.16, x) * (1.0 - smoothstep(0.84, 1.0, x)); }\nvec3 grain(vec2 p) { return vec3((fract(52.9829189 * fract(dot(p / u_px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0); }\nvec4 lay(vec2 p, float glow, float line) {\n  vec3 col = mix(u_page, u_light, clamp(glow, 0.0, 1.0));\n  col = mix(col, u_line, clamp(line, 0.0, 1.0));\n  return vec4(col + grain(p), 1.0);\n}\nfloat hash(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }\nfloat stars(vec2 p, float t) {\n  vec2 cell = floor(p / 46.0);\n  vec2 inside = (fract(p / 46.0) - 0.5) * 46.0 - (vec2(hash(cell), hash(cell + 7.3)) - 0.5) * 34.0;\n  float s = step(0.66, hash(cell + 3.1)) * (1.0 - smoothstep(0.4, 1.1, length(inside)));\n  return s * (0.22 + 0.4 * hash(cell + 5.7)) * (0.75 + 0.25 * sin(t * 1.1 + hash(cell) * 40.0));\n}\nvec3 sunlit(vec3 col, vec2 p, vec2 at, float on, float soft) {\n  float r = length(p - at);\n  col = mix(col, u_light, on * (0.40 * exp(-r * r / 32000.0) + 0.42 * exp(-r / (30.0 + soft * 3.0))));\n  return mix(col, vec3(1.0, 0.965, 0.88), on * (1.0 - smoothstep(4.0 - soft * 0.4, 20.0 + soft, r)) * (1.0 - soft * 0.03));\n}\nuniform vec2 u_sun;\nuniform float u_level;\nuniform float u_high;\nvec4 page(vec2 p) {\n  float below = smoothstep(-0.5, 0.5, (p.y - u_level) / max(u_px, 0.34));\n  float on = 0.62 + 0.38 * u_high;\n  vec3 sky = u_page + u_light * stars(p, u_t) * (1.0 - u_high) * 0.8;\n  sky = sunlit(sky, p, u_sun, on, 0.0);\n  vec2 v = p - u_sun; float r = length(v);\n  float gap = 44.0; float m = (r - 52.0) / gap; float id = floor(m + 0.5); float d = abs(m - id) * gap;\n  float turn = mod(id, 2.0) < 1.0 ? 1.0 : -1.0;\n  float run = comet(atan(v.y, v.x) / 6.2831853 * turn - u_t * 0.032 + id * 0.381, 5.0);\n  float ring = ink(d, 1.0) * (0.08 + run * 0.5) * step(-0.5, m) * exp(-r / 170.0);\n  vec2 a = p - vec2(u_size.x * 0.5, u_level);\n  float path = ink(abs(length(a) - 152.0), 1.0) * (0.26 + 0.6 * comet(atan(-a.y, -a.x) / 3.14159265 * 0.5 - u_t * 0.036, 5.0));\n  sky = mix(sky, u_light, max(ring, path));\n  vec3 sea = u_page;\n  float lines = 0.0;\n  for (int k = 0; k < 8; k++) {\n    float i = float(k); float f = u_level + 3.0 + i * (4.0 + i * 1.15) + sin(p.x * 0.018 + u_t * 0.5 + i * 1.7) * 0.25 * i;\n    float dd = abs(p.y - f);\n    float wide = (26.0 + i * 13.0) * (1.0 + 0.22 * sin(i * 2.4 + u_t * 0.8));\n    float path2 = (p.x - u_sun.x) / wide;\n    float g = comet(p.x / u_size.x * 0.5 * (mod(i, 2.0) < 1.0 ? 1.0 : -1.0) - u_t * 0.036 + i * 0.381, 5.0);\n    lines = max(lines, ink(dd, 1.0) * (0.10 + exp(-path2 * path2) * 0.85 * on + g * 0.3) * ends(p.x / u_size.x) * (1.0 - i / 8.5));\n  }\n  float s = (p.x - u_sun.x) / 150.0;\n  sea = mix(sea, u_light, exp(-s * s) * exp(-(p.y - u_level) / 34.0) * 0.20 * on);\n  sea = mix(sea, u_light, lines);\n  vec3 col = mix(sky, sea, below);\n  col = mix(u_page, col, smoothstep(0.0, 150.0, p.y));\n  return vec4(col + grain(p), 1.0);\n}\n\nvoid main(){ gl_FragColor=page(vec2(gl_FragCoord.x*u_px,u_size.y-gl_FragCoord.y*u_px)); }"; }

  start(){ return {t:.86,a:null,b:null,w:0}; }
  live(c,dt){ return {w:this.state.w+dt}; }
  demo(c){ return {t:.5+.36*Math.cos(c*.42)}; }
  xy(t){ const th=Math.PI*(1-t); return {x:195+152*Math.cos(th),y:524-152*Math.sin(th)}; }
  view(s){
    const m=Math.round((6+s.t*15)*12)*5, H=Math.floor(m/60), M=m%60, sun=this.xy(s.t), done=s.a!=null&&s.b!=null;
    const Q=[[.14,'Waking up. What was on your mind first?'],[.32,'The morning. Who did you talk to?'],[.48,'The middle of the day. When did you feel rushed?'],[.64,'The afternoon. What did you almost miss?'],[.82,'Coming home. What were you carrying?'],[2,'Tonight. What are you glad about?']];
    const d=this.drag(q=>{ const th=Math.atan2(Math.max(0,524-q.y),q.x-195); this.chase({t:this.clamp(1-th/Math.PI,.02,.98)}); });
    const lights=[]; if(s.a!=null) lights.push({...this.xy(s.a),c:'#F6D78F'}); if(s.b!=null) lights.push({...this.xy(s.b),c:'#9DB4C8'});
    return { ...d, pct:Math.round(s.t*100), keys:e=>{ const k={ArrowLeft:-.03,ArrowRight:.03}[e.key]; if(k){ this.wake({t:this.clamp(s.t+k,.02,.98)}); } }, gl:{u_t:s.w+3,u_sun:[sun.x,sun.y],u_level:524,u_high:Math.sin(Math.PI*s.t)}, lights, to:1,
      time:(H%12||12)+':'+String(M).padStart(2,'0')+(H<12?' am':' pm'), ask:done?'“Satisfy us in the morning with Your loving devotion.” Psalm 90:14':Q.find(x=>s.t<x[0])[1],
      cue:done?'Thank Him for one. Hand Him the other. The day is finished.':lights.length?'Now find the other one.':'Drag the sun back through your day. Leave a light where something happened.',
      thank:()=>this.wake({a:s.t}), hard:()=>this.wake({b:s.t}), t1:false, t2:false, o1:s.a!=null?.6:1, o2:s.b!=null?.6:1 };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <canvas ref={v.sheet} aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "390px", height: "844px" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              {v.lights?.map((l, i) => (
                <Fragment key={l.key ?? i}>
                  <circle cx={l.x} cy={l.y} r="16" fill={l.c} opacity=".22" />
                  <circle cx={l.x} cy={l.y} r="6.5" fill={l.c} stroke="#0A0A0A" strokeWidth="2.5" />
                </Fragment>
              ))}
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <p style={{ position: "absolute", left: "0", right: "0", top: "190px", margin: "0", textAlign: "center", font: "400 56px/60px var(--font-serif), Georgia, serif", fontVariantNumeric: "tabular-nums", pointerEvents: "none", opacity: v.to }}>{v.time}</p>
            <p aria-hidden={v.askH0} style={{ margin: "0", position: "absolute", left: "40px", right: "40px", top: "608px", textAlign: "center", font: "400 20px/30px var(--font-reading), Georgia, serif", textWrap: "balance", pointerEvents: "none", opacity: v.askO0, transition: `opacity 180ms ease-out ${v.askW0}` }}>{v.ask0}</p>
            <p aria-hidden={v.askH1} style={{ margin: "0", position: "absolute", left: "40px", right: "40px", top: "608px", textAlign: "center", font: "400 20px/30px var(--font-reading), Georgia, serif", textWrap: "balance", pointerEvents: "none", opacity: v.askO1, transition: `opacity 180ms ease-out ${v.askW1}` }}>{v.ask1}</p>
            <div role="slider" tabIndex="0" aria-label="Time of day" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px", bottom: "190px" }} />
            <div style={{ position: "absolute", left: "24px", right: "24px", bottom: "44px", display: "flex", gap: "12px" }}>
              <button onClick={v.thank} disabled={v.t1} style={{ flex: "1", minHeight: "56px", border: "1px solid rgba(245,240,235,.16)", borderRadius: "14px", background: "rgba(16,14,11,.8)", color: "#F5F0EB", font: "500 16px/20px var(--font-sans), system-ui, sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", opacity: v.o1 }}><span style={{ width: "10px", height: "10px", borderRadius: "9px", background: "#F6D78F" }} />Thank you</button>
              <button onClick={v.hard} disabled={v.t2} style={{ flex: "1", minHeight: "56px", border: "1px solid rgba(245,240,235,.16)", borderRadius: "14px", background: "rgba(16,14,11,.8)", color: "#F5F0EB", font: "500 16px/20px var(--font-sans), system-ui, sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", opacity: v.o2 }}><span style={{ width: "10px", height: "10px", borderRadius: "9px", background: "#9DB4C8" }} />Hard</button>
            </div>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Look back over today</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Psalm 90:12, 14, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>So teach us to number our days, that we may present a heart of wisdom. Satisfy us in the morning with Your loving devotion, that we may sing for joy and be glad all our days.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Go back through the day with God, hour by hour. You are not marking yourself. You are looking for where He was.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Find one moment to thank Him for, and one to hand over. Then let the day end.</p>
          </div>
        ) : null}
        <ScreenBar title="Examen" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
