/* The hero object: an airliner modelled in code, nose toward -Z, metres. */
export function buildPlane(THREE){
const mix=(a,b,t)=>a+(b-a)*t, scene={add(){}}, lamps=()=>new THREE.Group();
/* ---------- the airliner: lofted surfaces, metres, nose toward -Z ---------- */
const plane=new THREE.Group(); scene.add(plane);
const cast=m=>{m.castShadow=m.receiveShadow=true;return m;};
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function grid(nu,nv,fn){const pos=[],uv=[],ix=[];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){pos.push(...fn(i/nu,j/nv));uv.push(i/nu,j/nv);}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;ix.push(a,c,b,b,c,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(ix);g.computeVertexNormals();
  const n=g.attributes.normal;for(let j=0;j<=nv;j++){const a=j*(nu+1),b=a+nu,v=new THREE.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z);}
  return g;}
const LEN=37.6,R=1.98,Z0=-17.2;
function body(z){ // z metres from the nose -> [radius x, radius y, centre y]
  let r=1,cy=0;
  if(z<6.2){const t=z/6.2;r=Math.pow(1-Math.pow(1-t,2.05),.60);cy=-.52*Math.pow(1-t,2.1);}
  if(z>24.5){const t=(z-24.5)/(LEN-24.5);r=1-.90*Math.pow(t,1.65);cy=1.28*Math.pow(t,1.55);}
  return [R*r,R*1.03*r,cy];}
const NAVY='#1C2B4A',GOLD='#F2B45C';
const skin=canvasTex(4096,2048,(g,W,H)=>{ // x = along the body, y = around it, belly at both edges
  const X=m=>m/LEN*W, Y=f=>f*H;
  g.fillStyle='#f3f2ee';g.fillRect(0,0,W,H);
  g.fillStyle='#b9bec6';g.fillRect(0,0,W,Y(.135));g.fillRect(0,Y(.865),W,H);
  g.strokeStyle='rgba(60,70,90,.17)';g.lineWidth=1.5;
  for(let m=2.4;m<LEN;m+=2.35){g.beginPath();g.moveTo(X(m),0);g.lineTo(X(m),H);g.stroke();}
  for(const f of [.19,.36,.5,.64,.81]){g.beginPath();g.moveTo(0,Y(f));g.lineTo(W,Y(f));g.stroke();}
  // tail sweep of colour
  for(const s of [0,1]){const y=f=>Y(s?1-f:f);
    g.fillStyle=GOLD;g.beginPath();g.moveTo(X(25.6),y(0));g.quadraticCurveTo(X(28.2),y(.30),X(33.2),y(.5));g.lineTo(W,y(.5));g.lineTo(W,y(0));g.fill();
    g.fillStyle=NAVY;g.beginPath();g.moveTo(X(26.4),y(0));g.quadraticCurveTo(X(29),y(.29),X(34),y(.5));g.lineTo(W,y(.5));g.lineTo(W,y(0));g.fill();
    for(let m=6.4;m<28.6;m+=.533){if(Math.abs(m-15.6)<.3)continue; // cabin windows
      const cx=X(m),cy=y(.292),w=X(.25),h=Y(.030);g.fillStyle='#cfd2d6';g.beginPath();g.roundRect(cx-w/2-3,cy-h/2-3,w+6,h+6,13);g.fill();
      g.fillStyle='#141b2a';g.beginPath();g.roundRect(cx-w/2,cy-h/2,w,h,11);g.fill();}
    g.strokeStyle='rgba(40,50,70,.6)';g.lineWidth=2.5;
    for(const m of [5.0,29.6]){g.beginPath();g.roundRect(X(m)-X(.42),y(.245)-Y(.078),X(.84),Y(.156),14);g.stroke();}
    // flight deck glass
    g.fillStyle='#0c1220';const pane=q=>{g.beginPath();q.forEach((a,i)=>g[i?'lineTo':'moveTo'](X(a[0]),y(a[1])));g.closePath();g.fill();};
    pane([[1.72,.492],[2.42,.492],[2.62,.425],[1.93,.405]]);pane([[1.97,.398],[2.67,.418],[2.95,.352],[2.28,.338]]);pane([[2.36,.332],[3.02,.345],[3.42,.318],[2.80,.302]]);
  }});
const paint=o=>new THREE.MeshPhysicalMaterial({roughness:.34,metalness:0,clearcoat:.7,clearcoatRoughness:.12,side:THREE.DoubleSide,...o});
plane.add(cast(new THREE.Mesh(grid(72,170,(u,v)=>{const z=LEN*(v<.35?.35*Math.pow(v/.35,1.7):v),b=body(z),a=-Math.PI/2-u*Math.PI*2;return [Math.cos(a)*b[0],Math.sin(a)*b[1]+b[2],Z0+z];}),paint({map:null}))));
{ const f=plane.children[0],uv=f.geometry.attributes.uv,p=f.geometry.attributes.position;
  for(let i=0;i<uv.count;i++)uv.setXY(i,(p.getZ(i)-Z0)/LEN,1-uv.getX(i)); f.material.map=skin; }
