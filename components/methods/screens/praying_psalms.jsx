import { MethodScreen, ScreenBar } from "../screen";

export default class PrayingPsalmsScreen extends MethodScreen {
  start(){ return {A:'an army',B:'a war',na:false,nb:false,open:'',val:'',calm:0,w:0}; }
  live(c){ return {w:c}; }
  view(s){
    const n=26, both=s.na&&s.nb;
    const fires=Array.from({length:n},(_,i)=>{ const th=i/n*6.2832, push=1+s.calm*.12; return {x:195+Math.cos(th)*(172+(i%2)*8)*push,y:428+Math.sin(th)*(232+(i%2)*10)*push,g:10+3*Math.sin(s.w*2.2+i*1.9),o:(.95-.65*s.calm)*(.72+.28*Math.sin(s.w*1.7+i*2.4))}; });
    const w=k=>({t:s[k],line:'rgba(200,165,92,'+(.45+.4*(s.touched?0:Math.abs(Math.sin(s.w*1.3+(k==='B'?1.2:0)))))+')',label:'Change '+s[k],tap:()=>this.wake({open:k,val:''})});
    const put=v=>{ const k=this.state.open, t=(v||this.state.val).trim(); if(!t){ this.setState({open:''}); return; } const nx={[k]:t,['n'+k.toLowerCase()]:true}; this.setState({...nx,open:'',val:''}); const both={na:this.state.na,nb:this.state.nb,...nx}; this.go({calm:(both.na?.5:0)+(both.nb?.5:0)},1600); };
    return { fires, a:w('A'), b:w('B'), light:.25+.75*s.calm, open:!!s.open, up:s.open?-64:0, shut:()=>this.setState({open:''}), fo:s.open?0:1, val:s.val, typed:e=>this.setState({val:e.target.value}), enter:e=>{ if(e.key==='Enter') put(); if(e.key==='Escape') this.setState({open:''}); }, done:()=>put(),
      ask:s.open==='A'?'What is surrounding you?':'What could break out next?', chips:(s.open==='A'?['the diagnosis','too much work','loneliness']:['bad news','another fight','the old fear']).map(t=>({t,tap:()=>put(t)})),
      cue:s.open?'':both?'Now pray it out loud. It is yours.':s.na||s.nb?'One more. Tap the other gold words.':'David had an army around him. Tap the gold words and name what is around you.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none", transform: `translateY(${v.up}px)`, transition: "transform 700ms cubic-bezier(.4,0,.2,1)" }} aria-hidden="true">
              <defs>
                <radialGradient id="fg"><stop offset="0" stopColor="#E8A24C" stopOpacity=".9" /><stop offset="1" stopColor="#E8A24C" stopOpacity="0" /></radialGradient>
                <radialGradient id="lg"><stop offset="0" stopColor="#C8A55C" stopOpacity=".34" /><stop offset="1" stopColor="#C8A55C" stopOpacity="0" /></radialGradient>
              </defs>
              <circle cx="195" cy="428" r="270" fill="url(#lg)" opacity={v.light} />
              {v.fires?.map((f, i) => (
                <g key={f.key ?? i} opacity={f.o}><circle cx={f.x} cy={f.y} r={f.g} fill="url(#fg)" /><circle cx={f.x} cy={f.y} r="1.6" fill="#FFD9A0" /></g>
              ))}
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <div style={{ position: "absolute", left: "58px", right: "58px", top: "262px", font: "400 33px/47px var(--font-serif), Georgia, serif", textAlign: "center", textWrap: "balance", transform: `translateY(${v.up}px)`, transition: "transform 700ms cubic-bezier(.4,0,.2,1)" }}>{" Though "}<button onClick={v.a.tap} aria-label={v.a.label} style={{ display: "inline", minHeight: "44px", padding: "0 2px", border: "0", borderBottom: `1px solid ${v.a.line}`, background: "none", color: "#C8A55C", font: "inherit", cursor: "pointer" }}>{v.a.t}</button>{" encamps around me, my heart will not fear; though "}<button onClick={v.b.tap} aria-label={v.b.label} style={{ display: "inline", minHeight: "44px", padding: "0 2px", border: "0", borderBottom: `1px solid ${v.b.line}`, background: "none", color: "#C8A55C", font: "inherit", cursor: "pointer" }}>{v.b.t}</button>{" breaks out against me, I will keep my trust. "}</div>
            {v.open ? (
              <>
                <button onClick={v.shut} aria-label="Close without changing it" style={{ position: "absolute", left: "0", top: "98px", width: "390px", height: "746px", padding: "0", border: "0", background: "rgba(10,10,10,.35)", animation: "seen 300ms ease-out" }} />
                <div style={{ animation: "rise 480ms ease-out", position: "absolute", left: "0", right: "0", bottom: "0", boxSizing: "border-box", padding: "24px 24px 40px", background: "#141210", borderRadius: "24px 24px 0 0", display: "flex", flexDirection: "column", gap: "16px" }}>
                  <label htmlFor="own" style={{ font: "500 16px/22px var(--font-sans), system-ui, sans-serif" }}>{v.ask}</label>
                  <input id="own" value={v.val} onChange={v.typed} onKeyDown={v.enter} maxLength="26" placeholder="In your own words" style={{ boxSizing: "border-box", width: "100%", height: "52px", padding: "0 16px", border: "1px solid rgba(245,240,235,.16)", borderRadius: "12px", background: "#0A0A0A", color: "#F5F0EB", font: "400 17px var(--font-sans), sans-serif" }} />
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {v.chips?.map((c, i) => (
                      <button key={c.key ?? i} onClick={c.tap} style={{ minHeight: "44px", padding: "0 16px", border: "1px solid rgba(245,240,235,.16)", borderRadius: "999px", background: "none", color: "#F5F0EB", font: "400 15px/20px var(--font-sans), system-ui, sans-serif", cursor: "pointer" }}>{c.t}</button>
                    ))}
                  </div>
                  <button onClick={v.done} style={{ minHeight: "48px", padding: "0 24px", border: "0", borderRadius: "999px", background: "#C8A55C", color: "#0A0A0A", font: "600 16px/20px var(--font-sans), system-ui, sans-serif", cursor: "pointer", width: "100%" }}>Put it in the psalm</button>
                </div>
              </>
            ) : null}
            <p style={{ position: "absolute", left: "0", right: "0", bottom: "40px", margin: "0", textAlign: "center", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", opacity: v.fo, pointerEvents: "none" }}>Psalm 27:3, BSB. Your words in gold.</p>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Put your own name for it</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Psalm 27:1, 3, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>The LORD is my light and my salvation— whom shall I fear? The LORD is the stronghold of my life— whom shall I dread? Though an army encamps around me, my heart will not fear; though a war breaks out against me, I will keep my trust.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>David wrote about an army because he had one. You have something else.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Say the psalm again with your own trouble where his is. The promise does not change.</p>
          </div>
        ) : null}
        <ScreenBar title="Praying the Psalms" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
