import { MethodScreen, ScreenBar } from "../screen";

export default class IgnatianScreen extends MethodScreen {
  start(){ this.turn=(this.turn||0)+1; return {x:140,y:430,w:0,f:[],calm:0,cur:0}; }
  spots(){ return [[150,440],[322,480],[70,560],[240,370],[330,600]]; }
  near(x,y){ let b=-1,bd=62; this.spots().forEach((p,i)=>{ const d=Math.hypot(p[0]-x,p[1]-y); if(d<bd){ bd=d; b=i; } }); return b; }
  demo(c){ const P=[[140,430],[322,480],[250,370],[80,550]], u=(c/3.4)%4, i=Math.floor(u), k=this.sm(.45,1,u-i), a=P[i], b=P[(i+1)%4], x=this.mix(a[0],b[0],k), y=this.mix(a[1],b[1],k); return {x,y,cur:this.near(x,y)}; }
  live(c,dt){ return {w:this.state.w+dt*(1-.75*this.state.calm)}; }
  wl(y,a,ph,l){ return this.wv(y,a,ph,l).replace(/^M-20 860 L-20 [^ ]+ L/,'M').replace(/ L410 860Z$/,''); }
  wv(y,a,ph,l){ let d='M-20 860 L-20 '+y; for(let x=-20;x<=410;x+=14) d+=' L'+x+' '+(y+a*Math.sin(x/l+ph)+a*.35*Math.sin(x/l*2.1+ph*1.3)).toFixed(1); return d+' L410 860Z'; }
  view(s){
    const T=[['“Teacher, don’t You care that we are perishing?”','In the text, Mark 4:38'],['Jesus was in the stern, sleeping on the cushion.','In the text, Mark 4:38'],['The waves were breaking over the boat.','In the text, Mark 4:37'],['Wet canvas. Rope burning your hands.','Imagined, not in the text'],['Cold water around your feet.','Imagined, not in the text']];
    const a=1-s.calm, w=s.w, done=s.calm>0, sp=this.spots();
    const set=q=>{ const st=this.state; if(st.calm>0) return; const c=this.near(q.x,q.y), f=c>=0&&!st.f.includes(c)?[...st.f,c]:st.f; this.setState({cur:c,f}); this.chase({x:this.clamp(q.x,10,380),y:this.clamp(q.y,170,640)}); const turn=this.turn; if(f.length===5&&st.f.length<5) setTimeout(()=>this.alive&&this.turn===turn&&this.go({calm:1},2600),1500); };
    const d=this.drag(set);
    return { ...d, pct:s.f.length*20, keys:e=>{ const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key]; if(k){ this.wake(); const n=(this.near(s.x,s.y)+k+5)%5; set({x:sp[n][0],y:sp[n][1]}); } },
      lx:s.x, ly:s.y, lr:176+520*s.calm, amb:.15+.7*s.calm, a5:this.mix(.55,.95,s.calm), a7:this.mix(.25,.9,s.calm), wo:a,
      w0:this.wv(452,16*a+1.5,w*1.1,46), w1:this.wv(492,20*a+1.5,-w*1.3+2,54), w2:this.wv(552,17*a+2,w*1.7,50), w3:this.wv(604,20*a+2,-w*1.5+1,62),
      ...Object.fromEntries([[452,16*a+1.5,w*1.1,46],[492,20*a+1.5,-w*1.3+2,54],[552,17*a+2,w*1.7,50],[604,20*a+2,-w*1.5+1,62]].map((q,k)=>['r'+k,[0,1,2,3,4].map(i=>({d:this.wl(q[0]+i*(6+i*1.8+k),q[1]*(1-i*.13),q[2]+i*.32,q[3]),w:i?1:1.6,o:[.9,.55,.38,.24,.14][i]*(k===3?[1,.8,.4,0,0][i]:1)}))])),
      boat:'rotate('+(5.5*a*Math.sin(w*1.25))+' 205 540) translate(0 '+(9*a*Math.sin(w*1.6+1))+')',
      hints:sp.map((p,i)=>({x:p[0],y:p[1],r:2.4,o:s.f.includes(i)||done?0:.35+.3*Math.sin(w*2+i*1.4)})),
      words:T.map((t,i)=>{ const on=!done&&s.cur===i; return {t:t[0],k:t[1],o:on?1:0,y:on?0:8}; }).concat([{t:'And the wind died down, and it was perfectly calm.',k:'Mark 4:39, BSB',o:this.sm(.5,1,s.calm),y:0}]),
      dots:[0,1,2,3,4].map(i=>({o:i<s.f.length?1:.28})), cue:done?'Stay in the boat a minute. Tell Him what you saw.':'Move your lamp around the boat. See who is there.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0" }} aria-hidden="true">
              <defs>
                <radialGradient id="lamp" gradientUnits="userSpaceOnUse" cx={v.lx} cy={v.ly} r={v.lr}>
                  <stop offset="0" stopColor="#fff" />
                  <stop offset=".25" stopColor="#fff" stopOpacity=".9" />
                  <stop offset=".5" stopColor="#fff" stopOpacity={v.a5} />
                  <stop offset=".75" stopColor="#fff" stopOpacity={v.a7} />
                  <stop offset="1" stopColor="#fff" stopOpacity={v.amb} />
                </radialGradient>
                <radialGradient id="warm" gradientUnits="userSpaceOnUse" cx={v.lx} cy={v.ly} r={v.lr}>
                  <stop offset="0" stopColor="#F2C878" stopOpacity=".5" />
                  <stop offset=".25" stopColor="#E2B768" stopOpacity=".3" />
                  <stop offset=".5" stopColor="#C8A55C" stopOpacity=".13" />
                  <stop offset=".75" stopColor="#C8A55C" stopOpacity=".035" />
                  <stop offset="1" stopColor="#C8A55C" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="sail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E9D6AE" /><stop offset="1" stopColor="#A9824E" /></linearGradient>
                <mask id="lit" maskUnits="userSpaceOnUse" x="0" y="0" width="390" height="844"><rect width="390" height="844" fill="url(#lamp)" /></mask>
              </defs>
              <g mask="url(#lit)">
                <rect width="390" height="844" fill="#0D0C0A" />
                <path d={v.w0} fill="#14120E" />
                {v.r0?.map((r, i) => (
                  <path key={r.key ?? i} d={r.d} fill="none" stroke="#E2BE77" strokeWidth={r.w} opacity={r.o} />
                ))}
                <path d={v.w1} fill="#12100D" />
                {v.r1?.map((r, i) => (
                  <path key={r.key ?? i} d={r.d} fill="none" stroke="#E2BE77" strokeWidth={r.w} opacity={r.o} />
                ))}
                <g transform={v.boat}>
                  <path d="M196 292 L196 486" stroke="#8A6437" strokeWidth="5" strokeLinecap="round" />
                  <path d="M203 300 C262 330 286 392 276 452 L203 462 Z" fill="url(#sail)" />
                  <path d="M203 342 C236 356 256 376 268 398 M203 384 C234 392 258 404 278 424 M203 424 C232 428 256 434 277 444" fill="none" stroke="#6E5128" strokeOpacity=".55" />
                  <g><path d="M104 500 C104 474 114 462 126 462 C138 462 148 474 148 500 Z" fill="#8C7A55" /><circle cx="126" cy="452" r="10" fill="#D8A873" /></g>
                  <g><path d="M144 500 C144 470 154 458 166 458 C178 458 188 470 188 500 Z" fill="#9A6A3A" /><circle cx="166" cy="447" r="10" fill="#C99561" /></g>
                  <g>
                    <path d="M250 504 C262 484 300 480 318 494 L318 506 L250 506 Z" fill="#F0E2C2" />
                    <circle cx="322" cy="488" r="10.5" fill="#D8A873" />
                    <rect x="306" y="497" width="38" height="11" rx="5.5" fill="#C8A55C" />
                  </g>
                  <path d="M52 474 C70 500 78 504 100 504 L318 504 C340 504 350 490 358 466 C362 520 336 566 296 566 L122 566 C82 566 56 524 52 474 Z" fill="#6A4722" />
                  <path d="M57 500 C70 520 84 524 104 524 L312 524 C334 524 346 514 355 498" fill="none" stroke="#A87840" strokeWidth="3" />
                </g>
                <path d={v.w2} fill="#100F0C" />
                {v.r2?.map((r, i) => (
                  <path key={r.key ?? i} d={r.d} fill="none" stroke="#E2BE77" strokeWidth={r.w} opacity={r.o} />
                ))}
                <path d={v.w3} fill="#0D0C0A" />
                {v.r3?.map((r, i) => (
                  <path key={r.key ?? i} d={r.d} fill="none" stroke="#E2BE77" strokeWidth={r.w} opacity={r.o} />
                ))}
              </g>
              <rect width="390" height="844" fill="url(#warm)" opacity={v.wo} />
              <g opacity={v.wo}><circle cx={v.lx} cy={v.ly} r="22" fill="none" stroke="#F6DDA0" strokeOpacity=".7" /><circle cx={v.lx} cy={v.ly} r="5" fill="#FFF0CC" /></g>
              {v.hints?.map((h, i) => (
                <circle key={h.key ?? i} cx={h.x} cy={h.y} r={h.r} fill="#F6DDA0" opacity={h.o} />
              ))}
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.words?.map((w, i) => (
              <div key={w.key ?? i} style={{ position: "absolute", left: "32px", right: "32px", top: "640px", textAlign: "center", opacity: w.o, transform: `translateY(${w.y}px)`, transition: "opacity 320ms ease-out, transform 320ms ease-out", pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 30px/36px var(--font-serif), Georgia, serif", textWrap: "balance" }}>{w.t}</p>
                <p style={{ margin: "10px 0 0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "#D9BE86" }}>{w.k}</p>
              </div>
            ))}
            <div style={{ position: "absolute", left: "0", right: "0", bottom: "38px", display: "flex", justifyContent: "center", gap: "10px", pointerEvents: "none" }}>
              {v.dots?.map((d, i) => (
                <div key={d.key ?? i} style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#C8A55C", opacity: d.o }} />
              ))}
            </div>
            <div role="slider" tabIndex="0" aria-label="Move the lamp around the boat" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>In the boat with Him</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Mark 4:37–40, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Soon a violent windstorm came up, and the waves were breaking over the boat, so that it was being swamped. But Jesus was in the stern, sleeping on the cushion. So they woke Him and said, “Teacher, don’t You care that we are perishing?” Then Jesus got up and rebuked the wind and the sea. “Silence!” He commanded. “Be still!” And the wind died down, and it was perfectly calm. “Why are you so afraid?” He asked. “Do you still have no faith?”</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Put yourself in the boat. What is loud? What is wet? Where is Jesus, and what is His face doing?</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Some of what you picture will be in the text and some will not. Keep the two apart, and talk to Him about both.</p>
          </div>
        ) : null}
        <ScreenBar title="Ignatian contemplation" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
