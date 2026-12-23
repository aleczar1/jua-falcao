import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const Q=new URLSearchParams(location.search),V=Q.get('v')||'a',W=+Q.get('w')||1200;
const P={y:0,p:V=='b'?11:24};
const r=Math.PI/180,Y=P.y*r,K=P.p*r;
const sc=new T.Scene();
const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.02;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
sc.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.03).texture;sc.environmentIntensity=.55;
const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.38,metalness:.05,clearcoat:.7,clearcoatRoughness:.15,...o});
const NAV=0x12125a,PAP=0xff7a4d,GEM=0xffd05a,CRE=0xfff3dc,RIO=0x0f7c86,AME=0xa2376b;const yel=M(GEM),det=M(RIO),coral=M(PAP),navy=M(NAV),creme=M(CRE),preto=M(0x15151c,{roughness:.7,clearcoat:0}),borr=M(0x1b1b20,{roughness:.9,clearcoat:0}),chrome=M(0xe9edf3,{metalness:1,roughness:.16}),alu=M(0xc3c8d2,{metalness:.9,roughness:.33}),vidro=M(0x11283c,{metalness:.35,roughness:.05}),branco=M(0xffffff),cone=M(0x23232b,{roughness:.6,clearcoat:.2}),anel=M(0x3b3b46,{roughness:.5});
const luz=(c,i=2)=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i});
let G=new T.Group();const tudo=G,frente=new T.Group();sc.add(G,frente);
const add=(g,m,x=0,y=0,z=0,f)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);f&&f(o);o.castShadow=o.receiveShadow=true;G.add(o);return o};
const box=(w,h,d,m,x,y,z,b=.04)=>add(b?new RoundedBoxGeometry(w,h,d,3,Math.min(b,w/2.1,h/2.1,d/2.1)):new T.BoxGeometry(w,h,d),m,x,y,z);
const tubo=(a,b,rad,m)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);const o=add(new T.CylinderGeometry(rad,rad,d.length(),10),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o};
const trelica=(a,b,s=.32,n)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),L=d.length();d.normalize();const u=new T.Vector3(0,1,0);if(Math.abs(d.y)>.9)u.set(1,0,0);const v=new T.Vector3().crossVectors(d,u).normalize();n=n||Math.round(L/s/1.1);
 const c=(i,t)=>{const k=[[1,1],[1,-1],[-1,-1],[-1,1]][i];return A.clone().addScaledVector(d,t*L).addScaledVector(u,k[0]*s/2).addScaledVector(v,k[1]*s/2).toArray()};
 for(let i=0;i<4;i++){tubo(c(i,0),c(i,1),.032,alu);for(let j=0;j<n;j++)tubo(c(i,j/n),c((i+1)%4,(j+1)/n),.016,alu)}};
const TL=new T.TextureLoader(),tex=async u=>{const t=await TL.loadAsync(u);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const [logo,logoA,jf,jfA,jfB,logoB]=await Promise.all(['logo','logo-azul','jf','jf-azul','jf-branco','logo-branco'].map(n=>tex(`img/${n}.webp`)));
const dec=(t,w,h,x,y,z,f,o={})=>{const m=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,...o}),x,y,z,f);m.castShadow=m.receiveShadow=false;return m};

