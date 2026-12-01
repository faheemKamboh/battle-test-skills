// Completeness gate; consumes independently trusted records, never executes commands.
export function gate(registry,plan,report,observations,now){
 const errors=[],failures=[];
 const add=(code,id="")=>errors.push(id?`${code}:${id}`:code);
 const fail=(code,id="")=>failures.push(id?`${code}:${id}`:code);
 const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 const str=x=>typeof x==="string"&&x.trim().length>0;
 const validId=x=>str(x)&&/^[a-z0-9][a-z0-9._-]{0,127}$/.test(x);
 const timestamp=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(x)&&Number.isFinite(Date.parse(x));
 const unique=(xs)=>Array.isArray(xs)&&xs.every(validId)&&new Set(xs).size===xs.length;
 if(!obj(registry)||!Array.isArray(registry.scenarios)||!Array.isArray(registry.sources)||!obj(plan)||!obj(report)||!Array.isArray(observations)||!Number.isFinite(now))return {status:"blocked",errors:["invalid-input"],failures:[]};
 if(registry.scenarios.length===0||!unique(registry.scenarios.map(x=>x?.id))||!Array.isArray(plan.checks)||!Array.isArray(report.results)||!Array.isArray(report.findings)||!Array.isArray(plan.sources))return {status:"blocked",errors:["invalid-shape"],failures:[]};
 if(plan.skill!==registry.skill||plan.version!==registry.version||!validId(plan.id)||!str(plan.revision)||!str(plan.environment)||!str(plan.target)||!str(plan.approvedBy)||!str(plan.scope)||!str(plan.dataPolicy)||!str(plan.limits)||!str(plan.cleanup))add("invalid-plan");
 if(!timestamp(plan.approvedAt)||Date.parse(plan.approvedAt)>now||!Number.isInteger(plan.maxAgeHours)||plan.maxAgeHours<1||plan.maxAgeHours>168)add("invalid-plan-time");
 const approved=Date.parse(plan.approvedAt),maxAge=plan.maxAgeHours*3600000;
 if(report.planId!==plan.id||report.skill!==plan.skill||report.revision!==plan.revision||report.environment!==plan.environment||report.target!==plan.target||!str(report.investigator))add("report-binding");
 const known=new Set(registry.scenarios.map(s=>s.id));
 const sourceMap=new Map();
 for(const s of plan.sources){
  if(!obj(s)||!str(s.id)||sourceMap.has(s.id)||!str(s.version)||!str(s.locator)||!str(s.url)||!/^https:\/\//.test(s.url)||!timestamp(s.checkedAt)||Date.parse(s.checkedAt)>approved||approved-Date.parse(s.checkedAt)>90*86400000||!["standard","guidance","research","incident","vendor","approved-domain"].includes(s.kind)||!str(s.applicability)){add("invalid-source",s?.id);continue}
  sourceMap.set(s.id,s);
 }
 for(const id of registry.sources)if(!sourceMap.has(id))add("missing-reference",id);
 if(!unique(plan.checks.map(x=>x?.id)))add("duplicate-or-invalid-plan-check");
 const checkMap=new Map(plan.checks.filter(obj).map(x=>[x.id,x]));
 for(const id of known)if(!checkMap.has(id))add("missing-scenario",id);
 if(!plan.checks.some(c=>c?.disposition==="required"))add("empty-required-scope");
 for(const c of plan.checks){
  if(!obj(c)||!validId(c.id)||!["required","excluded"].includes(c.disposition)||!["critical","high","medium","low"].includes(c.risk)){add("invalid-check",c?.id);continue}
  if(!Array.isArray(c.sourceIds)||!c.sourceIds.length||new Set(c.sourceIds).size!==c.sourceIds.length||c.sourceIds.some(id=>!sourceMap.has(id)))add("unmapped-source",c.id);
  if(!str(c.requirement)||!str(c.expected)||!str(c.method))add("missing-oracle",c.id);
  if(c.disposition==="excluded"&&(!str(c.reason)||c.excludedBy!==plan.approvedBy||!str(c.exclusionEvidence)))add("unapproved-exclusion",c.id);
 }
 if(!unique(report.results.map(x=>x?.id)))add("duplicate-or-invalid-result");
 const results=new Map(report.results.filter(obj).map(x=>[x.id,x]));
 if(!unique(observations.map(x=>x?.id)))add("duplicate-or-invalid-observation");
 const obs=new Map(observations.filter(obj).map(x=>[x.id,x]));
 const used=new Set();
 function evidence(eid,c,kind,expected){
  if(!validId(eid)||used.has(eid)){add("missing-or-reused-observation",c.id+":"+kind);return}
  used.add(eid);
  const e=obs.get(eid);
  if(!obj(e)){add("unknown-observation",c.id+":"+kind);return}
  if(e.planId!==plan.id||e.checkId!==c.id||e.skill!==plan.skill||e.revision!==plan.revision||e.environment!==plan.environment||e.target!==plan.target||e.kind!==kind)add("observation-binding",c.id+":"+kind);
  if(!timestamp(e.executedAt)||Date.parse(e.executedAt)<approved||Date.parse(e.executedAt)>now||now-Date.parse(e.executedAt)>maxAge)add("stale-or-future-observation",c.id+":"+kind);
  if(!str(e.runner)||!str(e.method)||!str(e.artifact)||!/^sha256:[a-f0-9]{64}$/.test(e.digest||"")||!str(e.observed)||!["pass","fail","blocked"].includes(e.outcome))add("incomplete-observation",c.id+":"+kind);
  if(e.outcome==="blocked")add("blocked-observation",c.id+":"+kind);
  else if(e.outcome!==expected)fail("unexpected-outcome",c.id+":"+kind);
  if(kind==="verify"&&(e.runner===report.investigator||e.runner===obs.get(results.get(c.id)?.target)?.runner))add("review-not-separated",c.id);
 }
 for(const c of plan.checks){
  if(!obj(c)||!validId(c.id))continue;
  const r=results.get(c.id);
  if(!r){add("missing-result",c.id);continue}
  if(c.disposition==="excluded"){if(r.status!=="excluded")add("exclusion-mismatch",c.id);continue}
  if(!["pass","fail","blocked"].includes(r.status)){add("invalid-result-status",c.id);continue}
  if(r.status==="fail")fail("declared-failure",c.id);
  if(r.status==="blocked")add("declared-block",c.id);
  evidence(r.clean,c,"clean","pass");evidence(r.fault,c,"fault","fail");evidence(r.target,c,"target","pass");evidence(r.verify,c,"verify","pass");
 }
 for(const id of results.keys())if(!checkMap.has(id))add("unplanned-result",id);
 if(!unique(report.findings.map(f=>f?.id)))add("duplicate-or-invalid-finding");
 for(const f of report.findings){
  if(!obj(f)||!checkMap.has(f.checkId)||!["critical","high","medium","low"].includes(f.severity)||!["open","resolved","suspected"].includes(f.status)||!str(f.summary)){add("invalid-finding",f?.id);continue}
  if(f.status==="open")fail("open-finding",f.id);
  if(f.status==="suspected")add("unresolved-hypothesis",f.id);
  if(f.status==="resolved"){
   const c=checkMap.get(f.checkId);
   evidence(f.retest,c,"retest","pass");
   evidence(f.regression,c,"regression","pass");
   // The original failure is a separate observation, on the original revision.
   const b=obs.get(f.before);
   if(!validId(f.before)||used.has(f.before)||!obj(b)||b.kind!=="before-fix"||b.checkId!==c.id||b.planId!==plan.id||b.skill!==plan.skill||b.environment!==plan.environment||b.target!==plan.target||!str(b.revision)||!str(b.runner)||!str(b.observed)||!str(b.method)||!str(b.artifact)||!/^sha256:[a-f0-9]{64}$/.test(b.digest||"")||b.outcome!=="fail"||!timestamp(b.executedAt)||Date.parse(b.executedAt)>now||Date.parse(b.executedAt)>Date.parse(obs.get(f.retest)?.executedAt))add("missing-before-fix",f.id);
   else used.add(f.before);
  }
 }
 return {status:failures.length?"failed":errors.length?"blocked":"eligible-for-review",errors:[...new Set(errors)].sort(),failures:[...new Set(failures)].sort()};
}
