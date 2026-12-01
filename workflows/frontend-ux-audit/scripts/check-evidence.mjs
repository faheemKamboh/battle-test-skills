import {readFileSync} from "node:fs";
import {gate} from "./gate.mjs";
import {checkArtifacts,checkLedger} from "./artifact-integrity.mjs";
const args=process.argv.slice(2);
if(args.length!==5){console.error("Usage: node scripts/check-evidence.mjs registry.json approved-plan.json report.json trusted-observations.json artifact-root");process.exit(2)}
try{
 const [registry,plan,report,observations]=args.slice(0,4).map(p=>JSON.parse(readFileSync(p,"utf8")));
 const result=gate(registry,plan,report,observations,Date.now());
 const errors=[...new Set([...result.errors,...checkLedger(plan,report,observations),...checkArtifacts(args[4],observations)])].sort();
 const status=result.failures.length?"failed":errors.length?"blocked":result.status;
 console.log(JSON.stringify({...result,status,errors},null,2));
 process.exitCode=status==="eligible-for-review"?0:1;
}catch{console.error("Blocked: malformed or unavailable input");process.exitCode=2}