const cor=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,...o});
const mad=[0xb9794a,0xa96a3e,0xc58a58].map(c=>cor(c)),palha=[0xe2b565,0xd2a04f,0xeec77c].map(c=>cor(c)),folha=[0x1f7a52,0x2b9a63,0x176547].map(c=>cor(c,{side:2,roughness:.6}));
let sem=7;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
const grupo=(x,y,z,ry,f,pai=tudo)=>{const a=G,g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;pai.add(g);G=g;f(g);G=a;return g};
const guarda=(c1,c2)=>{const n=16,R0=1.55,H=.85;for(let i=0;i<n;i++){const g=new T.ConeGeometry(R0,H,3,6,true,i*2*Math.PI/n,2*Math.PI/n);const q=g.attributes.position;for(let k=0;k<q.count;k++){const t=.5-q.getY(k)/H;q.setY(k,H*.5-H*Math.pow(Math.max(0,t),1.7))}g.computeVertexNormals();add(g,cor(i%2?c1:c2,{side:2,roughness:.6}),0,2.75,0)}
 tubo([0,0,0],[0,3.25,0],.045,creme);add(new T.SphereGeometry(.09,16,12),yel,0,3.27,0);
 for(let i=0;i<n;i++){const a=(i+.5)*2*Math.PI/n,sh=new T.Shape();sh.moveTo(-.3,0);sh.lineTo(.3,0);sh.quadraticCurveTo(.26,-.24,0,-.26);sh.quadraticCurveTo(-.26,-.24,-.3,0);add(new T.ShapeGeometry(sh),cor(i%2?c1:c2,{side:2}),Math.sin(a)*1.52,2.33,Math.cos(a)*1.52,o=>o.rotation.y=a)}};
const cadeira=(x,z,ry,c)=>grupo(x,0,z,ry,()=>{for(const s of[-.26,.26]){tubo([s,.02,.5],[s,.45,-.05],.022,creme);tubo([s,.02,-.35],[s,.4,.35],.022,creme);tubo([s,.3,.1],[s,1.0,-.45],.022,creme)}box(.52,.04,.62,cor(c),0,.34,.15,.01).rotation.x=-.12;box(.52,.75,.04,cor(c),0,.68,-.26,.01).rotation.x=-.62},G);
const listras=(cs,w=256,h=256,n=8)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');for(let i=0;i<n;i++){x.fillStyle=cs[i%cs.length];x.fillRect(0,i*h/n,w,h/n+1)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const luzes=()=>{const sol=new T.DirectionalLight(0xffc997,3.0);sol.position.set(-9,13,9);sol.castShadow=true;sol.shadow.mapSize.set(4096,4096);Object.assign(sol.shadow.camera,{left:-16,right:16,top:14,bottom:-14,near:1,far:60});sol.shadow.bias=-.0005;sol.shadow.normalBias=.03;sol.shadow.radius=5;sc.add(sol,new T.HemisphereLight(0xffe2cc,0x7a4a86,1.0))};
let gp0;
const tam=(x,y,z,R0,H,m,inc=0)=>{add(new T.CylinderGeometry(R0,R0,H,30),m,x,y,z,o=>o.rotation.x=inc);for(const s of[-1,1])add(new T.CylinderGeometry(R0*1.03,R0*1.03,.05,30),s>0?branco:chrome,x,y+s*H/2*Math.cos(inc),z+s*H/2*Math.sin(inc),o=>o.rotation.x=inc)};
let marca=()=>({});
 // público em miniatura
 const pele=[0x8d5a3b,0xb97a52,0x6b412b,0xe0a67c],roupa=[PAP,GEM,RIO,AME,CRE,NAV,0xff5f8f,0x35b8ae];
 const gente=(x,z,b,y=.28,giro=Math.PI)=>grupo(x,y,z,(rnd()-.5)*.9+giro,()=>{const p=cor(pele[Math.floor(rnd()*4)]),c=cor(roupa[Math.floor(rnd()*8)]),k=.86+rnd()*.22;for(const s of[-.075,.075])tubo([s,0,0],[s,.34*k,0],.05,p);add(new T.CapsuleGeometry(.145,.26*k,6,14),c,0,.52*k,0);add(new T.SphereGeometry(.125,18,14),p,0,.92*k,0);add(new T.SphereGeometry(.132,18,14,0,6.3,0,1.7),cor([0x20140f,0x3a2417,0x120d0c][Math.floor(rnd()*3)]),0,.94*k,-.012);for(const s of[-1,1])b>.3?tubo([s*.15,.66*k,0],[s*(.2+rnd()*.12),1.12*k,.05],.038,p):tubo([s*.15,.66*k,0],[s*.24,.38*k,.05],.038,p)});
