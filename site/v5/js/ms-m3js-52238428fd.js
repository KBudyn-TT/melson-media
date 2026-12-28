(function(){var run=function(){var go=function(){if(window.THREE&&window.M3){M3.start()}else setTimeout(go,120)};/* MELSON M3 · realtime 3D-scènes (three.js r160) · VOCELIX voor MELSON */
(function(){
if(window.M3)return;
var M3=window.M3={scenes:{},list:[]};
var T=function(){return window.THREE};
var RED=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- helpers ---------- */
var H=M3.h={};
H.clamp=function(x,a,b){return Math.max(a,Math.min(b,x))};
H.ease=function(x){x=H.clamp(x,0,1);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
H.out=function(x){x=H.clamp(x,0,1);return 1-Math.pow(1-x,3)};
H.back=function(x){x=H.clamp(x,0,1);var c=1.4,d=c+1;return 1+d*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
/* segment: waarde 0..1 tussen a en b binnen cyclus-tijd p */
H.seg=function(p,a,b){return H.clamp((p-a)/(b-a),0,1)};
H.k=function(p,a,b){return H.out(H.seg(p,a,b))};
H.drop=function(o,k,y0,dy){o.visible=k>.001;o.position.y=y0+(1-k)*(dy===undefined?1.2:dy)};
H.pop=function(o,k,s0){o.visible=k>.001;var s=(s0||1)*Math.max(.001,H.back(k));o.scale.set(s,s,s)};
H.fade=function(o,k){o.traverse(function(m){if(m.material){m.material.transparent=true;m.material.opacity=k*(m.material.userData.op||1);m.visible=k>.01}})};
/* cyclus: bouwen (0-a) houden, afbreken (b-1) */
H.cyc=function(p,a,b){return p<a?p/a:(p<b?1:1-H.seg(p,b,1))};
H.rnd=function(s){var x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
/* canvas-texturen */
var texCache={};
H.tex=function(key,w,h,draw,rx,ry){
  var TH=T();var k=key+'|'+w+'|'+h;
  if(!texCache[k]){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');draw(g,w,h);var t=new TH.CanvasTexture(c);t.colorSpace=TH.SRGBColorSpace;t.wrapS=t.wrapT=TH.RepeatWrapping;t.anisotropy=8;
   try{var id=g.getImageData(0,0,w,h).data,nc=document.createElement('canvas');nc.width=w;nc.height=h;var ng=nc.getContext('2d'),od=ng.createImageData(w,h),L=function(x,y){x=(x+w)%w;y=(y+h)%h;var i=(y*w+x)*4;return (id[i]*.3+id[i+1]*.59+id[i+2]*.11)/255},S=2.2;
    for(var y=0;y<h;y++)for(var x=0;x<w;x++){var dx=(L(x+1,y)-L(x-1,y))*S,dy=(L(x,y+1)-L(x,y-1))*S,nz=1/Math.sqrt(dx*dx+dy*dy+1),o=(y*w+x)*4;od.data[o]=(-dx*nz*.5+.5)*255;od.data[o+1]=(dy*nz*.5+.5)*255;od.data[o+2]=(nz*.5+.5)*255;od.data[o+3]=255}
    ng.putImageData(od,0,0);var nt=new TH.CanvasTexture(nc);nt.wrapS=nt.wrapT=TH.RepeatWrapping;nt.anisotropy=8;t.userData.nrm=nt}catch(e){}
   texCache[k]=t}
  var t=texCache[k].clone();t.needsUpdate=true;t.repeat.set(rx||1,ry||1);if(texCache[k].userData.nrm){var n=texCache[k].userData.nrm.clone();n.needsUpdate=true;n.repeat.set(rx||1,ry||1);t.userData.nrm=n}return t};
function noise(g,w,h,a,n){for(var i=0;i<(n||w*h/18);i++){var x=Math.random()*w,y=Math.random()*h,v=Math.random();g.fillStyle='rgba('+(v>.5?'255,255,255':'0,0,0')+','+(Math.random()*a)+')';g.fillRect(x,y,1+Math.random()*2,1+Math.random()*2)}}
H.noise=noise;
H.T={
 brick:function(col,mortar,rx,ry){return H.tex('brick'+col+mortar,512,512,function(g,w,h){g.fillStyle=mortar||'#CFC6B8';g.fillRect(0,0,w,h);var bw=w/4,bh=h/8,j=6;for(var r=0;r<8;r++)for(var c=-1;c<5;c++){var x=c*bw+(r%2?bw/2:0),y=r*bh;var base=col||'#A4573A';g.fillStyle=base;g.fillRect(x+j/2,y+j/2,bw-j,bh-j);g.fillStyle='rgba(0,0,0,'+(Math.random()*.22)+')';g.fillRect(x+j/2,y+j/2,bw-j,bh-j);g.fillStyle='rgba(255,220,190,'+(Math.random()*.12)+')';g.fillRect(x+j/2,y+j/2,bw-j,(bh-j)*.35)}noise(g,w,h,.18)},rx||1.14,ry||1.92)},
 block:function(rx,ry){return H.tex('block',512,512,function(g,w,h){g.fillStyle='#BDB7AE';g.fillRect(0,0,w,h);var bw=w/2,bh=h/4;for(var r=0;r<4;r++)for(var c=-1;c<3;c++){var x=c*bw+(r%2?bw/2:0),y=r*bh;g.fillStyle='hsl(30,6%,'+(66+Math.random()*8)+'%)';g.fillRect(x+3,y+3,bw-6,bh-6)}noise(g,w,h,.25,9000)},rx||1,ry||1)},
 snel:function(rx,ry){return H.tex('snel',512,512,function(g,w,h){g.fillStyle='#C9C2B7';g.fillRect(0,0,w,h);var bw=w/2,bh=h/4;for(var r=0;r<4;r++)for(var c=-1;c<3;c++){var x=c*bw+(r%2?bw/2:0),y=r*bh;g.fillStyle='hsl(16,'+(38+Math.random()*10)+'%,'+(52+Math.random()*7)+'%)';g.fillRect(x+3,y+3,bw-6,bh-6);g.strokeStyle='rgba(0,0,0,.16)';g.lineWidth=2;for(var k=1;k<6;k++){g.beginPath();g.moveTo(x+3+k*(bw-6)/6,y+8);g.lineTo(x+3+k*(bw-6)/6,y+bh-8);g.stroke()}}noise(g,w,h,.2,8000)},rx||1.67,ry||1.8)},
 wood:function(col,rx,ry,key){return H.tex('wood'+col+(key||''),512,512,function(g,w,h){g.fillStyle=col||'#B98A5A';g.fillRect(0,0,w,h);for(var i=0;i<140;i++){var y=Math.random()*h;g.strokeStyle='rgba(60,30,10,'+(Math.random()*.16)+')';g.lineWidth=.6+Math.random()*2.2;g.beginPath();g.moveTo(0,y);for(var x=0;x<=w;x+=32)g.lineTo(x,y+Math.sin(x*.02+i)*3);g.stroke()}noise(g,w,h,.08)},rx||1,ry||1)},
 planks:function(col,rx,ry){return H.tex('planks'+col,1024,1024,function(g,w,h){g.fillStyle=col||'#B98A5A';g.fillRect(0,0,w,h);var n=8,ph=h/n;for(var r=0;r<n;r++){var off=(r*0.37%1)*w;for(var k=-1;k<3;k++){var x=k*w/1.6+off;var L0=48;if(col&&col[0]==='#'){var cv=parseInt(col.slice(1),16),R=(cv>>16)/255,G=(cv>>8&255)/255,B=(cv&255)/255;L0=(Math.max(R,G,B)+Math.min(R,G,B))*50}var l=L0+Math.random()*10-4;g.fillStyle='hsl(28,'+(36+Math.random()*10)+'%,'+(l)+'%)';g.fillRect(x,r*ph,w/1.6-2,ph-2);for(var i=0;i<16;i++){var y=r*ph+Math.random()*ph;g.strokeStyle='rgba(70,40,15,'+(Math.random()*.15)+')';g.lineWidth=1+Math.random()*1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+w/1.6,y+Math.random()*4-2);g.stroke()}}}g.fillStyle='rgba(40,25,10,.5)';for(var r2=0;r2<n;r2++)g.fillRect(0,r2*ph+ph-2,w,2);noise(g,w,h,.06)},rx||.9,ry||.9)},
 tiles:function(col,grout,cols,rows,rx,ry,key){return H.tex('tiles'+col+grout+cols+rows+(key||''),512,512,function(g,w,h){g.fillStyle=grout||'#D9D5CE';g.fillRect(0,0,w,h);var tw=w/cols,th=h/rows,j=4;for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){g.fillStyle=col;g.fillRect(c*tw+j/2,r*th+j/2,tw-j,th-j);var gr=g.createLinearGradient(c*tw,r*th,c*tw+tw,r*th+th);gr.addColorStop(0,'rgba(255,255,255,.10)');gr.addColorStop(1,'rgba(0,0,0,'+(Math.random()*.08)+')');g.fillStyle=gr;g.fillRect(c*tw+j/2,r*th+j/2,tw-j,th-j)}noise(g,w,h,.05,3000)},rx||1,ry||1)},
 roof:function(col,rx,ry){return H.tex('roof'+col,512,512,function(g,w,h){g.fillStyle='#1d1f1f';g.fillRect(0,0,w,h);var rows=6,cols=5,tw=w/cols,th=h/rows;for(var r=0;r<rows;r++)for(var c=-1;c<=cols;c++){var x=c*tw+(r%2?tw/2:0),y=r*th;var gr=g.createLinearGradient(0,y,0,y+th);var l=18+Math.random()*7;gr.addColorStop(0,'hsl(200,4%,'+(l+8)+'%)');gr.addColorStop(1,'hsl(200,4%,'+l+'%)');g.fillStyle=col?col:gr;g.fillRect(x+2,y+2,tw-4,th-3)}noise(g,w,h,.12)},rx||.67,ry||.5)},
 concrete:function(rx,ry,key,base){return H.tex('conc'+(key||'')+(base||''),512,512,function(g,w,h){g.fillStyle=base||'#A9A6A0';g.fillRect(0,0,w,h);noise(g,w,h,.18,26000);for(var i=0;i<40;i++){g.fillStyle='rgba(0,0,0,'+Math.random()*.05+')';g.beginPath();g.arc(Math.random()*w,Math.random()*h,10+Math.random()*50,0,7);g.fill()}},rx||.5,ry||.5)},
 pir:function(rx,ry){return H.tex('pir',512,512,function(g,w,h){var gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#D8DCDF');gr.addColorStop(.5,'#F4F6F7');gr.addColorStop(1,'#C9CED2');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(30,90,160,.55)';g.font='600 18px sans-serif';for(var y=40;y<h;y+=90)for(var x=(y/90%2)*60;x<w;x+=150)g.fillText('PIR · λ0,022',x,y);noise(g,w,h,.05)},rx||.8,ry||.8)},
 wool:function(rx,ry){return H.tex('wool',256,256,function(g,w,h){g.fillStyle='#E7C66B';g.fillRect(0,0,w,h);for(var i=0;i<2600;i++){g.strokeStyle='rgba('+(Math.random()>.5?'255,240,190':'150,110,30')+','+Math.random()*.35+')';g.lineWidth=1;g.beginPath();var x=Math.random()*w,y=Math.random()*h;g.moveTo(x,y);g.quadraticCurveTo(x+Math.random()*12-6,y+Math.random()*12-6,x+Math.random()*16-8,y+Math.random()*16-8);g.stroke()}},rx||1,ry||1)},
 render:function(col,rx,ry){return H.tex('render'+col,256,256,function(g,w,h){g.fillStyle=col;g.fillRect(0,0,w,h);noise(g,w,h,.12,9000)},rx||1,ry||1)},
 grass:function(rx,ry){return H.tex('grass',256,256,function(g,w,h){g.fillStyle='#5E7A45';g.fillRect(0,0,w,h);for(var i=0;i<5000;i++){g.fillStyle='hsla('+(80+Math.random()*30)+',40%,'+(25+Math.random()*25)+'%,.6)';g.fillRect(Math.random()*w,Math.random()*h,1,2+Math.random()*3)}},rx||.5,ry||.5)},
 gravel:function(rx,ry){return H.tex('gravel',256,256,function(g,w,h){g.fillStyle='#8E8A82';g.fillRect(0,0,w,h);for(var i=0;i<1800;i++){g.fillStyle='hsl(35,'+(Math.random()*10)+'%,'+(40+Math.random()*35)+'%)';g.beginPath();g.arc(Math.random()*w,Math.random()*h,1+Math.random()*2.6,0,7);g.fill()}},rx||1,ry||1)},
 pavers:function(col,rx,ry){return H.tex('pav'+col,512,512,function(g,w,h){g.fillStyle='#6f6a62';g.fillRect(0,0,w,h);var n=8,s=w/n;for(var r=0;r<n;r++)for(var c=0;c<n;c++){var vert=(r+c)%2;g.fillStyle='hsl(30,'+(6+Math.random()*6)+'%,'+(46+Math.random()*12)+'%)';if(col)g.fillStyle=col;if(vert){g.fillRect(c*s+2,r*s+2,s/2-3,s-4);g.fillRect(c*s+s/2+1,r*s+2,s/2-3,s-4)}else{g.fillRect(c*s+2,r*s+2,s-4,s/2-3);g.fillRect(c*s+2,r*s+s/2+1,s-4,s/2-3)}}noise(g,w,h,.14)},rx||.6,ry||.6)},
};
/* materialen */
H.m=function(o){var TH=T();var p={color:o.c!==undefined?o.c:0xffffff,roughness:o.r!==undefined?o.r:.7,metalness:o.m||0};if(o.map){p.map=o.map;if(o.map.userData&&o.map.userData.nrm&&o.nrm!==false){p.normalMap=o.map.userData.nrm;p.normalScale=new TH.Vector2(o.ns||.8,o.ns||.8)}}if(o.op!==undefined){p.transparent=true;p.opacity=o.op}if(o.e){p.emissive=new TH.Color(o.e);p.emissiveIntensity=o.ei||1}if(o.side)p.side=TH.DoubleSide;var mt=o.phys?new TH.MeshPhysicalMaterial(Object.assign(p,o.phys)):new TH.MeshStandardMaterial(p);return mt};
H.glass=function(tint){var TH=T();return new TH.MeshPhysicalMaterial({color:tint||0xdfefff,roughness:.05,metalness:0,transmission:.92,thickness:.02,transparent:true,opacity:.35,ior:1.5,envMapIntensity:1.4})};
/* mesh-bouwers */
H.uvw=function(g,w,h,d){var uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(var f=0;f<6;f++)for(var k=0;k<4;k++){var i=f*4+k;uv.setXY(i,uv.getX(i)*dims[f][0],uv.getY(i)*dims[f][1])}uv.needsUpdate=true;return g};
H.box=function(w,h,d,mat,x,y,z,parent){var TH=T();var m=new TH.Mesh(H.uvw(new TH.BoxGeometry(w,h,d),w,h,d),mat);m.position.set(x||0,y||0,z||0);m.castShadow=m.receiveShadow=true;if(parent)parent.add(m);return m};
H.rbox=function(w,h,d,r,mat,x,y,z,parent){var TH=T();var s=new TH.Shape(),hw=w/2-r,hh=h/2-r;s.moveTo(-hw,-h/2);s.lineTo(hw,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-hh);s.lineTo(w/2,hh);s.quadraticCurveTo(w/2,h/2,hw,h/2);s.lineTo(-hw,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,hh);s.lineTo(-w/2,-hh);s.quadraticCurveTo(-w/2,-h/2,-hw,-h/2);var g=new TH.ExtrudeGeometry(s,{depth:d-r*2,bevelEnabled:true,bevelThickness:r,bevelSize:r*.6,bevelSegments:3,curveSegments:6});g.translate(0,0,-(d-r*2)/2);var m=new TH.Mesh(g,mat);m.position.set(x||0,y||0,z||0);m.castShadow=m.receiveShadow=true;if(parent)parent.add(m);return m};
H.cyl=function(r1,r2,h,mat,x,y,z,parent,seg){var TH=T();var m=new TH.Mesh(new TH.CylinderGeometry(r1,r2,h,seg||24),mat);m.position.set(x||0,y||0,z||0);m.castShadow=m.receiveShadow=true;if(parent)parent.add(m);return m};
H.tube=function(pts,r,mat,parent,seg){var TH=T();var c=new TH.CatmullRomCurve3(pts.map(function(p){return new TH.Vector3(p[0],p[1],p[2])}),false,'catmullrom',.1);var g=new TH.TubeGeometry(c,seg||Math.max(24,pts.length*12),r,10,false);var m=new TH.Mesh(g,mat);m.castShadow=true;if(parent)parent.add(m);m.userData.count=g.index?g.index.count:0;return m};
H.grp=function(parent){var g=new(T().Group)();if(parent)parent.add(g);return g};
/* label-overlay */
H.label=function(ctx,txt,pos,opt){var el=document.createElement('div');el.className='m3-lb'+(opt&&opt.cls?' '+opt.cls:'')+(pos?'':' m3-lb--fix');el.innerHTML=txt;ctx.lbw.appendChild(el);var L={el:el,pos:pos,obj:opt&&opt.obj,vis:0};ctx.labels.push(L);return L};
/* omgeving (afgeleid van RoomEnvironment, MIT) */
function envScene(){var TH=T();var s=new TH.Scene();var g=new TH.BoxGeometry();g.deleteAttribute('uv');var rm=new TH.MeshStandardMaterial({side:TH.BackSide,color:0xbfbfbf});var bm=new TH.MeshStandardMaterial({color:0x8a8a8a});var l=new TH.PointLight(0xffffff,900,28,2);l.position.set(.418,16.199,.3);s.add(l);var room=new TH.Mesh(g,rm);room.position.set(-.757,13.219,.717);room.scale.set(31.713,28.305,28.591);s.add(room);
 [[-10.906,2.009,1.846,-.195,2.328,7.905,4.651],[-5.607,-.754,-.758,.994,1.97,1.534,3.955],[6.167,.857,7.803,.561,3.927,6.285,3.687],[-2.017,.018,6.124,.333,2.002,4.566,2.064],[2.291,-.756,-2.621,-.286,1.546,1.552,1.496],[-2.193,-.369,-5.547,.516,3.875,3.487,2.986]].forEach(function(b){var m=new TH.Mesh(g,bm);m.position.set(b[0],b[1],b[2]);m.rotation.y=b[3];m.scale.set(b[4],b[5],b[6]);s.add(m)});
 function al(i,x,y,z,sx,sy,sz){var m=new TH.Mesh(g,new TH.MeshBasicMaterial({color:new TH.Color(1,.97,.92).multiplyScalar(i)}));m.position.set(x,y,z);m.scale.set(sx,sy,sz);s.add(m)}
 al(50,-16.116,14.37,8.208,.1,2.428,2.739);al(50,-16.109,18.021,-8.207,.1,2.425,2.751);al(17,14.904,12.198,-1.832,.15,4.265,6.331);al(43,-.462,8.89,14.52,4.38,5.441,.088);al(20,3.235,11.486,-12.541,2.5,2,.1);al(100,0,20,0,1,.1,1);return s}
var pmremTex=null;M3.env=envScene;M3.pm=function(r){if(!pmremTex){var pm=new (T().PMREMGenerator)(r);pmremTex=pm.fromScene(envScene(),.04).texture}return pmremTex};
var N=function(c,a){return a[{nl:0,fr:1,en:2}[c.lang()]]};
function phaseLabel(c,H,list){var lb=H.label(c,'',null);return function(i){var s=i>=0?'<b>'+('0'+(i+1)).slice(-2)+'</b>'+N(c,list[i]):'';if(lb._s!==s){lb.el.innerHTML=s;lb._s=s}lb.show=i>=0?1:0}}

M3.N=N;M3.phaseLabel=phaseLabel;
/* ---------- viewer ---------- */
function Viewer(el){this.el=el;this.name=el.getAttribute('data-scene');this.inited=false;this.vis=false;this.t0=0;this.step=null}
Viewer.prototype.init=function(){
 var TH=T(),el=this.el,self=this;if(!TH||!M3.scenes[this.name])return false;
 var r;try{r=new TH.WebGLRenderer({antialias:!matchMedia('(max-width:760px)').matches,alpha:true,powerPreference:'high-performance'})}catch(e){el.classList.add('m3-nogl');return false}
 r.setPixelRatio(Math.min(matchMedia('(max-width:760px)').matches?1.5:2,window.devicePixelRatio||1));r.outputColorSpace=TH.SRGBColorSpace;r.toneMapping=TH.ACESFilmicToneMapping;r.toneMappingExposure=+(el.getAttribute('data-exp')||1.05);r.shadowMap.enabled=true;r.shadowMap.type=TH.PCFSoftShadowMap;
 r.domElement.className='m3-gl';el.insertBefore(r.domElement,el.firstChild);
 var sc=new TH.Scene();
 if(!pmremTex){var pm=new TH.PMREMGenerator(r);pmremTex=pm.fromScene(envScene(),.04).texture}
 sc.environment=pmremTex;
 var cam=new TH.PerspectiveCamera(+(el.getAttribute('data-fov')||32),1,.05,200);
 var hemi=new TH.HemisphereLight(0xfff4e6,0x3a3a36,.55);sc.add(hemi);
 var sun=new TH.DirectionalLight(0xfff1dc,2.4);sun.position.set(6,10,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);var sh=sun.shadow.camera;sh.left=-8;sh.right=8;sh.top=8;sh.bottom=-8;sh.near=1;sh.far=40;sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;sun.shadow.radius=4;sc.add(sun);sc.add(sun.target);
 var ground=new TH.Mesh(new TH.PlaneGeometry(60,60),new TH.ShadowMaterial({opacity:.22}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;sc.add(ground);
 var lbw=document.createElement('div');lbw.className='m3-lbw';el.appendChild(lbw);
 var ctx={THREE:TH,scene:sc,camera:cam,renderer:r,sun:sun,hemi:hemi,ground:ground,el:el,labels:[],lbw:lbw,h:H,opt:el.dataset,lang:function(){var l=(document.documentElement.lang||'nl').slice(0,2);return l==='fr'||l==='en'?l:'nl'}};
 var def=M3.scenes[this.name](ctx)||{};
 this.r=r;this.sc=sc;this.cam=cam;this.ctx=ctx;this.def=def;
 this.target=new TH.Vector3().fromArray(def.target||[0,1,0]);this.dist=def.dist||8;this.az=def.az!==undefined?def.az:-.6;this.el0=def.el!==undefined?def.el:.42;this.azv=0;this.drag=null;this.autoAz=def.spin===undefined?.08:def.spin;this.cyc=def.cycle||10;this.ua=0;
 if(def.sun)sun.position.fromArray(def.sun);if(def.shadow!==undefined)ground.material.opacity=def.shadow;if(def.groundY!==undefined)ground.position.y=def.groundY;if(def.ground===false)ground.visible=false;
 /* interactie: slepen om te draaien */
 var pe=el;pe.style.touchAction='pan-y';
 pe.addEventListener('pointerdown',function(e){if(e.target.closest('a,button'))return;self.drag={x:e.clientX,y:e.clientY,az:self.az,el:self.el0,id:e.pointerId};self.ua=performance.now()});
 addEventListener('pointermove',function(e){if(!self.drag)return;var dx=e.clientX-self.drag.x,dy=e.clientY-self.drag.y;self.az=self.drag.az-dx*.008;if(e.pointerType!=='touch')self.el0=H.clamp(self.drag.el+dy*.004,.08,1.2);self.ua=performance.now()});
 addEventListener('pointerup',function(){self.drag=null});
 this.resize();var ro=window.ResizeObserver?new ResizeObserver(function(){self.resize()}):null;if(ro)ro.observe(el);else addEventListener('resize',function(){self.resize()});
 this.inited=true;el.classList.add('m3-on');return true};
Viewer.prototype.resize=function(){if(!this.r)return;var w=this.el.clientWidth,h=this.el.clientHeight||w*.66;this.r.setSize(w,h,false);this.cam.aspect=w/h;var f=this.def.fit?this.def.fit(w/h):1;this.fitK=f;this.cam.updateProjectionMatrix()};
Viewer.prototype.frame=function(now){
 if(!this.inited)return;var TH=T(),d=this.def,dt=Math.min(.05,(now-(this.last||now))/1000);this.last=now;
 if(!this.t0)this.t0=now;var t=(now-this.t0)/1000;
 if(!this.drag&&now-this.ua>2500&&!RED)this.az+=this.autoAz*dt*(d.spinDir||1);
 if(d.azRange){this.az=H.clamp(this.az,d.azRange[0],d.azRange[1]);if(this.az<=d.azRange[0]+.001||this.az>=d.azRange[1]-.001)d.spinDir=-(d.spinDir||1)*(this.az<=d.azRange[0]+.001?-1:1)}
 var dist=this.dist*(this.fitK||1)*(d.zoom||1);
 this.cam.position.set(this.target.x+Math.sin(this.az)*Math.cos(this.el0)*dist,this.target.y+Math.sin(this.el0)*dist,this.target.z+Math.cos(this.az)*Math.cos(this.el0)*dist);this.cam.lookAt(this.target);
 var p=RED?(d.still!==undefined?d.still:.62):((t%this.cyc)/this.cyc);if(this.step!==null&&d.stepTo){p=d.stepTo(this.step,t)}else if(d._step!=null)d._step=null;
 if(d.update)d.update(p,t,dt);
 this.r.render(this.sc,this.cam);
 /* labels */
 var w=this.el.clientWidth,h=this.el.clientHeight,v=new TH.Vector3();
 this.ctx.labels.forEach(function(L){var on=L.show!==undefined?L.show:1;if(!L.pos&&!L.obj){L.el.style.opacity=on;return}if(L.obj){L.obj.updateMatrixWorld();v.copy(L.pos||new TH.Vector3()).applyMatrix4(L.obj.matrixWorld)}else v.copy(L.pos);v.project(this.cam);var x=(v.x*.5+.5)*w,y=(-v.y*.5+.5)*h;L.el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';L.el.style.opacity=on;L.el.classList.toggle('m3-lb--off',on<.05)},this)};
/* ---------- bootstrap ---------- */
var vs=[];
function scan(){[].forEach.call(document.querySelectorAll('.m3[data-scene]:not([data-m3])'),function(el){el.setAttribute('data-m3','1');var v=new Viewer(el);el._m3=v;vs.push(v);if('IntersectionObserver' in window){new IntersectionObserver(function(e){v.vis=e[0].isIntersecting;if(v.vis&&!v.inited)v.init()},{rootMargin:'250px'}).observe(el)}else{v.vis=true;v.init()}})}
M3.scan=scan;
function loop(now){vs.forEach(function(v){if(v.vis&&v.inited&&!document.hidden)v.frame(now)});requestAnimationFrame(loop)}
function boot(){scan();requestAnimationFrame(loop)}
M3.start=function(){if(M3._s)return;M3._s=1;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()};
M3.go=function(el,step){if(el&&el._m3){el._m3.step=step}};
})();

/* scène: woning, van casco tot sleutel (cutaway) */
M3.scenes.house=function(c){
 var TH=c.THREE,H=c.h,root=H.grp(c.scene);
 var W=6,D=4.4,FH=1.45,t=.16,ROOF=1.7;
 var mBlock=H.m({map:H.T.block(),r:.95}),mConc=H.m({map:H.T.concrete(),r:.95}),mWhite=H.m({c:0xF1EDE6,r:.92}),mBrick=H.m({map:H.T.brick('#8E4A33','#C9BCAA'),r:.93}),
 mIns=H.m({map:H.T.wool(),r:1}),mRoof=H.m({map:H.T.roof(null),r:.8}),mFrame=H.m({c:0x2B2F31,r:.45,m:.4}),mGl=H.glass(),mOak=H.m({map:H.T.planks('#B98A5A'),r:.6}),
 mCable=H.m({c:0xE58A2C,r:.5}),mHot=H.m({c:0xC8553D,r:.4,m:.2}),mCold=H.m({c:0x3F7CC2,r:.4,m:.2}),mWood=H.m({map:H.T.wood('#C59A6A'),r:.7});
 var P={casco:[],tech:[],iso:[],shell:[],fin:[]};
 /* casco: vloerplaten + binnenmuren + achtergevel + zijgevels (voorgevel open = cutaway) */
 [0,FH].forEach(function(y,i){P.casco.push(H.box(W,t,D,mConc,0,y+t/2-.0,0,root))});
 P.casco.push(H.box(W,t,D,mConc,0,FH*2+t/2,0,root));
 [[W,2*FH,t,0,FH,-D/2+t/2],[t,2*FH,D,-W/2+t/2,FH,0],[t,2*FH,D,W/2-t/2,FH,0],[t,FH,D*.55,.4,FH/2+t,-D*.22],[t,FH,D*.6,-.9,FH*1.5+t,-D*.2],[W*.42,FH,t,1.7,FH/2+t,-.1]].forEach(function(b){P.casco.push(H.box(b[0],b[1],b[2],mBlock,b[3],b[4],b[5],root))});
 /* technieken */
 var tg=H.grp(root);P.tech.push(tg);
 [[[-2.8,.25,-2.0],[-2.8,1.2,-2.0],[-1.2,1.2,-2.0],[-1.2,2.6,-2.0],[1.5,2.6,-2.0]],[[2.8,.4,-1.5],[2.8,2.2,-1.5],[1.0,2.2,-1.5]],[[-2.8,2.0,1.2],[-2.8,2.0,-1.8],[.2,2.0,-2.05]]].forEach(function(pp){H.tube(pp,.035,mCable,tg)});
 H.tube([[.6,.3,-2.05],[.6,1.0,-2.05],[2.4,1.0,-2.05],[2.4,.3,-2.05]],.04,mHot,tg);H.tube([[.8,.3,-2.08],[.8,.85,-2.08],[2.2,.85,-2.08]],.04,mCold,tg);
 /* isolatie */
 P.iso.push(H.box(W+.02,2*FH,.12,mIns,0,FH+.1,-D/2-.06,root));P.iso.push(H.box(.12,2*FH,D,mIns,-W/2-.06,FH+.1,0,root));P.iso.push(H.box(.12,2*FH,D,mIns,W/2+.06,FH+.1,0,root));
 /* dak (achterste dakvlak + eindgevels) */
 var rg=H.grp(root);rg.position.y=2*FH+t;P.shell.push(rg);
 var sl=Math.hypot(D/2+.35,ROOF),ang=Math.atan2(ROOF,D/2+.35);
 var back=H.box(W+.5,.12,sl,mRoof,0,ROOF/2,-(D/2+.35)/2,rg);back.rotation.x=ang;
 var ins2=H.box(W-.1,.1,sl-.2,mIns,0,ROOF/2-.12,-(D/2+.35)/2+.05,rg);ins2.rotation.x=ang;
 [-1,1].forEach(function(s){var sh=new TH.Shape();sh.moveTo(-D/2,0);sh.lineTo(D/2,0);sh.lineTo(0,ROOF);sh.lineTo(-D/2,0);var g=new TH.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:false});var m=new TH.Mesh(g,mBrick);m.rotation.y=Math.PI/2;m.position.set(s*(W/2)-(s>0?.16:0)+(s>0?.16:0)-(s>0?0:.16)+(s>0?-.0:.0),0,0);m.position.x=s>0?W/2-.0:-W/2-.16;m.castShadow=m.receiveShadow=true;rg.add(m);m.position.x=s>0?W/2:-W/2-.16;m.rotation.y=Math.PI/2;m.position.z=0;m.position.x+=s>0?0:0;m.geometry.translate(0,0,0)});
 
 /* gevelsteen + ramen */
 var fg=H.grp(root);P.shell.push(fg);
 H.box(W+.26,2*FH+.1,.1,mBrick,0,FH+.1,-D/2-.17,fg);H.box(.1,2*FH+.1,D+.24,mBrick,-W/2-.17,FH+.1,0,fg);H.box(.1,2*FH+.1,D+.24,mBrick,W/2+.17,FH+.1,0,fg);
 [[-1.6,FH*.55,-1],[1.2,FH*.55,-1],[-1.6,FH*1.55,-1],[1.4,FH*1.55,-1]].forEach(function(w){var wg=H.grp(fg);wg.position.set(w[0],w[1]+.1,-D/2-.24);H.box(1.15,.95,.06,mFrame,0,0,0,wg);H.box(1.0,.82,.02,mGl,0,0,.03,wg);H.box(1.25,.05,.14,H.m({c:0x6B6E70,r:.5,m:.3}),0,-.5,.02,wg)});
 [[-W/2-.24,FH*.6,.6],[W/2+.24,FH*1.55,-.4]].forEach(function(w){var wg=H.grp(fg);wg.position.set(w[0],w[1]+.1,w[2]);wg.rotation.y=Math.PI/2;H.box(1.1,1.0,.06,mFrame,0,0,0,wg);H.box(.95,.86,.02,mGl,0,0,.03,wg)});
 /* afwerking */
 var ag=H.grp(root);P.fin.push(ag);
 H.box(W-.34,.03,D-.2,mOak,0,t+.015,.0,ag);H.box(W-.34,.03,D-.2,mOak,0,FH+t+.015,0,ag);
 H.box(W-.34,2*FH-.2,.02,mWhite,0,FH+.1,-D/2+t+.012,ag);
 /* meubels */
 var sofa=H.grp(ag);sofa.position.set(-1.7,t+.03,-.9);H.rbox(1.5,.32,.62,.06,H.m({c:0x7A8C83,r:.95}),0,.2,0,sofa);H.rbox(1.5,.3,.16,.06,H.m({c:0x7A8C83,r:.95}),0,.48,-.25,sofa);
 H.rbox(.7,.05,.45,.02,mWood,-1.7,t+.32,.1,ag);H.cyl(.03,.03,.26,mFrame,-1.7,t+.17,.1,ag,8);
 var kit=H.grp(ag);kit.position.set(1.6,t+.03,-1.6);H.box(2.2,.62,.6,H.m({c:0x2F3A35,r:.6}),0,.31,0,kit);H.box(2.25,.04,.64,H.m({c:0xE8E4DC,r:.3}),0,.64,0,kit);H.box(1.3,.62,.6,H.m({c:0x2F3A35,r:.6}),.2,.31,1.25,kit);H.box(1.35,.04,.64,H.m({c:0xE8E4DC,r:.3}),.2,.64,1.25,kit);
 var bed=H.grp(ag);bed.position.set(-1.9,FH+t+.03,-.9);H.rbox(1.3,.3,1.6,.05,H.m({c:0xEDE8DF,r:.95}),0,.15,0,bed);H.rbox(1.3,.5,.1,.04,mWood,0,.3,-.8,bed);
 var tub=H.grp(ag);tub.position.set(1.6,FH+t+.03,-1.5);H.rbox(1.4,.45,.7,.12,H.m({c:0xFBFBF8,r:.2}),0,.22,0,tub);H.box(2.2,1.2,.02,H.m({map:H.T.tiles('#DCD6CC','#B9B2A6',4,6),r:.3}),.1,.62,-.38,tub);
 /* trap */
 for(var s=0;s<8;s++)H.box(.8,.06,.28,mWood,.0,t+.1+s*FH/8,1.6-s*.26,ag);
 /* labels per fase */
 var LB=[['Afbraak & casco','Démolition & gros œuvre','Strip-out & shell'],['Technieken','Techniques','Services'],['Isolatie','Isolation','Insulation'],['Dak & gevel','Toit & façade','Roof & facade'],['Afwerking · sleutel op de deur','Finitions · clés en main','Finishing · turnkey']];
 var lb=H.label(c,'',null);
 var phases=[['casco',0,.12],['tech',.14,.26],['iso',.28,.38],['shell',.40,.54],['fin',.56,.7]];
 return {dist:12.5,target:[0,1.5,0],az:.35,el:.22,cycle:16,spin:.06,azRange:[-.2,1.1],shadow:.18,sun:[-5,11,8],
  fit:function(a){return a<1?Math.min(1.9,1/a*.95):1},
  update:function(p){var q=H.cyc(p,.72,.92),lg={nl:0,fr:1,en:2}[c.lang()],cur=-1;
   phases.forEach(function(ph,pi){var arr=P[ph[0]],k=H.k(q,ph[1],ph[2]);if(k>0)cur=pi;arr.forEach(function(o,j){var kk=H.k(q,ph[1]+j*.008,ph[2]+j*.008);if(ph[0]==='casco'||ph[0]==='shell'){H.drop(o,kk,o.userData.y0!==undefined?o.userData.y0:(o.userData.y0=o.position.y),1.4)}else if(ph[0]==='tech'){o.visible=kk>.01;o.scale.set(1,Math.max(.001,kk),1)}else{H.drop(o,kk,o.userData.y0!==undefined?o.userData.y0:(o.userData.y0=o.position.y),.8)}})});
   var s=cur>=0?'<b>'+('0'+(cur+1)).slice(-2)+'</b>'+LB[cur][lg]:'';if(lb._s!==s){lb.el.innerHTML=s;lb._s=s}lb.show=cur>=0&&q>.02?1:0}};
};

/* scènes: interieur */
(function(){var N=M3.N,PL=M3.phaseLabel;
function room(c,o){var H=c.h,g=H.grp(c.scene),W=o.w||4,D=o.d||3.2,HH=o.h||2.6;
 var fl=H.box(W,.08,D,o.floor||H.m({map:H.T.concrete(),r:.95}),0,-.04,0,g);
 var wb=H.box(W,HH,.12,o.wall||H.m({c:0xEDE9E2,r:.95}),0,HH/2,-D/2-.06,g);
 var wl=H.box(.12,HH,D,o.wall2||o.wall||H.m({c:0xEDE9E2,r:.95}),-W/2-.06,HH/2,0,g);
 return {g:g,W:W,D:D,HH:HH,fl:fl,wb:wb,wl:wl}}
M3.room=room;
var CAM={dist:8.4,target:[0,1.1,0],az:.62,el:.38,spin:.05,azRange:[.25,1.05],fit:function(a){return a<1?1.3/a*.8:1}};
function cam(o){return Object.assign({},CAM,o||{})}
M3.scenes.bath=function(c){
 var TH=c.THREE,H=c.h,R=room(c,{w:3.6,d:2.8,wall:H.m({c:0xE9E4DC,r:.95})}),g=R.g,W=R.W,D=R.D,HH=R.HH;
 var palettes=[['#E4DED4','#C9C2B6'],['#3B3F3E','#2A2D2C'],['#C7B9A5','#A99A86'],['#E9EBE8','#C8CCCA']];
 var mWT=H.m({map:H.T.tiles('#E4DED4','#C9C2B6',2,4,1.6,1.6),r:.25}),mFT=H.m({map:H.T.tiles('#8A857D','#6E6961',2,2,1.4,1.4),r:.55});
 var tw=[];for(var i=0;i<6;i++){tw.push(H.box(W,HH/6-.005,.02,mWT,0,(i+.5)*HH/6,-D/2+.012,g));tw.push(H.box(.02,HH/6-.005,D,mWT,-W/2+.012,(i+.5)*HH/6,0,g))}
 var ft=H.box(W,.02,D,mFT,0,.012,0,g);
 var gl=H.grp(g);gl.position.set(-W/2+1.1,0,-D/2+.9);H.box(.012,2.0,1.1,H.glass(0xe9f4ff),.55,1.02,0,gl);H.box(.03,.03,1.1,H.m({c:0x1E1F20,m:.8,r:.3}),.55,2.03,0,gl);
 var sh=H.grp(g);sh.position.set(-W/2+.5,0,-D/2+.08);H.cyl(.012,.012,1.9,H.m({c:0x1E1F20,m:.9,r:.25}),0,1.1,0,sh,10);H.cyl(.13,.13,.012,H.m({c:0x1E1F20,m:.9,r:.25}),0,2.08,.18,sh,28);H.box(.02,.02,.2,H.m({c:0x1E1F20,m:.9,r:.25}),0,2.08,.08,sh);
 var vt=H.grp(g);vt.position.set(.7,0,-D/2+.26);var mV=H.m({map:H.T.wood('#A57B52'),r:.55});H.rbox(1.2,.45,.48,.02,mV,0,.62,0,vt);H.rbox(1.24,.06,.5,.02,H.m({c:0xF3F1EC,r:.25}),0,.87,0,vt);var bowl=H.cyl(.2,.17,.12,H.m({c:0xFAFAF8,r:.15}),0,.96,0,vt,32);
 H.cyl(.012,.012,.25,H.m({c:0x1E1F20,m:.9,r:.25}),0,1.08,-.17,vt,10);var mir=H.rbox(.9,.8,.03,.04,H.m({c:0xC9D3D8,m:.55,r:.12}),0,1.65,-.23,vt);
 var rad=H.grp(g);rad.position.set(-W/2+.08,0,.5);for(var r=0;r<9;r++)H.box(.03,.03,.55,H.m({c:0x1E1F20,m:.6,r:.35}),0,.6+r*.11,0,rad);H.box(.03,1.0,.03,H.m({c:0x1E1F20,m:.6,r:.35}),0,1.05,-.28,rad);H.box(.03,1.0,.03,H.m({c:0x1E1F20,m:.6,r:.35}),0,1.05,.28,rad);
 var wc=H.grp(g);wc.position.set(1.65,0,-.2);wc.rotation.y=-Math.PI/2;H.rbox(.38,.36,.55,.12,H.m({c:0xFAFAF8,r:.15}),0,.42,.05,wc);
 var lamp=new TH.PointLight(0xfff0d6,0,6,2);lamp.position.set(0,2.3,0);g.add(lamp);
 var parts=[[ft],tw,[gl,sh],[vt,mir],[rad,wc]];
 var ph=PL(c,H,[['Vloertegels','Carrelage du sol','Floor tiles'],['Wandtegels tot aan het plafond','Faïence jusqu’au plafond','Wall tiles to the ceiling'],['Inloopdouche','Douche à l’italienne','Walk-in shower'],['Badmeubel & spiegel','Meuble & miroir','Vanity & mirror'],['Radiator & toilet','Radiateur & WC','Radiator & toilet']]);
 var win=[[0,.1],[.1,.34],[.35,.46],[.47,.58],[.59,.7]],pal=-1;
 return cam({cycle:16,update:function(p,t){var q=H.cyc(p,.78,.92),cur=-1,cyc=Math.floor(t/16)%palettes.length;
   if(cyc!==pal){pal=cyc;mWT.map=H.T.tiles(palettes[cyc][0],palettes[cyc][1],2,4,1.6,1.6);mWT.needsUpdate=true}
   parts.forEach(function(arr,pi){var a=win[pi][0],b=win[pi][1];arr.forEach(function(o,j){var s=a+(b-a)*.6*j/Math.max(1,arr.length-1),k=H.k(q,s,s+(b-a)*.4);if(o.userData.y0===undefined)o.userData.y0=o.position.y;if(pi===1){o.visible=k>.001;o.scale.set(1,Math.max(.001,k),1)}else H.drop(o,k,o.userData.y0,pi===0?.0:.8)});if(q>=a)cur=pi});
   ft.visible=H.k(q,0,.1)>.001;ft.scale.set(Math.max(.001,H.k(q,0,.1)),1,1);lamp.intensity=4*H.k(q,.7,.76);ph(q>.005?cur:-1)}});
};
M3.scenes.kitchen=function(c){
 var TH=c.THREE,H=c.h,R=room(c,{w:4.4,d:3.4,floor:H.m({map:H.T.planks('#B48A5C'),r:.6})}),g=R.g,W=R.W,D=R.D;
 var fronts=[0xF2F0EB,0xB98A5A,0x2D3134,0x8FA391],mF=H.m({c:fronts[0],r:.5}),mTop=H.m({c:0xE8E4DC,r:.25,m:.0}),mDark=H.m({c:0x1E2022,r:.4,m:.6});
 var P=[[],[],[],[],[]];
 for(var i=0;i<5;i++){var b=H.box(.6-.01,.85,.6,mF,-W/2+.35+i*.6,.43,-D/2+.32,g);P[0].push(b)}
 for(i=0;i<2;i++){P[0].push(H.box(.6-.01,2.3,.62,mF,W/2-.32-i*.6,1.15,-D/2+.33,g))}
 P[1].push(H.box(3.05,.04,.64,mTop,-W/2+1.52,.88,-D/2+.32,g));
 var isl=H.grp(g);isl.position.set(-.2,0,.4);H.box(2.0,.86,.9,mF,0,.43,0,isl);H.box(2.1,.05,1.0,mTop,0,.885,0,isl);P[2].push(isl);
 var hob=H.box(.6,.01,.5,H.m({c:0x111213,r:.15}),-W/2+1.2,.905,-D/2+.32,g);P[3].push(hob);var sink=H.box(.5,.01,.4,H.m({c:0xA8ADB0,m:.9,r:.25}),-.6,.912,.4,g);P[3].push(sink);
 var tap=H.tube([[-.6,.91,.15],[-.6,1.2,.15],[-.6,1.25,.25],[-.6,1.15,.32]],.012,mDark,g);P[3].push(tap);
 var oven=H.box(.56,.6,.02,mDark,W/2-.32,1.1,-D/2+.65,g);P[3].push(oven);
 for(i=0;i<3;i++){var pg=H.grp(g);pg.position.set(-.8+i*.6,2.6,.4);H.cyl(.004,.004,.7,mDark,0,-.35,0,pg,6);var sh=H.cyl(.08,.14,.16,H.m({c:0x1E2022,r:.4,m:.5}),0,-.75,0,pg,24);var bulb=new TH.Mesh(new TH.SphereGeometry(.05,12,8),H.m({c:0xffffff,e:0xffd9a0,ei:2}));bulb.position.y=-.82;pg.add(bulb);P[4].push(pg)}
 var lt=new TH.PointLight(0xffd9a0,0,5,2);lt.position.set(0,1.7,.4);g.add(lt);
 var ph=PL(c,H,[['Kasten op maat','Meubles sur mesure','Made-to-measure units'],['Werkblad','Plan de travail','Worktop'],['Kookeiland','Îlot central','Kitchen island'],['Toestellen & kraan','Électros & robinet','Appliances & tap'],['Verlichting','Éclairage','Lighting']]);
 var win=[[0,.22],[.23,.32],[.33,.44],[.45,.56],[.57,.66]],pal=-1;
 return cam({cycle:16,dist:8.6,target:[0,1.0,0],update:function(p,t){var q=H.cyc(p,.78,.92),cur=-1,cy=Math.floor(t/16)%fronts.length;if(cy!==pal){pal=cy;mF.color.setHex(fronts[cy])}
   P.forEach(function(arr,pi){var a=win[pi][0],b=win[pi][1];arr.forEach(function(o,j){var s=a+(b-a)*.6*j/Math.max(1,arr.length-1),k=H.k(q,s,s+(b-a)*.4);if(o.userData.y0===undefined)o.userData.y0=o.position.y;H.drop(o,k,o.userData.y0,pi===4?.6:1)});if(q>=a)cur=pi});lt.intensity=5*H.k(q,.62,.68);ph(q>.005?cur:-1)}});
};
M3.scenes.elec=function(c){
 var TH=c.THREE,H=c.h,g=H.grp(c.scene),W=4,HH=2.6;
 var wall=H.box(W,HH,.2,H.m({map:H.T.block(),r:.95}),0,HH/2,0,g);H.box(W+.4,.08,1.6,H.m({map:H.T.concrete(),r:.95}),0,-.04,.6,g);
 var mCh=H.m({c:0x55524D,r:1});var chases=[[[-1.4,2.45],[-1.4,1.2],[-1.4,.35]],[[-1.4,2.2],[.6,2.2],[.6,1.1]],[[.6,2.2],[1.5,2.2],[1.5,.35]]];
 var CH=[],TU=[],BX=[],SO=[];
 chases.forEach(function(ch){for(var i=0;i<ch.length-1;i++){var a=ch[i],b=ch[i+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]),hz=a[1]===b[1];var m=H.box(hz?len+.06:.06,hz?.06:len+.06,.012,mCh,(a[0]+b[0])/2,(a[1]+b[1])/2,.104,g);m.castShadow=false;CH.push(m)}
  TU.push(H.tube(ch.map(function(p){return [p[0],p[1],.11]}),.022,H.m({c:0xA9ADB1,r:.6}),g,80))});
 [[-1.4,1.2],[-1.4,.35],[.6,1.1],[1.5,.35]].forEach(function(p){BX.push(H.cyl(.045,.045,.05,H.m({c:0x2F6FB5,r:.5}),p[0],p[1],.1,g,20));BX[BX.length-1].rotation.x=Math.PI/2});
 var pl=H.box(W,HH,.02,H.m({c:0xF1EDE6,r:.92}),0,HH/2,.12,g);
 [[-1.4,1.2,1],[-1.4,.35,0],[.6,1.1,1],[1.5,.35,0]].forEach(function(p){var s=H.grp(g);s.position.set(p[0],p[1],.14);H.rbox(.09,.09,.02,.01,H.m({c:0xFBFBF9,r:.35}),0,0,0,s);if(p[2])H.box(.04,.025,.01,H.m({c:0xE6E6E3,r:.4}),0,0,.012,s);else{H.cyl(.008,.008,.01,H.m({c:0x333,r:.5}),-.015,0,.012,s,8).rotation.x=Math.PI/2;H.cyl(.008,.008,.01,H.m({c:0x333,r:.5}),.015,0,.012,s,8).rotation.x=Math.PI/2}SO.push(s)});
 var lampg=H.grp(g);lampg.position.set(.6,2.25,.5);H.cyl(.003,.003,.3,H.m({c:0x111}),0,0,0,lampg,6);var bulb=new TH.Mesh(new TH.SphereGeometry(.09,20,14),H.m({c:0xffffff,e:0xffd28a,ei:0}));bulb.position.y=-.2;lampg.add(bulb);var pt=new TH.PointLight(0xffd28a,0,5,2);pt.position.set(.6,1.9,.6);g.add(pt);
 var arei=H.label(c,'<b>✓</b>AREI',null,{});
 var ph=PL(c,H,[['Sleuven frezen','Saignées','Cutting chases'],['Buizen & dozen','Gaines & boîtiers','Conduits & boxes'],['Bedraden & pleisteren','Câbler & enduire','Wiring & plastering'],['Stopcontacten & licht','Prises & lumière','Sockets & light']]);
 return {dist:6.6,target:[0,1.25,0],az:.35,el:.12,cycle:13,spin:.04,azRange:[-.5,.7],fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p){var q=H.cyc(p,.78,.92);var k0=H.k(q,0,.18);CH.forEach(function(m){m.visible=k0>.001;m.scale.set(1,1,1);m.material.opacity=1});CH.forEach(function(m,i){var kk=H.k(q,i*.02,.12+i*.02);m.visible=kk>.001;m.scale.set(m.geometry.parameters.width>m.geometry.parameters.height?Math.max(.001,kk):1,m.geometry.parameters.width>m.geometry.parameters.height?1:Math.max(.001,kk),1)});
   var k1=H.k(q,.2,.4);TU.forEach(function(t){var n=t.geometry.index.count;t.geometry.setDrawRange(0,Math.floor(n*k1/6)*6);t.visible=k1>.001});BX.forEach(function(b,i){H.pop(b,H.k(q,.3+i*.02,.4+i*.02))});
   var k2=H.k(q,.42,.58);pl.visible=k2>.001;pl.scale.set(1,Math.max(.001,k2),1);pl.position.y=HH*k2/2;
   SO.forEach(function(s,i){H.pop(s,H.k(q,.6+i*.02,.68+i*.02))});var on=H.k(q,.7,.74);bulb.material.emissiveIntensity=3*on;pt.intensity=3*on;arei.show=0;
   ph(q<.005?-1:q<.2?0:q<.42?1:q<.6?2:3)}};
};
M3.scenes.floor=function(c){
 var TH=c.THREE,H=c.h,R=room(c,{w:4,d:3.2,wall:H.m({c:0xE9E5DE,r:.95})}),g=R.g,W=R.W,D=R.D;
 var ins=H.box(W,.08,D,H.m({c:0xE7C25C,r:.9,map:H.T.wool()}),0,.04,0,g);
 var pts=[],x0=-W/2+.25,z0=-D/2+.25,n=13,step=(W-.5)/n;for(var i=0;i<=n;i++){var x=x0+i*step;pts.push([x,.1,i%2?D/2-.25:z0]);pts.push([x,.1,i%2?z0:D/2-.25])}
 var pipe=H.tube(pts,.018,H.m({c:0xE0563A,r:.45}),g,600);
 var chape=H.box(W,.07,D,H.m({map:H.T.concrete(0,0,'ch','#B9B5AD'),r:.92}),0,.115,0,g);
 var pk=H.box(W,.02,D,H.m({map:H.T.planks('#C49A68'),r:.55}),0,.16,0,g);
 var heat=[];for(i=0;i<16;i++){var h=new TH.Mesh(new TH.SphereGeometry(.03,8,6),H.m({c:0xff8a50,e:0xff6a30,ei:1.5,op:.8}));g.add(h);heat.push(h)}
 var ph=PL(c,H,[['PUR-isolatie','Isolation PUR','PUR insulation'],['Vloerverwarming','Chauffage par le sol','Underfloor heating'],['Chape','Chape','Screed'],['Parket','Parquet','Wooden floor']]);
 return {dist:9.6,target:[0,.5,0],az:.62,el:.55,cycle:14,spin:.05,azRange:[.2,1.1],fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p,t){var q=H.cyc(p,.78,.92);var k0=H.k(q,0,.14);ins.visible=k0>.001;ins.scale.set(1,Math.max(.001,k0),1);ins.position.y=.04*k0;
   var k1=H.k(q,.15,.4);var nn=pipe.geometry.index.count;pipe.geometry.setDrawRange(0,Math.floor(nn*k1/6)*6);pipe.visible=k1>.001;
   var k2=H.k(q,.42,.56);chape.visible=k2>.001;chape.scale.set(1,Math.max(.001,k2),1);chape.position.y=.08+.035*k2;
   var k3=H.k(q,.58,.74);pk.visible=k3>.001;pk.scale.set(Math.max(.001,k3),1,1);pk.position.x=-W/2+W*k3/2;
   heat.forEach(function(h,i){var u=(t*.12+i/heat.length)%1;h.visible=q>.74;h.position.set(-W/2+.3+u*(W-.6),.2+((t*.6+i)%1)*.9,-D/2+.3+(i%4)*.8);h.material.opacity=.7*(1-((t*.6+i)%1))});
   ph(q<.005?-1:q<.15?0:q<.42?1:q<.58?2:3)}};
};
M3.scenes.gyproc=function(c){
 var TH=c.THREE,H=c.h,g=H.grp(c.scene),W=3.6,HH=2.6;H.box(W+.6,.08,2,H.m({map:H.T.concrete(),r:.95}),0,-.04,0,g);
 var mS=H.m({c:0xC5CACD,m:.85,r:.35}),ST=[],WO=[],BD=[],TP=[];
 ST.push(H.box(W,.05,.075,mS,0,.025,0,g));ST.push(H.box(W,.05,.075,mS,0,HH-.025,0,g));
 for(var i=0;i<7;i++)ST.push(H.box(.05,HH-.1,.075,mS,-W/2+.03+i*(W-.06)/6,HH/2,0,g));
 for(i=0;i<6;i++)WO.push(H.box((W-.06)/6-.05,HH-.12,.06,H.m({map:H.T.wool(),r:1}),-W/2+.03+(i+.5)*(W-.06)/6,HH/2,0,g));
 var mB=H.m({c:0xE9E7E2,r:.95});for(i=0;i<3;i++)BD.push(H.box(1.2-.004,HH,.0125,mB,-W/2+.6+i*1.2,HH/2,.045,g));
 for(i=1;i<3;i++)TP.push(H.box(.05,HH,.002,H.m({c:0xF5F3EE,r:1}),-W/2+i*1.2,HH/2,.053,g));
 var paint=H.box(W,HH,.003,H.m({c:0xDCD3C6,r:.9}),0,HH/2,.056,g);
 var ph=PL(c,H,[['Metalen profielen','Profilés métalliques','Metal studs'],['Akoestische isolatie','Isolation acoustique','Acoustic insulation'],['Gipsplaten','Plaques de plâtre','Plasterboard'],['Voegen & schilderklaar','Joints & prêt à peindre','Joints & paint-ready']]);
 return {dist:6.6,target:[0,1.3,0],az:.55,el:.18,cycle:13,spin:.05,azRange:[-.2,.9],fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p){var q=H.cyc(p,.78,.92);ST.forEach(function(o,i){var k=H.k(q,i*.015,.1+i*.015);if(o.userData.y0===undefined)o.userData.y0=o.position.y;H.drop(o,k,o.userData.y0,1)});
   WO.forEach(function(o,i){var k=H.k(q,.22+i*.015,.3+i*.015);o.visible=k>.001;o.scale.set(1,1,Math.max(.001,k))});
   BD.forEach(function(o,i){var k=H.k(q,.42+i*.04,.52+i*.04);o.visible=k>.001;o.position.z=.045+(1-k)*1.2});
   TP.forEach(function(o,i){var k=H.k(q,.64,.7);o.visible=k>.001;o.scale.set(1,Math.max(.001,k),1);o.position.y=HH*k/2});var k4=H.k(q,.7,.78);paint.visible=k4>.001;paint.scale.set(Math.max(.001,k4),1,1);paint.position.x=-W/2+W*k4/2;
   ph(q<.005?-1:q<.22?0:q<.42?1:q<.64?2:3)}};
};
M3.scenes.paint=function(c){
 var TH=c.THREE,H=c.h,R=room(c,{w:4,d:3,floor:H.m({map:H.T.planks('#BC9466'),r:.6})}),g=R.g,W=R.W,D=R.D,HH=R.HH;
 var cols=[0x7E8F7E,0xC9A27A,0x56677A,0xB5674B,0xD8CFC0],ci=0,mA=H.m({c:cols[0],r:.95}),mPrev=H.m({c:0xEDE9E2,r:.95});
 var prev=H.box(W,HH,.01,mPrev,0,HH/2,-D/2+.006,g);var coat=H.box(W,HH,.012,mA,0,HH/2,-D/2+.012,g);
 var roller=H.grp(g);H.cyl(.05,.05,.26,H.m({c:0xF3EFE6,r:1}),0,0,0,roller,20).rotation.z=Math.PI/2;H.tube([[0,0,0],[0,-.08,.05],[0,-.55,.1]],.01,H.m({c:0x8a8a8a,m:.8,r:.3}),roller);H.cyl(.02,.02,.25,H.m({c:0xE2A23B,r:.5}),0,-.67,.1,roller,10);
 var sofa=H.grp(g);sofa.position.set(.3,0,-D/2+.6);H.rbox(1.9,.4,.8,.08,H.m({c:0xE5E0D6,r:.95}),0,.25,0,sofa);H.rbox(1.9,.35,.18,.07,H.m({c:0xE5E0D6,r:.95}),0,.55,-.32,sofa);
 var plant=H.grp(g);plant.position.set(-1.5,0,-D/2+.5);H.cyl(.16,.12,.35,H.m({c:0xC07A52,r:.9}),0,.17,0,plant,20);for(var i=0;i<7;i++){var l=new TH.Mesh(new TH.SphereGeometry(.18,10,8),H.m({c:0x4F6B4A,r:.8}));l.scale.set(1,.5,.6);l.position.set(Math.sin(i)*.15,.55+i*.07,Math.cos(i*2)*.12);l.rotation.z=i;plant.add(l)}
 var ph=PL(c,H,[['Kleur naar keuze','Couleur au choix','Colour of your choice']]);var last=-1;
 return {dist:7.4,target:[0,1.15,0],az:.4,el:.18,cycle:6,spin:.04,azRange:[0,.9],fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p,t){var cyc=Math.floor(t/6);if(cyc!==last){last=cyc;mPrev.color.copy(mA.color);ci=(ci+1)%cols.length;mA.color.setHex(cols[ci])}
   var k=H.ease(H.seg(p,.05,.85));coat.scale.set(Math.max(.001,k),1,1);coat.position.x=-W/2+W*k/2;roller.position.set(-W/2+W*k,1.3+Math.sin(p*40)*.7,-D/2+.08);roller.visible=k>.001&&k<.999;ph(0)}};
};
M3.scenes.demo=function(c){
 var TH=c.THREE,H=c.h,g=H.grp(c.scene),W=3.6,HH=2.5,cols=9,rows=7,P=[];
 H.box(W+1.6,.08,2.6,H.m({map:H.T.concrete(),r:.95}),.4,-.04,.6,g);
 var mT=[H.m({c:0xC9B48A,r:.5}),H.m({c:0xB9A47A,r:.55}),H.m({c:0xD4C39C,r:.5})];
 for(var i=0;i<cols;i++)for(var j=0;j<rows;j++){var o=H.box(W/cols-.02,HH/rows-.02,.05,mT[(i+j)%3],-W/2+(i+.5)*W/cols,(j+.5)*HH/rows,.1,g);o.userData.p0=o.position.clone();o.userData.d=H.rnd(i*7+j)*.25+(rows-j)*.03;o.userData.v=new TH.Vector3((H.rnd(i+j*3)-.5)*1.2,0,.6+H.rnd(i*j+1)*1.2);o.userData.r=new TH.Vector3(H.rnd(i)*4,H.rnd(j)*4,H.rnd(i+j)*4);P.push(o)}
 var back=H.box(W,HH,.1,H.m({map:H.T.block(),r:.95}),0,HH/2,0,g);
 var cont=H.grp(g);cont.position.set(W/2+1.1,0,1.3);var mC=H.m({c:0xE2A23B,r:.55,m:.3});H.box(1.2,.05,.8,mC,0,.03,0,cont);H.box(1.2,.5,.05,mC,0,.27,.4,cont);H.box(1.2,.5,.05,mC,0,.27,-.4,cont);H.box(.05,.5,.8,mC,.6,.27,0,cont);H.box(.05,.5,.8,mC,-.6,.27,0,cont);
 var ph=PL(c,H,[['Strippen tot op de ruwbouw','Mise à nu jusqu’au gros œuvre','Stripping back to the shell'],['Puin netjes afgevoerd','Gravats évacués','Debris removed']]);
 return {dist:7.6,target:[.4,1.1,0],az:.65,el:.2,cycle:9,spin:.04,azRange:[.1,1.1],fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p){var q=p;P.forEach(function(o){var tt=Math.max(0,q*2.2-o.userData.d);var y=o.userData.p0.y+o.userData.v.y*tt-4.9*tt*tt;var ground=.04;if(q>.88){var k=H.k(q,.88,1);o.position.copy(o.userData.p0);o.rotation.set(0,0,0);o.visible=k>.02;o.scale.setScalar(Math.max(.001,k));return}o.visible=true;o.scale.setScalar(1);if(y<ground){y=ground}o.position.set(o.userData.p0.x+o.userData.v.x*tt*.6,y,o.userData.p0.z+o.userData.v.z*tt*.6);var rr=Math.min(tt,.5);o.rotation.set(o.userData.r.x*rr,o.userData.r.y*rr,o.userData.r.z*rr)});ph(q<.6?0:1)}};
};
M3.scenes.tiles=function(c){
 var TH=c.THREE,H=c.h,R=room(c,{w:3.6,d:3,wall:H.m({c:0xE7E2DA,r:.95})}),g=R.g,W=R.W,D=R.D;
 var n=6,m=5,tw=W/n,td=D/m,P=[],mt=[H.m({c:0xD8D2C7,r:.3}),H.m({c:0xD2CBBF,r:.32}),H.m({c:0xDCD6CB,r:.3})];
 var bed=H.box(W,.01,D,H.m({c:0x8E8C88,r:1}),0,.005,0,g);
 for(var i=0;i<n;i++)for(var j=0;j<m;j++){var o=H.box(tw-.012,.018,td-.012,mt[(i*3+j)%3],-W/2+(i+.5)*tw,.02,-D/2+(j+.5)*td,g);o.userData.o=(j*n+(j%2?n-1-i:i));P.push(o)}
 var grout=H.box(W,.012,D,H.m({c:0xB9B3A8,r:1}),0,.014,0,g);
 var lvl=H.grp(g);H.box(.9,.04,.06,H.m({c:0xE2A23B,r:.5}),0,0,0,lvl);H.box(.12,.025,.03,H.m({c:0x8fe3a0,e:0x5fd17a,ei:.6}),0,.01,.02,lvl);
 var ph=PL(c,H,[['Tegel per tegel, waterpas','Carreau par carreau, de niveau','Tile by tile, level'],['Voegen','Joints','Grouting']]);
 return {dist:9.5,target:[0,.4,0],az:.55,el:.62,cycle:12,spin:.04,azRange:[.15,1],fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p){var q=H.cyc(p,.8,.92),N=P.length;P.forEach(function(o){var s=o.userData.o/N*.62,k=H.k(q,s,s+.06);o.visible=k>.001;o.position.y=.02+(1-k)*.5;o.rotation.x=(1-k)*.3});
   var cur=Math.min(N-1,Math.floor(H.seg(q,0,.68)*N)),t0=P.filter(function(o){return o.userData.o===cur})[0];if(t0){lvl.visible=q<.7;lvl.position.set(t0.position.x,.08,t0.position.z+.1)}
   var k2=H.k(q,.7,.78);grout.visible=k2>.001;ph(q<.005?-1:q<.7?0:1)}};
};
M3.scenes.joinery=function(c){
 var TH=c.THREE,H=c.h,R=room(c,{w:4,d:3,floor:H.m({map:H.T.planks('#B48A5C'),r:.6})}),g=R.g,W=R.W,D=R.D;
 var mO=H.m({map:H.T.wood('#C29A6B'),r:.55}),mW=H.m({c:0xF3F1EC,r:.5}),mB=H.m({c:0x1E2022,m:.8,r:.3});
 var fr=H.grp(g);fr.position.set(-.9,0,-D/2+.07);H.box(.06,2.1,.14,mW,-.45,1.05,0,fr);H.box(.06,2.1,.14,mW,.45,1.05,0,fr);H.box(.96,.06,.14,mW,0,2.13,0,fr);
 var dp=H.grp(fr);dp.position.set(-.42,0,0);var door=H.box(.84,2.05,.04,mW,.42,1.03,0,dp);H.box(.12,.015,.015,mB,.76,1.0,.04,dp);
 var cab=H.grp(g);cab.position.set(1.0,0,-D/2+.32);var CD=[];for(var i=0;i<3;i++){H.box(.6,2.4,.6,mO,-.6+i*.6,1.2,0,cab);var d=H.box(.58,2.36,.02,mO,-.6+i*.6,1.2,.31,cab);CD.push(d);H.box(.015,.4,.015,mB,-.6+i*.6+.22,1.2,.33,cab)}
 var stairs=[];
 var ph=PL(c,H,[['Binnendeuren op maat','Portes intérieures sur mesure','Made-to-measure doors'],['Maatkasten','Placards sur mesure','Built-in cabinets']]);
 return cam({cycle:12,dist:8,update:function(p){var q=H.cyc(p,.8,.92);var k0=H.k(q,0,.2);fr.visible=k0>.001;fr.position.y=(1-k0)*1.2;var sw=Math.sin(H.seg(q,.25,.75)*Math.PI);dp.rotation.y=-sw*1.3;
   var k1=H.k(q,.3,.5);cab.visible=k1>.001;cab.scale.set(1,Math.max(.001,k1),1);ph(q<.005?-1:q<.3?0:1)}});
};
M3.scenes.plumb=function(c){
 var TH=c.THREE,H=c.h,R=room(c,{w:3.6,d:2.8,wall:H.m({map:H.T.block(),r:.95})}),g=R.g,W=R.W,D=R.D;
 var mHot=H.m({c:0xD24B3A,r:.4}),mCold=H.m({c:0x2F74C0,r:.4}),mPVC=H.m({c:0x8E9296,r:.5});
 var hot=H.tube([[-W/2+.1,.25,-D/2+.08],[.2,.25,-D/2+.08],[.2,.85,-D/2+.08],[.35,.85,-D/2+.08]],.02,mHot,g,120);
 var cold=H.tube([[-W/2+.1,.17,-D/2+.1],[.5,.17,-D/2+.1],[.5,.85,-D/2+.1],[.65,.85,-D/2+.1],[.65,.6,-D/2+.1],[1.3,.6,-D/2+.1],[1.3,.3,-D/2+.1]],.02,mCold,g,160);
 var drain=H.tube([[-W/2+.1,.06,-D/2+.25],[.45,.06,-D/2+.25],[.45,.06,-D/2+.25],[.45,.5,-D/2+.25]],.045,mPVC,g,100);var drain2=H.tube([[.45,.06,-D/2+.25],[1.3,.06,-D/2+.35]],.05,mPVC,g,60);
 var vt=H.grp(g);vt.position.set(.5,0,-D/2+.28);H.rbox(1.0,.4,.46,.02,H.m({map:H.T.wood('#A57B52'),r:.55}),0,.65,0,vt);H.rbox(1.04,.05,.48,.02,H.m({c:0xF3F1EC,r:.25}),0,.87,0,vt);H.cyl(.18,.15,.1,H.m({c:0xFAFAF8,r:.15}),0,.95,0,vt,28);
 var wc=H.grp(g);wc.position.set(1.3,0,-D/2+.35);H.rbox(.38,.4,.55,.14,H.m({c:0xFAFAF8,r:.15}),0,.4,.1,wc);H.box(.42,.7,.12,H.m({c:0xFAFAF8,r:.2}),0,.7,-.18,wc);
 var drops=[];for(var i=0;i<20;i++){var d=new TH.Mesh(new TH.SphereGeometry(.018,8,6),H.m({c:i%2?0x6fb6ff:0xff7a5c,e:i%2?0x3a8fff:0xff5533,ei:.8}));g.add(d);drops.push(d)}
 var curves=[hot,cold].map(function(m){return m.geometry.parameters.path});
 var ph=PL(c,H,[['Warm & koud water','Eau chaude & froide','Hot & cold water'],['Afvoer met verval','Évacuation avec pente','Drainage with fall'],['Sanitair geplaatst','Sanitaires posés','Fixtures fitted']]);
 return cam({cycle:13,dist:7.4,target:[0,.7,-.4],update:function(p,t){var q=H.cyc(p,.78,.92);var k1=H.k(q,0,.3);[hot,cold].forEach(function(m){var n=m.geometry.index.count;m.geometry.setDrawRange(0,Math.floor(n*k1/6)*6);m.visible=k1>.001});
   var k2=H.k(q,.3,.48);[drain,drain2].forEach(function(m){var n=m.geometry.index.count;m.geometry.setDrawRange(0,Math.floor(n*k2/6)*6);m.visible=k2>.001});
   var k3=H.k(q,.5,.64);[vt,wc].forEach(function(o){if(o.userData.y0===undefined)o.userData.y0=0;H.drop(o,k3,0,.8)});
   drops.forEach(function(d,i){var cv=curves[i%2],u=(t*.25+i/drops.length)%1;d.visible=q>.3&&q<.9;cv.getPointAt(u,d.position)});
   ph(q<.005?-1:q<.3?0:q<.5?1:2)}});
};
M3.scenes.wallpaper=function(c){
 var TH=c.THREE,H=c.h,R=room(c,{w:4,d:3,floor:H.m({map:H.T.planks('#BC9466'),r:.6})}),g=R.g,W=R.W,D=R.D,HH=R.HH;
 var pat=H.tex('wp',256,256,function(gc,w,h){gc.fillStyle='#2F4A43';gc.fillRect(0,0,w,h);gc.strokeStyle='rgba(226,162,59,.55)';gc.lineWidth=3;for(var i=0;i<4;i++)for(var j=0;j<4;j++){gc.beginPath();gc.arc(i*64+32,j*64+(i%2?0:32),26,Math.PI*.15,Math.PI*.85);gc.stroke();gc.beginPath();gc.moveTo(i*64+32,j*64+(i%2?0:32)-26);gc.lineTo(i*64+32,j*64+(i%2?0:32)+26);gc.stroke()}},1.4,1.4);
 var mP=H.m({map:pat,r:.85}),strips=[],n=6;for(var i=0;i<n;i++)strips.push(H.box(W/n-.002,HH,.006,mP,-W/2+(i+.5)*W/n,HH/2,-D/2+.004,g));
 var roll=H.cyl(.06,.06,W/n,H.m({map:pat,r:.85}),0,0,0,g,20);roll.rotation.z=Math.PI/2;
 var ph=PL(c,H,[['Behang, baan per baan','Papier peint, lé par lé','Wallpaper, strip by strip']]);
 return cam({cycle:10,update:function(p){var q=H.cyc(p,.8,.92);roll.visible=false;strips.forEach(function(s,i){var a=i*.12,k=H.ease(H.seg(q,a,a+.12));s.visible=k>.001;s.scale.set(1,Math.max(.001,k),1);s.position.y=HH-HH*k/2;if(k>0&&k<1){roll.visible=true;roll.position.set(s.position.x,HH-HH*k,-D/2+.07)}});ph(q>.005?0:-1)}});
};
M3.scenes.plaster=function(c){
 var TH=c.THREE,H=c.h,g=H.grp(c.scene),W=3.8,HH=2.6;H.box(W+.6,.08,2,H.m({map:H.T.concrete(),r:.95}),0,-.04,.4,g);
 H.box(W,HH,.2,H.m({map:H.T.block(),r:.95}),0,HH/2,0,g);
 var coat=H.box(W,HH,.015,H.m({c:0xE9DDCB,r:.95}),0,HH/2,.108,g),paint=H.box(W,HH,.004,H.m({c:0xF4F1EB,r:.9}),0,HH/2,.118,g);
 var tr=H.grp(g);H.box(.36,.012,.14,H.m({c:0xC6CBCE,m:.9,r:.25}),0,0,0,tr);H.box(.04,.06,.04,H.m({c:0x6b4a2e,r:.7}),0,.04,0,tr);H.box(.04,.04,.14,H.m({c:0x6b4a2e,r:.7}),0,.08,0,tr);tr.rotation.x=Math.PI/2;
 var ph=PL(c,H,[['Pleisterwerk','Plafonnage','Plastering'],['Schilderklaar afgewerkt','Fini prêt à peindre','Paint-ready finish']]);
 return {dist:6.6,target:[0,1.3,0],az:.45,el:.15,cycle:10,spin:.04,azRange:[-.3,.8],fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p){var q=H.cyc(p,.8,.92);var k=H.ease(H.seg(q,0,.55));coat.visible=k>.001;coat.scale.set(Math.max(.001,k),1,1);coat.position.x=-W/2+W*k/2;tr.visible=k>.001&&k<.999;tr.position.set(-W/2+W*k,1.3+Math.sin(q*60)*.9,.2);
   var k2=H.k(q,.6,.75);paint.visible=k2>.001;paint.scale.set(1,Math.max(.001,k2),1);paint.position.y=HH*k2/2;ph(q<.005?-1:q<.6?0:1)}};
};
M3.scenes.heat=function(c){
 var TH=c.THREE,H=c.h,g=H.grp(c.scene),W=4.4;H.box(W+.4,.08,3,H.m({map:H.T.concrete(),r:.95}),0,-.04,.4,g);
 var wall=H.box(.25,2.6,3,H.m({map:H.T.brick('#8E4A33','#C9BCAA'),r:.93}),0,1.3,.4,g);
 var hp=H.grp(g);hp.position.set(1.4,0,.4);H.rbox(1.1,.85,.45,.04,H.m({c:0xEDEDEA,r:.4}),0,.48,0,hp);var fan=H.cyl(.28,.28,.02,H.m({c:0x2a2c2e,r:.5}),-.15,.5,.23,hp,32);fan.rotation.x=Math.PI/2;var blades=H.grp(hp);blades.position.set(-.15,.5,.24);for(var i=0;i<4;i++){var b=H.box(.04,.24,.005,H.m({c:0x5a5d60,r:.4}),0,.12,0,blades);b.geometry.translate(0,0,0);b.parent.rotation.z=0;var bb=H.grp(blades);bb.rotation.z=i*Math.PI/2;bb.add(b)}
 var rad=H.grp(g);rad.position.set(-1.6,0,-.6);for(i=0;i<10;i++)H.box(.06,.6,.08,H.m({c:0xF3F1EC,r:.35,m:.2}),-.45+i*.1,.55,0,rad);
 var vent=H.grp(g);vent.position.set(-1.4,2.3,.9);H.box(.6,.25,.3,H.m({c:0xD9DCDE,m:.3,r:.4}),0,0,0,vent);var duct=H.tube([[-1.1,2.3,.9],[-.6,2.3,.9],[-.1,2.3,.4]],.07,H.m({c:0xC9CDD0,m:.7,r:.35}),g,60);
 var pf=H.tube([[1.0,.35,.4],[.2,.35,.4],[-.2,.25,.2],[-1.2,.25,-.3],[-1.6,.3,-.6]],.025,H.m({c:0xD24B3A,r:.4}),g,120),pr=H.tube([[1.0,.25,.5],[.2,.2,.5],[-.2,.15,.3],[-1.2,.15,-.2],[-1.6,.2,-.5]],.025,H.m({c:0x2F74C0,r:.4}),g,120);
 var dots=[];for(i=0;i<24;i++){var d=new TH.Mesh(new TH.SphereGeometry(.03,8,6),H.m({c:0xff8a50,e:0xff5a2a,ei:1.4,op:.85}));g.add(d);dots.push(d)}var cv=pf.geometry.parameters.path;
 var ph=PL(c,H,[['Warmtepomp','Pompe à chaleur','Heat pump'],['Verwarming','Chauffage','Heating'],['Ventilatie','Ventilation','Ventilation']]);
 return {dist:9.5,target:[0,1.0,.2],az:.15,el:.42,cycle:12,spin:.04,azRange:[-.25,.45],fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p,t){var q=H.cyc(p,.85,.95);var k0=H.k(q,0,.15);H.drop(hp,k0,0,.8);blades.rotation.z=t*8;var k1=H.k(q,.15,.4);[pf,pr].forEach(function(m){var n=m.geometry.index.count;m.geometry.setDrawRange(0,Math.floor(n*k1/6)*6);m.visible=k1>.001});H.drop(rad,H.k(q,.3,.42),0,.6);H.drop(vent,H.k(q,.45,.55),2.3,.6);duct.visible=q>.5;
   dots.forEach(function(d,i){var u=(t*.18+i/dots.length)%1;d.visible=q>.42;cv.getPointAt(u,d.position);d.material.color.setHSL(.05-.05*u,1,.6)});ph(q<.005?-1:q<.3?0:q<.45?1:2)}};
};
})();

/* scènes: buiten */
(function(){var N=M3.N,PL=M3.phaseLabel;
function house(c,g,x,z,w,d,h){var H=c.h,hg=H.grp(g);hg.position.set(x,0,z);H.box(w,h,d,H.m({map:H.T.brick('#8E4A33','#C9BCAA'),r:.93}),0,h/2,0,hg);var rf=H.box(w+.3,.12,d+.3,H.m({c:0x2B2F31,r:.6}),0,h+.06,0,hg);return hg}
M3.scenes.terrace=function(c){
 var TH=c.THREE,H=c.h,g=H.grp(c.scene),W=5,D=4;
 var grass=H.box(W+3,.1,D+3,H.m({map:H.T.grass(),r:1}),0,-.05,0,g);
 house(c,g,0,-D/2-1.1,W+1,2,2.4);
 var pit=H.box(W,.02,D,H.m({c:0x5B4636,r:1}),0,.005,0,g);var grav=H.box(W,.12,D,H.m({map:H.T.gravel(),r:1}),0,.06,0,g);var sand=H.box(W,.04,D,H.m({c:0xC9B48A,r:1}),0,.14,0,g);
 var mK=H.m({c:0x8E8B85,r:.9});var kerbs=[H.box(W+.2,.18,.1,mK,0,.09,D/2+.05,g),H.box(.1,.18,D,mK,W/2+.05,.09,0,g),H.box(.1,.18,D,mK,-W/2-.05,.09,0,g)];
 var rows=[],n=10,mP=H.m({map:H.T.pavers('',1,1),r:.85});for(var i=0;i<n;i++){var r=H.box(W,.06,D/n-.004,mP,0,.19,-D/2+(i+.5)*D/n,g);r.geometry=H.uvw(new TH.BoxGeometry(W,.06,D/n-.004),W,.06,D/n);rows.push(r)}
 var car=H.grp(g);car.position.set(.8,.22,.6);H.rbox(1.8,.5,3.8,.18,H.m({c:0x1E2A33,r:.25,m:.6}),0,.45,0,car);H.rbox(1.6,.45,2,.2,H.glass(0x9fb3c2),0,.85,-.2,car);[[-.85,1.2],[.85,1.2],[-.85,-1.2],[.85,-1.2]].forEach(function(w){var wh=H.cyl(.33,.33,.22,H.m({c:0x141516,r:.8}),w[0],.33,w[1],car,24);wh.rotation.z=Math.PI/2});car.rotation.y=Math.PI;
 var ph=PL(c,H,[['Uitgraven','Excavation','Excavation'],['Steenslag & straatzand','Empierrement & sable','Sub-base & sand'],['Boordstenen','Bordures','Kerbs'],['Klinkers in visgraat','Pavés en chevrons','Herringbone pavers']]);
 return {dist:12,target:[0,.4,0],az:.7,el:.55,cycle:13,spin:.05,azRange:[.2,1.2],shadow:.25,fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p){var q=H.cyc(p,.8,.92);pit.visible=q>.005;var k1=H.k(q,.1,.28);grav.visible=k1>.001;grav.scale.set(1,Math.max(.001,k1),1);grav.position.y=.06*k1;sand.visible=H.k(q,.24,.3)>.001;
   kerbs.forEach(function(o,i){var k=H.k(q,.3+i*.03,.4+i*.03);if(o.userData.y0===undefined)o.userData.y0=o.position.y;H.drop(o,k,o.userData.y0,.8)});
   rows.forEach(function(o,i){var k=H.k(q,.42+i*.025,.47+i*.025);o.visible=k>.001;o.scale.set(Math.max(.001,k),1,1)});var kc=H.k(q,.72,.8);car.visible=kc>.001;car.position.z=.6+(1-kc)*5;
   ph(q<.005?-1:q<.1?0:q<.3?1:q<.42?2:3)}};
};
M3.scenes.veranda=function(c){
 var TH=c.THREE,H=c.h,g=H.grp(c.scene),W=4.4,D=3,HH=2.5;
 H.box(W+3,.1,D+4,H.m({map:H.T.grass(),r:1}),0,-.05,.5,g);house(c,g,0,-D/2-1,W+1.4,2,3.2);
 var slab=H.box(W,.12,D,H.m({map:H.T.tiles('#9C978E','#7E7A72',2,2),r:.6}),0,.06,0,g);
 var mA=H.m({c:0x2B2F31,r:.4,m:.6}),posts=[],beams=[],glass=[],sides=[];
 [[-W/2+.06,D/2-.06],[W/2-.06,D/2-.06],[0,D/2-.06]].forEach(function(p){posts.push(H.box(.11,HH,.11,mA,p[0],HH/2+.12,p[1],g))});
 beams.push(H.box(W,.2,.12,mA,0,HH+.12,D/2-.06,g));beams.push(H.box(W,.16,.12,mA,0,HH+.42,-D/2+.06,g));
 var ang=Math.atan2(.3,D);for(var i=0;i<6;i++){var rr=H.box(.06,.1,D+.1,mA,-W/2+.03+i*(W-.06)/5,HH+.27,0,g);rr.rotation.x=-ang;beams.push(rr)}
 for(i=0;i<5;i++){var gp=H.box((W-.06)/5-.06,.012,D,H.glass(0xe2eef7),-W/2+.03+(i+.5)*(W-.06)/5,HH+.33,0,g);gp.rotation.x=-ang;glass.push(gp)}
 for(i=0;i<4;i++)sides.push(H.box(W/4-.04,HH-.1,.016,H.glass(0xdfeaf2),-W/2+(i+.5)*W/4,HH/2+.14,D/2-.06,g));
 var leds=[];for(i=0;i<4;i++){var l=H.cyl(.03,.03,.01,H.m({c:0xffffff,e:0xffe3b0,ei:0}),-1.6+i*1.07,HH+.01,D/2-.06,g,12);leds.push(l)}var pl=new TH.PointLight(0xffe0b0,0,6,2);pl.position.set(0,HH-.2,.4);g.add(pl);
 var tbl=H.grp(g);tbl.position.set(.4,.12,-.1);H.cyl(.45,.45,.04,H.m({map:H.T.wood('#B38A5E'),r:.5}),0,.74,0,tbl,32);H.cyl(.04,.04,.72,mA,0,.37,0,tbl,10);
 var ph=PL(c,H,[['Aluminium palen & liggers','Poteaux & poutres alu','Aluminium posts & beams'],['Glazen dak','Toit en verre','Glass roof'],['Glazen schuifwanden','Parois coulissantes','Sliding glass walls'],['Ledverlichting','Éclairage LED','LED lighting']]);
 return {dist:11,target:[0,1.3,0],az:.65,el:.3,cycle:13,spin:.05,azRange:[.15,1.15],shadow:.25,fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p){var q=H.cyc(p,.8,.92);posts.concat(beams).forEach(function(o,i){var k=H.k(q,i*.02,.1+i*.02);if(o.userData.y0===undefined)o.userData.y0=o.position.y;H.drop(o,k,o.userData.y0,1.5)});
   glass.forEach(function(o,i){var k=H.k(q,.3+i*.04,.4+i*.04);o.visible=k>.001;o.position.z=-(1-k)*3.5});sides.forEach(function(o,i){var k=H.k(q,.55+i*.03,.65+i*.03);o.visible=k>.001;o.position.x=-W/2+(i+.5)*W/4-(1-k)*1.2});
   var kl=H.k(q,.7,.75);leds.forEach(function(l){l.material.emissiveIntensity=3*kl});pl.intensity=4*kl;ph(q<.005?-1:q<.3?0:q<.55?1:q<.7?2:3)}};
};
M3.scenes.annex=function(c){
 var TH=c.THREE,H=c.h,g=H.grp(c.scene);
 H.box(10,.1,8,H.m({map:H.T.grass(),r:1}),0,-.05,0,g);
 var main=H.grp(g);main.position.set(-1.6,0,-1);H.box(4,3,3.6,H.m({map:H.T.brick('#8E4A33','#C9BCAA'),r:.93}),0,1.5,0,main);var rs=H.grp(main);rs.position.y=3;[-1,1].forEach(function(s){var r=H.box(4.3,.1,2.25,H.m({map:H.T.roof(null),r:.8}),0,.62,s*.95,rs);r.rotation.x=s*.6});
 var ex=H.grp(g);ex.position.set(1.4,0,-.6);var P=[];
 P.push(H.box(3,.15,4.2,H.m({map:H.T.concrete(),r:.95}),0,.075,0,ex));
 var mW=H.m({c:0xE9E4DA,r:.9,map:H.T.render('#E9E4DA')});P.push(H.box(.25,2.6,4.2,mW,1.375,1.45,0,ex));P.push(H.box(3,2.6,.25,mW,0,1.45,-1.975,ex));
 P.push(H.box(3.3,.3,4.5,H.m({c:0x2B2F31,r:.6}),0,2.9,0,ex));
 var gw=H.grp(ex);gw.position.set(0,1.45,2.05);H.box(2.8,2.6,.08,H.m({c:0x2B2F31,r:.4,m:.6}),0,0,0,gw);H.box(1.3,2.4,.03,H.glass(),-.67,0,.03,gw);H.box(1.3,2.4,.03,H.glass(),.67,0,.06,gw);P.push(gw);
 var sky=H.box(.9,.08,1.4,H.glass(0xcfe3f5),0,3.08,0,ex);P.push(sky);
 var lt=new TH.PointLight(0xffd9a0,0,6,2);lt.position.set(0,1.8,0);ex.add(lt);
 var ph=PL(c,H,[['Vloerplaat','Dalle','Floor slab'],['Muren','Murs','Walls'],['Plat dak','Toit plat','Flat roof'],['Schuifraam','Baie coulissante','Sliding window'],['Lichtstraat','Puits de lumière','Skylight']]);
 return {dist:14,target:[0,1.4,0],az:.8,el:.35,cycle:13,spin:.05,azRange:[.3,1.3],shadow:.25,fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p){var q=H.cyc(p,.8,.92),w=[[0,.1],[.1,.3],[.3,.42],[.42,.55],[.42,.55],[.56,.66]],cur=-1;P.forEach(function(o,i){var k=H.k(q,w[i][0],w[i][1]);if(o.userData.y0===undefined)o.userData.y0=o.position.y;H.drop(o,k,o.userData.y0,1.6)});lt.intensity=4*H.k(q,.66,.72);
   cur=q<.005?-1:q<.1?0:q<.3?1:q<.42?2:q<.56?3:4;ph(cur)}};
};
})();

