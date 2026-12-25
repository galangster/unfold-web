import { MethodScreen, ScreenBar } from "../screen";

export default class WisdomScreen extends MethodScreen {
  swaps = ["cue", "why"];

  start(){ return {sel:-1,a:0,v:0,w:0}; }
  live(c,dt){ const s=this.state, T=s.sel<0?2.4*Math.sin(c*.9):[-13,13,9][s.sel], v=(s.v+(T-s.a)*dt*16)*Math.exp(-dt*2.3); return {a:s.a+v*dt,v,w:c}; }
  view(s){
    const a=(this.still&&s.sel>=0?[-13,13,9][s.sel]:s.a)*Math.PI/180, L=[195-117*Math.cos(a),214-117*Math.sin(a)], R=[195+117*Math.cos(a),214+117*Math.sin(a)], pl=[L[0]+4,L[1]+212], pr=[R[0]-4,R[1]+212], st=(p,q)=>'M'+(q[0]-62)+' '+q[1]+' L'+p[0]+' '+p[1]+' L'+(q[0]+62)+' '+q[1];
    const W=['He is not asking. He wants a fight. Answer him and you will sound just like him.','If nobody says anything, he will believe his own story. Be kind, and be clear.','One gentle sentence now could save them years.'], hv=s.sel<0?0:s.sel===0?-1:1;
    return { beam:'rotate('+(a*180/Math.PI)+' 195 214)', sl:st(L,pl), sr:st(R,pr), pl:'translate('+pl+')', pr:'translate('+pr+')', pans:[{t:'“Do not answer a fool…”',x:pl[0],y:pl[1]+25,c:hv<0?'#F9E3AE':'#F5F0EB'},{t:'“Answer a fool…”',x:pr[0],y:pr[1]+25,c:hv>0?'#F9E3AE':'#F5F0EB'}], why:s.sel<0?'Proverbs 26:4 and 26:5, BSB. They are right next to each other.':W[s.sel],
      cs:['A stranger online wants to argue','A coworker blames everyone else','A friend is about to believe a lie'].map((t,i)=>({t,on:s.sel===i?'true':'false',b:s.sel===i?'#C8A55C':'rgba(245,240,235,.16)',bg:s.sel===i?'rgba(200,165,92,.16)':'rgba(20,18,16,.8)',tap:()=>this.wake({sel:i})})), cue:s.sel<0?'Two proverbs say opposite things. Pick a situation.':'Try another one. See which proverb is heavier.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "-205px", top: "0", width: "800px", height: "800px", background: "radial-gradient(circle, rgba(200,165,92,.26), rgba(200,165,92,.07) 42%, rgba(200,165,92,0) 66%)" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              <defs>
                <linearGradient id="gd" x1="0" x2="1"><stop offset="0" stopColor="#E9CB88" /><stop offset="1" stopColor="#8E6C2E" /></linearGradient>
                <linearGradient id="pn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9CB88" /><stop offset="1" stopColor="#76571F" /></linearGradient>
              </defs>
              <path d="M191 214 h8 l3 290 h-14 Z" fill="url(#gd)" />
              <path d="M145 512 C160 500 230 500 245 512 L252 520 H138 Z" fill="url(#pn)" />
              <g transform={v.beam}><path d="M78 214 C120 204 170 206 195 208 C220 206 270 204 312 214 C270 212 220 218 195 221 C170 218 120 212 78 214Z" fill="url(#gd)" /></g>
              <circle cx="195" cy="214" r="8" fill="#F3DFAE" />
              <path d={v.sl} fill="none" stroke="#C8A55C" strokeWidth="1.2" />
              <path d={v.sr} fill="none" stroke="#C8A55C" strokeWidth="1.2" />
              <g transform={v.pl}><ellipse cx="0" cy="0" rx="66" ry="7" fill="#E9CB88" /><path d="M-66 1 C-50 26 50 26 66 1 C40 9 -40 9 -66 1Z" fill="url(#pn)" /></g>
              <g transform={v.pr}><ellipse cx="0" cy="0" rx="66" ry="7" fill="#E9CB88" /><path d="M-66 1 C-50 26 50 26 66 1 C40 9 -40 9 -66 1Z" fill="url(#pn)" /></g>
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.pans?.map((p, i) => (
              <p key={p.key ?? i} style={{ position: "absolute", left: `${p.x}px`, top: `${p.y}px`, width: "128px", margin: "0 0 0 -64px", textAlign: "center", font: "400 23px/27px var(--font-serif), Georgia, serif", color: p.c, pointerEvents: "none" }}>{p.t}</p>
            ))}
            <p aria-hidden={v.whyH0} style={{ margin: "0", position: "absolute", left: "30px", right: "30px", top: "540px", textAlign: "center", font: "400 17px/26px var(--font-reading), Georgia, serif", textWrap: "balance", pointerEvents: "none", opacity: v.whyO0, transition: `opacity 180ms ease-out ${v.whyW0}` }}>{v.why0}</p>
            <p aria-hidden={v.whyH1} style={{ margin: "0", position: "absolute", left: "30px", right: "30px", top: "540px", textAlign: "center", font: "400 17px/26px var(--font-reading), Georgia, serif", textWrap: "balance", pointerEvents: "none", opacity: v.whyO1, transition: `opacity 180ms ease-out ${v.whyW1}` }}>{v.why1}</p>
            <div style={{ position: "absolute", left: "24px", right: "24px", bottom: "36px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {v.cs?.map((c, i) => (
                <button key={c.key ?? i} onClick={c.tap} aria-pressed={c.on} style={{ minHeight: "54px", padding: "0 18px", border: `1px solid ${c.b}`, borderRadius: "14px", background: c.bg, color: "#F5F0EB", textAlign: "left", font: "400 16px/21px var(--font-sans), system-ui, sans-serif", cursor: "pointer" }}>{c.t}</button>
              ))}
            </div>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Two proverbs that disagree</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Proverbs 26:4–5, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Do not answer a fool according to his folly, or you yourself will be like him. Answer a fool according to his folly, lest he become wise in his own eyes.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>They sit side by side on purpose. One says do not answer a fool. The next one says answer him.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Proverbs are not laws. They are tools, and wisdom is knowing which one the moment needs.</p>
          </div>
        ) : null}
        <ScreenBar title="Wisdom literature" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
