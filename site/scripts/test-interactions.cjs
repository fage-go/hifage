const fs=require('fs'),vm=require('vm'),assert=require('assert');
function boot(base='/',path=base,testNewsFixture){
 let document,now=10000;class El{constructor(tag='div'){this.tag=tag;this.handlers={};this.children=[];this.attrs={};this.dataset={};this.style={setProperty(){},removeProperty(){}};this.classes=new Set();this.classList={add:x=>this.classes.add(x),remove:x=>this.classes.delete(x),contains:x=>this.classes.has(x)};this.queries={};}addEventListener(k,v){this.handlers[k]=v}setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}append(...e){this.children.push(...e)}replaceChildren(...e){this.children=e}querySelectorAll(s){return [this.querySelector(s)]}querySelector(s){return this.queries[s]??=new El('button')}showModal(){this.open=true}close(){this.open=false;this.handlers.close?.()}focus(){document.activeElement=this}getBoundingClientRect(){return{left:20,top:20,right:400,bottom:400,width:380,height:380}}}
 const els={},buttons=Array.from({length:5},()=>new El('button'));document={body:new El(),documentElement:{dataset:{base}},getElementById:id=>els[id]??=new El(),querySelectorAll:()=>buttons,querySelector:s=>els[s]??=new El(),createElement:tag=>new El(tag),createElementNS:(ns,tag)=>new El(tag)};const location={pathname:path},paths=[path];let at=0;const window={handlers:{},addEventListener(k,v){this.handlers[k]=v}},history={pushState(a,b,p){paths.splice(++at);paths[at]=p;location.pathname=p;}},reduced={matches:true,addEventListener(){}};class Clock extends Date{static now(){return now}}
 const context=vm.createContext({document,window,location,history,Image:class{},matchMedia:()=>reduced,setInterval(){},clearInterval(){},Intl,Date:Clock,testNewsFixture});for(const file of ['content.js','skill-catalog.js','finder-data.js','character.js','news-data.js','reading-backpack.js','desk.js','app.js']){vm.runInContext(fs.readFileSync(__dirname+'/../public/'+file,'utf8').replace(/^import .*;\n/gm,'').replace(/export /g,''),context);if(file==='news-data.js'&&testNewsFixture!==undefined)vm.runInContext('newsDays.splice(0,newsDays.length,...JSON.parse(JSON.stringify(testNewsFixture)))',context);}
 return{els,buttons,document,location,window,context,now:x=>now+=x,back(){if(at){location.pathname=paths[--at];window.handlers.popstate()}},forward(){if(at<paths.length-1){location.pathname=paths[++at];window.handlers.popstate()}}};}
