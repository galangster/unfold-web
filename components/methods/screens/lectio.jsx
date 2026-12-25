import { LightScreen, ScreenBar } from "../screen";

export default class LectioScreen extends LightScreen {
  src(){ return "precision highp float;\nuniform vec2 u_size;\nuniform float u_t;\nuniform float u_px;\nuniform vec3 u_line;\nuniform vec3 u_light;\nuniform vec3 u_page;\nuniform float u_paper;\nfloat ink(float d, float w) { return clamp((w * 0.5 + u_px * 0.5 - d) / u_px, 0.0, 1.0); }\nfloat comet(float s, float tail) {\n  float p = fract(s);\n  return pow(p, tail) * (1.0 - smoothstep(0.90, 1.0, p));\n}\nfloat ends(float x) { return smoothstep(0.0, 0.16, x) * (1.0 - smoothstep(0.84, 1.0, x)); }\nvec3 grain(vec2 p) { return vec3((fract(52.9829189 * fract(dot(p / u_px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0); }\nvec4 lay(vec2 p, float glow, float line) {\n  vec3 col = mix(u_page, u_light, clamp(glow, 0.0, 1.0));\n  col = mix(col, u_line, clamp(line, 0.0, 1.0));\n  return vec4(col + grain(p), 1.0);\n}\nuniform vec2 u_at;\nuniform float u_clear;\nuniform float u_wave;\nuniform float u_reading;\nuniform float u_chosen;\nuniform float u_held;\nuniform float u_rest;\nuniform float u_spread;\nvec4 page(vec2 p) {\n  vec2 v = p - u_at;\n  float r = length(v);\n  float across = (p.x - u_size.x * 0.5) / u_size.x;\n  float down = (p.y - u_wave) / 64.0;\n  float glow = exp(-down * down) * exp(-across * across * 7.0) * 0.10 * (1.0 - u_chosen) * u_reading;\n  float wide = u_size.x * mix(0.30, 0.62, u_rest);\n  glow += exp(-r * r / (wide * wide)) * (0.13 * u_chosen + 0.10 * u_held + 0.12 * u_rest);\n  float gap = mix(36.0, 40.0, u_rest);\n  float inner = mix(max(206.0, u_clear), u_clear, max(u_rest, u_held * u_held * (3.0 - 2.0 * u_held)));\n  float front = u_chosen * (length(u_size) + 220.0);\n  float m = (r - inner) / gap - u_spread;\n  float id = floor(m + 0.5);\n  float d = abs(m - id) * gap;\n  float turn = mod(id, 2.0) < 1.0 ? 1.0 : -1.0;\n  float speed = 0.035 + 0.02 * fract(id * 0.618);\n  float run = comet(atan(v.y, v.x) / 6.2831853 * turn - u_t * speed + id * 0.381, 5.0);\n  float seen = smoothstep(inner - gap * 0.5, inner + gap * 0.6, r) * (1.0 - smoothstep(front - 220.0, front, r));\n  seen *= exp(-(r - inner) / mix(150.0, 250.0, max(u_held, u_rest)));\n  float strength = (0.16 + 0.22 * u_held + 0.20 * u_rest) + run * (0.45 + 0.35 * u_held + 0.45 * u_rest);\n  float rim = (r - front) / 120.0;\n  float edge = exp(-rim * rim) * (1.0 - u_chosen) * u_chosen * 0.6;\n  float line = (ink(d, 1.0) * (strength + edge) + exp(-d * d / 12.0) * run * (0.10 + 0.16 * u_rest)) * seen;\n  line *= smoothstep(u_size.y * 0.13, u_size.y * 0.24, p.y);\n  return lay(p, glow * mix(1.0, 1.7, u_paper), line);\n}\n\nvoid main(){ gl_FragColor=page(vec2(gl_FragCoord.x*u_px,u_size.y-gl_FragCoord.y*u_px)); }"; }

