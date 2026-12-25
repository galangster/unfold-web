/**
 * Every verse of the Bible is one light, set the way a sunflower sets its
 * seeds: Genesis is the heart and Revelation the rim. It is the field of the
 * app's own first run (`verse-lights-shader.ts` there), with one light of its
 * own that it opens from.
 */
export const FRAGMENT = `precision highp float;
uniform vec2 u_size;     // the page
uniform float u_raw;     // one device pixel, in page pixels
uniform float u_t;
uniform vec2 u_at;       // where the one light stands
uniform vec2 u_seat;     // the same light's own place in the field, turned as the field is
uniform vec4 u_field;    // spacing, tilt, turn, how far the lights have come out
uniform vec4 u_mood;     // the light alone, its day, the light among the others, how bright the others are
uniform vec4 u_quiet[2]; // where words stand: middle, half size
uniform float u_hush[2];
const float PHI=1.6180339887;const float COUNT=31086.;
const vec3 PAGE=vec3(.0392);const vec3 WARM=vec3(.80,.63,.33);const vec3 GOLD=vec3(.784,.647,.361);const vec3 WHITE=vec3(1.,.97,.90);
float glow=0.,line=0.,core=0.;
float ink(float d,float w){return clamp((w*.5+u_raw*.5-d)/u_raw,0.,1.);}
float comet(float s,float tail){float p=fract(s);return pow(p,tail)*(1.-smoothstep(.90,1.,p));}
float hash(float n){return fract(sin(n*12.9898)*43758.5453);}
float grain(){return (fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))-.5)/255.;}
float hush(vec2 p){float k=0.;for(int i=0;i<2;i++){vec2 d=max(abs(p-u_quiet[i].xy)-u_quiet[i].zw,0.);k=max(k,u_hush[i]*exp(-dot(d,d)/2600.));}return k;}
float turnOf(float n){float hi=floor(n/256.);float lo=n-hi*256.;return fract(hi*.2167011+lo*.6180339887);}
void rings(vec2 z,float pull,float speed,float wide,float strength){
  float d=length(z);float g=sqrt(d/pull)*1.47-u_t*speed;float id=floor(g+.5);float some=hash(id);
  float run=comet((atan(z.x,-z.y)/3.14159+.5)*.7+u_t*(.05+some*.045)+some,3.);
  line+=ink(abs(g-id)*2.*sqrt(d*pull)/1.47,.8)*(.06+.5*run)*exp(-d*d/wide)*smoothstep(8.,24.,d)*strength;
}
void lights(vec2 v){
  float s=u_field.x,D=620.;float ct=cos(u_field.y),st=sin(u_field.y),ca=cos(u_field.z),sa=sin(u_field.z);
  float den=D*ct+v.y*st;
  if(den<=1.||u_field.w<=.001)return;
  float y=v.y*D/den;float x=v.x*(D-y*st)/D;vec2 w=vec2(x,y)/s+u_seat;w=vec2(w.x*ca+w.y*sa,-w.x*sa+w.y*ca);
  float n0=dot(w,w);float r=sqrt(n0);float per0=D/(D-y*st);
  float come=smoothstep(0.,1.,(u_field.w*1.35-r/176.3)/.35);
  float far=smoothstep(0.,.35,den/D);float ang=atan(w.y,w.x);
  // Long soft arms, so it is a sky and not a pattern.
  float arm=.5+.5*sin(ang*2.+log(r+8.)*3.1);float arm2=.5+.5*sin(ang*3.-log(r+5.)*4.3+1.7);float cloud=.30+.70*mix(arm,arm*arm2,.55);
  float mean=clamp(.36/(s*s*per0*per0*ct*3.14),0.,1.);
  float rim=1.-smoothstep(170.,176.6,r);
  glow+=rim*come*far*u_mood.w*cloud*(.05+.20*mean)*(.35+1.1*exp(-r*r/5200.));
  if(n0>COUNT+400.||s*per0<=.28)return;
  // The two spirals that cross here name the four seeds around this point.
  float nn=max(n0,1.);float k=max(2.,floor(log2(5.30*sqrt(nn))*1.44042));
  float F1=floor(pow(PHI,k)/2.2360679775+.5),F2=floor(pow(PHI,k+1.)/2.2360679775+.5);
  float e=pow(1./PHI,k);float odd=mod(k,2.)<.5?1.:-1.;float d1=-odd*e,d2=odd*e/PHI;
  float det=F1*d2-F2*d1;float tt=ang/6.2831853;if(tt<0.)tt+=1.;
  vec2 ab=floor(vec2(n0*d2-tt*F2,F1*tt-d1*n0)/det);
  float small=smoothstep(.28,.8,s*per0);
  for(int i=0;i<4;i++){
    vec2 o=ab+vec2(mod(float(i),2.),floor(float(i)*.5));float n=floor(o.x*F1+o.y*F2+.5);
    if(n<0.||n>=COUNT)continue;
    float th=6.2831853*turnOf(n);vec2 q=sqrt(n)*vec2(cos(th),sin(th));
    q=vec2(q.x*ca-q.y*sa,q.x*sa+q.y*ca)*s-u_seat*s;float per=D/(D-q.y*st);q=vec2(q.x,q.y*ct)*per;
    float d=length(v-q);float some=hash(n+.5);float big=some*some*some;
    float wide=clamp(s*per*.36,.55,2.1)*(.62+big);
    float live=.72+.28*sin(u_t*(.5+some*.9)+some*40.);
    float b=1.55*(.22+.78*big)*(.45+.55*cloud)*live*come*far*rim*u_mood.w;
    line+=ink(d,wide)*b*small*1.25;glow+=exp(-d*d/(wide*wide*5.))*b*.22*small;
  }
}
void main(){
  vec2 p=vec2(gl_FragCoord.x*u_raw,u_size.y-gl_FragCoord.y*u_raw);vec2 v=p-u_at;float d=length(v);
  lights(v);
  float mine=u_mood.z*(.92+.08*sin(u_t*1.1));
  core+=(ink(d,3.6)+exp(-d*d/7.2)*.5)*mine;line+=exp(-d*d/37.)*.75*mine;glow+=(exp(-d/18.)*.62+exp(-d*d/6200.)*.16)*mine;
  if(u_mood.x>.001){
    float b=.94+.06*sin(u_t*.9);core+=(ink(d,5.)+exp(-d*d/16.))*u_mood.x;line+=exp(-d*d/90.)*.9*u_mood.x;
    glow+=(exp(-d/26.)*.85+exp(-d*d/16000.)*.30*b)*u_mood.x;rings(v,7.,.13,16000.,u_mood.x);
  }
  if(u_mood.y>.001){
    float e=length(v*vec2(.86,1.));glow+=u_mood.y*(exp(-e*e/52000.)*.62+exp(-e/70.)*.30);
    core+=(exp(-e*e/60.)+ink(e,9.))*u_mood.y;rings(v,6.,.12,60000.,u_mood.y);
  }
  float h=hush(p);line*=1.-.82*h;core*=1.-.7*h;glow*=1.-.45*h;
  vec3 c=mix(PAGE,WARM,.95*(1.-exp(-1.15*max(glow,0.))));c=mix(c,GOLD,clamp(line,0.,1.));c=mix(c,WHITE,clamp(core,0.,1.));
  gl_FragColor=vec4(c+grain(),1.);
}`;
