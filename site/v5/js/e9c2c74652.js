(function(){var W=document.querySelector('#ogTry .og-wall');if(!W)return;var cv=W.querySelector('canvas'),x=cv.getContext('2d'),cl=W.querySelector('.og-cloth'),bar=document.querySelector('#ogTry .bar i'),pc=document.querySelector('#ogTry .og-meter b'),again=document.querySelector('#ogTry .og-again'),red=matchMedia('(prefers-reduced-motion: reduce)').matches;
var w=0,h=0,dpr=1,GX=40,GY=26,dirt=[],tot=1,done=false,lastW=0,ft=0,fast=0,lp=null,demo=null;
function rnd(sd){return function(){sd=(sd*16807)%2147483647;return (sd-1)/2147483646}}
function stains(){var R=rnd(11);x.clearRect(0,0,w,h);var S=Math.min(w,h),lw=S*.013;x.lineCap='round';x.lineJoin='round';
 /* kindertekening met waskrijt */
 function cr(pts,col,wd){wd=wd||lw;for(var k=0;k<3;k++){x.strokeStyle=col;x.globalAlpha=.55;x.lineWidth=wd*(.7+R()*.5);x.beginPath();pts.forEach(function(q,i){var jx=(R()-.5)*wd*.5,jy=(R()-.5)*wd*.5;i?x.lineTo(q[0]+jx,q[1]+jy):x.moveTo(q[0]+jx,q[1]+jy)});x.stroke()}x.globalAlpha=1}
 function ell(cx,cy,rx,ry,rot,n){var o=[];n=n||22;for(var i=0;i<=n;i++){var a=i/n*6.3+R()*.08,ex=Math.cos(a)*rx*(1+(R()-.5)*.12),ey=Math.sin(a)*ry*(1+(R()-.5)*.12);o.push([cx+ex*Math.cos(rot)-ey*Math.sin(rot),cy+ex*Math.sin(rot)+ey*Math.cos(rot)])}return o}
 function fill(cx,cy,rx,ry,rot,col){var o=[],n=Math.max(5,Math.round(ry*2/(lw*.9)));for(var i=0;i<=n;i++){var t=-1+2*i/n,hw=rx*Math.sqrt(Math.max(0,1-t*t))*.9,yy=t*ry*.9;[[-hw,yy],[hw,yy+lw*.3]].forEach(function(q){var X=i%2?q[0]:-q[0];o.push([cx+X*Math.cos(rot)-q[1]*Math.sin(rot),cy+X*Math.sin(rot)+q[1]*Math.cos(rot)])})}cr(o,col,lw*.8)}
 function flower(fx,fy,top,pr,pc,cc){var st=[];for(var i=0;i<=12;i++){var t=i/12;st.push([fx+Math.sin(t*3)*S*.012,fy-(fy-top)*t])}cr(st,'#3E9B48',lw*1.1);
  var ly=fy-(fy-top)*.4;fill(fx+S*.035,ly,S*.032,S*.014,-.5,'#55B04F');cr(ell(fx+S*.035,ly,S*.032,S*.014,-.5),'#2F7D3A');
  for(var k=0;k<6;k++){var a=k/6*6.28+.3,px=fx+Math.cos(a)*pr,py=top+Math.sin(a)*pr;fill(px,py,pr*.62,pr*.42,a,pc);cr(ell(px,py,pr*.62,pr*.42,a),pc)}
  fill(fx,top,pr*.48,pr*.48,0,cc);cr(ell(fx,top,pr*.48,pr*.48,0),'#E08A1E')}
 /* gras */
 var g=[],gx=w*.03;while(gx<w*.6){g.push([gx,h*.885]);g.push([gx+S*.012,h*(.83+R()*.03)]);gx+=S*.024}cr(g,'#4FA84A');
 flower(w*.12,h*.88,h*.52,S*.05,'#E8467C','#F7C52B');
 flower(w*.27,h*.885,h*.4,S*.06,'#8C5BD6','#F7C52B');
 flower(w*.43,h*.88,h*.58,S*.045,'#F08A24','#E8467C');
 flower(w*.93,h*.88,h*.66,S*.04,'#2F8DE0','#F7C52B');
 /* zon */
 var sx2=w*.44,sy2=h*.17,sr=S*.06;fill(sx2,sy2,sr,sr,0,'#F7C52B');cr(ell(sx2,sy2,sr,sr,0,26),'#F0A81E');
 for(var k=0;k<9;k++){var a=k/9*6.28;cr([[sx2+Math.cos(a)*sr*1.35,sy2+Math.sin(a)*sr*1.35],[sx2+Math.cos(a)*sr*1.85,sy2+Math.sin(a)*sr*1.85]],'#F0A81E')}
 /* hartje */
 var hx=w*.73,hy=h*.7,hs=S*.05,hp=[];for(var i=0;i<=30;i++){var t=i/30*6.28;hp.push([hx+hs*16*Math.pow(Math.sin(t),3)/16,hy-hs*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16])}fill(hx,hy-hs*.1,hs*.75,hs*.7,0,'#E8467C');cr(hp,'#D62F5E');
 /* vlinder-krul en wolkje */
 var c=[];for(var i=0;i<=40;i++){var t=i/40;c.push([w*.55+t*w*.06+Math.cos(t*14)*S*.018,h*.38+Math.sin(t*14)*S*.018])}cr(c,'#2F8DE0',lw*.8);
 /* waskrijt-korrel */
 x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.6)';for(var i=0;i<w*h/90;i++){x.fillRect(R()*w,R()*h,1.2,1.2)}x.globalCompositeOperation='source-over';
 // vuil-raster meten
 var d=x.getImageData(0,0,cv.width,cv.height).data;dirt=[];tot=0;for(var j=0;j<GY;j++)for(var k=0;k<GX;k++){var sx=Math.floor((k+.5)/GX*cv.width),sy=Math.floor((j+.5)/GY*cv.height),m=0;for(var a2=-2;a2<=2;a2++)for(var b2=-2;b2<=2;b2++){var xx=Math.min(cv.width-1,Math.max(0,sx+a2*3)),yy=Math.min(cv.height-1,Math.max(0,sy+b2*3));m=Math.max(m,d[(yy*cv.width+xx)*4+3])}var v=m>20?1:0;dirt.push(v);tot+=v}tot=tot||1}
function size(force){var r=W.getBoundingClientRect();if(!force&&Math.abs(r.width-lastW)<2)return;lastW=r.width;dpr=Math.min(2,window.devicePixelRatio||1);w=r.width;h=r.height;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);x.setTransform(dpr,0,0,dpr,0,0);reset()}
function reset(){done=false;W.classList.remove('clean','used','fast');cv.style.opacity='';x.globalCompositeOperation='source-over';stains();prog()}
function prog(){if(done){bar.style.width='100%';pc.textContent='100%';return}var left=0;for(var i=0;i<dirt.length;i++)left+=dirt[i];var p=Math.round((1-left/tot)*100);bar.style.width=p+'%';pc.textContent=p+'%';if(p>=94&&!done){done=true;W.classList.add('clean');bar.style.width='100%';pc.textContent='100%'}}
function wipe(px,py,str){if(done)return;var S=Math.min(w,h),r=S*.085;x.globalCompositeOperation='destination-out';var g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(0,0,0,'+str+')');g.addColorStop(.6,'rgba(0,0,0,'+(str*.6)+')');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill();x.globalCompositeOperation='source-over';
 var cw=w/GX,ch=h/GY,rr=r*.75;for(var j=Math.max(0,Math.floor((py-rr)/ch));j<=Math.min(GY-1,Math.floor((py+rr)/ch));j++)for(var k=Math.max(0,Math.floor((px-rr)/cw));k<=Math.min(GX-1,Math.floor((px+rr)/cw));k++){var dx=(k+.5)*cw-px,dy=(j+.5)*ch-py;if(dx*dx+dy*dy<rr*rr){var i=j*GX+k;dirt[i]=Math.max(0,dirt[i]-str*.55)}}}
