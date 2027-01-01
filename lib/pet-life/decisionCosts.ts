export type VisitPurpose="stay"|"play"|"learn"|"training";
export function confirmedQuoteTotal(p:string[]):number|null {
 return p.length===4&&p.every(v=>v.trim()!==""&&Number.isFinite(Number(v))&&Number(v)>=0&&Number(v)<=1e12)?p.reduce((s,v)=>s+Number(v),0):null;
}
export function funeralWeightFee(id:string,w:number):number|null {
 if(!Number.isFinite(w)||w<=0||w>100)return null;
 if(id.startsWith("fp-")){const max=id==="fp-busan"?50:60;if(w>max)return null;if(w<=10)return 300000;return Number.isInteger(w)?300000+(w-10)*10000:null;}
 if(id.startsWith("21-"))return w<15?350000:650000;
 if(id==="petloss"||id==="lovepet")return w<5?250000:null;
 if(id==="jeju")return w<1?110000:w<5?165000:null;
 if(id==="pureun")return w<=5?250000:null;
 return null;
}
export function visitCost(id:string,purpose:VisitPurpose,u:number,w:number,p:number):[number,number]|null{
 if(!Number.isInteger(u)||u<1||u>365||!Number.isFinite(w)||w<=0||w>100)return null;
 if(purpose==="stay"&&id==="eden")return [40000*u,40000*u];
 if(purpose==="stay"&&id==="mungsholic"&&w>=1&&w<=10){const n=(w<5?40000:50000)*u;return [n,n];}
 if(purpose==="learn"&&id==="mungsholic")return [4500*u,4500*u];
 if(purpose==="training"&&id==="eden"&&u>=3&&u<=5)return [700000*u,700000*u];
 if(purpose==="play"&&Number.isInteger(p)&&p>=1&&p<=20){
 if(id==="eden")return [(5000*p+5000)*u,(5000*p+10000)*u];
 if(id==="dogtree")return [(6000*p+6000)*u,(6000*p+11000)*u];
 }
 return null;
}
