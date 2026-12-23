// Editorial records are shared by the statically generated routes and the browser.
import { studies, caseStudy } from './studies.js';
import { industries, projects, solutions, kinds, labelOf, statusNotes } from './data/projects.js';
export { industries, projects, solutions, kinds, labelOf, statusNotes };

const choice = (key, label, options) => ({key,label,kind:'select',options});
const quantity = (key, label, min, max, value) => ({key,label,kind:'number',min,max,value});
const day = (key, label, offset = 1) => ({key,label,kind:'date',offset});
const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
const formatDay = value => new Date(value + 'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const nights = (from,to) => Math.round((Date.parse(to + 'T12:00:00Z') - Date.parse(from + 'T12:00:00Z'))/86400000);
const result = (title,lines,link) => ({title,lines,link});
const dateValidation = v => nights(v.start,v.end) > 0 ? '' : 'Choose an end date after the arrival date.';
const stayFields = [day('start','Arrival date'),day('end','Departure date',3)];

const minis = {
  'therapy-practices': {
    brand:'Willow Practice', title:'Appointment planner', intro:'Choose a format and a preferred time for an introductory appointment.', submit:'Review appointment',
    fields:[choice('service','Appointment type',['Introductory consultation','Follow-up consultation']),choice('format','Visit format',['In person','Video call']),day('date','Preferred date'),choice('time','Preferred time',['09:30','11:00','15:30'])],
    summary:v=>result('Your appointment request',[v.service + ' · ' + v.format,formatDay(v.date) + ' at ' + v.time,'The practice would check availability before confirming.'])
  },
  'fitness-studios': {
    brand:'Form Club', title:'Trial class planner', intro:'Compare three classes and choose a session that suits your level.', submit:'Review trial class',
    fields:[choice('class','Class & level',['Mat Pilates · beginner','Strength Basics · beginner','Vinyasa Flow · intermediate']),choice('session','Session',['Weekday morning','Weekend morning']),quantity('places','Trial places',1,3,1)],
    summary:v=>{const times={'Mat Pilates · beginner':['Tuesday 08:00','Saturday 09:00'],'Strength Basics · beginner':['Thursday 07:30','Saturday 10:00'],'Vinyasa Flow · intermediate':['Wednesday 08:30','Sunday 09:30']}; return result('Your trial class',[v.class,times[v.class][v.session==='Weekday morning'?0:1]+' · '+v.places+' trial '+(v.places==='1'?'place':'places'),'Arrive ten minutes before the class for an introduction.'])}
  },
  education:{
    brand:'Fieldnote Music School',title:'Trial lesson planner',intro:'Pick an instrument and level to put together a first-lesson outline.',submit:'Build lesson outline',
    fields:[choice('instrument','Instrument',['Piano','Guitar','Voice']),choice('level','Current level',['First lesson','Some experience']),choice('mode','Teaching format',['One to one','Small group'])],
    summary:v=>{const exercises={Piano:['Five-note patterns','Chords and melody'],Guitar:['Open strings and rhythm','Chord transitions'],Voice:['Breathing and pitch','Phrasing and dynamics']};return result('Your trial lesson outline',[v.instrument+' · '+v.mode, v.level==='First lesson'?'25-minute introduction':'40-minute assessment','First exercise: '+exercises[v.instrument][v.level==='First lesson'?0:1]])}
  },
  hospitality:{
    brand:'Fern House',title:'Stay planner',intro:'Check a room’s capacity and see an estimated total for your dates.',submit:'Review stay',
    fields:[choice('room','Room',['Courtyard double','Garden suite','Family loft']),quantity('guests','Guests',1,5,2),...stayFields],
    validate:v=>dateValidation(v) || (Number(v.guests)>({'Courtyard double':2,'Garden suite':3,'Family loft':5}[v.room])?'This room is too small for your party. Choose a larger room or fewer guests.':''),
    summary:v=>{const n=nights(v.start,v.end);return result('Your stay enquiry',[v.room+' · '+v.guests+' guest(s)',formatDay(v.start)+' to '+formatDay(v.end)+' · '+n+' night(s)',money(n*({'Courtyard double':3500,'Garden suite':4900,'Family loft':6400}[v.room]))+' estimated room total. Availability is subject to confirmation.'])}
  },
  creatives:{
    brand:'Matter & Light',title:'Shoot brief builder',intro:'Combine a subject, location and delivery format into a brief a photographer can quote.',submit:'Build shoot brief',
    fields:[choice('type','Shoot type',['Editorial portrait','Product still life','Architecture']),choice('setting','Setting',['Studio','Client location','Outdoor location']),choice('deliver','Final use',['Website gallery','Print feature','Social campaign'])],
    summary:v=>result('Your photography brief',[v.type+' at '+v.setting.toLowerCase(),'Deliver for: '+v.deliver,{ 'Website gallery':'Request a web-ready set with horizontal and vertical crops.','Print feature':'Request high-resolution files and a print usage quote.','Social campaign':'Request portrait and square crops for the campaign.' }[v.deliver]])
  },
  events:{
    brand:'Orchard Hall',title:'Event estimate builder',intro:'Choose a layout, guest count and menu to see a planning estimate.',submit:'See estimate',
    fields:[choice('layout','Room layout',['Seated dinner','Standing reception','Workshop tables']),quantity('count','Guest count',10,150,40),choice('menu','Food service',['Coffee & light bites','Buffet meal','Plated meal'])],
    validate:v=>Number(v.count)>({'Seated dinner':80,'Standing reception':150,'Workshop tables':50}[v.layout])?'That setup exceeds the room capacity. Reduce guests or change the layout.':'',
    summary:v=>{const food=({'Coffee & light bites':320,'Buffet meal':750,'Plated meal':950}[v.menu])*v.count;return result('Your event estimate',[v.layout+' for '+v.count+' guests',v.menu+': '+money(food),'Room hire: '+money(18000)+' · Estimated total: '+money(18000+food)])}
  },
  'home-services':{
    brand:'Tidy House',title:'Service quote calculator',intro:'Build an estimate from the property size, visit type and add-ons.',submit:'Calculate estimate',
    fields:[choice('size','Property',['Studio','2-bedroom home','3-bedroom home']),choice('visit','Visit type',['Maintenance clean','Deep clean']),choice('extra','Extra service',['No extra service','Oven cleaning','Interior windows'])],
    summary:v=>{const hours=({Studio:2,'2-bedroom home':3,'3-bedroom home':4}[v.size])*(v.visit==='Deep clean'?2:1);const extra=({'No extra service':0,'Oven cleaning':450,'Interior windows':600}[v.extra]);return result('Your cleaning estimate',[v.visit+' · '+v.size,hours+' estimated labour hours at '+money(450)+'/hour',v.extra+' · Estimated total: '+money(hours*450+extra)])}
  },
  retail:{
    brand:'Common Goods',title:'Product enquiry builder',intro:'Choose a handmade item, its finish and a quantity.',submit:'Review enquiry',
    fields:[choice('item','Product',['Turned mug','Breakfast bowl','Serving platter']),choice('finish','Glaze',['Chalk','Moss','Russet']),quantity('qty','Quantity',1,20,2)],
    summary:v=>{const unit=({'Turned mug':680,'Breakfast bowl':850,'Serving platter':1690}[v.item]);return result('Your item enquiry',[v.qty+' × '+v.item+' · '+v.finish,'Unit price: '+money(unit),'Merchandise estimate: '+money(unit*v.qty)+'. The shop would confirm stock.'])}
  },
  automotive:{
    brand:'Westside Detail',title:'Detailing estimate builder',intro:'Choose your vehicle and finish to see an estimated appointment length and price.',submit:'Estimate service',
    fields:[choice('vehicle','Vehicle size',['Hatchback','Sedan','SUV']),choice('package','Detailing package',['Exterior wash','Interior detail','Full detail'])],
    summary:v=>{const factor=({Hatchback:1,Sedan:1.15,SUV:1.4}[v.vehicle]);const base=({'Exterior wash':[600,40],'Interior detail':[1900,100],'Full detail':[2900,160]}[v.package]);return result('Your detailing estimate',[v.vehicle+' · '+v.package,'Allow approximately '+Math.round(base[1]*factor/5)*5+' minutes.','Estimated service cost: '+money(Math.round(base[0]*factor))])}
  },
  'pet-care':{
    brand:'Cedar Paws',title:'Boarding stay planner',intro:'Plan a boarding stay with your pet’s dates and accommodation.',submit:'Review stay',
    fields:[choice('pet','Pet',['Dog','Cat']),choice('room','Room type',['Standard room','Quiet suite']),...stayFields],
    validate:dateValidation,
    summary:v=>{const n=nights(v.start,v.end);const rate=(v.pet==='Dog'?850:650)+(v.room==='Quiet suite'?250:0);return result('Your boarding enquiry',[v.pet+' · '+v.room,formatDay(v.start)+' to '+formatDay(v.end)+' · '+n+' night(s)',money(n*rate)+' estimated stay total. The team would confirm space and care requirements.'])}
  },
  professionals:{
    brand:'Northline Advisory',title:'Consultation planner',intro:'Choose a subject and meeting length to build an agenda you could share with an adviser.',submit:'Build consultation agenda',
    fields:[choice('topic','Area to discuss',['Business planning','Bookkeeping setup','Process review']),choice('stage','Business stage',['Getting started','Established business']),choice('length','Meeting length',['20 minutes','45 minutes'])],
    summary:v=>result('Your consultation agenda',[v.topic+' · '+v.stage,v.length+' introductory meeting',{'Business planning':'Bring a short description of the business and your main priorities.','Bookkeeping setup':'Bring a list of your current bookkeeping tools and reporting needs.','Process review':'Bring an example of a recurring workflow you want to improve.'}[v.topic]])
  },
  wholesale:{
    brand:'Atlas Components',title:'Quotation request builder',intro:'Select a component and case quantity to prepare an RFQ with a traceable item reference.',submit:'Build quotation request',
    fields:[choice('part','Component',['M6 hex fastener','M8 hex fastener','M10 hex fastener']),choice('grade','Material',['Zinc-plated steel','Stainless steel']),quantity('cases','Cases of 100 units',1,250,5)],
    summary:v=>result('Your quotation request',['SKU '+v.part.split(' ')[0]+'-'+(v.grade==='Stainless steel'?'SS':'ZP')+' · '+v.grade, v.cases+' cases × 100 = '+(v.cases*100).toLocaleString('en-GB')+' units','Request a unit price, lead time and freight estimate for this quantity.'])
  },
  'other-businesses':{
    brand:'Project finder',title:'Solution finder',intro:'Choose the action that would make the biggest difference to your business.',submit:'Find my solution',
    fields:[choice('job','What should someone be able to do?',['Request a time','Browse a menu','Compare products','See selected work','Issue an invoice','Estimate a service']),choice('existing','Current setup',['Starting a new site','Adding to an existing site'])],
    summary:v=>{const target={'Request a time':'salon-booking','Browse a menu':'daybreak-cafe','Compare products':'laptop-buy-guide','See selected work':'frame-field','Issue an invoice':'studio-billing','Estimate a service':'brightnest'}[v.job];const p=projects.find(x=>x.slug===target);return result('A starting point for your project',[v.job,p.description,v.existing==='Starting a new site'?'Use this task as the starting point for a new website.':'Give this task its own link alongside your existing pages.'],v.job==='Estimate a service'?['See a service estimate',p.url+'/services']:['See '+p.title,p.hosted?p.url:'/work/'+p.slug])}
  }
};

const html = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bySlug = (items,slug) => items.find(item=>item.slug===slug);
const link = (href,label,kind='text') => `<a class="ct-link ct-link--${kind}" href="${html(href)}">${html(label)} <span aria-hidden="true">↗</span></a>`;
function sampleLink(industry,example,solution) {
  const query=new URLSearchParams({industry});
  if(example)query.set('project',example);
  if(solution)query.set('solution',solution);
  return '/sample?'+query;
}
const caption = (top,title,body) => `<p class="ct-eyebrow">${html(top)}</p><h2>${html(title)}</h2><p>${html(body)}</p>`;
const card = p => `<a class="ct-card" href="/work/${p.slug}"><div><p class="ct-eyebrow">${html(labelOf(p))} · ${html(p.category)}</p><h3>${html(p.title)}</h3><p>${html(p.description)}</p></div><span aria-hidden="true">↗</span></a>`;
const more = (title,items) => `<section class="ct-related"><h2>${html(title)}</h2><div class="ct-grid">${items.map(card).join('')}</div></section>`;
const subjectLink = i => `<a class="ct-sector-link" href="/for/${i.slug}"><span>${html(i.title)}</span><span aria-hidden="true">↗</span></a>`;

function dateValue(offset) {
  const today=new Date();
  today.setDate(today.getDate()+offset);
  return String(today.getFullYear())+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
}

function fieldControl(f) {
  let control;
  if(f.kind==='select') control=`<select name="${f.key}">${f.options.map(o=>`<option>${html(o)}</option>`).join('')}</select>`;
  else if(f.kind==='number') control=`<input type="number" name="${f.key}" value="${f.value}" min="${f.min}" max="${f.max}" step="1" required>`;
  else control=`<input type="date" name="${f.key}" data-offset="${f.offset}" required>`;
  return `<label><span>${html(f.label)}</span>${control}</label>`;
}

function miniPanel(i) {
  const m=minis[i.slug];
  return `<section id="example" class="ct-mini" aria-labelledby="ct-mini-title"><header><span>${html(m.brand)}</span><span>Planning tool</span></header><div class="ct-mini-body"><h2 id="ct-mini-title">${html(m.title)}</h2><p>${html(m.intro)}</p><form data-mini="${i.slug}"><div class="ct-fields">${m.fields.map(fieldControl).join('')}</div><p class="ct-error" role="alert" hidden></p><button class="ct-button" type="submit">${html(m.submit)} <span aria-hidden="true">→</span></button></form><div class="ct-result" tabindex="-1" hidden></div><div class="ct-local-note">Runs in this browser. Nothing is sent, and any prices are illustrative.</div></div></section>`;
}

function caseVisual(p) {
  return `<div class="ct-image"><img src="${html(p.image)}" alt=""></div>`;
}

function industryPage(i) {
  const p=bySlug(projects,i.project);
  const sol=bySlug(solutions,i.solution);
  // An industry led by its own website shows that website instead of an inline planner.
  const mini=p.kind!=='website' && Object.hasOwn(minis,i.slug);
  const target=mini?'#example':p.url;
  const related=[p];
  if(i.slug==='salons')related.push(bySlug(projects,'nukkad-naai'));
  const realWork={'therapy-practices':'manakar',creatives:'pocket-portfolio',professionals:'pocket-portfolio',retail:'laptop-buy-guide',wholesale:'laptop-buy-guide',automotive:'velluto-gt'};
  if(realWork[i.slug])related.push(bySlug(projects,realWork[i.slug]));
  return `<article class="ct" style="--ct-accent:${i.accent}">
    <div class="ct-crumb"><a href="/industries">Business types</a><span>/</span>${html(i.title)}</div>
    <div class="ct-top"><div class="ct-heading"><p class="ct-eyebrow">Websites & business tools</p><h1>${html(i.title)}</h1><p class="ct-lead">${html(i.description)}</p><div class="ct-actions">${link(target,i.task,'primary')}${link(sampleLink(i.slug,mini?null:p.slug,i.solution),'Request a free sample')}</div></div>
    ${mini?miniPanel(i):`<div class="ct-feature">${caseVisual(p)}<div><p class="ct-eyebrow">${html(labelOf(p))} · ${html(p.category)}</p><h2>${html(p.title)}</h2><p>${html(p.description)}</p></div></div>`}</div>
    <section class="ct-addon"><div>${caption('For an existing website','Add to the site you already have.',i.addon)}</div>${link('/solutions/'+sol.slug,sol.title)}</section>
    ${more('Related projects',related)}
  </article>`;
}

function casePage(p) {
  const i=bySlug(industries,p.industry), sample=sampleLink(i.slug,p.slug);
  const study=Object.hasOwn(studies,p.slug)?studies[p.slug]:caseStudy, similar='Request a similar '+kinds[p.kind].label.toLowerCase();
  return `<article class="ct${p.slug==='daybreak-cafe'?' ct-study':''}" style="--ct-accent:${i.accent}"><div class="ct-crumb"><a href="/work">Work</a><span>/</span>${html(p.title)}</div>
    <div class="ct-top"><div class="ct-heading"><p class="ct-eyebrow">${html(labelOf(p))} · ${html(p.category)}</p><h1>${html(p.title)}</h1><p class="ct-lead">${html(p.description)}</p><div class="ct-actions">${link(p.url,p.action,'primary')}${link(sample,similar)}</div></div>${caseVisual(p)}</div>
    ${study({p,link,sample,similar,html,note:statusNotes[p.status]})}
    <section class="ct-related"><h2>Explore this business type</h2>${subjectLink(i)}</section></article>`;
}

function solutionPage(s) {
  const lead=bySlug(projects,s.projects[0]);
  return `<article class="ct"><div class="ct-crumb"><a href="/solutions">Solutions</a><span>/</span>${html(s.title)}</div>
    <div class="ct-top"><div class="ct-heading"><p class="ct-eyebrow">Solutions</p><h1>${html(s.title)}</h1><p class="ct-lead">${html(s.description)}</p><div class="ct-actions">${link(lead.url,'Explore '+lead.title,'primary')}${link(sampleLink(lead.industry,lead.slug,s.slug),'Request a free sample')}</div></div>${caseVisual(lead)}</div>
    ${more('Related projects',s.projects.map(slug=>bySlug(projects,slug)))}
    <section class="ct-related"><h2>Solutions by business type</h2><div class="ct-grid">${s.industries.map(slug=>subjectLink(bySlug(industries,slug))).join('')}</div></section></article>`;
}

export function detailPage(kind,slug) {
  const types={for:[industries,industryPage],work:[projects,casePage],solutions:[solutions,solutionPage]};
  if(!Object.hasOwn(types,kind))return '';
  const [items,render]=types[kind], data=bySlug(items,slug);
  return data?render(data):'';
}

export function mountDetail(root) {
  const form=root.querySelector('form[data-mini]');
  if(!form || form.dataset.mounted)return;
  form.dataset.mounted='true';
  const m=minis[form.dataset.mini],panel=form.closest('.ct-mini');
  if(!m || !panel)return;
  const box=panel.querySelector('.ct-result'), error=form.querySelector('.ct-error');
  for(const input of form.querySelectorAll('input[type=date]')) {
    input.min=dateValue(0);
    input.value=dateValue(Number(input.dataset.offset));
  }
  form.addEventListener('input',()=>{error.hidden=true});
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const values=Object.fromEntries(new FormData(form));
    const errorText=m.validate?.(values);
    if(errorText){error.textContent=errorText;error.hidden=false;return;}
    const s=m.summary(values);
    error.hidden=true;
    box.innerHTML=`<p class="ct-eyebrow">Ready to review</p><h3>${html(s.title)}</h3><ul>${s.lines.map(l=>`<li>${html(l)}</li>`).join('')}</ul>${s.link?link(s.link[1],s.link[0]):''}<button type="button" class="ct-back">← Edit choices</button>`;
    form.hidden=true;box.hidden=false;box.focus();
    box.querySelector('.ct-back').addEventListener('click',()=>{
      box.hidden=true;form.hidden=false;form.querySelector('input, select')?.focus();
    });
  });
}
