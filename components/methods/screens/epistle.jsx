import { MethodScreen, ScreenBar } from "../screen";

export default class EpistleScreen extends MethodScreen {
  swaps = ["cue", "foot"];

  start(){ return {p:0,k:-1}; }
  demo(c){ const u=c%16; const p=this.sm(1.2,4.6,u)*(1-this.sm(14.4,15.8,u)); return {p,k:u>5&&u<14?Math.min(7,Math.floor((u-5)/1.05)):-1}; }
  view(s){
    const p=s.p, a=this.sm(0,.36,p), b=this.sm(.3,.7,p), c=this.sm(.62,1,p), full=p>.97&&s.touched&&!this.dn, r={};
    for(let i=0;i<8;i++){ const on=i<=s.k, hot=i===s.k; r['c'+i]=on?(hot?'#9A3A24':'#8A6420'):'#1C1710'; r['f'+i]=hot?'rgba(154,58,36,.55)':on?'rgba(138,100,32,.3)':'rgba(138,100,32,0)'; }
    const F=['He just finished a long argument. This is what it adds up to.','Here comes his reason.','It starts with the thing you would skip.','You learn to stay.','Staying changes who you are.','And that is how a hard year ends in hope.','Why it will not let you down.','It was His love the whole time.'];
    const d=this.drag((q,o,f)=>{ if(f){ this.p0=this.state.p; this.setState({k:-1}); } this.setState({p:this.clamp(this.p0+(q.y-o.y)/330)}); },()=>this.go({p:this.state.p>.25?1:0},700));
    return { ...d, ...r, pct:Math.round(p*100), keys:e=>{ if(e.key==='ArrowDown'){ this.wake(); this.go({p:1},1200); } }, ty:this.mix(320,168,this.sm(.1,.9,p)), r1:a*100, r2:-180*(1-b), r3:-180*(1-c), s2:.4*(1-b), s3:.4*(1-c), v2:b>.01?1:0, v3:c>.01?1:0, hide:full?'none':undefined, nb:full?'block':'none',
      next:()=>this.setState(st=>({k:st.k>=7?0:st.k+1})), cue:full?(s.k<0?'Now tap to follow his thought.':s.k<7?'Tap for the next step.':'That is the whole argument. Tap to follow it again.'):'Swipe down to open the letter.', foot:s.k>=0?F[s.k]:p>.9?'Romans 5:1, 3–5, BSB':'' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "-205px", top: "40px", width: "800px", height: "800px", background: "radial-gradient(circle, rgba(200,165,92,.32), rgba(200,165,92,.08) 42%, rgba(200,165,92,0) 68%)" }} />
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <div style={{ position: "absolute", left: "26px", top: `${v.ty}px`, width: "338px", height: "196px", perspective: "1400px", perspectiveOrigin: "50% 260px" }}>
              <div style={{ position: "absolute", left: "0", width: "338px", height: "196px", boxSizing: "border-box", padding: "0 26px", display: "flex", alignItems: "center", color: "#1C1710", textWrap: "pretty", font: "400 19px/29px var(--font-reading), Georgia, serif", top: "196px", background: "linear-gradient(180deg, #FBF5E8, #F3E9D3)", transformOrigin: "50% 0", transform: `rotateX(${v.r2}deg)`, transformStyle: "preserve-3d", opacity: v.v2 }}>
                <p style={{ margin: "0" }}>{"Not only that, but we also rejoice in our sufferings, "}<span style={{ color: v.c1, boxShadow: `inset 0 -2px 0 ${v.f1}`, transition: "color 400ms ease-out, box-shadow 400ms ease-out" }}>because</span>{" we know that "}<span style={{ color: v.c2, boxShadow: `inset 0 -2px 0 ${v.f2}`, transition: "color 400ms ease-out, box-shadow 400ms ease-out" }}>suffering</span>{" produces "}<span style={{ color: v.c3, boxShadow: `inset 0 -2px 0 ${v.f3}`, transition: "color 400ms ease-out, box-shadow 400ms ease-out" }}>perseverance;</span>{" perseverance, "}<span style={{ color: v.c4, boxShadow: `inset 0 -2px 0 ${v.f4}`, transition: "color 400ms ease-out, box-shadow 400ms ease-out" }}>character;</span>{" and character, "}<span style={{ color: v.c5, boxShadow: `inset 0 -2px 0 ${v.f5}`, transition: "color 400ms ease-out, box-shadow 400ms ease-out" }}>hope.</span></p>
                <div style={{ position: "absolute", inset: "0", background: "#2A1D0B", opacity: v.s2 }} />
                <div style={{ position: "absolute", left: "0", width: "338px", height: "196px", boxSizing: "border-box", padding: "0 26px", display: "flex", alignItems: "center", color: "#1C1710", textWrap: "pretty", font: "400 19px/29px var(--font-reading), Georgia, serif", top: "196px", background: "linear-gradient(180deg, #FBF5E8, #F3E9D3)", borderRadius: "0 0 4px 4px", transformOrigin: "50% 0", transform: `rotateX(${v.r3}deg)`, opacity: v.v3 }}>
                  <p style={{ margin: "0" }}>{"And hope does not disappoint us, "}<span style={{ color: v.c6, boxShadow: `inset 0 -2px 0 ${v.f6}`, transition: "color 400ms ease-out, box-shadow 400ms ease-out" }}>because</span>{" God has poured out "}<span style={{ color: v.c7, boxShadow: `inset 0 -2px 0 ${v.f7}`, transition: "color 400ms ease-out, box-shadow 400ms ease-out" }}>His love</span>{" into our hearts through the Holy Spirit, whom He has given us."}</p>
                  <div style={{ position: "absolute", inset: "0", background: "#2A1D0B", opacity: v.s3 }} />
                </div>
              </div>
              <div style={{ position: "absolute", left: "0", width: "338px", height: "196px", boxSizing: "border-box", padding: "0 26px", display: "flex", alignItems: "center", color: "#1C1710", textWrap: "pretty", font: "400 19px/29px var(--font-reading), Georgia, serif", top: "0", background: "linear-gradient(180deg, #FBF5E8, #F3E9D3)", borderRadius: "4px 4px 0 0" }}>
                <p style={{ margin: "0" }}><span style={{ color: v.c0, boxShadow: `inset 0 -2px 0 ${v.f0}`, transition: "color 400ms ease-out, box-shadow 400ms ease-out" }}>Therefore,</span>{" since we have been justified through faith, we have peace with God through our Lord Jesus Christ,"}</p>
              </div>
              <div style={{ position: "absolute", left: "0", width: "338px", height: "196px", boxSizing: "border-box", padding: "0 26px", display: "flex", alignItems: "center", color: "#1C1710", textWrap: "pretty", font: "400 19px/29px var(--font-reading), Georgia, serif", top: "0", background: "linear-gradient(180deg, #EFE2C6, #E3D2AE)", borderRadius: "4px", transformOrigin: "50% 0", transform: `rotateX(${v.r1}deg)`, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", justifyContent: "center", boxShadow: "0 30px 60px rgba(0,0,0,.4)" }}>
                <svg width="338" height="196" viewBox="0 0 338 196" style={{ position: "absolute", inset: "0" }} aria-hidden="true"><path d="M0 0 L169 112 L338 0" fill="none" stroke="#B99F6C" strokeWidth="1" /></svg>
                <div style={{ position: "absolute", top: "80px", width: "62px", height: "62px", borderRadius: "99px", background: "radial-gradient(circle at 36% 30%, #C4523A, #8E2F1F 72%)", boxShadow: "0 5px 12px rgba(70,20,10,.4)", display: "grid", placeItems: "center" }}><div style={{ width: "42px", height: "42px", borderRadius: "99px", border: "1.5px solid rgba(255,220,200,.4)" }} /></div>
                <p style={{ position: "absolute", top: "158px", margin: "0", font: "400 20px/24px var(--font-serif), Georgia, serif", color: "#4A3818" }}>To Rome, from Paul</p>
              </div>
            </div>
            <div role="slider" tabIndex="0" aria-label="Unfold the letter" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px", display: v.hide }} />
            <button onClick={v.next} aria-label="Follow the thought to the next word" style={{ position: "absolute", left: "0", right: "0", top: "98px", width: "390px", height: "746px", border: "0", padding: "0", background: "none", cursor: "pointer", display: v.nb, outlineOffset: "-6px" }} />
            <p aria-hidden={v.footH0} style={{ margin: "0", position: "absolute", left: "30px", right: "30px", bottom: "28px", textAlign: "center", font: "400 15px/22px var(--font-sans), system-ui, sans-serif", color: "#F5F0EB", textWrap: "balance", pointerEvents: "none", opacity: v.footO0, transition: `opacity 180ms ease-out ${v.footW0}` }}>{v.foot0}</p>
            <p aria-hidden={v.footH1} style={{ margin: "0", position: "absolute", left: "30px", right: "30px", bottom: "28px", textAlign: "center", font: "400 15px/22px var(--font-sans), system-ui, sans-serif", color: "#F5F0EB", textWrap: "balance", pointerEvents: "none", opacity: v.footO1, transition: `opacity 180ms ease-out ${v.footW1}` }}>{v.foot1}</p>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Read it like a letter</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Romans 5:1, 3–5, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Therefore, since we have been justified through faith, we have peace with God through our Lord Jesus Christ, Not only that, but we also rejoice in our sufferings, because we know that suffering produces perseverance; perseverance, character; and character, hope. And hope does not disappoint us, because God has poured out His love into our hearts through the Holy Spirit, whom He has given us.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Someone carried this to Rome and read it out loud to a room. It has an argument, and each step leans on the one before.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Follow the small words, like therefore and because. They show you how he got from suffering to hope.</p>
          </div>
        ) : null}
        <ScreenBar title="Epistle study" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
