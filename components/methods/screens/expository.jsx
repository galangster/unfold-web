import { MethodScreen, ScreenBar } from "../screen";

export default class ExpositoryScreen extends MethodScreen {
  start(){ return {p:0}; }
  demo(c){ const u=(c/2.8)%7, i=Math.floor(u); return {p:Math.min(6,i+(i<6?this.sm(.7,1,u-i):0))}; }
  view(s){
    const L=[['Consider it pure joy, my brothers,','Consider is a word for counting. He is asking you to do the math, not to fake a smile.',2],['when you encounter trials of many kinds,','When, not if. And many kinds, so yours counts.',2],['because you know that the testing of your faith','Here is his reason. The trial is a test, like heat on metal.',3],['develops perseverance.','Staying power. You only get it by staying.',3],['Allow perseverance to finish its work,','Allow. You could cut this short. He asks you not to.',4],['so that you may be mature and complete,','This is where it was going the whole time.',4],['not lacking anything.','He started with joy. He ends with nothing missing.',4]];
    const p=s.p, i=Math.round(p);
    const d=this.drag((q,o,f)=>{ if(f) this.p0=this.state.p; this.setState({p:this.clamp(this.p0+(o.y-q.y)/92,0,6)}); },(q,o,v)=>this.go({p:this.step(this.state.p,-v.y,0,6)},380));
    const notch=[0,1,2].map(k=>{ const a=((k/3+p*.32)%1); return {y:(1-Math.cos(a*Math.PI))*50,o:.3*Math.sin(a*Math.PI)}; });
    return { ...d, pct:Math.round(p/6*100), keys:e=>{ const k={ArrowDown:1,ArrowUp:-1,ArrowRight:1,ArrowLeft:-1}[e.key]; if(k){ this.wake(); this.go({p:this.clamp(Math.round(p)+k,0,6)},400); } },
      ls:L.map((l,k)=>{ const q=k-p, a=Math.abs(q); return {t:l[0],y:q*90,o:this.clamp(1-a*.68),c:a<.5?'#1C1710':'rgba(28,23,16,.8)'}; }), ns:L.map((l,k)=>({t:l[1],o:this.clamp(1-Math.abs(k-p)*2.6),y:(k-p)*16})),
      rolls:[{y:180,h:26+p*2.4,k:notch},{y:506,h:41-p*2.4,k:notch}], ref:'James 1:'+L[i][2]+', BSB', cue:p>5.6?'You read it the way it was built.':'Roll the scroll. One line, then what it means.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#FAF7F2", color: "#1C1710", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "22px", right: "22px", top: "200px", height: "330px", background: "#FFFFFF", boxShadow: "0 24px 60px rgba(70,50,20,.13)", overflow: "hidden" }}>
              {v.ls?.map((l, i) => (
                <p key={l.key ?? i} style={{ position: "absolute", left: "22px", right: "22px", top: "125px", height: "80px", margin: "0", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", font: "400 31px/38px var(--font-serif), Georgia, serif", color: l.c, opacity: l.o, transform: `translateY(${l.y}px)` }}><span style={{ textWrap: "balance" }}>{l.t}</span></p>
              ))}
              <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(94,68,28,.13) 0%, rgba(255,255,255,0) 17%, rgba(255,255,255,0) 83%, rgba(94,68,28,.13) 100%)" }} />
            </div>
            {v.rolls?.map((r, i) => (
              <div key={r.key ?? i} style={{ position: "absolute", left: "6px", right: "6px", top: `${r.y}px`, height: "44px", display: "flex", alignItems: "center" }} aria-hidden="true">
                <div style={{ width: "16px", height: "18px", borderRadius: "5px 0 0 5px", background: "linear-gradient(180deg, #8C6A38, #D5B27A 34%, #6E4F24)" }} />
                <div style={{ position: "relative", flex: "1", height: `${r.h}px`, borderRadius: "3px", background: "linear-gradient(180deg, #D8C29A 0%, #FFFBF2 30%, #EADBBD 62%, #A98C58 100%)", overflow: "hidden" }}>
                  {r.k?.map((k, i) => (
                    <div key={k.key ?? i} style={{ position: "absolute", left: "0", right: "0", top: `${k.y}%`, height: "1px", background: "#6E4F24", opacity: k.o }} />
                  ))}
                </div>
                <div style={{ width: "16px", height: "18px", borderRadius: "0 5px 5px 0", background: "linear-gradient(180deg, #8C6A38, #D5B27A 34%, #6E4F24)" }} />
              </div>
            ))}
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.ns?.map((n, i) => (
              <p key={n.key ?? i} style={{ position: "absolute", left: "38px", right: "38px", top: "588px", margin: "0", textAlign: "center", font: "400 19px/30px var(--font-reading), Georgia, serif", textWrap: "balance", opacity: n.o, transform: `translateY(${n.y}px)`, pointerEvents: "none" }}>{n.t}</p>
            ))}
            <p style={{ position: "absolute", left: "0", right: "0", bottom: "40px", margin: "0", textAlign: "center", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none" }}>{v.ref}</p>
            <div role="slider" tabIndex="0" aria-label="Roll the scroll" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#FAF7F2", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>One line at a time</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#78602B" }}>James 1:2–4, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Consider it pure joy, my brothers, when you encounter trials of many kinds, because you know that the testing of your faith develops perseverance. Allow perseverance to finish its work, so that you may be mature and complete, not lacking anything.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(28,23,16,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#1C1710" }}>James does not say trials are joy. He says to count them that way, and then he gives his reason.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#1C1710" }}>Follow the reason to the end. The testing makes you steady, and being steady makes you whole.</p>
          </div>
        ) : null}
        <ScreenBar title="Expository study" color="rgba(28,23,16,.7)" v={v} />
      </div>
    );
  }
}
