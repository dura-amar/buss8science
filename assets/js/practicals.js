const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined&&text!==null)e.textContent=text;if(cls)e.className=cls;return e};
const names={experiment:'Experiment',activity:'Activity',project:'Project work'};
let chapters=[],type='',simOnly=false;
function render(){
  const q=$('q').value.trim().toLowerCase(),unit=$('unit').value,list=$('list');let n=0;list.textContent='';
  for(const c of chapters){
    if(unit&&c.unit!==unit)continue;
    const items=c.items.filter(i=>(!type||i.type===type)&&(!simOnly||i.simulation_candidate)&&(!q||(names[i.type]+' '+(i.number||'')+' '+i.title_en).toLowerCase().includes(q)));
    if(!items.length)continue;n+=items.length;
    const box=el('section','','unit'),ul=el('ul');box.append(el('div','Unit '+c.unit,'eyebrow'),el('h2',c.title_en),ul);
    for(const i of items){
      const li=el('li'),meta=el('span',names[i.type]+(i.number?' '+i.number:''),'tag');
      li.append(meta,el('span',i.title_en,'activity-title'));
      if(i.simulation){
        const ready=i.simulation.status==='ready';
        const a=el('a',ready?'Try it':'Teacher preview',ready?'sim-link':'sim-link preview');
        a.href='../simulations/?id='+encodeURIComponent(i.simulation.id);
        a.setAttribute('aria-label',(ready?'Try simulation: ':'Preview simulation awaiting teacher review: ')+i.title_en);
        li.append(a);
      }else if(i.simulation_candidate)li.append(el('span','Simulation candidate','sim'));
      ul.append(li);
    }
    list.append(box);
  }
  $('count').textContent=n?n+(n===1?' item':' items'):'Nothing matches these filters.';
}
document.querySelectorAll('[data-type]').forEach(b=>b.addEventListener('click',()=>{
  type=b.dataset.type;document.querySelectorAll('[data-type]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();
}));
$('sim').addEventListener('click',()=>{simOnly=!simOnly;$('sim').setAttribute('aria-pressed',String(simOnly));render()});
$('q').addEventListener('input',render);$('unit').addEventListener('change',render);
$('print').addEventListener('click',()=>print());
fetch('../data/activities.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>{
  chapters=d.chapters;for(const c of chapters)$('unit').add(new Option('Unit '+c.unit+': '+c.title_en,c.unit));render();
}).catch(()=>{$('count').textContent='The list could not be loaded. Please refresh the page.'});
