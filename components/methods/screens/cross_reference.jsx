import { Fragment } from "react";
import { MethodScreen, ScreenBar } from "../screen";

export default class CrossReferenceScreen extends MethodScreen {
  start(){ this.CH=[50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22]; let a=0; this.off=this.CH.map(c=>{ const o=a; a+=c; return o; }); return {x:24,f:0,g:0}; }
  X(b,c){ return 24+(this.off[b]+c-.5)/1189*342; }
  R(){ return this._r||(this._r=[[0,22,'“God Himself will provide the lamb.”','From Genesis 22:8, BSB'],[1,12,'“…when I see the blood, I will pass over you.”','From Exodus 12:13, BSB'],[22,53,'He was led like a lamb to the slaughter.','From Isaiah 53:7, BSB'],[42,1,'“Look, the Lamb of God, who takes away the sin of the world!”','From John 1:29, BSB'],[65,5,'“Worthy is the Lamb, who was slain.”','From Revelation 5:12, BSB']].map(r=>({x:this.X(r[0],r[1]),t:r[2],r:r[3]}))); }
  demo(c){ const u=c%16, p=this.sm(.8,12,u), x=24+342*p; return {x,f:this.found(x),g:this.found(x)}; }
  found(x){ return this.R().filter(r=>r.x<=x+7).length; }
  view(s){
    const R=this.R(), n=s.f; let near=0; R.forEach((r,i)=>{ if(Math.abs(r.x-s.x)<Math.abs(R[near].x-s.x)) near=i; }); if(near>=n) near=Math.max(0,n-1);
    const d=this.drag(q=>{ const x=this.clamp(q.x,24,366), f=Math.max(this.state.touched?this.state.f:0,this.found(x)); if(f>this.state.f) this.go({g:f},900); this.setState({f}); this.chase({x}); });
    const arcs=[]; for(let j=1;j<5;j++) for(let i=0;i<j;i++){ const a=R[i].x,b=R[j].x,r=(b-a)/2, hot=i===j-1||j===near||i===near, k=s.touched?this.clamp(s.g-j):this.clamp((s.x-a)/(b-a)); if(k<=0) continue; arcs.push({d:'M'+a+' 456 A'+r+' '+(r*1.32+8)+' 0 0 1 '+b+' 456',c:hot?'#F0D393':'#C8A55C',w:hot?1.6:1,o:hot?.95:.4,k:(k*100)+' 200'}); }
    return { ...d, pct:Math.round((s.x-24)/3.42), keys:e=>{ const k={ArrowRight:1,ArrowLeft:-1}[e.key]; if(k){ this.wake(); const m=this.clamp(near+(n?k:0),0,4), f=Math.max(n,m+1); this.go({x:R[m].x,g:f},800); this.setState({f}); } }, arcs,
      bars:this.CH.map((c,i)=>({x:(24+this.off[i]/1189*342).toFixed(2),w:Math.max(.5,c/1189*342-.7).toFixed(2),h:4+Math.sqrt(c)*2.6,o:i<39?.34:.62})), pts:R.map((r,i)=>({x:r.x,f:i<n?'#F3DFAE':'#0A0A0A',g:i===near&&n?15:9,go:i<n?.28:0})), mx:s.x, ml:'M'+s.x+' 523 V464', edge:1,
      vs:R.map((r,i)=>({t:r.t,r:r.r,o:n&&i===near?1:0})).concat([{t:'Every book of the Bible, in order.',r:'Each bar is one book',o:n?0:1}]), cue:n>=5?'Isaac asked where the lamb was. Here is the answer.':'Drag along the Bible, from Genesis to Revelation.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "-205px", top: "100px", width: "800px", height: "800px", background: "radial-gradient(circle, rgba(200,165,92,.22), rgba(200,165,92,.05) 44%, rgba(200,165,92,0) 66%)" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              {v.arcs?.map((a, i) => (
                <path key={a.key ?? i} d={a.d} fill="none" stroke={a.c} strokeWidth={a.w} opacity={a.o} pathLength="100" strokeDasharray={a.k} />
              ))}
              {v.bars?.map((b, i) => (
                <rect key={b.key ?? i} x={b.x} y="462" width={b.w} height={b.h} fill="#F5F0EB" opacity={b.o} />
              ))}
              {v.pts?.map((q, i) => (
                <Fragment key={q.key ?? i}>
                  <circle cx={q.x} cy="458" r={q.g} fill="#C8A55C" opacity={q.go} />
                  <circle cx={q.x} cy="458" r="4.500" fill={q.f} stroke="#F3DFAE" strokeWidth="1.5" />
                </Fragment>
              ))}
              <circle cx={v.mx} cy="540" r="17" fill="none" stroke="#C8A55C" />
              <circle cx={v.mx} cy="540" r="5" fill="#F3DFAE" />
              <path d={v.ml} stroke="#C8A55C" strokeWidth="1" opacity=".5" />
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.vs?.map((v, i) => (
              <div key={v.key ?? i} style={{ position: "absolute", left: "32px", right: "32px", top: "602px", textAlign: "center", opacity: v.o, transition: "opacity 280ms ease-out", pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 27px/34px var(--font-serif), Georgia, serif", textWrap: "balance" }}>{v.t}</p>
                <p style={{ margin: "12px 0 0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "#C8A55C" }}>{v.r}</p>
              </div>
            ))}
            <p style={{ position: "absolute", left: "24px", top: "572px", margin: "0", font: "400 12px/16px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", opacity: v.edge, transition: "opacity 280ms ease-out", pointerEvents: "none" }}>Genesis</p>
            <p style={{ position: "absolute", right: "24px", top: "572px", margin: "0", font: "400 12px/16px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", opacity: v.edge, transition: "opacity 280ms ease-out", pointerEvents: "none" }}>Revelation</p>
            <div role="slider" tabIndex="0" aria-label="Move along the Bible" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Follow the Lamb</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>John 1:29, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>The next day John saw Jesus coming toward him and said, “Look, the Lamb of God, who takes away the sin of the world!</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Isaac asked where the lamb was. It took the rest of the Bible to answer him.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Go from Genesis to Exodus to Isaiah to John, and end at the throne in Revelation. It is one question and one answer.</p>
          </div>
        ) : null}
        <ScreenBar title="Cross-reference study" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
