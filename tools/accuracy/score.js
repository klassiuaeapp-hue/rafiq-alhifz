// usage: node score.js correct_out.json [mistakes_out.json] [list]   (outputs of run.mjs; mistakes = audio of ayah X checked against a similar ayah Y)
const H=require('../../hifz.js');const S=require('../../simple.json');const fs=require('fs');
const C=JSON.parse(fs.readFileSync(process.argv[2]));
let W=0,F=0,ay=0,perf=0;const lps=[];const list=[];
for(const [k,o] of Object.entries(C)){W+=o.total;ay++;const fl=o.flagged;F+=fl.length;if(!fl.length)perf++;for(const x of fl){lps.push(x.lp);list.push(`${x.kind} ${x.w}←${x.h} lp=${x.lp} | ${k.split('/').pop()}`)}}
console.log('CORRECT recitations: ayahs',ay,'words',W,'false flags',F,(F/W*100).toFixed(2)+'%','ayahs fully right',(perf/ay*100).toFixed(1)+'%');
if(process.argv[4])console.log(list.join('\n'));
if(process.argv[3]){const M=JSON.parse(fs.readFileSync(process.argv[3]));const mt=[];let exp=0,det=0;
 for(const [k,o] of Object.entries(M)){const [f,ra]=k.split('|');const m=f.match(/_(\d{3})(\d{3})\.mp3/);const [s2,a2]=ra.split(':').map(Number);
  const truth=H.compare([{ayah:a2,text:S[s2-1][a2-1]}],S[+m[1]-1][+m[2]-1]);const tb=truth.marks.filter(x=>x.ayah&&x.kind!=='ok').map(x=>x.ayah+':'+x.word);
  const g={};for(const x of o.flagged)g[x.k]=x;exp+=tb.length;for(const t of tb){if(g[t]){det++;mt.push(g[t].lp)}else mt.push('MISS')}}
 const fin=mt.filter(x=>typeof x==='number'||x===null);console.log('MISTAKES: real',exp,'flagged',det);
 for(const T of [-1,-2,-3,-4,-5,-6,-8,-10]){const fpU=lps.filter(x=>x!=null&&x>T).length,mU=fin.filter(x=>x!=null&&x>T).length;console.log(`T=${T}: false flags left ${F-fpU} (${((F-fpU)/W*100).toFixed(2)}%), real mistakes turned "unsure" ${mU}/${exp}`)}
 console.log('mistake lp sorted (top):',fin.filter(x=>x!=null).sort((a,b)=>b-a).slice(0,15).join(' '));
}
console.log('false-flag lp sorted:',lps.map(x=>x==null?'null':x).sort((a,b)=>b-a).join(' '));
