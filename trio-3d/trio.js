import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const Q=new URLSearchParams(location.search),V=Q.get('v')||'a',W=+Q.get('w')||1200;
const P=V=='a'?{y:20,p:9,h:3.7,corpo:0xd90f57,saia:0x08083a,cab:0xd90f57,faixa:0xffc21a,det:0x10b9b1}:{y:36,p:13,h:3.7,corpo:0xffc21a,saia:0xd90f57,cab:0x0c0c66,faixa:0x10b9b1,det:0xd90f57};
const r=Math.PI/180,Y=P.y*r,K=P.p*r;
const sc=new T.Scene();
const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.02;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
sc.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.03).texture;sc.environmentIntensity=.55;
const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.38,metalness:.05,clearcoat:.7,clearcoatRoughness:.15,...o});
const paint=M(P.corpo),saia=M(P.saia),cabM=M(P.cab),yel=M(P.faixa),det=M(P.det),preto=M(0x15151c,{roughness:.7,clearcoat:0}),borr=M(0x1b1b20,{roughness:.9,clearcoat:0}),chrome=M(0xe9edf3,{metalness:1,roughness:.16}),alu=M(0xc3c8d2,{metalness:.9,roughness:.33}),vidro=M(0x11283c,{metalness:.35,roughness:.05}),branco=M(0xffffff),cone=M(0x23232b,{roughness:.6,clearcoat:.2}),anel=M(0x3b3b46,{roughness:.5});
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
// ---- medidas
const h=P.h,w=h*16/9*Math.cos(K)/Math.cos(Y),lado=2.86,L=w+2*lado,b0=1.3,b1=b0+h+.5,D=1.5,x0=-L/2,x1=L/2;
// corpo
box(L,b1-b0,2*D-.06,paint,0,(b0+b1)/2,-.03,.07);
box(L+.06,.75,2*D+.06,saia,0,.98,0,.06);
box(L+.1,.13,2*D+.12,yel,0,b0+.05,0,.05);box(L+.1,.17,2*D+.14,yel,0,b1,0,.05);
{const a=x0+4.65,b=x1-2.3;box(b-a,.04,.03,luz(0xfff3c4,1.6),(a+b)/2,.67,D+.05,.01)}
// telão: moldura
const yc=(b0+b1)/2;box(w+.24,h+.24,.12,preto,0,yc,D+.02,.05);
const tela=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:0x05051c}),0,yc,D+.09);
// caixas
const falante=(x,y,z,R0,dj)=>{add(new T.TorusGeometry(R0,.05,12,44),anel,x,y,z);
 const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push(new T.Vector2(R0*(.28+.72*t),-.2+.2*t*t))}
 add(new T.LatheGeometry(pts,40),cone,x,y,z,o=>{o.rotation.x=Math.PI/2;o.material=cone.clone();o.material.side=2});
 add(new T.TorusGeometry(R0*.9,.028,10,40),preto,x,y,z-.005);
 add(new T.SphereGeometry(R0*.34,24,14,0,6.3,0,1.57),M(P.saia==0x08083a?0x0b0b4a:P.saia),x,y,z-.17,o=>{o.rotation.x=Math.PI/2;o.scale.y=.55});
 if(dj)dec(jf,R0*.66,R0*.64,x,y,z+.02);
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;add(new T.CylinderGeometry(.017,.017,.02,8),chrome,x+Math.cos(a)*(R0+.0),y+Math.sin(a)*(R0+.0),z+.05,o=>o.rotation.x=Math.PI/2)}};
const cw=1.3,ch=(h+.24)/3;
for(const s of[-1,1])for(let c=0;c<2;c++)for(let l=0;l<3;l++){const x=s*(w/2+.2+cw/2+c*(cw+.03)),y=yc-(h+.24)/2+ch*(l+.5),z=D+.02;
 box(cw,ch-.03,.2,preto,x,y,z,.05);
 if(c==0||l==0){falante(x,y,z+.12,.5,c==0)}
 else{for(const k of[-1,1])falante(x+k*.31,y-.24,z+.12,.24,0);box(1.06,.36,.05,anel,x,y+.3,z+.1,.03);for(let i=0;i<3;i++)box(.3,.24,.03,cone,x-.34+i*.34,y+.3,z+.125,.02)}
 for(const a of[-1,1])for(const b of[-1,1])box(.13,.13,.04,chrome,x+a*(cw/2-.075),y+b*(ch/2-.09),z+.1,.015)}