for(const base of ['/','/hifage/']){
 let c=boot(base);assert(!c.els['resource-modal'].open);for(const [i,id] of ['skills','news','notes','games','projects'].entries()){c.buttons[i].handlers.click();assert.equal(c.location.pathname,base+'desk/'+id+'/');assert(c.els['resource-modal'].open);if(i===1||i===2){assert.equal(c.els['resource-modal'].dataset.layout,'reading');assert(!c.els['reading-card'].hidden);assert(c.els['resource-modal'].querySelector('.backpack-left').hidden);c.els['resource-modal'].handlers.cancel({preventDefault(){}});continue;}assert.equal(c.els['backpack-slots'].children.length,i===0?10:5);assert.equal(c.els['backpack-slots'].children.filter(x=>x.tag==='button').length,i===0?6:i===4?2:1);assert(c.els['backpack-slots'].children.filter(x=>x.tag==='div').every(x=>x.attrs['aria-hidden']==='true'));const links=c.els['backpack-actions'].children;if(i===0){assert.equal(links[0].href,'https://download.hifage.com/v2/assets/skills/pixel-character-master.zip');assert.equal(links[0].download,'pixel-character-master.zip');c.els['backpack-slots'].children[0].handlers.keydown({key:'ArrowRight',preventDefault(){}});assert.equal(c.els['backpack-title'].textContent,'像素角色精灵表');c.els['backpack-slots'].children[4].handlers.click();assert.equal(c.els['backpack-title'].textContent,'Dot 工作底座');assert.equal(c.els['backpack-actions'].children[0].href,'https://download.hifage.com/v2/assets/skills/dot-work-foundation.zip');assert.equal(c.els['backpack-actions'].children[1].href,base+'skills/dot-work-foundation/');c.els['backpack-slots'].children[5].handlers.click();assert.equal(c.els['backpack-title'].textContent,'发哥科普动画');assert.equal(c.els['backpack-actions'].children[0].href,'https://hifage.com/downloads/skills/fage-science-animation-v1-0-0.zip');assert.equal(c.els['backpack-actions'].children[1].href,base+'skills/fage-science-animation-v1-0-0/');}if(i===1||i===2){assert.equal(c.els['backpack-qr'].src,base+'assets/wechat-qr.jpg');assert(!c.els['backpack-qr'].hidden)}if(i===4){assert.equal(links[1].href,base+'projects/magicnotice/#release-heading');assert.equal(links[2].href,base+'projects/magicnotice/');c.els['backpack-slots'].children[1].handlers.click();assert.equal(c.els['backpack-title'].textContent,'掐指一算');assert.equal(c.els['backpack-actions'].children[0].href,base+'tools/xiao-liu-ren/');}c.els['resource-modal'].handlers.cancel({preventDefault(){}});assert(!c.els['resource-modal'].open);assert.equal(c.location.pathname,base);assert.equal(c.document.activeElement,c.buttons[i]);c.back();assert(c.els['resource-modal'].open);c.forward();assert(!c.els['resource-modal'].open);}
 for(const id of ['skills','news','notes','games','projects']){c=boot(base,base+'desk/'+id+'/');assert(c.els['resource-modal'].open);assert(c.els['backpack-actor'].src.startsWith(base+'assets/'));c.els['resource-modal'].querySelector('.backpack-close').handlers.click();assert.equal(c.location.pathname,base)}
 c=boot(base);c.els.person.handlers.click();c.now(1200);c.els.person.handlers.click();c.now(1100);c.els.person.handlers.click();assert(c.els['character-drawer'].open);c.els['character-drawer'].querySelector('.drawer-close').handlers.click();assert.equal(c.document.activeElement,c.els.person);assert.throws(()=>c.context.skillDownload('../evil'));
}
console.log('PASS root/subpath: five initial deep links, per-category inventory/QR/links, immediate open, arrow selection, Escape/close/focus, Back/Forward, character drawer and allowlist');

const css=fs.readFileSync(__dirname+'/../public/backpack.css','utf8'),desk=fs.readFileSync(__dirname+'/../public/desk.js','utf8');assert(css.includes('grid-template-columns:repeat(5,minmax(0,1fr))'));assert(css.includes('aspect-ratio:1'));assert(css.includes('.backpack-slot[aria-pressed=true]:before'));assert(css.includes('focus-visible'));for(const forbidden of ['spark-','PerimeterSpark','perimeterSpark','createElementNS','conic-gradient','@keyframes']){assert(!css.includes(forbidden));assert(!desk.includes(forbidden));}console.log('PASS five square slots, static selected border, independent focus ring; no particle SVG, hooks or keyframes');

