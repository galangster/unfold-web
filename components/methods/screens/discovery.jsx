import { Fragment } from "react";
import { MethodScreen, ScreenBar } from "../screen";

export default class DiscoveryScreen extends MethodScreen {
  start(){ return {p:0,w:0}; }
  live(c){ return {w:c}; }
  demo(c){ const u=(c/3)%7, i=Math.floor(u); return {p:i+this.sm(.68,1,u-i)}; }
  view(s){
    const Q=[['What are you thankful for?','Start here, before the story.'],['What is hard right now?','Say one true thing.'],['Tell the story in your own words.','Zacchaeus, a tree, and a guest nobody expected.'],['What does it show you about God?','He looked up and knew his name.'],['What does it show you about people?','The crowd grumbled. Zacchaeus climbed down.'],['What will you do about it?','One thing, this week.'],['Who will you tell?','This chair is for them.']], C=['#8F8A6C','#B07A4A','#8A6C5C','#A9914F','#8E4E3B','#7C7A4E','rgba(0,0,0,0)'];
    const p=s.p, wrap=x=>((x+3.5)%7+7)%7-3.5, set=v=>this.setState({p:v}), d=this.drag((q,o,f)=>{ const a=Math.atan2(q.y-550,q.x-195); if(f){ this.a0=a; this.p0=this.state.p; this.mvs=0; } if(o.y>420){ let k=a-this.a0; k=Math.atan2(Math.sin(k),Math.cos(k)); this.mvs+=k; this.a0=a; set(this.p0-this.mvs/(Math.PI*2/7)); } else set(this.p0+(o.x-q.x)/130); },(q,o,v)=>this.go({p:o.y>420?Math.round(this.state.p):this.step(this.state.p,-v.x,-1e6,1e6)},460));
    const i=((Math.round(p)%7)+7)%7, th=k=>(-90+(k-p)*360/7)*Math.PI/180;
    return { ...d, pct:Math.round(i/6*100), keys:e=>{ const k={ArrowRight:1,ArrowLeft:-1}[e.key]; if(k){ this.wake(); this.go({p:Math.round(p)+k},500); } }, cr:40+3*Math.sin(s.w*4.7),
      st:Q.map((_,k)=>{ const a=th(k), q=this.clamp(1-Math.abs(wrap(k-p))), e=k===6; return {t:'translate('+(195+136*Math.cos(a)).toFixed(1)+' '+(550+136*Math.sin(a)).toFixed(1)+') rotate('+(a*180/Math.PI+90).toFixed(1)+') scale('+(1+.16*q).toFixed(3)+')',c:C[k],h:'#D9AE7C',ho:e?0:1,sk:e?'#F0CE8A':'none',da:e?'4 5':'0',o:.92+.08*q,g:.75*q,gr:46}; }), pl:Q.map((_,k)=>({x:195+76*Math.cos(th(k)),y:550+76*Math.sin(th(k))})),
      qs:Q.map((t,k)=>{ const q=wrap(k-p); return {t:t[0],b:t[1],o:this.clamp(1-Math.abs(q)*2.1),x:q*70}; }), cue:i===6?'The empty chair is the last question.':'Turn the table. Each seat has a question.', foot:'Question '+(i+1)+' of 7. Luke 19:1–10' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "-205px", top: "200px", width: "800px", height: "800px", background: "radial-gradient(circle, rgba(226,160,80,.4), rgba(200,165,92,.12) 38%, rgba(200,165,92,0) 64%)" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0", pointerEvents: "none" }} aria-hidden="true">
              <defs>
                <radialGradient id="tb" cx=".5" cy=".42"><stop offset="0" stopColor="#C08A4E" /><stop offset=".7" stopColor="#7D5227" /><stop offset="1" stopColor="#5A3919" /></radialGradient>
                <radialGradient id="cn"><stop offset="0" stopColor="#FFF0C4" /><stop offset=".3" stopColor="#FFD58A" stopOpacity=".6" /><stop offset="1" stopColor="#E9A24C" stopOpacity="0" /></radialGradient>
              </defs>
              {v.st?.map((k, i) => (
                <g key={k.key ?? i} transform={k.t} opacity={k.o}>
                  <circle r={k.gr} fill="url(#cn)" opacity={k.g} />
                  <path d="M-23 4 C-23 -14 23 -14 23 4 C23 16 12 20 0 20 C-12 20 -23 16 -23 4Z" fill={k.c} stroke={k.sk} strokeDasharray={k.da} />
                  <circle r="10.5" cy="1" fill={k.h} opacity={k.ho} />
                </g>
              ))}
              <circle cx="195" cy="550" r="98" fill="url(#tb)" />
              <circle cx="195" cy="550" r="98" fill="none" stroke="#D9A867" strokeOpacity=".5" />
              <circle cx="195" cy="550" r="70" fill="none" stroke="#4A2E13" strokeOpacity=".35" />
              {v.pl?.map((k, i) => (
                <Fragment key={k.key ?? i}>
                  <circle cx={k.x} cy={k.y} r="10" fill="#E4D3B2" />
                  <circle cx={k.x} cy={k.y} r="6.500" fill="#CDB68C" />
                </Fragment>
              ))}
              <circle cx="195" cy="550" r={v.cr} fill="url(#cn)" />
              <circle cx="195" cy="550" r="5" fill="#FFF8E2" />
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            {v.qs?.map((q, i) => (
              <div key={q.key ?? i} style={{ position: "absolute", left: "32px", right: "32px", top: "190px", textAlign: "center", opacity: q.o, transform: `translateX(${q.x}px)`, pointerEvents: "none" }}>
                <p style={{ margin: "0", font: "400 37px/43px var(--font-serif), Georgia, serif", textWrap: "balance" }}>{q.t}</p>
                <p style={{ margin: "12px 0 0", font: "400 17px/26px var(--font-reading), Georgia, serif", color: "rgba(245,240,235,.66)", textWrap: "balance" }}>{q.b}</p>
              </div>
            ))}
            <p style={{ position: "absolute", left: "0", right: "0", bottom: "36px", margin: "0", textAlign: "center", font: "400 14px/20px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none" }}>{v.foot}</p>
            <div role="slider" tabIndex="0" aria-label="Turn the table" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>Seven questions, any table</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Luke 19:1–10, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Then Jesus entered Jericho and was passing through. And there was a man named Zacchaeus, a chief tax collector, who was very wealthy. He was trying to see who Jesus was, but could not see over the crowd because he was small in stature. So he ran on ahead and climbed a sycamore tree to see Him, since Jesus was about to pass that way. When Jesus came to that place, He looked up and said, “Zacchaeus, hurry down, for I must stay at your house today.” So Zacchaeus hurried down and welcomed Him joyfully. And all who saw this began to grumble, saying, “He has gone to be the guest of a sinful man!” But Zacchaeus stood up and said to the Lord, “Look, Lord, half of my possessions I give to the poor, and if I have cheated anyone, I will repay it fourfold.” Jesus said to him, “Today salvation has come to this house, because this man too is a son of Abraham. For the Son of Man came to seek and to save the lost.”</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>Nobody has to be the expert. You read the story, tell it back in your own words and answer the same seven questions.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>The last question is the one that keeps it moving. Who will you tell?</p>
          </div>
        ) : null}
        <ScreenBar title="Discovery Bible study" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