// saia: logo e tampas
dec(V=='a'?logo:logoB,2.1,.6,.1,.985,D+.075);
for(let i=0;i<2;i++){const x=1.85+i*.92;box(.84,.4,.03,V=='a'?det:yel,x,.985,D+.03,.03);for(let k=0;k<4;k++)box(.6,.025,.02,preto,x,.86+k*.08,D+.055,.005)}
// frente do corpo, atrás da cabine
dec(jf,1.9,1.84,x1+.05,3.9,0,o=>o.rotation.y=Math.PI/2);
// ---- piso de cima e grade
const p=b1+.1;box(L-.1,.05,2*D-.1,preto,0,p,0,.01);
const grade=z=>{for(let i=0,n=14;i<=n;i++){const x=x0+.12+i*(L-.24)/n;tubo([x,p,z],[x,p+1.05,z],i%7?.022:.038,chrome)}for(const y of[.35,.7,1.05])tubo([x0+.12,p+y,z],[x1-.12,p+y,z],y>1?.042:.022,chrome)};
grade(-D+.1);for(const x of[x0+.12,x1-.12])for(const y of[.35,.7,1.05])tubo([x,p+y,-D+.1],[x,p+y,D-.1],y>1?.042:.022,chrome);
G=frente;grade(D-.08);
const bw=4.7,bx=x0+.5+bw/2;box(bw,1.0,.05,branco,bx,p+.55,D-.02,.02);box(bw,.07,.06,det,bx,p+1.04,D-.015,.02);box(bw,.07,.06,det,bx,p+.06,D-.015,.02);
dec(logoA,2.95,.845,bx,p+.55,D+.02);for(const s of[-1,1])dec(jfA,.66,.63,bx+s*1.92,p+.55,D+.02);
G=tudo;
// torres, treliça e refletores
const ty=p+4.15,tz=D-.3,tx=L/2-.35;
for(const X of[-tx,tx])for(const Z of[-tz,tz])trelica([X,p,Z],[X,ty,Z],.3);
for(const Z of[-tz,tz])trelica([-tx-.15,ty,Z],[tx+.15,ty,Z],.34);
for(const X of[-tx,-tx/3,tx/3,tx])trelica([X,ty,-tz],[X,ty,tz],.3,4);
const cores=[0xffc21a,0xff2f7d,0x19e0d6,0xffffff];
for(let i=0;i<11;i++){const x=-tx+.55+i*(2*tx-1.1)/10,c=cores[i%4];const g=add(new T.CylinderGeometry(.13,.19,.42,18),preto,x,ty-.43,tz,o=>o.rotation.set(-.55,0,0));tubo([x,ty-.17,tz],[x,ty-.4,tz],.02,preto);
 const l=add(new T.SphereGeometry(.165,18,10,0,6.3,0,1.4),luz(c,2.4),x,ty-.6,tz+.11,o=>o.rotation.set(Math.PI-.55,0,0));l.scale.y=.5}