// wing-body fairing
plane.add(cast(new THREE.Mesh(new THREE.SphereGeometry(1,40,24).scale(2.12,1.0,6.1).translate(0,-1.42,-.2),paint({color:0xb9bec6}))));

/* aerofoil loft. sections: [x,y,zLeadingEdge,chord,thickness,lean] */
function foil(sec,nv=10){
  const C=t=>{const s=t<.5?1-t*2:t*2-1, x=.5*(1-Math.cos(Math.PI*s)); const y=5*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x*x*x-.1036*x*x*x*x); return [x,(t<.5?1:-1)*y+.016*Math.sin(Math.PI*x)];};
  const n=(sec.length-1)*nv;
  return grid(44,n,(u,v)=>{const k=Math.min(v*(sec.length-1),sec.length-1.0001),i=Math.floor(k),t=k-i,s=sec[i].map((a,j)=>mix(a,sec[i+1][j],t)),[x,y]=C(u),h=y*s[4]*s[3];
    return [s[0]-Math.sin(s[5])*h,s[1]+Math.cos(s[5])*h,s[2]+x*s[3]];});}
const wingTex=canvasTex(1024,1024,(g,W,H)=>{g.fillStyle='#c3c7cd';g.fillRect(0,0,W,H);g.strokeStyle='rgba(50,60,80,.35)';g.lineWidth=2;
  for(const x of [.09,.16,.38,.62,.84,.91]){g.beginPath();g.moveTo(W*x,0);g.lineTo(W*x,H);g.stroke();}
  for(let y=.08;y<1;y+=.115){g.beginPath();g.moveTo(0,H*y);g.lineTo(W,H*y);g.stroke();}
  g.fillStyle='#dfe2e6';g.fillRect(W*.45,0,W*.1,H);});
const wingM=paint({map:wingTex,roughness:.42,clearcoat:.35}), navyM=paint({color:NAVY}), whiteM=paint({color:0xf3f2ee});
const sec=[[1.2,-1.12,-6.0,8.2,.145,.09],[6.2,-.68,-3.15,4.75,.125,.10],[11.5,-.12,-.35,3.05,.112,.11],[16.2,.42,2.1,1.72,.105,.14]];
const wl=[[16.2,.42,2.1,1.72,.105,.14],[16.75,.60,2.5,1.5,.10,.55],[17.1,1.0,2.95,1.28,.09,1.05],[17.35,1.75,3.55,.98,.085,1.27],[17.55,2.75,4.25,.55,.08,1.33]];
const mir=(s,k)=>s.map(a=>[a[0]*k,a[1],a[2],a[3],a[4],a[5]*k]);
const wings=new THREE.Group(); plane.add(wings);
for(const k of [1,-1]){
  wings.add(cast(new THREE.Mesh(foil(mir(sec,k),14),wingM)),cast(new THREE.Mesh(foil(mir(wl,k),8),navyM)));
  plane.add(cast(new THREE.Mesh(foil(mir([[.3,1.02,14.6,4.1,.10,.08],[6.1,1.62,18.35,1.5,.09,.10],[6.25,1.64,18.7,.9,.04,.1]],k)),whiteM)));
  for(const x of [3.9,8.6,12.2]){const y=-1.0+x*.085;const p=cast(new THREE.Mesh(new THREE.SphereGeometry(1,16,12).scale(.17,.25,1.55),wingM));p.position.set(k*x,y-.22,x*.42+.1);plane.add(p);} // flap track fairings
}
// fin, lofted upright then stood on the tail
{ const g=foil([[0,0,0,6.0,.10,0],[1.2,0,1.55,4.75,.10,0],[6.0,0,4.75,2.2,.095,0],[6.2,0,5.1,1.6,.05,0]],12); g.rotateZ(Math.PI/2); g.translate(0,1.72,12.9);
  const t=canvasTex(512,512,(c,W,H)=>{c.fillStyle=NAVY;c.fillRect(0,0,W,H);c.fillStyle=GOLD;c.beginPath();for(const [a,b] of [[0,1],[W,-1]]){c.moveTo(a,H*.62);c.lineTo(a+b*W*.5,H*.30);c.lineTo(a+b*W*.5,H*.20);c.lineTo(a,H*.50);c.closePath();}c.fill();});
  plane.add(cast(new THREE.Mesh(g,paint({map:t})))); }

/* engines */
const fans=[];
const fanTex=canvasTex(512,512,(g,W)=>{g.fillStyle='#0a0c12';g.fillRect(0,0,W,W);g.translate(W/2,W/2);
  for(let i=0;i<24;i++){g.rotate(Math.PI/12);const l=g.createLinearGradient(0,-16,0,30);l.addColorStop(0,'#8d95a3');l.addColorStop(1,'#1a1f2a');g.fillStyle=l;g.beginPath();g.moveTo(60,-6);g.quadraticCurveTo(160,-34,250,-14);g.lineTo(250,22);g.quadraticCurveTo(150,8,60,8);g.fill();}});
