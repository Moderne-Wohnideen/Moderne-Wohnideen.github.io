const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog'),homeTitle=document.title;
const pages={
about:['Über uns','Einfach Zuhause ist ein deutschsprachiges Wohnjournal. Jede Geschichte beginnt mit einem Raum und einer konkreten Frage. Wie kommt man bequem auf die Fensterbank? Wo steht die Leselampe am besten? Unsere digital erzeugten Raumbilder zeigen Einrichtungsideen, die du mit vorhandenen Möbeln ausprobieren kannst.'],
privacy:['Datenschutz','Deine Merkliste wird, wenn möglich, im lokalen Speicher dieses Browsers unter „ez-favoriten“ abgelegt. Durch erneutes Antippen des Lesezeichens entfernst du einzelne Einträge. Die Suche läuft direkt auf deinem Gerät. Diese Seite lädt ihre Bilder und Skripte aus dem eigenen Verzeichnis.'],
terms:['Nutzungsbedingungen','Die Wohnideen dienen der Inspiration. Prüfe Maße, Material und Pflegehinweise für deine eigene Einrichtung. Die Abbildungen sind illustrative Entwürfe. Sie zeigen keine konkreten Produktangebote.'],
contact:['Kontakt','Schreib uns bei Fragen oder Anregungen an <a class="back" href="mailto:contact@carolynadamsulo-creator.github.io">contact@carolynadamsulo-creator.github.io</a>.']};
let slide=0,room='Alle',saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem('ez-favoriten')||'[]'))}catch{}
const arrow='<svg viewBox="0 0 24 24"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>';
const heroTitles=['Wohnen in|warmen Tönen','Salbeigrün und|offene Regale','Leinen in|sanftem Altrosa','Ein Fensterplatz|zum Frühstück','Eine Leseecke|in Olivgrün','Ein Kräutergarten|auf dem Stadtbalkon'];
function feature(){
 const p=posts[slide];
 $('.hero').innerHTML=`<img src="${p.image}" alt="${p.alt}" fetchpriority="high"><div aria-live="polite"><div class="label">Im Fokus &nbsp; / &nbsp; ${p.room}</div><h1>${heroTitles[slide].replace('|','<i>')}</i></h1><p>${p.intro}</p><a class="cta" href="#${p.id}">Beitrag lesen ${arrow}</a></div><div class="controls"><span>0${slide+1}<b><em style="width:${100*(slide+1)/6}%"></em></b>06</span><button data-step="-1" aria-label="Zurück" style="transform:rotate(180deg)">${arrow}</button><button data-step="1" aria-label="Weiter">${arrow}</button></div>`;
}
const save=p=>`<button class="save" data-save="${p.id}" aria-label="Merken – ${p.title}" aria-pressed="${saved.has(p.id)}">${$('.tools a svg').outerHTML}</button>`;
const meta=p=>`<div class="meta">${p.room} <small>· &nbsp; ${new Date(p.date).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'})}</small></div>`;
function cards(list){
 $('.grid').innerHTML=list.map(p=>`<div class="card"><a href="#${p.id}"><div class="photo"><img loading="lazy" src="${p.image}" alt="${p.alt}"></div>${meta(p)}<h3>${p.title}</h3><p>${p.intro}</p></a>${save(p)}</div>`).join('')||'<p>Hier ist noch Platz für deine Lieblingsideen. <a class="back" href="#ideen">Wohnideen entdecken →</a></p>';
}
function filter(){
 document.querySelectorAll('[data-room]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.room===room));
 cards(room==='Alle'?[...posts.slice(1),posts[0]]:posts.filter(p=>p.room===room));
}
function render(){
 dialog.close();
 const id=location.hash.slice(1),p=posts.find(p=>p.id===id),back='<a class="back" href="#ideen">← Alle Wohnideen</a>';
 document.title=homeTitle;
 $('#count').textContent=saved.size||'';
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===location.hash));
 if(p){
 document.title=p.title+' | Einfach Zuhause';
 main.innerHTML=`<article>${back}${meta(p)}<h1>${p.title}</h1><div class="card"><img src="${p.image}" alt="${p.alt}">${save(p)}</div>${p.content}<hr>${back}</article>`;
 }else if(Object.hasOwn(pages,id)){
 const [title,copy]=pages[id];main.innerHTML=`<article>${back}<h1>${title}</h1><p>${copy}</p></article>`;
 }else if(id==='merkliste'){
 main.innerHTML='<section class="collection"><h1>Merkliste</h1><div class="grid"></div></section>';cards(posts.filter(p=>saved.has(p.id)));
 }else{
 room='Alle';
 main.innerHTML=`<section class="hero"></section><section class="collection"><div class="bar"><h2>Wohnideen</h2><div class="filters">${['Alle',...posts.map(p=>p.room)].map(r=>'<button data-room="'+r+'">'+r+'</button>').join('')}</div></div><div class="grid"></div></section>`;
 feature();filter();
 }
 scrollTo(0,id==='ideen'?$('.collection').offsetTop:0);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(a){dialog.close();if(a.hash===location.hash)render();return}
 const b=e.target.closest('button');if(!b)return;
 const {step,save,room:r}=b.dataset;
 if(step){slide=(slide+Number(step)+6)%6;feature();$('[data-step="'+step+'"]').focus({preventScroll:true})}
 if(r){room=r;filter()}
 if(save){
 saved.has(save)?saved.delete(save):saved.add(save);
 try{localStorage.setItem('ez-favoriten',JSON.stringify([...saved]))}catch{}
 $('#count').textContent=saved.size||'';b.setAttribute('aria-pressed',saved.has(save));
 if(location.hash==='#merkliste')cards(posts.filter(p=>saved.has(p.id)));
 }
});
function search(){
 const q=$('#query').value.trim().toLowerCase();
 $('#results').innerHTML=posts.filter(p=>[p.title,p.excerpt,p.room,p.tags].join(' ').toLowerCase().includes(q)).map(p=>`<a href="#${p.id}"><img src="${p.image}" alt="">${p.title}</a>`).join('')||'Keine Treffer. Probiere eine andere Farbe oder einen Raum.';
}
$('#query').oninput=search;
$('#search').onclick=()=>{$('#query').value='';search();dialog.showModal()};
window.addEventListener('hashchange',render);render();