import { MethodScreen, ScreenBar } from "../screen";

export default class MemorizationScreen extends MethodScreen {
  swaps = ["cue", "foot"];

  start(){ return {n:0,pk:-1,ph:.02}; }
  demo(c){ const n=Math.floor(this.clamp((c%16-1.5)/2,0,6)); return n!==this.state.n?{n,ph:.02+n/6*.98}:{}; }
  view(s){
    const W='I lift up my eyes to the hills. From where does my help come? My help comes from the LORD, the Maker of heaven and earth.'.split(' '), ord=[4,11,17,23,1,14,20,7,25,9,3,13,18,6,0,22,10,16,21,5,2,12,24,19,8,15], hid=new Set(ord.slice(0,Math.round(s.n*W.length/6))), full=s.n>=6;
    const k=s.ph, r=46, x=195, y=110, rx=Math.abs(1-2*k)*r;
    return { ws:W.map((t,i)=>{ const h=hid.has(i), p=s.pk===i; return {t,o:h&&!p?0:1,l:h?(p?.35:.8):0,pe:h?'auto':'none',peek:()=>{ this.wake({pk:i}); },off:()=>{ if(this.state.pk===i) this.setState({pk:-1}); }}; }),
      moon:'M'+x+' '+(y-r)+' A'+r+' '+r+' 0 0 1 '+x+' '+(y+r)+' A'+rx+' '+r+' 0 0 '+(k<.5?0:1)+' '+x+' '+(y-r)+'Z', halo:.15+.85*k,
      cue:full?'Now say it out loud, without the page.':s.n?'Say it again. Tap when you are ready.':'Say it out loud. Then tap, and a few words will leave.', foot:s.n?'Hold a line to peek':'Psalm 121:1–2, BSB', nextLabel:full?'Bring the words back':'Take away a few more words',
      next:()=>{ const t=this.state.touched?this.state.n:0, n=t>=6?0:t+1; this.wake({n,pk:-1}); this.go({ph:.02+n/6*.98},900); } };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <svg width="390" height="230" viewBox="0 0 390 230" style={{ position: "absolute", left: "0", top: "176px" }} aria-hidden="true">
              <defs><radialGradient id="mg"><stop offset="0" stopColor="#C8A55C" stopOpacity=".55" /><stop offset="1" stopColor="#C8A55C" stopOpacity="0" /></radialGradient></defs>
              <circle cx="195" cy="110" r="108" fill="url(#mg)" opacity={v.halo} />
              <circle cx="195" cy="110" r="46" fill="#141210" stroke="rgba(245,240,235,.16)" />
              <path d={v.moon} fill="#EBD6A2" />
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <button onClick={v.next} aria-label={v.nextLabel} style={{ position: "absolute", left: "0", top: "98px", width: "390px", height: "746px", border: "0", background: "none", padding: "0", cursor: "pointer", outlineOffset: "-6px" }} />
            <div style={{ position: "absolute", left: "30px", right: "26px", top: "432px", display: "flex", flexWrap: "wrap", gap: "0 8px", pointerEvents: "none" }}>
              {v.ws?.map((w, i) => (
                <span key={w.key ?? i} onPointerDown={w.peek} onPointerUp={w.off} onPointerLeave={w.off} onPointerCancel={w.off} style={{ position: "relative", font: "400 26px/46px var(--font-reading), Georgia, serif", color: "#F5F0EB", pointerEvents: w.pe, cursor: "pointer", touchAction: "none" }}>
                  <span style={{ opacity: w.o, transition: "opacity 700ms ease-out" }}>{w.t}</span>
                  <span style={{ position: "absolute", left: "0", right: "0", bottom: "8px", height: "1px", background: "#C8A55C", opacity: w.l, transition: "opacity 700ms ease-out" }} />
                </span>
              ))}
            </div>
            <p aria-hidden={v.footH0} style={{ margin: "0", position: "absolute", left: "0", right: "0", bottom: "40px", textAlign: "center", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", opacity: v.footO0, transition: `opacity 180ms ease-out ${v.footW0}` }}>{v.foot0}</p>
            <p aria-hidden={v.footH1} style={{ margin: "0", position: "absolute", left: "0", right: "0", bottom: "40px", textAlign: "center", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", opacity: v.footO1, transition: `opacity 180ms ease-out ${v.footW1}` }}>{v.foot1}</p>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Learn two lines by heart</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Psalm 121:1–2, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>I lift up my eyes to the hills. From where does my help come? My help comes from the LORD, the Maker of heaven and earth.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Travelers sang this on the road up to Jerusalem. They knew it without a page.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Read it aloud three times. Then cover it and say what you can. It is fine to look.</p>
          </div>
        ) : null}
        <ScreenBar title="Meditation and memorization" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
