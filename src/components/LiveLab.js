'use client';
import {useState} from 'react';
import styles from '../styles/LiveLab.module.css';

const MODES=[
  ['cache','Cache','Cache-aside · Redis concept'],
  ['limit','Rate limiter','Token bucket'],
  ['queue','Job queue','Retry and dead-letter'],
  ['notify','Notifications','Pub/Sub fan-out'],
  ['review','AI review','Synthetic EIP workflow']
];
const initial={count:0,hits:0,misses:0,cache:false,tokens:3,blocked:0,pending:0,failed:0,done:0,notices:[],log:[],phase:0};
const caseCode=[
  'async function get(req, res) {\n  if (!req.user) {\n    res.status(401).json({error: "Unauthorized"});\n  }\n  res.json(req.user);\n}',
  'async function get(req, res) {\n  if (!req.user) {\n    return res.status(401).json({error: "Unauthorized"});\n  }\n  res.json(req.user);\n}'
];
export default function LiveLab(){
 const [mode,setMode]=useState('cache');
 const [state,setState]=useState(initial);
 const update=(fn)=>setState(prev=>fn(prev));
 const event=(s,msg)=>({...s,log:[msg,...s.log].slice(0,7)});
 const select=m=>{setMode(m);setState(initial)};
 const button=(text,fn,disabled=false)=><button className={styles.action} onClick={()=>update(fn)} disabled={disabled}>{text}</button>;
 const stats=mode==='cache'?[['Requests',state.count],['Cache hits',state.hits],['DB reads',state.misses]]:mode==='limit'?[['Tokens left',state.tokens],['Accepted',state.count-state.blocked],['429 responses',state.blocked]]:mode==='queue'?[['Pending',state.pending],['Completed',state.done],['Dead letter',state.failed]]:mode==='notify'?[['Events',state.count],['Subscribers',3],['Delivered',state.done]]:[['Reproduced',state.phase>=1?'1 failure':'Not run'],['Review',state.phase>=3?'Approved':state.phase>=2?'Proposed':'Pending'],['Verification',state.phase>=4?'PASS':'Not run']];
 return <div className={styles.lab}>
   <div className={styles.tabs} aria-label="Select simulation">{MODES.map(([m,title,sub])=><button key={m} aria-pressed={mode===m} onClick={()=>select(m)} className={mode===m?styles.selected:''}><strong>{title}</strong><small>{sub}</small></button>)}</div>
   <div className={styles.panel}>
    <div className={styles.heading}><div><span className="eyebrow">Browser simulation · no live backend</span><h2>{MODES.find(m=>m[0]===mode)[1]}</h2></div><button className="btn btn-ghost" onClick={()=>setState(initial)}>Reset</button></div>
    <div className={styles.stats} aria-live="polite">{stats.map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div>
    {mode==='cache'&&<><p>Request the same synthetic employee record. A cache miss reads the mock database and stores the result; subsequent requests hit the cache until invalidated.</p><div className={styles.path}><span>Request</span> → <span>{state.cache?'Cache populated':'Cache empty'}</span> → <span>Mock database</span></div><div className={styles.actions}>{button('Request record',s=>event({...s,count:s.count+1,hits:s.hits+Number(s.cache),misses:s.misses+Number(!s.cache),cache:true},s.cache?'HIT · returned from simulated cache':'MISS · mock DB read → cache populated'))}{button('Invalidate cache',s=>event({...s,cache:false},'Cache invalidated after data update'))}</div><p className={styles.help}>Cache hit rate: {state.count?Math.round(state.hits/state.count*100):0}%. Counts are simulated, not latency benchmarks.</p></>}
    {mode==='limit'&&<><p>The bucket starts with three tokens. Each accepted request uses one. When empty, requests receive HTTP 429. Refill represents the passage of time in a real limiter.</p><div className={styles.bucket}>{[1,2,3].map(t=><span key={t} className={state.tokens>=t?styles.tokenOn:styles.tokenOff}>{state.tokens>=t?'●':'○'}</span>)}</div><div className={styles.actions}>{button('Send request',s=>event({...s,count:s.count+1,tokens:Math.max(0,s.tokens-1),blocked:s.blocked+Number(s.tokens===0)},s.tokens?'200 · accepted, consumed one token':'429 · too many requests'))}{button('Refill one token',s=>event({...s,tokens:Math.min(3,s.tokens+1)},'Token replenished up to capacity'))}</div></>}
    {mode==='queue'&&<><p>Add jobs, complete one, retry a simulated transient failure, or move a repeatedly failing job to the dead-letter queue.</p><div className={styles.actions}>{button('Enqueue job',s=>event({...s,pending:s.pending+1},'Job enqueued'))}{button('Complete job',s=>s.pending?event({...s,pending:s.pending-1,done:s.done+1},'Worker completed job'):s,!state.pending)}{button('Retry transient failure',s=>event(s,'Transient failure · job retained for retry'),!state.pending)}{button('Exhaust retries',s=>s.pending?event({...s,pending:s.pending-1,failed:s.failed+1},'Retry limit exceeded · moved to dead-letter queue'):s,!state.pending)}</div></>}
    {mode==='notify'&&<><p>Publish a synthetic status update. Three mock dashboard subscribers receive the same event without polling.</p><div className={styles.actions}>{button('Publish status update',s=>event({...s,count:s.count+1,done:s.done+3,notices:['Admin dashboard','Operator console','User portal'].map(x=>x+' · event '+(s.count+1)+' received')},'Published update to three subscribers'))}</div><div className={styles.path}>{(state.notices.length?state.notices:['Admin dashboard · waiting','Operator console · waiting','User portal · waiting']).map(x=><span key={x}>{x}</span>)}</div></>}
    {mode==='review'&&<><p>Reproduce the Express double-response bug, inspect a fixed scripted recommendation, explicitly approve it, and verify the corrected behavior. This is a synthetic walkthrough, not a live LLM call.</p><pre className={styles.code}>{caseCode[state.phase>=3?1:0]}</pre><div className={styles.actions}>{button('1. Reproduce failing test',s=>event({...s,phase:1},'FAIL · sent 2 responses, expected 1'),state.phase!==0)}{button('2. Inspect finding',s=>event({...s,phase:2},'Recommendation: return immediately after the 401 response.'),state.phase!==1)}{button('3. Approve fix',s=>event({...s,phase:3},'Human approved early return; synthetic code updated'),state.phase!==2)}{button('4. Verify',s=>event({...s,phase:4},'PASS · sent 1 response (simulated result)'),state.phase!==3)}</div><p className={styles.help}>For the actual Colab experiment and its limitations, <a href="/projects/eip">read the EIP case study</a>.</p></>}
    <div className={styles.console} aria-live="polite"><strong>Activity log</strong>{state.log.length?state.log.map((l,i)=><p key={i}><span>›</span> {l}</p>):<p>Ready. Choose an action above.</p>}</div>
   </div>
 </div>;
}