function move(px,py,user){var now=performance.now();if(lp){var dx=px-lp.x,dy=py-lp.y,dist=Math.sqrt(dx*dx+dy*dy),dt=Math.max(8,now-lp.t),v=dist/dt;
 var n=Math.max(1,Math.ceil(dist/6));for(var i=1;i<=n;i++)wipe(lp.x+dx*i/n,lp.y+dy*i/n,v>3.4?.12:.32);
 if(user){if(v>3.4){fast++;if(fast>4){W.classList.add('fast');clearTimeout(ft);ft=setTimeout(function(){W.classList.remove('fast')},1200)}}else fast=Math.max(0,fast-1)}
 cl.style.transform='translate('+(px-39)+'px,'+(py-31)+'px) rotate('+Math.max(-18,Math.min(18,dx*.8))+'deg)'}else cl.style.transform='translate('+(px-39)+'px,'+(py-31)+'px)';
 lp={x:px,y:py,t:now};prog()}
function pt(e){var r=W.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
var down=false;
W.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){stopDemo();W.classList.add('on');lp=null}});
W.addEventListener('pointerleave',function(){if(!down){W.classList.remove('on');lp=null}});
W.addEventListener('pointerdown',function(e){stopDemo();down=true;W.classList.add('on','used');try{W.setPointerCapture(e.pointerId)}catch(_){}lp=null;var p=pt(e);move(p[0],p[1],true)});
W.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'&&!down)return;W.classList.add('on','used');var p=pt(e);move(p[0],p[1],true)});
function up(e){down=false;lp=null;if(e.pointerType!=='mouse')W.classList.remove('on')}
W.addEventListener('pointerup',up);W.addEventListener('pointercancel',up);
again.addEventListener('click',function(){size(true)});
function stopDemo(){if(demo){cancelAnimationFrame(demo);demo=null;lp=null;W.classList.remove('on')}}
function runDemo(){if(red||W.classList.contains('used'))return;var t0=performance.now();W.classList.add('on');lp=null;(function f(t){var k=(t-t0)/2200;if(k>1){demo=null;lp=null;W.classList.remove('on');return}var px=w*(.14+.32*k),py=h*(.3+.12*Math.sin(k*Math.PI*6));move(px,py,false);demo=requestAnimationFrame(f)})(t0)}
size(true);addEventListener('resize',function(){size(false)});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){io.disconnect();setTimeout(runDemo,500)}},{threshold:.55});io.observe(W)}
})();