  let(){ return {hd:false}; }
  start(){ return {pick:-1,k:0,h:0,r:0,w:0,hd:false,done:false,out:false,wide:120,r0:-1}; }
  live(c,dt){ const s=this.state, r={w:s.w+dt}; if(s.pick<0||s.done) return r; if(s.hd){ r.h=this.clamp(s.h+dt/3.2); if(r.h>=1) this.rest(); } else if(s.h>0) r.h=this.clamp(s.h-dt/.9); return r; }
  rest(){ if(this.state.done) return; this.setState({done:true,hd:false,r0:this.state.w}); this.go({h:1},700); this.go({r:1},1900,null,true); }
  view(s){
    const T=['In God alone','my soul finds rest;','my salvation comes from Him.','He alone is my rock','and my salvation.','He is my fortress;','I will never be shaken.'];
    const N=['Alone is a hard word when you have plans and backups. What would it be like to need only Him today?','Your soul can rest while the list is still long. Where are you tired right now?','It comes from Him. You do not have to produce it. What have you been trying to save by yourself?','A rock does not move when you lean on it. What are you leaning on this week?','And. He is firm enough to stand on, and He is the one who gets you out.','A fortress is for people who are being chased. What is chasing you?','Not never tired, and not never sad. Never shaken loose from Him.'];
    const q=s.pick, base=188, step=67, on=this.still?-9:(s.w/1.5%11)-2, kk=s.k, free=q>=0&&!s.out;
    return { gl:{u_t:s.w+3,u_at:[195,338],u_clear:s.wide,u_wave:base+30+this.clamp(on,-1,7)*step,u_reading:this.still?0:this.clamp(on+2)*this.clamp(8-on),u_spread:s.r0<0?0:.07*(s.w-s.r0)*(s.w-s.r0)/(s.w-s.r0+2),u_chosen:kk,u_held:this.still?0:s.h,u_rest:s.r},
      cue:q<0||s.out?'Read slowly. Touch the words that stay with you.':s.done?'Rest here as long as you like.':'Stay with these words.', picked:q>=0, ro:1-this.clamp(kk*3),
      ph:T.map((t,i)=>{ const lit=this.still?1:.6+.4*Math.exp(-(on-i)*(on-i)/.9), y0=base+i*step, mine=i===q;
        return {t,on:mine?'true':'false',pe:q<0?'auto':'none',c:mine?'rgb('+[[245,200],[240,165],[235,92]].map(c=>Math.round(this.mix(c[0],c[1],kk))).join(',')+')':'#F5F0EB',o:mine?lit+(1-lit)*kk:lit*this.clamp(1-kk*2.6),y:mine?this.mix(y0,308,kk):y0+(q<0?0:(i<q?-1:1)*26*kk),s:mine?1+.06*kk:1,tap:e=>{ if(this.state.pick>=0) return; const w=e.currentTarget.querySelector('span').offsetWidth; this.wake({pick:i,k:0,h:0,r:0,done:false,out:false,wide:Math.max(120,w*.53+20)}); this.go({k:1},900); }}; }),
      note:q<0?'':N[q], no:this.clamp(kk*2.6-1.6)*this.clamp(1-s.h*1.5)*(1-s.r), ho:this.clamp(kk*2-1)*this.clamp(1-s.r*2), hp:free&&!s.done?'auto':'none', ring:346*(1-s.h), rv:s.h>.004?1:0,
      bt:s.done?'Once more':'Choose other words', bo:this.clamp(kk*2-1)*(s.done?this.sm(.7,1,s.r):1), bp:free&&(!s.done||s.r>.9)?'auto':'none', back:()=>{ if(this.state.out) return; this.setState({out:true,hd:false}); this.go({k:0,h:0,r:0},800,()=>this.setState({pick:-1,out:false,done:false,r0:-1})); },
      hold:e=>{ if(e.button) return; this.setState({hd:true}); this.kick(); }, rel:()=>this.setState({hd:false}), tapRest:e=>{ if(e.detail===0||this.still) this.rest(); } };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <canvas ref={v.sheet} aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "390px", height: "844px" }} />
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.ph?.map((p, i) => (
              <button key={p.key ?? i} onClick={p.tap} aria-pressed={p.on} style={{ position: "absolute", left: "16px", width: "358px", top: "0", height: "60px", padding: "0", border: "0", background: "none", cursor: "pointer", textAlign: "center", color: p.c, opacity: p.o, transform: `translateY(${p.y}px) scale(${p.s})`, font: "400 33px/40px var(--font-serif), Georgia, serif", whiteSpace: "nowrap", pointerEvents: p.pe }}><span>{p.t}</span></button>
            ))}
            <p style={{ position: "absolute", left: "0", right: "0", top: "700px", margin: "0", textAlign: "center", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", opacity: v.ro, pointerEvents: "none" }}>Psalm 62:1–2, BSB</p>
            <p style={{ position: "absolute", left: "44px", right: "44px", top: "394px", margin: "0", textAlign: "center", textWrap: "balance", font: "400 18px/29px var(--font-reading), Georgia, serif", opacity: v.no, pointerEvents: "none" }}>{v.note}</p>
            {v.picked ? (
              <>
                <button onPointerDown={v.hold} onPointerUp={v.rel} onPointerCancel={v.rel} onPointerLeave={v.rel} onClick={v.tapRest} aria-label="Hold to rest" style={{ position: "absolute", left: "139px", top: "634px", width: "112px", height: "112px", padding: "0", border: "0", borderRadius: "999px", background: "rgba(28,23,14,.92)", color: "#F5F0EB", font: "500 16px/22px var(--font-sans), system-ui, sans-serif", cursor: "pointer", touchAction: "none", WebkitTouchCallout: "none", opacity: v.ho, pointerEvents: v.hp }}><svg width="112" height="112" viewBox="0 0 112 112" style={{ position: "absolute", left: "0", top: "0" }} aria-hidden="true">
                    <circle cx="56" cy="56" r="55" fill="none" stroke="#C8A55C" strokeOpacity=".4" />
                    <circle cx="56" cy="56" r="55" fill="none" stroke="#C8A55C" strokeWidth="2" strokeLinecap="round" strokeDasharray="346" strokeDashoffset={v.ring} strokeOpacity={v.rv} transform="rotate(-90 56 56)" />
                  </svg>{" Hold"}</button>
                <button onClick={v.back} style={{ position: "absolute", left: "95px", top: "764px", width: "200px", height: "44px", padding: "0", border: "0", background: "none", color: "rgba(245,240,235,.66)", font: "500 15px/20px var(--font-sans), system-ui, sans-serif", cursor: "pointer", opacity: v.bo, pointerEvents: v.bp }}>{v.bt}</button>
              </>
            ) : null}
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>One phrase is enough</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Psalm 62:1–2, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>In God alone my soul finds rest; my salvation comes from Him. He alone is my rock and my salvation. He is my fortress; I will never be shaken.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Read it slowly, twice. One phrase will catch. You do not need to know why.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Stay with that phrase. Tell God what it stirs up. Then stop talking, and rest.</p>
          </div>
        ) : null}
        <ScreenBar title="Lectio divina" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