if(V[0]=='g'){ // um guarda-sol por ritmo
 const C=[[0xd8326b,CRE],[0xf2811d,CRE],[0x0f7c86,CRE],[0x5b2a86,0xffc93c],[0x2f8f4e,0xffd23f]][+V[1]];
 const gs=grupo(0,.0,0,.12,()=>guarda(...C));gs.rotation.z=.1;
 add(new T.SphereGeometry(1.0,40,20,0,6.3,0,1.57),cor(0xf0cf95),0,-.06,0,o=>o.scale.set(1.9,.22,1.2));
 cadeira(-.85,.55,.35,C[0]);cadeira(.95,.6,-.3,C[1]);add(new T.SphereGeometry(.22,24,18),cor(PAP),.15,.32,1.0);
}else if(V=='b'){ // barco de festa
 const L0=13,B0=3.7,H0=1.9,g0=grupo(0,0,0,-.16,()=>{
  const cas=(dy,H,m,e=0)=>{const g=new T.BoxGeometry(L0+e,H,B0+e,60,6,10),q=g.attributes.position;for(let i=0;i<q.count;i++){const u=q.getX(i)/L0*2,Y=q.getY(i)+dy,v=Math.max(0,Y/H0);const pr=u>0?Math.pow(u,2.3):Math.pow(-u,7)*.35;q.setZ(i,q.getZ(i)*(1-pr*.94)*(.78+.22*v));q.setX(i,q.getX(i)*(u>0?(.86+.17*v):(.94+.06*v)));q.setY(i,Y+(u>0?Math.pow(u,3)*.75*v:0))}g.computeVertexNormals();return add(g,m,0,0,0)};
  cas(.95,1.9,coral);cas(.32,.62,navy,.05);cas(1.8,.2,creme,.12);cas(1.52,.1,yel,.08);
  cas(1.9,.05,mad[0],-.3);
  // convés
  for(let i=0;i<20;i++)box(.43,.06,B0*.9,mad[i%3],-6+i*.46,1.93,0,.01);
  const y1=1.95,y2=4.15,X0=-5.9,X1=3.4,zf=1.5;
  box(X1-X0-1.6,y2-y1,1.5,cor(0xffe2b8),(X0+X1)/2-.3,(y1+y2)/2,-.75,.05);
  for(let i=0;i<6;i++){const x=X0+1.25+i*1.33;add(new T.CircleGeometry(.36,36),luz(0xffd98a,1.25),x,3.15,.012);add(new T.TorusGeometry(.38,.05,10,40),mad[0],x,3.15,.02)}
  for(let i=0;i<=8;i++){const x=X0+.1+i*(X1-X0-.2)/8;tubo([x,y1,zf],[x,y2,zf],.055,creme)}
  // teto = pista de cima
  box(X1-X0+.5,.16,3.5,mad[0],(X0+X1)/2,y2+.06,0,.04);box(X1-X0+.56,.24,3.56,creme,(X0+X1)/2,y2-.07,0,.05);box(X1-X0+.58,.06,3.58,coral,(X0+X1)/2,y2-.02,0,.02);
  for(let i=0;i<24;i++){const s=(X1-X0+.4)/24,sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(s,0);sh.quadraticCurveTo(s*.95,-.3,s/2,-.32);sh.quadraticCurveTo(s*.05,-.3,0,0);add(new T.ShapeGeometry(sh),cor([PAP,CRE,GEM,CRE][i%4],{side:2}),X0-.2+i*s,y2-.18,1.8)}
  // gente embaixo
  for(let i=0;i<13;i++){const x=X0+.6+i*.69+(rnd()-.5)*.2;const p=gente(x,.55+rnd()*.7,rnd(),y1,0);p.scale.setScalar(1.28)}
  for(let i=0;i<4;i++){const p=gente(3.9+i*.42,.35-i*.08,.9,1.95+i*.09,.2);p.scale.setScalar(1.28)}
  // pista de cima
  const Y=y2+.14;for(const x of[-4.95,2.2]){for(let l=0;l<2;l++){box(1.1,1.1,.85,preto,x,Y+.55+l*1.13,-.3,.05);const y=Y+.5+l*1.13,z=.14;add(new T.TorusGeometry(.38,.04,10,36),anel,x,y,z);add(new T.CircleGeometry(.38,36),cone,x,y,z-.01);add(new T.SphereGeometry(.14,20,12),yel,x,y,z-.03,o=>o.scale.z=.5)}}
  const ty=Y+4.0;for(const x of[-5.75,3.1])for(const z of[-1.45,1.35])trelica([x,Y,z],[x,ty,z],.24);for(const z of[-1.45,1.35])trelica([-5.87,ty,z],[3.22,ty,z],.26);for(const x of[-5.75,3.1])trelica([x,ty,-1.45],[x,ty,1.35],.24,4);
  for(let i=0;i<18;i++){const s=.5,sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(s,0);sh.lineTo(s/2,-.4);add(new T.ShapeGeometry(sh),cor([PAP,GEM,RIO,CRE,AME][i%5],{side:2}),-5.85+i*s,ty-.12,1.52)}
  const cs=[GEM,0xff5f8f,0x35e0d6,0xffffff];for(let i=0;i<8;i++){const x=-5.1+i*1.08;add(new T.CylinderGeometry(.11,.17,.36,18),preto,x,ty-.36,1.35,o=>o.rotation.x=-.4);add(new T.SphereGeometry(.15,18,10,0,6.3,0,1.4),luz(cs[i%4],2.6),x,ty-.52,1.42,o=>{o.rotation.x=Math.PI-.4;o.scale.y=.5})}
  tam(-3.3,Y+.75,-.7,.44,.5,yel,Math.PI/2);dec(jfA,.55,.53,-3.3,Y+.75,-.42);tam(-3.62,Y+1.35,-.8,.21,.28,yel,.5);tam(-3.0,Y+1.35,-.8,.21,.28,yel,.5);tam(-2.55,Y+.7,-.7,.28,.5,yel);for(const x of[-4.05,-2.3]){tubo([x,Y,-1],[x,Y+1.8,-1],.018,chrome);add(new T.CylinderGeometry(.32,.35,.02,30),M(0xf0c04a,{metalness:1,roughness:.25}),x,Y+1.8,-1,o=>o.rotation.set(.4,0,.1))}
  // mastro, bandeira, cordão de luz
  tubo([5.1,2.2,0],[5.1,7.4,0],.05,creme);const fl=new T.PlaneGeometry(1.75,1.15,20,1),fq=fl.attributes.position;for(let i=0;i<fq.count;i++)fq.setZ(i,Math.sin((fq.getX(i)+.9)*3.2)*.1);fl.computeVertexNormals();add(fl,cor(CRE,{side:2}),6.0,6.75,0);dec(jfA,.86,.82,5.95,6.75,.12);
  const fio=(A,B,n,c)=>{let p=null;for(let i=0;i<=n;i++){const t=i/n,q=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-Math.sin(Math.PI*t)*c,A[2]+(B[2]-A[2])*t];if(p)tubo(p,q,.014,preto);if(i%n)add(new T.SphereGeometry(.075,14,10),luz(0xffdf8a,2.2),q[0],q[1]-.1,q[2]);p=q}};fio([3.2,ty,1.35],[5.1,7.4,0],8,.35);fio([5.1,7.2,0],[6.55,2.8,0],10,.3);
  // boias e nome no casco
  const boia=(x,z,ry)=>grupo(x,1.0,z,ry,()=>{for(let i=0;i<8;i++)add(new T.TorusGeometry(.33,.11,14,10,Math.PI/4),i%2?creme:yel,0,0,0,o=>o.rotation.z=i*Math.PI/4)});boia(-5.6,1.8,0);boia(1.7,2.0,.02);
  dec(logo,4.9,4.9/3.49,-1.8,.98,1.86,o=>o.rotation.x=.1);
 });
 const a0=G;grupo(0,0,0,-.16,()=>{const Y=4.29,z=1.68;for(let i=0;i<=12;i++)tubo([-6+i*.78,Y,z],[-6+i*.78,Y+.85,z],.035,creme);for(const y of[Y+.42,Y+.85])tubo([-6.05,y,z],[3.42,y,z],.042,creme);box(2.9,.78,.05,navy,-1.0,Y+.43,z+.06,.02);dec(logo,2.35,.673,-1.0,Y+.43,z+.095);
  tubo([-5.9,1.95,1.62],[-5.9,2.7,1.62],.03,creme);for(let i=1;i<=13;i++)tubo([-5.9+i*.7,1.95,1.62],[-5.9+i*.7,2.65,1.62],.028,creme);tubo([-5.9,2.65,1.62],[3.2,2.65,1.62],.035,creme)},frente);G=a0;
 marca=()=>{const pt=(x,y,z)=>{const q=new T.Vector3(x,y,z);g0.localToWorld(q);return pj(q.x,q.y,q.z)};return{pe:pt(-1,4.29,1.2),pe1:pt(-1,5.29,1.2),agua:pt(0,.45,1.8)}};
}else{
 // ilha: água, espuma e areia
 box(21,1.1,15,M(0x1597a0,{roughness:.12,clearcoat:1}),0,-.55,0,.3);box(21.02,.5,15.02,cor(0x0c5964),0,-1.15,0,.24);
 const praia=(d,al,m,y)=>{const s=new T.Shape();s.moveTo(-10.2+d*0,7.2);s.lineTo(10.2,7.2);s.lineTo(10.2,.9-d);s.bezierCurveTo(7.6,.2-d,6.2,-2.3-d,3.4,-2.2-d);s.bezierCurveTo(.4,-2.1-d,-1.2,-4.6-d,-4.6,-4.3-d);s.bezierCurveTo(-7,-4.1-d,-8.2,-5.9-d,-10.2,-5.7-d);s.closePath();const o=add(new T.ExtrudeGeometry(s,{depth:al,bevelEnabled:true,bevelThickness:.1,bevelSize:.16,bevelSegments:5,curveSegments:40}),m,0,y,0);o.rotation.x=-Math.PI/2;return o};
 praia(.62,.0,cor(0xffffff,{roughness:.3,transparent:true,opacity:.75}),-.07);praia(.28,.02,cor(0xd9a878),.0);praia(0,.16,cor(0xf4d8a0),.02);
 for(let i=0;i<9;i++){const x=-7+i*1.95+rnd(),z=5.2+(i%3)*.75;const s=new T.Shape();s.moveTo(-.6,0);s.quadraticCurveTo(0,.12,.6,0);s.quadraticCurveTo(0,.05,-.6,0);if(z>4.6)add(new T.ShapeGeometry(s),cor(0xc9f3ef,{side:2}),x,.03,z,o=>o.rotation.x=-Math.PI/2)}
 const Y0=.28;
 // palco
 const an=9*r;const h=3.35,w=h*Math.cos(K)*16/9/Math.cos(an),px=1.15,W0=11.4,pz=-3.1;
 const S=[-1.3,Y0,pz];
 const palco=g=>{};
 const gp=grupo(...S,-an,()=>{
  for(let i=0;i<19;i++)box(W0/19-.02,.12,4.7,mad[i%3],-W0/2+(i+.5)*W0/19,.98,0,.02);
  box(W0-.1,.92,4.5,navy,0,.47,0,.03);
  box(W0+.06,.1,.1,yel,0,1.02,2.36,.02);for(const x of[-5,5.1])dec(jf,.72,.696,x,.5,2.28);
  // telão
  const zc=-1.5,yc=1.04+.55+h/2;box(w+.3,h+.3,.2,preto,px,yc,zc,.05);add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:0x05051c}),px,yc,zc+.12);for(const s of[-1,1])box(.16,.7,.16,preto,px+s*w*.4,1.3,zc,.02);
  gp0={w,h,px,yc,zc};
  // torres e luzes
  const ty=6.35;for(const X of[-5.35,5.35])for(const Z of[-1.9,1.6])trelica([X,1.04,Z],[X,ty,Z],.3);for(const Z of[-1.9,1.6])trelica([-5.5,ty,Z],[5.5,ty,Z],.34);for(const X of[-5.35,0,5.35])trelica([X,ty,-1.9],[X,ty,1.6],.3,4);
  const cs=[GEM,0xff5f8f,0x35e0d6,0xffffff];for(let i=0;i<9;i++){const x=-4.6+i*1.15;add(new T.CylinderGeometry(.13,.19,.42,18),preto,x,ty-.45,1.6,o=>o.rotation.x=-.5);add(new T.SphereGeometry(.165,18,10,0,6.3,0,1.4),luz(cs[i%4],2.6),x,ty-.62,1.7,o=>{o.rotation.x=Math.PI-.5;o.scale.y=.5})}
  for(let i=0;i<20;i++){const s=.54,sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(s,0);sh.lineTo(s/2,-.44);add(new T.ShapeGeometry(sh),cor([PAP,GEM,RIO,CRE,AME][i%5],{side:2}),-5.4+i*s,ty-.15,1.83)}
  // caixas
  const fal=(x,y,z,R0)=>{add(new T.TorusGeometry(R0,.04,10,36),anel,x,y,z);add(new T.CircleGeometry(R0,36),cone,x,y,z-.01);add(new T.SphereGeometry(R0*.36,20,12),navy,x,y,z-.03,o=>o.scale.z=.5)};
  for(const s of[-1,1])for(let l=0;l<3;l++){const x=s*4.55,y=1.04+.55+l*1.08;if(s<0&&0)continue;box(1.02,1.05,.8,preto,x,y,.55,.05);fal(x,y-.08,.97,.36);box(.7,.1,.02,anel,x,y+.4,.96,.01)}
  const b0=G;grupo(-2.15,0,0,0,()=>{
  // bateria e timbaus
  tam(-1.35,1.9,-.9,.46,.5,coral,Math.PI/2);dec(jfB,.58,.56,-1.35,1.9,-.62);tam(-1.7,2.5,-1,.22,.28,coral,.5);tam(-1.05,2.5,-1,.22,.28,coral,.5);tam(-.6,1.85,-.9,.29,.5,coral);for(const [x,y]of[[-2.2,2.9],[-.4,2.95]]){tubo([x,1.04,-1.2],[x,y,-1.2],.018,chrome);add(new T.CylinderGeometry(.34,.37,.02,30),M(0xf0c04a,{metalness:1,roughness:.25}),x,y,-1.2,o=>o.rotation.set(.4,0,.1))}
  },b0);
 });
 // frente do palco (camada na frente do Juarez): grade de bambu e retornos
 const a0=G;grupo(...S,-an,()=>{const z=2.2;for(let i=0;i<=11;i++)tubo([-5.5+i,1.04,z],[-5.5+i,1.86,z],.05,palha[i%3]);for(const y of[1.45,1.84])tubo([-5.6,y,z],[5.6,y,z],.055,palha[0]);
  box(3.3,.86,.05,creme,-1.95,1.5,z+.09,.02);dec(logoA,2.7,.773,-1.95,1.5,z+.125)},frente);G=a0;
 for(let l=0;l<4;l++)for(let i=0;i<13-l;i++){const x=-6.4+i*.82+(l%2)*.4+(rnd()-.5)*.35,z=.25+l*.62+(rnd()-.5)*.25+x*.05;if(z<2.0-(x+1)*-.0&&x<4)gente(x,z,rnd())}
 // guarda-sóis
 for(const [x,z,a,b,t]of[[-8.2,3.4,0xd8326b,CRE,.1],[-5.0,3.55,0x0f7c86,CRE,-.07],[7.6,-.6,0xf2811d,CRE,.08],[4.9,.5,0x5b2a86,0xffc93c,-.1]]){const g=grupo(x,Y0-.05,z,0,()=>{guarda(a,b)});g.rotation.z=t;g.scale.setScalar(.82);grupo(x,Y0,z,0,()=>{cadeira(-.55,.75,.3,a);cadeira(.55,.8,-.25,b)})}
 for(const [x,z,q]of[[-2.6,3.3,['#ff7a4d','#fff3dc']],[6.2,1.0,['#12125a','#ffd05a']]]){box(.8,.03,1.5,cor(0xffffff,{map:listras(q)}),x,Y0+.02,z,.01).rotation.y=.3}
 // palmeiras
 const palmeira=(x,z,H,cv)=>grupo(x,Y0,z,rnd()*6,()=>{let p=[0,0,0];const n=12;for(let i=1;i<=n;i++){const t=i/n,q=[cv*t*t,H*t,0];const o=tubo(p,q,.17-.07*t,mad[i%3]);p=q}
  for(let i=0;i<10;i++){const a=i*Math.PI*2/10+.2,L=2.1+rnd()*.5,g=new T.PlaneGeometry(.62,L,4,12);const q=g.attributes.position;for(let k=0;k<q.count;k++){const u=q.getY(k)/L+.5,xx=q.getX(k)*Math.sin(Math.PI*Math.min(1,u*.93+.07))*1.15;q.setXYZ(k,xx,Math.sin(u*2.1)*.62-u*u*1.35-Math.abs(xx)*.45,u*L*.94)}g.computeVertexNormals();add(g,folha[i%3],p[0],p[1],p[2],o=>o.rotation.y=a)}
  for(let i=0;i<3;i++)add(new T.SphereGeometry(.15,16,12),mad[1],p[0]+Math.cos(i*2.1)*.2,p[1]-.16,Math.sin(i*2.1)*.2)});
 palmeira(-9.1,-3.6,5.6,.9);palmeira(-8.4,-5.9,6.9,-.8);palmeira(9.2,-5.7,6.3,.7);palmeira(6.4,-6.2,5.0,-.5);palmeira(-9.4,.6,4.3,.6);
 // quiosque
 grupo(7.9,Y0,-3.6,-.35,()=>{for(const X of[-1.2,1.2])for(const Z of[-1,1])tubo([X,0,Z],[X,2.3,Z],.08,mad[0]);for(let l=0;l<4;l++)add(new T.ConeGeometry(2.15-l*.45,.75,26,1,true),palha[l%3].clone(),0,2.5+l*.33,0,o=>{o.material.side=2;o.material.flatShading=true});box(2.7,1.0,.35,coral,0,.5,1.05,.04);box(2.9,.09,.55,mad[2],0,1.05,1.05,.02);dec(jfB,.66,.64,0,.5,1.24);for(let i=0;i<4;i++)add(new T.SphereGeometry(.14,16,12),cor([0x4aa84e,0xffb02e,0xe8552d,0x4aa84e][i]),-.9+i*.3,1.22,1.05);for(const x of[.6,.9])add(new T.CylinderGeometry(.07,.05,.22,14),yel,x,1.2,1.1)});
 // cordão de luzes do palco ao quiosque
 for(const [A,B]of[[[4.2,6.4,-1.0],[7.3,3.9,-3.2]],[[-6.7,6.3,-2.2],[-9.0,4.6,.7]]]){let p=null;for(let i=0;i<=10;i++){const t=i/10,q=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-Math.sin(Math.PI*t)*.7,A[2]+(B[2]-A[2])*t];if(p)tubo(p,q,.015,preto);if(i%10)add(new T.SphereGeometry(.075,14,10),luz(0xffdf8a,2.2),q[0],q[1]-.1,q[2]);p=q}}
 // barco
 const casco=(L0,B0,H0,m)=>{const g=new T.BoxGeometry(L0,H0,B0,24,6,8),q=g.attributes.position;for(let i=0;i<q.count;i++){const u=q.getX(i)/L0*2,v=q.getY(i)/H0+.5;const af=1-Math.pow(Math.abs(u),2.6)*.93;q.setZ(i,q.getZ(i)*af*(.55+.45*v));q.setX(i,q.getX(i)*(.8+.2*v));q.setY(i,q.getY(i)+Math.pow(Math.abs(u),2.4)*.45*v)}g.computeVertexNormals();return add(g,m,0,H0/2-.12,0)};
 const barco=grupo(6.1,.02,4.75,.22,()=>{casco(4.8,1.6,.72,coral);casco(4.6,1.36,.74,mad[2]).position.y+=.03;for(const x of[-1.1,0,1.0])box(.35,.07,1.2,mad[0],x,.62,0,.02);for(const X of[-1.3,.9])for(const Z of[-.55,.55])tubo([X,.5,Z],[X,1.75,Z],.035,creme);box(2.7,.07,1.45,cor(0xffffff,{map:listras(['#ffd05a','#fffaf0'],256,256,8)}),-.2,1.8,0,.03);tubo([1.75,.6,0],[1.75,3.0,0],.03,creme);const b=box(1.05,.72,.025,creme,1.2,2.6,0,.01);dec(jfA,.6,.575,1.2,2.6,.03);dec(jfB,.44,.42,-.1,.33,.79,o=>o.rotation.x=.12)});barco.rotation.z=.02;
 grupo(-1.2,.02,5.9,-.25,()=>{casco(2.9,.75,.42,yel);casco(2.7,.6,.43,mad[1]).position.y+=.03;tubo([-.8,.4,.2],[.9,.55,-.1],.03,mad[0])});
 add(new T.SphereGeometry(.24,26,20),cor(0xffffff,{map:listras(['#ff7a4d','#fffaf0','#0f7c86','#ffd05a'],64,256,4)}),2.6,Y0+.22,1.9);
 marca=()=>{const g=gp0,pt=(x,y,z)=>{const q=new T.Vector3(x,y,z);gp.updateWorldMatrix(true,false);gp.localToWorld(q);return pj(q.x,q.y,q.z)};const a=g.px-g.w/2,b=g.px+g.w/2,t=g.yc+g.h/2,c=g.yc-g.h/2,z=g.zc+.12;return{tl:pt(a,t,z),tr:pt(b,t,z),bl:pt(a,c,z),pe:pt(-1.95,1.1,1.6),pe1:pt(-1.95,2.1,1.6)}};
}
luzes();
// ---- câmera ortográfica
const cam=new T.OrthographicCamera(-1,1,1,-1,.1,100);const dir=new T.Vector3(Math.sin(Y)*Math.cos(K),Math.sin(K),Math.cos(Y)*Math.cos(K));cam.position.copy(dir).multiplyScalar(40);cam.lookAt(0,0,0);cam.updateMatrixWorld();
const bb={x:[1e9,-1e9],y:[1e9,-1e9]},v=new T.Vector3();sc.updateMatrixWorld(true);
for(const g of[tudo,frente])g.traverse(o=>{if(!o.isMesh)return;const q=o.geometry.attributes.position;for(let i=0;i<q.count;i+=3){v.fromBufferAttribute(q,i).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse);bb.x[0]=Math.min(bb.x[0],v.x);bb.x[1]=Math.max(bb.x[1],v.x);bb.y[0]=Math.min(bb.y[0],v.y);bb.y[1]=Math.max(bb.y[1],v.y)}});
cam.left=bb.x[0]-.3;cam.right=bb.x[1]+.35;cam.bottom=bb.y[0]-.35;cam.top=bb.y[1]+.15;cam.updateProjectionMatrix();
const H=Math.round(W*(cam.top-cam.bottom)/(cam.right-cam.left));R.setPixelRatio(1);R.setSize(W,H);document.body.append(R.domElement);
const pj=(x,y,z)=>{v.set(x,y,z).project(cam);return[+((v.x+1)*50).toFixed(3),+((1-v.y)*50).toFixed(3)]};
window.dados={W,H,...marca()};
window.foto=q=>{tudo.visible=q!='f';frente.visible=q!='t';
 // no fundo, a grade da frente fica só na outra camada
 R.setClearColor(0,0);R.render(sc,cam);return R.domElement.toDataURL('image/png')};
window.pronto=1;
