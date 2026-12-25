import { MethodScreen, ScreenBar } from "../screen";

export default class TopicalScreen extends MethodScreen {
  start(){ return {i:-1,k:0,n:0,e:0}; }
  demo(c){ const u=c%5; return {i:Math.floor(c/5)%5,k:this.sm(.6,1.6,u)*(1-this.sm(3.6,4.6,u)),n:0}; }
  view(s){
    const C=[['Moses','“He will never leave you nor forsake you.”','From Deuteronomy 31:8, BSB','He goes ahead of you.'],['A psalmist','When anxiety overwhelms me, Your consolation delights my soul.','Psalm 94:19, BSB','He comforts you.'],['Solomon','Anxiety weighs down the heart of a man, but a good word cheers it up.','Proverbs 12:25, BSB','Let someone encourage you.'],['Jesus','“Are you not much more valuable than they?”','From Matthew 6:26, BSB. He is talking about birds.','You are worth more to Him.'],['Peter','Cast all your anxiety on Him, because He cares for you.','1 Peter 5:7, BSB','So hand it over.']];
    const tap=i=>{ const st=this.state; if(!st.touched){ this.wake({i,k:0,n:0}); if(i!==0) this.setState({i:0}); this.go({k:1},700); return; } if(st.i>=0){ const n=Math.max(st.n,st.i+1); this.go({k:0},600,()=>this.setState({i:-1})); this.setState({n}); if(n===5) this.go({e:1},1200); return; } if(st.n<5){ this.setState({i:st.n,k:0},()=>this.go({k:1},700)); } };
    return { cards:C.map((c,i)=>{ const f=(i-2), op=i===s.i?s.k:0, used=s.touched&&i<s.n; const y0=552+Math.abs(f)*8+(used?270*(i===s.i?1-s.k:1):0)+s.e*150; return {x:this.mix(f*10,0,op),who:c[0],t:c[1],ref:c[2],l:c[0]+'. Pull this card',y:this.mix(y0,430,op),r:this.mix(f*5.2,0,op),s:this.mix(.82,1.08,op),z:op>.02?10:i+1,o:1,to:this.sm(.2,.8,op),bo:1-op,pe:'auto',tap:()=>tap(i)}; }),
      done:C.map((c,i)=>({t:c[3],y:184+i*44+s.e*70,o:s.touched&&i<s.n?1:0})), cue:s.n>=5?'Five people, centuries apart, and one answer.':s.touched&&s.i>=0?'Read it, then tap to put it back.':'Five people on worry. Pull a card.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "-205px", bottom: "-420px", width: "800px", height: "800px", background: "radial-gradient(circle, rgba(200,165,92,.42), rgba(200,165,92,.12) 40%, rgba(200,165,92,0) 68%)" }} />
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.done?.map((k, i) => (
              <p key={k.key ?? i} style={{ position: "absolute", left: "34px", right: "34px", top: `${k.y}px`, margin: "0", textAlign: "center", font: "400 27px/34px var(--font-serif), Georgia, serif", opacity: k.o, pointerEvents: "none" }}>{k.t}</p>
            ))}
            {v.cards?.map((c, i) => (
              <button key={c.key ?? i} onClick={c.tap} aria-label={c.l} style={{ position: "absolute", left: "75px", top: "0", width: "240px", height: "316px", boxSizing: "border-box", padding: "22px 18px", border: "1px solid rgba(236,205,145,.42)", borderRadius: "18px", background: "linear-gradient(165deg, #2B2117, #14100C 70%)", color: "#F5F0EB", textAlign: "left", cursor: "pointer", transformOrigin: "50% 130%", transform: `translate(${c.x}px, ${c.y}px) rotate(${c.r}deg) scale(${c.s})`, zIndex: c.z, opacity: c.o, pointerEvents: c.pe, boxShadow: "0 -10px 40px rgba(0,0,0,.45)", display: "flex", flexDirection: "column" }}>
                <span style={{ position: "absolute", inset: "9px", border: "1px solid rgba(236,205,145,.26)", borderRadius: "11px", opacity: c.bo }} />
                <span style={{ font: "600 16px/20px var(--font-sans), system-ui, sans-serif", color: "#E3C27C", opacity: c.to }}>{c.who}</span>
                <span style={{ marginTop: "14px", font: "400 26px/33px var(--font-serif), Georgia, serif", opacity: c.to }}>{c.t}</span>
                <span style={{ marginTop: "auto", font: "400 13px/18px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", opacity: c.to }}>{c.ref}</span>
              </button>
            ))}
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>What the Bible says about worry</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>1 Peter 5:7, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Cast all your anxiety on Him, because He cares for you.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>One verse on a subject can be bent to say almost anything. Five of them, from five different people, are harder to bend.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Moses, a psalm writer, Solomon, Jesus and Peter were centuries apart. Listen for what they all agree on.</p>
          </div>
        ) : null}
        <ScreenBar title="Topical study" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