// Independent fixtures keep UI behavior tests stable as published editions grow.
const sampleItem=(title,url)=>({title,summary:'Fixture description',source:'Fixture',sourceDate:'2025-01-02',url});
const sampleDays=[
 {date:'2025-01-02',editions:[{id:'am',title:'发哥早报',time:'06:00',sample:true,items:[sampleItem('Fixture A','https://example.com/a')]},{id:'pm',title:'发哥晚报',time:'18:00',sample:true,items:[sampleItem('Fixture B','https://example.com/b')]}]},
 {date:'2025-01-01',editions:[{id:'am',title:'发哥早报',time:'06:00',sample:true,items:[sampleItem('Fixture C','https://example.com/c')]}]}
];
for(const base of ['/','/hifage/']){
 const c=boot(base,base+'desk/news/',sampleDays);
 assert.equal(c.els['reading-dates'].children.length,2);assert.equal(c.els['reading-dates'].children[0].attrs['aria-selected'],'true');assert.equal(c.els['reading-content'].children.length,2);
 const row=c.els['reading-content'].children[0].children[1];assert.equal(row.href,'https://example.com/a');assert.equal(row.target,'_blank');assert.equal(row.rel,'noopener noreferrer');
 c.els['reading-dates'].children[0].handlers.keydown({key:'ArrowRight',preventDefault(){}});assert.equal(c.els['reading-dates'].children[1].attrs['aria-selected'],'true');assert.equal(c.els['reading-content'].children[0].children[1].href,'https://example.com/c');
 assert.equal(c.context.defaultNewsDate('2025-01-01'),'2025-01-01');assert.equal(c.context.defaultNewsDate('2026-11-19'),'2025-01-02');assert.equal(c.els['reading-notice'].textContent,'历史样例');
 const notes=boot(base,base+'desk/notes/');assert.equal(notes.els['reading-content'].children[0].href,base+'notes/wechat/');assert(notes.els['reading-dates'].hidden);
}
console.log('PASS deterministic two-tab keyboard, editions, direct links, notes entrance at root/subpath');

// Validate production data generically, without assumptions about dates/count/sample-only state.
const source=fs.readFileSync(__dirname+'/../public/news-data.js','utf8');assert.equal(source.split('// NEWS_DATA_START').length,2);assert.equal(source.split('// NEWS_DATA_END').length,2);
const raw=JSON.parse(source.split('// NEWS_DATA_START\n')[1].split('\n// NEWS_DATA_END')[0]);assert(Array.isArray(raw));
// Keep historical edition labels and the two established release cutovers.
const dailyFrom='2026-11-30';
const expectedLegacyTime=(date,id)=>id==='am'
 ? date<'2026-11-25'?'06:00':'09:00'
 : date<'2026-11-24'?'18:00':'20:00';

function validatePublishedNews(days){
 const dates=new Set();
 for(const day of days){
  assert(/^\d{4}-\d{2}-\d{2}$/.test(day.date));
  assert(!dates.has(day.date));dates.add(day.date);
  assert(Array.isArray(day.editions));
  const daily=day.date>=dailyFrom,ids=new Set();
  if(daily)assert.equal(day.editions.length,1,day.date+' must have exactly one daily edition');
  for(const edition of day.editions){
   assert((daily?['daily']:['am','pm']).includes(edition.id),day.date+' edition id');
   assert(!ids.has(edition.id));ids.add(edition.id);
   assert.equal(typeof edition.sample,'boolean');
   if(daily)assert.equal(edition.sample,false,day.date+' daily edition must be published');
   assert.equal(edition.title,daily?'发哥日报':edition.id==='am'?'发哥早报':'发哥晚报');
   assert.equal(edition.time,daily?'09:30':expectedLegacyTime(day.date,edition.id),day.date+' '+edition.id+' edition time');
   assert(Array.isArray(edition.items));
   if(daily)assert(edition.items.length>0,day.date+' daily edition must contain news');
   for(const item of edition.items){
    for(const field of ['title','summary','source','sourceDate','url'])assert.equal(typeof item[field],'string');
    assert(item.title.trim()&&item.summary.trim()&&item.source.trim());assert(/^\d{4}-\d{2}-\d{2}$/.test(item.sourceDate));
    const url=new URL(item.url);assert.equal(url.protocol,'https:');assert(!url.username&&!url.password);
   }
  }
 }
}
validatePublishedNews(raw);
for(const base of ['/','/hifage/']){
 const c=boot(base,base+'desk/news/');const shown=c.context.visibleNewsDays(raw);assert.equal(c.els['reading-dates'].children.length,shown.length);const hasReal=raw.some(d=>d.editions.some(e=>e.sample===false&&e.items.length));if(hasReal){assert(shown.every(d=>d.editions.every(e=>e.sample===false)));assert(c.els['reading-notice'].hidden);}else if(shown.length){assert.equal(c.els['reading-notice'].textContent,'历史样例');}
}
console.log('PASS published data strict JSON markers, shape, HTTPS links, edition times, live navigation without fixed dates');

