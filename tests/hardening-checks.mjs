import {gate} from "../scripts/gate.mjs";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
const slugs=["discovery-audit","code-architecture-review","functional-qa","adversarial-qa","frontend-ux-audit","api-integration-audit","application-security-audit","database-integrity-audit","business-financial-audit","performance-audit","reliability-chaos-testing","deployment-readiness","observability-audit","test-quality-debugging","agent-output-audit"];
const root=new URL("../",import.meta.url);
const canonical=readFileSync(new URL("scripts/gate.mjs",root),"utf8");
const registries=slugs.map(slug=>{const dir=new URL("workflows/"+slug+"/",root);if(readFileSync(new URL("scripts/gate.mjs",dir),"utf8")!==canonical)throw Error("Gate copy drift: "+slug);return JSON.parse(readFileSync(new URL("assets/scenarios.json",dir),"utf8"))});
function buildFixture(reg){
 const now=Date.parse("2026-12-02T00:00:00Z"),time="2026-12-01T23:30:00Z",approvedAt="2026-12-01T23:00:00Z";
 const plan={id:"plan-1",skill:reg.skill,version:reg.version,revision:"revision-1",environment:"isolated-lab",target:"synthetic-app",approvedBy:"owner",scope:"test",dataPolicy:"synthetic only",limits:"bounded",cleanup:"restore snapshot",approvedAt,maxAgeHours:24,sources:reg.sources.map(id=>({id,version:"fixture-version",locator:"fixture-locator",url:"https://example.invalid/reference",checkedAt:approvedAt,kind:"guidance",applicability:"synthetic only"})),checks:reg.scenarios.map(s=>({id:s.id,disposition:"required",risk:"high",sourceIds:[reg.sources[0]],requirement:s.failure,expected:s.evidence,method:"synthetic fixture"}))};
 const observations=[],results=[];
 for(const c of plan.checks){
  const r={id:c.id,status:"pass"};
  for(const kind of ["clean","fault","target","verify"]){
   const id=`${c.id}.${kind}`;
   r[kind]=id;
   observations.push({id,planId:plan.id,checkId:c.id,skill:plan.skill,revision:plan.revision,environment:plan.environment,target:plan.target,kind,runner:kind==="verify"?"verifier":"investigator",executedAt:time,method:"fixture check",artifact:`private-fixture/${id}`,digest:"sha256:"+"a".repeat(64),observed:"synthetic outcome",outcome:kind==="fault"?"fail":"pass"});
  }
  results.push(r);
 }
 return {now,plan,report:{planId:plan.id,skill:plan.skill,revision:plan.revision,environment:plan.environment,target:plan.target,investigator:"investigator",results,findings:[]},observations};
}
function testGate(registries,gate,buildFixture){
 const tests=[
 ["clean evidence", "eligible-for-review",f=>{}],
 ["omitted scenario","blocked",f=>{f.plan.checks.shift();f.report.results.shift()}],
 ["empty plan","blocked",f=>{f.plan.checks=[];f.report.results=[]}],
 ["missing official reference","blocked",f=>{f.plan.sources.shift()}],
 ["invented unmapped source","blocked",f=>{f.plan.checks[0].sourceIds=["fake"]}],
 ["source without locator","blocked",f=>{f.plan.sources[0].locator=""}],
 ["source checked after approval","blocked",f=>{f.plan.sources[0].checkedAt="2026-12-02T00:00:00Z"}],
 ["stale standards check","blocked",f=>{f.plan.sources[0].checkedAt="2025-01-01T00:00:00Z"}],
 ["missing expected behavior","blocked",f=>{f.plan.checks[0].expected=""}],
 ["silent skip","blocked",f=>{f.report.results.shift()}],
 ["duplicate result","blocked",f=>{f.report.results.push({...f.report.results[0]})}],
 ["duplicate planned check","blocked",f=>{f.plan.checks.push({...f.plan.checks[0]})}],
 ["wrong revision","blocked",f=>{f.report.revision="old"}],
 ["wrong environment","blocked",f=>{f.observations[0].environment="production"}],
 ["wrong target","blocked",f=>{f.observations[0].target="other"}],
 ["wrong plan","blocked",f=>{f.observations[0].planId="another"}],
 ["stale log","blocked",f=>{f.observations[0].executedAt="2025-01-01T00:00:00Z"}],
 ["future log","blocked",f=>{f.observations[0].executedAt="2026-12-03T00:00:00Z"}],
 ["fabricated reference","blocked",f=>{f.report.results[0].target="nonexistent"}],
 ["reused control as target","blocked",f=>{f.report.results[0].target=f.report.results[0].clean}],
 ["cross-check evidence swap","blocked",f=>{const a=f.report.results[0],b=f.report.results[1];[a.target,b.target]=[b.target,a.target]}],
 ["duplicate observation id","blocked",f=>{f.observations.push({...f.observations[0]})}],
 ["missing artifact digest","blocked",f=>{delete f.observations[0].digest}],
 ["empty observed output","blocked",f=>{f.observations[0].observed=""}],
 ["negative control misses fault","failed",f=>{f.observations.find(o=>o.kind==="fault").outcome="pass"}],
 ["clean control false positive","failed",f=>{f.observations.find(o=>o.kind==="clean").outcome="fail"}],
 ["target fails but report claims pass","failed",f=>{f.observations.find(o=>o.kind==="target").outcome="fail"}],
 ["verification fails","failed",f=>{f.observations.find(o=>o.kind==="verify").outcome="fail"}],
 ["same reviewer and investigator","blocked",f=>{f.observations.find(o=>o.kind==="verify").runner="investigator"}],
 ["browser/tool blocked","blocked",f=>{f.observations.find(o=>o.kind==="target").outcome="blocked"}],
 ["unapproved exclusion","blocked",f=>{f.plan.checks[0].disposition="excluded";f.report.results[0].status="excluded"}],
 ["approved exclusion","eligible-for-review",f=>{Object.assign(f.plan.checks[0],{disposition:"excluded",reason:"not applicable",excludedBy:"owner",exclusionEvidence:"approved scope memo"});f.report.results[0].status="excluded"}],
 ["all excluded","blocked",f=>{for(const c of f.plan.checks)Object.assign(c,{disposition:"excluded",reason:"not applicable",excludedBy:"owner",exclusionEvidence:"memo"});for(const r of f.report.results)r.status="excluded"}],
 ["unplanned result","blocked",f=>{f.report.results.push({id:"extra",status:"pass"})}],
 ["open finding hidden by pass","failed",f=>{f.report.findings.push({id:"finding-1",checkId:f.plan.checks[0].id,severity:"high",status:"open",summary:"known defect"})}],
 ["suspected finding unresolved","blocked",f=>{f.report.findings.push({id:"finding-1",checkId:f.plan.checks[0].id,severity:"medium",status:"suspected",summary:"unverified concern"})}],
 ["resolved without regression","blocked",f=>{f.report.findings.push({id:"finding-1",checkId:f.plan.checks[0].id,severity:"high",status:"resolved",summary:"claimed fix"})}],
 ["resolved with before and retest","eligible-for-review",f=>{const c=f.plan.checks[0],base=f.observations[0];for(const [kind,outcome] of [["before-fix","fail"],["retest","pass"],["regression","pass"]])f.observations.push({...base,id:`finding-1.${kind}`,kind,outcome,revision:kind==="before-fix"?"old-revision":f.plan.revision});f.report.findings.push({id:"finding-1",checkId:c.id,severity:"high",status:"resolved",summary:"verified fixture fix",before:"finding-1.before-fix",retest:"finding-1.retest",regression:"finding-1.regression"})}],
 ["report declares failure","failed",f=>{f.report.results[0].status="fail"}],
 ["plan timestamp malformed","blocked",f=>{f.plan.approvedAt="tomorrow"}],
 ["missing tool evidence","blocked",f=>{f.observations[0].method=""}],
 ["unverified source approval","blocked",f=>{f.plan.approvedBy=""}]
 ];
 const out=[];
 for(const reg of registries)for(const [name,expected,mutate] of tests){
  const f=buildFixture(reg);mutate(f);
  let actual;try{actual=gate(reg,f.plan,f.report,f.observations,f.now)}catch(e){actual={status:"exception",errors:[String(e)],failures:[]}}
  out.push({skill:reg.skill,case:name,expected,actual,matched:actual.status===expected});
 }
 return out;
}
const results=testGate(registries,gate,buildFixture);
console.log(JSON.stringify(results,null,2));
console.error(results.filter(r=>r.matched).length+"/"+results.length+" expected gate decisions matched");
if(results.some(r=>!r.matched))process.exitCode=1;
