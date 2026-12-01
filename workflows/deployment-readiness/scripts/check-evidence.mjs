import {readFileSync} from "node:fs";
import {gate} from "./gate.mjs";
const args=process.argv.slice(2);
if(args.length!==4){console.error("Usage: node scripts/check-evidence.mjs registry.json approved-plan.json report.json trusted-observations.json");process.exit(2)}
try{const [registry,plan,report,observations]=args.map(p=>JSON.parse(readFileSync(p,"utf8")));const result=gate(registry,plan,report,observations,Date.now());console.log(JSON.stringify(result,null,2));process.exitCode=result.status==="eligible-for-review"?0:1}catch(e){console.error("Blocked: "+e.message);process.exitCode=2}
