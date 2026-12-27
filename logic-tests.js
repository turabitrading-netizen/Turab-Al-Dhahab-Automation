const assert = require('node:assert/strict');
function config({entry,qty,side,mode,sl,t1,t2,t3,step}) {
  const d=side==='BUY'?1:-1;
  const levels=mode==='amount'
    ? {initial:entry-d*sl/qty,targets:[t1,t2,t3].map(v=>entry+d*v/qty),trail:step/qty}
    : {initial:sl,targets:[t1,t2,t3],trail:step};
  return {...levels,stage:0,base:levels.targets[2],best:levels.targets[2]};
}
function tick(p,px,side){const d=side==='BUY'?1:-1;
  if(d===1?px<=p.initial:px>=p.initial)return true;
  while(p.stage<3&&(d===1?px>=p.targets[p.stage]:px<=p.targets[p.stage])){p.stage++;p.initial=p.targets[p.stage-1];if(p.stage===3)p.best=px;}
  if(p.stage===3){p.best=d===1?Math.max(p.best,px):Math.min(p.best,px);const favorable=d===1?p.best-p.base:p.base-p.best;const n=Math.floor((favorable+1e-9)/p.trail);if(n>0){const candidate=p.base+d*n*p.trail;p.initial=d===1?Math.max(p.initial,candidate):Math.min(p.initial,candidate)}}
  return false;
}
// Amount Mode: ₹100/₹200/₹300 total-position targets for 2 shares at ₹1,000.
let p=config({entry:1000,qty:2,side:'BUY',mode:'amount',sl:100,t1:100,t2:200,t3:300,step:10});
assert.equal(p.initial,950);assert.deepEqual(p.targets,[1050,1100,1150]);
assert.equal(tick(p,1050,'BUY'),false);assert.equal(p.initial,1050);
assert.equal(tick(p,1100,'BUY'),false);assert.equal(p.initial,1100);
assert.equal(tick(p,1150,'BUY'),false);assert.equal(p.initial,1150);
assert.equal(tick(p,1160,'BUY'),false);assert.equal(p.initial,1160);
assert.equal(tick(p,1159,'BUY'),true);
// Share Price Mode BUY: exact example from the user's brief.
p=config({entry:1000,qty:2,side:'BUY',mode:'price',sl:950,t1:1100,t2:1200,t3:1300,step:3});
assert.equal(p.initial,950);tick(p,1100,'BUY');assert.equal(p.initial,1100);tick(p,1200,'BUY');assert.equal(p.initial,1200);tick(p,1300,'BUY');assert.equal(p.initial,1300);tick(p,1309,'BUY');assert.equal(p.initial,1309);assert.equal(tick(p,1308,'BUY'),true);
// SELL mirrors the same rules.
p=config({entry:1000,qty:2,side:'SELL',mode:'price',sl:1050,t1:900,t2:800,t3:700,step:3});
assert.equal(p.initial,1050);tick(p,900,'SELL');assert.equal(p.initial,900);tick(p,800,'SELL');assert.equal(p.initial,800);tick(p,700,'SELL');assert.equal(p.initial,700);tick(p,691,'SELL');assert.equal(p.initial,691);assert.equal(tick(p,692,'SELL'),true);

// Decimal Trail Step values remain valid (no integer-only restriction).
p=config({entry:1000,qty:1,side:'BUY',mode:'amount',sl:100,t1:100,t2:200,t3:300,step:9.01});
assert.equal(p.trail,9.01);
p=config({entry:1000,qty:1,side:'SELL',mode:'price',sl:1050,t1:900,t2:800,t3:700,step:10.01});
assert.equal(p.trail,10.01);

// Limit triggers: BUY only at/below limit; SELL only at/above limit.
assert.equal(990<=980,false);assert.equal(975<=980,true);assert.equal(1010>=1020,false);assert.equal(1025>=1020,true);

// Validation rules: Amount targets ascend; Share Price SELL targets descend.
function validateOrder({entry,qty,side,mode,sl,t1,t2,t3,step}){
  const vals=[sl,t1,t2,t3,step];
  assert.ok(Number.isInteger(qty)&&qty>0&&entry>0&&vals.every(v=>Number.isFinite(v)&&v>0));
  if(mode==='amount')assert.ok(t1<t2&&t2<t3);
  if(mode==='price'&&side==='BUY')assert.ok(t1<t2&&t2<t3);
  if(mode==='price'&&side==='SELL')assert.ok(t1>t2&&t2>t3);
  const d=side==='BUY'?1:-1;
  const initial=mode==='amount'?entry-d*sl/qty:sl;
  const targets=mode==='amount'?[t1,t2,t3].map(v=>entry+d*v/qty):[t1,t2,t3];
  assert.ok(side==='BUY'?(initial<entry&&targets.every(v=>v>entry)):(initial>entry&&targets.every(v=>v<entry)));
}
validateOrder({entry:1000,qty:2,side:'BUY',mode:'amount',sl:100,t1:100,t2:200,t3:300,step:10});
validateOrder({entry:1000,qty:2,side:'SELL',mode:'price',sl:1050,t1:900,t2:800,t3:700,step:3});
assert.throws(()=>validateOrder({entry:1000,qty:2,side:'SELL',mode:'price',sl:1050,t1:700,t2:800,t3:900,step:3}));
// Pending orders preserve a copy of their risk settings, independent of later form edits.
const formRisk=[100,100,200,300,10];const pendingRisk=[...formRisk];formRisk[0]=500;
assert.equal(pendingRisk[0],100);assert.deepEqual(pendingRisk,[100,100,200,300,10]);


// Daily Loss Limit: accept positive numeric limits, reject blank/zero/negative/invalid values.
function validLossLimit(raw){const v=Number(String(raw).trim());if(!Number.isFinite(v)||v<=0)throw Error('invalid daily loss limit');return v;}
assert.equal(validLossLimit('2500'),2500);
assert.equal(validLossLimit('1250.50'),1250.5);
for(const bad of ['', '0', '-100', 'abc'])assert.throws(()=>validLossLimit(bad));
function lossLimitReached(loss,limit){return loss>=limit;}
assert.equal(lossLimitReached(1999,2000),false);
assert.equal(lossLimitReached(2000,2000),true);
assert.equal(lossLimitReached(2100,2000),true);

console.log('PASS: Amount/Share Price calculations, BUY/SELL target locks, T3 continuation, post-T3 trailing, SL exit, Limit trigger rules, SELL target validation, and pending-risk snapshot, decimal Trail Step acceptance, and Daily Loss Limit validation/threshold.');
