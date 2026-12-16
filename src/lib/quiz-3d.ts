// Small dependency-free 3D mesh renderer. XYZ geometry, perspective projection,
// depth-sorted faces and directional lighting. No network or WebGL required.
export type ModelKind = 'portal' | 'shield' | 'book' | 'block' | 'orb' | 'chest';
export type ModelState = 'idle' | 'selected' | 'revealed' | 'correct' | 'wrong';
type V = [number, number, number];
type Face = { points: V[]; color: string };
type Transform = (v: V) => V;
const add = (a: V,b: V): V => [a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const sub = (a: V,b: V): V => [a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const cross = (a: V,b: V): V => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot = (a: V,b: V) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const norm = (v: V): V => {const n=Math.hypot(...v)||1;return [v[0]/n,v[1]/n,v[2]/n]};
const rx = (p: V,a: number): V => [p[0],p[1]*Math.cos(a)-p[2]*Math.sin(a),p[1]*Math.sin(a)+p[2]*Math.cos(a)];
const ry = (p: V,a: number): V => [p[0]*Math.cos(a)+p[2]*Math.sin(a),p[1],-p[0]*Math.sin(a)+p[2]*Math.cos(a)];
const identity: Transform = p=>p;
function box(f: Face[],c: V,s: V,color: string,t: Transform=identity){
  const [x,y,z]=s.map(n=>n/2);const v: V[]=[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]];
  for(const a of [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]]) f.push({points:a.map(i=>t(add(v[i],c))),color});
}
function prism(f: Face[],poly: [number,number][],depth: number,z: number,color: string,t: Transform=identity){
  const a=poly.map(([x,y]):V=>[x,y,z-depth/2]),b=poly.map(([x,y]):V=>[x,y,z+depth/2]);
  f.push({points:b.map(t),color},{points:[...a].reverse().map(t),color});
  for(let i=0;i<a.length;i++){const j=(i+1)%a.length;f.push({points:[a[i],a[j],b[j],b[i]].map(t),color});}
}
function sphere(f: Face[],center: V,r: number,color: string,t: Transform=identity){
 const n=18,m=12;
 function v(i:number,j:number):V {const a=i*Math.PI/m,b=j*2*Math.PI/n;return t(add(center,[r*Math.sin(a)*Math.cos(b),r*Math.cos(a),r*Math.sin(a)*Math.sin(b)]));}
 for(let i=0;i<m;i++)for(let j=0;j<n;j++)f.push({points:[v(i,j),v(i,j+1),v(i+1,j+1),v(i+1,j)],color});
}
function gem(f: Face[],c: V,r:number,color:string){const p:V[]=[[0,r*1.25,0],[r,0,0],[0,0,-r],[-r,0,0],[0,0,r],[0,-r*1.25,0]];for(let i=1;i<=4;i++){const j=i===4?1:i+1;f.push({points:[p[0],p[i],p[j]].map(v=>add(c,v)),color},{points:[p[5],p[j],p[i]].map(v=>add(c,v)),color});}}
const palette=['#7763df','#1689b2','#e6a23c','#21a88b'];
export function drawQuizModel(ctx: CanvasRenderingContext2D,kind:ModelKind,index:number,state:ModelState,progress:number,width:number,height:number){
 const f:Face[]=[];const a=palette[index%4];const good=state==='correct',bad=state==='wrong',sel=state==='selected',reveal=state==='revealed';
 const p=Math.min(1,Math.max(0,progress)),ease=1-Math.pow(1-p,3),wave=Math.sin(p*Math.PI);
 const color=good?'#36c592':bad?'#e16b72':a;
 ctx.clearRect(0,0,width,height);
 const shadow=ctx.createRadialGradient(width*.5,height*.81,0,width*.5,height*.81,width*.36);shadow.addColorStop(0,'#080f3550');shadow.addColorStop(1,'#080f3500');ctx.fillStyle=shadow;ctx.save();ctx.translate(0,height*.81);ctx.scale(1,.27);ctx.translate(0,-height*.81);ctx.fillRect(0,0,width,height);ctx.restore();
 // A bevel-like two-tier plinth is shared, but the actual game objects differ.
 box(f,[0,-.99,0],[2.3,.16,1.65],'#253b65');box(f,[0,-.87,0],[2.15,.12,1.5],color);
 const lift=(good||sel?wave*.19:0),shake=bad?Math.sin(p*Math.PI*6)*(1-p)*.17:0;
 const obj:Transform=v=>add(ry(v,shake),[0,lift,0]);
 if(kind==='portal'){
  box(f,[-.87,.03,0],[.22,1.65,.38],'#c8d5f1',obj);box(f,[.87,.03,0],[.22,1.65,.38],'#c8d5f1',obj);box(f,[0,.86,0],[1.96,.27,.45],color,obj);
  box(f,[0,-.72,0],[1.85,.13,.45],'#8ba0cf',obj);
  const door:Transform=v=>obj(add(ry(sub(v,[-.72,0,.13]),good?-1.42*ease:sel?-.14*ease:0),[-.72,0,.13]));
  box(f,[0,.02,.13],[1.42,1.44,.15],color,door);box(f,[0,.02,.22],[1.14,1.17,.045],'#b9b9fa',door);box(f,[0,.02,.25],[.99,1.02,.05],color,door);sphere(f,[.49,-.08,.32],.09,'#ffda78',door);
  if(good)gem(f,[.3,.04,.03],.34,'#ffe18b');
 }else if(kind==='shield'){
  const c=index===0?'#20b399':'#df677b';const outline:[number,number][]=[[-.83,-.05],[0,-.79],[.83,-.05],[.83,.73],[0,1.0],[-.83,.73]];
  prism(f,outline,.24,0,'#e9d6a5',obj);prism(f,outline.map(([x,y])=>[x*.83,y*.83]),.1,.16,good?color:c,obj);
  const bar=(x:number,y:number,l:number,angle:number)=>box(f,[0,0,0],[l,.15,.08],'#fff8e5',v=>obj([x+v[0]*Math.cos(angle)-v[1]*Math.sin(angle),y+v[0]*Math.sin(angle)+v[1]*Math.cos(angle),v[2]+.25]));
  if(index===0){bar(-.21,-.04,.42,-.77);bar(.16,.12,.82,.9);}else{bar(0,.1,1,.78);bar(0,.1,1,-.78);}
 }else if(kind==='book'){
  const opening=(reveal||sel||good||bad)?ease*1.55:0;
  box(f,[0,-.03,0],[1.34,1.65,.35],'#fff0cf',obj);box(f,[0,-.03,-.23],[1.5,1.76,.13],color,obj);box(f,[-.74,-.03,0],[.17,1.76,.49],color,obj);
  const cover:Transform=v=>obj(add(ry(sub(v,[-.72,0,.24]),-opening),[-.72,0,.24]));
  box(f,[0,-.03,.24],[1.5,1.76,.12],color,cover);box(f,[0,-.03,.32],[1.18,1.41,.045],'#e6c97e',cover);box(f,[0,-.03,.35],[1.07,1.30,.04],color,cover);gem(f,[0,.08,.42],.18,'#e9bd64');
  if(opening>.3)for(let i=0;i<5;i++)box(f,[.05,.43-i*.19,.2],[.85,.035,.025],'#a99478',obj);
 }else if(kind==='orb'){
  box(f,[0,-.69,0],[1.07,.19,1.07],'#9cb6df',obj);
  if(good){for(let j=0;j<8;j++){const ang=j*Math.PI/4;gem(f,[Math.cos(ang)*(.32+ease*.65),.1+Math.sin(ang)*(.3+ease*.58),.1],.12+(1-ease)*.11,j%2?'#8de9ff':'#b7f5df');}gem(f,[0,.05,0],.33,'#56e8bc');}
  else{sphere(f,[0,.08,0],.79,bad?'#e8808b':sel?'#69d7ea':'#70bde5',obj);sphere(f,[-.31,.43,.54],.14,'#e3faff',obj);sphere(f,[-.09,.57,.49],.065,'#ffffff',obj);}
 }else if(kind==='chest'){
  box(f,[0,-.37,0],[1.65,.75,1.02],'#a86337',obj);box(f,[0,-.6,0],[1.72,.13,1.08],'#704022',obj);
  for(const x of [-.56,.56])box(f,[x,-.35,.53],[.13,.76,.07],'#edbd58',obj);
  const lid:Transform=v=>obj(add(rx(sub(v,[0,.08,-.51]),good?-1.48*ease:0),[0,.08,-.51]));
  box(f,[0,.14,0],[1.76,.19,1.12],'#f0bb54',lid);box(f,[0,.35,0],[1.65,.32,1.02],'#c48246',lid);box(f,[0,.54,0],[1.5,.13,.86],'#d99a58',lid);
  for(const x of [-.56,.56])box(f,[x,.36,.54],[.14,.40,.07],'#f6c963',lid);
  box(f,[0,-.03,.56],[.31,.31,.09],'#ffdc7a',obj);box(f,[0,-.04,.62],[.08,.12,.03],'#6e4525',obj);
  if(good){gem(f,[0,.25+ease*.7,.12],.3,'#58e7bf');gem(f,[-.52,.25+ease*.43,.16],.16,'#86baff');gem(f,[.54,.33+ease*.48,.21],.17,'#ffdb69');}
 }else{
  box(f,[0,-.02,0],[1.6,1.55,1.03],color,obj);box(f,[0,-.02,.55],[1.35,1.3,.08],'#dbe7ff',obj);box(f,[0,-.02,.61],[1.19,1.14,.05],color,obj);
  for(const x of [-.38,.38])box(f,[x,.77,0],[.29,.12,.42],'#c8d5ff',obj);
 }
 const camera=(v:V):V=>rx(ry(v,-.52),.34);
 const project=(v:V):[number,number]=>{const scale=Math.min(width/3.7,height/3.1)*7/(7-v[2]);return [width*.5+v[0]*scale,height*.49-v[1]*scale]};
 const faces=f.map(face=>{const v=face.points.map(camera);return {v,color:face.color,z:v.reduce((s,p)=>s+p[2],0)/v.length};}).sort((a,b)=>a.z-b.z);
 for(const face of faces){const normal=norm(cross(sub(face.v[1],face.v[0]),sub(face.v[2],face.v[0])));const light=.54+.46*Math.max(0,dot(normal,norm([-.45,.7,1])));const hex=face.color.slice(1);const rgb=[0,2,4].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*light));ctx.beginPath();face.v.forEach((v,i)=>{const [x,y]=project(v);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});ctx.closePath();ctx.fillStyle=`rgb(${rgb.join(',')})`;ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.65;ctx.stroke();}
}
