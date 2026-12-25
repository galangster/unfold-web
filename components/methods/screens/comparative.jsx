import { Fragment } from "react";
import { MethodScreen, ScreenBar } from "../screen";

export default class ComparativeScreen extends MethodScreen {
  swaps = ["cue", "note"];

  start(){ return {p:0}; }
  demo(c){ const u=c%8; return {p:this.sm(1.4,3.2,u)*(1-this.sm(5.4,7.2,u))}; }
  view(s){
    const p=s.p, X=[['Be'],['still','still,',60,66],['and'],['know'],['that'],['I'],['am'],['God;','God:',75,75],['I'],['will'],['be'],['exalted'],['among'],['the'],['nations,','heathen,',121,128],['I'],['will'],['be'],['exalted'],['over','in',70,36],['the'],['earth.']];
    const d=this.drag((q,o,f)=>{ if(f) this.p0=this.state.p; this.setState({p:this.clamp(this.p0+(q.x-o.x)/230)}); },(q,o,v)=>{ const tap=Math.hypot(q.x-o.x,q.y-o.y)<6; this.go({p:tap?(o.x>195?1:0):Math.abs(v.x)>.4?(v.x>0?1:0):this.state.p>.5?1:0},420); });
    return { ...d, pct:Math.round(p*100), keys:e=>{ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ this.wake(); this.go({p:e.key==='ArrowRight'?1:0},600); } }, old:p, kx:p*282, fa:p<.5?600:400, fb:p<.5?400:600,
      ws:X.map((w,i)=>({br:[4,10,14,18].includes(i),a:w[0],b:w[1]||'',sp:' ',same:!w[1],diff:!!w[1],w:w[1]?this.mix(w[2],w[3],this.sm(.3,.7,p)):0,ya:-4*this.sm(0,.55,p),yb:4*(1-this.sm(.45,1,p)),oa:1-this.sm(.08,.5,p),ob:this.sm(.5,.92,p)})),
      note:p<.5?'God is exalted “over” the earth. He is above the noise in it.':'“Heathen” sounds like an insult now. In 1611 it was a word for the other nations.', cue:'Slide between them. Only the gold words change.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#FAF7F2", color: "#1C1710", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, #F3E4C4, #FAF7F2 60%)", opacity: v.old }} />
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <div style={{ position: "absolute", left: "30px", right: "24px", top: "212px", font: "400 41.5px/54px var(--font-serif), Georgia, serif", pointerEvents: "none" }}>
              {v.ws?.map((w, i) => (
                <Fragment key={w.key ?? i}>
                  {w.br ? (
                    <br />
                  ) : null}
                  {w.same ? (
                    <span>{w.a}</span>
                  ) : null}
                  {w.diff ? (
                    <span style={{ position: "relative", display: "inline-block", verticalAlign: "top", height: "54px", width: `${w.w}px`, color: "#78602B", borderRadius: "6px", background: "rgba(96,72,28,.08)" }}>
                      <span style={{ position: "absolute", left: "4px", top: "0", whiteSpace: "nowrap", transform: `translateY(${w.ya}px)`, opacity: w.oa }}>{w.a}</span>
                      <span style={{ position: "absolute", left: "4px", top: "0", whiteSpace: "nowrap", transform: `translateY(${w.yb}px)`, opacity: w.ob }}>{w.b}</span>
                    </span>
                  ) : null}
                  {w.sp}
                </Fragment>
              ))}
            </div>
            <p aria-hidden={v.noteH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "586px", font: "400 18px/28px var(--font-reading), Georgia, serif", pointerEvents: "none", textWrap: "pretty", opacity: v.noteO0, transition: `opacity 180ms ease-out ${v.noteW0}` }}>{v.note0}</p>
            <p aria-hidden={v.noteH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "586px", font: "400 18px/28px var(--font-reading), Georgia, serif", pointerEvents: "none", textWrap: "pretty", opacity: v.noteO1, transition: `opacity 180ms ease-out ${v.noteW1}` }}>{v.note1}</p>
            <div style={{ position: "absolute", left: "32px", right: "32px", bottom: "44px", height: "88px", pointerEvents: "none" }}>
              <div style={{ position: "absolute", left: "0", right: "0", top: "22px", height: "2px", background: "rgba(28,23,16,.16)" }} />
              <div style={{ position: "absolute", left: `${v.kx}px`, top: "1px", width: "44px", height: "44px", borderRadius: "99px", background: "#78602B", boxShadow: "0 8px 22px rgba(96,72,28,.3)", display: "grid", placeItems: "center", color: "#FAF7F2" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg>
              </div>
              <p style={{ position: "absolute", left: "0", top: "58px", margin: "0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", fontWeight: v.fa }}>BSB, today</p>
              <p style={{ position: "absolute", right: "0", top: "58px", margin: "0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", fontWeight: v.fb }}>KJV, 1611</p>
            </div>
            <div role="slider" tabIndex="0" aria-label="Slide between two translations" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#FAF7F2", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Two translations, one line</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#78602B" }}>Psalm 46:10, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>“Be still and know that I am God; I will be exalted among the nations, I will be exalted over the earth.”</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(28,23,16,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#1C1710" }}>The King James says “heathen” and “in the earth.” The Berean says “nations” and “over the earth.”</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#1C1710" }}>Most of the line does not move at all. When translators four hundred years apart land on the same words, lean on them.</p>
          </div>
        ) : null}
        <ScreenBar title="Comparative translation" color="rgba(28,23,16,.7)" v={v} />
      </div>
    );
  }
}
