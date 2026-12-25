import { MethodScreen, ScreenBar } from "../screen";

export default class HistoricalScreen extends MethodScreen {
  swaps = ["cue", "head", "body"];

  start(){ return {p:0,sel:-1,w:0}; }
  demo(c){ const u=c%9; return {p:.5*this.sm(1,3,u)*(1-this.sm(5.5,7.5,u))}; }
  live(c){ return {w:c}; }
  P(x,y,z){ const u=27; return [195+(x-y)*.866*u-14,398+(x+y)*.5*u-z*u]; }
  poly(a,f,o=1){ return {d:'M'+a.map(p=>this.P(...p).map(v=>v.toFixed(1)).join(' ')).join('L')+'Z',f,o}; }
  box(x0,y0,z0,x1,y1,z1,c,o=1){ return [this.poly([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],c[2],o),this.poly([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],c[1],o),this.poly([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],c[0],o)]; }
  ball(x,y,z,r,f,o=1){ const [a,b]=this.P(x,y,z); return {d:'M'+(a-r)+' '+b+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z',f,o}; }
  view(s){
    const e=this.sm(0,1,s.p), H=2.5, fh=this.mix(H,.35,e), st=['#D8BB8C','#8F6E44','#B28C5A'], wd=['#A67846','#6E4A26','#87602F'], r=[];
    r.push(...this.box(-.9,-.9,-.35,7.4,5.9,-.12,['#3B3226','#241D15','#2C241A']));
    r.push(this.poly([[0,0,-.12],[6,0,-.12],[6,5,-.12],[0,5,-.12]],'#6B5233'));
    r.push(this.poly([[0,0,-.1],[0,5,-.1],[0,5,H],[0,0,H]],'#A98250'),this.poly([[0,0,-.1],[6,0,-.1],[6,0,H],[0,0,H]],'#C39A63'));
    r.push(this.poly([[1.2,0,1.35],[1.75,0,1.35],[1.75,0,1.95],[1.2,0,1.95]],'#1B1510'));
    r.push(...this.box(-.28,-.28,-.12,0,5,H,st),...this.box(-.28,-.28,-.12,6,0,H,st));
    r.push(...this.box(0,0,-.1,3.7,5,.28,['#9A7A4E','#5C452A','#735734']));
    const bl=[['#C9694A','#8A4027','#A5533A'],['#6F8F94','#466066','#597980'],['#D9B36A','#98763A','#B8934F'],['#8E7295','#5F4965','#755D7D']], L=[2.7,1.6,1.9,2.7];
    [0,1,2,3].forEach(i=>{ const y=.5+i*1.08; r.push(...this.box(.25,y,.28,3.45,y+.8,.34,['#C8A876','#8D7146','#A98B5B'])); r.push(this.ball(.72,y+.4,.56,6.2,'#5A3A22'),this.ball(.76,y+.42,.52,5,'#D9A878')); r.push(...this.box(1.0,y+.08,.34,1.0+L[i]*.82,y+.72,.66,bl[i])); });
    r.push(...this.box(4.5,.45,-.1,4.9,.85,.95,wd)); r.push(...this.box(4.52,.47,.95,4.88,.83,1.08,['#D08A4A','#8E5526','#AF6E38']));
    r.push(...this.box(0,5,-.12,6,5.28,fh,st));
    r.push(...this.box(6,0-.28,-.12,6.28,1.7,fh,st),...this.box(6,3.3,-.12,6.28,5.28,fh,st));
    if(fh>2.05) r.push(...this.box(6,1.7,2.0,6.28,3.3,fh,st));
    r.push(this.poly([[6.29,1.7,-.12],[6.29,3.3,-.12],[6.29,3.3,2.0],[6.29,1.7,2.0]],'#7A5127'));
    [2.1,2.5,2.9].forEach(y=>r.push(this.poly([[6.3,y-.02,-.1],[6.3,y+.02,-.1],[6.3,y+.02,2],[6.3,y-.02,2]],'#5A3917')));
    r.push(this.poly([[6.31,1.62,.95],[6.31,3.38,.95],[6.31,3.38,1.16],[6.31,1.62,1.16]],'#B98548'));
    const V0=this.P(7.1,4,-.12), kn=Math.max(0,Math.sin(s.w*9))*(s.w%4<1?1.6:0);
    const o=1-this.sm(.55,1,s.p), z=H+e*3.4;
    const roof=[...this.box(-.45,-.45,z,6.45,5.45,z+.28,['#CDAE7F','#7F623C','#A07C4E'],o),...this.box(-.45,-.45,z+.28,6.45,-.2,z+.62,['#DDC196','#8F6E44','#B28C5A'],o),...this.box(-.45,-.45,z+.28,-.2,5.45,z+.62,['#DDC196','#8F6E44','#B28C5A'],o),...this.box(6.2,-.2,z+.28,6.45,5.45,z+.62,['#DDC196','#8F6E44','#B28C5A'],o),...this.box(-.45,5.2,z+.28,6.45,5.45,z+.62,['#DDC196','#8F6E44','#B28C5A'],o)];
    r.push({d:'M'+(V0[0]-13+kn)+' '+V0[1]+'c0 -26 5 -42 13 -42c8 0 13 16 13 42Z',f:'#51707A',o:1},{d:'M'+(V0[0]-7+kn)+' '+(V0[1]-49)+'a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0Z',f:'#D9A878',o:1});
    const lamp=this.P(4.7,.65,1.3), S=[[this.P(2.0,2.4,.8),'The mats','“My children and I are in bed.” One room, everyone side by side.'],[lamp,'The lamp','A small oil lamp. To help, he has to light it and find the bread in the dark.'],[this.P(6.3,2.6,.7),'The door','“My door is already shut.” Moving the bar would wake the whole family.'],[[V0[0]+4,V0[1]-6],'The friend outside','He keeps knocking anyway. Jesus says to pray like him.']];
    const ready=s.p>.8, q=s.sel;
    const d=this.drag((k,a,f)=>{ if(f) this.p0=this.state.p; this.setState({p:this.clamp(this.p0+(a.y-k.y)/220)}); },()=>this.go({p:this.state.p>.4?1:0},500));
    return { ...d, pct:Math.round(s.p*100), keys:ev=>{ if(ev.key==='ArrowUp'){ this.wake(); this.go({p:1},700); } if(ev.key==='ArrowDown'){ this.wake(); this.go({p:0},700); } }, polys:[...r,...(o>0.02?roof:[])], lamp:{x:lamp[0],y:lamp[1]}, lampR:44+3*Math.sin(s.w*5), open:e, seen:this.sm(.72,1,s.p), pe:ready?'auto':'none', glow:.25+.6*e,
      stars:Array.from({length:22},(_,i)=>({x:(i*97)%384+4,y:172+(i*53)%150,r:.7+(i%3)*.3,o:.25+.2*Math.sin(s.w*.9+i)})),
      spots:S.map((k,i)=>({x:k[0][0],y:k[0][1],l:k[1],on:q===i?'true':'false',s:q===i?18:12,bg:q===i?'#C8A55C':'#6B4F22',tap:()=>this.wake({sel:i})})),
      head:q>=0&&ready?S[q][1]:'“Friend, lend me three loaves of bread.”', body:q>=0&&ready?S[q][2]:'Luke 11:5, BSB. It is midnight, and someone is at the door.', cue:ready?'Tap a light to see why the knock is a big ask.':'Swipe up to lift the roof.' };
  }

  draw(v) {
    return (
      <div ref={v.boxRef} style={{ position: "relative", width: "390px", height: "844px", overflow: "clip", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "var(--font-sans), system-ui, sans-serif", userSelect: "none", WebkitUserSelect: "none" }}>
        {v.alive ? (
          <>
            <div style={{ position: "absolute", left: "-155px", top: "170px", width: "700px", height: "700px", opacity: v.glow, background: "radial-gradient(circle, rgba(226,160,80,.5), rgba(200,165,92,.16) 34%, rgba(200,165,92,0) 66%)" }} />
            <svg width="390" height="844" viewBox="0 0 390 844" style={{ position: "absolute", inset: "0" }} aria-hidden="true">
              <defs><radialGradient id="hg"><stop offset="0" stopColor="#FFDFA0" stopOpacity=".85" /><stop offset="1" stopColor="#E9A24C" stopOpacity="0" /></radialGradient></defs>
              {v.stars?.map((p, i) => (
                <circle key={p.key ?? i} cx={p.x} cy={p.y} r={p.r} fill="#F5F0EB" opacity={p.o} />
              ))}
              {v.polys?.map((p, i) => (
                <path key={p.key ?? i} d={p.d} fill={p.f} stroke={p.f} strokeWidth=".7" strokeLinejoin="round" opacity={p.o} />
              ))}
              <circle cx={v.lamp.x} cy={v.lamp.y} r={v.lampR} fill="url(#hg)" opacity={v.open} />
            </svg>
            <p aria-hidden={v.cueH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO0, transition: `opacity 180ms ease-out ${v.cueW0}` }}>{v.cue0}</p>
            <p aria-hidden={v.cueH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "112px", textAlign: "center", font: "400 16px/23px var(--font-sans), system-ui, sans-serif", color: "rgba(245,240,235,.66)", pointerEvents: "none", textWrap: "balance", opacity: v.cueO1, transition: `opacity 180ms ease-out ${v.cueW1}` }}>{v.cue1}</p>
            <div role="slider" tabIndex="0" aria-label="Lift the roof" aria-valuemin="0" aria-valuemax="100" aria-valuenow={v.pct} onKeyDown={v.keys} onPointerDown={v.down} onPointerMove={v.move} onPointerUp={v.up} onPointerCancel={v.up} style={{ position: "absolute", inset: "98px 0 0", touchAction: "none", cursor: "grab", outlineOffset: "-6px" }} />
            {v.spots?.map((p, i) => (
              <button key={p.key ?? i} onClick={p.tap} aria-label={p.l} aria-pressed={p.on} style={{ position: "absolute", left: `${p.x}px`, top: `${p.y}px`, width: "48px", height: "48px", margin: "-24px 0 0 -24px", padding: "0", border: "0", background: "none", cursor: "pointer", display: "grid", placeItems: "center", opacity: v.seen, pointerEvents: v.pe }}>
                <span style={{ width: `${p.s}px`, height: `${p.s}px`, boxSizing: "border-box", borderRadius: "99px", border: "2px solid #FFF3D6", background: p.bg, boxShadow: "0 0 0 5px rgba(10,8,5,.35)" }} />
              </button>
            ))}
            <p aria-hidden={v.headH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "636px", height: "76px", display: "flex", flexDirection: "column", justifyContent: "flex-end", textAlign: "center", font: "400 30px/36px var(--font-serif), Georgia, serif", textWrap: "balance", pointerEvents: "none", opacity: v.headO0, transition: `opacity 180ms ease-out ${v.headW0}` }}>{v.head0}</p>
            <p aria-hidden={v.headH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "636px", height: "76px", display: "flex", flexDirection: "column", justifyContent: "flex-end", textAlign: "center", font: "400 30px/36px var(--font-serif), Georgia, serif", textWrap: "balance", pointerEvents: "none", opacity: v.headO1, transition: `opacity 180ms ease-out ${v.headW1}` }}>{v.head1}</p>
            <p aria-hidden={v.bodyH0} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "722px", textAlign: "center", font: "400 17px/26px var(--font-reading), Georgia, serif", color: "rgba(245,240,235,.66)", textWrap: "balance", pointerEvents: "none", opacity: v.bodyO0, transition: `opacity 180ms ease-out ${v.bodyW0}` }}>{v.body0}</p>
            <p aria-hidden={v.bodyH1} style={{ margin: "0", position: "absolute", left: "32px", right: "32px", top: "722px", textAlign: "center", font: "400 17px/26px var(--font-reading), Georgia, serif", color: "rgba(245,240,235,.66)", textWrap: "balance", pointerEvents: "none", opacity: v.bodyO1, transition: `opacity 180ms ease-out ${v.bodyW1}` }}>{v.body1}</p>
          </>
        ) : null}
        {v.plain ? (
          <div style={{ position: "absolute", inset: "0", boxSizing: "border-box", padding: "128px 28px 40px", background: "#0A0A0A", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", font: "400 34px/1.12 var(--font-serif), Georgia, serif" }}>My children and I are in bed</p>
            <p style={{ margin: "0", font: "500 14px/20px var(--font-sans), sans-serif", color: "#C8A55C" }}>Luke 11:5–8, BSB</p>
            <p style={{ margin: "0", font: "400 19px/31px var(--font-reading), Georgia, serif" }}>Then Jesus said to them, “Suppose one of you goes to his friend at midnight and says, ‘Friend, lend me three loaves of bread, because a friend of mine has come to me on a journey, and I have nothing to set before him.’ And suppose the one inside answers, ‘Do not bother me. My door is already shut, and my children and I are in bed. I cannot get up to give you anything.’ I tell you, even though he will not get up to provide for him because of his friendship, yet because of the man’s persistence, he will get up and give him as much as he needs.</p>
            <div style={{ width: "44px", height: "1px", background: "rgba(245,240,235,.16)" }} />
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>An ordinary village house was often one room. The family slept side by side on mats. Getting up for one person meant waking everyone.</p>
            <p style={{ margin: "0", font: "400 17px/28px var(--font-reading), Georgia, serif", color: "#F5F0EB" }}>So the knock at midnight is a big ask. Jesus says to pray like that.</p>
          </div>
        ) : null}
        <ScreenBar title="Historical and cultural" color="rgba(245,240,235,.66)" v={v} />
      </div>
    );
  }
}
