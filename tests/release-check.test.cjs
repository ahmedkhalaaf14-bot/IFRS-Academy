const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const source=fs.readFileSync(require('node:path').join(__dirname,'../release-check.js'),'utf8');
function harness(){
 const elements=[]; const events={}; let latest='20', destination;
 const document={documentElement:{dataset:{release:'19'}},hidden:false,createElement(){const el={style:{},setAttribute(){},append(){}};elements.push(el);return el},body:{append(){}},addEventListener(n,fn){events[n]=fn}};
 const context={document,window:{addEventListener(n,fn){events[n]=fn}},location:{href:'https://example.test/app/?lesson=7#reader',replace(u){destination=u}},URL,AbortController,Date,setTimeout(){return 1},clearTimeout(){},setInterval(){},fetch:async()=>({ok:true,text:async()=>latest}),DOMParser:class{parseFromString(s){return {documentElement:{dataset:{release:s}}}}}};
 vm.runInNewContext(source,context);
 return {elements,events,setLatest(v){latest=v},destination:()=>destination};
}
const flush=()=>new Promise(resolve=>setImmediate(resolve));
test('new release notice preserves reader URL on update',async()=>{
 const h=harness();await flush();assert.equal(h.elements[0].hidden,false);
 h.elements[2].onclick();const url=new URL(h.destination());
 assert.equal(url.searchParams.get('lesson'),'7');assert.equal(url.hash,'#reader');assert.equal(url.searchParams.get('release'),'20');
});
test('server rollback clears stale update notice',async()=>{
 const h=harness();await flush();h.setLatest('19');await h.events.online();
 assert.equal(h.elements[0].hidden,true);
});
test('invalid release does not advertise an update',async()=>{
 const h=harness();await flush();h.setLatest('19');await h.events.online();h.setLatest('invalid');await h.events.online();assert.equal(h.elements[0].hidden,true);
});
