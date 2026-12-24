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
  }});
const paint=o=>new THREE.MeshPhysicalMaterial({roughness:.34,metalness:0,clearcoat:.7,clearcoatRoughness:.12,side:THREE.DoubleSide,...o});
plane.add(cast(new THREE.Mesh(grid(72,170,(u,v)=>{const z=LEN*(v<.35?.35*Math.pow(v/.35,1.7):v),b=body(z),a=-Math.PI/2-u*Math.PI*2;return [Math.cos(a)*b[0],Math.sin(a)*b[1]+b[2],Z0+z];}),paint({map:null}))));
{ const f=plane.children[0],uv=f.geometry.attributes.uv,p=f.geometry.attributes.position;
  for(let i=0;i<uv.count;i++)uv.setXY(i,(p.getZ(i)-Z0)/LEN,1-uv.getX(i)); f.material.map=skin; }
/* the flight deck glass as real shapes, so it stays sharp however close we come */
{const gm=new THREE.MeshPhysicalMaterial({color:0x0d1838,roughness:.72,metalness:0,side:THREE.DoubleSide}),fm=paint({color:0x9aa3b2});
 const at=(m,f,s,o)=>{const b=body(m),a=-Math.PI/2-(s?1-f:f)*Math.PI*2;return [Math.cos(a)*(b[0]+o),Math.sin(a)*(b[1]+o)+b[2],Z0+m];};
 const QS=[[[1.72,.492],[2.42,.492],[2.62,.425],[1.93,.405]],[[1.97,.398],[2.67,.418],[2.95,.352],[2.28,.338]],[[2.36,.332],[3.02,.345],[3.42,.318],[2.80,.302]]];
 for(const s of [0,1])QS.forEach(q=>{const quad=(g,o,m)=>{const c=[0,1].map(j=>q.reduce((a,p)=>a+p[j],0)/4),Q=q.map(p=>[c[0]+(p[0]-c[0])*g,c[1]+(p[1]-c[1])*g]);
   const e=new THREE.Mesh(grid(18,18,(u,v)=>{ /* a square pressed into the pane, with soft corners */ let x=u*2-1,y=v*2-1;const n=6,l=Math.pow(Math.pow(Math.abs(x),n)+Math.pow(Math.abs(y),n),1/n)||1,k=Math.max(Math.abs(x),Math.abs(y))/l;x*=k;y*=k;const U=(x+1)/2,V=(y+1)/2;
    const m1=mix(mix(Q[0][0],Q[1][0],U),mix(Q[3][0],Q[2][0],U),V),f1=mix(mix(Q[0][1],Q[1][1],U),mix(Q[3][1],Q[2][1],U),V);return at(m1,f1,s,o);}),m);plane.add(e);return e;};
   quad(1.1,.012,fm);quad(1,.022,gm);});
 plane.userData.glass=at(2.9,.324,1,.02);}
// wing-body fairing
const fairing=cast(new THREE.Mesh(new THREE.SphereGeometry(1,40,24).scale(2.12,1.0,6.1).translate(0,-1.42,-.2),paint({color:0xb9bec6})));plane.add(fairing);

/* aerofoil loft. sections: [x,y,zLeadingEdge,chord,thickness,lean] */
function foil(sec,nv=10){
  const C=t=>{const s=t<.5?1-t*2:t*2-1, x=.5*(1-Math.cos(Math.PI*s)); const y=5*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x*x*x-.1036*x*x*x*x); return [x,(t<.5?1:-1)*y+.016*Math.sin(Math.PI*x)];};
  const n=(sec.length-1)*nv;
  return grid(44,n,(u,v)=>{const k=Math.min(v*(sec.length-1),sec.length-1.0001),i=Math.floor(k),t=k-i,s=sec[i].map((a,j)=>mix(a,sec[i+1][j],t)),[x,y]=C(u),h=y*s[4]*s[3];
    return [s[0]-Math.sin(s[5])*h,s[1]+Math.cos(s[5])*h,s[2]+x*s[3]];});}
