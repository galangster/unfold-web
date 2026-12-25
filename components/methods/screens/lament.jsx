import { LightScreen, ScreenBar } from "../screen";

export default class LamentScreen extends LightScreen {
  src(){ return "precision highp float;\nuniform vec2 u_size;\nuniform float u_t;\nuniform float u_px;\nuniform vec3 u_line;\nuniform vec3 u_light;\nuniform vec3 u_page;\nuniform float u_paper;\nfloat ink(float d, float w) { return clamp((w * 0.5 + u_px * 0.5 - d) / u_px, 0.0, 1.0); }\nfloat comet(float s, float tail) {\n  float p = fract(s);\n  return pow(p, tail) * (1.0 - smoothstep(0.90, 1.0, p));\n}\nfloat ends(float x) { return smoothstep(0.0, 0.16, x) * (1.0 - smoothstep(0.84, 1.0, x)); }\nvec3 grain(vec2 p) { return vec3((fract(52.9829189 * fract(dot(p / u_px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0); }\nvec4 lay(vec2 p, float glow, float line) {\n  vec3 col = mix(u_page, u_light, clamp(glow, 0.0, 1.0));\n  col = mix(col, u_line, clamp(line, 0.0, 1.0));\n  return vec4(col + grain(p), 1.0);\n}\nfloat hash(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }\nfloat stars(vec2 p, float t) {\n  vec2 cell = floor(p / 46.0);\n  vec2 inside = (fract(p / 46.0) - 0.5) * 46.0 - (vec2(hash(cell), hash(cell + 7.3)) - 0.5) * 34.0;\n  float s = step(0.66, hash(cell + 3.1)) * (1.0 - smoothstep(0.4, 1.1, length(inside)));\n  return s * (0.22 + 0.4 * hash(cell + 5.7)) * (0.75 + 0.25 * sin(t * 1.1 + hash(cell) * 40.0));\n}\nvec3 sunlit(vec3 col, vec2 p, vec2 at, float on, float soft) {\n  float r = length(p - at);\n  col = mix(col, u_light, on * (0.40 * exp(-r * r / 32000.0) + 0.42 * exp(-r / (30.0 + soft * 3.0))));\n  return mix(col, vec3(1.0, 0.965, 0.88), on * (1.0 - smoothstep(4.0 - soft * 0.4, 20.0 + soft, r)) * (1.0 - soft * 0.03));\n}\nuniform float u_dusk;\nuniform float u_dawn;\nfloat floorAt(float x) { float t = clamp((x - 34.0) / 322.0, -0.12, 1.12); return 620.0 + 118.0 * sin(3.14159265 * (t < 0.0 ? t * 1.27 : pow(max(t, 0.0), 0.92))); }\nvec4 page(vec2 p) {\n  float crest = floorAt(p.x);\n  vec2 at = vec2(u_size.x * 0.5, mix(790.0, 588.0, u_dawn));\n  vec3 sky = u_page + u_light * stars(p, u_t) * (1.0 - u_dusk) * (1.0 - u_dawn * 0.7);\n  sky = mix(sky, u_light, 0.17 * u_dusk * exp(-p.y / 210.0));\n  sky = sunlit(sky, p, at, u_dawn, 0.0);\n  vec3 land = u_page + u_light * 0.03 * u_dawn;\n  float lines = 0.0;\n  for (int k = 0; k < 9; k++) {\n    float i = float(k); float n = i / 8.0; float x = p.x / u_size.x;\n    float f = mix(crest, 742.0, n * 0.62) + i * (9.0 + i * 1.5) + sin(x * (4.6 - n) + u_t * 0.18 + i * 0.7) * 4.0 * n;\n    float f2 = f; float e = 1.0;\n    float slope = (mix(floorAt(p.x + e), 742.0, n * 0.62) - mix(crest, 742.0, n * 0.62)) / e;\n    float d = abs(p.y - f2) / sqrt(1.0 + slope * slope);\n    float run = comet(x * 0.5 * (mod(i, 2.0) < 1.0 ? 1.0 : -1.0) - u_t * 0.032 + i * 0.381, 5.0);\n    float lit = exp(-pow(abs(p.x - at.x) / 120.0, 2.0)) * u_dawn;\n    lines = max(lines, (ink(d, 1.0) * (0.10 + 0.10 * u_dawn + run * mix(0.4, 0.75, u_dawn) + lit * 0.4) + exp(-d * d / 10.0) * run * 0.12) * (1.0 - n * 0.75));\n  }\n  float under = smoothstep(-0.5, 0.5, (p.y - crest) / max(u_px, 0.34));\n  vec3 col = mix(sky, mix(land, u_light, lines), under);\n  return vec4(col + grain(p), 1.0);\n}\n\nvoid main(){ gl_FragColor=page(vec2(gl_FragCoord.x*u_px,u_size.y-gl_FragCoord.y*u_px)); }"; }