const real={date:'2026-11-19',editions:[{id:'am',title:'发哥早报',time:'06:00',sample:false,items:[sampleItem('<img onerror=x>','https://example.com/real')]},{id:'pm',title:'发哥晚报',time:'18:00',sample:true,items:[sampleItem('Hidden sample','https://example.com/sample')]}]};
for(const base of ['/','/hifage/']){
 const mixed=[...sampleDays,real],c=boot(base,base+'desk/news/',mixed),visible=c.context.visibleNewsDays(mixed);
 assert.equal(visible.length,1);assert.equal(visible[0].editions.length,1);assert.equal(visible[0].editions[0].id,'am');assert.equal(c.context.defaultNewsDate('2026-11-19',mixed),'2026-11-19');assert.equal(c.context.defaultNewsDate('2026-11-20',mixed),'2026-11-19');assert.equal(c.els['reading-dates'].children.length,1);assert(c.els['reading-notice'].hidden);assert.equal(c.els['reading-content'].children[0].children[1].children[0].textContent,'<img onerror=x>');
 assert.equal(c.context.visibleNewsDays([]).length,0);assert.equal(c.context.defaultNewsDate('2026-11-19',[]),null);assert.equal(c.context.visibleNewsDays([{date:'2026-11-20',editions:[{sample:false,items:[]}]}]).length,0);assert.equal(c.context.visibleNewsDays([...sampleDays,{date:'2026-11-20',editions:[]}]).length,2);assert.equal(c.context.visibleNewsDays(null).length,0);
 const empty=boot(base,base+'desk/news/',[]);assert(empty.els['reading-dates'].hidden);assert.equal(empty.els['reading-content'].children[0].textContent,'还没有已发布的资讯。');
}
console.log('PASS deterministic mixed sample/real filtering, safe text rendering, empty data, no live fixture');


// A new daily report and the older AM/PM archive share the real date tabs and renderer.
const editionItem=(title)=>({...sampleItem(title,'https://example.com/'+title),sourceDate:'2026-11-29'});
const legacyDay={date:'2026-11-29',editions:[
 {id:'am',title:'发哥早报',time:'09:00',sample:false,items:[editionItem('am')]},
 {id:'pm',title:'发哥晚报',time:'20:00',sample:false,items:[editionItem('pm')]}
]};
const daily={id:'daily',title:'发哥日报',time:'09:30',sample:false,items:[editionItem('daily')]};
const dailyDay={date:dailyFrom,editions:[daily]};
validatePublishedNews([dailyDay,legacyDay]);
for(const editions of [[],[daily,daily],[daily,legacyDay.editions[1]],[legacyDay.editions[0]],
 [{...daily,time:'09:00'}],[{...daily,title:'发哥早报'}],[{...daily,sample:true}],[{...daily,items:[]}]])
 assert.throws(()=>validatePublishedNews([{...dailyDay,editions}]));
assert.throws(()=>validatePublishedNews([{...legacyDay,editions:[daily]}]));

for(const base of ['/','/hifage/']){
 const c=boot(base,base+'desk/news/',[legacyDay,dailyDay]);
 const tabs=c.els['reading-dates'].children,content=c.els['reading-content'];
 const headings=()=>content.children.map(group=>group.children[0].children[0].textContent);
 assert.equal(tabs.length,2);
 tabs[0].handlers.click();assert.deepEqual(headings(),['发哥日报']);assert.equal(content.children[0].children[1].href,'https://example.com/daily');
 tabs[0].handlers.keydown({key:'ArrowRight',preventDefault(){}});assert.deepEqual(headings(),['发哥早报','发哥晚报']);
 assert.equal(content.children[1].children[1].href,'https://example.com/pm');
 tabs[1].handlers.click();assert.deepEqual(headings(),['发哥早报','发哥晚报']);
 assert.equal(c.context.defaultNewsDate(dailyFrom),dailyFrom);
 assert.equal(c.context.defaultNewsDate('2026-12-01'),dailyFrom);
 assert.equal(c.context.defaultNewsDate(dailyFrom,[legacyDay]),legacyDay.date);
}
console.log('PASS daily-only data and display starting Nov 30, including archived AM/PM tabs and rejection of mixed, empty or mistimed editions');
