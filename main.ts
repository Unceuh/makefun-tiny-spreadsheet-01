import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=x=>({e:x});
const e=v=>v&&v.e;
let CC,CR;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const at=s=>[s.charCodeAt()-64,+s.slice(1)];
const fn=x=>isFinite(x)?x:E(6);
function p(s){
  const ts=[...s.matchAll(TK)];
  let i=0;
  const op=v=>ts[i]?.[5]===v;
  const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a};
  const prim=()=>{
    const t=ts[i++];
    if(t[1])return['l',+t[1]];
    if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
    if(t[3]){
      const[a,b]=t[3].replaceAll('$','').split(':').map(at);
      return b===undefined?['r',a[0],a[1],a[0],a[1]]:['r',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
    }
    if(t[4]){
      const w=t[4].toUpperCase();
      if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
      return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['f','~'+w,[]];
    }
    const x=cmp();i++;return x;
  };
  const un=()=>(op('-')?(i++,['b','-',['l',0],un()]):op('+')?(i++,un()):prim());
  const pct=()=>{let a=un();for(;op('%');i++)a=['b','/',a,['l',100]];return a};
  const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
  return cmp();
}
function wb(text){
  const M=new Map(),Q=[];
  for(const line of text.split('\n')){
    if(!line)continue;
    const[rf,s]=line.split('\t'),[c,r]=at(rf),x={c,r,k:rf};
    if(s[0]==='='){x.a=p(s.slice(1));Q.push(x)}
    else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
    M.set(r*32+c,x);
  }
  const get=(c,r)=>{
    const x=M.get(r*32+c);
    if(!x||!x.a)return x?x.v:null;
    if(x.b)return E(7);
    if(x.v===undefined){const a=CC,b=CR;CC=c;CR=r;x.b=1;try{x.v=ev(x.a)}catch(err){x.v=err}x.b=0;CC=a;CR=b}
    return x.v;
  };
  const Y=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
  const N=v=>{
    if(v===+v)return v;
    if(v===null)return 0;
    if(e(v))throw v;
    if(v===!0||v===!1)return v?1:0;
    const m=Y.exec(v);
    if(m===null)throw E(1);
    return m[2]==='%'?+m[1]/100:+m[1];
  };
  const T=v=>{
    if(v===v+'')return v;
    if(v===null)return'';
    if(e(v))throw v;
    return v===+v?String(Number(v.toPrecision(15))):v?'TRUE':'FALSE';
  };
  const B=v=>{
    if(v===!0||v===!1)return v;
    if(e(v))throw v;
    if(v===null)return false;
    if(v===+v)return v!==0;
    const u=v.toUpperCase();
    if(u==='TRUE')return true;
    if(u==='FALSE')return false;
    throw E(1);
  };
  const rk=v=>v===+v?0:v===v+''?1:2;
  const nz=(a,b)=>a===null?(b===+b?0:b===b+''?'':false):a;
  const ord=(a,b)=>{
    a=nz(a,b);b=nz(b,a);
    const ra=rk(a),rb=rk(b);
    if(ra!==rb)return ra<rb?-1:1;
    if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
    const x=+a,y=+b;return x<y?-1:x>y?1:0;
  };
  const K=n=>n[0]==='r'?n.slice(1):null;
  const A=q=>{if(q[0]<=CC&&CC<=q[2]&&q[1]<=CR&&CR<=q[3])throw E(7);const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
  const U=a=>{
    const o=[];
    for(const n of a){
      const q=K(n);
      if(q){for(const v of A(q)){if(e(v))return v;if(v===+v)o.push(v)}}
      else o.push(N(ev(n)));
    }
    return o;
  };
  const L=(v,l,t)=>{
    let f=-1;
    for(let k=0;k<l.length;k++){
      const x=l[k];
      if(x===null||e(x)||rk(x)!==rk(v))continue;
      const o=ord(x,v);
      if(t===0){if(o===0)return k}
      else if(t===1?o<=0:o>=0)f=k;
      else break
    }
    return f;
  };
  const W=a=>Math.trunc(N(ev(a)));
  const C=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
  const RQ=(a,i,lo,hi)=>{
    if(!C(a,lo,hi))throw E(1);
    const q=K(a[i]);
    if(!q)throw E(1);
    return q;
  };
  const side=(a,l)=>{
    if(!C(a,1,2))throw E(1);
    const t=T(ev(a[0]));
    const n=a.length===2?W(a[1]):1;
    if(n<0)throw E(1);
    return l?t.slice(0,n):n===0?'':t.slice(-n);
  };
  const part=(a,k)=>{
    if(!C(a,1,1))throw E(1);
    const n=Math.floor(N(ev(a[0])));
    if(n<61||n>2958465)throw E(6);
    const t=new Date((n-25569)*864e5);
    return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];
  };
  const ag=(a,f)=>{const x=U(a);return e(x)?x:f(x)};
  const F={__proto__:null,
    SUM:a=>ag(a,x=>fn(x.reduce((s,y)=>s+y,0))),
    AVERAGE:a=>ag(a,x=>x.length?fn(x.reduce((s,y)=>s+y,0)/x.length):E(2)),
    MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
    MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
    COUNT:a=>{let n=0;for(const x of a){const q=K(x);if(q){for(const v of A(q))if(v===+v)n++;continue}try{const v=ev(x);if(v===+v)n++;else if(v===!0||v===!1||(v===v+''&&Y.test(v)))n++}catch{}}return n},
    IF:a=>{if(!C(a,2,3))throw E(1);return B(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false},
    VLOOKUP:a=>{
      const v=ev(a[0]);if(e(v))return v;if(v===null)return E(5);
      const q=RQ(a,1,3,4);
      const col=W(a[2]);
      const ap=a.length===4?B(ev(a[3])):true;
      if(col<1)throw E(1);
      if(col>q[2]-q[0]+1)throw E(3);
      const k=L(v,A([q[0],q[1],q[0],q[3]]),ap?1:0);
      return k<0?E(5):get(q[0]+col-1,q[1]+k);
    },
    INDEX:a=>{
      const q=RQ(a,0,2,3);
      let row=W(a[1]);
      let col=1;
      if(a.length===3)col=W(a[2]);
      else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}
      if(row<1||col<1)throw E(1);
      if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)throw E(3);
      return get(q[0]+col-1,q[1]+row-1);
    },
    MATCH:a=>{
      const v=ev(a[0]);if(e(v))return v;if(v===null)return E(5);
      const q=RQ(a,1,2,3);
      let t=1;
      if(a.length===3)t=Math.sign(W(a[2]));
      if(q[1]!==q[3]&&q[0]!==q[2])throw E(5);
      const k=L(v,A(q),t);
      return k<0?E(5):k+1;
    },
    CONCAT:a=>{let s='';for(const x of a){const q=K(x);for(const v of q?A(q):[ev(x)])s+=T(v)}return s},
    LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
    LEN:a=>{if(!C(a,1,1))throw E(1);return T(ev(a[0])).length},
    DATE:a=>{
      if(!C(a,3,3))throw E(1);
      const[y,m,d]=a.map(W);
      if(y<1900||y>9999)throw E(6);
      const s=(Date.UTC(y,m-1,d)+25569*864e5)/864e5;
      if(s<61||s>2958465)throw E(6);
      return s;
    },
    YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
  };
  function ev(n){
    const k=n[0];
    if(k==='l')return n[1];
    if(k==='r')return n[1]===n[3]&&n[2]===n[4]?get(n[1],n[2]):E(1);
    if(k==='f'){
      const f=F[n[1]];
      return f===undefined?E(4):f(n[2]);
    }
    return bin(n[1],ev(n[2]),ev(n[3]));
  }
  function bin(op,a,b){
    if(op==='&')return T(a)+T(b);
    if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){
      if(e(a))throw a;if(e(b))throw b;
      const o=ord(a,b);
      return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
    }
    const x=N(a),y=N(b);
    const r={'+':fn(x+y),'-':fn(x-y),'*':fn(x*y),'/':y===0?E(2):fn(x/y)}[op];
    if(r!==undefined)return r;
    if(x===0&&y===0)return E(6);
    if(x===0&&y<0)return E(2);
    const p=Math.pow(x,y);
    return p!==p?E(6):fn(p);
  }
  const fmt=v=>e(v)?['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'][v.e-1]:v===v+''?JSON.stringify(v):v===null?'0':v===+v?String(v||0):v?'TRUE':'FALSE';
  return Q.map(f=>`${f.k}\t${fmt(get(f.c,f.r))}\n`).join('');
}
for(const id of b(I)){
  const o=O+'/'+id;
  a(o,{recursive:true});
  d(o+'/values.txt',wb(c(I+'/'+id+'/workbook.txt')+''));
}
