// Extracts the pure engine from ../index.html and tests it. Run: node tests/test.js
const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const match=html.match(/\/\/PURE_START([\s\S]*?)\/\/PURE_END/);
assert(match,'PURE markers not found in index.html');
const api=(function(){return eval(match[1]+'\n;({'+'riceScore,rankFeatures,totalEffort,scopeCut,validationPlan,experimentPriority,validateFeature,cutLineSummary'+'})'.replace(/'/g,''))})();
const {riceScore,rankFeatures,totalEffort,scopeCut,validationPlan,experimentPriority,validateFeature,cutLineSummary}=api;
let n=0; const ok=(c,msg)=>{assert(c,msg);n++};
ok(riceScore({reach:1000,impact:2,confidence:50,effort:5})===200,'RICE formula')
ok(riceScore({reach:1000,impact:2,confidence:50,effort:0})===0,'zero effort guarded')
ok(riceScore({reach:0,impact:3,confidence:100,effort:1})===0,'zero reach = zero RICE')
const feats=[{name:'small',reach:100,impact:1,confidence:100,effort:1},{name:'big',reach:5000,impact:3,confidence:80,effort:10},{name:'mid',reach:1000,impact:2,confidence:50,effort:4}];
ok(rankFeatures(feats)[0].name==='big','ranked by RICE desc')
ok(totalEffort(feats)===15,'total effort sums')
const cut=scopeCut(feats,11);ok(cut.inScope.length===2&&cut.used===11,'cut fills capacity exactly')
ok(cut.outScope[0].name==='mid'&&cut.remaining===0&&cut.utilization===100,'cut remainder + utilization')
const cut2=scopeCut(feats,12);ok(cut2.inScope.length===2,'feature that does not fit stays cut')
ok(scopeCut(feats,0).inScope.length===0,'zero capacity cuts everything')
const plan=validationPlan(cut.inScope);ok(plan.length===2&&plan[0].feature==='big'&&plan[0].durationDays>=7,'validation plan per in-scope feature')
ok(experimentPriority({impact:10,confidence:100,effort:1})===100&&experimentPriority({impact:10,confidence:100,effort:10})===10,'experiment priority scales with effort')
ok(experimentPriority({impact:5,confidence:50,effort:0})===0,'experiment zero effort guarded')
ok(validateFeature({name:'X',reach:10,impact:2,confidence:50,effort:2}).length===0,'valid feature passes')
ok(validateFeature({name:'',reach:-1,impact:9,confidence:200,effort:0}).length===5,'invalid feature flagged fully')
ok(cutLineSummary(cut).includes('2 in / 1 out'),'cut summary text')
console.log(`✓ ${n} assertions passed for mvp-scope-steroid`);
