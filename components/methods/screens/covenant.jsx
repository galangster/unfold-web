import { Fragment } from "react";
import { MethodScreen, ScreenBar } from "../screen";

export default class CovenantScreen extends MethodScreen {
  let(){ return {on:false}; }
  start(){ return {h:0,on:false,end:-1,w:0}; }
  live(c,dt){ const s=this.state, r={w:s.w+dt}; if(!s.touched){ const u=c%9; r.h=this.sm(1,6.5,u)*(1-this.sm(8,9,u)); return r; } if(s.end>=0){ r.end=s.end+dt; return r; } if(s.on){ r.h=Math.min(1,s.h+dt/3.6); } return r; }
  view(s){
    const e=s.end, off=e>=0, sw=off?Math.exp(-Math.max(0,e)*.5)*Math.sin(e*1.7)*26:0, y0=150, y1=652-(off?42*this.sm(0,.9,e):0), slack=off?0:(1-s.h)*12*Math.sin(s.w*1.4);
    const X=t=>195+Math.sin(Math.PI*t*(off?.5:1))*slack+sw*t*t, at=[.11,.28,.45,.62,.79], line=(o)=>{ let d=''; for(let i=0;i<=140;i++){ const t=i/140, y=y0+(y1-y0)*t; d+=(i?'L':'M')+(X(t)+o*3.4*Math.sin(t*74)).toFixed(1)+' '+y.toFixed(1); } return d; };
    const N=[['A rainbow','Genesis 9:13'],['The stars','Genesis 15:5'],['A day of rest','Exodus 31:17'],['A throne','2 Samuel 7:16'],['A cup','Luke 22:20']], lit=off?5:s.h*5.4;
    const rel=()=>{ const st=this.state; if(!st.on) return; if(st.h>=.93) this.setState({on:false,end:this.still?9:0,h:1}); else this.setState({on:false}); };
    return { cord:line(0), s1:line(1), s2:line(-1), gl:.45+.55*Math.max(s.h,off?1:0), kn:N.map((n,i)=>{ const t=at[i], x=X(t), y=y0+(y1-y0)*t, l=this.sm(i,i+.8,lit), left=i%2; return {x,y,t:n[0],r:n[1],f:l>.5?'#FFF0CC':'#0A0A0A',g:.34*l,o:l,lx:left?x-168:x+28,ly:y-23,al:left?'right':'left'}; }),
      bx:195, by:700, ba:s.on?.28:.08, bo:off?1-this.sm(0,.45,e):1, ex:X(1), ey:y1, bpe:off?'none':'auto', bl:s.on?(s.h>=.93?'Let go':'Holding'):s.h>.05&&s.touched?'Hold on':'Hold', eo:off?this.sm(.6,1.8,e):0,
      hold:ev=>{ try{ ev.currentTarget.setPointerCapture(ev.pointerId); }catch{ /* the finger has already gone */ }; const f=!this.state.touched; this.wake(f?{on:true,h:0}:{on:true}); }, rel, key:ev=>{ if(ev.detail===0||this.still){ if(s.h<.93) { this.wake(); this.go({h:1},1200); } else this.setState({end:this.still?9:0,h:1}); } },
      cue:off?'You let go. It did not fall.':s.on?(s.h>=.93?'Now let go of your end.':'He is holding the other end. Keep holding.'):'This is your end of it. Hold on.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "-205px", top: "-300px", width: "800px", height: "800px", opacity: v.gl, background: "radial-gradient(circle, rgba(232,196,124,.5), rgba(200,165,92,.26) 26%, rgba(200,165,92,.08) 50%, rgba(200,165,92,0) 68%)" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none", opacity: ".14", mixBlendMode: "overlay", background: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              <path d={v.cord} fill="none" stroke="#C8A55C" strokeWidth="14" opacity=".1" strokeLinecap="round" />
              <path d={v.s1} fill="none" stroke="#E6C47C" strokeWidth="2.6" />
              <path d={v.s2} fill="none" stroke="#A47C38" strokeWidth="2.6" />
              <circle cx={v.ex} cy={v.ey} r="4.5" fill="#E6C47C" />
              {v.kn?.map((k, i) => (
                <Fragment key={k.key ?? i}>
                  <circle cx={k.x} cy={k.y} r="17" fill="#C8A55C" opacity={k.g} />
                  <circle cx={k.x} cy={k.y} r="7" fill={k.f} stroke="#E6C47C" strokeWidth="1.5" />
                </Fragment>
              ))}
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", pointerEvents: "none", textWrap: "balance", color: "#F5F0EB", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", pointerEvents: "none", textWrap: "balance", color: "#F5F0EB", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.kn?.map((k, i) => (
              <div key={k.key ?? i} style={{ position: "absolute", left: `${k.lx}px`, top: `${k.ly}px`, width: "140px", textAlign: k.al, opacity: k.o, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 23px/27px var(--font-serif), Georgia, serif" }}>{k.t}</p>
                <p style={{ margin: "0", font: "400 13px/18px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)" }}>{k.r}</p>
              </div>
            ))}
            <div style={{ position: "absolute", left: "34px", right: "34px", top: "672px", textAlign: "center", opacity: v.eo, pointerEvents: "none" }}>
              <p style={{ margin: "0", font: "400 29px/35px var(--font-serif), Georgia, serif", textWrap: "balance" }}>If we are faithless, He remains faithful.</p>
              <p style={{ margin: "10px 0 0", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)" }}>From 2 Timothy 2:13, BSB</p>
            </div>
            <button onPointerDown={v.hold} onPointerUp={v.rel} onPointerCancel={v.rel} onClick={v.key} aria-label="Hold your end of the cord" style={{ position: "absolute", left: `${v.bx}px`, top: `${v.by}px`, width: "96px", height: "96px", margin: "-48px 0 0 -48px", padding: "0", borderRadius: "99px", border: "1.5px solid #C8A55C", background: `rgba(200,165,92,${v.ba})`, color: "#F5F0EB", font: "500 16px/20px var(--font-sans), system-ui, sans-serif", cursor: "pointer", touchAction: "none", opacity: v.bo, pointerEvents: v.bpe }}>{v.bl}</button>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>He holds the other end</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>2 Timothy 2:13, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>if we are faithless, He remains faithful, for He cannot deny Himself.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>When God made His covenant with Abram, only God passed between the pieces. Abram was asleep. The promise did not hang on him.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>A rainbow, the stars, a day of rest, a throne, a cup. He kept giving people something to look at so they would remember who was holding on.</p>
          </div>
        ) : null}
        <ScreenBar title="Covenant study" color="#F5F0EB" v={v} />
      </div>
    );
  }
}
