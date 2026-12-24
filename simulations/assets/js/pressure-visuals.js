(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
const el=(tag,attrs={},parent)=>{const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));if(parent)parent.append(n);return n};
const text=(svg,x,y,value,size=12,fill='#355b4b',weight=600)=>{const n=el('text',{x,y,'font-size':size,fill,'font-weight':weight,'text-anchor':'middle'},svg);n.textContent=value;return n};
function base(host,label){
 host.textContent='';host.classList.add('science-visual');
 const svg=el('svg',{viewBox:'0 0 640 260',role:'img','aria-label':label,preserveAspectRatio:'xMidYMid meet'},host);
 el('rect',{x:1,y:1,width:638,height:258,rx:18,fill:'#f6fbf7',stroke:'#d9e9de'},svg);
 return svg;
}
function arrow(svg,x1,y1,x2,y2,color='#25805d',width=4){
 el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':width,'stroke-linecap':'round'},svg);
 const a=Math.atan2(y2-y1,x2-x1),len=11;
 el('path',{d:`M ${x2} ${y2} l ${-len*Math.cos(a-.5)} ${-len*Math.sin(a-.5)} l ${-len*Math.cos(a+.5)+len*Math.cos(a-.5)} ${-len*Math.sin(a+.5)+len*Math.sin(a-.5)} z`,fill:color},svg);
}
function pen(host,d,lang){
 const s=base(host,lang==='ne'?'कलमको सम्पर्क क्षेत्रफल र बलको नमुना':'Pen contact area and applied force');
 el('path',{d:'M90 174 L230 174 L245 162 L245 190 L230 178 L90 178 Z',fill:'#d7e8dc'},s);
 const tip=d.area<=1, x=tip?245:220;
 el('rect',{x:tip?110:100,y:112,width:tip?120:140,height:32,rx:9,fill:'#e4bd64',stroke:'#a27b32','stroke-width':2},s);
 el('path',{d:tip?'M230 112 L254 128 L230 144 Z':'M100 112 L82 128 L100 144 Z',fill:'#9ca9a3',stroke:'#596c62','stroke-width':2},s);
 arrow(s,x,64,x,99);text(s,x,49,(d.force||1)+' N',16);
 text(s,360,117,lang==='ne'?'उही बल':'Same force',18);
 text(s,360,147,lang==='ne'?'सानो क्षेत्रफल → बढी चाप':'Smaller area → higher pressure',14);
 text(s,360,184,(d.area||1)+' mm²',19,'#17634e',800);
}
function brick(host,d,lang){
 const s=base(host,lang==='ne'?'फोममाथि राखिएको इँटाको नमुना':'Brick resting on a foam surface');
 const face=d.area===20? 'narrow':d.area===50?'side':'wide';
 el('path',{d:'M65 190 L350 190 L405 220 L120 220 Z',fill:'#b7d8c2',stroke:'#79a98a','stroke-width':2},s);
 for(let x=95;x<370;x+=38)el('path',{d:`M${x} 197 l18 13`,stroke:'#8ab99a','stroke-width':2},s);
 let p;
 if(face==='wide')p='M125 105 L310 105 L365 135 L180 135 Z M125 105 L180 135 L180 174 L125 144 Z M180 135 L365 135 L365 174 L180 174 Z';
 else if(face==='side')p='M160 76 L220 76 L345 146 L285 146 Z M160 76 L285 146 L285 183 L160 113 Z M285 146 L345 146 L345 183 L285 183 Z';
 else p='M190 58 L230 58 L345 123 L305 123 Z M190 58 L305 123 L305 202 L190 137 Z M305 123 L345 123 L345 202 L305 202 Z';
 const parts=p.split(' M');
 el('path',{d:parts[0],fill:'#d98b5c',stroke:'#9a5635','stroke-width':2},s);
 el('path',{d:'M'+parts[1],fill:'#bd704b',stroke:'#9a5635','stroke-width':2},s);
 el('path',{d:'M'+parts[2],fill:'#e9a579',stroke:'#9a5635','stroke-width':2},s);
 arrow(s,245,30,245,55,'#287c5b',4);
 text(s,475,105,(d.area||100)+' cm²',21,'#17634e',800);
 text(s,475,132,lang==='ne'?'सम्पर्क क्षेत्रफल':'Contact area',13);
 text(s,475,176,'20 N',20);
 text(s,475,199,lang==='ne'?'उही तौल':'Same weight',12);
 const button=document.createElement('button');button.type='button';button.className='visual-3d-button';button.textContent=lang==='ne'?'३D मा घुमाएर हेर्नुहोस्':'Explore in 3D';button.addEventListener('click',()=>threeBrick(host,d,lang,button));host.append(button);
}
async function threeBrick(host,d,lang,button){
 button.disabled=true;button.textContent=lang==='ne'?'३D नमुना लोड हुँदैछ…':'Loading 3D model…';
 try{
  const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js');
  host.textContent='';const holder=document.createElement('div');holder.className='three-stage';host.append(holder);
  const scene=new THREE.Scene();scene.background=new THREE.Color('#f6fbf7');
  const camera=new THREE.PerspectiveCamera(34,2,.1,100);camera.position.set(3.8,3,5);camera.lookAt(0,0,0);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(Math.max(280,host.clientWidth-24),220);holder.append(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0x789080,2));
  const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(4,6,5);scene.add(light);
  const geometry=new THREE.BoxGeometry(2.7,.85,1.35);
  const material=['#e6a06f','#c87850','#e9b08b'].map(color=>new THREE.MeshStandardMaterial({color,roughness:.72}));
  const mesh=new THREE.Mesh(geometry,material);scene.add(mesh);
  const floor=new THREE.Mesh(new THREE.BoxGeometry(5,.08,3),new THREE.MeshStandardMaterial({color:'#b9d9c4'}));floor.position.y=-.52;scene.add(floor);
  let down=false,lastX=0,lastY=0;
  renderer.domElement.setAttribute('aria-label',lang==='ne'?'माउस वा औँलाले तानेर इँटालाई घुमाउनुहोस्':'Drag to rotate the 3D brick');
  renderer.domElement.addEventListener('pointerdown',e=>{down=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId)});
  renderer.domElement.addEventListener('pointerup',()=>down=false);
  renderer.domElement.addEventListener('pointermove',e=>{if(!down)return;mesh.rotation.y+=(e.clientX-lastX)*.012;mesh.rotation.x+=(e.clientY-lastY)*.012;lastX=e.clientX;lastY=e.clientY;renderer.render(scene,camera)});
  const resize=()=>{const w=Math.max(260,host.clientWidth-24);renderer.setSize(w,220);camera.aspect=w/220;camera.updateProjectionMatrix();renderer.render(scene,camera)};
  if('ResizeObserver'in window)new ResizeObserver(resize).observe(host);
  renderer.render(scene,camera);
  const caption=document.createElement('p');caption.className='visual-caption';caption.textContent=lang==='ne'?'औँला वा माउसले तानेर इँटालाई घुमाउनुहोस्।':'Drag with a finger or mouse to rotate the brick.';holder.append(caption);
 }catch(error){render(host,'brick',d,lang);const note=document.createElement('p');note.className='visual-caption';note.textContent=lang==='ne'?'३D लोड भएन; २D नमुना देखाइएको छ।':'3D could not load; the 2D model is shown.';host.append(note);}
}
function jets(host,d,lang){
 const s=base(host,lang==='ne'?'पानीको गहिराइ र धारको दूरी':'Water depth and jet reach');
 el('rect',{x:90,y:42,width:210,height:178,rx:5,fill:'#d9eff4',stroke:'#5c8791','stroke-width':3},s);
 el('rect',{x:93,y:72,width:204,height:145,fill:'#8dcbd8',opacity:.55},s);
 [95,145,195].forEach((y,i)=>{el('circle',{cx:300,cy:y,r:5,fill:'#386f7a'},s);const reach=45+((220-y)/3);el('path',{d:`M300 ${y} Q${300+reach*.45} ${y+15} ${300+reach} ${y+42}`,fill:'none',stroke:'#248cb0','stroke-width':4,'stroke-linecap':'round',opacity:i===2?1:.55});});
 const y=72+Math.min(130,Math.max(0,(d.depth-2)/18*130));
 el('line',{x1:90,y1:y,x2:300,y2:y,stroke:'#17634e','stroke-width':2,'stroke-dasharray':'5 5'});
 text(s,460,90,(d.depth||5)+' cm',22,'#17634e',800);
 text(s,460,120,lang==='ne'?'छानिएको गहिराइ':'Selected depth',13);
 text(s,460,166,Math.round(1000*9.8*(d.depth||5)/100)+' Pa',20);
 text(s,460,192,lang==='ne'?'अनुमानित चाप':'Estimated pressure',13);
}
function glass(host,d,lang){
 const s=base(host,lang==='ne'?'उल्टो गिलास र कार्डको चाप सन्तुलन नमुना':'Inverted glass and card pressure-balance model');
 el('path',{d:'M170 55 L290 55 L275 175 L185 175 Z',fill:'#d8edf0',stroke:'#56858b','stroke-width':4},s);
 el('path',{d:'M176 94 L284 94 L275 174 L185 174 Z',fill:'#83c6d2',opacity:.65},s);
 el('rect',{x:157,y:175,width:146,height:10,rx:3,fill:'#d5a96c',stroke:'#946c3d','stroke-width':2},s);
 arrow(s,230,220,230,192,'#27805e',4);
 arrow(s,125,165,125,115,'#27805e',4);arrow(s,335,165,335,115,'#27805e',4);
 text(s,460,100,lang==='ne'?'वायुमण्डलीय चाप':'Atmospheric pressure',15);
 text(s,460,130,d.released?(lang==='ne'?'कार्ड थामिएको छ':'Card supported'):(lang==='ne'?'हातले थामिएको':'Hand supports card'),13,'#17634e',800);
 text(s,460,176,lang==='ne'?'चापको अन्तर':'Pressure difference',14);
}
function can(host,d,lang){
 const s=base(host,lang==='ne'?'चिसिँदा क्यानभित्रको चाप घट्ने नमुना':'Can pressure changes during cooling');
 const squeeze=(d.cooling||0)/100*12;
 el('path',{d:`M190 62 Q${170+squeeze} 62 ${180+squeeze} 84 L${190+squeeze} 185 Q${240-squeeze} 205 ${290-squeeze} 185 L${300-squeeze} 84 Q${310-squeeze} 62 290 62 Z`,fill:'#dce5e2',stroke:'#71857d','stroke-width':4},s);
 el('ellipse',{cx:240,cy:65,rx:50-squeeze*.3,ry:10,fill:'#b8c8c2',stroke:'#71857d','stroke-width':3},s);
 arrow(s,115,120,170,120,'#d17b43',4);arrow(s,365,120,310,120,'#d17b43',4);
 text(s,475,90,(101-(d.cooling||0)*.9).toFixed(0)+' kPa',20,'#17634e',800);
 text(s,475,117,lang==='ne'?'भित्री चाप':'Internal pressure',13);
 text(s,475,170,Math.round(d.cooling||0)+'%',21,'#b76c3d',800);
 text(s,475,194,lang==='ne'?'चिस्याउने मात्रा':'Cooling level',13);
}
function manometer(host,d,lang,liquid=false){
 const s=base(host,lang==='ne'?'U-ट्युब म्यानोमिटरको नमुना':'U-tube manometer model');
 el('path',{d:'M175 65 L175 170 Q175 225 240 225 Q305 225 305 170 L305 65',fill:'none',stroke:'#7c9ca0','stroke-width':18,'stroke-linecap':'round'},s);
 const h=Math.min(90,Math.abs(d.pressure||d.depth||0)*.12);
 el('path',{d:`M175 ${170-h/2} L175 170 Q175 225 240 225 Q305 225 305 170 L305 ${170+h/2}`,fill:'none',stroke:'#49a6c2','stroke-width':10,'stroke-linecap':'round'},s);
 arrow(s,175,52,175,85,'#25805d',3);arrow(s,305,52,305,85,'#25805d',3);
 text(s,460,100,liquid?(d.depth||0)+' cm':(d.pressure||0)+' Pa',21,'#17634e',800);
 text(s,460,130,lang==='ne'?'दिइएको अवस्था':'Input setting',13);
 text(s,460,178,(h/2).toFixed(1)+' cm',20);
 text(s,460,202,lang==='ne'?'तहको देखाइएको अन्तर':'Illustrative level offset',13);
}
function liquid(host,d,lang){
 const s=base(host,lang==='ne'?'पानीभित्र फनेल र U-ट्युब नमुना':'Submerged funnel and U-tube model');
 el('rect',{x:60,y:40,width:250,height:180,rx:7,fill:'#c6e7ed',opacity:.7,stroke:'#6597a1','stroke-width':2},s);
 el('path',{d:'M175 70 L175 110 L150 150 Q175 168 200 150 L175 110',fill:'#d8e7e4',stroke:'#547f78','stroke-width':3},s);
 el('path',{d:'M175 150 L175 180 L250 180 L250 220',fill:'none',stroke:'#4c9db2','stroke-width':5},s);
 text(s,450,92,(d.depth||0)+' cm',22,'#17634e',800);
 text(s,450,122,lang==='ne'?'फनेलको गहिराइ':'Funnel depth',13);
 text(s,450,174,Math.round(1000*9.8*(d.depth||0)/100)+' Pa',20);
 text(s,450,198,lang==='ne'?'जलस्थैतिक चाप':'Hydrostatic pressure',13);
}
function render(host,kind,data={},lang='en'){
 host.dataset.visual=kind;
 if(kind==='pen')pen(host,data,lang);
 else if(kind==='brick')brick(host,data,lang);
 else if(kind==='jets')jets(host,data,lang);
 else if(kind==='glass')glass(host,data,lang);
 else if(kind==='can')can(host,data,lang);
 else if(kind==='lung')manometer(host,data,lang,false);
 else if(kind==='liquid')liquid(host,data,lang);
}
window.PressureVisuals={render};
})();