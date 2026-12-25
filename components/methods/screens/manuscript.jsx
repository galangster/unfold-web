import { Fragment } from "react";
import { MethodScreen, ScreenBar } from "../screen";

export default class ManuscriptScreen extends MethodScreen {
  start(){ this.g={}; return {k:0,br:{},fx:0,fy:0}; }
  live(c,dt){ let ch=false; for(const n in this.g) if(this.g[n]<1){ this.g[n]=Math.min(1,this.g[n]+dt/1.1); ch=true; } return ch?{k:this.state.k+1}:{}; }
  marks(){ if(!this.tx||!this.el) return []; const r=this.el.getBoundingClientRect(), k=r.width/390; return [...this.tx.querySelectorAll('[data-n]')].map(e=>{ const b=e.getBoundingClientRect(); return {n:e.dataset.n,x:(b.left+b.width/2-r.left)/k,y:(b.top+b.height/2-r.top)/k}; }); }
  sweep(x,y,rad){ (this.mk||[]).forEach(m=>{ if(this.g[m.n]==null&&Math.hypot(m.x-x,m.y-y)<rad) this.g[m.n]=this.still?1:.01; }); }
  demo(c){ const u=c%12; if(u<.4){ this.mk=null; this.g={}; return {fx:-60,fy:180}; } if(!this.mk) this.mk=this.marks(); const k=this.clamp((u-1)/5.5), y=195+k*500, x=195+150*Math.sin(k*17); (this.mk||[]).forEach(m=>{ if(this.g[m.n]==null&&m.y<y+6) this.g[m.n]=.01; }); return {fx:u>1&&k<1?x:-60,fy:y}; }
  view(s){
    const W=[["Rejoice",4],"in","the","Lord","always.","I","will","say","it","again:","Rejoice!",["Let",5],"your","gentleness","be","apparent","to","all.","The","Lord","is","near.",["Be",6],"anxious","for","nothing,","but","in","everything,","by","prayer","and","petition,","with","thanksgiving,","present","your","requests","to","God.",["And",7],"the","peace","of","God,","which","surpasses","all","understanding,","will","guard","your","hearts","and","your","minds","in","Christ","Jesus.",["Finally,",8],"brothers,","whatever","is","true,","whatever","is","honorable,","whatever","is","right,","whatever","is","pure,","whatever","is","lovely,","whatever","is","admirable⁠—if","anything","is","excellent","or","praiseworthy⁠—think","on","these","things.",["Whatever",9],"you","have","learned","or","received","or","heard","from","me,","or","seen","in","me,","put","it","into","practice.","And","the","God","of","peace","will","be","with","you."], gone=Object.keys(this.g).length>=6&&s.touched, nb=Object.keys(s.br).length;
    const d=this.drag((q,o,f)=>{ if(f) this.mk=this.marks(); this.setState({fx:q.x,fy:q.y}); this.sweep(q.x,q.y,46); },()=>this.setState({fx:-60}));
    const dn=d.down; d.down=e=>{ if(!this.state.touched) this.g={}; dn(e); };
    return { ...d, pct:Object.keys(this.g).length*16, keys:e=>{ if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){ e.preventDefault(); [4,5,6,7,8,9].forEach(n=>this.g[n]=this.still?1:.01); this.wake(); } }, txt:el=>{ this.tx=el; }, rub:!gone, finger:s.fx>0&&!gone, fx:s.fx, fy:s.fy,
      ws:W.map((w,i)=>{ const n=Array.isArray(w)?w[1]:0, t=n?w[0]:w, k=n?(this.g[n]||0):0, e=k*k; return {t,sp:' ',n:n?String(n):0,w:n?14*(1-this.sm(.3,1,k)):0,o:1-this.sm(.05,.62,k),dx:e*(60+n*9)*(n%2?1:-1),dy:-e*110,r:e*160*(n%2?1:-1),br:!!s.br[i],c:s.br[i]?'#78602B':'#1C1710',tap:()=>{ if(!gone||!i) return; const br={...this.state.br}; if(br[i]) delete br[i]; else if(Object.keys(br).length<6) br[i]=1; this.setState({br}); }}; }),
      cue:gone?(nb?'Read it with your own breaks. What stands out?':'Now tap the word where you think a new thought begins.'):'Sweep the verse numbers off the page.', foot:gone&&nb?(nb===1?'1 new paragraph':nb+' new paragraphs')+'. Tap a gold word to undo.':'Philippians 4:4–9, BSB' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#FAF7F2", color: "#1C1710", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <div style={{ position: "absolute", left: "14px", right: "14px", top: "178px", bottom: "96px", background: "#FFFFFF", boxShadow: "0 20px 60px rgba(70,50,20,.1)", borderRadius: "3px" }} />
            <div ref={v.txt} style={{ position: "absolute", left: "32px", right: "30px", top: "200px", font: "400 17px/27px var(--font-reading), Georgia, serif" }}>
              {v.ws?.map((w, i) => (
                <Fragment key={w.key ?? i}>
                  {w.br ? (
                    <span style={{ display: "block", height: "11px" }} />
                  ) : null}
                  {w.n ? (
                    <span data-n={w.n} style={{ display: "inline-block", width: `${w.w}px`, height: "20px", verticalAlign: "4px", font: "600 12px/20px var(--font-sans), system-ui, sans-serif", color: "#78602B", opacity: w.o, transform: `translate(${w.dx}px, ${w.dy}px) rotate(${w.r}deg)`, whiteSpace: "nowrap", overflow: "visible" }}>{w.n}</span>
                  ) : null}
                  <span onClick={w.tap} style={{ cursor: "pointer", color: w.c }}>{w.t}</span>
                  {w.sp}
                </Fragment>
              ))}
            </div>
            {v.rub ? (
              <div role="slider" tabIndex="0" aria-label="Sweep the numbers away" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
            ) : null}
            {v.finger ? (
              <div style={{ position: "absolute", left: `${v.fx}px`, top: `${v.fy}px`, width: "64px", height: "64px", margin: "-32px 0 0 -32px", borderRadius: "99px", background: "radial-gradient(circle, rgba(120,96,43,.3), rgba(120,96,43,0) 70%)", pointerEvents: "none" }} />
            ) : null}
            <p style={{ position: "absolute", left: "24px", right: "24px", bottom: "40px", margin: "0", textAlign: "center", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none" }}>{v.foot}</p>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#FAF7F2", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Paul did not write the numbers</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#78602B" }}>Philippians 4:4–9, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Rejoice in the Lord always. I will say it again: Rejoice! Let your gentleness be apparent to all. The Lord is near. Be anxious for nothing, but in everything, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus. Finally, brothers, whatever is true, whatever is honorable, whatever is right, whatever is pure, whatever is lovely, whatever is admirable—if anything is excellent or praiseworthy—think on these things. Whatever you have learned or received or heard from me, or seen in me, put it into practice. And the God of peace will be with you.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(28,23,16,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#1C1710" }}>Verse numbers were added many centuries later. They help you find a line, and they also chop up the thought.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#1C1710" }}>Take them away and read it as one page. Then decide for yourself where each new thought begins.</p>
          </div>
        ) : null}
        <ScreenBar title="Manuscript study" color="rgba(28,23,16,.7)" v={v} />
      </div>
    );
  }
}