// cobertura: lona recortada em bandeirolas
{const n=22,s=(2*tx+.6)/n;for(let i=0;i<n;i++){const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(s,0);sh.lineTo(s/2,-.42);const o=add(new T.ShapeGeometry(sh),new T.MeshStandardMaterial({color:[0xffc21a,0xd90f57,0x10b9b1,0xffffff][i%4],side:2,roughness:.7}),-tx-.3+i*s,ty-.16,-tz+.22);o.receiveShadow=false}}
// banda: bateria, timbaus, teclado, retornos
const tam=(x,y,z,R0,H,m,inc=0)=>{add(new T.CylinderGeometry(R0,R0,H,30),m,x,y,z,o=>o.rotation.x=inc);for(const s of[-1,1])add(new T.CylinderGeometry(R0*1.03,R0*1.03,.05,30),s>0?branco:chrome,x,y+s*H/2*Math.cos(inc),z+s*H/2*Math.sin(inc),o=>o.rotation.x=inc)};
const bt=-1.1,bz=-.55;box(2.5,.35,1.4,preto,bt,p+.18,bz);tam(bt,p+.95,bz+.25,.46,.5,det,Math.PI/2);dec(jfB,.6,.58,bt,p+.95,bz+.56);tam(bt-.4,p+1.5,bz,.23,.3,det,.5);tam(bt+.2,p+1.5,bz,.23,.3,det,.5);tam(bt+.8,p+.95,bz,.3,.5,det);tam(bt-.85,p+1.1,bz+.1,.26,.2,chrome);
for(const [x,y] of[[-1.05,1.95],[1,2.05],[-.65,2.3],[.5,2.35]]){tubo([bt+x,p+.3,bz-.1],[bt+x,p+y,bz-.1],.018,chrome);add(new T.CylinderGeometry(.33,.36,.02,30),M(0xf0c04a,{metalness:1,roughness:.25}),bt+x,p+y,bz-.1,o=>o.rotation.set(.35,0,x*.15))}
for(let i=0;i<3;i++){const x=x0+1.35+i*.62;add(new T.CylinderGeometry(.27,.17,1.05,26),[yel,det,branco][i],x,p+.95,.1);add(new T.CylinderGeometry(.285,.285,.06,26),chrome,x,p+1.48,.1);tubo([x,p,.1],[x,p+.5,.1],.03,chrome)}
{const x=x1-1.75;box(1.5,.12,.42,preto,x,p+1.12,-.3);box(1.4,.02,.2,branco,x,p+1.19,-.2,.005);for(const s of[-1,1])tubo([x+s*.5,p,-.3],[x-s*.5,p+1.08,-.3],.025,chrome)}
// ---- rodas
const pneu=[[.30,-.17],[.36,-.19],[.52,-.18],[.57,-.13],[.585,0],[.57,.13],[.52,.18],[.36,.19],[.30,.17]].map(a=>new T.Vector2(...a));
const roda=(x,z)=>{add(new T.LatheGeometry(pneu,48),borr,x,.585,z,o=>o.rotation.x=Math.PI/2);
 for(let i=0;i<40;i++){const a=i*Math.PI/20;box(.05,.03,.3,preto,x+Math.cos(a)*.575,.585+Math.sin(a)*.575,z,0).rotation.z=a+Math.PI/2}
 const aro=[[.31,.15],[.29,.17],[.27,.05],[.2,.0],[.14,.03],[.13,.13],[.09,.16],[0,.17]].map(a=>new T.Vector2(...a));add(new T.LatheGeometry(aro,40),chrome,x,.585,z,o=>{o.rotation.x=Math.PI/2;o.material=chrome.clone();o.material.side=2});
 for(let i=0;i<10;i++){const a=i*Math.PI/5;add(new T.CylinderGeometry(.018,.018,.08,8),alu,x+Math.cos(a)*.175,.585+Math.sin(a)*.175,z+.05,o=>o.rotation.x=Math.PI/2);add(new T.CylinderGeometry(.026,.026,.03,12),preto,x+Math.cos(a+.31)*.235,.585+Math.sin(a+.31)*.235,z+.035,o=>o.rotation.x=Math.PI/2)}};
