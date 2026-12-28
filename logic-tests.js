const assert = require('node:assert/strict');

function wholePoint(v){return Math.max(1,Math.round(Number(v)));}
function calculateConfig(entry,qty,side,mode,values){
  const [slv,t1,t2,t3,stepRaw]=values,d=side==='BUY'?1:-1,step=wholePoint(stepRaw);
  if(mode==='amount'){
    assert.ok(t1<t2&&t2<t3,'Amount targets must ascend');
    return {sl:entry-d*slv/qty,targets:[t1,t2,t3].map(v=>entry+d*v/qty),trailStep:step/qty,trailStepPoints:step};
  }
  if(side==='BUY')assert.ok(t1<t2&&t2<t3,'BUY targets must ascend');
  else assert.ok(t1>t2&&t2>t3,'SELL targets must descend');
  return {sl:slv,targets:[t1,t2,t3],trailStep:step,trailStepPoints:step};
}
function advanceSL(p,px){
  const d=p.side==='BUY'?1:-1;
  while(p.targetStage<3&&(d===1?px>=p.targets[p.targetStage]:px<=p.targets[p.targetStage])){
    p.targetStage++;
    if(p.strategy==='midpoint'){
      if(p.targetStage===1)p.sl=p.entry+(p.targets[0]-p.entry)*.5;
      else if(p.targetStage===2)p.sl=p.targets[0]+(p.targets[1]-p.targets[0])*.5;
      else p.sl=p.targets[2];
    }else p.sl=p.targets[p.targetStage-1];
    if(p.targetStage===3){p.trailBase=p.targets[2];p.bestAfterT3=px;}
  }
  if(p.targetStage===3){
    p.bestAfterT3=d===1?Math.max(p.bestAfterT3,px):Math.min(p.bestAfterT3,px);
    const favorable=d===1?p.bestAfterT3-p.trailBase:p.trailBase-p.bestAfterT3;
    const n=Math.floor((favorable+1e-9)/p.trailStep);
    if(n>0){const candidate=p.trailBase+d*n*p.trailStep;p.sl=d===1?Math.max(p.sl,candidate):Math.min(p.sl,candidate);}
  }
}
function position(side='BUY',strategy='classic',entry=100,targets=[110,120,130],step=2){
  return {side,strategy,entry,targets,sl:90,targetStage:0,trailBase:targets[2],bestAfterT3:targets[2],trailStep:step};
}

// Amount mode retains total-position dollar risk/target conversion.
let c=calculateConfig(1000,2,'BUY','amount',[100,100,200,300,10]);
assert.equal(c.sl,950);
assert.deepEqual(c.targets,[1050,1100,1150]);
assert.equal(c.trailStep,5);

// Share-price mode, BUY and SELL.
c=calculateConfig(100,'BUY'==='BUY'?1:1,'BUY','price',[90,110,120,130,3]);
assert.equal(c.sl,90); assert.deepEqual(c.targets,[110,120,130]);
c=calculateConfig(100,1,'SELL','price',[110,90,80,70,3]);
assert.equal(c.sl,110); assert.deepEqual(c.targets,[90,80,70]);

// Mode 1: existing stop advances to each target.
let p=position();
advanceSL(p,110); assert.equal(p.sl,110); assert.equal(p.targetStage,1);
advanceSL(p,120); assert.equal(p.sl,120); assert.equal(p.targetStage,2);
advanceSL(p,130); assert.equal(p.sl,130); assert.equal(p.targetStage,3);

// Mode 2 BUY: midpoint of Entry/T1, midpoint of T1/T2, then T3.
p=position('BUY','midpoint');
advanceSL(p,110); assert.equal(p.sl,105);
advanceSL(p,120); assert.equal(p.sl,115);
advanceSL(p,130); assert.equal(p.sl,130);
advanceSL(p,134); assert.equal(p.sl,134); // post-T3 trail step = 2

// Mode 2 SELL mirrors the same midpoint rules.
p=position('SELL','midpoint',100,[90,80,70],2); p.sl=110;
advanceSL(p,90); assert.equal(p.sl,95);
advanceSL(p,80); assert.equal(p.sl,85);
advanceSL(p,70); assert.equal(p.sl,70);
advanceSL(p,66); assert.equal(p.sl,66);

// Trail Step rounds to nearest whole point, never fractional.
assert.equal(wholePoint(10),10);
assert.equal(wholePoint(10.2),10);
assert.equal(wholePoint(10.5),11);
assert.equal(wholePoint(10.8),11);
assert.equal(wholePoint(0.4),1);

// SELL trailing moves downward in whole-point increments.
p=position('SELL','midpoint',100,[90,80,70],3); p.sl=110;
advanceSL(p,90); advanceSL(p,80); advanceSL(p,70); advanceSL(p,65);
assert.equal(p.sl,67); // 5 favourable points from 70 => one 3-point step

console.log('All trading logic tests passed.');
