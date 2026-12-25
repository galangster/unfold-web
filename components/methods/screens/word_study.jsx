import { MethodScreen, ScreenBar } from "../screen";

export default class WordStudyScreen extends MethodScreen {
  start(){ return {p:0}; }
  demo(c){ const u=(c/3)%4, i=Math.floor(u); return {p:i+(i<3?this.sm(.66,1,u-i):0)}; }
  view(s){
    const M=[['peace','“…and give you peace.”','Numbers 6:26, BSB','#F3D390'],['prosperity','“Seek the prosperity of the city.”','Jeremiah 29:7, BSB','#E7A98A'],['how someone is doing','“…see how your brothers and the flocks are faring…”','Genesis 37:14, BSB','#A9C6BE'],['perfect peace','In Hebrew it is the same word twice: shalom shalom.','Isaiah 26:3, BSB','#B9B3DC']];
    const p=s.p, sp=[-66,-24,18,60];
    const d=this.drag((q,o,f)=>{ if(f) this.p0=this.state.p; this.setState({p:this.clamp(this.p0+(o.x-q.x)/110,0,3)}); },(q,o,v)=>this.go({p:this.step(this.state.p,-v.x,0,3)},420));
    return { ...d, pct:Math.round(p/3*100), keys:e=>{ const k={ArrowRight:1,ArrowLeft:-1}[e.key]; if(k){ this.wake(); this.go({p:this.clamp(Math.round(p)+k,0,3)},420); } },
      rays:M.map((m,i)=>{ const a=this.clamp(1-Math.abs(i-p)*1.15), y=140+sp[i]+(1.5-p)*10, w=3+13*a; return {d:'M168 '+(143+i*3)+' L390 '+(y-w)+' L390 '+(y+w)+' L168 '+(146+i*3)+'Z',c:m[3],o:.2+.75*a}; }), turn:'rotate('+((p-1.5)*7)+' 150 150)',
      ms:M.map((m,i)=>({t:m[0],b:m[1],r:m[2],c:m[3],o:this.clamp(1-Math.abs(i-p)*2.4),y:Math.abs(i-p)*10})), cue:'One Hebrew word. Swipe to turn it.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <p lang="he" dir="rtl" style={{ position: "absolute", left: "0", right: "0", top: "176px", margin: "0", textAlign: "center", font: "300 108px/120px var(--font-hebrew), 'Times New Roman', serif", color: "#F6E8C8", pointerEvents: "none" }}>שָׁלוֹם</p>
            <p style={{ position: "absolute", left: "0", right: "0", top: "304px", margin: "0", textAlign: "center", font: "400 16px/22px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none" }}>shalom</p>
            <svg width="390" height="300" viewBox="0 0 390 300" style={{ position: "absolute", left: "0", top: "340px", pointerEvents: "none" }} aria-hidden="true">
              <defs>
                <linearGradient id="bm" x1="0" x2="1"><stop offset="0" stopColor="#F9E7BE" stopOpacity="0" /><stop offset="1" stopColor="#F9E7BE" /></linearGradient>
                <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F6E8C8" stopOpacity=".24" /><stop offset="1" stopColor="#C8A55C" stopOpacity=".03" /></linearGradient>
                <linearGradient id="rf" gradientUnits="userSpaceOnUse" x1="150" x2="390"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity=".12" /></linearGradient>
                <mask id="rm" maskUnits="userSpaceOnUse" x="0" y="0" width="390" height="300"><rect width="390" height="300" fill="url(#rf)" /></mask>
              </defs>
              <path d="M0 178 L132 146" stroke="url(#bm)" strokeWidth="2.4" />
              <g mask="url(#rm)">
                {v.rays?.map((r, i) => (
                  <path key={r.key ?? i} d={r.d} fill={r.c} opacity={r.o} />
                ))}
              </g>
              <g transform={v.turn}>
                <path d="M150 82 L208 184 L92 184 Z" fill="#0A0A0A" />
                <path d="M150 82 L208 184 L92 184 Z" fill="url(#gl)" stroke="#F6E8C8" strokeOpacity=".8" strokeWidth="1.3" strokeLinejoin="round" />
              </g>
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.ms?.map((m, i) => (
              <div key={m.key ?? i} style={{ position: "absolute", left: "34px", right: "34px", top: "620px", textAlign: "center", opacity: m.o, transform: `translateY(${m.y}px)`, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 38px/44px var(--font-serif), Georgia, serif", color: m.c }}>{m.t}</p>
                <p style={{ margin: "10px 0 0", font: "400 18px/28px var(--font-reading), Georgia, serif", textWrap: "balance" }}>{m.b}</p>
                <p style={{ margin: "8px 0 0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)" }}>{m.r}</p>
              </div>
            ))}
            <div role="slider" tabIndex="0" aria-label="Turn the word" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Shalom is more than peace</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Numbers 6:26, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>‘May the LORD bless you and keep you; may the LORD cause His face to shine upon you and be gracious to you; may the LORD lift up His countenance toward you and give you peace.’</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>One Hebrew word sits behind “peace” here, “prosperity” in Jeremiah 29 and how the brothers were “faring” in Genesis 37.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>It means things being whole and well. That is what is being asked for when someone blesses you with peace.</p>
          </div>
        ) : null}
        <ScreenBar title="Word study" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
