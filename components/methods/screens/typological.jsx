import { MethodScreen, ScreenBar } from "../screen";

export default class TypologicalScreen extends MethodScreen {
  start(){ return {p:0}; }
  demo(c){ const u=c%10; return {p:this.sm(1.2,4.4,u)*(1-this.sm(7.4,9.4,u))}; }
  coil(cx,top,h,w,n){ const a=[]; for(let i=0;i<=n;i++){ const t=i/n; const tail=1-t*.35; a.push([cx+Math.sin(t*Math.PI*4.6+.6)*w*tail*(t<.08?.9:1),top+t*h]); } return a; }
  view(s){
    const p=s.p, n=70, m=this.sm(.12,.94,p), A=this.coil(0,-318,220,46,n);
    const pts=A.map((a,i)=>{ const t=i/n, bx=-92+184*t, by=-232, k=this.sm(0,1,this.clamp(m*1.35-.35*Math.abs(t-.5)*2)); return [this.mix(a[0],bx,k),this.mix(a[1],by,k)]; });
    const path=a=>a.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(''), lx=40+310*p;
    const d=this.drag(q=>{ this.chase({p:this.clamp((q.x-40)/310)}); },q=>{ if((q.x-40)/310>.82) this.go({p:1},500); });
    return { ...d, pct:Math.round(p*100), keys:e=>{ const k={ArrowRight:1,ArrowLeft:0}[e.key]; if(k!=null){ this.wake(); this.go({p:k},1600); } }, gx:50+(.5-p)*16, shT:'translate('+(195+(1-p)*34)+' 598) skewX('+((1-p)*-9)+')', sho:.8, pw:this.mix(12,24,m), sw:this.mix(15,24,m), cap:m>.97?'butt':'round', shadow:path(pts), snake:path(this.coil(195,522,92,19,n)), lx,
      tx:[{t:'Moses made a bronze snake and mounted it on a pole.',r:'Numbers 21:9, BSB',o:1-this.sm(.35,.6,p)},{t:'“…so the Son of Man must be lifted up.”',r:'From John 3:14, BSB',o:this.sm(.6,.9,p)}], cue:p>.9?'Same shape, many centuries later.':'Move the light. Watch the shadow.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "0", right: "0", top: "0", height: "600px", background: `radial-gradient(90% 74% at ${v.gx}% 62%, #C99B58 0%, #7E5B30 30%, #35261A 62%, #0A0A0A 100%)` }} />
            <div style={{ position: "absolute", left: "0", right: "0", top: "598px", bottom: "0", background: "linear-gradient(180deg, #2A1D12, #0A0A0A 58%)" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none", opacity: ".14", mixBlendMode: "overlay", background: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              <defs>
                <radialGradient id="ll"><stop offset="0" stopColor="#FFF0C8" /><stop offset=".2" stopColor="#FFD98E" stopOpacity=".7" /><stop offset="1" stopColor="#E9A24C" stopOpacity="0" /></radialGradient>
                <linearGradient id="bz" x1="0" x2="1"><stop offset="0" stopColor="#F0B86A" /><stop offset="1" stopColor="#9A5A24" /></linearGradient>
              </defs>
              <g transform={v.shT} opacity={v.sho}>
                <path d="M0 0 L0 -330" stroke="#120C07" strokeWidth={v.pw} fill="none" />
                <path d={v.shadow} stroke="#120C07" strokeWidth={v.sw} strokeLinecap={v.cap} strokeLinejoin="round" fill="none" />
              </g>
              <path d="M195 662 L195 520" stroke="#5E3E22" strokeWidth="5" strokeLinecap="round" />
              <path d={v.snake} stroke="url(#bz)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <ellipse cx="195" cy="664" rx="30" ry="5" fill="#0A0A0A" opacity=".6" />
              <circle cx={v.lx} cy="700" r="60" fill="url(#ll)" />
              <circle cx={v.lx} cy="700" r="9" fill="#FFF6DE" />
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", pointerEvents: "none", textWrap: "balance", color: "#F5F0EB", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", pointerEvents: "none", textWrap: "balance", color: "#F5F0EB", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.tx?.map((t, i) => (
              <div key={t.key ?? i} style={{ position: "absolute", left: "30px", right: "30px", top: "748px", textAlign: "center", opacity: t.o, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 17px/24px var(--font-reading), Georgia, serif", textWrap: "balance" }}>{t.t}</p>
                <p style={{ margin: "4px 0 0", font: "400 13px/18px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)" }}>{t.r}</p>
              </div>
            ))}
            <div role="slider" tabIndex="0" aria-label="Move the light" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>The shape on the pole</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Numbers 21:9 and John 3:14–15, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>So Moses made a bronze snake and mounted it on a pole. If anyone who was bitten looked at the bronze snake, he would live. Just as Moses lifted up the snake in the wilderness, so the Son of Man must be lifted up, that everyone who believes in Him may have eternal life.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Jesus picked this story Himself. Moses lifted up a snake so that dying people could look and live. Then Jesus said He would be lifted up too.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>That is how a type works. The first thing is real, and it is also the shape of something bigger.</p>
          </div>
        ) : null}
        <ScreenBar title="Typological study" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
