(function(){
'use strict';
const G=9.81, RHO=1000, PATM=101325;
const $=(o)=>Object.entries(o).forEach(([k,v])=>{});
function setup(canvas,draw,initial){let current=initial;
 const paint=()=>{const w=Math.max(300,canvas.clientWidth||640),h=320,dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.height=h+'px';const c=canvas.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);draw(c,w,h,current)};
 if('ResizeObserver'in window)new ResizeObserver(paint).observe(canvas.parentElement);paint();return data=>{current=data;paint()};
}
function line(c,x1,y1,x2,y2,color='#2c7055',width=3){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function arrow(c,x1,y1,x2,y2,color='#287c5b',width=3){line(c,x1,y1,x2,y2,color,width);const a=Math.atan2(y2-y1,x2-x1),s=9;c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-s*Math.cos(a-.5),y2-s*Math.sin(a-.5));c.lineTo(x2-s*Math.cos(a+.5),y2-s*Math.sin(a+.5));c.closePath();c.fillStyle=color;c.fill()}
function label(c,x,y,t,size=13,color='#294d3e',align='center',weight='600'){c.fillStyle=color;c.font=weight+' '+size+'px system-ui,-apple-system,sans-serif';c.textAlign=align;c.fillText(String(t),x,y)}
function rounded(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}}
function tank(c,x,y,w,h,waterY){rounded(c,x,y,w,h,8,'#f9fcfa','#587d70');c.save();c.beginPath();c.rect(x+3,waterY,w-6,y+h-waterY-3);c.clip();const grd=c.createLinearGradient(0,waterY,0,y+h);grd.addColorStop(0,'#9bd9e9');grd.addColorStop(1,'#3d9fbe');c.fillStyle=grd;c.fillRect(x,waterY,w,y+h-waterY);line(c,x+3,waterY,x+w-3,waterY,'#2b8eae',2);c.restore()}
function pressureGauge(c,x,y,w,p,max,txt){rounded(c,x,y,w,12,6,'#e3ece6');rounded(c,x,y,w*Math.max(0,Math.min(1,p/max)),12,6,'#31916b');label(c,x+w/2,y+31,txt,12)}
function mount(canvas,kind,data,lang){const ne=lang==='ne';const draw=drawers[kind];if(draw) return setup(canvas,(c,w,h,current)=>draw(c,w,h,current,ne),data);}
const drawers={
 pen(c,w,h,d,ne){
  const p1=d.force/(d.area/1e6),p2=d.force/(20/1e6),base=220;
  label(c,w/2,25,ne?'उही बल, फरक सम्पर्क क्षेत्रफल':'Same force, different contact areas',16);
  rounded(c,w*.18,base-35,w*.64,48,8,'#c8e2d0','#78a98a');
  const xs=[w*.34,w*.66],areas=[d.area,20];
  xs.forEach((x,i)=>{const width= i===0?Math.max(5,Math.min(70,d.area*1.5)):30;rounded(c,x-width/2,base-100,width,64,5,i===0?'#dba66c':'#c4a16f','#926b43');arrow(c,x,base-145,x,base-108,'#237b59',4);label(c,x,base-157,d.force.toFixed(1)+' N',13);label(c,x,base+35,areas[i]+' mm²',14);label(c,x,base+56,ne?'क्षेत्रफल':'Area',11,'#668074');});
  label(c,w*.34,90,ne?'टुप्पो':'Tip',14);label(c,w*.66,90,ne?'पछाडिको भाग':'Back',14);
  label(c,w*.34,125,(p1/1000).toFixed(1)+' kPa',16,'#17634e','center','800');label(c,w*.66,125,(p2/1000).toFixed(1)+' kPa',16,'#17634e','center','800');
  label(c,w/2,300,ne?'सानो क्षेत्रफलमा उही बलले बढी चाप दिन्छ':'The same force produces greater pressure over a smaller area',12);
 },
 brick(c,w,h,d,ne){
  const area=d.area/10000,p=d.weight/area,compression=d.compression||0,foamY=226,foamH=36,scale=foamH/.012;
  label(c,w/2,24,ne?'इँटाको तौल र सम्पर्क क्षेत्रफल':'Brick weight and contact area',16);
  const bw=d.area===20?72:d.area===50?116:160,bh=62,bx=w*.5-bw/2,by=foamY-bh+compression*scale;
  rounded(c,w*.13,foamY,w*.74,foamH,7,'#b9ddc5','#78a98a');
  for(let x=w*.16;x<w*.85;x+=22)line(c,x,foamY+9,x+10,foamY+26,'#8dbb9b',2);
  rounded(c,bx,by,bw,bh,6,'#d78c61','#985b3b');line(c,bx+5,by+bh*.52,bx+bw-5,by+bh*.52,'#b96c49',1);
  arrow(c,w/2,by-42,w/2,by-7,'#287c5b',4);label(c,w/2,by-50,d.weight.toFixed(0)+' N',13);
  label(c,w/2,286,(ne?'दबिएको फोम (मोडेल): ':'Foam compression (model): ')+(compression*1000).toFixed(1)+' mm',13);
  label(c,w/2,66,(p/1000).toFixed(2)+' kPa',20,'#17634e','center','800');
  label(c,w/2,88,ne?'औसत सम्पर्क चाप':'Average contact pressure',12);
  label(c,w/2,310,(ne?'फोमको प्रत्यास्थता: ':'Foam elastic modulus: ')+(d.stiffness||60)+' kPa (idealised)',10,'#6b8176');
 },
 jets(c,w,h,d,ne){
  const H=d.height/100,depth=d.depth/100,drop=Math.max(.001,H-depth),v=Math.sqrt(2*G*depth),flight=Math.sqrt(2*drop/G),range=v*flight,scale=Math.min(220/H,Math.max(110,w*.34/H)),tankX=60,tankY=35,tankW=105,tankH=245,ground=tankY+tankH,waterY=ground-H*scale,holeY=ground-drop*scale;
  label(c,w/2,24,ne?'पानीको धार: टोरिसेलीको नियम र प्रक्षेप्य गति':'Water jet: Torricelli’s law and projectile motion',15);
  tank(c,tankX,tankY,tankW,tankH,waterY);
  const holeX=tankX+tankW;
  c.beginPath();c.arc(holeX,holeY,5,0,Math.PI*2);c.fillStyle='#185f78';c.fill();
  const sx=holeX+5,sy=holeY; c.beginPath();c.moveTo(sx,sy);
  for(let t=0;t<=flight;t+=flight/40){const x=sx+v*t*scale,y=sy+.5*G*t*t*scale;c.lineTo(x,y)}
  c.strokeStyle='#168db5';c.lineWidth=4;c.stroke();
  const endX=sx+range*scale;line(c,40,ground,w-30,ground,'#718c7d',2);
  c.beginPath();c.arc(endX,ground-2,5,0,Math.PI*2);c.fillStyle='#168db5';c.fill();
  arrow(c,holeX+14,holeY-20,holeX+58,holeY-20,'#168db5',3);
  label(c,Math.min(w-60,endX),ground-18,range.toFixed(2)+' m',13,'#17634e');
  label(c,220,60,(v.toFixed(2)+' m/s'),14,'#17634e','left','800');
  label(c,220,82,ne?'निस्कने वेग':'Exit speed',11,'#617b6e','left');
  label(c,220,112,(depth*100).toFixed(0)+' cm',14,'#17634e','left','800');
  label(c,220,133,ne?'सतहबाट गहिराइ':'Depth below surface',11,'#617b6e','left');
  label(c,w/2,310,ne?'आदर्श अवस्था: हावाको प्रतिरोध छैन, धार तेर्सो निस्कन्छ':'Ideal model: no air resistance; water exits horizontally',10,'#6b8176');
 },
 glass(c,w,h,d,ne){
  const hcol=d.height/100,dp=d.sealed?RHO*G*hcol:0,force=dp*(d.area/10000),waterTop=65,cardY=240;
  label(c,w/2,24,ne?'उल्टो गिलास: चाप र बलको सन्तुलन':'Inverted glass: pressure and force balance',15);
  const gx=w*.34,gw=w*.32;
  c.beginPath();c.moveTo(gx,waterTop);c.lineTo(gx+12,cardY-5);c.lineTo(gx+gw-12,cardY-5);c.lineTo(gx+gw,waterTop);c.closePath();c.fillStyle='#d9eef1';c.fill();c.strokeStyle='#587d83';c.lineWidth=4;c.stroke();
  rounded(c,gx+8,waterTop+4,gw-16,cardY-waterTop-12,4,'#8fd0df');
  const cardYActual=d.released?278:cardY;rounded(c,gx-10,cardYActual-7,gw+20,12,4,d.released?'#d6a56f':'#9dabb0','#667a72');
  arrow(c,gx+gw/2,cardY+35,gx+gw/2,cardY+5,d.sealed?'#27835d':'#b34b43',4);
  arrow(c,gx+gw/2,cardY-35,gx+gw/2,cardY-2,'#c17b36',4);
  label(c,w/2,cardY+58,(force).toFixed(2)+' N '+(ne?'मोडेलको थाम्ने बल':'model holding force'),12,'#17634e');
  label(c,w/2,80,(dp/1000).toFixed(2)+' kPa '+(ne?'चाप अन्तर':'pressure difference'),13,'#17634e','center','800');
  label(c,w/2,300,d.sealed?(ne?'सील कायम: बाहिरी वायुमण्डलीय चापले पानीको तौल थाम्छ':'Seal intact: atmospheric pressure balances the water column'):(ne?'हावा छिरेको: चाप अन्तर हरायो':'Air leak: pressure difference is lost'),11,d.sealed?'#17634e':'#ad4b43');
 },
 can(c,w,h,d,ne){
  const T=d.temp,A=8.07131,B=1730.63,C=233.426,mmHg=Math.pow(10,A-B/(C+T)),pin=mmHg*133.322/1000,dp=Math.max(0,101.325-pin),ratio=dp/101.325;
  const cx=w*.5,cy=165,cw=105,ch=155,crush=ratio*22;
  label(c,w/2,24,ne?'चिसिँदा क्यानभित्रको जलवाष्प चाप':'Cooling: water-vapour pressure inside the can',15);
  rounded(c,cx-cw/2+crush,cy-ch/2,cw-2*crush,ch,12,'#d8e2df','#70867d');
  rounded(c,cx-cw/2+crush+10,cy-ch/2+14,cw-2*crush-20,ch-28,8,'#a8dce6','#7aaeb9');
  arrow(c,cx-cw/2-45,cy,cx-cw/2+crush-4,cy,'#287c5b',4);arrow(c,cx+cw/2+45,cy,cx+cw/2-crush+4,cy,'#287c5b',4);
  label(c,w/2,65,T.toFixed(0)+' °C',19,'#17634e','center','800');
  label(c,w/2,90,(pin).toFixed(1)+' kPa '+(ne?'भित्रको वाष्प चाप':'internal vapour pressure'),12);
  label(c,w/2,285,(dp).toFixed(1)+' kPa '+(ne?'बाहिरी र भित्री चापको अन्तर':'outside–inside pressure difference'),12,'#17634e');
  label(c,w/2,307,ne?'क्यानको वास्तविक खुम्चाइ सामग्री र आकारमा निर्भर हुन्छ':'Can deformation is schematic; real buckling depends on can strength and geometry',10,'#6b8176');
 },
 lung(c,w,h,d,ne){
  const delta=Math.abs(d.pressure)/(RHO*G),half=delta*1000/2,mid=184,scale=2.1,top=mid-half*scale,bottom=mid+half*scale,x1=w*.38,x2=w*.62;
  label(c,w/2,24,ne?'U-ट्युब म्यानोमिटर: श्वासको गेज चाप':'U-tube manometer: breathing gauge pressure',15);
  c.beginPath();c.moveTo(x1,65);c.lineTo(x1,mid+62);c.quadraticCurveTo(x1,mid+82,w/2,mid+82);c.quadraticCurveTo(x2,mid+82,x2,mid+62);c.lineTo(x2,65);c.strokeStyle='#617d73';c.lineWidth=7;c.lineJoin='round';c.stroke();
  const leftY=d.pressure>=0?top:bottom,rightY=d.pressure>=0?bottom:top;
  line(c,x1,leftY,x1,mid+60,'#4ca7c3',5);line(c,x2,rightY,x2,mid+60,'#4ca7c3',5);
  rounded(c,x1-10,mid+55,20,28,6,'#4ca7c3');rounded(c,x2-10,mid+55,20,28,6,'#4ca7c3');
  line(c,x1,65,x1,Math.min(mid-20,leftY),'#617d73',5);line(c,x2,65,x2,Math.min(mid-20,rightY),'#617d73',5);
  label(c,x1,48,ne?'फोक्सो':'Lungs',12);label(c,x2,48,ne?'वायुमण्डल':'Atmosphere',12);
  label(c,w/2,285,'Δh = '+(delta*100).toFixed(2)+' cm H₂O',16,'#17634e','center','800');
  label(c,w/2,307,(d.pressure>=0?'+':'')+d.pressure.toFixed(0)+' Pa '+(ne?'गेज चाप':'gauge pressure'),12);
 },
 liquid(c,w,h,d,ne){
  const depth=d.depth/100,p=RHO*G*depth,dh=p/(RHO*G),mid=195,scale=2.1,half=dh*100*scale/2,x1=w*.38,x2=w*.62;
  label(c,w/2,24,ne?'तरलको गहिराइ र U-ट्युबको तह अन्तर':'Liquid depth and U-tube level difference',15);
  tank(c,45,55,150,205,55);
  const fy=55+depth*4.1;line(c,195,fy,245,fy,'#567d83',4);label(c,125,42,ne?'पानीको सतह':'Water surface',11);
  const top=mid-half,bottom=mid+half;
  c.beginPath();c.moveTo(x1,70);c.lineTo(x1,mid+60);c.quadraticCurveTo(x1,mid+82,w/2,mid+82);c.quadraticCurveTo(x2,mid+82,x2,mid+60);c.lineTo(x2,70);c.strokeStyle='#617d73';c.lineWidth=7;c.stroke();
  line(c,x1,top,x1,mid+60,'#4ca7c3',5);line(c,x2,bottom,x2,mid+60,'#4ca7c3',5);
  label(c,w*.78,95,(d.depth).toFixed(0)+' cm',16,'#17634e','center','800');label(c,w*.78,118,ne?'गहिराइ':'Depth',11);
  label(c,w*.78,160,p.toFixed(0)+' Pa',16,'#17634e','center','800');label(c,w*.78,182,ne?'जलस्थैतिक चाप':'Hydrostatic pressure',11);
  label(c,w/2,295,'Δh = '+(dh*100).toFixed(1)+' cm',15,'#17634e','center','800');
 }
};
window.PressurePhysics={mount};
})();