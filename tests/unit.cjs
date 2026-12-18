const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const base=path.resolve(__dirname,'..');
const catalogue={};for(const f of fs.readdirSync(path.join(base,'assets')).filter(x=>x.endsWith('.json')))catalogue[f.slice(0,-5)]=JSON.parse(fs.readFileSync(path.join(base,'assets',f),'utf8'));
const els=new Map();const document={querySelector:s=>els.get(s)||null,addEventListener(){}};els.set('#main',{});els.set('#dialog',{addEventListener(){}});els.set('#dialog-content',{});const window={CATALOGUE:catalogue,MemoryDB:{blobToBase64:async blob=>Buffer.from(await blob.arrayBuffer()).toString('base64'),fromBase64:(data,type)=>new Blob([Buffer.from(data,'base64')],{type})},addEventListener(){}};
const ctx={window,document,console,URL,Blob,TextEncoder,Uint8Array,DataView,crypto:globalThis.crypto,Math,Date,location:{hash:'#accueil'},setTimeout,clearTimeout};
vm.createContext(ctx);
let code=fs.readFileSync(path.join(base,'app.js'),'utf8');
code=code.replace(/boot\(\);\s*\}\)\(\);\s*$/, 'window.TEST={state,renderHome,renderRetrouver,renderFeuilleter,renderTransmettre,renderInterviews,renderInterview,renderBook,renderTimeline,renderMemory,renderCatResults,catalogueItems,filterMemories,matchBook,esc,readDate,zipStore,digest,decodeMemory,createDeposits,getCover,coverArt,portableAppearance,decodeAppearance,openCompose,openEdit};})();');
vm.runInContext(code,ctx);
(async()=>{
const t=window.TEST;assert(t);assert.equal(catalogue.etapes.items.length,418);assert.equal(catalogue.dernieres_fois.items.length,90);assert.equal(catalogue.questions_souvenirs.items.length,254);assert.equal(catalogue.entrevues.items.length,14);assert.equal(catalogue.capsules.items.length,32);assert.equal(catalogue.modeles_livres.items.length,13);
for(let html of [t.renderHome(),t.renderRetrouver(),t.renderFeuilleter(),t.renderTransmettre(),t.renderInterviews(),t.renderTimeline()]){assert(html.length>300);assert(!html.includes('undefined'));assert(!html.includes('NaN'));}
t.state.cat='etapes';t.state.catQuery='premiere dent';assert(t.catalogueItems().some(x=>x.title==='Première dent apparue'));assert(!t.catalogueItems().some(x=>x.title==='Premier vélo sans pédales'));
t.state.cat='dernieres_fois';t.state.catQuery='';assert.equal(t.catalogueItems().length,90);
let m={id:'demo',title:'Mot <script>',textOriginal:'Bonjour le chat!',kind:'citation',date:{precision:'age_approx',label:'Vers 3 ans',value:'Vers 3 ans',sort:null},period:'petite',author:'Maman',files:[],contributions:[],themeIds:['langage'],createdAt:'2026-12-17T00:00:00Z',updatedAt:'2026-12-17T00:00:00Z'};
t.state.memories=[m];t.state.catQuery='bonjour';assert.equal(t.filterMemories().length,1);t.state.catQuery='inexistant';assert.equal(t.filterMemories().length,0);
const words=catalogue.modeles_livres.items.find(b=>b.id==='liv-tes-mots');assert(t.matchBook(words,m));assert(!t.matchBook(catalogue.modeles_livres.items.find(b=>b.id==='liv-sons'),m));assert(!t.matchBook(catalogue.modeles_livres.items.find(b=>b.id==='liv-voix'),m));assert(t.renderMemory('demo').includes('&lt;script&gt;'));assert(!t.renderMemory('demo').includes('<script>'));assert(t.renderBook('liv-tes-mots').includes('Mot &lt;script&gt;'));
els.set('#precision',{value:'age_approx'});els.set('#event-date',{value:'Vers trois ans'});assert.equal(t.readDate().sort,null);assert.equal(t.readDate().label,'Vers trois ans');els.set('#precision',{value:'exact'});els.set('#event-date',{value:'2024-03-10'});assert.equal(t.readDate().sort,'2024-03-10');

// v0.2: one paste + separate files, no exclusive categorization and no fake dates.
const jpg={id:'fake-photo',name:'photo-demo.jpg',type:'image/jpeg',blob:new Blob([new Uint8Array([1,2,3])],{type:'image/jpeg'})};
const txt={id:'fake-txt',name:'old-text.txt',type:'text/plain',blob:new Blob(['ancien texte'])};
const meta={title:'',kind:'autre',themeIds:[],period:'',date:{precision:'unknown',label:'Sans date précise',sort:null,value:''},author:'Maman',prompt:'',catalogueId:null};
const raw=t.createDeposits({text:'Un long texte original\nEt un autre paragraphe',files:[jpg,txt],bulk:true,separate:true,meta});
assert.equal(raw.length,3);assert.equal(raw[0].textOriginal,'Un long texte original\nEt un autre paragraphe');assert.equal(raw[1].files[0].blob,jpg.blob);assert(raw.every(x=>x.classificationPending&&x.depositGroupId===raw[0].depositGroupId));assert.equal(new Set(raw.map(x=>x.id)).size,3);
const together=t.createDeposits({text:'Texte',files:[jpg,txt],bulk:true,separate:false,meta});assert.equal(together.length,1);assert.equal(together[0].files.length,2);
t.state.memories=[m,...raw];t.state.cat='en_vrac';t.state.catQuery='';assert.equal(t.filterMemories().length,3);assert(!t.matchBook(words,raw[0]));
t.state.appearance={id:'appearance',home:jpg,covers:{'liv-tes-mots':jpg}};
assert.equal(t.getCover('home').blob,jpg.blob);assert(t.renderHome().includes('personal-photo hero-art'));assert(t.renderBook('liv-tes-mots').includes('Personnaliser la couverture'));assert(t.renderFeuilleter().includes('personal-photo cover-art'));
const appearance=await t.portableAppearance();const restored=t.decodeAppearance(appearance);assert.equal(restored.home.blob.size,3);assert.equal(restored.covers['liv-tes-mots'].name,'photo-demo.jpg');assert.equal((await restored.home.blob.arrayBuffer()).byteLength,3);
assert.equal(t.decodeAppearance(null).home,null);
// render dialog with local DOM mock: details defaults to closed, no required repères.
const dialogEl=els.get('#dialog');dialogEl.open=true;dialogEl.close=()=>{};
t.openCompose({mode:'bulk'});const composeHTML=els.get('#dialog-content').innerHTML;assert(composeHTML.includes('Garder toutes les traces'));assert(composeHTML.includes('id="bulk-separate" checked'));assert(composeHTML.includes('<details class="optional-details">'));assert(!composeHTML.includes('<details class="optional-details" open'));assert(!composeHTML.includes('required'));
t.openEdit(raw[0].id);assert(els.get('#dialog-content').innerHTML.includes('classify-done'));

let z=t.zipStore([{name:'original.txt',bytes:new TextEncoder().encode('Bonjour les souvenirs!')},{name:'index.html',bytes:new TextEncoder().encode('<h1>Archive</h1>')}]);fs.writeFileSync('/tmp/test_au_fil_zip.zip',Buffer.from(await z.arrayBuffer()));assert.equal((await t.digest(new TextEncoder().encode('abc'))),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
console.log('OK: catalogues, écrans, recherche, livres, date incertaine, dépôt rapide/en vrac, boîte à classer, photos personnalisées et sauvegarde/restauration des photos, ZIP et SHA-256.');})().catch(e=>{console.error(e);process.exit(1)});
