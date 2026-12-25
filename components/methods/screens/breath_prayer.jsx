import { MethodScreen, ScreenBar } from "../screen";

export default class BreathPrayerScreen extends MethodScreen {
  start(){ return {b:2.6,n:0,run:true,z:0}; }
  live(c,dt){ if(!this.state.run) return {}; let b=this.state.b+dt,n=this.state.n; if(b>=10){ b-=10; n=(n+1)%5; } return {b,n}; }
  view(s){
    const b=s.b, inn=b<4, a=inn?this.sm(0,4,b):1-this.sm(4,10,b);
    const rings=Array.from({length:12},(_,i)=>{ const th=i*Math.PI/6+a*.7; return {x:195+Math.cos(th)*a*62,y:520+Math.sin(th)*a*62,r:20+a*62,o:.28+a*.34}; });
    return { rings, core:5+a*6, glow:.25+a*.75, gs:.6+a*.45, o1:inn?Math.max(s.z,this.sm(0,1.1,b)):(1-this.sm(4,4.9,b))*(1-s.z), y1:inn?this.mix(16,0,this.sm(0,1.6,b))*(1-s.z):-14*this.sm(4,5,b), o2:inn?(1-this.sm(0,.5,b))*(1-s.z):Math.max(s.z,this.sm(4.6,5.8,b)*(1-this.sm(9.2,10,b))), y2:inn?-14*this.sm(0,.5,b):this.mix(16,0,this.sm(4.6,6.4,b))*(1-s.z),
      dots:[0,1,2,3,4].map(i=>({o:i<s.n?1:i===s.n?.75:.25})), cue:!s.run?'Paused. Tap to breathe again.':inn?'Breathe in.':'Breathe out.',
      btnLabel:s.run?'Pause the breathing light':'Start the breathing light', toggle:()=>{ const run=!this.state.run; this.wake({run}); this.go({z:run?0:1},700); } };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "-105px", top: "220px", width: "600px", height: "600px", opacity: v.glow, transform: `scale(${v.gs})`, background: "radial-gradient(circle, rgba(200,165,92,.5), rgba(200,165,92,.16) 34%, rgba(200,165,92,.04) 56%, rgba(200,165,92,0) 70%)" }} />
            <button onClick={v.toggle} aria-label={v.btnLabel} style={{ position: "absolute", left: "0", top: "98px", width: "390px", height: "746px", border: "0", background: "none", color: "inherit", cursor: "pointer", padding: "0", outlineOffset: "-6px" }}>
              <svg width="390" height="746" viewBox="0 98 390 746" style={{ position: "absolute", left: "0", top: "0" }} aria-hidden="true">
                {v.rings?.map((r, i) => (
                  <circle key={r.key ?? i} cx={r.x} cy={r.y} r={r.r} fill="none" stroke="#C8A55C" strokeWidth="1" opacity={r.o} />
                ))}
                <circle cx="195" cy="520" r={v.core} fill="#F3DFAE" />
              </svg>
            </button>
            <div style={{ position: "absolute", left: "28px", right: "28px", top: "150px", height: "150px", textAlign: "center", pointerEvents: "none" }}>
              <p style={{ position: "absolute", left: "0", right: "0", margin: "0", font: "400 44px/48px var(--font-serif), Georgia, serif", textWrap: "balance", opacity: v.o1, transform: `translateY(${v.y1}px)` }}>The LORD is my shepherd;</p>
              <p style={{ position: "absolute", left: "0", right: "0", margin: "0", font: "400 44px/48px var(--font-serif), Georgia, serif", textWrap: "balance", opacity: v.o2, transform: `translateY(${v.y2}px)` }}>I shall not want.</p>
            </div>
            <div style={{ position: "absolute", left: "0", right: "0", bottom: "40px", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", pointerEvents: "none" }}>
              <div style={{ position: "relative", width: "390px", height: "22px" }}>
                <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "0", right: "0", top: "0", textAlign: "center", fontSize: "16px", lineHeight: "22px", color: "#F5F0EB", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
                <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "0", right: "0", top: "0", textAlign: "center", fontSize: "16px", lineHeight: "22px", color: "#F5F0EB", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                {v.dots?.map((d, i) => (
                  <div key={d.key ?? i} style={{ width: "6px", height: "6px", borderRadius: "9px", background: "#C8A55C", opacity: d.o }} />
                ))}
              </div>
            </div>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>The LORD is my shepherd</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Psalm 23:1, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>The LORD is my shepherd; I shall not want.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Say the first half as you breathe in. Say the second as you let it go.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>The words are short on purpose. They fit inside one breath, so you can take them into a waiting room, a car or a hard conversation.</p>
          </div>
        ) : null}
        <ScreenBar title="Breath prayer" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
