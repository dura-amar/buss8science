(function(){
const states={};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=(o,l)=>esc(o?.[l]||o?.en||'');
const labels={
 en:{stage:'Interactive model',controls:'Change the experiment',observations:'Your observations',step:'Action',result:'Reading',conclusion:'Conclusion',unlock:'Reveal conclusion',locked:'Try at least one control to unlock the conclusion.',quiz:'Check your understanding',check:'Check answers',materials:'Materials',objective:'Objective',procedure:'Explore the model',model:'Model reading',force:'Applied force',area:'Contact area',pressure:'Relative pressure',wide:'Broad face',narrow:'Narrow face',tip:'Pen tip',back:'Pen back',depth:'Water depth',invert:'Invert glass',reset:'Reset model',sealed:'Card is supporting the glass',notsealed:'Card is not supporting the glass',inside:'Inside pressure',outside:'Outside pressure',difference:'Pressure difference',exhale:'Exhale',inhale:'Inhale',neutral:'Normal',position:'Sensor depth',none:'No observations yet. Change a control to record one.',correct:'Correct — well done!',incorrect:'Not quite. Review the model and try again.',safety:'Safety note',reach:'Jet reach (model)',level:'Level difference',pressureUnit:'Indicative pressure',notReplacement:'This is a simplified model. Values are illustrative, not textbook measurements.'},
 ne:{stage:'अन्तरक्रियात्मक नमुना',controls:'प्रयोग परिवर्तन गर्नुहोस्',observations:'तपाईंका अवलोकन',step:'क्रियाकलाप',result:'मापन',conclusion:'निष्कर्ष',unlock:'निष्कर्ष हेर्नुहोस्',locked:'निष्कर्ष खुलाउन कम्तीमा एउटा नियन्त्रण परिवर्तन गर्नुहोस्।',quiz:'आफ्नो बुझाइ जाँच्नुहोस्',check:'उत्तर जाँच्नुहोस्',materials:'सामग्री',objective:'उद्देश्य',procedure:'नमुना अन्वेषण',model:'नमुना मापन',force:'लगाइएको बल',area:'सम्पर्क क्षेत्रफल',pressure:'सापेक्ष दबाब',wide:'फराकिलो सतह',narrow:'साँघुरो सतह',tip:'कलमको टुप्पो',back:'कलमको पछाडि',depth:'पानीको गहिराइ',invert:'गिलास उल्ट्याउनुहोस्',reset:'नमुना पुनः सुरु',sealed:'कार्डले गिलासलाई अड्याएको छ',notsealed:'कार्डले गिलासलाई अड्याएको छैन',inside:'भित्री दबाब',outside:'बाहिरी दबाब',difference:'दबाबको अन्तर',exhale:'सास छोड्नुहोस्',inhale:'सास तान्नुहोस्',neutral:'सामान्य',position:'सेन्सरको गहिराइ',none:'अहिलेसम्म अवलोकन छैन। मापनका लागि नियन्त्रण परिवर्तन गर्नुहोस्।',correct:'ठीक उत्तर — धेरै राम्रो!',incorrect:'मिलेन। नमुना फेरि हेरेर प्रयास गर्नुहोस्।',safety:'सुरक्षा सूचना',reach:'धाराको दूरी (नमुना)',level:'सतहको अन्तर',pressureUnit:'संकेतात्मक दबाब',notReplacement:'यो सरल नमुना हो। यहाँका मानहरू उदाहरणका लागि हुन्, पाठ्यपुस्तकका मापन होइनन्।'}
};
function mount(root,cfg,lang){
 const t=labels[lang],s=states[cfg.id]||{attempts:0,history:[],revealed:false,mode:cfg.kind==='contact'?'tip':cfg.kind==='brick'?'wide':cfg.kind==='glass'?'upright':'',force:5,depth:50,pressure:60,breath:0};
 states[cfg.id]=s;
 const materials=cfg.materialsText?.[lang]||cfg.materialsText?.en||'';
 root.innerHTML=`
 <div class="lab-grid">
  <section class="panel">
   <div class="eyebrow">${t.stage} · ${esc(cfg.number)}</div><h2>${text(cfg.title,lang)}</h2><p class="muted">${text(cfg.subtitle,lang)}</p>
   <div class="experiment-stage" id="visual-stage" role="img" aria-label="${esc(cfg.title.en)}"></div>
   <h3>${t.controls}</h3><div id="control-area">${controls(cfg,s,t,lang)}</div>
   <div class="reading" id="reading"></div>
   <p class="muted" style="margin-top:12px">${t.notReplacement}</p>
  </section>
  <aside class="side-stack">
   <section class="panel"><div class="eyebrow">${t.objective}</div><p>${text(cfg.objective,lang)}</p><div class="eyebrow" style="margin-top:16px">${t.materials}</div><div class="materials"><span class="material">${materials}</span></div></section>
   <section class="panel"><div class="eyebrow">${t.procedure}</div><ol class="steps">${cfg.steps.map(x=>'<li>'+text(x,lang)+'</li>').join('')}</ol>${cfg.safety?'<div class="safe"><strong>'+t.safety+'</strong><br>'+text(cfg.safety,lang)+'</div>':''}</section>
  </aside>
  <section class="panel"><div class="eyebrow">${t.observations}</div><h2>${t.observations}</h2><table class="observation"><thead><tr><th>${t.step}</th><th>${t.result}</th></tr></thead><tbody id="observation-rows"></tbody></table><button class="control-btn primary" id="reveal" type="button" ${s.attempts?'':'disabled'}>${t.unlock}</button><div id="conclusion-area"></div></section>
  <section class="panel"><div class="eyebrow">${t.quiz}</div><h2>${t.quiz}</h2><div id="quiz-area">${quizMarkup(cfg,lang)}</div></section>
 </div>`;
 function update(record){
  const d=calculate(cfg,s,t,lang);
  $('#visual-stage',root).innerHTML=d.svg;
  $('#reading',root).innerHTML=d.metrics;
  if(record){s.attempts++;s.history.unshift({action:record,reading:d.summary});s.history=s.history.slice(0,8)}
  $('#observation-rows',root).innerHTML=s.history.length?s.history.map((x,i)=>'<tr><td>'+esc(x.action)+'</td><td>'+esc(x.reading)+'</td></tr>').join(''):'<tr><td class="empty-row" colspan="2">'+t.none+'</td></tr>';
  $('#reveal',root).disabled=!s.attempts;
  $('#conclusion-area',root).innerHTML=s.revealed?'<div class="conclusion"><strong>'+t.conclusion+'</strong><p>'+text(cfg.conclusion,lang)+'</p></div>':'';
 }
 function recordAction(label){s.revealed=false;update(label)}
 if(root.__pressureInputHandler)root.removeEventListener('input',root.__pressureInputHandler);
 const inputHandler=e=>{
  if(e.target.id==='force'){s.force=Number(e.target.value);$('#force-value',root).textContent=s.force+' N';recordAction(t.force+': '+s.force+' N')}
  if(e.target.id==='depth'){s.depth=Number(e.target.value);$('#depth-value',root).textContent=s.depth+' cm';recordAction(t.depth+': '+s.depth+' cm')}
  if(e.target.id==='pressure'){s.pressure=Number(e.target.value);$('#pressure-value',root).textContent=s.pressure+' kPa';recordAction(t.inside+': '+s.pressure+' kPa')}
  if(e.target.id==='breath'){s.breath=Number(e.target.value);$('#breath-value',root).textContent=(s.breath>0?'+':'')+s.breath+' kPa';recordAction(t.difference+': '+s.breath+' kPa')}
 };
 root.__pressureInputHandler=inputHandler;root.addEventListener('input',inputHandler);
 if(root.__pressureClickHandler)root.removeEventListener('click',root.__pressureClickHandler);
 const clickHandler=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.mode){s.mode=b.dataset.mode;if(cfg.kind==='lung'){s.breath=b.dataset.mode==='inhale'?-3:b.dataset.mode==='exhale'?3:0;const slider=$('#breath',root);if(slider)slider.value=s.breath;const out=$('#breath-value',root);if(out)out.textContent=(s.breath>0?'+':'')+s.breath+' kPa'}recordAction(b.textContent.trim());root.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));return}
  if(b.id==='invert'){s.mode=s.mode==='inverted'?'upright':'inverted';b.textContent=s.mode==='inverted'?(lang==='ne'?'गिलास सीधा गर्नुहोस्':'Return glass upright'):t.invert;recordAction(s.mode==='inverted'?t.invert:(lang==='ne'?'गिलास सीधा गरियो':'Glass returned upright'));return}
  if(b.id==='reveal'){s.revealed=true;update();return}
  if(b.id==='reset'){s.attempts=0;s.history=[];s.revealed=false;s.force=5;s.depth=50;s.pressure=60;s.breath=0;s.mode=cfg.kind==='contact'?'tip':cfg.kind==='brick'?'wide':cfg.kind==='glass'?'upright':'';mount(root,cfg,lang);return}
  if(b.id==='check-quiz'){checkQuiz(root,cfg,lang);return}
 };
 root.__pressureClickHandler=clickHandler;root.addEventListener('click',clickHandler);
 update();
}
function $(sel,root){return root.querySelector(sel)}
function controls(c,s,t,l){
 const range=(id,label,min,max,val,unit)=>'<div class="range-wrap"><div class="range-head"><label for="'+id+'">'+label+'</label><output id="'+id+'-value">'+val+' '+unit+'</output></div><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" value="'+val+'" step="1"></div>';
 let html='';
 if(c.kind==='contact')html='<div class="controls"><button class="control-btn" data-mode="tip" aria-pressed="'+(s.mode==='tip')+'">'+t.tip+'</button><button class="control-btn" data-mode="back" aria-pressed="'+(s.mode==='back')+'">'+t.back+'</button></div>'+range('force',t.force,1,10,s.force,'N');
 if(c.kind==='brick')html='<div class="controls"><button class="control-btn" data-mode="wide" aria-pressed="'+(s.mode==='wide')+'">'+t.wide+'</button><button class="control-btn" data-mode="narrow" aria-pressed="'+(s.mode==='narrow')+'">'+t.narrow+'</button></div>';
 if(c.kind==='jets'||c.kind==='liquid')html=range('depth',t.depth,10,100,s.depth,'cm');
 if(c.kind==='glass')html='<div class="controls"><button class="control-btn primary" id="invert">'+(s.mode==='inverted'?(l==='ne'?'गिलास सीधा गर्नुहोस्':'Return glass upright'):t.invert)+'</button></div>';
 if(c.kind==='can')html=range('pressure',t.inside,10,100,s.pressure,'kPa');
 if(c.kind==='lung')html=range('breath',t.difference,-4,4,s.breath,'kPa')+'<div class="controls"><button class="control-btn" data-mode="inhale">'+t.inhale+'</button><button class="control-btn" data-mode="neutral">'+t.neutral+'</button><button class="control-btn" data-mode="exhale">'+t.exhale+'</button></div>';
 return html+'<div class="controls"><button class="control-btn" id="reset">'+t.reset+'</button></div>';
}
function calculate(c,s,t,l){
 let svg='',metrics='',summary='';
 const metric=(label,value)=>'<div class="metric"><span>'+label+'</span><strong>'+value+'</strong></div>';
 if(c.kind==='contact'){
  const area=s.mode==='tip' ? 0.02 : 1, p=s.force/area;
  svg='<svg viewBox="0 0 500 250" role="img" aria-label="Pen contact area model"><rect x="65" y="48" width="370" height="155" rx="16" fill="#e5f1e9"/><rect x="120" y="86" width="260" height="35" rx="10" fill="#2d5d4a"/><path d="M120 103 L85 103 L70 115 L85 127 L120 127Z" fill="#d79b43"/><rect x="120" y="86" width="260" height="35" rx="10" fill="#2d5d4a"/><path d="M250 125 V160" stroke="#d79b43" stroke-width="4" stroke-dasharray="5 5"/><path d="M238 153 L250 166 L262 153" fill="none" stroke="#d79b43" stroke-width="4"/><text x="250" y="190" text-anchor="middle" font-size="13" fill="#315d49">'+(s.mode==='tip'?(l==='ne'?'सानो टुप्पो क्षेत्र':'Small tip area'):(l==='ne'?'फराकिलो पछाडिको क्षेत्र':'Broad back area'))+'</text></svg>';
  metrics=metric(t.force,s.force+' N')+metric(t.area,area+' cm²')+metric(t.pressure,p.toFixed(1)+' N/cm²');summary=p.toFixed(1)+' N/cm²';}
 if(c.kind==='brick'){
  const area=s.mode==='wide'?100:20,p=20/area;
  svg='<svg viewBox="0 0 500 250" role="img" aria-label="Brick on foam model"><rect x="48" y="180" width="404" height="34" rx="8" fill="#c4dfcb"/><path d="M80 180 Q120 158 160 180 T240 180 T320 180 T400 180" fill="none" stroke="#5e9b75" stroke-width="3"/><rect x="'+(s.mode==='wide'?145:205)+'" y="'+(s.mode==='wide'?110:80)+'" width="'+(s.mode==='wide'?210:90)+'" height="'+(s.mode==='wide'?70:100)+'" rx="6" fill="#c77d54" stroke="#995638" stroke-width="3"/><path d="M250 40 V95 M238 82 L250 96 L262 82" stroke="#d79b43" stroke-width="4" fill="none"/><text x="250" y="235" text-anchor="middle" font-size="13" fill="#315d49">'+(s.mode==='wide'?t.wide:t.narrow)+'</text></svg>';
  metrics=metric(t.force,'20 N')+metric(t.area,area+' cm²')+metric(t.pressure,p.toFixed(2)+' N/cm²');summary=p.toFixed(2)+' N/cm²';}
 if(c.kind==='jets'){
  const depths=[20,50,80],ys=[72,118,164],jets=depths.map((d,i)=>{const len=d*s.depth/50*.65;return '<path d="M190 '+ys[i]+' Q'+(205+len*.45)+' '+(ys[i]+8)+' '+(190+len)+' '+(ys[i]+24)+'" fill="none" stroke="#339bd1" stroke-width="5" stroke-linecap="round"/>'}).join('');
  svg='<svg viewBox="0 0 500 250" role="img" aria-label="Water tank with jets at different depths"><rect x="80" y="25" width="120" height="190" rx="8" fill="#e2f3fa" stroke="#4f7d8d" stroke-width="4"/><rect x="84" y="58" width="112" height="153" fill="#82c9e8" opacity=".6"/><path d="M85 58 H195" stroke="#339bd1" stroke-width="3"/>'+[72,118,164].map(y=>'<circle cx="199" cy="'+y+'" r="5" fill="#2d718c"/>').join('')+jets+'<text x="260" y="35" font-size="12" fill="#315d49">'+(l==='ne'?'माथि':'Upper')+'</text><text x="260" y="200" font-size="12" fill="#315d49">'+(l==='ne'?'तल':'Lower')+'</text></svg>';
  const reach=(s.depth*.65).toFixed(1);metrics=metric(t.depth,s.depth+' cm')+metric(t.reach,reach+' cm')+metric(t.pressure,(s.depth*.098).toFixed(2)+' kPa');summary='depth '+s.depth+' cm · model reach '+reach+' cm';}
 if(c.kind==='glass'){
  const inv=s.mode==='inverted';
  svg='<svg viewBox="0 0 500 250" role="img" aria-label="Inverted glass and card model"><rect x="120" y="35" width="180" height="165" rx="15" fill="#bce4f2" opacity=".35" stroke="#4d8295" stroke-width="4" transform="'+(inv?'rotate(180 210 117)':'')+'"/><rect x="125" y="65" width="170" height="100" fill="#7cc4e1" opacity=".55"/><rect x="108" y="'+(inv?34:190)+'" width="204" height="10" rx="4" fill="'+(inv?'#d79b43':'#9ca9a1')+'"/><path d="M340 65 V145 M328 132 L340 146 L352 132" stroke="#d79b43" stroke-width="4" fill="none"/><text x="360" y="105" font-size="13" fill="#315d49">'+(inv?t.sealed:t.notsealed)+'</text></svg>';
  metrics=metric(t.model,inv?t.sealed:t.notsealed)+metric(t.outside,'≈ 101 kPa')+metric(t.inside,inv?'Lower (model)':'Not inverted');summary=inv?'Card remains in place (idealised model)':'Glass upright';}
 if(c.kind==='can'){
  const diff=Math.max(0,101-s.pressure),collapse=diff>35;
  svg='<svg viewBox="0 0 500 250" role="img" aria-label="Can pressure difference model"><rect x="100" y="25" width="300" height="195" rx="18" fill="#e7f2ea"/><path d="'+(collapse?'M205 75 L235 88 L265 88 L295 75 L282 175 L218 175Z':'M215 70 Q205 70 205 82 L215 180 Q250 192 285 180 L295 82 Q295 70 285 70Z')+'" fill="#b8c7c2" stroke="#59776a" stroke-width="4"/><path d="M140 125 H195 M185 115 L197 125 L185 135 M360 125 H305 M315 115 L303 125 L315 135" stroke="#d79b43" stroke-width="4" fill="none"/><text x="250" y="218" text-anchor="middle" font-size="12" fill="#315d49">'+(collapse?(l==='ne'?'क्यान खुम्चिएको नमुना':'Can model collapsed'):(l==='ne'?'क्यान सामान्य आकारमा':'Can model normal'))+'</text></svg>';
  metrics=metric(t.inside,s.pressure+' kPa')+metric(t.outside,'101 kPa')+metric(t.difference,diff.toFixed(0)+' kPa');summary='inside '+s.pressure+' kPa · outside 101 kPa';}
 if(c.kind==='lung'){
  const diff=s.breath,delta=Math.abs(diff)*9;
  svg='<svg viewBox="0 0 500 250" role="img" aria-label="U tube manometer model"><path d="M155 55 V175 Q155 215 205 215 H295 Q345 215 345 175 V55" fill="none" stroke="#527d70" stroke-width="15" stroke-linecap="round"/><path d="M155 '+(150-delta)+' V175 Q155 215 205 215 H295 Q345 215 345 175 V'+(150+delta)+'" fill="none" stroke="#53a9d5" stroke-width="10" stroke-linecap="round"/><path d="M155 55 H155 M345 55 H345" stroke="#527d70" stroke-width="3"/><text x="250" y="35" text-anchor="middle" font-size="13" fill="#315d49">'+(diff===0?t.neutral:diff>0?t.exhale:t.inhale)+'</text></svg>';
  metrics=metric(t.difference,(diff>0?'+':'')+diff+' kPa')+metric(t.level,delta.toFixed(0)+' cm (model)');summary='pressure '+diff+' kPa · level difference '+delta.toFixed(0)+' cm';}
 if(c.kind==='liquid'){
  const p=(9.81*s.depth/100).toFixed(2),level=(s.depth*.8).toFixed(0);
  svg='<svg viewBox="0 0 500 250" role="img" aria-label="Funnel sensor and U tube model"><rect x="60" y="35" width="150" height="170" rx="8" fill="#dff2fa" stroke="#5e8b9d" stroke-width="3"/><rect x="64" y="70" width="142" height="131" fill="#85c8e4" opacity=".65"/><path d="M145 '+(70+s.depth*1.1)+' L170 '+(70+s.depth*1.1)+' L157 '+(90+s.depth*1.1)+'Z" fill="#d79b43"/><path d="M157 '+(90+s.depth*1.1)+' V145 H270 V180 Q270 205 295 205 H340 Q365 205 365 180 V75" fill="none" stroke="#5b8e7c" stroke-width="9"/><path d="M270 180 V205 Q270 230 295 230 H340 Q365 230 365 205 V'+(140-level*.45)+'" fill="none" stroke="#4aa4d0" stroke-width="7"/><text x="390" y="110" font-size="12" fill="#315d49">U-tube</text></svg>';
  metrics=metric(t.depth,s.depth+' cm')+metric(t.pressure,p+' kPa')+metric(t.level,level+' cm (model)');summary='depth '+s.depth+' cm · pressure '+p+' kPa';}
 return {svg,metrics,summary};
}
function quizMarkup(c,l){return c.quiz.map((q,i)=>'<div class="question" data-question="'+i+'"><p>'+(i+1)+'. '+text(q.question,l)+'</p>'+q.options.map((o,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'"><span>'+text(o,l)+'</span></label>').join('')+'<div class="feedback" id="feedback-'+i+'" aria-live="polite"></div></div>').join('')+'<button class="control-btn primary" id="check-quiz" type="button">'+(l==='ne'?'उत्तर जाँच्नुहोस्':'Check answers')+'</button>'}
function checkQuiz(root,c,l){let score=0,answered=0;c.quiz.forEach((q,i)=>{const chosen=root.querySelector('input[name="q'+i+'"]:checked'),fb=root.querySelector('#feedback-'+i);if(chosen){answered++;const ok=Number(chosen.value)===q.answer;if(ok)score++;fb.textContent=ok?(l==='ne'?'ठीक उत्तर!':'Correct!'):(l==='ne'?'फेरि सोच्नुहोस्।':'Try again.');fb.style.color=ok?'#17634e':'#a15b24'}else{fb.textContent=l==='ne'?'उत्तर छान्नुहोस्।':'Choose an answer.';fb.style.color='#a15b24'}});const b=root.querySelector('#check-quiz');b.textContent=(l==='ne'?'प्राप्त अङ्क: ':'Score: ')+score+'/'+c.quiz.length+' · '+answered+' '+(l==='ne'?'उत्तर दिइयो':'answered')}
window.PressureEngine={mount};
})();