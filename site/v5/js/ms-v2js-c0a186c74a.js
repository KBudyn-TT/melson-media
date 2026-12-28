
(function(){
/* aria-current in menubalk */
try{var p=location.pathname.replace(/\/$/,'');document.querySelectorAll('.kk .hd .pill a').forEach(function(a){var h=a.getAttribute('href')||'';if(h.length>1&&p.indexOf(h.replace(/#.*/,''))===0&&h.indexOf('#')<0)a.setAttribute('aria-current','page')})}catch(e){}
})();

/* MELSON dienst-animaties: per dienst een eigen levende bouwscène (SVG, lijnwerk in huisstijl) */
(function(){
var NS='http://www.w3.org/2000/svg',INK='#1F2421',OK='#E2A23B',RO='#A85A34',ST='#8A918C',KA='#F6F3EC',WH='#FFFFFF',BL='#4F86C6';
function a(o){var s='';for(var k in o){if(o[k]!=null)s+=' '+k+'="'+o[k]+'"'}return s}
function P(d,o){return '<path d="'+d+'"'+a(o||{})+'/>'}
function R(x,y,w,h,o){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+a(o||{})+'/>'}
function C(x,y,r,o){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+a(o||{})+'/>'}
function G(c,o){return '<g'+a(o||{})+'>'+c+'</g>'}
function T(x,y,t,o){return '<text x="'+x+'" y="'+y+'"'+a(o||{})+'>'+t+'</text>'}
var L={fill:'none',stroke:INK,'stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round'};
function lk(extra){var o={};for(var k in L)o[k]=L[k];for(k in extra)o[k]=extra[k];return o}
function d(s){return 'animation-delay:'+s+'s'}
function draw(dd,del,ex){return P(dd,lk(Object.assign({pathLength:1,class:'dr',style:d(del||0)},ex||{})))}
function pulse(id,dur,del,col,r){return '<circle r="'+(r||5)+'" fill="'+(col||OK)+'" class="pl"><animateMotion dur="'+dur+'s" begin="'+(del||0)+'s" repeatCount="indefinite" rotate="auto"><mpath href="#'+id+'"/></animateMotion></circle>'}
function ground(){var t='';for(var x=40;x<=1160;x+=20)t+=P('M'+x+' 292v'+(x%100===40?10:5),{stroke:ST,'stroke-width':1.2});return P('M30 292H1170',{stroke:INK,'stroke-width':2})+t}
function lbl(x,y,t,del){return G(R(x-4,y-15,t.length*7.6+18,22,{rx:11,fill:INK})+T(x+5,y,t,{fill:KA,'font-size':11,'font-family':'Geist Mono,ui-monospace,monospace','letter-spacing':'1.2'}),{class:'pop',style:d(del||0)})}

/* ---------- scènes ---------- */
var S={};
S.elek=function(v){var o='',U=v==='new';
 // zekeringkast
 o+=G(R(70,70,150,200,{rx:10,fill:WH,stroke:INK,'stroke-width':2.4})+R(84,86,122,28,{rx:4,fill:INK})+T(92,105,U?'AREI ✓':'KAST 01',{fill:OK,'font-size':12,'font-family':'Geist Mono,monospace'}),{class:'pop'});
 for(var r=0;r<3;r++)for(var i=0;i<6;i++){var x=88+i*19,y=130+r*44;o+=R(x,y,14,30,{rx:2,fill:KA,stroke:INK,'stroke-width':1.4})+R(x+3,y+4,8,10,{rx:1,fill:r===0&&i<2?RO:OK,class:'brk',style:d(.4+(r*6+i)*.07)})}
 // kabels
 var paths=[['ek1','M220 110C330 110 340 70 470 70H600'],['ek2','M220 150C380 150 420 200 560 200H760'],['ek3','M220 190C420 190 520 120 760 120H930'],['ek4','M220 230C500 230 700 250 1040 250']];
 paths.forEach(function(p,i){o+=P(p[1],{id:p[0],fill:'none',stroke:'none'})+draw(p[1],.3+i*.25,{stroke:[OK,RO,INK,ST][i],'stroke-width':3})});
 // eindpunten: lamp, stopcontact, schakelaar, laadpunt
 o+=G(P('M600 40v30',lk())+P('M580 70h40l-8 30h-24z',lk({fill:WH}))+C(600,112,14,{fill:OK,class:'glow'}),{class:'pop',style:d(1.3)});
 o+=G(R(760,176,48,48,{rx:9,fill:WH,stroke:INK,'stroke-width':2.2})+C(776,200,4,{fill:INK})+C(792,200,4,{fill:INK}),{class:'pop',style:d(1.5)});
 o+=G(R(930,96,40,56,{rx:7,fill:WH,stroke:INK,'stroke-width':2.2})+R(943,106,14,24,{rx:3,fill:OK,class:'tog'}),{class:'pop',style:d(1.7)});
 o+=G(R(1040,200,56,92,{rx:10,fill:INK})+R(1052,214,32,18,{rx:3,fill:OK,class:'blink'})+P('M1096 250c30 0 30 30 50 30',lk({stroke:INK,'stroke-width':3})),{class:'pop',style:d(1.9)});
 paths.forEach(function(p,i){o+=pulse(p[0],2.4+i*.3,1.6+i*.4)});
 o+=lbl(250,40,U?'NIEUWE INSTALLATIE · GEKEURD':'KAST → KRING → PUNT',.8);
 return o};
S.laad=function(){var o='';
 o+=G(R(60,60,260,232,{fill:WH,stroke:INK,'stroke-width':2.2})+P('M40 70L190 10L340 70',lk({'stroke-width':2.6})),{class:'pop'});
 o+=G(R(250,150,48,80,{rx:9,fill:INK})+R(260,162,28,14,{rx:3,fill:OK,class:'blink'}),{class:'pop',style:d(.4)});
 o+=P('M80 120H200V190H250',{id:'lc0',fill:'none',stroke:'none'})+draw('M80 120H200V190H250',.5,{stroke:OK,'stroke-width':3})+G(R(64,100,30,40,{rx:4,fill:KA,stroke:INK,'stroke-width':1.6}),{class:'pop',style:d(.3)});
 var cable='M298 210C380 210 380 262 470 262';o+=P(cable,{id:'lc1',fill:'none',stroke:'none'})+draw(cable,.9,{stroke:INK,'stroke-width':4});
 // auto
 o+=G(P('M470 262h-20c-6 0-8-4-6-10l30-60c6-12 14-18 30-18h180c18 0 28 6 40 18l40 44h40c14 0 22 8 22 22v4h-20',lk({fill:WH,'stroke-width':2.6}))+P('M520 190h80v40h-110zM620 190h70l40 40H620z',lk({fill:KA}))+C(530,268,24,{fill:INK})+C(760,268,24,{fill:INK})+C(530,268,9,{fill:ST})+C(760,268,9,{fill:ST}),{class:'slx',style:d(.2)});
 // batterij
 o+=G(R(900,120,200,70,{rx:12,fill:WH,stroke:INK,'stroke-width':2.4})+R(1100,142,10,26,{rx:3,fill:INK})+R(912,132,176,46,{rx:6,fill:OK,class:'fillx',style:d(1.2)})+T(970,162,'LADEN',{fill:INK,'font-size':14,'font-family':'Geist Mono,monospace','font-weight':700}),{class:'pop',style:d(.8)});
 o+=pulse('lc0',1.8,1)+pulse('lc1',1.6,1.4)+pulse('lc1',1.6,2.2);
 o+=lbl(380,60,'EIGEN KRING · KEURING · MELDING FLUVIUS',1);
 return o};
S.zon=function(){var o='';
 var ray='';for(var i=0;i<12;i++){var an=i*Math.PI/6;ray+=P('M'+(150+48*Math.cos(an))+' '+(80+48*Math.sin(an))+'L'+(150+70*Math.cos(an))+' '+(80+70*Math.sin(an)),{stroke:OK,'stroke-width':4,'stroke-linecap':'round'})}
 o+=G(C(150,80,34,{fill:OK})+G(ray,{class:'spin','transform-origin':'150 80'}),{class:'pop'});
 o+=G(P('M300 292V170L520 60L740 170V292',lk({fill:WH,'stroke-width':2.6})),{class:'pop',style:d(.2)});
 var ax=300,ay=170,bx=520,by=60,ln=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/ln,uy=(by-ay)/ln,nx=uy,ny=-ux;
 for(var r=0;r<2;r++)for(var i2=0;i2<4;i2++){var t0=26+i2*46,t1=t0+42,o0=8+r*40,o1=o0+36;
  function pt(t,q){return (ax+ux*t+nx*q).toFixed(1)+' '+(ay+uy*t+ny*q).toFixed(1)}
  o+=P('M'+pt(t0,o0)+'L'+pt(t1,o0)+'L'+pt(t1,o1)+'L'+pt(t0,o1)+'Z',{fill:'#22324A',stroke:'#0F1722','stroke-width':1.4,class:'drp',style:d(.5+(r*4+i2)*.1)})}
 var p1='M520 200H820V240H880';o+=P(p1,{id:'zp1',fill:'none',stroke:'none'})+draw(p1,1.2,{stroke:OK,'stroke-width':3});
 o+=G(R(880,200,70,80,{rx:8,fill:WH,stroke:INK,'stroke-width':2.2})+P('M895 250l12-20 12 20 12-20',lk({stroke:OK}))+T(889,272,'OMV.',{fill:INK,'font-size':11,'font-family':'Geist Mono,monospace'}),{class:'pop',style:d(1.1)});
 var p2='M950 240H1010';o+=P(p2,{id:'zp2',fill:'none',stroke:'none'})+draw(p2,1.6,{stroke:OK,'stroke-width':3});
 o+=G(R(1010,180,110,100,{rx:10,fill:WH,stroke:INK,'stroke-width':2.4})+R(1022,192,86,76,{rx:5,fill:OK,class:'filly',style:d(1.8)})+T(1026,236,'BATTERIJ',{fill:INK,'font-size':11,'font-family':'Geist Mono,monospace','font-weight':700}),{class:'pop',style:d(1.5)});
 o+=pulse('zp1',2,1.6)+pulse('zp2',1,2.1);
 o+=lbl(560,40,'AANSLUITING · KEURING · MELDING',1.2);return o};
function roof(type){var o='';
 o+=G(R(300,200,600,92,{fill:WH,stroke:INK,'stroke-width':2.4})+R(380,226,70,66,{fill:KA,stroke:INK,'stroke-width':2})+R(560,222,90,46,{fill:'#DCE6EE',stroke:INK,'stroke-width':2})+R(740,222,90,46,{fill:'#DCE6EE',stroke:INK,'stroke-width':2}),{class:'pop'});
 if(type==='flat'){
  o+=G(R(286,186,628,16,{fill:ST,stroke:INK,'stroke-width':2}),{class:'pop',style:d(.2)});
  o+=G(R(290,168,620,18,{fill:'#E8C77A',stroke:INK,'stroke-width':1.4}),{class:'slx',style:d(.5)});
  o+=G(R(286,154,628,14,{fill:INK}),{class:'unroll',style:d(.9)});
  o+=G(R(280,148,12,40,{fill:'#C9CDD0',stroke:INK,'stroke-width':1.6})+R(908,148,12,40,{fill:'#C9CDD0',stroke:INK,'stroke-width':1.6}),{class:'pop',style:d(1.5)});
  o+=G(R(560,120,90,34,{rx:16,fill:'#DCE6EE',stroke:INK,'stroke-width':2}),{class:'drp',style:d(1.7)});
  for(var i=0;i<14;i++)o+=P('M'+(320+i*42)+' '+(20+(i%3)*18)+'l-6 18',{stroke:BL,'stroke-width':2,'stroke-linecap':'round',class:'rain',style:d((i%5)*.3)});
  o+=lbl(320,110,'EPDM · ISOLATIE · DAKRAND',1.2);
 } else {
  o+=G(P('M270 204L600 40L930 204',lk({'stroke-width':3})),{class:'pop',style:d(.1)});
  for(var k=0;k<9;k++)o+=P('M'+(310+k*72)+' 204L'+(600)+' 46',{stroke:'#B78B5E','stroke-width':2,class:'dr',pathLength:1,style:d(.2+k*.05),fill:'none'});
  var rows=7;for(var r=0;r<rows;r++){var y=196-r*22,half=330*(1-(r+.5)/rows*0.96);for(var x=600-half;x<600+half-26;x+=34){o+=R(x,y-14,32,16,{rx:3,fill:r%2?'#7A3320':'#8E3E26',stroke:'#5E2616','stroke-width':1,class:'drp',style:d(.8+r*.22+(x-600+half)/2600)})}}
  o+=G(P('M560 60h80',lk({stroke:INK,'stroke-width':6})),{class:'pop',style:d(2.6)});
  o+=G(R(680,120,46,34,{rx:3,fill:'#DCE6EE',stroke:INK,'stroke-width':2}),{class:'pop',style:d(2.4)});
  o+=lbl(330,40,type==='leien'?'LEIEN · ONDERDAK · ISOLATIE':'ONDERDAK · PANLATTEN · PANNEN',1.2);
 }
 return o}
S.dak=function(){return roof('pan')};S.plat=function(){return roof('flat')};
S.isol=function(){var o='';
 o+=G(R(470,30,60,262,{fill:'#C47A52',stroke:INK,'stroke-width':2})+P('M470 60h60M470 100h60M470 140h60M470 180h60M470 220h60M470 260h60',{stroke:'#8E4C2E','stroke-width':1.4}),{class:'pop'});
 o+=G(R(530,30,110,262,{fill:'#F2D16B',stroke:INK,'stroke-width':2}),{class:'growx',style:d(.5)});
 var w='';for(var y=40;y<290;y+=14)w+=P('M534 '+y+'q12 7 24 0t24 0t24 0t24 0',{stroke:'#D9A73A','stroke-width':1.6,fill:'none'});o+=G(w,{class:'fade',style:d(.9)});
 o+=G(R(640,30,8,262,{fill:BL,opacity:.6}),{class:'pop',style:d(1.1)})+G(R(648,30,22,262,{fill:WH,stroke:INK,'stroke-width':2}),{class:'pop',style:d(1.3)});
 for(var i=0;i<4;i++){var y2=70+i*58;o+=G(P('M880 '+y2+'H690',lk({stroke:RO,'stroke-width':4}))+P('M705 '+(y2-10)+'L690 '+y2+'L705 '+(y2+10),lk({stroke:RO,'stroke-width':4})),{class:'heat',style:d(1.6+i*.25)})}
 for(var j=0;j<4;j++){var y3=90+j*58;o+=G(P('M120 '+y3+'H440',lk({stroke:BL,'stroke-width':3,'stroke-dasharray':'8 10'}))+P('M425 '+(y3-9)+'L440 '+y3+'L425 '+(y3+9),lk({stroke:BL,'stroke-width':3})),{class:'cold',style:d(1.6+j*.2)})}
 o+=T(130,50,'BUITEN',{fill:ST,'font-size':13,'font-family':'Geist Mono,monospace','letter-spacing':2})+T(960,50,'BINNEN',{fill:ST,'font-size':13,'font-family':'Geist Mono,monospace','letter-spacing':2});
 o+=G(C(1000,170,46,{fill:OK,opacity:.25,class:'glow'})+C(1000,170,22,{fill:OK}),{class:'pop',style:d(1.4)});
 o+=lbl(720,300-20,'WARMTE BLIJFT BINNEN',1.8);return o};
S.goot=function(){var o='';
 o+=G(P('M240 150L620 40L1000 150',lk({'stroke-width':3,fill:'#8E3E26',stroke:INK})),{class:'pop'});
 o+=G(R(260,150,720,142,{fill:WH,stroke:INK,'stroke-width':2.4})+R(560,190,120,70,{fill:'#DCE6EE',stroke:INK,'stroke-width':2}),{class:'pop',style:d(.1)});
 o+=G(P('M200 150h820v14a14 14 0 0 1-14 14H214a14 14 0 0 1-14-14z',lk({fill:'#B9BEC2','stroke-width':2.2})),{class:'slx',style:d(.5)});
 o+=G(R(1000,170,22,122,{rx:6,fill:'#B9BEC2',stroke:INK,'stroke-width':2.2}),{class:'growy',style:d(.9)});
 o+=P('M220 166H1010V290',{id:'gw',fill:'none',stroke:'none'})+draw('M220 166H1010V290',1.2,{stroke:BL,'stroke-width':3,'stroke-dasharray':'10 12',class:'flow'});
 for(var i=0;i<16;i++)o+=P('M'+(300+i*44)+' '+(10+(i%4)*14)+'l-5 16',{stroke:BL,'stroke-width':2,'stroke-linecap':'round',class:'rain',style:d((i%6)*.25)});
 o+=pulse('gw',2.4,1.4,BL,4)+pulse('gw',2.4,2.2,BL,4);
 o+=G(R(760,90,50,40,{rx:3,fill:'#DCE6EE',stroke:INK,'stroke-width':2}),{class:'pop',style:d(1.4)});
 o+=lbl(260,250,'GOTEN · AFVOER · DAKRAMEN',1.5);return o};
S.gevel=function(v){var o='';var X=300,W=600;
 for(var r=0;r<11;r++){for(var x=X+(r%2?-25:0);x<X+W;x+=50){var w=Math.min(48,X+W-Math.max(x,X));if(w<=4)continue;o+=R(Math.max(x,X),270-r*22,w,20,{fill:r%3?'#B5643E':'#A75A36',stroke:'#7E4024','stroke-width':1,class:'drp',style:d(.05+r*.12+(x-X)/4000)})}}
 o+=G(R(X,28,W,264,{fill:v==='paint'?'#E9E1D2':'#EFE9DF'}),{class:'wipe',style:d(1.8)});
 [[360,80],[520,80],[680,80],[360,180],[680,180]].forEach(function(p,i){o+=G(R(p[0],p[1],90,72,{fill:'#DCE6EE',stroke:INK,'stroke-width':2.4})+P('M'+(p[0]+45)+' '+p[1]+'v72M'+p[0]+' '+(p[1]+36)+'h90',{stroke:INK,'stroke-width':1.6}),{class:'pop',style:d(2.2+i*.1)})});
 o+=G(R(520,180,90,112,{fill:INK})+C(596,236,4,{fill:OK}),{class:'pop',style:d(2.7)});
 o+=G(P('M'+(X-20)+' 28H'+(X+W+20),lk({'stroke-width':5})),{class:'pop',style:d(.2)});
 o+=G(R(940,100,26,140,{rx:4,fill:v==='paint'?OK:'#C9CDD0',stroke:INK,'stroke-width':2})+R(930,236,46,12,{rx:3,fill:INK}),{class:'roll',style:d(1.8)});
 o+=lbl(X,320-12,v==='paint'?'REINIGEN · HERSTELLEN · SCHILDEREN':'METSELWERK · ISOLATIE · CREPI',2.4);return o};
S.raam=function(){var o='';
 o+=G(R(380,40,440,252,{fill:'none',stroke:INK,'stroke-width':10,class:'dr',pathLength:1,rx:2}),{});
 o+=G(R(392,52,416,228,{fill:'#DCE6EE'}),{class:'fade',style:d(.8)});
 o+=G(P('M600 52v228',lk({'stroke-width':8})),{class:'pop',style:d(1)});
 o+=G(R(392,52,208,228,{fill:'#C8D8E6',stroke:INK,'stroke-width':6}),{class:'swing',style:d(1.4),'transform-origin':'392 166'});
 o+=G(R(580,150,8,32,{rx:4,fill:OK}),{class:'pop',style:d(1.6)});
 o+=G(P('M430 80l60-26M450 110l90-40',{stroke:WH,'stroke-width':10,'stroke-linecap':'round',opacity:.8}),{class:'glint'});
 o+=G(P('M360 292h480',lk({'stroke-width':6,stroke:ST})),{class:'pop',style:d(.4)});
 o+=lbl(860,120,'HR++ / TRIPLE GLAS',1.8)+lbl(860,160,'DICHT AANGESLOTEN',2);return o};
S.veranda=function(){var o='';
 o+=G(R(140,90,300,202,{fill:WH,stroke:INK,'stroke-width':2.4})+P('M120 100L290 30L460 100',lk({'stroke-width':2.6})),{class:'pop'});
 [480,700,920].forEach(function(x,i){o+=G(R(x,140,14,152,{fill:'#3A3F3C'}),{class:'growy',style:d(.3+i*.15)})});
 o+=G(R(440,126,500,16,{fill:'#3A3F3C'}),{class:'slx',style:d(.8)});
 for(var i=0;i<5;i++)o+=G(R(442+i*100,100,96,26,{fill:'#BFD6E6',opacity:.85,stroke:INK,'stroke-width':1.2}),{class:'drp',style:d(1.1+i*.15),transform:'skewX(-12)'});
 for(var j=0;j<4;j++)o+=G(R(496+j*108,150,96,140,{fill:'#DCE6EE',opacity:.55,stroke:INK,'stroke-width':1.2}),{class:'fade',style:d(1.8+j*.12)});
 o+=G(C(600,250,16,{fill:OK,class:'glow',opacity:.6}),{class:'pop',style:d(2.4)});
 o+=lbl(500,60,'ALU · GLAS · OP MAAT',1.5);return o};
S.buiten=function(){var o='';
 for(var r=0;r<5;r++)for(var c=0;c<16;c++){var x=180+c*54+(r%2?27:0),y=180+r*22;if(x>1030)continue;o+=R(x,y,50,20,{rx:2,fill:(c+r)%3?'#55595B':'#6A6E70',stroke:'#3A3E40','stroke-width':1,class:'drp',style:d(.1+c*.07+r*.12)})}
 o+=G(R(170,290,880,6,{fill:INK}),{class:'pop'});
 for(var p=0;p<9;p++)o+=G(R(160+p*110,70,10,110,{fill:'#7B5A3A'})+R(160+p*110,80,110,8,{fill:'#7B5A3A'})+R(160+p*110,140,110,8,{fill:'#7B5A3A'}),{class:'growy',style:d(1.2+p*.1)});
 o+=G(C(1100,140,40,{fill:'#6E8F48'})+R(1096,170,8,120,{fill:'#6B4A2E'}),{class:'pop',style:d(2.2)});
 o+=lbl(200,40,'OPRIT · TERRAS · OMHEINING',1.6);return o};
S.water=function(v){var o='';var H=v==='heat';
 o+=G(R(90,60,120,200,{rx:14,fill:WH,stroke:INK,'stroke-width':2.4})+C(150,120,24,{fill:H?RO:BL,opacity:.85,class:'glow'})+T(112,220,H?'KETEL':'BOILER',{fill:INK,'font-size':12,'font-family':'Geist Mono,monospace'}),{class:'pop'});
 var p1='M210 110H420V70H700',p2='M210 200H520V160H900',p3='M210 240H1080V200';
 [[p1,'w1',H?RO:BL],[p2,'w2',H?RO:BL],[p3,'w3',ST]].forEach(function(p,i){o+=P(p[0],{id:p[1],fill:'none',stroke:'none'})+draw(p[0],.3+i*.2,{stroke:p[2],'stroke-width':7})});
 if(H){for(var k=0;k<3;k++){var x=700+k*0;}o+=G(R(700,40,150,70,{rx:8,fill:WH,stroke:INK,'stroke-width':2.2})+P('M720 40v70M745 40v70M770 40v70M795 40v70M820 40v70',{stroke:INK,'stroke-width':1.4}),{class:'pop',style:d(1)});for(var w=0;w<3;w++)o+=P('M'+(735+w*35)+' 30q8-10 0-20t0-20',{stroke:RO,'stroke-width':2.4,fill:'none',class:'rise',style:d(w*.4)});
  o+=G(R(900,130,120,60,{rx:30,fill:WH,stroke:INK,'stroke-width':2.2})+C(960,160,18,{fill:'none',stroke:INK,'stroke-width':2})+P('M960 142v36M942 160h36',{stroke:ST,'stroke-width':2,class:'spin','transform-origin':'960 160'}),{class:'pop',style:d(1.2)});
  for(var aa=0;aa<3;aa++)o+=P('M1040 '+(145+aa*14)+'h60',{stroke:BL,'stroke-width':2.4,'stroke-dasharray':'6 8',class:'flow',fill:'none'});}
 else{o+=G(P('M700 70v-30h40',lk({'stroke-width':6}))+P('M740 40v14',lk({'stroke-width':4})),{class:'pop',style:d(1)})+C(740,64,5,{fill:BL,class:'drop'});
  o+=G(P('M900 160v-40h-30M880 120h-20',lk({'stroke-width':5}))+P('M820 150h120l-10 60h-100z',lk({fill:WH})),{class:'pop',style:d(1.1)});}
 o+=pulse('w1',2.6,1,H?RO:BL,5)+pulse('w2',3,1.4,H?RO:BL,5)+pulse('w3',3.4,1.8,ST,4);
 o+=lbl(300,40,H?'VERWARMING · VENTILATIE':'AANVOER · AFVOER · SANITAIR',1.4);return o};
S.bad=function(){var o='';
 for(var r=0;r<9;r++)for(var c=0;c<14;c++){o+=R(300+c*44,40+r*28,42,26,{fill:(r+c)%2?'#E7E3DC':'#EFECE6',stroke:'#CFC9BF','stroke-width':1,class:'drp',style:d(.05+(c+r)*.05)})}
 o+=G(P('M330 230h300v30a32 32 0 0 1-32 32H362a32 32 0 0 1-32-32z',lk({fill:WH,'stroke-width':2.6})),{class:'pop',style:d(1.1)});
 o+=G(P('M820 40v40h-40',lk({'stroke-width':4}))+R(740,78,80,12,{rx:6,fill:INK}),{class:'pop',style:d(1.3)});
 for(var i=0;i<8;i++)o+=P('M'+(750+i*10)+' 98l-3 14',{stroke:BL,'stroke-width':2,'stroke-linecap':'round',class:'rain',style:d(1.5+i*.08)});
 o+=G(R(720,70,8,222,{fill:'#BFD6E6',opacity:.7})+R(880,70,8,222,{fill:'#BFD6E6',opacity:.7}),{class:'fade',style:d(1.4)});
 o+=G(R(470,70,110,90,{rx:10,fill:'#DCE6EE',stroke:INK,'stroke-width':2.2}),{class:'pop',style:d(1.6)})+G(P('M490 90l30-12M498 110l50-22',{stroke:WH,'stroke-width':6,'stroke-linecap':'round'}),{class:'glint'});
 o+=lbl(930,120,'TEGELS · DOUCHE · LAVABO',1.8);return o};
S.keuken=function(){var o='';
 o+=G(R(200,40,800,70,{fill:WH,stroke:INK,'stroke-width':2}),{class:'drp',style:d(.3)});
 for(var i=0;i<8;i++)o+=G(R(200+i*100,180,96,112,{rx:4,fill:i%3===1?'#2E3430':WH,stroke:INK,'stroke-width':2})+R(240+i*100,196,16,4,{rx:2,fill:OK}),{class:'up',style:d(.5+i*.1)});
 o+=G(R(190,166,820,16,{rx:3,fill:'#CDBBA0',stroke:INK,'stroke-width':1.6}),{class:'slx',style:d(1.4)});
 o+=G(C(420,174,10,{fill:'none',stroke:RO,'stroke-width':3,class:'glow'})+C(460,174,10,{fill:'none',stroke:RO,'stroke-width':3,class:'glow'}),{class:'pop',style:d(1.8)});
 o+=G(R(700,150,60,16,{rx:3,fill:'#B9BEC2'})+P('M740 150v-30h20',lk({'stroke-width':3})),{class:'pop',style:d(1.9)});
 [380,600,820].forEach(function(x,i){o+=G(P('M'+x+' 0v70',lk({'stroke-width':1.6}))+P('M'+(x-22)+' 92h44l-8-22h-28z',lk({fill:INK}))+C(x,98,8,{fill:OK,class:'glow'}),{class:'drop2',style:d(2+i*.15)})});
 o+=lbl(220,140,'KASTEN · WERKBLAD · TOESTELLEN',2.2);return o};
S.afbraak=function(){var o='';
 for(var r=0;r<8;r++)for(var c=0;c<10;c++){var x=300+c*44+(r%2?22:0);if(x>720)continue;var out=(r>2&&r<6&&c>3&&c<8);o+=R(x,110+r*22,42,20,{fill:out?'#B5643E':'#A75A36',stroke:'#7E4024','stroke-width':1,class:out?'fall':'',style:out?d(.6+(c+r)*.12):''})}
 o+=G(P('M820 210h260l-30 82H850z',lk({fill:OK,'stroke-width':2.6}))+P('M840 230h220',{stroke:INK,'stroke-width':1.4}),{class:'pop',style:d(.2)});
 o+=T(880,268,'CONTAINER',{fill:INK,'font-size':13,'font-family':'Geist Mono,monospace','font-weight':700});
 for(var i=0;i<12;i++)o+=C(560+((i*37)%120),200+((i*23)%60),3+(i%3),{fill:ST,opacity:.5,class:'dust',style:d(.8+i*.15)});
 o+=G(P('M760 60l40 30-60 70',lk({'stroke-width':6,stroke:INK}))+R(730,150,40,22,{rx:4,fill:RO}),{class:'hammer',style:d(.3),'transform-origin':'760 60'});
 o+=lbl(300,70,'STRIPPEN · SORTEREN · AFVOEREN',1);return o};
S.aanbouw=function(){var o='';
 o+=G(R(160,110,360,182,{fill:WH,stroke:INK,'stroke-width':2.4})+P('M140 120L340 30L540 120',lk({'stroke-width':2.6}))+R(220,150,70,60,{fill:'#DCE6EE',stroke:INK,'stroke-width':2})+R(380,190,60,102,{fill:INK}),{class:'pop'});
 for(var r=0;r<7;r++)for(var c=0;c<8;c++)o+=R(522+c*52+(r%2?26:0),266-r*24,50,22,{fill:'#D5D2CB',stroke:'#A9A59C','stroke-width':1,class:'drp',style:d(.4+r*.2+c*.04)});
 o+=G(R(510,90,460,16,{fill:INK}),{class:'slx',style:d(2)});
 o+=G(R(640,150,200,80,{fill:'#DCE6EE',stroke:INK,'stroke-width':2.4}),{class:'pop',style:d(2.3)});
 o+=lbl(560,60,'MEER RUIMTE · ÉÉN GEHEEL',2);return o};
S.chape=function(){var o='';
 o+=G(R(200,200,800,92,{fill:'#9C9E9A',stroke:INK,'stroke-width':2}),{class:'pop'});
 o+=G(R(200,170,800,30,{fill:'#D7D2C8',stroke:INK,'stroke-width':1.6}),{class:'pour',style:d(.6)});
 o+=G(P('M200 170H1000',lk({stroke:RO,'stroke-width':2,'stroke-dasharray':'6 6'})),{class:'pop',style:d(1.4)});
 o+=G(R(150,120,40,30,{rx:4,fill:INK})+P('M190 135H1100',{stroke:'#E04A3A','stroke-width':2,class:'laser'}),{class:'pop',style:d(1)});
 o+=G(R(560,80,80,90,{rx:6,fill:OK,stroke:INK,'stroke-width':2}),{class:'slide',style:d(1.6)});
 o+=lbl(220,60,'WATERPAS · MET LASER',1.6);return o};
S.gyproc=function(){var o='';
 for(var i=0;i<9;i++)o+=G(R(300+i*75,40,8,252,{fill:'#B9BEC2',stroke:INK,'stroke-width':1}),{class:'growy',style:d(.1+i*.06)});
 for(var j=0;j<4;j++)o+=G(R(300+j*150,40,148,252,{fill:'#EFEDE8',stroke:'#C9C5BC','stroke-width':1.6}),{class:'slx',style:d(.9+j*.3)});
 for(var k=0;k<4;k++)for(var s=0;s<6;s++)o+=C(304+k*150+(s%2?140:4),60+Math.floor(s/2)*90,2.6,{fill:INK,class:'pop',style:d(1.4+k*.3+s*.05)});
 o+=G(R(300,40,600,6,{fill:'#B9BEC2'})+R(300,286,600,6,{fill:'#B9BEC2'}),{class:'pop'});
 o+=lbl(940,120,'METALSTUD · PLAAT · NAAD',1.8);return o};
S.plamuur=function(){var o='';
 o+=G(R(260,40,680,252,{fill:'#D9D3C8',stroke:INK,'stroke-width':2}),{class:'pop'});
 o+=P('M330 90l40 30-20 40 30 30M700 70l-30 50 40 20M820 200l-60 40',{stroke:'#8E8678','stroke-width':2,fill:'none'});
 o+=G(R(260,40,680,252,{fill:'#F4F0E8'}),{class:'wipe',style:d(.8)});
 o+=G(P('M0 0l90-20 10 34-90 20z',lk({fill:'#C9CDD0'}))+R(40,-4,10,50,{rx:4,fill:INK,transform:'rotate(-12 45 20)'}),{class:'trowel',style:d(.8)});
 o+=lbl(280,320-12,'GLAD · STRAK · KLAAR VOOR VERF',1.8);return o};
S.verf=function(){var o='';
 o+=G(R(240,40,720,252,{fill:'#E9E4DA',stroke:INK,'stroke-width':2}),{class:'pop'});
 var cols=['#6E8F7A','#6E8F7A','#6E8F7A'];for(var i=0;i<6;i++)o+=G(R(240+i*120,40,122,252,{fill:'#7E9A86'}),{class:'paintdown',style:d(.5+i*.35)});
 o+=G(R(0,0,90,26,{rx:12,fill:'#7E9A86',stroke:INK,'stroke-width':2})+R(40,26,8,60,{fill:INK})+R(36,86,16,40,{rx:6,fill:OK}),{class:'roller',style:d(.5)});
 o+=G(R(1000,200,90,92,{rx:8,fill:WH,stroke:INK,'stroke-width':2.2})+R(1000,200,90,22,{fill:'#7E9A86'}),{class:'pop',style:d(.3)});
 o+=lbl(260,320-12,'VOORBEREIDEN · TWEE LAGEN',1.6);return o};
S.behang=function(){var o='';
 o+=G(R(240,40,720,252,{fill:'#EFE9DF',stroke:INK,'stroke-width':2}),{class:'pop'});
 var pat='<pattern id="msbh" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#D8C9A8"/><path d="M20 4l6 16-6 16-6-16z" fill="#A85A34" opacity=".55"/></pattern>';
 o+='<defs>'+pat+'</defs>';for(var i=0;i<6;i++)o+=G(R(240+i*120,40,120,252,{fill:'url(#msbh)',stroke:'#B9A57E','stroke-width':1}),{class:'paintdown',style:d(.4+i*.3)});
 o+=G(R(0,0,40,120,{rx:20,fill:'#D8C9A8',stroke:INK,'stroke-width':2}),{class:'roller',style:d(.4)});
 o+=lbl(260,320-12,'OP PATROON GELEGD',1.6);return o};
S.tegel=function(){var o='';
 for(var r=0;r<6;r++)for(var c=0;c<12;c++)o+=R(260+c*58,60+r*38,54,34,{fill:(r*3+c)%5?'#D9D4CB':'#C9C2B6',stroke:'#A9A196','stroke-width':1,class:'drp',style:d(.05+(r*12+c)*.025)});
 for(var s=0;s<20;s++)o+=R(312+(s%11)*58,92+Math.floor(s/11)*76,4,4,{fill:OK,class:'pop',style:d(1+s*.04)});
 o+=G(R(980,120,60,120,{rx:6,fill:WH,stroke:INK,'stroke-width':2})+P('M990 140h40M990 160h40',{stroke:ST,'stroke-width':2}),{class:'pop',style:d(.2)});
 o+=lbl(280,40,'VLAK · STRAK · WATERDICHT',1.6);return o};
S.vloer=function(){var o='';
 for(var r=0;r<6;r++)for(var c=0;c<7;c++){var x=220+c*120+(r%2?60:0);if(x>1000)continue;o+=R(x,120+r*28,118,26,{fill:r%2?'#B98A5E':'#C49A6C',stroke:'#8A6440','stroke-width':1,class:'slx',style:d(.1+r*.18+c*.05)})}
 o+=G(R(220,110,820,10,{fill:INK}),{class:'pop'});
 o+=lbl(240,70,'PARKET · LAMINAAT · TEGEL',1.6);return o};
S.schrijn=function(){var o='';
 for(var i=0;i<9;i++)o+=G(R(240+i*48,264-i*26,48+i*0,28+i*26,{fill:i%2?'#C49A6C':'#B98A5E',stroke:'#8A6440','stroke-width':1.2}),{class:'up',style:d(.2+i*.12)});
 o+=G(P('M240 230L700 0',lk({'stroke-width':3,stroke:INK})),{class:'pop',style:d(1.4)});
 o+=G(R(820,60,140,232,{fill:WH,stroke:INK,'stroke-width':2.4}),{class:'pop',style:d(.4)});
 o+=G(R(828,68,124,224,{fill:'#E6DCCB',stroke:INK,'stroke-width':2})+C(935,180,5,{fill:OK}),{class:'swing',style:d(1.6),'transform-origin':'828 180'});
 o+=G(R(200,286,800,6,{fill:'#B98A5E'}),{class:'slx',style:d(.1)});
 o+=lbl(980,120,'TRAP · DEUR · PLINT',1.8);return o};
S.huis=function(){var o='';
 o+=G(P('M260 120L600 20L940 120',lk({'stroke-width':3})),{class:'pop'});
 o+=G(R(280,120,640,172,{fill:'none',stroke:INK,'stroke-width':2.6}),{class:'pop',style:d(.1)});
 o+=G(P('M280 206H920M600 120V292M440 206V292M760 120V206',{stroke:INK,'stroke-width':2}),{class:'pop',style:d(.3)});
 var rooms=[[282,122,316,82,'#E9E1D2','SLAAPKAMER'],[602,122,156,82,'#DCE6EE','BADKAMER'],[762,122,156,82,'#EFE9DF','BUREAU'],[282,208,156,82,'#D9D3C8','HAL'],[442,208,156,82,'#F2E6CF','KEUKEN'],[602,208,316,82,'#E8DCC8','LEEFRUIMTE']];
 rooms.forEach(function(r,i){o+=G(R(r[0],r[1],r[2],r[3],{fill:r[4]}),{class:'wipe',style:d(.8+i*.35)})+G(T(r[0]+10,r[1]+20,r[5],{fill:INK,'font-size':10,'font-family':'Geist Mono,monospace','letter-spacing':1}),{class:'pop',style:d(1+i*.35)})});
 o+=G(C(900,60,22,{fill:OK})+P('M890 60l7 7 14-14',lk({stroke:INK,'stroke-width':3})),{class:'pop',style:d(3.2)});
 o+=lbl(300,320-12,'VAN CASCO TOT SLEUTEL',2.8);return o};
/* ---------- extra scènes: werkwijze, doelgroepen, over ons ---------- */
function tr(nl,fr,en){var l=(document.documentElement.lang||'nl').slice(0,2);return l==='fr'?fr:l==='en'?en:nl}
function person(x,y,del,cls){return G(C(x,y-92,13,{fill:WH,stroke:INK,'stroke-width':2.2})+P('M'+(x-18)+' '+(y-22)+'q2-52 18-58q16 6 18 58z',lk({fill:INK}))+P('M'+(x-8)+' '+(y-22)+'l-4 22M'+(x+8)+' '+(y-22)+'l4 22',lk({'stroke-width':3.2})),{class:cls||'slx',style:d(del||0)})}
S.bezoek=function(){var o='';
 o+=draw('M640 292V150L820 60L1000 150V292',.1,{'stroke-width':2.6})+draw('M600 170L820 50L1040 170',.4,{'stroke-width':2.6});
 o+=G(R(680,190,90,102,{fill:KA,stroke:INK,'stroke-width':2.2})+R(860,180,100,64,{fill:'#DCE6EE',stroke:INK,'stroke-width':2.2})+P('M910 180v64M860 212h100',lk({'stroke-width':1.6})),{class:'pop',style:d(.7)});
 o+=person(420,292,.3);
 o+=G(R(436,196,30,40,{rx:3,fill:WH,stroke:INK,'stroke-width':2})+P('M443 208h16M443 216h16M443 224h10',lk({'stroke-width':1.4})),{class:'pop',style:d(.9)});
 o+=G(R(470,262,170,10,{rx:2,fill:OK,stroke:INK,'stroke-width':1.4}),{class:'growx',style:d(1.2)});
 for(var i=0;i<9;i++)o+=G(P('M'+(484+i*18)+' 262v'+(i%2?5:8),{stroke:INK,'stroke-width':1.2}),{class:'pop',style:d(1.4+i*.05)});
 o+=G(R(250,70,240,74,{rx:18,fill:WH,stroke:INK,'stroke-width':2})+P('M380 144l14 22 8-22',lk({fill:WH,'stroke-width':2}))+P('M276 98h150M276 116h110',lk({stroke:ST,'stroke-width':6})),{class:'pop',style:d(1.8)});
 o+=G(C(1060,90,24,{fill:OK})+P('M1049 90l8 8 15-15',lk({'stroke-width':3})),{class:'pop',style:d(2.3)});
 o+=lbl(560,316,tr('GRATIS · VRIJBLIJVEND','GRATUIT · SANS ENGAGEMENT','FREE · NO OBLIGATION'),2);return o};
S.offerte=function(){var o='',rows=6;
 o+=G(R(430,24,340,262,{rx:8,fill:WH,stroke:INK,'stroke-width':2.4})+P('M730 24v28h40',lk({fill:KA})),{class:'pop'});
 o+=G(R(456,46,120,20,{rx:4,fill:INK})+T(466,61,tr('OFFERTE','DEVIS','QUOTE'),{fill:OK,'font-size':12,'font-family':'Geist Mono,monospace','letter-spacing':1.5}),{class:'pop',style:d(.3)});
 for(var i=0;i<rows;i++){var y=92+i*26;o+=G(R(456,y,150+((i*37)%90),8,{rx:4,fill:ST}),{class:'growx',style:d(.5+i*.22)})+G(R(690,y-2,54,12,{rx:3,fill:i%2?OK:RO}),{class:'pop',style:d(.7+i*.22)})+P('M456 '+(y+15)+'H744',{stroke:'rgba(31,36,33,.12)','stroke-width':1})}
 o+=G(P('M456 252H744',lk({'stroke-width':2}))+R(650,260,94,16,{rx:3,fill:INK}),{class:'pop',style:d(1.9)});
 o+=G(C(820,228,40,{fill:'none',stroke:RO,'stroke-width':3,'stroke-dasharray':'5 4'})+P('M802 228l12 12 22-22',lk({stroke:RO,'stroke-width':4})),{class:'pop',style:d(2.3)});
 o+=G(P('M300 250l90-150',lk({'stroke-width':6,stroke:INK}))+P('M386 106l10-16 6 4-8 16z',lk({fill:OK})),{class:'slx',style:d(.2)});
 o+=lbl(170,60,tr('ELK ONDERDEEL APART','CHAQUE POSTE À PART','EVERY ITEM LISTED'),1.2);return o};
S.planning=function(){var o='',rows=[[tr('AFBRAAK','DÉMOLITION','STRIP-OUT'),0,2,ST],[tr('TECHNIEKEN','TECHNIQUES','SERVICES'),1.5,2.5,BL],[tr('ISOLATIE','ISOLATION','INSULATION'),3.5,1.5,OK],[tr('CHAPE','CHAPE','SCREED'),4.5,1.5,'#C9B79A'],[tr('TEGELS','CARRELAGE','TILES'),5.5,1.5,RO],[tr('AFWERKING','FINITIONS','FINISHING'),6.5,1.5,INK]],x0=420,cw=80;
 o+=G(R(250,40,850,252,{rx:12,fill:WH,stroke:INK,'stroke-width':2}),{class:'pop'});
 for(var w=0;w<9;w++)o+=P('M'+(x0+w*cw)+' 48V280',{stroke:'rgba(31,36,33,.1)','stroke-width':1})+(w<8?T(x0+w*cw+10,40,(tr('W','S','W'))+(w+1),{fill:ST,'font-size':11,'font-family':'Geist Mono,monospace'}):'');
 rows.forEach(function(r,i){var y=60+i*36;o+=G(T(280,y+17,r[0],{fill:INK,'font-size':11,'font-family':'Geist Mono,monospace','letter-spacing':1}),{class:'pop',style:d(.2+i*.1)})+G(R(x0+r[1]*cw,y+3,r[2]*cw,20,{rx:10,fill:r[3]}),{class:'growx',style:d(.6+i*.35)})});
 o+='<g class="pl"><path d="M0 50V284" stroke="'+RO+'" stroke-width="2.4" stroke-dasharray="4 4"/><circle cy="50" r="6" fill="'+RO+'"/><animateTransform attributeName="transform" type="translate" values="'+x0+' 0;'+(x0+8*cw)+' 0" dur="7s" begin="1.6s" repeatCount="indefinite"/></g>';
 o+=G(C(1070,262,18,{fill:OK})+P('M1062 262l6 6 11-11',lk({'stroke-width':2.6})),{class:'pop',style:d(3)});
 return o};
S.sleutel=function(){var o='';
 o+=draw('M420 292V130L600 40L780 130V292',.1,{'stroke-width':2.6});
 o+=G(R(545,160,110,132,{fill:KA,stroke:INK,'stroke-width':2.4}),{class:'pop',style:d(.4)});
 o+='<g class="ms-door" style="'+d(1.6)+'">'+R(549,164,102,128,{fill:RO,stroke:INK,'stroke-width':2})+C(636,232,5,{fill:OK})+'</g>';
 o+=G(C(300,200,26,{fill:'none',stroke:INK,'stroke-width':5})+C(300,200,9,{fill:KA,stroke:INK,'stroke-width':2})+P('M326 200H420M396 200v18M408 200v12',lk({'stroke-width':5,stroke:INK})),{class:'slx',style:d(.6)});
 for(var i=0;i<10;i++){var a=i/10*6.283,r=120;o+=G(R(600+Math.cos(a)*r,130+Math.sin(a)*r*.6,8,8,{rx:2,fill:[OK,RO,INK,BL][i%4],transform:'rotate('+(i*33)+')'}),{class:'pop',style:d(2.2+i*.06)})}
 o+=G(C(900,110,30,{fill:OK})+P('M886 110l10 10 18-18',lk({'stroke-width':3.4})),{class:'pop',style:d(2.6)});
 o+=lbl(820,180,tr('SAMEN NAGEKEKEN','VÉRIFIÉ ENSEMBLE','CHECKED TOGETHER'),2.8);return o};
S.winkel=function(){var o='';
 o+=G(R(340,60,520,232,{fill:WH,stroke:INK,'stroke-width':2.4}),{class:'pop'});
 o+=G(R(360,76,480,36,{rx:4,fill:INK})+T(380,100,tr('KANTOOR · WINKEL · PRAKTIJK','BUREAU · COMMERCE · CABINET','OFFICE · SHOP · PRACTICE'),{fill:OK,'font-size':13,'font-family':'Geist Mono,monospace','letter-spacing':1.5}),{class:'pop',style:d(.3)});
 for(var i=0;i<8;i++)o+=G(P('M'+(340+i*65)+' 120h65l-8 26h-49z',{fill:i%2?KA:OK,stroke:INK,'stroke-width':1.6}),{class:'drp',style:d(.5+i*.08)});
 o+=G(R(370,160,260,132,{fill:'#DCE6EE',stroke:INK,'stroke-width':2.2})+P('M500 160v132',lk())+R(680,170,140,122,{fill:KA,stroke:INK,'stroke-width':2.2}),{class:'pop',style:d(1)});
 o+=G(P('M396 180l40 40M420 176l60 60',{stroke:WH,'stroke-width':6,'stroke-linecap':'round'}),{class:'glint'});
 o+=G(C(1000,150,62,{fill:WH,stroke:INK,'stroke-width':2.6})+P('M1000 100v8M1000 192v8M950 150h8M1042 150h8',lk()),{class:'pop',style:d(1.3)})+'<g class="pl">'+P('M1000 150V112',lk({'stroke-width':3.6}))+'<animateTransform attributeName="transform" type="rotate" from="0 1000 150" to="360 1000 150" dur="6s" repeatCount="indefinite"/></g><g class="pl">'+P('M1000 150h28',lk({'stroke-width':3.6,stroke:RO}))+'<animateTransform attributeName="transform" type="rotate" from="0 1000 150" to="360 1000 150" dur="60s" repeatCount="indefinite"/></g>';
 o+=lbl(930,250,tr('PLANNING VASTGELEGD','PLANNING FIXÉ','SCHEDULE FIXED'),1.8);return o};
S.blok=function(){var o='',F=5,N=6;
 o+=G(R(420,292-F*46-10,N*58+20,F*46+10,{fill:WH,stroke:INK,'stroke-width':2.4}),{class:'growy',style:'transform-origin:bottom'});
 for(var f=0;f<F;f++)for(var n=0;n<N;n++){var x=434+n*58,y=292-(f+1)*46+6;o+=G(R(x,y,40,30,{rx:2,fill:'#DCE6EE',stroke:INK,'stroke-width':1.4}),{class:'pop',style:d(.6+f*.18+n*.04)})+G(R(x+2,y+2,36,26,{fill:OK,opacity:.85}),{class:'fade',style:d(2+((f*7+n*3)%11)*.18)})}
 o+=draw('M220 292V40H900',.2,{'stroke-width':3})+draw('M220 40L300 20M220 70l40-30',.4,{'stroke-width':2});
 o+='<g class="swing" style="transform-origin:760px 40px">'+P('M760 40v90',lk({'stroke-width':1.6}))+R(740,130,40,24,{rx:3,fill:OK,stroke:INK,'stroke-width':1.6})+'</g>';
 o+=lbl(860,120,tr('FASE PER FASE','PHASE PAR PHASE','PHASE BY PHASE'),2.2);return o};
S.blauw=function(){var o='';
 o+=G(R(250,24,460,262,{rx:10,fill:'#DCE6EE',stroke:INK,'stroke-width':2}),{class:'pop'});
 for(var i=1;i<12;i++)o+=P('M'+(250+i*40)+' 24V286',{stroke:'rgba(79,134,198,.25)','stroke-width':1});
 for(i=1;i<7;i++)o+=P('M250 '+(24+i*40)+'H710',{stroke:'rgba(79,134,198,.25)','stroke-width':1});
 o+=draw('M300 250V90H520V170H660V250Z',.4,{stroke:BL,'stroke-width':3})+draw('M410 90V250M300 170H520',.9,{stroke:BL,'stroke-width':2})+draw('M300 268H660M300 262v12M660 262v12',1.3,{stroke:INK,'stroke-width':1.4});
 o+=G(T(440,284,'12,00 m',{fill:INK,'font-size':11,'font-family':'Geist Mono,monospace'}),{class:'pop',style:d(1.6)});
 o+=draw('M760 160H880',1.7,{'stroke-width':3,stroke:RO})+G(P('M868 148l14 12-14 12',lk({'stroke-width':3,stroke:RO})),{class:'pop',style:d(2.1)});
 o+=G(R(930,150,180,142,{fill:WH,stroke:INK,'stroke-width':2.4})+P('M910 160L1020 80L1130 160',lk({'stroke-width':2.6}))+R(950,190,46,46,{fill:'#DCE6EE',stroke:INK,'stroke-width':2})+R(1040,214,46,78,{fill:RO,stroke:INK,'stroke-width':2}),{class:'up',style:d(2.3)});
 o+=lbl(930,60,tr('ZOALS GETEKEND','TEL QUE DESSINÉ','AS DRAWN'),2.6);return o};
S.mat=function(){var o='';
 o+=G(R(330,270,420,22,{fill:'#C9B79A',stroke:INK,'stroke-width':2})+P('M350 292v-22M540 292v-22M730 292v-22',lk()),{class:'pop'});
 for(var r=0;r<3;r++)for(var i=0;i<4;i++)o+=G(R(344+i*46,240-r*30,42,28,{rx:2,fill:RO,stroke:INK,'stroke-width':1.6}),{class:'drp',style:d(.3+r*.25+i*.06)});
 for(i=0;i<6;i++)o+=G(R(560,252-i*12,170,10,{rx:1,fill:i%2?'#E9E1D2':'#D9D3C8',stroke:INK,'stroke-width':1.2}),{class:'drp',style:d(.9+i*.12)});
 o+=G(R(870,190,80,102,{rx:6,fill:WH,stroke:INK,'stroke-width':2.4})+R(870,220,80,34,{fill:OK})+P('M880 190q30-30 60 0',lk()),{class:'drp',style:d(1.7)});
 o+=G(R(990,160,26,132,{fill:'#C9B79A',stroke:INK,'stroke-width':1.6})+R(1022,140,26,152,{fill:'#D8C7A6',stroke:INK,'stroke-width':1.6}),{class:'up',style:d(2)});
 o+=lbl(360,70,tr('MERKEN OP UW OFFERTE','MARQUES SUR VOTRE DEVIS','BRANDS ON YOUR QUOTE'),2.4);return o};
S.jaren=function(){var o='';
 o+=G(R(120,226,960,40,{rx:6,fill:OK,stroke:INK,'stroke-width':2.2}),{class:'unroll'});
 for(var i=0;i<=30;i++)o+=G(P('M'+(140+i*30)+' 226v'+(i%5?10:20),{stroke:INK,'stroke-width':1.4}),{class:'pop',style:d(.4+i*.04)})+(i%5===0?G(T(134+i*30,262,String(i),{fill:INK,'font-size':11,'font-family':'Geist Mono,monospace'}),{class:'pop',style:d(.5+i*.04)}):'');
 o+=G(R(1040,186,120,80,{rx:10,fill:INK})+C(1080,226,22,{fill:'none',stroke:OK,'stroke-width':3}),{class:'pop',style:d(.1)});
 o+=G(T(1092,160,'30+',{fill:RO,'font-size':54,'font-weight':700,'font-family':'Archivo,Geist,sans-serif','text-anchor':'middle'}),{class:'pop',style:d(1.8)});
 o+=draw('M260 200V120L360 70L460 120V200',1,{'stroke-width':2.4})+draw('M600 200V100L720 50L840 100V200',1.4,{'stroke-width':2.4,stroke:RO});
 o+=lbl(130,60,tr('SINDS MEER DAN 25 JAAR','DEPUIS PLUS DE 25 ANS','FOR OVER 25 YEARS'),2);return o};
var MAP={'totaalrenovatie':'huis','renovatie-per-ruimte':'huis','interieurafwerking':'huis','beton-chape':'chape','uitbreiding-aanbouw':'aanbouw','afbraak-strippen':'afbraak',
 'dakwerken':'dak','hellende-daken':'dak','platte-daken':'plat','dakisolatie':'isol','isolatie':'isol','dakgoten-dakramen':'goot','gevelrenovatie':'gevel','buitenschilderwerk-gevels':'gevel:paint',
 'ramen-deuren':'raam','verandas':'veranda','buitenaanleg':'buiten','elektriciteit':'elek','elektriciteit-vernieuwen':'elek:new',
 'loodgieterij-sanitair':'water','verwarming-ventilatie':'water:heat','badkamerrenovatie':'bad','keukenrenovatie':'keuken','binnenschrijnwerk':'schrijn','gyproc-gipsplaten':'gyproc',
 'afwerking-plamuren':'plamuur','tegelen':'tegel','vloeren':'vloer','schilderwerken':'verf','behangen':'behang'};
window.MSANIM={map:MAP,scenes:S};
function render(el){var key=el.getAttribute('data-anim')||'',m=(MAP[key]||key||'huis').split(':'),f=S[m[0]]||S.huis;
 el.innerHTML='<svg viewBox="0 0 1200 330" role="img" aria-hidden="true" preserveAspectRatio="xMidYMax meet">'+ground()+f(m[1])+'</svg>';
 if(!('IntersectionObserver' in window)){el.classList.add('go');return}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){el.classList.add('go');io.disconnect()}})},{threshold:.25});io.observe(el)}
function boot(){[].forEach.call(document.querySelectorAll('.ms-anim[data-anim]'),function(el){if(!el.firstChild)render(el)})}
document.addEventListener('kdlang',function(){[].forEach.call(document.querySelectorAll('.ms-anim[data-anim]'),function(el){var g=el.classList.contains('go');el.innerHTML='';render(el);if(g)el.classList.add('go')})});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* dienst-hero cine + voor/na */
(function(){function run(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.ms-cine').forEach(function(c){
  var F=c.querySelectorAll('.cf'),n=F.length,i=0,t=null,vis=false,ph=c.classList.contains('ph'),D=ph?3800:3400;c.style.setProperty('--d',D+'ms');
  function chips(){return c.querySelectorAll('.cs button')}
  function show(k,user){i=(k+n)%n;F.forEach(function(f,j){f.classList.toggle('on',j===i);if(j===i){f.style.animation='none';f.offsetWidth;f.style.animation=''}});
    chips().forEach(function(b,j){b.classList.toggle('on',j===i);b.classList.toggle('done',j<i);var x=b.querySelector('i');if(x){x.style.display='none';x.offsetWidth;x.style.display=''}});
    clearTimeout(t);if(!RM&&vis)t=setTimeout(function(){show(i+1)},D+(i===n-1?1400:0))}
  c.addEventListener('click',function(ev){var b=ev.target.closest('.cs button');if(b){show(+b.dataset.i,1)}});
  document.addEventListener('kdlang',function(){show(i)});
  if(RM)c.classList.add('still');
  // eerste twee frames meteen laden, rest na eerste beeld
  new IntersectionObserver(function(es){es.forEach(function(e){vis=e.isIntersecting;c.classList.toggle('paused',!vis);if(vis)show(i);else clearTimeout(t)})},{threshold:.25}).observe(c);
  show(0);
});
document.querySelectorAll('.ms-vn').forEach(function(v){var r=v.querySelector('input');function set(x){v.style.setProperty('--x',x+'%')}
  r.addEventListener('input',function(){set(r.value);v.dataset.t=1});
  if(!RM)new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting&&!v.dataset.t){o.disconnect();var s=performance.now();(function f(now){var p=(now-s)/2200;if(p>1||v.dataset.t)return;var x=50+Math.sin(p*Math.PI*2)*22;set(x.toFixed(1));r.value=x;requestAnimationFrame(f)})(s)}})},{threshold:.5}).observe(v);
});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();