const wingTex=canvasTex(2048,2048,(g,W,H)=>{g.scale(2,2);W/=2;H/=2;g.fillStyle='#c3c7cd';g.fillRect(0,0,W,H);g.strokeStyle='rgba(50,60,80,.35)';g.lineWidth=2;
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
  for(const [x,y,te] of [[3.9,-.88,1.88],[8.6,-.43,2.1],[12.2,-.04,2.87]]){const p=cast(new THREE.Mesh(new THREE.SphereGeometry(1,20,14).scale(.15,.2,1.3),wingM));p.position.set(k*x,y-.17,te-.55);plane.add(p);} // flap track fairings
}
// fin, lofted upright then stood on the tail
{ const g=foil([[0,0,0,6.0,.10,0],[1.2,0,1.55,4.75,.10,0],[6.0,0,4.75,2.2,.095,0],[6.2,0,5.1,1.6,.05,0]],12); g.rotateZ(Math.PI/2); g.translate(0,1.72,12.9);
  /* livery painted straight on the fin. at(): a point z metres back and h metres up, on side q, to its place in the texture, so the mark keeps its true shape on the tapered, curved surface */
  const at=(z,h,q,W,H)=>{const k=Math.max(0,(h-1.2)/4.8),le=h<1.2?1.55*h/1.2:mix(1.55,4.75,k),ch=h<1.2?mix(6,4.75,h/1.2):mix(4.75,2.2,k),x=Math.min(1,Math.max(0,(z-le)/ch)),w=Math.acos(1-2*x)/Math.PI,v=h<1.2?h/3.6:(1+k)/3;return [W*(q?(1+w)/2:(1-w)/2),H*(1-v)];};
  const MARK=[[[0,1],[1.6,1],[3.2,1],[4.8,1],[6.4,1],[8,1],[9.6,1],[11.2,1],[12.8,1],[14.4,1],[16,1],[17.6,1],[19.2,1],[20.8,1],[22.4,1],[24,1],[25.6,1],[27.2,1],[28.8,1],[30.4,1],[32,1],[33.6,1],[35.2,1],[36.8,1],[38.4,1],[40,1],[41.6,1],[43.2,1],[44.8,1],[46.4,1],[48,1],[49.6,1],[51.2,1],[52.8,1],[54.4,1],[56,1],[57.6,1],[59.2,1],[60.8,1],[62.4,1],[64,1],[65.6,1],[67.2,1],[68.8,1],[70.4,1],[72,1],[73.6,1],[75.2,1],[76.8,1],[78.4,1],[80,1],[81.6,1],[83.2,1],[84.8,1],[86.4,1],[88,1],[89.6,1],[91.2,1],[92.8,1],[94.4,1],[96,1],[97.6,1],[99.2,1],[100.8,1],[102.4,1],[104,1.1],[105.6,1.3],[107.1,1.6],[108.7,2],[110.2,2.4],[111.8,2.9],[113.2,3.5],[114.7,4.2],[116.1,4.9],[117.5,5.7],[118.8,6.6],[120.1,7.6],[121.3,8.6],[122.5,9.7],[123.6,10.8],[124.7,12],[125.7,13.3],[126.6,14.6],[127.5,15.9],[128.3,17.3],[129,18.7],[129.7,20.2],[130.2,21.7],[130.7,23.2],[131.1,24.7],[131.5,26.3],[131.7,27.9],[131.9,29.5],[132,31.1],[132,32.7],[131.9,34.3],[131.8,35.9],[131.5,37.5],[131.2,39],[130.8,40.6],[130.3,42.1],[129.8,43.6],[129.1,45.1],[128.4,46.5],[127.6,47.9],[126.8,49.2],[125.8,50.5],[124.9,51.8],[123.8,53],[122.7,54.1],[121.5,55.2],[120.3,56.3],[119,57.2],[117.7,58.1],[116.3,59],[114.9,59.7],[113.5,60.4],[112,61],[110.5,61.5],[108.9,62],[107.4,62.3],[105.8,62.6],[104.2,62.8],[102.6,63],[101,63],[99.4,63],[97.8,63],[96.2,63],[94.6,63],[93,63],[91.4,63],[89.8,63],[88.2,63],[86.6,63],[85,63],[83.4,63],[81.8,63],[80.2,63],[80,64.4],[80,66],[80,67.6],[80,69.2],[80,70.8],[80,72.4],[80,74],[80,75.6],[80,77.2],[80,78.8],[80,80.4],[80,82],[80,83.6],[80,85.2],[80,86.8],[80,88.4],[80,90],[80,91.6],[80,93.2],[80,94.8],[80,96.4],[80,98],[79.4,99],[77.8,99],[76.2,99],[74.6,99],[73,99],[71.4,99],[69.8,99],[68.2,99],[66.6,99],[65,99],[63.4,99],[61.8,99],[61,98.2],[61,96.6],[61,95],[61,93.4],[61,91.8],[61,90.2],[61,88.6],[61,87],[61,85.4],[61,83.8],[61,82.2],[61,80.6],[61,79],[61,77.4],[61,75.8],[61,74.2],[61,72.6],[61,71],[59.8,72],[58.5,72.9],[57.2,73.9],[56,74.9],[54.7,75.9],[53.5,76.9],[52.2,77.8],[50.9,78.8],[49.7,79.8],[48.4,80.8],[47.1,81.8],[45.9,82.8],[44.6,83.7],[43.4,84.7],[42.1,85.7],[40.8,86.7],[39.6,87.7],[38.3,88.7],[37,89.6],[35.8,90.6],[34.5,91.6],[33.3,92.6],[32,93.6],[30.7,94.5],[29.5,95.5],[28.2,96.5],[26.9,97.5],[25.7,98.5],[24.5,98.5],[23.3,97.4],[22.1,96.3],[20.9,95.3],[19.7,94.2],[18.6,93.1],[17.4,92],[16.2,90.9],[15,89.8],[13.8,88.8],[13.4,87.7],[14.6,86.7],[15.8,85.6],[17,84.6],[18.2,83.5],[19.4,82.5],[20.6,81.5],[21.9,80.4],[23.1,79.4],[24.3,78.3],[25.5,77.3],[26.7,76.2],[27.9,75.2],[29.1,74.2],[30.4,73.1],[31.6,72.1],[32.8,71],[34,70],[32.5,69.5],[31,69],[29.5,68.4],[28,67.8],[26.6,67.1],[25.2,66.3],[23.8,65.5],[22.5,64.5],[21.2,63.6],[20,62.5],[18.9,61.4],[17.8,60.2],[16.8,59],[15.8,57.7],[15,56.4],[14.2,55],[13.5,53.5],[12.9,52],[12.4,50.5],[11.9,49],[11.6,47.4],[11.3,45.8],[11.1,44.3],[11,42.7],[11,41.1],[11,39.5],[11,37.9],[11,36.3],[11,34.7],[11,33.1],[11,31.5],[11,29.9],[11,28.3],[11,26.7],[11,25.1],[11,23.5],[11,21.9],[11,20.3],[11,18.7],[11,17.1],[11,15.5],[9.9,15],[8.3,15],[6.7,15],[5.1,15],[3.5,15],[3.1,13.4],[2.7,11.9],[2.3,10.3],[1.9,8.8],[1.6,7.2],[1.2,5.7],[0.8,4.1],[0.4,2.6]],[[31,15],[31,16.6],[31,18.2],[31,19.8],[31,21.4],[31,23],[31,24.6],[31,26.2],[31,27.8],[31,29.3],[31,30.9],[31,32.5],[31,34.1],[31,35.7],[31,37.3],[31,38.9],[31,40.5],[31,42.1],[31.2,43.7],[31.6,45.2],[32.1,46.7],[32.8,48.2],[33.7,49.5],[34.6,50.8],[35.7,51.9],[37,53],[38.3,53.9],[39.7,54.6],[41.2,55.2],[42.7,55.6],[44.3,55.9],[45.9,56],[47.4,55.9],[49,55.7],[50.6,55.3],[52.1,54.7],[53.5,54],[54.8,53.1],[56,52.1],[57.2,51],[58.2,49.8],[59,48.4],[59.8,47],[60.3,45.5],[60.7,44],[60.9,42.4],[61,40.8],[61,39.2],[61,37.6],[61,36],[61,34.4],[61,32.8],[61,31.2],[61,29.6],[61,28],[61,26.4],[61,24.9],[61,23.3],[61,21.7],[61,20.1],[61,18.5],[61,16.9],[61,15.3],[59.7,15],[58.1,15],[56.5,15],[54.9,15],[53.3,15],[51.7,15],[50.1,15],[48.5,15],[46.9,15],[45.3,15],[43.8,15],[42.2,15],[40.6,15],[39,15],[37.4,15],[35.8,15],[34.2,15],[32.6,15]],[[80,15.5],[80,17.1],[80,18.7],[80,20.3],[80,21.9],[80,23.5],[80,25.1],[80,26.8],[80,28.4],[80,30],[80,31.6],[80,33.2],[80,34.8],[80,36.4],[80,38],[80,39.6],[80,41.2],[80,42.8],[80,44.4],[80,46],[80,47.6],[81.3,48],[82.9,48],[84.5,48],[86.1,48],[87.7,48],[89.3,48],[90.9,48],[92.5,48],[94.1,48],[95.7,48],[97.3,48],[98.9,48],[100.5,47.9],[102.1,47.6],[103.7,47.2],[105.2,46.6],[106.6,45.8],[107.9,45],[109.2,44],[110.4,42.9],[111.4,41.6],[112.3,40.3],[113.1,38.9],[113.7,37.4],[114.2,35.9],[114.5,34.3],[114.7,32.7],[114.7,31.1],[114.6,29.5],[114.3,27.9],[113.8,26.4],[113.2,24.9],[112.5,23.5],[111.6,22.1],[110.6,20.9],[109.5,19.8],[108.2,18.7],[106.9,17.8],[105.5,17.1],[104,16.5],[102.5,16],[100.9,15.7],[99.3,15.5],[97.7,15.5],[96.1,15.5],[94.5,15.5],[92.9,15.5],[91.3,15.5],[89.6,15.5],[88,15.5],[86.4,15.5],[84.8,15.5],[83.2,15.5],[81.6,15.5]]];
  const t=canvasTex(2048,2048,(c,W,H)=>{c.fillStyle=NAVY;c.fillRect(0,0,W,H);c.fillStyle=GOLD;c.beginPath();for(const [a,b] of [[0,1],[W,-1]]){c.moveTo(a,H*.62);c.lineTo(a+b*W*.5,H*.30);c.lineTo(a+b*W*.5,H*.20);c.lineTo(a,H*.50);c.closePath();}c.fill();
    c.strokeStyle='rgba(4,8,20,.5)';c.lineWidth=5;for(const q of [0,1]){c.beginPath();for(let h=.6;h<=5.9;h+=.1){const k=Math.max(0,(h-1.2)/4.8),z=(h<1.2?1.55*h/1.2:mix(1.55,4.75,k))+.70*(h<1.2?mix(6,4.75,h/1.2):mix(4.75,2.2,k));c.lineTo(...at(z,h,q,W,H));}c.stroke();}
    const HT=1.95,WD=HT*1.32,h0=.98,z0=3.0;c.fillStyle='#f3f2ee';for(const q of [0,1]){c.beginPath();for(const r of MARK){r.forEach(([x,y],i)=>{const f=x/132,z=q?z0+WD*(1-f):z0+WD*f;c[i?'lineTo':'moveTo'](...at(z,h0+HT*(1-y/100),q,W,H));});c.closePath();}c.fill('evenodd');}});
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


return {plane,fairing,fans,gears,hull:plane.children[0],LEN,Z0,grid,canvasTex};
}
