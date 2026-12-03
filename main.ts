const fs=require('node:fs'),RT=process.argv[2]||'/input';
const E=e=>({e}),VE=E('#VALUE!'),D0=E('#DIV/0!'),NM=E('#NUM!'),RF=E('#REF!'),NA=E('#N/A'),CE=E('#NAME?'),IP={e:'#CIRC!'};
const isE=v=>v&&typeof v==='object'&&'e' in v,isN=v=>typeof v==='number',isS=v=>typeof v==='string',isB=v=>typeof v==='boolean';
const N=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/,tr=Math.trunc,mn=Math.min,mx=Math.max;
function nu(v){if(v==null)return 0;if(isN(v))return v;if(isB(v))return v?1:0;if(isS(v)&&N.test(v.trim()))return +v.trim();throw VE}const fm=n=>!isFinite(n)?NM.e:n===0?'0':''+ +n.toPrecision(15);
function st(v){if(v==null)return'';if(isS(v))return v;if(isB(v))return v?'TRUE':'FALSE';if(isN(v)){if(!isFinite(v))throw NM;return fm(v)}throw VE}function bl(v){if(v==null)return false;if(isB(v))return v;if(isN(v))return v!==0;throw VE}function cp(a,b){if(a==null){if(b==null)return 0;a=isN(b)?0:isS(b)?'':false}else if(b==null)b=isN(a)?0:isS(a)?'':false;
const x=isN(a)?0:isS(a)?1:2,y=isN(b)?0:isS(b)?1:2;if(x!==y)return x-y;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0}const q=(x,y)=>typeof x===typeof y&&(isS(x)?x.toLowerCase()===y.toLowerCase():x===y);
const lq=(x,y)=>isS(x)?x.toLowerCase()<=y.toLowerCase():x<=y;
const cn=c=>c?cn((c-1)/26|0)+String.fromCharCode(65+(c-1)%26):'';
const ci=s=>{
let n=0;for(const h of s.toUpperCase())n=n*26+h.charCodeAt(0)-64;return n};
const DP=Date.UTC(1899,11,30)/864e5,M1=Date.UTC(1900,2,1)/864e5;
const fd=s=>{if(s===0)return[1900,1,0];if(s===60)return[1900,2,29];
const d=new Date((DP+s+(s<60?1:0))*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
let cs=new Map(),me=new Map();
function gt(r){const v=me.get(r);if(v!==undefined)return v===IP?E('#CIRC!'):v;
const w=cs.get(r);if(w===undefined)return null;me.set(r,IP);
let x;try{x=w.trim()[0]==='='?run(w.trim().slice(1)):lit(w)}catch(z){x=isE(z)?z:CE}return me.set(r,x),x}function lit(s){const t=s.trim();if(t==='')return null;if(N.test(t))return +t;if(t.slice(-1)==='%'&&N.test(t.slice(0,-1)))return +t.slice(0,-1)/100;
const u=t.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:s}let S='',P=0;
const w=()=>{while(P<S.length&&' \t\r\n'.includes(S[P]))P++};
function run(s){S=s;P=0;
const n=lv(0);w();if(P<S.length)throw CE;return ev(n)}const OPS=[['<=','>=','<>','=','<','>'],['&'],['+','-'],['*','/'],['^']];
function lv(i){if(i>4)return xu();
let a=lv(i+1);for(;;){w();
const t=OPS[i].find(x=>S.startsWith(x,P));if(!t)return a;P+=t.length;a={t:'bin',o:t,a,b:lv(i+1)}}}function xu(){w();
const c=S[P];if(c==='-'||c==='+'){P++;
const v=xu();return c==='-'?{t:'neg',a:v}:v}return xo()}function xo(){
let a=pr();for(;;){w();if(S[P]!=='%')return a;P++;a={t:'pct',a}}}function pr(){w();
const c=S[P],r=S.slice(P);if(c==='('){P++;
const n=lv(0);w();if(S[P]!==')')throw CE;P++;return n}if(c==='"'){P++;
let s='';for(;;){if(P>=S.length)throw CE;
const h=S[P++];if(h==='"'){if(S[P]==='"'){s+='"';P++}else break}else s+=h}return{t:'val',v:s}}if(c==='$'||/[A-Za-z]/.test(c||'')){const f=/^([A-Za-z]\w*)\s*\(/.exec(r);if(f){P+=f[0].length;
const A=[];w();if(S[P]===')')P++;else for(;;){A.push(lv(0));w();
const d=S[P++];if(d===')')break;if(d!==','&&d!==';')throw CE}return{t:'fn',n:f[1].toUpperCase(),a:A}}const m=/^\$?([A-Za-z]+)\$?(\d+)/.exec(r);if(m){P+=m[0].length;
const a={c:ci(m[1]),r:+m[2]};w();if(S[P]===':'){P++;w();
const b=/^\$?([A-Za-z]+)\$?(\d+)/.exec(S.slice(P));if(!b)throw CE;P+=b[0].length;return{t:'rng',a,b:{c:ci(b[1]),r:+b[2]}}}return{t:'ref',c:a.c,r:a.r}}const u=/^[A-Za-z]\w*/.exec(r)[0].toUpperCase();P+=u.length;if(u==='TRUE')return{t:'val',v:true};if(u==='FALSE')return{t:'val',v:false};throw CE}if(/[0-9.]/.test(c||'')){const m=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(r);if(!m)throw CE;P+=m[0].length;return{t:'val',v:+m[0]}}throw CE}function gd(n){const c1=mn(n.a.c,n.b.c),c2=mx(n.a.c,n.b.c),r1=mn(n.a.r,n.b.r),r2=mx(n.a.r,n.b.r),g=[];for(let r=r1;r<=r2;r++){const y=[];for(let c=c1;c<=c2;c++)y.push(gt(cn(c)+r));g.push(y)}return g}const it=a=>a.t==='rng'?gd(a):a.t==='ref'?[[gt(cn(a.c)+a.r)]]:null;
const nv=a=>nu(ev(a));
function ev(n){switch(n.t){case 'val':return n.v;case 'ref':{const v=gt(cn(n.c)+n.r);if(isE(v))throw v;return v}
case 'rng':return gd(n);case 'neg':return -nv(n.a);case 'pct':return nv(n.a)/100;case 'fn':return call(n.n,n.a);case 'bin':{const o=n.o;if(o==='&')return st(ev(n.a))+st(ev(n.b));if('+-*/^'.includes(o)){const x=nu(ev(n.a)),y=nu(ev(n.b));if(o==='+')return x+y;if(o==='-')return x-y;if(o==='*')return x*y;if(o==='/'){if(y===0)throw D0;return x/y}if(!x&&!y)throw NM;if(!x&&y<0)throw D0;if(x<0&&y%1)throw NM;
const v=Math.pow(x,y);if(!isFinite(v))throw NM;return v}const v=cp(ev(n.a),ev(n.b));return o==='='?v===0:o==='<>'?v!==0:o==='<'?v<0:o==='<='?v<=0:o==='>'?v>0:v>=0}}throw VE}function nms(A){const o=[];for(const a of A){const g=it(a);if(g){for(const r of g)for(const v of r){if(isE(v))throw v;if(isN(v))o.push(v)}}else o.push(nv(a))}return o}function call(nm,A){switch(nm){case 'IF':{if(!A.length)throw VE;if(bl(ev(A[0])))return A.length>1?ev(A[1]):VE;return A.length>2?ev(A[2]):false}
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{const n=nms(A);
let s=0;for(const v of n)s+=v;if(nm==='SUM')return s;if(nm==='AVERAGE')return n.length?s/n.length:D0;if(nm==='MIN')return n.length?mn(...n):0;return n.length?mx(...n):0}
case 'COUNT':{
let n=0;for(const a of A){const g=it(a);if(g){for(const r of g)for(const v of r)if(isN(v))n++}else{const v=ev(a);if(v!=null&&(isN(v)||isB(v)||(isS(v)&&N.test(v.trim()))))n++}}return n}
case 'CONCAT':{
let s='';for(const a of A){const g=it(a);for(const v of g?g.flat():[ev(a)]){if(isE(v))throw v;if(v!=null)s+=st(v)}}return s}
case 'LEFT':case 'RIGHT':{const t=st(ev(A[0]));
let k=1;if(A.length>1)k=tr(nv(A[1]));if(k<0)throw VE;if(k>t.length)k=t.length;return nm==='LEFT'?t.slice(0,k):t.slice(t.length-k)}
case 'LEN':return st(ev(A[0])).length;case 'DATE':{
let y=tr(nv(A[0])),m=tr(nv(A[1])),d=tr(nv(A[2]));if(y<0)throw NM;if(y<1900)y+=1900;
const t=(y-1900)*12+m-1,yy=1900+Math.floor(t/12),mm=(t%12+12)%12+1;if(yy>9999)throw NM;
const s=(t=>t-DP-(t<M1?1:0))(Date.UTC(yy,mm-1,1)/864e5)+d-1;if(s<0||s>2958465)throw NM;return s}
case 'YEAR':case 'MONTH':case 'DAY':{const s=tr(nv(A[0]));if(!(s>=0&&s<=2958465))throw NM;
const y=fd(s);return nm==='YEAR'?y[0]:nm==='MONTH'?y[1]:y[2]}
case 'VLOOKUP':{const lk=ev(A[0]);if(A[1].t!=='rng')throw VE;
const g=gd(A[1]),k=tr(nv(A[2]));if(k<1)throw VE;if(k>g[0].length)throw RF;
let near=true;if(A.length>3)near=bl(ev(A[3]));
let best=-1;for(let i=0;i<g.length;i++){const x=g[i][0];if(isE(x))throw x;if(x==null)continue;if(near){if(typeof x===typeof lk&&lq(x,lk))best=i}else if(q(x,lk)){best=i;break}}if(best<0)throw NA;
const v=g[best][k-1];if(isE(v))throw v;return v==null?0:v}
case 'INDEX':{if(A.length<2||A[0].t!=='rng')throw VE;
const g=gd(A[0]),R=g.length,C=g[0].length;
let r,c;if(A.length===2){const k=tr(nv(A[1]));if(C===1){r=k;c=1}else{r=R===1?1:k;c=R===1?k:1}}else{r=tr(nv(A[1]));c=tr(nv(A[2]))}if(r<1||c<1)throw VE;if(r>R||c>C)throw RF;
const v=g[r-1][c-1];if(isE(v))throw v;return v==null?0:v}
case 'MATCH':{const lk=ev(A[0]);if(A[1].t!=='rng')throw VE;
const f=gd(A[1]).flat();
let mt=1;if(A.length>2)mt=tr(nv(A[2]));
let best=-1;for(let i=0;i<f.length;i++){const x=f[i];if(isE(x))throw x;if(x==null)continue;if(mt===0){if(q(x,lk))return i+1}else if(typeof x!==typeof lk)continue;else if(mt>0?lq(x,lk):lq(lk,x))best=i}if(best<0)throw NA;return best+1}}throw CE}function ov(v){if(isE(v))return v.e;if(v==null)return '0';if(isB(v))return v?'TRUE':'FALSE';if(isN(v))return fm(v);return JSON.stringify(v)}for(const id of fs.readdirSync(RT).sort()){const d=RT+'/'+id;
let tx;try{tx=fs.readFileSync(d+'/workbook.txt','utf8')}catch{continue}cs=new Map();me=new Map();for(const ln of tx.split(/\r?\n/)){const t=ln.indexOf('\t');if(t<0)continue;cs.set(ln.slice(0,t).toUpperCase(),ln.slice(t+1))}const ks=[];for(const k of cs.keys()){const z=(cs.get(k)||'').trim(),m=/^([A-Z]+)(\d+)$/.exec(k);if(z[0]==='='&&m)ks.push([+m[2],ci(m[1]),k])}ks.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);fs.writeFileSync(d+'/values.txt',ks.map(z=>z[2]+'\t'+ov(gt(z[2]))+'\n').join(''))}