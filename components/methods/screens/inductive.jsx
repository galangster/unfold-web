import { Fragment } from "react";
import { MethodScreen, ScreenBar } from "../screen";

export default class InductiveScreen extends MethodScreen {
  swaps = ["cue", "say"];

  start(){ return {f:[],st:0,g:0}; }
  demo(c){ const n=Math.min(8,Math.floor((c%13)/1.2)); return n===this.state.f.length?{}:{f:Array.from({length:n},(_,i)=>i),g:n}; }
  view(s){
    const W="Remain in Me, and I will remain in you. Just as no branch can bear fruit by itself unless it remains in the vine, neither can you bear fruit unless you remain in Me. I am the vine and you are the branches. The one who remains in Me, and I in him, will bear much fruit. For apart from Me you can do nothing. If anyone does not remain in Me, he is like a branch that is thrown away and withers. Such branches are gathered up, thrown into the fire, and burned. If you remain in Me and My words remain in you, ask whatever you wish, and it will be done for you.".split(' '); let k=-1; const y0=672, n=s.f.length, all=n>=8;
    const pt=t=>({x:28+7*Math.sin(t*9),y:y0-t*490}); let vine=''; for(let i=0;i<=60;i++){ const p=pt(i/60); vine+=(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1); }
    const F=['#7D8A4C','#94A05C','#6B7840','#A3A664'];
    return { vine, grow:(14+s.g/8*86)+' 200', lv:Array.from({length:8},(_,i)=>{ const p=pt((i+.8)/8.2), g=this.sm(i+.2,i+1,s.g); return {t:'translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+') rotate('+(i%2?-34:200)+') scale('+(g*(i%2?.74:.7)).toFixed(3)+')',f:F[i%4]}; }),
      ws:W.map(t=>{ const m=/^“?remain/i.test(t); if(m) k++; const i=k, on=m&&s.f.includes(i); return {t,sp:' ',k:m,n:!m,on:on?'true':'false',c:on?'#4E5A28':'#1C1710',bg:on?'#E4E6C8':'rgba(0,0,0,0)',tap:()=>{ if(this.state.touched&&this.state.f.includes(i)) return; const f=this.state.touched?[...this.state.f,i]:[i]; this.wake({f,st:0}); this.go({g:f.length},700); }}; }),
      to:s.st?.42:1, steps:['See','Ask','Do'].map((t,i)=>({t,on:s.st===i?'true':'false',bg:s.st===i?'#78602B':'rgba(96,72,28,.08)',c:s.st===i?'#FAF7F2':'#1C1710',tap:()=>this.wake({st:i})})),
      say:s.st===1?'Why would He say it eight times on the night before He died?':s.st===2?'Remaining is small and daily. Where will you stay close to Him tomorrow?':all?'Eight times in four verses. Now ask why.':n?n+' of 8 found':'One word keeps coming back.',
      cue:s.st?'John 15:4–7, BSB':all?'You found all of them.':'Tap the word that keeps coming back.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#FAF7F2", color: "#1C1710", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              <path d={v.vine} fill="none" stroke="#6F7B45" strokeWidth="2.4" strokeLinecap="round" pathLength="100" strokeDasharray={v.grow} />
              {v.lv?.map((l, i) => (
                <g key={l.key ?? i} transform={l.t}><path d="M0 0 C5 -13 19 -15 27 -5 C19 5 7 7 0 0Z" fill={l.f} /><path d="M1 0 L20 -4.500" stroke="#F4F1E0" strokeOpacity=".7" strokeWidth="1" fill="none" /></g>
              ))}
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "108px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(28,23,16,.7)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <div style={{ position: "absolute", left: "62px", right: "20px", top: "166px", font: "400 17px/28px var(--font-reading), Georgia, serif", opacity: v.to }}>
              {v.ws?.map((w, i) => (
                <Fragment key={w.key ?? i}>
                  {w.k ? (
                    <button onClick={w.tap} aria-pressed={w.on} style={{ padding: "9px 3px", margin: "-9px -3px", border: "0", background: "none", font: "inherit", color: w.c, cursor: "pointer" }}><span style={{ margin: "0 -3px", padding: "1px 3px 2px", borderRadius: "5px", background: w.bg, transition: "background-color 400ms ease-out" }}>{w.t}</span></button>
                  ) : null}
                  {w.n ? (
                    <span>{w.t}</span>
                  ) : null}
                  {w.sp}
                </Fragment>
              ))}
            </div>
            <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", boxSizing: "border-box", height: "184px", padding: "20px 28px 0", background: "linear-gradient(180deg, rgba(250,247,242,0), #FAF7F2 18%)" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                {v.steps?.map((k, i) => (
                  <button key={k.key ?? i} onClick={k.tap} aria-pressed={k.on} style={{ minWidth: "78px", minHeight: "44px", border: "0", borderRadius: "999px", background: k.bg, color: k.c, font: "600 15px/20px var(--font-sans), system-ui, sans-serif", cursor: "pointer" }}>{k.t}</button>
                ))}
              </div>
              <p aria-hidden={v.sayH0} style={{ margin: "0", position: "absolute", left: "28px", right: "28px", top: "80px", textAlign: "center", font: "400 19px/28px var(--font-reading), Georgia, serif", textWrap: "balance", opacity: v.sayO0, transition: `opacity 180ms ease-out ${v.sayW0}` }}>{v.say0}</p>
              <p aria-hidden={v.sayH1} style={{ margin: "0", position: "absolute", left: "28px", right: "28px", top: "80px", textAlign: "center", font: "400 19px/28px var(--font-reading), Georgia, serif", textWrap: "balance", opacity: v.sayO1, transition: `opacity 180ms ease-out ${v.sayW1}` }}>{v.say1}</p>
            </div>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#FAF7F2", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>He says it eight times</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#78602B" }}>John 15:4–7, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Remain in Me, and I will remain in you. Just as no branch can bear fruit by itself unless it remains in the vine, neither can you bear fruit unless you remain in Me. I am the vine and you are the branches. The one who remains in Me, and I in him, will bear much fruit. For apart from Me you can do nothing. If anyone does not remain in Me, he is like a branch that is thrown away and withers. Such branches are gathered up, thrown into the fire, and burned. If you remain in Me and My words remain in you, ask whatever you wish, and it will be done for you.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(28,23,16,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#1C1710" }}>See what is there before you decide what it means. A word that keeps coming back is a clue.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#1C1710" }}>Then ask why it is there. Then do one thing about it.</p>
          </div>
        ) : null}
        <ScreenBar title="Inductive study" color="rgba(28,23,16,.7)" v={v} />
      </div>
    );
  }
}
