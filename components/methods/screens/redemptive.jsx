import { MethodScreen, ScreenBar } from "../screen";

export default class RedemptiveScreen extends MethodScreen {
  start(){ return {p:0,w:0}; }
  live(c){ return {w:c}; }
  demo(c){ const u=c%12; return {p:this.sm(1.4,5.6,u)*(1-this.sm(9,11.4,u))}; }
  view(s){
    const p=s.p, z=Math.pow(9,1-p), cx=195, cy=430, R=150, A=[-90,0,90,180], P=(a,r=R)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)], f=P(0);
    const ax=this.mix(195,f[0],this.sm(0,1,p)), ay=this.mix(410,f[1],p);
    const arc=a=>{ const a0=P(a-39),a1=P(a+39); return 'M'+a0[0].toFixed(1)+' '+a0[1].toFixed(1)+' A'+R+' '+R+' 0 0 1 '+a1[0].toFixed(1)+' '+a1[1].toFixed(1); };
    const C=['#A9C6BE','#C98A66','#F0D393','#F7EBD0'], N=[['Creation','God makes it good',195,250],['The fall','People hide',306,0],['Rescue','Jesus comes to look',195,574],['All things new','God comes to stay',84,0]];
    const d=this.drag((q,o,g)=>{ if(g) this.p0=this.state.p; this.setState({p:this.clamp(this.p0+(q.y-o.y)/330)}); },()=>this.go({p:this.state.p>.45?1:0},900));
    const lab=[[195,cy-R-66],[cx+R-66,cy-22],[195,cy+R+18],[cx-R+70,cy-22]];
    return { ...d, onw:0, pct:Math.round(p*100), keys:e=>{ if(e.key==='ArrowDown'||e.key==='ArrowUp'){ this.wake(); this.go({p:e.key==='ArrowDown'?1:0},1800); } },
      cam:'translate('+ax+' '+ay+') scale('+z+') translate('+(-f[0])+' '+(-f[1])+')', seg:A.map((a,i)=>({d:arc(a),c:C[i],w:3/Math.pow(z,.8),o:this.sm(.38,.7,p)})), vx:ax, vy:ay, vs:this.mix(1,.12,this.sm(0,.8,p)), vo:1-this.sm(.34,.56,p), dot:this.sm(.5,.8,p), dot2:.3*this.sm(.5,.8,p), r0:1-this.sm(0,.15,p), gl:.35+.65*p,
      lb:N.map((n,i)=>({t:n[0],b:n[1],c:C[i],x:lab[i][0],y:lab[i][1],o:this.sm(.8,1,p)})), eo:this.sm(.85,1,p),
      stars:Array.from({length:34},(_,i)=>{ const x=(i*137.5)%390,y=100+(i*211)%720,q=1+.25*(1-p); return {x:195+(x-195)*q,y:430+(y-430)*q,r:.6+(i%4)*.28,o:p*(.22+.2*Math.sin(s.w+i))}; }), cue:p>.9?'Your verse is one point in this story.':'Swipe down to step back from the verse.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "-205px", top: "40px", width: "800px", height: "800px", opacity: v.gl, background: "radial-gradient(circle, rgba(200,165,92,.44), rgba(200,165,92,.12) 40%, rgba(200,165,92,0) 68%)" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none", opacity: ".14", mixBlendMode: "overlay", background: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              {v.stars?.map((k, i) => (
                <circle key={k.key ?? i} cx={k.x} cy={k.y} r={k.r} fill="#F5F0EB" opacity={k.o} />
              ))}
              <g transform={v.cam}>
                {v.seg?.map((g, i) => (
                  <path key={g.key ?? i} d={g.d} fill="none" stroke={g.c} strokeWidth={g.w} strokeLinecap="round" opacity={g.o} />
                ))}
              </g>
              <circle cx={v.vx} cy={v.vy} r="16" fill="#C8A55C" opacity={v.dot2} />
              <circle cx={v.vx} cy={v.vy} r="5" fill="#FFF0CC" opacity={v.dot} />
            </svg>
            <p style={{ position: "absolute", left: "0", width: "390px", top: "0", height: "120px", margin: "-60px 0 0 -195px", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", font: "400 56px/62px var(--font-serif), Georgia, serif", transform: `translate(${v.vx}px, ${v.vy}px) scale(${v.vs})`, opacity: v.vo, pointerEvents: "none" }}>“Where are you?”</p>
            <p style={{ position: "absolute", left: "0", right: "0", top: "500px", margin: "0", textAlign: "center", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", opacity: v.r0, pointerEvents: "none" }}>Genesis 3:9, BSB</p>
            {v.lb?.map((l, i) => (
              <div key={l.key ?? i} style={{ position: "absolute", left: `${l.x}px`, top: `${l.y}px`, width: "150px", marginLeft: "-75px", textAlign: "center", opacity: l.o, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 23px/27px var(--font-serif), Georgia, serif", color: l.c }}>{l.t}</p>
                <p style={{ margin: "2px 0 0", font: "400 13px/18px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)" }}>{l.b}</p>
              </div>
            ))}
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <div style={{ position: "absolute", left: "34px", right: "34px", top: "690px", textAlign: "center", opacity: v.eo, pointerEvents: "none" }}>
              <p style={{ margin: "0", font: "400 19px/29px var(--font-reading), Georgia, serif", textWrap: "balance" }}>“Behold, the dwelling place of God is with man, and He will dwell with them.”</p>
              <p style={{ margin: "8px 0 0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)" }}>From Revelation 21:3, BSB</p>
            </div>
            <div role="slider" tabIndex="0" aria-label="Zoom out" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Zoom out from one question</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Genesis 3:9 and Revelation 21:3, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>But the Lord God called out to the man, “Where are you?” And I heard a loud voice from the throne saying: “Behold, the dwelling place of God is with man, and He will dwell with them. They will be His people, and God Himself will be with them as their God.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>God’s first question in the Bible is “Where are you?” Adam was hiding.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Zoom out and the whole story is God coming to find people. On the last pages He is living with them again.</p>
          </div>
        ) : null}
        <ScreenBar title="Redemptive-historical" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