/* levende secties: tijdlijn die meegroeit, tellers, kantelende kaarten */
(function(){
function tl(){[].forEach.call(document.querySelectorAll('.dv-seq.ms-tl'),function(el){var r=el.getBoundingClientRect(),vh=innerHeight;var p=Math.max(0,Math.min(1,(vh*.85-r.top)/(r.height+vh*.45)));el.style.setProperty('--p',(p*100).toFixed(1)+'%');var k=el.querySelectorAll(':scope>div');[].forEach.call(k,function(d,i){d.classList.toggle('lit',p*k.length>i+.15)})})}
addEventListener('scroll',tl,{passive:true});addEventListener('resize',tl);document.addEventListener('DOMContentLoaded',tl);setTimeout(tl,300);
function cnt(){if(!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,n=el.getAttribute('data-n');if(!/^\d+$/.test(n))return;var t=+n,s=performance.now(),from=t===0?9:0;(function f(now){var q=Math.min(1,(now-s)/900);el.textContent=Math.round(from+(t-from)*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(f)})(s)})},{threshold:.6});[].forEach.call(document.querySelectorAll('.ms-n[data-n]'),function(el){io.observe(el)})}
document.addEventListener('DOMContentLoaded',cnt);if(document.readyState!=='loading')cnt();
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){document.addEventListener('pointermove',function(ev){var c=ev.target.closest&&ev.target.closest('#kd-root .dv-cards>div,#kd-root .dv-cards>a');if(!c)return;var r=c.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;c.style.transform='perspective(800px) rotateX('+(-y*7).toFixed(2)+'deg) rotateY('+(x*9).toFixed(2)+'deg) translateY(-6px)'},{passive:true});
 document.addEventListener('pointerout',function(ev){var c=ev.target.closest&&ev.target.closest('#kd-root .dv-cards>div,#kd-root .dv-cards>a');if(c&&!c.contains(ev.relatedTarget))c.style.transform=''},{passive:true})}
})();
/* verhaal-tijdlijn: voortgang + actieve stap */
(function(){function run(){var S=document.querySelectorAll('.ms-story');if(!S.length)return;
function upd(){S.forEach(function(s){var r=s.getBoundingClientRect(),h=innerHeight,p=Math.min(1,Math.max(0,(h*.55-r.top)/r.height));s.style.setProperty('--p',p.toFixed(3));
s.querySelectorAll('.ms-st').forEach(function(st){var q=st.getBoundingClientRect();st.classList.toggle('on',q.top<h*.6)})})}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();

/* MELSON werkgebied: kaart (SVG) + zoekbalk. Antwerpen + 50 km = vast werkgebied, verder op aanvraag. */
(function(){
var C=[51.2194,4.4025];
// naam, postcode, lat, lon (gemeentecentrum, afgerond)
var T=[["Antwerpen",2000,51.2194,4.4025],["Berchem",2600,51.1925,4.4272],["Borgerhout",2140,51.2117,4.4389],["Deurne",2100,51.2208,4.4669],["Merksem",2170,51.2475,4.4475],["Hoboken",2660,51.1747,4.3478],["Wilrijk",2610,51.1683,4.3944],["Ekeren",2180,51.2803,4.4181],["Berendrecht",2040,51.3364,4.3264],
["Edegem",2650,51.1550,4.4433],["Mortsel",2640,51.1700,4.4567],["Kontich",2550,51.1336,4.4467],["Aartselaar",2630,51.1333,4.3833],["Hemiksem",2620,51.1450,4.3389],["Schelle",2627,51.1253,4.3394],["Boechout",2530,51.1597,4.4964],["Lint",2547,51.1269,4.4936],["Boom",2850,51.0878,4.3667],
["Niel",2845,51.1100,4.3333],["Rumst",2840,51.0811,4.4222],["Hove",2540,51.1544,4.4653],["Ranst",2520,51.1897,4.5600],["Wijnegem",2110,51.2275,4.5194],["Wommelgem",2160,51.2061,4.5222],["Schoten",2900,51.2522,4.5014],["Brasschaat",2930,51.2911,4.4917],["Kapellen",2950,51.3133,4.4333],["Stabroek",2940,51.3317,4.3700],
["Zwijndrecht",2070,51.2167,4.3333],["Kalmthout",2920,51.3867,4.4750],["Essen",2910,51.4669,4.4669],["Wuustwezel",2990,51.3917,4.5944],["Brecht",2960,51.3500,4.6333],["Schilde",2970,51.2408,4.5856],["Zoersel",2980,51.2683,4.7133],["Malle",2390,51.3000,4.7000],["Zandhoven",2240,51.2153,4.6614],["Nijlen",2560,51.1608,4.6697],
["Lier",2500,51.1314,4.5700],["Duffel",2570,51.0950,4.5089],["Mechelen",2800,51.0258,4.4776],["Bonheiden",2820,51.0256,4.5406],["Sint-Katelijne-Waver",2860,51.0667,4.5333],["Putte",2580,51.0558,4.6300],["Heist-op-den-Berg",2220,51.0753,4.7275],["Berlaar",2590,51.1167,4.6583],["Herenthout",2270,51.1394,4.7564],["Grobbendonk",2280,51.1903,4.7353],
["Herentals",2200,51.1767,4.8331],["Olen",2250,51.1453,4.8603],["Westerlo",2260,51.0897,4.9172],["Geel",2440,51.1658,4.9894],["Kasterlee",2460,51.2414,4.9661],["Turnhout",2300,51.3227,4.9447],["Vosselaar",2350,51.3083,4.8833],["Beerse",2340,51.3203,4.8597],["Oud-Turnhout",2360,51.3194,4.9819],["Hoogstraten",2320,51.4000,4.7600],
["Rijkevorsel",2310,51.3483,4.7600],["Lille",2275,51.2417,4.8250],["Vorselaar",2290,51.2017,4.7714],["Mol",2400,51.1914,5.1161],["Balen",2490,51.1683,5.1700],["Laakdal",2430,51.0833,5.0000],["Meerhout",2450,51.1308,5.0783],["Hulshout",2235,51.0753,4.7911],["Willebroek",2830,51.0606,4.3600],["Puurs-Sint-Amands",2870,51.0756,4.2886],
["Bornem",2880,51.1003,4.2433],["Temse",9140,51.1253,4.2142],["Beveren",9120,51.2117,4.2561],["Kruibeke",9150,51.1708,4.3100],["Sint-Niklaas",9100,51.1650,4.1428],["Stekene",9190,51.2097,4.0364],["Waasmunster",9250,51.1061,4.0844],["Hamme",9220,51.0997,4.1356],["Dendermonde",9200,51.0281,4.1011],["Lokeren",9160,51.1036,3.9933],
["Zele",9240,51.0656,4.0381],["Lebbeke",9280,50.9997,4.1350],["Buggenhout",9255,51.0156,4.2014],["Londerzeel",1840,51.0047,4.3017],["Kapelle-op-den-Bos",1880,50.9989,4.3606],["Zemst",1980,50.9833,4.4667],["Vilvoorde",1800,50.9281,4.4253],["Machelen",1830,50.9100,4.4400],["Grimbergen",1850,50.9347,4.3711],["Meise",1860,50.9389,4.3256],
["Brussel",1000,50.8467,4.3525],["Zaventem",1930,50.8833,4.4733],["Kampenhout",1910,50.9417,4.5556],["Haacht",3150,50.9772,4.6383],["Keerbergen",3140,51.0028,4.6328],["Tremelo",3120,50.9928,4.7069],["Boortmeerbeek",3190,50.9789,4.5747],["Leuven",3000,50.8798,4.7005],["Rotselaar",3110,50.9533,4.7167],["Aarschot",3200,50.9858,4.8364],
["Begijnendijk",3130,51.0197,4.7853],["Tienen",3300,50.8072,4.9381],["Diest",3290,50.9894,5.0506],["Aalst",9300,50.9378,4.0403],["Gent",9000,51.0543,3.7174],["Wetteren",9230,51.0033,3.8828],["Hasselt",3500,50.9307,5.3378],["Genk",3600,50.9658,5.5003],["Beringen",3580,51.0494,5.2261],["Bergen op Zoom (NL)",0,51.4950,4.2917],
["Roosendaal (NL)",0,51.5308,4.4653],["Breda (NL)",0,51.5719,4.7683],["Brugge",8000,51.2093,3.2247],["Oostende",8400,51.2154,2.9286],["Kortrijk",8500,50.8278,3.2647],["Namen",5000,50.4674,4.8720],["Luik",4000,50.6326,5.5797],["Charleroi",6000,50.4108,4.4446],["Bergen (Mons)",7000,50.4542,3.9567],["Waver",1300,50.7167,4.6111],["Halle",1500,50.7339,4.2347],["Ninove",9400,50.8283,4.0256],["Sint-Truiden",3800,50.8167,5.1833],["Tongeren",3700,50.7806,5.4647],["Lommel",3920,51.2306,5.3133],["Neerpelt",3910,51.2275,5.4244],["Eeklo",9900,51.1858,3.5642]];
function km(a,b){var R=6371,r=Math.PI/180,dl=(b[0]-a[0])*r,dg=(b[1]-a[1])*r,x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dg/2)*Math.sin(dg/2);return 2*R*Math.asin(Math.sqrt(x))}
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,'')}
var W=820,H=700,S=6.2;var BIG={'Mechelen':1,'Lier':1,'Brasschaat':1,'Kapellen':1,'Kontich':1,'Boom':1,'Willebroek':1,'Herentals':1,'Turnhout':1,'Geel':1,'Heist-op-den-Berg':1,'Sint-Niklaas':1,'Temse':1,'Dendermonde':1,'Lokeren':1,'Vilvoorde':1,'Brussel':1,'Leuven':1,'Aarschot':1,'Hoogstraten':1,'Essen':1,'Zoersel':1,'Malle':1,'Westerlo':1,'Mol':1,'Gent':1,'Aalst':1,'Hasselt':1,'Bornem':1,'Kalmthout':1,'Ranst':1,'Brecht':1,'Nijlen':1,'Putte':1,'Breda (NL)':1,'Bergen op Zoom (NL)':1}; // px per km
function xy(t){var dx=(t[3]-C[1])*111.32*Math.cos(C[0]*Math.PI/180),dy=(t[2]-C[0])*110.57;return [W/2+dx*S,H/2-dy*S]}
function L(){var l=(document.documentElement.lang||'nl').slice(0,2);return /^(nl|fr|en)$/.test(l)?l:'nl'}
var TX={nl:{ph:'Uw gemeente of postcode',go:'Check',in:'Binnen ons vaste werkgebied',inp:'{t} ligt op ongeveer {k} km van Antwerpen. Wij komen graag langs voor een gratis plaatsbezoek.',out:'Op aanvraag',outp:'{t} ligt op ongeveer {k} km van Antwerpen, buiten ons vaste werkgebied. Voor grotere opdrachten werken we ook verder: mail ons via info@melson.be.',no:'Niet gevonden. Probeer een gemeente of postcode, of mail ons via info@melson.be.',cta:'Plan een gratis plaatsbezoek →',mail:'Mail info@melson.be →',r:'vast werkgebied',l2:'op aanvraag',hint:'Tip: klik op een gemeente op de kaart.'},
fr:{ph:'Votre commune ou code postal',go:'Vérifier',in:'Dans notre zone fixe',inp:'{t} se trouve à environ {k} km d’Anvers. Nous venons volontiers pour une visite gratuite.',out:'Sur demande',outp:'{t} se trouve à environ {k} km d’Anvers, hors de notre zone fixe. Pour les grands projets, nous allons plus loin : écrivez-nous à info@melson.be.',no:'Introuvable. Essayez une commune ou un code postal, ou écrivez à info@melson.be.',cta:'Planifier une visite gratuite →',mail:'Écrire à info@melson.be →',r:'zone fixe',l2:'sur demande',hint:'Astuce : cliquez sur une commune.'},
en:{ph:'Your town or postcode',go:'Check',in:'Within our regular area',inp:'{t} is about {k} km from Antwerp. We’re happy to come for a free site visit.',out:'On request',outp:'{t} is about {k} km from Antwerp, outside our regular area. For larger projects we travel further: email info@melson.be.',no:'Not found. Try a town or postcode, or email info@melson.be.',cta:'Book a free site visit →',mail:'Email info@melson.be →',r:'regular area',l2:'on request',hint:'Tip: click a town on the map.'}};
function build(el){
 var g='';for(var x=0;x<=W;x+=S*10)g+='<path d="M'+x+' 0V'+H+'" stroke="rgba(31,36,33,.06)"/>';for(var y=0;y<=H;y+=S*10)g+='<path d="M0 '+y+'H'+W+'" stroke="rgba(31,36,33,.06)"/>';
 var rings='<circle cx="'+W/2+'" cy="'+H/2+'" r="'+50*S+'" fill="rgba(226,162,59,.10)" stroke="#E2A23B" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" class="wg-ring"/>'+
  '<circle cx="'+W/2+'" cy="'+H/2+'" r="'+25*S+'" fill="rgba(226,162,59,.07)" stroke="rgba(226,162,59,.55)" stroke-width="1.4"/>'+
  '<circle cx="'+W/2+'" cy="'+H/2+'" r="'+10*S+'" fill="rgba(226,162,59,.10)" stroke="rgba(226,162,59,.55)" stroke-width="1.4"/>';
 ['10 km','25 km','50 km'].forEach(function(t,i){var r=[10,25,50][i]*S;rings+='<text x="'+(W/2+r*0.707+6)+'" y="'+(H/2-r*0.707)+'" font-family="Geist Mono,monospace" font-size="11" fill="#A85A34" letter-spacing="1">'+t+'</text>'});
 // Schelde (benadering)
 var sch='<path d="M'+xy([0,0,51.40,4.25])+' C'+xy([0,0,51.33,4.29])+' '+xy([0,0,51.27,4.37])+' '+xy([0,0,51.23,4.39])+' S'+xy([0,0,51.17,4.33])+' '+xy([0,0,51.12,4.31])+' S'+xy([0,0,51.10,4.20])+' '+xy([0,0,51.06,4.17])+'" fill="none" stroke="#9DB8CF" stroke-width="7" stroke-linecap="round" opacity=".6"/>';
 var dots='',dotsB='';T.forEach(function(t,i){var p=xy(t),d=km(C,[t[2],t[3]]);if(p[0]<-20||p[0]>W+20||p[1]<-20||p[1]>H+20)return;var inn=d<=50;
  var gg='<g class="wg-t'+(inn?' in':'')+(BIG[t[0]]?' big':'')+'" data-i="'+i+'" tabindex="0" role="button" aria-label="'+t[0]+'" transform="translate('+p[0].toFixed(1)+' '+p[1].toFixed(1)+')"><circle r="'+(t[0]==='Antwerpen'?0:4)+'" fill="'+(inn?'#1F2421':'#8A918C')+'"/><text x="7" y="4" font-size="11" font-family="Geist,system-ui,sans-serif" fill="'+(inn?'#1F2421':'#6E716C')+'">'+(t[0]==='Antwerpen'?'':t[0])+'</text></g>';if(BIG[t[0]])dotsB+=gg;else dots+=gg});dots+=dotsB;
 var hq='<g transform="translate('+W/2+' '+H/2+')"><circle r="20" fill="#E2A23B" opacity=".25" class="wg-pulse"/><circle r="13" fill="#1F2421"/><path d="M-6.5 6V-1.5L0-6.5L6.5-1.5V6M-3.5 6V.5L0 3.5L3.5 .5V6" fill="none" stroke="#E2A23B" stroke-width="1.6" stroke-linejoin="round"/><text x="18" y="-12" font-family="Archivo,system-ui,sans-serif" font-weight="800" font-size="15" fill="#1F2421">Antwerpen</text></g>';
 var pin='<g class="wg-pin" style="display:none"><path d="M0 0c-9-12-14-18-14-25a14 14 0 1 1 28 0c0 7-5 13-14 25z" fill="#A85A34" stroke="#fff" stroke-width="2"/><circle cy="-25" r="5" fill="#fff"/></g>';
 el.innerHTML='<div class="wg-l"><form class="wg-f" role="search"><label class="wg-in"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input type="search" list="wgList" autocomplete="off"></label><button type="submit"></button><datalist id="wgList">'+T.map(function(t){return '<option value="'+t[0]+'">'+(t[1]||'')+'</option>'}).join('')+'</datalist></form><div class="wg-r" aria-live="polite"></div><div class="wg-leg"><span><i class="a"></i><b class="k1"></b></span><span><i class="b"></i><b class="k2"></b></span></div><p class="wg-hint"></p><div class="wg-c2"><div class="wg-c2-v"><svg viewBox="0 0 64 40" width="64" height="40" aria-hidden="true"><rect x="2" y="8" width="40" height="22" rx="3" fill="#E2A23B"/><path d="M42 14h10l8 8v8H42z" fill="#E2A23B"/><path d="M45 16h6l5 6h-11z" fill="#1F2421" opacity=".55"/><circle cx="14" cy="32" r="5" fill="#1F2421"/><circle cx="14" cy="32" r="2" fill="#F3EFE6"/><circle cx="50" cy="32" r="5" fill="#1F2421"/><circle cx="50" cy="32" r="2" fill="#F3EFE6"/><text x="22" y="23" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="8" fill="#1F2421">MELSON</text></svg><i></i></div><b class="wg-c2-h"><span data-ln="nl">Uw gemeente gevonden?</span><span data-ln="fr">Votre commune est dans la zone ?</span><span data-ln="en">Found your town?</span></b><p class="wg-c2-p"><span data-ln="nl">Plan meteen een gratis plaatsbezoek. Wij komen langs, meten alles op en u krijgt de prijs vooraf op papier.</span><span data-ln="fr">Planifiez une visite gratuite. Nous venons mesurer et vous recevez le prix par écrit à l’avance.</span><span data-ln="en">Book a free site visit. We come by, measure up and you get the price upfront on paper.</span></p><div class="wg-c2-a"><a class="p" href="/plaatsbezoek"><span data-ln="nl">Plan een gratis plaatsbezoek</span><span data-ln="fr">Planifier une visite gratuite</span><span data-ln="en">Book a free site visit</span> →</a><a class="s" href="tel:+32485915094">+32 485 91 50 94</a></div><div class="wg-c2-m"><span><span data-ln="nl">Antwerpen + 50 km</span><span data-ln="fr">Anvers + 50 km</span><span data-ln="en">Antwerp + 50 km</span></span><span><span data-ln="nl">Ma–vr 07:00–17:00</span><span data-ln="fr">Lu–ve 07:00–17:00</span><span data-ln="en">Mon–Fri 07:00–17:00</span></span><span>5,0 ★ Google</span></div></div></div>'+
  '<div class="wg-m"><svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid meet" aria-hidden="false">'+g+rings+sch+dots+hq+pin+'</svg></div>';
 var inp=el.querySelector('input'),res=el.querySelector('.wg-r'),svg=el.querySelector('svg'),pinEl=el.querySelector('.wg-pin');
 function lab(){var t=TX[L()];inp.placeholder=t.ph;el.querySelector('button').textContent=t.go;el.querySelector('.k1').textContent='≤ 50 km · '+t.r;el.querySelector('.k2').textContent='> 50 km · '+t.l2;el.querySelector('.wg-hint').textContent=t.hint}
 function show(t){var x=TX[L()];if(!t){res.innerHTML='<p class="wg-no">'+x.no+'</p>';pinEl.style.display='none';return}
  var d=Math.round(km(C,[t[2],t[3]])),ok=d<=50,p=xy(t);pinEl.style.display='';pinEl.setAttribute('transform','translate('+p[0].toFixed(1)+' '+p[1].toFixed(1)+')');
  [].forEach.call(svg.querySelectorAll('.wg-t.sel'),function(n){n.classList.remove('sel')});var me=svg.querySelector('.wg-t[data-i="'+T.indexOf(t)+'"]');if(me)me.classList.add('sel');
  res.innerHTML='<div class="wg-card '+(ok?'ok':'far')+'"><span class="wg-tag">'+(ok?x.in:x.out)+'</span><b>'+t[0]+(t[1]?' <small>'+t[1]+'</small>':'')+'</b><p>'+(ok?x.inp:x.outp).replace('{t}',t[0]).replace('{k}',d)+'</p><a class="wg-cta" href="'+(ok?'/plaatsbezoek':'mailto:info@melson.be?subject='+encodeURIComponent('Renovatie in '+t[0]))+'">'+(ok?x.cta:x.mail)+'</a></div>'}
 function find(q){var n=norm(q);if(!n)return null;var pc=/^\d{4}$/.test(q.trim())?+q.trim():0;
  if(pc){var best=null,bd=1e9;T.forEach(function(t){if(!t[1]||Math.floor(t[1]/100)!==Math.floor(pc/100))return;var dd=Math.abs(t[1]-pc);if(dd<bd){bd=dd;best=t}});return best}
  return T.filter(function(t){return norm(t[0])===n})[0]||T.filter(function(t){return norm(t[0]).indexOf(n)===0})[0]||T.filter(function(t){return norm(t[0]).indexOf(n)>=0})[0]||null}
 el.querySelector('form').addEventListener('submit',function(e){e.preventDefault();show(find(inp.value))});
 inp.addEventListener('change',function(){var t=find(inp.value);if(t)show(t)});
 svg.addEventListener('click',function(e){var g=e.target.closest('.wg-t');if(g){var t=T[+g.dataset.i];inp.value=t[0];show(t)}});
 svg.addEventListener('keydown',function(e){if(e.key==='Enter'){var g=e.target.closest('.wg-t');if(g){var t=T[+g.dataset.i];inp.value=t[0];show(t)}}});
 lab();if(el.dataset.town){inp.value=el.dataset.town;show(find(el.dataset.town))}new MutationObserver(function(){lab();if(inp.value)show(find(inp.value))}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}
function boot(){[].forEach.call(document.querySelectorAll('.ms-wg'),function(el){if(!el.firstChild)build(el)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