const para=(x)=>{const s=new T.Shape();s.absarc(0,0,.78,0,Math.PI,false);s.absarc(0,0,.68,Math.PI,0,true);add(new T.ExtrudeGeometry(s,{depth:.5,bevelEnabled:false,curveSegments:30}),chrome,x,.585,D-.42)};
const eixos=[x0+1.15,x0+2.5,x0+3.85,x1-1.5];
for(const x of eixos){add(new T.CylinderGeometry(.66,.66,.12,40),preto,x,.62,D-.3,o=>{o.rotation.x=Math.PI/2;o.scale.set(1,1,1)});roda(x,D-.08);roda(x,-D+.2);para(x)}
// ---- cabine
const cx=x1+.3,cz=1.22;
{const s=new T.Shape();[[0,.72],[.72,.72],[.8,1.05],[1.0,1.28],[1.3,1.36],[1.6,1.28],[1.8,1.05],[1.88,.72],[2.42,.72],[2.52,1.1],[2.5,2.0],[2.2,3.62],[2.0,3.86],[0,3.95]].forEach((a,i)=>i?s.lineTo(...a):s.moveTo(...a));s.closePath();
 add(new T.ExtrudeGeometry(s,{depth:2*cz-.16,bevelEnabled:true,bevelThickness:.08,bevelSize:.07,bevelSegments:5}),cabM,cx,0,-cz+.08);
 const g=new T.Shape();[[.62,2.2],[2.22,2.2],[1.98,3.42],[.62,3.42]].forEach((a,i)=>i?g.lineTo(...a):g.moveTo(...a));g.closePath();
 add(new T.ExtrudeGeometry(g,{depth:.02,bevelEnabled:true,bevelThickness:.02,bevelSize:.05,bevelSegments:3}),preto,cx,0,cz-.01);
 add(new T.ExtrudeGeometry(g,{depth:.02,bevelEnabled:true,bevelThickness:.01,bevelSize:0}),vidro,cx,0,cz+.02);
 const lin=(a,b)=>tubo([cx+a[0],a[1],cz+.005],[cx+b[0],b[1],cz+.005],.012,preto);lin([.5,1.45],[.5,3.6]);lin([2.32,1.45],[2.32,2.2]);lin([.5,3.6],[2.02,3.6]);lin([.5,1.45],[.95,1.45]);lin([1.7,1.45],[2.32,1.45]);lin([1.45,2.2],[1.45,3.42]);
 box(.26,.06,.06,chrome,cx+.75,1.98,cz+.04,.02);
 box(2.5,.13,.03,yel,cx+1.22,1.52,cz+.005,.01);
 dec(jf,.78,.754,cx+1.4,1.77,cz+.03);
 // para-brisa
 const inc=Math.atan2(.3,1.62);const pb=(m,W0,H0,o)=>add(new RoundedBoxGeometry(.05,H0,W0,3,.02),m,cx+2.42+o,2.86,0,q=>q.rotation.z=inc);pb(preto,2.2,1.4,.0);pb(vidro,2.06,1.26,.025);
 for(const k of[-.5,.4])tubo([cx+2.56,2.27,k],[cx+2.43,2.85,k+.45],.016,preto);
 box(.5,.07,2.3,det,cx+2.32,3.72,0,.03).rotation.z=-.25;
 // defletor de teto e buzinas
 const d=new T.Shape();d.moveTo(0,0);d.lineTo(1.75,0);d.quadraticCurveTo(1.2,.75,0,.95);d.closePath();add(new T.ExtrudeGeometry(d,{depth:2.0,bevelEnabled:true,bevelThickness:.06,bevelSize:.05,bevelSegments:4}),cabM,cx+.05,3.98,-1.0);
 for(let i=0;i<5;i++)add(new T.SphereGeometry(.055,14,10),luz(0xffb020,1.8),cx+1.98,4.0,-.9+i*.45);
 for(const k of[-.35,.35]){tubo([cx+.9,4.62,k+.62],[cx+1.75,4.5,k+.62],.035,chrome);add(new T.ConeGeometry(.1,.2,20,1,true),chrome,cx+1.8,4.49,k+.62,o=>{o.rotation.z=Math.PI/2+.14;o.material=chrome.clone();o.material.side=2})}
 // grade, faróis, para-choque
 box(.08,.72,1.5,preto,cx+2.6,1.78,0,.03);for(let i=0;i<5;i++)box(.05,.045,1.42,chrome,cx+2.65,1.5+i*.14,0,.015);dec(jf,.5,.48,cx+2.7,1.8,0,o=>o.rotation.y=Math.PI/2);
 box(.36,.52,2.56,V=='a'?saia:det,cx+2.5,.86,0,.1);box(.05,.1,1.2,chrome,cx+2.69,.78,0,.02);
 for(const k of[-1,1]){box(.12,.3,.46,chrome,cx+2.58,1.26,k*.94,.06);for(const q of[-.1,.1])add(new T.SphereGeometry(.1,20,14),luz(0xfff6da,1.5),cx+2.63,1.26,k*.94+q,o=>o.scale.x=.4);add(new T.SphereGeometry(.07,16,10),luz(0xffd27a,1),cx+2.69,.95,k*.95,o=>o.scale.x=.4);
  tubo([cx+2.25,3.35,k*1.28],[cx+2.45,3.3,k*1.62],.025,preto);tubo([cx+2.4,2.35,k*1.28],[cx+2.48,2.4,k*1.62],.025,preto);box(.14,1.0,.3,cabM,cx+2.5,2.85,k*1.64,.05);box(.02,.86,.24,chrome,cx+2.42,2.85,k*1.64,.01)}
 for(const [y,q] of[[.92,.62],[.6,.66]])box(.62,.06,.22,alu,cx+.36,y-.1,cz+.02,.02);
 roda(cx+1.32,cz-.12);roda(cx+1.32,-cz+.12);
 // chassi, tanque, escapamento
 box(2.4,.22,1.0,preto,cx-.2,.8,0);tubo([cx-.02,1.0,-.9],[cx-.02,4.7,-.9],.075,chrome);}
