const H=require('../../hifz.js');const S=require('../../simple.json');
const W=[];S.forEach((su,i)=>su.forEach((t,j)=>{const w=t.split(/\s+/).map(H.norm).filter(Boolean);if(w.length>=4&&w.length<=25)W.push({s:i+1,a:j+1,w})}));
function wl(a,b){let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
const by={};for(const x of W){const k=x.w[0];(by[k]||=[]).push(x)}
const out=[];
for(const g of Object.values(by))for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){const a=g[i],b=g[j];if(Math.abs(a.w.length-b.w.length)>1)continue;const d=wl(a.w,b.w);if(d>=1&&d<=2&&a.w.join()!==b.w.join())out.push([a.s,a.a,b.s,b.a,d])}
// shuffle deterministically, take 60
let seed=3;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;out.sort(()=>rnd()-.5);
const used=new Set(),sel=[];for(const o of out){const k=o[0]+':'+o[1];if(used.has(k))continue;used.add(k);sel.push(o);if(sel.length==60)break}
console.log(out.length);require('fs').writeFileSync('mt.json',JSON.stringify(sel));
