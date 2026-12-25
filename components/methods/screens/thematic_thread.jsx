import { Fragment } from "react";
import { MethodScreen, ScreenBar } from "../screen";

export default class ThematicThreadScreen extends MethodScreen {
  start(){ return {p:0,w:0}; }
  live(c){ return {w:c}; }
  demo(c){ const u=c%11; return {p:this.sm(1,4.2,u)*(1-this.sm(8.2,10.4,u))}; }
  pt(t){ const q=1-this.state.p, w=this.state.w, y1=this.mix(520,768,this.state.p); const e=Math.sin(Math.PI*t); return [this.mix(48,205,q)+q*(e*(118*Math.sin(t*10.5+.4)+4*Math.sin(w*1.1+t*8))),190+(y1-190)*t+q*e*(66*Math.sin(t*15+1)+3*Math.sin(w*.9+t*6))]; }
  view(s){
    const p=s.p; let th=''; for(let i=0;i<=90;i++){ const a=this.pt(i/90); th+=(i?'L':'M')+a[0].toFixed(1)+' '+a[1].toFixed(1); }
    const T=[['A river flowed out of Eden.','From Genesis 2:10'],['Water will come out of the rock.','From Exodus 17:6'],['As the deer pants for streams of water','From Psalm 42:1, BSB'],['“…will never thirst.”','From John 4:14, BSB'],['A river of the water of life, clear as crystal','From Revelation 22:1']], at=[.03,.225,.42,.615,.81], h=this.pt(1);
    const d=this.drag((q,o,f)=>{ if(f) this.p0=this.state.p; this.setState({p:this.clamp(this.p0+(q.y-o.y)/230)}); },()=>this.go({p:this.state.p>.5?1:0},700));
    return { ...d, pct:Math.round(p*100), keys:e=>{ if(e.key==='ArrowDown'||e.key==='ArrowUp'){ this.wake(); this.go({p:e.key==='ArrowDown'?1:0},900); } }, th, fl:-s.w*5, bd:at.map(t=>{ const a=this.pt(t); return {x:a[0],y:a[1]}; }), hx:h[0], hy:h[1], ha:'M'+h[0]+' '+(h[1]-6)+'v13m-5 -5l5 5l5 -5',
      ts:T.map((t,i)=>({t:t[0],r:t[1],y:190+578*at[i]-16,o:this.sm(.6+i*.05,.8+i*.05,p),x:18*(1-this.sm(.6+i*.05,.85+i*.03,p))})), cue:p>.9?'One thread through the whole Bible.':'Pull the thread down until it is straight.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", inset: "0", background: "radial-gradient(80% 70% at 20% 55%, rgba(74,128,140,.34), rgba(10,10,10,0) 70%)" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              <defs>
                <linearGradient id="wt" gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="790"><stop offset="0" stopColor="#5F9BA6" /><stop offset="1" stopColor="#BFE3E2" /></linearGradient>
              </defs>
              <path d={v.th} fill="none" stroke="#7FC0C6" strokeWidth="9" opacity=".13" strokeLinecap="round" />
              <path d={v.th} fill="none" stroke="url(#wt)" strokeWidth="2" strokeLinecap="round" />
              <path d={v.th} fill="none" stroke="#EAFBF8" strokeWidth="2" strokeLinecap="round" pathLength="100" strokeDasharray="3 17" strokeDashoffset={v.fl} opacity=".85" />
              {v.bd?.map((b, i) => (
                <Fragment key={b.key ?? i}>
                  <circle cx={b.x} cy={b.y} r="13" fill="#7FC0C6" opacity=".2" />
                  <circle cx={b.x} cy={b.y} r="6.5" fill="#D9F0EC" />
                </Fragment>
              ))}
              <circle cx={v.hx} cy={v.hy} r="23" fill="#10191B" stroke="#8CC6CB" />
              <path d={v.ha} fill="none" stroke="#D9F0EC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.ts?.map((t, i) => (
              <div key={t.key ?? i} style={{ position: "absolute", left: "88px", right: "26px", top: `${t.y}px`, opacity: t.o, transform: `translateX(${t.x}px)`, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 24px/29px var(--font-serif), Georgia, serif", textWrap: "balance" }}>{t.t}</p>
                <p style={{ margin: "3px 0 0", font: "400 13px/18px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)" }}>{t.r}</p>
              </div>
            ))}
            <div role="slider" tabIndex="0" aria-label="Pull the thread" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Water, from first page to last</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>John 4:14, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>But whoever drinks the water I give him will never thirst. Indeed, the water I give him will become in him a fount of water springing up to eternal life.”</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>A river runs out of Eden on the second page of the Bible. Another one runs from the throne on the last page.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>In between there is a rock, a thirsty deer and a woman at a well. Pull the thread and they line up.</p>
          </div>
        ) : null}
        <ScreenBar title="Thematic thread" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