// ---- chão e luz
const chao=new T.Mesh(new T.PlaneGeometry(60,40),new T.ShadowMaterial({opacity:.42}));chao.rotation.x=-Math.PI/2;chao.receiveShadow=true;sc.add(chao);
const sol=new T.DirectionalLight(0xfff2dc,2.5);sol.position.set(1.2,17,11);sol.castShadow=true;sol.shadow.mapSize.set(4096,4096);Object.assign(sol.shadow.camera,{left:-14,right:14,top:14,bottom:-10,near:1,far:50});sol.shadow.bias=-.0006;sol.shadow.normalBias=.025;sol.shadow.radius=4;sc.add(sol,new T.HemisphereLight(0xdff6ff,0x6b5a66,.65));
// ---- câmera ortográfica
const cam=new T.OrthographicCamera(-1,1,1,-1,.1,100);const dir=new T.Vector3(Math.sin(Y)*Math.cos(K),Math.sin(K),Math.cos(Y)*Math.cos(K));cam.position.copy(dir).multiplyScalar(40);cam.lookAt(0,0,0);cam.updateMatrixWorld();
const bb={x:[1e9,-1e9],y:[1e9,-1e9]},v=new T.Vector3();sc.updateMatrixWorld(true);
for(const g of[tudo,frente])g.traverse(o=>{if(!o.isMesh)return;const q=o.geometry.attributes.position;for(let i=0;i<q.count;i+=3){v.fromBufferAttribute(q,i).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse);bb.x[0]=Math.min(bb.x[0],v.x);bb.x[1]=Math.max(bb.x[1],v.x);bb.y[0]=Math.min(bb.y[0],v.y);bb.y[1]=Math.max(bb.y[1],v.y)}});
cam.left=bb.x[0]-.9;cam.right=bb.x[1]+.35;cam.bottom=bb.y[0]-.35;cam.top=bb.y[1]+.15;cam.updateProjectionMatrix();
const H=Math.round(W*(cam.top-cam.bottom)/(cam.right-cam.left));R.setPixelRatio(1);R.setSize(W,H);document.body.append(R.domElement);
const pj=(x,y,z)=>{v.set(x,y,z).project(cam);return[+((v.x+1)*50).toFixed(3),+((1-v.y)*50).toFixed(3)]};
window.dados={W,H,tl:pj(-w/2,yc+h/2,D+.09),tr:pj(w/2,yc+h/2,D+.09),bl:pj(-w/2,yc-h/2,D+.09),piso:pj(x1-3.6,p,.4),alto:pj(x1-3.6,p+1,.4),chao:pj(0,0,D)};
window.foto=q=>{tudo.visible=chao.visible=q!='f';frente.visible=q!='t';
 // no fundo, a grade da frente fica só na outra camada
 R.setClearColor(0,0);R.render(sc,cam);return R.domElement.toDataURL('image/png')};
window.pronto=1;
