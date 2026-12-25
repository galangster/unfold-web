import { MethodScreen, ScreenBar } from "../screen";

export default class CharacterScreen extends MethodScreen {
  start(){ return {p:.02}; }
  demo(c){ return {p:2.5-2.5*Math.cos(Math.min(c%22,18)/18*Math.PI)}; }
  h(t){ const Y=[452,430,610,470,700,424], X=this.clamp(t,0,5), i=Math.min(4,Math.floor(X)), k=X-i, e=k*k*(3-2*k); return Y[i]+(Y[i+1]-Y[i])*e; }
  view(s){
    const C=[['Leaves his nets','“Do not be afraid,” Jesus tells him. Luke 5:10'],['Walks on water','He got down out of the boat. Matthew 14:29'],['Starts to sink','He looked at the wind. “Lord, save me!” Matthew 14:30'],['Is caught by the hand','“Immediately Jesus reached out His hand.” Matthew 14:31'],['Says he never knew Him','Three times, then he wept bitterly. Luke 22:61–62'],['Is asked back','“Do you love Me?” Three times. “Feed My sheep.” John 21:17']];
    const g=150, p=s.p, seg=(a,b)=>{ let d=''; for(let i=0;i<=100;i++){ const t=a+(b-a)*i/100; d+=(i?'L':'M')+(195+(t-p)*g).toFixed(1)+' '+this.h(t).toFixed(1); } return d; };
    const d=this.drag((q,o,f)=>{ if(f) this.p0=this.state.p; this.setState({p:this.clamp(this.p0+(o.x-q.x)/g,0,5)}); },(q,o,v)=>this.go({p:this.step(this.state.p,-v.x,0,5)},420));
    return { ...d, pct:Math.round(p*20), keys:e=>{ const k={ArrowRight:1,ArrowLeft:-1}[e.key]; if(k){ this.wake(); this.go({p:this.clamp(Math.round(p)+k,0,5)},500); } },
      path:seg(0,5), trod:seg(0,Math.max(.01,p)), nodes:C.map((_,i)=>({x:195+(i-p)*g,y:this.h(i)})), y:this.h(p), jo:.62+.38*this.sm(4.2,5,p), eo:this.sm(4.5,5,p),
      sc:C.map((c,i)=>({t:c[0],b:c[1],o:this.clamp(1-Math.abs(i-p)*2.1),x:(i-p)*60})), cue:p>4.6?'':'Swipe along Peter’s life.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0" }} aria-hidden="true">
              <defs>
                <radialGradient id="cg"><stop offset="0" stopColor="#F3DFAE" stopOpacity=".6" /><stop offset="1" stopColor="#C8A55C" stopOpacity="0" /></radialGradient>
                <linearGradient id="fade" x1="0" x2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset=".16" stopColor="#fff" />
                  <stop offset=".84" stopColor="#fff" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <mask id="fm" maskUnits="userSpaceOnUse" x="0" y="0" width="390" height="844"><rect width="390" height="844" fill="url(#fade)" /></mask>
              </defs>
              <g mask="url(#fm)">
                <line x1="0" y1="414" x2="390" y2="414" stroke="#F5F0EB" strokeWidth="1.5" opacity={v.jo} />
                <path d={v.path} fill="none" stroke="#C8A55C" strokeOpacity=".3" strokeWidth="1.5" />
                <path d={v.trod} fill="none" stroke="#C8A55C" strokeWidth="2.5" strokeLinecap="round" />
                {v.nodes?.map((n, i) => (
                  <circle key={n.key ?? i} cx={n.x} cy={n.y} r="5" fill="#0A0A0A" stroke="#C8A55C" strokeWidth="1.5" />
                ))}
              </g>
              <circle cx="195" cy={v.y} r="44" fill="url(#cg)" />
              <circle cx="195" cy={v.y} r="7" fill="#F9E9C4" />
            </svg>
            <p style={{ position: "absolute", left: "32px", top: "384px", margin: "0", font: "500 13px/18px var(--font-sans), system-ui, sans-serif", color: "#F5F0EB", opacity: v.jo, pointerEvents: "none" }}>Jesus</p>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.sc?.map((c, i) => (
              <div key={c.key ?? i} style={{ position: "absolute", left: "34px", right: "34px", top: "184px", textAlign: "center", opacity: c.o, transform: `translateX(${c.x}px)`, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 38px/44px var(--font-serif), Georgia, serif", textWrap: "balance" }}>{c.t}</p>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-reading), Georgia, serif", color: "rgba(245,240,235,.66)", textWrap: "balance" }}>{c.b}</p>
              </div>
            ))}
            <p style={{ position: "absolute", left: "34px", right: "34px", bottom: "44px", margin: "0", textAlign: "center", font: "400 18px/28px var(--font-reading), Georgia, serif", opacity: v.eo, pointerEvents: "none", textWrap: "balance" }}>The level line is Jesus. He is in every scene, and He never moves away.</p>
            <div role="slider" tabIndex="0" aria-label="Walk through Peter’s life" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Peter, up and down</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Matthew 14:29–31 and John 21:17, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>“Come,” said Jesus. Then Peter got down out of the boat, walked on the water, and came toward Jesus. But when he saw the strength of the wind, he was afraid and, beginning to sink, cried out, “Lord, save me!” Immediately Jesus reached out His hand and took hold of Peter. “You of little faith,” He said, “why did you doubt?”</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Follow one person through several scenes and you stop judging them by one bad night.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Peter was brave and scared, loyal and gone, all inside a few years. Jesus asked him the same question three times and gave him work to do each time.</p>
          </div>
        ) : null}
        <ScreenBar title="Character study" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
