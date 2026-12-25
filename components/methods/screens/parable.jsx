import { Fragment } from "react";
import { MethodScreen, ScreenBar } from "../screen";

export default class ParableScreen extends MethodScreen {
  swaps = ["cue", "line", "foot"];

  start(){ return {n:0,k:0,w:0,eq:0}; }
  live(c){ return {w:c}; }
  view(s){
    const H=[1,3,6,9,12], W=['5 pm','3 pm','noon','9 am','6 am'], C=['#B9A47C','#A98350','#94703F','#7E5A33','#6B4628'];
    const n=s.n, x=i=>47+i*74, gy=624;
    return { furrows:[0,1,2].map(i=>({d:'M0 '+(626+i*(7+i*2.2)).toFixed(1)+' H390',o:(.5-i*.07)*(.7+.3*Math.sin(s.w*.7+i*1.1))})), men:H.map((h,i)=>{ const paid=i<n, bh=this.mix(h*17,17*3.2,s.eq), land=this.clamp(s.k-i); return {x:x(i),hx:x(i)-34,bx:x(i)-18,by:gy-84-bh,bh,bo:.16+.5*(1-s.eq)*(paid?.45:1)+.1*s.eq,tr:'translate('+x(i)+' '+gy+')',c:C[i],cy:this.mix(330,gy-24,land),co:this.sm(0,.25,land), no:i===n?.34+.16*Math.sin(s.w*2.4):0,h:W[i],w:h===1?'1 hour':h+' hours',label:'Pay the workers hired at '+W[i],pay:()=>{ if(i!==this.state.n) return; this.wake({n:i+1}); this.go({k:i+1},800,()=>{ if(i===4) this.go({eq:1},1600); }); }}; }),
      line:n===0?'It is evening. Pay the workers.':n===1?'One hour of work. One denarius.':n<4?'And one denarius.':n===4?'Now the ones who worked all day in the heat.':'“Or are you envious because I am generous?”',
      cue:n===0?'Start with the last ones hired. Tap them.':n<4?'Now pay the next ones.':n===4?'How much should they get? Tap to pay them.':'Same coin. Did it bother you?', foot:n===5?'Matthew 20:15, BSB. Which worker did you feel like?':'The gold bars show how long each one worked.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, #0A0A0A 0%, #1B140D 46%, #4B3318 74%, #20160C 74.15%, #0A0A0A 96%)" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none", opacity: ".14", mixBlendMode: "overlay", background: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <p aria-hidden={v.lineH0} style={{ margin: "0", position: "absolute", left: "34px", right: "34px", top: "184px", textAlign: "center", font: "400 33px/40px var(--font-serif), Georgia, serif", textWrap: "balance", pointerEvents: "none", opacity: v.lineO0, transition: `opacity 180ms ease-out ${v.lineW0}` }}>{v.line0}</p>
            <p aria-hidden={v.lineH1} style={{ margin: "0", position: "absolute", left: "34px", right: "34px", top: "184px", textAlign: "center", font: "400 33px/40px var(--font-serif), Georgia, serif", textWrap: "balance", pointerEvents: "none", opacity: v.lineO1, transition: `opacity 180ms ease-out ${v.lineW1}` }}>{v.line1}</p>
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              <defs><radialGradient id="pg"><stop offset="0" stopColor="#FFE3A0" stopOpacity=".7" /><stop offset="1" stopColor="#C8A55C" stopOpacity="0" /></radialGradient></defs>
              {v.furrows?.map((f, i) => (
                <path key={f.key ?? i} d={f.d} stroke="#C8A55C" strokeWidth="1" opacity={f.o} />
              ))}
              {v.men?.map((m, i) => (
                <Fragment key={m.key ?? i}>
                  <rect x={m.bx} y={m.by} width="36" height={m.bh} rx="4" fill="#C8A55C" opacity={m.bo} />
                  <circle cx={m.x} cy="590" r="52" fill="url(#pg)" opacity={m.no} />
                  <g transform={m.tr}>
                    <path d="M-17 0 C-17 -34 -11 -50 0 -50 C11 -50 17 -34 17 0 Z" fill={m.c} stroke="#E2BE77" strokeOpacity=".55" />
                    <circle cx="0" cy="-59" r="9.5" fill="#D9AE7C" />
                  </g>
                  <circle cx={m.x} cy={m.cy} r="26" fill="url(#pg)" opacity={m.co} />
                  <circle cx={m.x} cy={m.cy} r="9" fill="#F3D48C" opacity={m.co} />
                  <circle cx={m.x} cy={m.cy} r="6" fill="none" stroke="#9A7430" opacity={m.co} />
                </Fragment>
              ))}
            </svg>
            {v.men?.map((m, i) => (
              <button key={m.key ?? i} onClick={m.pay} aria-label={m.label} style={{ position: "absolute", left: `${m.hx}px`, top: "520px", width: "68px", height: "190px", padding: "0 0 6px", boxSizing: "border-box", border: "0", background: "none", color: "#F5F0EB", font: "400 13px/17px var(--font-sans), system-ui, sans-serif", cursor: "pointer", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}><span style={{ fontWeight: "600" }}>{m.h}</span><span style={{ color: "#D6C7B2" }}>{m.w}</span></button>
            ))}
            <p aria-hidden={v.footH0} style={{ margin: "0", position: "absolute", left: "34px", right: "34px", top: "744px", textAlign: "center", font: "400 15px/22px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", textWrap: "balance", pointerEvents: "none", opacity: v.footO0, transition: `opacity 180ms ease-out ${v.footW0}` }}>{v.foot0}</p>
            <p aria-hidden={v.footH1} style={{ margin: "0", position: "absolute", left: "34px", right: "34px", top: "744px", textAlign: "center", font: "400 15px/22px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", textWrap: "balance", pointerEvents: "none", opacity: v.footO1, transition: `opacity 180ms ease-out ${v.footW1}` }}>{v.foot1}</p>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>The same coin</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Matthew 20:8–15, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>When evening came, the owner of the vineyard said to his foreman, ‘Call the workers and pay them their wages, starting with the last ones hired and moving on to the first.’ The workers who were hired about the eleventh hour came and each received a denarius. So when the original workers came, they assumed they would receive more. But each of them also received a denarius. On receiving their pay, they began to grumble against the landowner. ‘These men who were hired last worked only one hour,’ they said, ‘and you have made them equal to us who have borne the burden and the scorching heat of the day.’ But he answered one of them, ‘Friend, I am not being unfair to you. Did you not agree with me on one denarius? Take your pay and go. I want to give this last man the same as I gave you. Do I not have the right to do as I please with what is mine? Or are you envious because I am generous?’</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>A parable works when it bothers you. Notice who you felt sorry for when the money was handed out.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>If you were the one hired last, the same story is the best news of the day.</p>
          </div>
        ) : null}
        <ScreenBar title="Parable study" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