/* scènes: dak, plat dak, goten, gevel, raam */
(function(){var N=M3.N,phaseLabel=M3.phaseLabel;
M3.scenes.roof=function(c){
 var TH=c.THREE,H=c.h,root=H.grp(c.scene),ang=.62,L=3.4,Wd=3.2;
 var wall=H.box(Wd+.4,1.2,.4,H.m({map:H.T.brick('#8E4A33','#C9BCAA'),r:.93}),0,.6,0,root);
 var slope=H.grp(root);slope.position.set(0,1.2,0);slope.rotation.x=ang;/* lokale z = langs de helling omhoog */
 var mW=H.m({map:H.T.wood('#C9A06C',0,0,'k'),r:.75}),mLat=H.m({map:H.T.wood('#B78E5C',0,0,'l'),r:.8});
 var P=[[],[],[],[],[],[]];
 for(var i=0;i<8;i++){P[0].push(H.box(.07,.2,L,mW,-Wd/2+.2+i*(Wd-.4)/7,.1,-L/2,slope))}
 for(i=0;i<7;i++)P[1].push(H.box((Wd-.4)/7-.07,.18,L-.05,H.m({map:H.T.wool(),r:1}),-Wd/2+.2+(i+.5)*(Wd-.4)/7,.1,-L/2,slope));
 P[2].push(H.box(Wd+.1,.012,L-.35,H.m({c:0x2F4B45,r:.6}),0,.21,-L/2-.175,slope));
 for(i=0;i<8;i++)P[3].push(H.box(.05,.03,L-.7,mLat,-Wd/2+.2+i*(Wd-.4)/7,.235,-L/2-.35,slope));
 for(i=3;i<11;i++)P[4].push(H.box(Wd+.1,.03,.05,mLat,0,.27,-.15-i*.31,slope));
 var mT=H.m({c:0x3A3D3F,r:.55,m:.1});
 for(var r=5;r<11;r++){var row=H.grp(slope);row.position.set(0,.31,-.05-r*.31);for(var k=0;k<9;k++){var tl=H.box(Wd/9-.012,.03,.36,mT,-Wd/2+(k+.5)*Wd/9,0,-.02,row);tl.rotation.x=.07}P[5].push(row)}
 var ph=phaseLabel(c,H,[['Kepers','Chevrons','Rafters'],['Isolatie tussen de kepers','Isolation entre chevrons','Insulation between rafters'],['Onderdak','Sous-toiture','Underlay'],['Tengels','Contre-lattes','Counter battens'],['Panlatten','Lattes','Tile battens'],['Dakpannen','Tuiles','Roof tiles']]);
 slope.position.z=L*Math.cos(ang)/2;wall.position.z=L*Math.cos(ang)/2;
 return {dist:10,target:[0,1.9,-.8],az:-.75,el:.42,cycle:14,spin:.05,azRange:[-1.4,-.3],fit:function(a){return a<1?1.2/a*.8:1},
  update:function(p){var q=H.cyc(p,.7,.9),cur=-1,win=[[0,.14],[.15,.28],[.29,.38],[.39,.5],[.5,.62],[.62,.9]];
   P.forEach(function(arr,pi){var a=win[pi][0],b=win[pi][1],n=arr.length;arr.forEach(function(o,j){var s=a+(b-a)*.6*j/Math.max(1,n-1),k=H.k(q,s,s+(b-a)*.4);if(o.userData.y0===undefined)o.userData.y0=o.position.y;H.drop(o,k,o.userData.y0,1.1)});if(q>=a)cur=pi});ph(q>.01?cur:-1)}};
};
M3.scenes.flat=function(c){
 var TH=c.THREE,H=c.h,root=H.grp(c.scene),W=4,D=3;
 H.box(W+.3,1.1,D+.3,H.m({map:H.T.brick('#8C5A44','#CFC4B4'),r:.93}),0,.55,0,root);
 var P=[[],[],[],[],[],[]],y=1.1;
 P[0].push(H.box(W+.3,.06,D+.3,H.m({map:H.T.wood('#C8A472',0,0,'osb'),r:.9}),0,y+.03,0,root));
 P[1].push(H.box(W+.28,.008,D+.28,H.m({c:0x1E2224,r:.5}),0,y+.065,0,root));
 for(var i=0;i<4;i++)for(var j=0;j<3;j++)P[2].push(H.box(W/4-.01,.14,D/3-.01,H.m({map:H.T.pir(),r:.4,m:.3}),-W/2+(i+.5)*W/4+.0,y+.14,-D/2+(j+.5)*D/3,root));
 var epdm=H.box(W+.32,.012,D+.32,H.m({c:0x232628,r:.85}),0,y+.218,0,root);P[3].push(epdm);
 var mA=H.m({c:0x9EA3A6,r:.35,m:.8});[[W+.36,.08,.05,0,y+.24,D/2+.17],[W+.36,.08,.05,0,y+.24,-D/2-.17],[.05,.08,D+.36,W/2+.17,y+.24,0],[.05,.08,D+.36,-W/2-.17,y+.24,0]].forEach(function(b){P[4].push(H.box(b[0],b[1],b[2],mA,b[3],b[4],b[5],root))});
 var dome=H.grp(root);dome.position.set(-.6,y+.23,-.2);H.box(.8,.16,.8,H.m({c:0xF2F2EF,r:.5}),0,.08,0,dome);var dg=new TH.Mesh(new TH.SphereGeometry(.42,32,16,0,Math.PI*2,0,Math.PI/2),H.glass());dg.scale.y=.45;dg.position.y=.16;dome.add(dg);P[5].push(dome);
 var ph=phaseLabel(c,H,[['Dakbeschot','Voligeage','Roof deck'],['Dampscherm','Pare-vapeur','Vapour barrier'],['PIR-isolatie','Isolation PIR','PIR insulation'],['EPDM in één stuk','EPDM d’une pièce','One-piece EPDM'],['Dakrandprofiel','Rive de toit','Roof edge trim'],['Lichtkoepel','Coupole','Roof light']]);
 return {dist:8.2,target:[0,1.15,0],az:-.7,el:.55,cycle:13,spin:.06,fit:function(a){return a<1?1.25/a*.8:1},
  update:function(p){var q=H.cyc(p,.7,.9),cur=-1,win=[[0,.1],[.11,.18],[.19,.42],[.43,.55],[.56,.66],[.67,.76]];
   P.forEach(function(arr,pi){var a=win[pi][0],b=win[pi][1],n=arr.length;arr.forEach(function(o,j){var s=a+(b-a)*.55*j/Math.max(1,n-1),k=H.k(q,s,s+(b-a)*.45);if(o.userData.y0===undefined)o.userData.y0=o.position.y;if(pi===3){o.visible=k>.001;o.scale.set(1,1,Math.max(.001,k));o.position.z=(1-k)*-(D+.32)/2}else H.drop(o,k,o.userData.y0,.9)});if(q>=a)cur=pi});ph(q>.01?cur:-1)}};
};
M3.scenes.gutter=function(c){
 var TH=c.THREE,H=c.h,root=H.grp(c.scene),ang=.66,Wd=4;
 H.box(Wd,2,.35,H.m({map:H.T.brick('#9A5236','#CDBFAD'),r:.93}),0,1,0,root);
 var slope=H.grp(root);slope.position.set(0,2.05,.3);slope.rotation.x=ang;
 H.box(Wd+.2,.1,2.6,H.m({map:H.T.roof(null),r:.75}),0,0,-1.2,slope);
 var mZ=H.m({c:0x8F969A,r:.3,m:.85});
 var gut=H.grp(root);gut.position.set(0,2.05,.48);var gg=new TH.Mesh(new TH.CylinderGeometry(.09,.09,Wd+.2,24,1,true,0,Math.PI),mZ);gg.material.side=TH.DoubleSide;gg.rotation.z=Math.PI/2;gg.rotation.x=Math.PI/2;gg.castShadow=true;gut.add(gg);
 var pipe=H.cyl(.05,.05,1.95,mZ,Wd/2-.3,1.05,.5,root,16);var el=H.cyl(.05,.05,.25,mZ,Wd/2-.3,2.0,.52,root,16);el.rotation.x=.6;
 var vel=H.grp(slope);vel.position.set(-.6,.07,-1.2);H.box(.9,.08,1.1,H.m({c:0x2B2F31,r:.4,m:.5}),0,0,0,vel);H.box(.78,.02,.98,H.glass(0xcfe3f5),0,.05,0,vel);
 var drops=[];for(var i=0;i<14;i++){var d=new TH.Mesh(new TH.SphereGeometry(.025,8,6),H.m({c:0x9FD3F5,r:.1,op:.85}));root.add(d);drops.push(d)}
 var ph=phaseLabel(c,H,[['Zinken bakgoot','Gouttière en zinc','Zinc gutter'],['Regenwaterafvoer','Descente d’eau','Downpipe'],['Dakraam','Fenêtre de toit','Roof window']]);
 return {dist:8,target:[0,1.6,0],az:.55,el:.3,cycle:12,spin:.05,azRange:[.1,1.1],fit:function(a){return a<1?1.2/a*.8:1},
  update:function(p,t){var q=H.cyc(p,.75,.92);var k1=H.k(q,0,.2),k2=H.k(q,.22,.4),k3=H.k(q,.42,.6);gut.visible=k1>.001;gut.scale.set(1,1,1);gut.position.y=2.05+(1-k1)*.8;pipe.visible=el.visible=k2>.001;pipe.scale.y=Math.max(.001,k2);pipe.position.y=2.0-.95*k2;if(vel.userData.y0===undefined)vel.userData.y0=vel.position.y;H.drop(vel,k3,vel.userData.y0,.6);
   drops.forEach(function(d,i){var u=((t*.7+i/drops.length)%1);d.visible=q>.6;if(u<.4){d.position.set(-1.8+i*.27,2.3-u*.6,.42+u*.2)}else{var v=(u-.4)/.6;d.position.set(Wd/2-.3,2.05-v*2,.5)}});
   ph(q<.02?-1:(q<.22?0:(q<.42?1:2)))}};
};
M3.scenes.facade=function(c){
 var TH=c.THREE,H=c.h,root=H.grp(c.scene),W=4.4,HH=2.8;
 H.box(W,HH,.3,H.m({map:H.T.brick('#6E4A3C','#9C9286'),r:.95}),0,HH/2,0,root);
 var mFr=H.m({c:0x2B2F31,r:.45,m:.4}),wins=[[-1.1,1.6],[1.1,1.6]];
 var P=[[],[],[],[]];
 for(var i=0;i<4;i++)for(var j=0;j<4;j++){var b=H.box(W/4-.008,HH/4-.008,.14,H.m({c:0xF4F4F1,r:.9}),-W/2+(i+.5)*W/4,(j+.5)*HH/4,.22,root);P[0].push(b)}
 var mesh=H.box(W,HH,.006,H.m({c:0xE9E3D6,r:.8,op:.75}),0,HH/2,.293,root);P[1].push(mesh);
 var cols=['#E7E1D6','#D9CFC0','#C9C3B8','#E3DDD3'];var mR=H.m({map:H.T.render('#E7E1D6'),r:.95});var ren=H.box(W,HH,.02,mR,0,HH/2,.305,root);P[2].push(ren);
 wins.forEach(function(w){var g=H.grp(root);g.position.set(w[0],w[1],.33);H.box(1.1,1.25,.08,mFr,0,0,0,g);H.box(.96,1.1,.02,H.glass(),0,0,.03,g);H.box(1.3,.05,.22,H.m({c:0x2B2F31,r:.4,m:.5}),0,-.66,.06,g);P[3].push(g)});
 var ph=phaseLabel(c,H,[['Isolatieplaten tegen de gevel','Panneaux isolants','Insulation boards'],['Wapeningsnet','Treillis d’armature','Reinforcement mesh'],['Sierpleister','Enduit décoratif','Render finish'],['Nieuwe ramen & dorpels','Nouvelles fenêtres','New windows & sills']]);
 return {dist:8.6,target:[0,1.4,0],az:.55,el:.16,cycle:13,spin:.05,azRange:[-.7,.8],fit:function(a){return a<1?1.3/a*.8:1},
  update:function(p){var q=H.cyc(p,.72,.9),cur=-1;
   P[0].forEach(function(o,j){var s=j*.012,k=H.k(q,s,s+.12);if(o.userData.z0===undefined)o.userData.z0=o.position.z;o.visible=k>.001;o.position.z=o.userData.z0+(1-k)*1.4});
   var k1=H.k(q,.25,.36);mesh.visible=k1>.001;mesh.scale.set(1,Math.max(.001,k1),1);mesh.position.y=HH*k1/2;
   var k2=H.k(q,.38,.55);ren.visible=k2>.001;ren.scale.set(Math.max(.001,k2),1,1);ren.position.x=-W/2+W*k2/2;
   P[3].forEach(function(o,j){var k=H.k(q,.58+j*.04,.7+j*.04);o.visible=k>.001;o.position.z=.33+(1-k)*1.2});
   cur=q<.01?-1:q<.25?0:q<.38?1:q<.58?2:3;ph(cur)}};
};
M3.scenes.window=function(c){
 var TH=c.THREE,H=c.h,root=H.grp(c.scene),W=3.6,HH=2.6,ow=1.4,oh=1.6,oy=1.3;
 var mB=H.m({map:H.T.brick('#9A5236','#CDBFAD'),r:.93});
 H.box((W-ow)/2,HH,.36,mB,-(W+ow)/4,HH/2,0,root);H.box((W-ow)/2,HH,.36,mB,(W+ow)/4,HH/2,0,root);H.box(ow,oy-oh/2,.36,mB,0,(oy-oh/2)/2,0,root);H.box(ow,HH-(oy+oh/2),.36,mB,0,(HH+oy+oh/2)/2,0,root);
 var old=H.grp(root);old.position.set(0,oy,0);var mOld=H.m({c:0xD9D2C2,r:.8});H.box(ow-.02,oh-.02,.07,mOld,0,0,0,old);H.box(ow-.2,oh-.2,.02,H.m({c:0x8FA5A8,r:.2,op:.6}),0,0,.03,old);H.box(.06,oh-.1,.08,mOld,0,0,.01,old);
 var nw=H.grp(root);nw.position.set(0,oy,0);var mF=H.m({c:0x2B2F31,r:.42,m:.45});
 H.box(ow-.02,.08,.09,mF,0,oh/2-.05,0,nw);H.box(ow-.02,.08,.09,mF,0,-oh/2+.05,0,nw);H.box(.08,oh-.02,.09,mF,-ow/2+.05,0,0,nw);H.box(.08,oh-.02,.09,mF,ow/2-.05,0,0,nw);H.box(.06,oh-.1,.09,mF,.15,0,0,nw);
 var gl=H.box(ow-.18,oh-.18,.03,H.glass(0xd7ecff),0,0,.0,nw);
 var sill=H.box(ow+.26,.05,.26,H.m({c:0x3A3E40,r:.35,m:.6}),0,oy-oh/2-.04,.2,root);
 var seal=H.box(ow+.02,oh+.02,.02,H.m({c:0xE2A23B,r:.5,e:0xE2A23B,ei:.6,op:.8}),0,oy,.2,root);
 var ph=phaseLabel(c,H,[['Oud raam eruit','Dépose de l’ancien châssis','Old frame out'],['Nieuw raam op maat','Nouveau châssis sur mesure','New made-to-measure frame'],['Luchtdicht afgekit','Étanchéité à l’air','Airtight sealing'],['Aluminium dorpel','Seuil en aluminium','Aluminium sill']]);
 return {dist:7,target:[0,1.3,0],az:.6,el:.12,cycle:12,spin:.05,azRange:[-.5,.9],fit:function(a){return a<1?1.25/a*.8:1},
  update:function(p){var q=H.cyc(p,.75,.92);var k0=H.k(q,.02,.2);old.visible=k0<.999;old.position.z=k0*1.6;old.position.y=oy-k0*k0*.8;old.rotation.x=k0*.5;
   var k1=H.k(q,.24,.44);nw.visible=k1>.001;nw.position.z=(1-k1)*1.8;var k2=H.k(q,.46,.56);seal.visible=k2>.001&&q<.66;seal.material.opacity=.8*k2*(1-H.seg(q,.6,.66));var k3=H.k(q,.6,.72);sill.visible=k3>.001;sill.position.z=.2+(1-k3)*.8;
   ph(q<.02?-1:q<.24?0:q<.46?1:q<.6?2:3)}};
};
})();

