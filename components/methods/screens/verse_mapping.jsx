import { Fragment } from "react";
import { MethodScreen, ScreenBar } from "../screen";

export default class VerseMappingScreen extends MethodScreen {
  start(){ return {g0:0,g1:0,g2:0,g3:0,w:0}; }
  demo(c){ const u=c%14; const f=i=>this.sm(1+i*2.2,2.4+i*2.2,u)*(1-this.sm(12.4,13.4,u)); return {g0:f(0),g1:f(1),g2:f(2),g3:f(3)}; }
  view(s){
    const G=[s.g0,s.g1,s.g2,s.g3], L=[['But those who ','wait',' upon the LORD',0],['will ','renew',' their strength;',1],['they will mount up with wings','','',-1],['like ','eagles','; they will run',2],['and not grow weary, they will','','',-1],['','walk',' and not faint.',3]];
    const N=[[206,172,'wait','Hebrew qavah. To look for something with hope.','50% 100%'],[24,172,'renew','The word can mean exchange. Your strength for His.','30% 100%'],[24,626,'eagles','They rise on air they did not make.','50% 0%'],[206,626,'walk','Fly, run, walk. The slowest one comes last.','30% 0%']];
    const P=['M214 334 C214 304 280 322 280 286','M170 407 L62 407 C22 407 12 388 12 346 C12 312 44 302 92 286','M176 491 L66 491 C24 491 12 514 12 546 C12 590 44 602 92 614','M128 584 C128 616 246 582 280 612'], E=[[280,282],[92,282],[92,616],[280,616]], all=G.every(g=>g>.98);
    return { lines:L.map((l,i)=>{ const k=l[3], on=k>=0&&G[k]>.02; return {a:l[0],w:l[1],b:l[2],y:328+i*42,dis:k<0?'none':'inline',on:on?'true':'false',c:'#E3C27C',sh:on?'0 0 22px rgba(230,190,110,.85)':'0 0 0 rgba(0,0,0,0)',tap:()=>{ if(k<0) return; const t=this.state.touched?{}:{g0:0,g1:0,g2:0,g3:0}; this.wake(t); this.go({['g'+k]:1},1000); }}; }),
      br:P.map((d,i)=>({d,k:(G[i]*100)+' 200',x:E[i][0],y:E[i][1],o:this.sm(.8,1,G[i])})), notes:N.map((n,i)=>({x:n[0],y:n[1],h:n[2],t:n[3],org:n[4],o:this.sm(.55,1,G[i]),s:.94+.06*G[i]})), cue:all&&s.touched?'That is your map. Keep it, or add to it.':'Tap a gold word. See where it leads.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              {v.br?.map((b, i) => (
                <Fragment key={b.key ?? i}>
                  <path d={b.d} fill="none" stroke="#C8A55C" strokeWidth="1.3" pathLength="100" strokeDasharray={b.k} />
                  <circle cx={b.x} cy={b.y} r="3.5" fill="#F3DFAE" opacity={b.o} />
                </Fragment>
              ))}
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.lines?.map((l, i) => (
              <p key={l.key ?? i} style={{ position: "absolute", left: "0", right: "0", top: `${l.y}px`, margin: "0", textAlign: "center", font: "400 29px/40px var(--font-serif), Georgia, serif", whiteSpace: "nowrap", pointerEvents: "none" }}>{l.a}<button onClick={l.tap} aria-pressed={l.on} style={{ display: l.dis, minHeight: "44px", minWidth: "44px", margin: "-4px 0", padding: "0", border: "0", background: "none", font: "inherit", color: l.c, textShadow: l.sh, cursor: "pointer", pointerEvents: "auto" }}>{l.w}</button>{l.b}</p>
            ))}
            {v.notes?.map((n, i) => (
              <div key={n.key ?? i} style={{ position: "absolute", left: `${n.x}px`, top: `${n.y}px`, width: "164px", opacity: n.o, transform: `scale(${n.s})`, transformOrigin: n.org, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "600 14px/19px var(--font-sans), system-ui, sans-serif", color: "#C8A55C" }}>{n.h}</p>
                <p style={{ margin: "4px 0 0", font: "400 16px/22px var(--font-reading), Georgia, serif", textWrap: "pretty" }}>{n.t}</p>
              </div>
            ))}
            <p style={{ position: "absolute", left: "0", right: "0", bottom: "30px", margin: "0", textAlign: "center", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)" }}>Isaiah 40:31, BSB</p>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>They will walk and not faint</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Isaiah 40:31, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>But those who wait upon the LORD will renew their strength; they will mount up with wings like eagles; they will run and not grow weary, they will walk and not faint.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Pick the words that carry the weight and draw a line from each one to what you learn about it.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>The order is odd. It goes from flying to running to walking. Most days are walking days, and they are in the promise.</p>
          </div>
        ) : null}
        <ScreenBar title="Verse mapping" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
