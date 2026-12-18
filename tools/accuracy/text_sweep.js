const {compare}=require('../../hifz.js');
const S=require('../../simple.json'),U=require('../../uthmani.json');
const WQ=/^[\u06D6-\u06ED]+$/;
for (const [name,src] of [['simple',S],['uthmani',U]]){
 let words=0,bad=0,ay=0,ex={};
 S.forEach((su,i)=>su.forEach((t,j)=>{const hyp=src[i][j].split(/\s+/).filter(w=>!WQ.test(w)).join(' ');const r=compare([{ayah:j+1,text:t}],hyp);words+=r.words_total;const e=r.errors.length;bad+=r.words_total-r.words_correct;if(e)ay++;for(const x of r.errors){const k=x.text+' ← '+x.heard;ex[k]=(ex[k]||0)+1}}));
 const top=Object.entries(ex).sort((a,b)=>b[1]-a[1]);
 console.log(name,'words',words,'false-wrong',bad,'ayahs with errors',ay,'distinct',top.length);console.log(top.slice(0,40).map(x=>x[1]+' '+x[0]).join('\n'));
}