/* scène: spouwmuur laag na laag */
M3.scenes.wall=function(c){
 var TH=c.THREE,H=c.h,S=3,W=2.8,HH=2.3,root=H.grp(c.scene);
 var L=[
  {k:'pl',n:['Binnenpleister & verf','Enduit & peinture','Plaster & paint'],mm:15,mat:H.m({c:0xF2EEE7,r:.9,map:H.T.render('#F2EEE7',.33,.33)})},
  {k:'bb',n:['Binnenblad · snelbouwsteen','Mur intérieur · bloc','Inner leaf · clay block'],mm:140,mat:H.m({map:H.T.snel(.56,.6),r:.95})},
  {k:'is',n:['Isolatie · PIR','Isolation · PIR','Insulation · PIR'],mm:120,mat:H.m({map:H.T.pir(.27,.27),r:.35,m:.35})},
  {k:'sp',n:['Luchtspouw','Lame d’air','Air cavity'],mm:30,mat:null},
  {k:'gs',n:['Gevelsteen','Brique de parement','Facing brick'],mm:90,mat:H.m({map:H.T.brick('#9C4E33','#CBBFAE',.38,.64),r:.92})}
 ];
 var z=0,parts=[];
 L.forEach(function(l,i){var d=l.mm/1000*S,w=W-i*.32,x=-i*.16;l.z=z+d/2;l.d=d;
  if(l.mat){var m=H.box(w,HH,d,l.mat,x,HH/2,l.z,root);l.mesh=m}
  else{/* spouw: spouwankers zichtbaar */var g=H.grp(root);g.position.set(x,0,l.z);for(var a=0;a<6;a++){var an=H.cyl(.012,.012,d+.36,H.m({c:0xB8BCC0,m:.9,r:.3}),-w/2+.35+(a%3)*(w-.7)/2,.5+Math.floor(a/3)*1.2,0,g,8);an.rotation.x=Math.PI/2}l.mesh=g}
  l.lb=H.label(c,'<b>'+('0'+(i+1)).slice(-2)+'</b>'+l.n[0]+'<i>'+l.mm+' mm</i>',new TH.Vector3(x-w/2+.25+i*.05,HH+.1+i*.0,l.z));l.lb.nn=l.n;z+=d;parts.push(l)});
 /* dekplaat + dorpel voor context */
 var slab=H.box(W+.6,.18,z+.7,H.m({map:H.T.concrete(.2,.2),r:.95}),-.3,-.09,z/2,root);
 /* stopcontact in binnenblad */
 var sk=H.rbox(.22,.22,.03,.02,H.m({c:0xF7F6F2,r:.4}),-.6,.55,-.015,root);
 var tot=H.label(c,'<b>±</b>'+z/S*1000+' mm',new TH.Vector3(-W/2,-.05,z/2),{cls:'m3-lb--tot'});
 root.position.z=-z/2;
 var stepT=-1,stepAt=0;
 function show(p,exp,hi){parts.forEach(function(l,i){var a=c.opt.build==='1'?H.out(H.seg(p,i,i+1)):H.out(H.seg(p,i*.12,i*.12+.16));var m=l.mesh;m.position.y=(l.mat?HH/2:0)+(1-a)*1.6;m.position.z=l.z+exp*i*.8;m.visible=a>.001;var on=(hi===undefined||hi===i)?1:.18;if(l.mat){if(c.opt.build==='1'){m.material.transparent=false;m.material.opacity=1;m.material.depthWrite=true;if(m.material.emissive){m.material.emissive.setRGB(.89,.63,.23);m.material.emissiveIntensity=(hi===i)?.10+.05*Math.sin(Date.now()/320):0}}else{m.material.transparent=hi!==undefined;m.material.opacity=hi===undefined?1:(.35+.65*on)}}l.lb.show=hi!==undefined?(hi===i?1:.3):(exp>.5?1:(a>.95&&a<1.01&&(i===parts.length-1||H.seg(p,(i+1)*.12,(i+1)*.12+.16)<.05)?1:0));l.lb.el.classList.toggle('m3-lb--hi',hi===i);l.lb.pos.z=l.z+exp*i*.8});root.position.z=-z/2-exp*(parts.length-1)*.8/2}
 var self;return self={groundY:-.182,dist:7.4,target:[0,1.05,0],az:-.75,el:.34,cycle:14,spin:.05,azRange:[-1.25,-.2],
  fit:function(a){return a<1?1.45/a*.7:1},
  update:function(p,t){var lg=c.lang();parts.forEach(function(l,i){var s='<b>'+('0'+(i+1)).slice(-2)+'</b>'+l.n[{nl:0,fr:1,en:2}[lg]]+'<i>'+l.mm+' mm</i>';if(l.lb._s!==s){l.lb.el.innerHTML=s;l.lb._s=s}});
   if(this._step!==undefined&&this._step!==null){var a=H.out(H.seg(t-this._st,0,1.2)),all=this._step===99;if(c.opt.build==='1'){var tg=all?parts.length:this._step+1,te=all?.9:.42;this._bp=this._bp==null?tg:this._bp+(tg-this._bp)*.08;this._be=this._be==null?te:this._be+(te-this._be)*.08;show(this._bp,this._be,all?undefined:this._step)}else show(1,all?.9:.55,all?undefined:this._step);tot.show=(all&&c.opt.build!=='1')?1:0;self.zoom=1+(all?.32:.18);if(c.opt.labels==='0')parts.forEach(function(l){l.lb.show=0});return}
   var build=H.seg(p,0,.55),exp=H.ease(H.seg(p,.62,.74))-H.ease(H.seg(p,.9,.99));show(build,exp);if(c.opt.labels==='0')parts.forEach(function(l){l.lb.show=0});tot.show=H.seg(p,.56,.6)*(1-H.seg(p,.9,.95));self.zoom=1+.32*exp},
  stepTo:function(s,t){if(this._step!==s){this._step=s;this._st=t}return 1}};
};
;go()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run()})()