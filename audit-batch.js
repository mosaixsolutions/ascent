#!/usr/bin/env node
/* Adversarial audit of one batch: the checks that have caught real defects.
   Usage: node audit-batch.js src/53-items-m-c.js */
'use strict';
const fs=require('fs'),vm=require('vm'),p=require('path');
const {order}=require('./build-order');
const ctx=vm.createContext({console});
vm.runInContext(order.filter(f=>/^\d+-(taxonomy|concepts|tactics|items|balance)/.test(f))
  .map(f=>fs.readFileSync(p.join('src',f),'utf8')).join('\n')+';globalThis.I=ITEMS;',ctx);
const ALL=ctx.I;
const file=process.argv[2];
const ids=new Set(fs.readFileSync(file,'utf8').match(/id:'([^']+)'/g).map(s=>s.slice(4,-1)));
const b=ALL.filter(q=>ids.has(q.id));

/* measure what renders, not the LaTeX source — see verify-content.js */
const renderedLength=s=>String(s).replace(/\$/g,'')
  .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g,'$1/$2')
  .replace(/\\sqrt\{([^{}]*)\}/g,'\u221a$1')
  .replace(/\^\{([^{}]*)\}/g,'^$1').replace(/_\{([^{}]*)\}/g,'_$1')
  .replace(/\\[a-zA-Z]+/g,'x').replace(/[{}]/g,'').length;
const tell=(it,min)=>{let n=0,h=0;for(const q of it){if(q.fmt!=='MC')continue;
  const L=q.choices.map(renderedLength),s=L.slice().sort((a,b)=>b-a);
  if(s[0]-s[1]<min)continue;n++;if(L[q.ans]===s[0])h++;}
  return n?`${n} items, ${(100*h/n).toFixed(1)}%`:'none eligible';};

console.log(`\n${p.basename(file)} — ${b.length} items\n`);
console.log('  length tell, any margin      : '+tell(b,1));
console.log('  length tell, visible (4+ ch) : '+tell(b,4));
console.log('  bank, any margin             : '+tell(ALL,1));
console.log('  bank, visible (4+ ch)        : '+tell(ALL,4));

const mc=b.filter(q=>q.fmt==='MC'),pos=[0,0,0,0];mc.forEach(q=>pos[q.ans]++);
console.log('  key positions                : '+pos.map((c,i)=>'ABCD'[i]+' '+(100*c/mc.length).toFixed(0)+'%').join('  '));
console.log('  grid-ins                     : '+b.filter(q=>q.fmt==='SPR').length+' of '+b.length);

/* R&W shares the real test's stock stems by design, so uniqueness lives in the
   passage; Math has no passage, so the stem is what must be unique. */
const strip=s=>s.replace(/^While researching a topic, a student has taken the following notes:\s*/,'');
const seenP=new Map(),seenS=new Map();let dup=0;
for(const q of ALL){
  if(q.sec==='RW'){ if(!q.passage)continue; const k=strip(q.passage).slice(0,60);
    if(seenP.has(k)){dup++;console.log('  DUP passage '+q.id+' / '+seenP.get(k));}else seenP.set(k,q.id); }
  else { const k=q.stem.slice(0,70);
    if(seenS.has(k)){dup++;console.log('  DUP stem '+q.id+' / '+seenS.get(k));}else seenS.set(k,q.id); }
}
console.log('  duplicates across bank       : '+dup);

let worst=0,wid='';
for(const q of b){ if(q.fmt!=='MC')continue; const L=q.choices.map(renderedLength);
  const r=Math.max(...L)/Math.min(...L); if(r>worst){worst=r;wid=q.id;} }
console.log('  worst choice spread          : '+worst.toFixed(2)+' ('+wid+')');
console.log('  MC without a trap            : '+b.filter(q=>q.fmt==='MC'&&q.trapAns===undefined).length);
console.log('  items without why            : '+b.filter(q=>!q.why).length);
console.log('  Math items without verify    : '+b.filter(q=>q.sec==='M'&&!q.verify&&!q.interp).length);
console.log('');
