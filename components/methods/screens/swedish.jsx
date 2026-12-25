import { MethodScreen, ScreenBar } from "../screen";

export default class SwedishScreen extends MethodScreen {
  start(){ return {sel:0,p0:-1,p1:-1,p2:-1,k0:0,k1:0,k2:0}; }
  demo(c){ const u=c%14, f=i=>this.sm(1+i*3,2.1+i*3,u)*(1-this.sm(12.4,13.4,u)); return {p0:4,p1:3,p2:0,k0:f(0),k1:f(1),k2:f(2),sel:u<3.5?0:u<6.5?1:2}; }
  view(s){
    const T=[['She came up through the crowd behind Him and touched His cloak.',80],['“If only I touch His garments, I will be healed.”',80],['Immediately her bleeding stopped.',56],['He asked, “Who touched My garments?”',80],['“Daughter,” said Jesus, “your faith has healed you.',80],['Go in peace and be free of your affliction.”',80]], C=['#F3D390','#A9CBD8','#B9CF95'], R=['243,211,144','169,203,216','185,207,149'], N=['Shines','Puzzles me','Do this'];
    let y=172; const L=T.map((t,i)=>{ const r={t:t[0],y,h:t[1],i}; y+=t[1]; return r; }), P=[s.p0,s.p1,s.p2], K=[s.k0,s.k1,s.k2], n=K.filter((k,i)=>P[i]>=0&&k>.9).length;
    return { ls:L.map(l=>{ const m=[0,1,2].filter(i=>P[i]===l.i), a=m.length?m[m.length-1]:-1; return {...l,bg:a<0?'rgba(10,10,10,0)':'rgba('+R[a]+','+(.2*K[a]).toFixed(3)+')',tap:()=>{ const st=this.state, t=st.touched?{}:{p0:-1,p1:-1,p2:-1,k0:0,k1:0,k2:0}, i=st.touched?st.sel:0, q=[...(st.touched?[st.p0,st.p1,st.p2]:[-1,-1,-1])]; q[i]=l.i; const nx=q.findIndex(v=>v<0); this.wake({...t,['p'+i]:l.i,['k'+i]:0,sel:nx<0?i:nx}); this.setState({['k'+i]:0},()=>this.go({['k'+i]:1},720)); }}; }),
      mk:[0,1,2].map(i=>{ const l=L[Math.max(0,P[i])], k=K[i], same=[0,1,2].filter(j=>j<i&&P[j]===P[i]&&P[i]>=0).length, x0=60+i*117, y0=726; return {l:i===0,q:i===1,a:i===2,c:C[i],g:'rgba('+R[i]+','+(.34*k)+')',o:P[i]<0?0:Math.min(1,k*5),x:this.mix(x0,16,k),y:this.mix(y0,l.y+l.h/2-20+same*20,k)-Math.sin(k*Math.PI)*44,s:1+.35*Math.sin(k*Math.PI)}; }),
      tr:N.map((t,i)=>({t,l:i===0,q:i===1,a:i===2,c:C[i],on:s.sel===i?'true':'false',o:P[i]>=0&&K[i]>.02?.45:1,b:s.sel===i&&n<3?C[i]:'rgba(245,240,235,.16)',bg:s.sel===i&&n<3?'rgba('+R[i]+',.12)':'#141210',tap:()=>{ this.wake(st0(this,i)); }})), cue:n===3&&s.touched?'Three marks. Now you have something to talk about.':s.touched?['Tap the line that shines.','Tap the line that puzzles you.','Tap the line that tells you what to do.'][s.sel]:'Pick up a mark, then tap the line it belongs to.' };
    function st0(o,i){ return o.state.touched?{sel:i}:{sel:i,p0:-1,p1:-1,p2:-1,k0:0,k1:0,k2:0}; }
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.ls?.map((l, i) => (
              <button key={l.key ?? i} onClick={l.tap} style={{ position: "absolute", left: "0", width: "390px", top: `${l.y}px`, height: `${l.h}px`, boxSizing: "border-box", padding: "0 24px 0 72px", border: "0", background: `linear-gradient(90deg, ${l.bg}, rgba(10,10,10,0) 86%)`, color: "#F5F0EB", textAlign: "left", font: "400 18px/26px var(--font-reading), Georgia, serif", cursor: "pointer", display: "flex", alignItems: "center" }}>{l.t}</button>
            ))}
            {v.mk?.map((m, i) => (
              <div key={m.key ?? i} style={{ position: "absolute", left: "0", top: "0", width: "40px", height: "40px", borderRadius: "99px", display: "grid", placeItems: "center", color: m.c, opacity: m.o, transform: `translate(${m.x}px, ${m.y}px) scale(${m.s})`, background: `radial-gradient(circle, ${m.g}, rgba(10,10,10,0) 70%)`, pointerEvents: "none" }}>
                {m.l ? (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a6.500 6.500 0 0 1 3.800 11.800c-.6.5-.8 1-.8 1.700h-6c0-.7-.2-1.200-.8-1.700A6.500 6.500 0 0 1 12 3Z" /><path d="M9.500 20h5" /></svg>
                ) : null}
                {m.q ? (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8.500 8.800a3.600 3.600 0 1 1 5.300 3.200c-1.200.7-1.800 1.300-1.800 2.800" /><path d="M12 18.700v.1" /></svg>
                ) : null}
                {m.a ? (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                ) : null}
              </div>
            ))}
            <div style={{ position: "absolute", left: "20px", right: "20px", bottom: "36px", display: "flex", gap: "10px" }}>
              {v.tr?.map((t, i) => (
                <button key={t.key ?? i} onClick={t.tap} aria-pressed={t.on} style={{ flex: "1", height: "92px", padding: "0", border: `1.5px solid ${t.b}`, borderRadius: "16px", background: t.bg, color: "#F5F0EB", font: "400 14px/18px var(--font-sans), system-ui, sans-serif", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px" }}><span style={{ color: t.c, opacity: t.o, height: "26px" }}>
                    {t.l ? (
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a6.500 6.500 0 0 1 3.800 11.800c-.6.5-.8 1-.8 1.700h-6c0-.7-.2-1.200-.8-1.700A6.500 6.500 0 0 1 12 3Z" /><path d="M9.500 20h5" /></svg>
                    ) : null}
                    {t.q ? (
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8.500 8.800a3.600 3.600 0 1 1 5.300 3.200c-1.200.7-1.800 1.300-1.800 2.800" /><path d="M12 18.700v.1" /></svg>
                    ) : null}
                    {t.a ? (
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                    ) : null}
                  </span>{t.t}</button>
              ))}
            </div>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>She touched His cloak</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Mark 5:27–30, 34, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>When the woman heard about Jesus, she came up through the crowd behind Him and touched His cloak. For she kept saying, “If only I touch His garments, I will be healed.” Immediately her bleeding stopped, and she sensed in her body that she was healed of her affliction. At once Jesus was aware that power had gone out from Him. Turning to the crowd, He asked, “Who touched My garments?” “Daughter,” said Jesus, “your faith has healed you. Go in peace and be free of your affliction.”</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Read with three marks in your hand. A light for what shines, a question mark for what puzzles you and an arrow for what you should do.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>You do not need to know anything first. Three marks are enough to talk about.</p>
          </div>
        ) : null}
        <ScreenBar title="Swedish method" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
