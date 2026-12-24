(()=>{
const $=s=>document.querySelector(s);let lang='en',config=null,engineLoaded=false;
const tr=o=>o?.[lang]||o?.en||'';
function setText(id,value){const node=document.getElementById(id);if(node)node.textContent=value}
function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)})}
async function boot(){
 const id=new URLSearchParams(location.search).get('id');
 try{
  const r=await fetch('data/simulations.json');if(!r.ok)throw Error('Could not load simulation data');const all=await r.json();
  config=all.simulations.find(x=>x.id===id);
  if(!config){$('#app').innerHTML='<section class="panel"><h2>Simulation not found</h2><p class="muted">Choose a pressure activity from the activities list.</p><p><a href="../practicals/">Browse activities</a></p></section>';return}
  await loadScript('engines/'+config.engine+'.js');render();
 }catch(e){$('#app').textContent='The simulation could not be loaded. Please check your connection and try again.'}
}
function render(){
 document.documentElement.lang=lang==='ne'?'ne':'en';
 setText('page-title',lang==='ne'?'दबाब प्रयोगशाला':'Pressure Lab');\n setText('hero-eyebrow',lang==='ne'?'अन्तरक्रियात्मक विज्ञान प्रयोगशाला · एकाइ ६.३':'INTERACTIVE SCIENCE LAB · UNIT 6.3');\n setText('back-link',lang==='ne'?'← क्रियाकलाप':'← Activities');\n setText('footer-label',lang==='ne'?'कक्षा ८ · विज्ञान तथा प्रविधि':'Grade 8 · Science and Technology');\n setText('footer-back',lang==='ne'?'क्रियाकलापमा फर्कनुहोस्':'Back to activities');\n document.title=lang==='ne'?'दबाब प्रयोगशाला — कक्षा ८ विज्ञान':'Pressure Lab — Grade 8 Science';
 setText('page-subtitle',lang==='ne'?'बल, क्षेत्रफल र गहिराइले दबाबमा पार्ने प्रभाव अन्वेषण गर्नुहोस्।':'Explore how pressure changes with force, area and depth.');
 setText('review-note',lang==='ne'?'शिक्षक पूर्वावलोकन · यो नमुना पाठ्यपुस्तक र विज्ञानसम्बन्धी समीक्षा हुन बाँकी छ। यसले सिकाइमा सहयोग गर्छ, वास्तविक प्रयोगको विकल्प होइन।':'Teacher preview · This model is awaiting textbook and science review. It supports learning and does not replace the real practical activity.');
 $('#language').textContent=lang==='en'?'नेपाली':'English';
 window.PressureEngine.mount($('#app'),config,lang);
}
$('#language').addEventListener('click',()=>{lang=lang==='en'?'ne':'en';if(config)render()});
boot();
})();