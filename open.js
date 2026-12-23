'use strict';
// The key is the part of the link after "#". Browsers never send that part to the server.
(async()=>{
const say=t=>{document.getElementById('gate').textContent=t;};
const tag=location.hash.slice(1);
if(!tag)return say('This page needs the full link, including the part after the #.');
let key,raw,buf;
try{key=await crypto.subtle.importKey('raw',Uint8Array.from(atob(tag.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);}
catch{return say('That link isn’t complete. Copy the whole thing and try again.');}
try{const r=await fetch('page.bin',{cache:'no-cache'});if(!r.ok)throw Error();raw=await r.arrayBuffer();}
catch{return say('Couldn’t load the page. Check your connection and reload.');}
try{buf=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},key,raw.slice(12));}
catch{return say('That link doesn’t open this page.');}
const html=new TextDecoder().decode(buf);
document.open();document.write(html);document.close();
})();