  start(){ return {p:0,stay:false,w:0}; }
  live(c,dt){ return {w:this.state.w+dt}; }
  demo(c){ return {p:3*this.sm(0,1,this.clamp((c%14-1)/9))*(1-this.sm(11.5,13.5,c%14))}; }
  view(s){
    const A=[['How long, O LORD? Will You forget me forever?','Say the real question. He can take it.'],['How long will You hide Your face from me?','Silence can hurt more than bad news. David says so to God, not about Him.'],['How long must I wrestle in my soul, with sorrow in my heart each day?','Each day. Some grief is not over by the weekend.'],['Your own “how long” goes here.','Take as long as you need. Nothing here is timed.'],['Consider me and respond, O LORD my God. Give light to my eyes,','He asks for just enough light to keep going.'],['But I have trusted in Your loving devotion;','Nothing around him has changed yet. He says it anyway.'],['I will sing to the LORD, for He has been good to me.','If you cannot say this today, David has said it for you.']];
    const n=A.length-1, p=s.p, X=t=>34+322*t, Y=t=>620+118*Math.sin(Math.PI*Math.pow(t,.92));
    let path=''; for(let i=0;i<=40;i++) path+=(i?'L':'M')+X(i/40).toFixed(1)+' '+Y(i/40).toFixed(1);
    const set=v=>this.setState({p:this.clamp(v,0,n),stay:false});
    const d=this.drag((q,o,f)=>{ if(f){ this.p0=this.state.p; return; } set(this.p0+(o.y-q.y)/170); },(q,o,v)=>this.go({p:this.step(this.state.p,-v.y,0,n)},420));
    return { ...d, pct:Math.round(p/n*100), keys:e=>{ const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key]; if(k){ this.wake(); this.go({p:this.clamp(Math.round(p)+k,0,n)},500); } },
      st:A.map((a,i)=>{ const q=i-p; return {a:a[0],b:a[1],o:this.clamp(1-Math.abs(q)*1.9),y:q*150}; }), path, dash:(p/n*100)+' 200', lx:X(p/n), ly:Y(p/n), gl:{u_t:s.w+3,u_dusk:1-this.sm(0,2.6,p),u_dawn:this.sm(3.4,6,p)}, so:s.touched&&p>.6&&p<5?1:0, spe:s.touched&&p>.6&&p<5?'auto':'none', stopT:s.stay?'Kept here. Come back when you can.':'Stay here for today', stop:()=>this.setState({stay:true}),
      cue:p<.5?'Swipe up to go down into the psalm.':p<3.6?'You can stop at any point.':p<5.5?'The light comes up out of the valley.':'' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <canvas ref={v.sheet} aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "390px", height: "844px" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0" }} aria-hidden="true">
              <path d={v.path} fill="none" stroke="rgba(245,240,235,.16)" strokeWidth="1" />
              <path d={v.path} fill="none" stroke="#C8A55C" strokeWidth="1.5" pathLength="100" strokeDasharray={v.dash} />
              <circle cx={v.lx} cy={v.ly} r="13" fill="#C8A55C" opacity=".2" />
              <circle cx={v.lx} cy={v.ly} r="4" fill="#F3DFAE" />
            </svg>
            {v.st?.map((t, i) => (
              <div key={t.key ?? i} style={{ position: "absolute", left: "34px", right: "34px", top: "226px", textAlign: "center", opacity: t.o, transform: `translateY(${t.y}px)`, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 36px/43px var(--font-serif), Georgia, serif", textWrap: "balance" }}>{t.a}</p>
                <p style={{ margin: "16px 0 0", font: "400 18px/29px var(--font-reading), Georgia, serif", color: "rgba(245,240,235,.66)", textWrap: "balance" }}>{t.b}</p>
              </div>
            ))}
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <div role="slider" tabIndex="0" aria-label="Move down through the psalm" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
            <div style={{ position: "absolute", left: "0", right: "0", bottom: "36px", display: "flex", justifyContent: "center", opacity: v.so, transition: "opacity 300ms ease-out", pointerEvents: v.spe }}>
              <button onClick={v.stop} style={{ minHeight: "48px", padding: "0 22px", border: "1px solid rgba(245,240,235,.16)", borderRadius: "999px", background: "rgba(12,11,9,.88)", color: "#F5F0EB", font: "500 16px/20px var(--font-sans), system-ui, sans-serif", cursor: "pointer" }}>{v.stopT}</button>
            </div>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>How long, O LORD?</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Psalm 13, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>How long, O LORD? Will You forget me forever? How long will You hide Your face from me? How long must I wrestle in my soul, with sorrow in my heart each day? How long will my enemy dominate me? Consider me and respond, O LORD my God. Give light to my eyes, lest I sleep in death, lest my enemy say, “I have overcome him,” and my foes rejoice when I fall. But I have trusted in Your loving devotion; my heart will rejoice in Your salvation. I will sing to the LORD, for He has been good to me.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>David asks “how long” four times before he says anything hopeful. God kept the questions in the Bible.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>You can stop at any verse. The last one will still be there on another day.</p>
          </div>
        ) : null}
        <ScreenBar title="Lament" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
