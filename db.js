/* Local-only storage adapter. Replace with a secured server adapter in a later release.
   No patient/family data leaves the browser. IndexedDB can be cleared by OS/browser. */
(() => {
  const DB_NAME='au-fil-de-toi-local-v1', VERSION=1;
  let db;
  const req = r => new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
  const complete=tx=>new Promise((resolve,reject)=>{tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error||new Error('Écriture non terminée'));tx.onabort=()=>reject(tx.error||new Error('Écriture annulée'));});
  function open(){if(db)return Promise.resolve(db);return new Promise((resolve,reject)=>{if(!window.indexedDB){reject(new Error("Stockage local non disponible"));return;}let r=indexedDB.open(DB_NAME,VERSION);r.onupgradeneeded=()=>{let d=r.result;for(const n of ['memories','settings','trails','interviews']) if(!d.objectStoreNames.contains(n))d.createObjectStore(n,{keyPath:'id'});};r.onsuccess=()=>{db=r.result;db.onversionchange=()=>{db.close();db=null;};resolve(db);};r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error("Ferme l’autre onglet de l’application."));});}
  async function getAll(store){let d=await open();return req(d.transaction(store,'readonly').objectStore(store).getAll());}
  async function get(store,id){let d=await open();return req(d.transaction(store,'readonly').objectStore(store).get(id));}
  async function put(store,value){let d=await open(),tx=d.transaction(store,'readwrite'),done=complete(tx);tx.objectStore(store).put(value);await done;return value;}
  async function remove(store,id){let d=await open(),tx=d.transaction(store,'readwrite'),done=complete(tx);tx.objectStore(store).delete(id);await done;}
  async function batch(items){let d=await open(),names=[...new Set(items.map(x=>x.store))];if(!names.length)return;let tx=d.transaction(names,'readwrite'),done=complete(tx);for(const x of items)tx.objectStore(x.store).put(x.value);await done;}
  async function erase(){let d=await open(),tx=d.transaction(['memories','settings','trails','interviews'],'readwrite'),done=complete(tx);for(const n of tx.objectStoreNames)tx.objectStore(n).clear();await done;}
  async function blobToBase64(blob){return new Promise((resolve,reject)=>{const rd=new FileReader();rd.onload=()=>resolve(String(rd.result).split(',')[1]);rd.onerror=()=>reject(rd.error);rd.readAsDataURL(blob);});}
  function fromBase64(data,type='application/octet-stream'){if(typeof data!=='string')throw new Error('Fichier invalide');let decoded=atob(data),chunks=[];for(let i=0;i<decoded.length;i+=65536){let str=decoded.slice(i,i+65536),a=new Uint8Array(str.length);for(let j=0;j<str.length;j++)a[j]=str.charCodeAt(j);chunks.push(a);}return new Blob(chunks,{type});}
  window.MemoryDB={open,getAll,get,put,remove,batch,erase,blobToBase64,fromBase64};
})();