const spinTex=canvasTex(128,128,(g,W)=>{g.fillStyle='#20242e';g.fillRect(0,0,W,W);g.strokeStyle='#f2f2f2';g.lineWidth=9;g.beginPath();g.moveTo(20,128);g.quadraticCurveTo(60,70,100,20);g.stroke();});
const lathe=(pts,m)=>{const g=new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(p=>new THREE.Vector2(...p))).getPoints(48),64);g.rotateX(Math.PI/2);return cast(new THREE.Mesh(g,m));};
const metal=new THREE.MeshStandardMaterial({color:0xc9ccd2,metalness:1,roughness:.22,side:THREE.DoubleSide}), hot=new THREE.MeshStandardMaterial({color:0x6d6660,metalness:1,roughness:.42,side:THREE.DoubleSide}), black=new THREE.MeshStandardMaterial({color:0x11141b,roughness:.7,side:THREE.DoubleSide});
for(const k of [1,-1]){
  const e=new THREE.Group(); e.position.set(k*5.75,-2.02,-4.7); plane.add(e);
  e.add(lathe([[1.07,-1.72],[1.16,-1.62],[1.24,-1.2],[1.28,-.3],[1.24,.8],[1.08,1.9],[.98,2.35]],navyM));
  e.add(lathe([[1.13,-1.64],[1.10,-1.74],[1.04,-1.79],[.97,-1.75],[.93,-1.6]],metal));
  e.add(lathe([[.93,-1.62],[.90,-1.3],[.92,-.9]],black));
  e.add(lathe([[.80,1.6],[.74,2.6],[.56,3.35]],hot)); e.add(lathe([[.42,2.7],[.30,3.4],[.02,4.1]],hot));
  const back=new THREE.Mesh(new THREE.RingGeometry(.55,.99,48),black); back.position.z=2.25; e.add(back);
  const f=new THREE.Mesh(new THREE.CircleGeometry(.92,48),new THREE.MeshStandardMaterial({map:fanTex,metalness:.6,roughness:.4,side:THREE.DoubleSide})); f.rotation.y=Math.PI; f.position.z=-.95;
  const sp=lathe([[.01,-1.55],[.16,-1.38],[.30,-.96]],new THREE.MeshStandardMaterial({map:spinTex,roughness:.5,side:THREE.DoubleSide}));
  const rot=new THREE.Group();rot.add(f,sp);e.add(rot);fans.push(rot);
  const py=new THREE.Mesh(foil([[0,0,0,4.6,.075,0],[1.15,0,1.3,4.3,.075,0]]),whiteM);py.geometry.rotateZ(Math.PI/2);py.position.set(k*5.75,-1.02,-5.0);plane.add(cast(py));
}

/* landing gear */
const tyre=new THREE.MeshStandardMaterial({color:0x15161a,roughness:.9}), steel=new THREE.MeshStandardMaterial({color:0xb4b8be,metalness:.7,roughness:.35});
const gears=[];
function gear(x,y,z,len,r,w,axis){const g=new THREE.Group();g.position.set(x,y,z);
  const leg=cast(new THREE.Mesh(new THREE.CylinderGeometry(.10,.075,len,16),steel));leg.position.y=-len/2;g.add(leg);
  const drag=cast(new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,len*.9,10),steel));drag.position.set(0,-len*.38,.42);drag.rotation.x=.55;g.add(drag);
  for(const s of [-1,1]){const t=cast(new THREE.Mesh(new THREE.LatheGeometry([[r*.5,-w],[r*.88,-w],[r*.98,-w*.7],[r,-w*.2],[r,w*.2],[r*.98,w*.7],[r*.88,w],[r*.5,w]].map(p=>new THREE.Vector2(...p)),36).rotateZ(Math.PI/2),tyre));t.position.set(s*(w+.16),-len,0);g.add(t);
    const h=new THREE.Mesh(new THREE.CylinderGeometry(r*.52,r*.52,w*1.5,24).rotateZ(Math.PI/2),steel);h.position.copy(t.position);g.add(h);}
  g.userData=axis;plane.add(g);gears.push(g);}
const AX=3.72; // axle height sits the tyres on y=0
gear(0,-1.7,-12.2,1.62,.40,.12,['x',-1.5]); gear(3.75,-1.35,1.6,1.82,.55,.19,['z',-1.45]); gear(-3.75,-1.35,1.6,1.82,.55,.19,['z',1.45]);
const landing=lamps([[[1.9,-1.0,-6.1],[1,.95,.85],5],[[-1.9,-1.0,-6.1],[1,.95,.85],5],[[0,-2.6,-12.5],[1,.95,.85],3.2]],plane);
lamps([[[17.0,.9,2.8],[.15,1,.4],1.5],[[-17.0,.9,2.8],[1,.12,.08],1.5]],plane);
const strobe=lamps([[[17.5,2.7,4.8],[1,1,1],5],[[-17.5,2.7,4.8],[1,1,1],5]],plane), beacon=lamps([[[0,2.1,-1],[1,.1,.06],2.6],[[0,-2.5,0],[1,.1,.06],2.6]],plane);


return {plane,fans,gears,hull:plane.children[0],LEN,Z0,grid,canvasTex};
}
