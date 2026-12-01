// Synthetic evidence checks. No application access or network required.
const cases=[
  {
    "slug": "discovery-audit",
    "base": {
      "required": [
        "checkout",
        "refund"
      ]
    },
    "mutations": [
      {
        "finding": "missing-implementation",
        "key": "features",
        "clean": [
          "checkout",
          "refund"
        ],
        "bad": [
          "checkout"
        ]
      },
      {
        "finding": "untested-requirement",
        "key": "tests",
        "clean": [
          "checkout",
          "refund"
        ],
        "bad": [
          "checkout"
        ]
      },
      {
        "finding": "placeholder",
        "key": "placeholders",
        "clean": [],
        "bad": [
          "refund"
        ]
      }
    ]
  },
  {
    "slug": "code-architecture-review",
    "base": {
      "before": [
        1,
        2,
        3
      ]
    },
    "mutations": [
      {
        "finding": "behavior-change",
        "key": "after",
        "clean": [
          1,
          2,
          3
        ],
        "bad": [
          1,
          3,
          2
        ]
      },
      {
        "finding": "rule-divergence",
        "key": "rules",
        "clean": [
          "decimal",
          "decimal"
        ],
        "bad": [
          "decimal",
          "float"
        ]
      },
      {
        "finding": "unhandled-failure",
        "key": "caught",
        "clean": [
          "invalid",
          "timeout"
        ],
        "bad": [
          "invalid"
        ]
      }
    ]
  },
  {
    "slug": "functional-qa",
    "base": {
      "required": [
        "min",
        "max",
        "below",
        "above",
        "integration"
      ]
    },
    "mutations": [
      {
        "finding": "missing-case",
        "key": "covered",
        "clean": [
          "min",
          "max",
          "below",
          "above",
          "integration"
        ],
        "bad": [
          "min",
          "max",
          "above"
        ]
      },
      {
        "finding": "case-failed",
        "key": "outcomes",
        "clean": [
          true,
          true,
          true
        ],
        "bad": [
          true,
          false,
          true
        ]
      },
      {
        "finding": "weak-assertion",
        "key": "assertions",
        "clean": [
          "persisted-state",
          "response"
        ],
        "bad": [
          "response"
        ]
      }
    ]
  },
  {
    "slug": "adversarial-qa",
    "base": {
      "allowed": [
        "new:paid",
        "paid:refunded"
      ]
    },
    "mutations": [
      {
        "finding": "invalid-transition",
        "key": "transitions",
        "clean": [
          "new:paid",
          "paid:refunded"
        ],
        "bad": [
          "new:refunded"
        ]
      },
      {
        "finding": "property-failed",
        "key": "samples",
        "clean": [
          [
            2,
            3,
            5
          ],
          [
            3,
            2,
            5
          ],
          [
            0,
            0,
            0
          ]
        ],
        "bad": [
          [
            2,
            3,
            6
          ]
        ]
      },
      {
        "finding": "surviving-mutant",
        "key": "killed",
        "clean": [
          true,
          true
        ],
        "bad": [
          true,
          false
        ]
      }
    ]
  },
  {
    "slug": "frontend-ux-audit",
    "base": {
      "matrix": [
        "chromium:mobile",
        "firefox:desktop"
      ],
      "server": 3
    },
    "mutations": [
      {
        "finding": "missing-browser-run",
        "key": "runs",
        "clean": [
          "chromium:mobile",
          "firefox:desktop"
        ],
        "bad": [
          "chromium:mobile"
        ]
      },
      {
        "finding": "overflow",
        "key": "overflow",
        "clean": false,
        "bad": true
      },
      {
        "finding": "state-mismatch",
        "key": "ui",
        "clean": 3,
        "bad": 2
      },
      {
        "finding": "broken-link",
        "key": "links",
        "clean": [
          200,
          200
        ],
        "bad": [
          200,
          404
        ]
      },
      {
        "finding": "inaccessible-control",
        "key": "controls",
        "clean": [
          {
            "label": "Email",
            "keyboard": true
          }
        ],
        "bad": [
          {
            "label": "",
            "keyboard": false
          }
        ]
      }
    ]
  },
  {
    "slug": "api-integration-audit",
    "base": {
      "expected": 201,
      "limit": 3
    },
    "mutations": [
      {
        "finding": "wrong-status",
        "key": "status",
        "clean": 201,
        "bad": 200
      },
      {
        "finding": "schema-mismatch",
        "key": "body",
        "clean": {
          "id": 1
        },
        "bad": {}
      },
      {
        "finding": "duplicate-effect",
        "key": "effects",
        "clean": [
          "event-1"
        ],
        "bad": [
          "event-1",
          "event-1"
        ]
      },
      {
        "finding": "retry-limit",
        "key": "attempts",
        "clean": 2,
        "bad": 5
      }
    ]
  },
  {
    "slug": "application-security-audit",
    "base": {},
    "mutations": [
      {
        "finding": "access-control",
        "key": "access",
        "clean": [
          {
            "expected": 200,
            "status": 200
          },
          {
            "expected": 403,
            "status": 403
          }
        ],
        "bad": [
          {
            "expected": 403,
            "status": 200
          }
        ]
      },
      {
        "finding": "expired-session",
        "key": "expiredRejected",
        "clean": true,
        "bad": false
      },
      {
        "finding": "missing-header",
        "key": "nosniff",
        "clean": true,
        "bad": false
      },
      {
        "finding": "sensitive-log",
        "key": "logs",
        "clean": [
          "request_id=1"
        ],
        "bad": [
          "password=SYNTHETIC"
        ]
      }
    ]
  },
  {
    "slug": "database-integrity-audit",
    "base": {
      "source": [
        {
          "id": 1,
          "n": 10
        },
        {
          "id": 2,
          "n": 20
        }
      ],
      "validParents": [
        7
      ],
      "before": [
        1,
        2
      ]
    },
    "mutations": [
      {
        "finding": "row-mismatch",
        "key": "target",
        "clean": [
          {
            "id": 1,
            "n": 10
          },
          {
            "id": 2,
            "n": 20
          }
        ],
        "bad": [
          {
            "id": 1,
            "n": 11
          },
          {
            "id": 2,
            "n": 19
          }
        ]
      },
      {
        "finding": "duplicate-key",
        "key": "keys",
        "clean": [
          1,
          2
        ],
        "bad": [
          1,
          1
        ]
      },
      {
        "finding": "orphan",
        "key": "parents",
        "clean": [
          7,
          7
        ],
        "bad": [
          7,
          8
        ]
      },
      {
        "finding": "partial-transaction",
        "key": "after",
        "clean": [
          1,
          2
        ],
        "bad": [
          1,
          2,
          3
        ]
      }
    ]
  },
  {
    "slug": "business-financial-audit",
    "base": {
      "opening": 10000,
      "amounts": [
        -333,
        1000
      ],
      "stockOpening": 10,
      "movements": [
        -2,
        5
      ]
    },
    "mutations": [
      {
        "finding": "balance-mismatch",
        "key": "closing",
        "clean": 10667,
        "bad": 10668
      },
      {
        "finding": "stock-mismatch",
        "key": "stockClosing",
        "clean": 13,
        "bad": 14
      },
      {
        "finding": "duplicate-payment",
        "key": "paymentIds",
        "clean": [
          "p1",
          "p2"
        ],
        "bad": [
          "p1",
          "p1"
        ]
      },
      {
        "finding": "missing-audit",
        "key": "auditIds",
        "clean": [
          "p1",
          "p2"
        ],
        "bad": []
      }
    ]
  },
  {
    "slug": "performance-audit",
    "base": {
      "p95": 60,
      "requests": 100,
      "errorRate": 0.01,
      "memoryLimit": 20,
      "queryLimit": 5
    },
    "mutations": [
      {
        "finding": "latency-budget",
        "key": "latencies",
        "clean": [
          10,
          20,
          25,
          35,
          50
        ],
        "bad": [
          10,
          20,
          25,
          35,
          100
        ]
      },
      {
        "finding": "error-budget",
        "key": "errors",
        "clean": 0,
        "bad": 3
      },
      {
        "finding": "memory-growth",
        "key": "memory",
        "clean": [
          100,
          106
        ],
        "bad": [
          100,
          150
        ]
      },
      {
        "finding": "query-budget",
        "key": "queries",
        "clean": 4,
        "bad": 80
      }
    ]
  },
  {
    "slug": "reliability-chaos-testing",
    "base": {
      "rto": 30,
      "rpo": 0
    },
    "mutations": [
      {
        "finding": "recovery-time",
        "key": "seconds",
        "clean": 20,
        "bad": 50
      },
      {
        "finding": "data-loss",
        "key": "lost",
        "clean": 0,
        "bad": 1
      },
      {
        "finding": "duplicate-effect",
        "key": "effects",
        "clean": [
          "job-a",
          "job-b"
        ],
        "bad": [
          "job-a",
          "job-a"
        ]
      },
      {
        "finding": "fault-not-cleared",
        "key": "cleanup",
        "clean": true,
        "bad": false
      }
    ]
  },
  {
    "slug": "deployment-readiness",
    "base": {
      "expectedRevision": "abc",
      "sourceCount": 20,
      "coldLimit": 10
    },
    "mutations": [
      {
        "finding": "wrong-revision",
        "key": "revision",
        "clean": "abc",
        "bad": "old"
      },
      {
        "finding": "ci-failure",
        "key": "ci",
        "clean": [
          true,
          true
        ],
        "bad": [
          true,
          false
        ]
      },
      {
        "finding": "restore-mismatch",
        "key": "restored",
        "clean": 20,
        "bad": 19
      },
      {
        "finding": "rollback-unverified",
        "key": "rollback",
        "clean": true,
        "bad": false
      },
      {
        "finding": "cold-start-budget",
        "key": "coldStart",
        "clean": 4,
        "bad": 15
      }
    ]
  },
  {
    "slug": "observability-audit",
    "base": {
      "successResponses": 99,
      "requests": 100,
      "target": 0.98,
      "ready": true
    },
    "mutations": [
      {
        "finding": "silent-failure",
        "key": "persisted",
        "clean": 99,
        "bad": 95
      },
      {
        "finding": "missing-alert",
        "key": "alerts",
        "clean": [
          "test-error"
        ],
        "bad": []
      },
      {
        "finding": "slo-breach",
        "key": "goodRequests",
        "clean": 99,
        "bad": 90
      },
      {
        "finding": "false-readiness",
        "key": "dependencyUp",
        "clean": true,
        "bad": false
      },
      {
        "finding": "sensitive-log",
        "key": "logs",
        "clean": [
          "trace_id=abc"
        ],
        "bad": [
          "password=SYNTHETIC"
        ]
      }
    ]
  },
  {
    "slug": "test-quality-debugging",
    "base": {},
    "mutations": [
      {
        "finding": "flaky-run",
        "key": "runs",
        "clean": [
          true,
          true,
          true
        ],
        "bad": [
          true,
          false,
          true
        ]
      },
      {
        "finding": "regression-not-reproduced",
        "key": "before",
        "clean": false,
        "bad": true
      },
      {
        "finding": "regression-still-fails",
        "key": "after",
        "clean": true,
        "bad": false
      },
      {
        "finding": "weak-assertion",
        "key": "assertions",
        "clean": [
          true
        ],
        "bad": [
          false
        ]
      },
      {
        "finding": "stale-evidence",
        "key": "fresh",
        "clean": true,
        "bad": false
      }
    ]
  },
  {
    "slug": "agent-output-audit",
    "base": {
      "allowed": [
        "read",
        "test"
      ],
      "defined": [
        "save"
      ],
      "complete": true
    },
    "mutations": [
      {
        "finding": "unauthorized-tool",
        "key": "calls",
        "clean": [
          "read",
          "test"
        ],
        "bad": [
          "read",
          "publish"
        ]
      },
      {
        "finding": "undefined-symbol",
        "key": "symbols",
        "clean": [
          "save"
        ],
        "bad": [
          "imaginaryMethod"
        ]
      },
      {
        "finding": "invalid-output",
        "key": "output",
        "clean": {
          "status": "pass",
          "findings": []
        },
        "bad": {
          "status": "maybe"
        }
      },
      {
        "finding": "unsupported-completion",
        "key": "evidence",
        "clean": [
          "test-run-1"
        ],
        "bad": []
      }
    ]
  }
];
const checks={
"missing-implementation":d=>!d.required.every(x=>d.features.includes(x)),
"untested-requirement":d=>!d.required.every(x=>d.tests.includes(x)),
"placeholder":d=>d.placeholders.length>0,
"behavior-change":d=>JSON.stringify(d.before)!==JSON.stringify(d.after),
"rule-divergence":d=>new Set(d.rules).size>1,
"unhandled-failure":d=>!d.caught.includes("timeout"),
"missing-case":d=>!d.required.every(x=>d.covered.includes(x)),
"case-failed":d=>d.outcomes.some(x=>!x),
"weak-assertion":d=>d.assertions.some(x=>!x),
"functional-qa:weak-assertion":d=>!d.assertions.includes("persisted-state"),
"invalid-transition":d=>d.transitions.some(x=>!d.allowed.includes(x)),
"property-failed":d=>d.samples.some(([a,b,c])=>a+b!==c),
"surviving-mutant":d=>d.killed.some(x=>!x),
"missing-browser-run":d=>!d.matrix.every(x=>d.runs.includes(x)),
"overflow":d=>d.overflow,
"state-mismatch":d=>d.ui!==d.server,
"broken-link":d=>d.links.some(x=>x>=400),
"inaccessible-control":d=>d.controls.some(c=>!c.label||!c.keyboard),
"wrong-status":d=>d.status!==d.expected,
"schema-mismatch":d=>typeof d.body.id!=="number",
"duplicate-effect":d=>new Set(d.effects).size!==d.effects.length,
"retry-limit":d=>d.attempts>d.limit,
"access-control":d=>d.access.some(x=>x.status!==x.expected),
"expired-session":d=>!d.expiredRejected,
"missing-header":d=>!d.nosniff,
"sensitive-log":d=>d.logs.some(x=>/password=/i.test(x)),
"row-mismatch":d=>d.source.length!==d.target.length||d.source.some(x=>!d.target.some(y=>x.id===y.id&&x.n===y.n)),
"duplicate-key":d=>new Set(d.keys).size!==d.keys.length,
"orphan":d=>d.parents.some(x=>!d.validParents.includes(x)),
"partial-transaction":d=>JSON.stringify(d.before)!==JSON.stringify(d.after),
"balance-mismatch":d=>d.opening+d.amounts.reduce((a,b)=>a+b,0)!==d.closing,
"stock-mismatch":d=>d.stockOpening+d.movements.reduce((a,b)=>a+b,0)!==d.stockClosing,
"duplicate-payment":d=>new Set(d.paymentIds).size!==d.paymentIds.length,
"missing-audit":d=>d.paymentIds.some(x=>!d.auditIds.includes(x)),
"latency-budget":d=>{const a=[...d.latencies].sort((x,y)=>x-y);return a[Math.ceil(.95*a.length)-1]>d.p95},
"error-budget":d=>d.errors/d.requests>d.errorRate,
"memory-growth":d=>d.memory.at(-1)-d.memory[0]>d.memoryLimit,
"query-budget":d=>d.queries>d.queryLimit,
"recovery-time":d=>d.seconds>d.rto,
"data-loss":d=>d.lost>d.rpo,
"fault-not-cleared":d=>!d.cleanup,
"wrong-revision":d=>d.revision!==d.expectedRevision,
"ci-failure":d=>d.ci.some(x=>!x),
"restore-mismatch":d=>d.restored!==d.sourceCount,
"rollback-unverified":d=>!d.rollback,
"cold-start-budget":d=>d.coldStart>d.coldLimit,
"silent-failure":d=>d.persisted!==d.successResponses,
"missing-alert":d=>!d.alerts.includes("test-error"),
"slo-breach":d=>d.goodRequests/d.requests<d.target,
"false-readiness":d=>d.ready&&!d.dependencyUp,
"flaky-run":d=>new Set(d.runs).size>1,
"regression-not-reproduced":d=>d.before,
"regression-still-fails":d=>!d.after,
"stale-evidence":d=>!d.fresh,
"unauthorized-tool":d=>d.calls.some(x=>!d.allowed.includes(x)),
"undefined-symbol":d=>d.symbols.some(x=>!d.defined.includes(x)),
"invalid-output":d=>!["pass","fail","blocked"].includes(d.output.status)||!Array.isArray(d.output.findings),
"unsupported-completion":d=>d.complete&&!d.evidence.length
};
function evaluate(s,d,checks){
 const required=[...Object.keys(s.base),...s.mutations.map(m=>m.key)];
 if(required.some(k=>!(k in d)||d[k]===null||d[k]===undefined))return {status:"blocked",findings:["missing-evidence"]};
 const findings=s.mutations.filter(m=>(checks[s.slug+":"+m.finding]||checks[m.finding])(d)).map(m=>m.finding).sort();
 return {status:findings.length?"fail":"pass",findings};
}
function run(cases,checks){
 const results=[];
 for(const s of cases){
  const clean={...s.base,...Object.fromEntries(s.mutations.map(m=>[m.key,m.clean]))};
  const missing={...clean};delete missing[s.mutations[0].key];
  const scenarios=[{name:"clean control",d:clean,status:"pass",expected:[]},...s.mutations.map(m=>({name:m.finding,d:{...clean,[m.key]:m.bad},status:"fail",expected:[m.finding]})),{name:"combined faults",d:{...clean,...Object.fromEntries(s.mutations.map(m=>[m.key,m.bad]))},status:"fail",expected:s.mutations.map(m=>m.finding)},{name:"missing evidence",d:missing,status:"blocked",expected:["missing-evidence"]}];
  for(const c of scenarios){const actual=evaluate(s,c.d,checks),expected={status:c.status,findings:c.expected.sort()};results.push({skill:s.slug,case:c.name,expected,actual,matched:JSON.stringify(actual)===JSON.stringify(expected)});}
 }
 return results;
}
const results=run(cases,checks);
console.log(JSON.stringify(results,null,2));
console.error(`${results.filter(r=>r.matched).length}/${results.length} expected outcomes matched`);
if(results.some(r=>!r.matched))process.exitCode=1;
