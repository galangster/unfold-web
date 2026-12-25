import { MethodScreen, ScreenBar } from "../screen";

export default class RhetoricalScreen extends MethodScreen {
  start(){ return {p:0}; }
  demo(c){ const u=c%11; return {p:this.sm(1.2,4.2,u)*(1-this.sm(8,10.4,u))}; }
  view(s){
    const p=s.p, d=this.drag((q,o,f)=>{ if(f) this.p0=this.state.p; this.setState({p:this.clamp(this.p0+(o.y-q.y)/330)}); },()=>this.go({p:this.state.p>.42?1:0},650));
    return { ...d, pct:Math.round(p*100), keys:e=>{ if(e.key==='ArrowUp'||e.key==='ArrowDown'){ this.wake(); this.go({p:e.key==='ArrowUp'?1:0},900); } }, rx:p*180, ty:184+36*this.sm(.5,1,p), shade:.13*Math.sin(p*Math.PI), back:this.mix(1,.0,this.sm(.86,1,p)), eo:this.sm(.85,1,p), cue:p>.85?'The matching lines meet.':'Fold the page. Swipe up.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "-205px", top: "20px", width: "800px", height: "800px", background: "radial-gradient(circle, rgba(200,165,92,.3), rgba(200,165,92,.08) 40%, rgba(200,165,92,0) 68%)" }} />
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <div style={{ position: "absolute", left: "14px", top: `${v.ty}px`, width: "362px", height: "516px", perspective: "3600px", perspectiveOrigin: "50% 50%" }}>
              <div style={{ position: "absolute", left: "0", top: "0", width: "362px", height: "258px", background: "linear-gradient(180deg, #FAF4E6, #F1E7D0)", borderRadius: "4px 4px 0 0" }}>
                <div style={{ position: "absolute", left: "20px", right: "8px", whiteSpace: "nowrap", top: "16px", height: "38px", display: "flex", alignItems: "center", gap: "12px", font: "400 22.5px/28px var(--font-serif), Georgia, serif", color: "#1C1710" }}><span style={{ flex: "none", width: "9px", height: "9px", borderRadius: "9px", background: "#B4682F" }} />No one can serve two masters:</div>
                <div style={{ position: "absolute", left: "20px", right: "8px", whiteSpace: "nowrap", top: "98px", height: "38px", display: "flex", alignItems: "center", gap: "12px", font: "400 22.5px/28px var(--font-serif), Georgia, serif", color: "#1C1710" }}><span style={{ flex: "none", width: "9px", height: "9px", borderRadius: "9px", background: "#4F7D7A" }} />Either he will hate the one</div>
                <div style={{ position: "absolute", left: "20px", right: "8px", whiteSpace: "nowrap", top: "180px", height: "38px", display: "flex", alignItems: "center", gap: "12px", font: "400 22.5px/28px var(--font-serif), Georgia, serif", color: "#1C1710" }}><span style={{ flex: "none", width: "9px", height: "9px", borderRadius: "9px", background: "#8A6BA0" }} />and love the other,</div>
              </div>
              <div style={{ position: "absolute", left: "0", top: "258px", width: "362px", height: "258px", transformOrigin: "50% 0", transform: `rotateX(${v.rx}deg)`, transformStyle: "preserve-3d" }}>
                <div style={{ position: "absolute", inset: "0", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: "linear-gradient(180deg, #EFE4CB, #FAF4E6 16%)", borderRadius: "0 0 4px 4px" }}>
                  <div style={{ position: "absolute", left: "20px", right: "8px", whiteSpace: "nowrap", top: "8px", height: "38px", display: "flex", alignItems: "center", gap: "12px", font: "400 22.5px/28px var(--font-serif), Georgia, serif", color: "#1C1710" }}><span style={{ flex: "none", width: "9px", height: "9px", borderRadius: "9px", background: "#8A6BA0" }} />or he will be devoted to the one</div>
                  <div style={{ position: "absolute", left: "20px", right: "8px", whiteSpace: "nowrap", top: "90px", height: "38px", display: "flex", alignItems: "center", gap: "12px", font: "400 22.5px/28px var(--font-serif), Georgia, serif", color: "#1C1710" }}><span style={{ flex: "none", width: "9px", height: "9px", borderRadius: "9px", background: "#4F7D7A" }} />and despise the other.</div>
                  <div style={{ position: "absolute", left: "20px", right: "8px", whiteSpace: "nowrap", top: "172px", height: "38px", display: "flex", alignItems: "center", gap: "12px", font: "400 22.5px/28px var(--font-serif), Georgia, serif", color: "#1C1710" }}><span style={{ flex: "none", width: "9px", height: "9px", borderRadius: "9px", background: "#B4682F" }} />You cannot serve both God and money.</div>
                  <div style={{ position: "absolute", inset: "0", background: "#2A1D0B", opacity: v.shade }} />
                </div>
                <div style={{ position: "absolute", inset: "0", transform: "rotateX(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: `rgba(250,244,230,${v.back})`, borderRadius: "4px 4px 0 0" }}>
                  <div style={{ position: "absolute", left: "20px", right: "8px", whiteSpace: "nowrap", top: "48px", height: "38px", display: "flex", alignItems: "center", gap: "12px", font: "400 22.5px/28px var(--font-serif), Georgia, serif", color: "#1C1710" }}><span style={{ flex: "none", width: "9px", height: "9px", borderRadius: "9px", background: "#B4682F" }} />You cannot serve both God and money.</div>
                  <div style={{ position: "absolute", left: "20px", right: "8px", whiteSpace: "nowrap", top: "130px", height: "38px", display: "flex", alignItems: "center", gap: "12px", font: "400 22.5px/28px var(--font-serif), Georgia, serif", color: "#1C1710" }}><span style={{ flex: "none", width: "9px", height: "9px", borderRadius: "9px", background: "#4F7D7A" }} />and despise the other.</div>
                  <div style={{ position: "absolute", left: "20px", right: "8px", whiteSpace: "nowrap", top: "212px", height: "38px", display: "flex", alignItems: "center", gap: "12px", font: "400 22.5px/28px var(--font-serif), Georgia, serif", color: "#1C1710" }}><span style={{ flex: "none", width: "9px", height: "9px", borderRadius: "9px", background: "#8A6BA0" }} />or he will be devoted to the one</div>
                  <div style={{ position: "absolute", inset: "0", background: "#2A1D0B", opacity: v.shade }} />
                </div>
              </div>
            </div>
            <p style={{ position: "absolute", left: "36px", right: "36px", top: "520px", margin: "0", textAlign: "center", font: "400 20px/31px var(--font-reading), Georgia, serif", textWrap: "balance", opacity: v.eo, pointerEvents: "none" }}>Every line has a partner. The first and last lines are the point: you only get one master.</p>
            <p style={{ position: "absolute", left: "0", right: "0", bottom: "40px", margin: "0", textAlign: "center", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none" }}>Matthew 6:24, BSB</p>
            <div role="slider" tabIndex="0" aria-label="Fold the page" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>The verse folds in the middle</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Matthew 6:24, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>No one can serve two masters: Either he will hate the one and love the other, or he will be devoted to the one and despise the other. You cannot serve both God and money.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>The first line matches the last. The second matches the fifth. The two in the middle match each other.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>People built speeches this way so they could be remembered. The outside lines tell you the point: one master.</p>
          </div>
        ) : null}
        <ScreenBar title="Rhetorical analysis" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
