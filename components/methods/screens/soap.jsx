import { MethodScreen, ScreenBar } from "../screen";

export default class SoapScreen extends MethodScreen {
  start(){ return {i:0,a:0,s:-1,t:['','','',''],end:0}; }
  demo(c){ const u=(c/3)%4, i=Math.floor(u); return {i:-1,a:(i+this.sm(.74,1,u-i))%4,s:Math.floor(c/12)%1}; }
  view(s){
    const N=['Scripture','Observation','Application','Prayer'], Q=['Pick the line that stands out.','What do you see in it?','What does it change today?','Tell Him.'], PH=['','New mornings, not old ones saved up…','I can stop carrying yesterday into…','Father, thank You that…'], X=['We are not consumed,','for His mercies never fail.','They are new every morning;','great is Your faithfulness!'];
    const E=s.end, min=60, big=676-min*3, wt=k=>{ const d=Math.min(Math.abs(k-s.a),4-Math.abs(k-s.a)); return s.touched?this.clamp(1-Math.abs(k-s.a)):this.clamp(1-d); }; let y=168;
    const to=i=>{ this.setState({i}); this.go({a:i},650); }, fin=()=>this.go({end:1},900);
    return { lines:X.map((t,i)=>({t,on:s.s===i?'true':'false',bg:s.s===i?'#EFE3C4':'rgba(96,72,28,.08)',tap:()=>{ const tt=[...this.state.t]; tt[0]=t; this.wake({s:i,t:tt,i:1,a:0}); this.go({a:1},900); }})),
      rs:N.map((n,k)=>{ const w=wt(k)*(1-E), h=this.mix(min+(big-min)*w,169,E), r={l:n[0],n,y,h,bg:w>.5?'#FFFFFF':'rgba(255,255,255,0)',ls:this.mix(this.mix(.4,1.28,w),.62,E),ly:this.mix(this.mix(7,24,w),14,E),lo:.55+.45*Math.max(w,E),o:this.sm(.7,1,w),vis:w>.4?'visible':'hidden',ex:w>.5?'true':'false',q:Q[k],isS:k===0,isW:k>0,v:s.t[k],ph:PH[k],sum:s.t[k]||'(left blank)',so:E,ok:s.t[k]&&E<.5&&w<.5?'Done':'',go:k===3?'Finish':'Next',type:e=>{ const t=[...this.state.t]; t[k]=e.target.value; this.setState({t}); },next:()=>{ if(k===3) fin(); else to(k+1); },open:()=>{ this.wake(); if(this.state.end) this.go({end:0},600); to(k); }}; y+=h; return r; }),
      cue:E>.5?'Saved to your journal as one page.':'Four letters. One small thing in each.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#FAF7F2", color: "#1C1710", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.rs?.map((r, i) => (
              <div key={r.key ?? i} style={{ position: "absolute", left: "0", right: "0", top: `${r.y}px`, height: `${r.h}px`, boxSizing: "border-box", borderTop: "1px solid rgba(28,23,16,.16)", overflow: "hidden", background: r.bg }}>
                <p aria-hidden="true" style={{ position: "absolute", left: "22px", top: "0", width: "92px", margin: "0", textAlign: "center", font: "400 112px/112px var(--font-serif), Georgia, serif", color: "#78602B", opacity: r.lo, transformOrigin: "50% 0", transform: `translateY(${r.ly}px) scale(${r.ls})`, pointerEvents: "none" }}>{r.l}</p>
                <button onClick={r.open} aria-expanded={r.ex} style={{ position: "absolute", left: "118px", right: "0", top: "0", width: "272px", height: "60px", padding: "0 24px 0 0", border: "0", background: "none", color: "#1C1710", textAlign: "left", font: "600 16px/20px var(--font-sans), system-ui, sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between" }}>{r.n}<span style={{ color: "#78602B", font: "600 14px/20px var(--font-sans), system-ui, sans-serif" }}>{r.ok}</span></button>
                <div style={{ position: "absolute", left: "118px", right: "24px", top: "58px", opacity: r.o, visibility: r.vis }}>
                  <p style={{ margin: "0 0 8px", font: "400 15px/21px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)" }}>{r.q}</p>
                  {r.isS ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginLeft: "-8px" }}>
                      {v.lines?.map((x, i) => (
                        <button key={x.key ?? i} onClick={x.tap} aria-pressed={x.on} style={{ minHeight: "44px", padding: "4px 8px", border: "0", borderRadius: "8px", background: x.bg, color: "#1C1710", textAlign: "left", font: "400 17px/23px var(--font-reading), Georgia, serif", cursor: "pointer" }}>{x.t}</button>
                      ))}
                    </div>
                  ) : null}
                  {r.isW ? (
                    <>
                      <textarea aria-label={r.q} value={r.v} onChange={r.type} placeholder={r.ph} style={{ boxSizing: "border-box", display: "block", width: "248px", height: "148px", padding: "0", border: "0", outline: "none", resize: "none", background: "none", color: "#1C1710", font: "400 18px/28px var(--font-reading), Georgia, serif", caretColor: "#78602B" }} />
                      <button onClick={r.next} style={{ marginTop: "10px", minHeight: "44px", padding: "0 20px", border: "0", borderRadius: "999px", background: "#78602B", color: "#FAF7F2", font: "600 15px/20px var(--font-sans), system-ui, sans-serif", cursor: "pointer" }}>{r.go}</button>
                    </>
                  ) : null}
                </div>
                <p style={{ position: "absolute", left: "118px", right: "24px", top: "50px", margin: "0", font: "400 17px/24px var(--font-reading), Georgia, serif", opacity: r.so, pointerEvents: "none" }}>{r.sum}</p>
              </div>
            ))}
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#FAF7F2", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Four letters, one page</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#78602B" }}>Lamentations 3:22–23, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Because of the loving devotion of the LORD we are not consumed, for His mercies never fail. They are new every morning; great is Your faithfulness!</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(28,23,16,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#1C1710" }}>Scripture: copy the line that stood out. Observation: say what you see in it.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#1C1710" }}>Application: say what it changes today. Prayer: tell Him.</p>
          </div>
        ) : null}
        <ScreenBar title="SOAP" color="rgba(28,23,16,.7)" v={v} />
      </div>
    );
  }
}
