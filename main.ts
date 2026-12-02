import{readFileSync as a,readdirSync as b,mkdirSync as c,writeFileSync as d}from'node:fs';
const e=x=>({e:x}),I=v=>v&&typeof v=='object',D0=Date.UTC(1899,11,30);
const tn=v=>typeof v=='number',ts=v=>typeof v=='string',tb=v=>typeof v=='boolean',rk=v=>tn(v)?0:ts(v)?1:2;
const R=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?\s*%?$/;
const N=v=>tn(v)?v:tb(v)?v?1:0:v===null?0:I(v)?v:((s)=>R.test(s)?/%$/.test(s)?+s.slice(0,-1)/100:+s:e(0))(v.trim());
const T=v=>ts(v)?v:v===null?'':tb(v)?v?'TRUE':'FALSE':I(v)?v:''+ +v.toPrecision(15);
const B=v=>tb(v)?v:tn(v)?v!==0:v===null?false:I(v)?v:{true:true,false:false}[v.toLowerCase()]??e(0);
function C(a,b){if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);}
function K(s){const T=[];for(const m of s.matchAll(/\d+\.?\d*|"(?:""|[^"])*"|\$?[A-Z]\$?\d+|[A-Za-z]+|<=|>=|<>|[^\w\s"$]/g)){const w=m[0];if(w[0]==='"')T.push([1,w.slice(1,-1).replace(/""/g,'"')]);else if(/\d/.test(w)){if(w[0]>='0'&&w[0]<='9')T.push([0,+w]);else{const u=w.replace(/\W/g,'');T.push([2,u.charCodeAt(0)-64,+u.slice(1)]);}}else if(/[A-Za-z]/.test(w[0]))T.push([3,w.toUpperCase()]);else T.push([w]);}return T;}
const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let Q,RF;
const F=(c,r)=>String.fromCharCode(64+c)+r;
function P(s){const T=K(s);let p=0;const k=()=>T[p]||[''],q=()=>T[p++];RF=[];
function pr(){const t=q();if(!t)throw 0;if(t[0]<2)return t;if(t[0]===3){const w=t[1];if(w==='TRUE'||w==='FALSE')return[2,w==='TRUE'];if(k()[0]==='('){q();const a=[];for(;k()[0]!==')';a.push(ex(1)))if(k()[0]===',')q();q();return[6,w,a];}return[3];}
if(t[0]===2){const c=t[1],r=t[2];if(k()[0]===':'){q();const u=q();if(!u||u[0]!==2)throw 0;const a=Math.min(c,u[1]),b=Math.min(r,u[2]),g=[5,a,b,Math.abs(c-u[1])+1,Math.abs(r-u[2])+1];RF.push(...W(g));return g;}RF.push(F(c,r));return[4,c,r];}
if(t[0]==='('){const z=ex(1);if(q()[0]!==')')throw 0;return z;}throw 0;}
function ex(m){let l;const t=k();if('+-'.includes(t[0])){q();const z=ex(6);l=t[0]==='-'?[7,z]:z;}else l=pr();while(k()[0]==='%'){q();l=[8,l];}for(let v;(v=LV[k()[0]])&&v>=m;){const o=q()[0],r=ex(v+1);l=[o,l,r];}return l;}
const z=ex(1);if(p<T.length)throw 0;return z;}
function W(n){if(n[0]===4)return[F(n[1],n[2])];const o=[];for(let r=0;r<n[4];r++)for(let c=0;c<n[3];c++)o.push(F(n[1]+c,n[2]+r));return o;}
function Z(r){const q=Q[r];if(!q)return null;if(q.length>2)return q[2];let v;if(q[0]===null)v=q[1];else try{v=X(P(q[0]))}catch{v=e(5)}return q[2]=v;}
function WK(a,fn){for(const x of a){const rf=x[0]===4||x[0]===5,vs=rf?W(x).map(r=>Z(r)):[X(x)];for(const v of vs){const r=fn(v,rf);if(r!==undefined)return r;}}}
function L(v,l,ty){const t=rk(v);let b=null;for(let i=0;i<l.length;i++){const c=l[i];if(c===null||I(c)||rk(c)!==t)continue;const d=C(c,v);if(ty===0){if(d===0)return i+1;continue;}if(ty===1?d>0:d<0)break;b=i+1;}return b;}
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function H(n){const m=n[1],a=n[2];
const th=v=>{if(I(v))throw v;return v;},E1=i=>th(X(a[i])),gx=i=>Math.trunc(th(N(E1(i)))),gb=i=>th(B(E1(i))),rg=t=>{if(t[0]!==4&&t[0]!==5)throw e(0);return t;};
try{
if('SUM AVERAGE MIN MAX'.includes(m)){const ns=[];const r=WK(a,(v,rf)=>{if(I(v))return v;const t=rf?v:N(v);if(I(t))return t;if(rf&&!tn(v))return;ns.push(t);});if(r!==undefined)return r;if(m==='MIN'||m==='MAX')return ns.length?Math[m==='MIN'?'min':'max'](...ns):0;let s=0;for(const t of ns){s+=t;if(!isFinite(s))return e(2);}return m==='SUM'?s:ns.length?s/ns.length:e(1);}
if(m==='COUNT'){let k=0;WK(a,(v,rf)=>{if(I(v))return;if(tn(v)||!rf&&(tb(v)||ts(v)&&!I(N(v))))k++;});return k;}
if(m==='CONCAT'){let o='';const r=WK(a,v=>{const t=T(v);if(I(t))return t;o+=t;});if(r!==undefined)return r;return o;}
const ar=AR[m];if(!ar||a.length<(ar/10|0)||a.length>ar%10)return e(!ar?5:0);
if(m==='IF')return gb(0)?X(a[1]):a.length>2?X(a[2]):false;
if(m==='VLOOKUP'){const v=E1(0);if(v===null)return e(3);const t=rg(a[1]);const ci=gx(2);let ap=true;if(a.length>3)ap=gb(3);if(ci<1)return e(0);const w=t[3];if(ci>w)return e(4);const l=W(t).map(r=>Z(r)).filter((_,i)=>!(i%w));const p=L(v,l,ap?1:0);if(p===null)return e(3);return Z(F(t[1]+ci-1,t[2]+p-1));}
if(m==='INDEX'){const t=rg(a[0]);const h=t[4],w=t[3],x=gx(1);let r,c;if(a.length===2){r=1;c=x;if(h>1||w===1){r=x;c=1;}}else{r=x;c=gx(2);}if(r<1||c<1)return e(0);if(r>h||c>w)return e(4);return Z(F(t[1]+c-1,t[2]+r-1));}
if(m==='MATCH'){const v=E1(0);if(v===null)return e(3);const t=rg(a[1]);const ty=a.length>2?Math.sign(gx(2)):1;if(t[4]>1&&t[3]>1)return e(3);const p=L(v,W(t).map(r=>Z(r)),ty);return p===null?e(3):p;}
if(m==='LEFT'||m==='RIGHT'){const t=T(X(a[0]));if(I(t))return t;let nn=1;if(a.length>1)nn=gx(1);if(nn<0)return e(0);return m==='LEFT'?t.slice(0,nn):nn?t.slice(-nn):'';}
if(m==='LEN'){const t=T(X(a[0]));return I(t)?t:t.length;}
if(m==='DATE'){const y=gx(0),mo=gx(1),d=gx(2);if(y<1900||y>9999)return e(2);const s=(Date.UTC(y,mo-1,d)-D0)/864e5;if(s<61||s>2958465)return e(2);return s;}
const nn=th(N(E1(0)))|0;if(nn<61||nn>2958465)return e(2);const dt=new Date(D0+nn*864e5);return{YEAR:dt.getUTCFullYear(),MONTH:dt.getUTCMonth()+1,DAY:dt.getUTCDate()}[m];
}catch(v){return v;}}
function X(n){switch(n[0]){
case 0:case 1:case 2:return n[1];
case 3:return e(5);
case 4:return Z(F(n[1],n[2]));
case 5:return e(0);
case 7:case 8:{const a=N(X(n[1]));if(I(a))return a;return n[0]===8?a/100:-a;}
case 6:return H(n);
default:{const l=X(n[1]),r=X(n[2]);if(I(l))return l;if(I(r))return r;const o=n[0];
if(o==='&')return T(l)+T(r);
if(LV[o]===1){const c=C(l,r);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
const a=N(l);if(I(a))return a;const b=N(r);if(I(b))return b;let x;if(o==='/'){if(b===0)return e(1);x=a/b;}else if(o==='^'){if(a===0&&b===0)return e(2);if(a===0&&b<0)return e(1);x=a**b;if(x!==x)return e(2);}else x=o==='+'?a+b:o==='-'?a-b:a*b;if(!isFinite(x))return e(2);return x;}}}
const fmt=v=>I(v)?'#VALUE! #DIV/0! #NUM! #N/A #REF! #NAME? #CIRC!'.split(' ')[v.e]:tb(v)?(v?'TRUE':'FALSE'):ts(v)?JSON.stringify(v):v===null?'0':''+v;
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OUT='/output'}=process.env;
for(const id of b(IN)){const txt=a(IN+'/'+id+'/workbook.txt','utf8');Q={};const ord=[];
for(const line of txt.trim().split('\n')){const[ref,ct]=line.split('\t'),f=ct[0];const cl=f==='='?[ct.slice(1),null]:f==="'"?[null,ct.slice(1)]:ct==='TRUE'||ct==='FALSE'?[null,ct==='TRUE']:/^-?\d+(\.\d+)?$/.test(ct)?[null,+ct]:[null,ct];Q[ref]=cl;if(cl[0])ord.push(ref);}
const eg={};for(const ref of ord){try{P(Q[ref][0])}catch{}eg[ref]=RF;}
for(const ref of ord){const sn={[ref]:1},st=[...eg[ref]];while(st.length){const x=st.pop();if(x===ref){Q[ref][2]=e(6);break;}if(sn[x])continue;sn[x]=1;st.push(...(eg[x]||[]));}}
let o='';for(const ref of ord)o+=ref+'\t'+fmt(Z(ref))+'\n';c(OUT+'/'+id,{recursive:true});d(OUT+'/'+id+'/values.txt',o);}
