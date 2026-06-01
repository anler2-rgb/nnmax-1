import { useState, useEffect } from "react";

const FontLink = () => (
  <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&family=Exo+2:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet"/>
);
const GlobalStyles = () => (
  <style>{`
    @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
    @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:.2}}
    @keyframes pulseRing{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.8);opacity:0}}
    @keyframes glowPulse{0%,100%{box-shadow:0 0 6px #2563eb44}50%{box-shadow:0 0 20px #2563ebaa,0 0 40px #2563eb22}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
    *{box-sizing:border-box;margin:0;padding:0}
    body{background:#020409}
    ::-webkit-scrollbar{width:3px;height:3px}
    ::-webkit-scrollbar-track{background:#0a0f1e}
    ::-webkit-scrollbar-thumb{background:#1d3461;border-radius:4px}
    input,select,textarea{outline:none;font-family:'Exo 2',sans-serif}
    .hover-card:hover{border-color:#2563eb55!important;background:#0d1f3c!important}
  `}</style>
);

/* ─── CONSTANTS ─────────────────────────────────────────────────────────────── */
const OP_GROUPS = {
  "Precision Machining": [
    { id:"milling",  label:"Milling",    icon:"⚙️",  color:"#2563eb" },
    { id:"turning",  label:"Turning",    icon:"🔩",  color:"#0e7490" },
    { id:"wedm",     label:"WEDM",       icon:"⚡",  color:"#7c3aed" },
    { id:"edm",      label:"EDM",        icon:"🔆",  color:"#6d28d9" },
    { id:"grinding", label:"Grinding",   icon:"💎",  color:"#0891b2" },
  ],
  "Fabrication": [
    { id:"cutting",  label:"Cutting",    icon:"✂️",  color:"#dc2626" },
    { id:"plasma",   label:"CNC Plasma", icon:"🔥",  color:"#ea580c" },
    { id:"bending",  label:"Bending",    icon:"📐",  color:"#d97706" },
    { id:"welding",  label:"Welding",    icon:"🔧",  color:"#65a30d" },
    { id:"assembly", label:"Assembly",   icon:"🔨",  color:"#16a34a" },
  ],
};

const ALL_OPS = Object.values(OP_GROUPS).flat();
const getOp = id => ALL_OPS.find(o => o.id === id);

const OPERATORS = [
  { id:"op1",  name:"Marko J.",   avatar:"MJ", roles:["milling","turning"],         status:"idle" },
  { id:"op2",  name:"Petar K.",   avatar:"PK", roles:["milling","grinding"],         status:"idle" },
  { id:"op3",  name:"Ivan M.",    avatar:"IM", roles:["turning"],                    status:"idle" },
  { id:"op4",  name:"Nikola B.",  avatar:"NB", roles:["milling","wedm"],             status:"idle" },
  { id:"op5",  name:"Stefan V.",  avatar:"SV", roles:["edm","wedm"],                 status:"idle" },
  { id:"op6",  name:"Aleksa Đ.", avatar:"AĐ", roles:["cutting","plasma"],           status:"idle" },
  { id:"op7",  name:"Miloš P.",   avatar:"MP", roles:["bending","cutting"],          status:"idle" },
  { id:"op8",  name:"Dragan L.",  avatar:"DL", roles:["welding","assembly"],         status:"idle" },
  { id:"op9",  name:"Jovan N.",   avatar:"JN", roles:["welding"],                    status:"idle" },
  { id:"op10", name:"Bojan S.",   avatar:"BS", roles:["assembly","bending"],         status:"idle" },
  { id:"op11", name:"Luka V.",    avatar:"LV", roles:["grinding","turning"],         status:"idle" },
  { id:"op12", name:"Filip R.",   avatar:"FR", roles:["plasma","cutting","welding"], status:"idle" },
];

/* ─── STYLE TOKENS ───────────────────────────────────────────────────────────── */
const bg   = "#020409";
const bg2  = "#08101f";
const bg3  = "#0a0f1e";
const brd  = "#1d3461";
const brd2 = "#162040";
const txt  = "#e2e8f0";
const muted= "#334155";
const acc  = "#2563eb";
const acc2 = "#06b6d4";

const cardStyle  = (extra={}) => ({ background:bg2, border:`1px solid ${brd}`, borderRadius:14, ...extra });
const inputStyle = (extra={}) => ({ background:bg, border:`1px solid ${brd}`, borderRadius:9, padding:"10px 13px", color:txt, fontSize:13, fontFamily:"'Exo 2',sans-serif", width:"100%", ...extra });
const btnStyle   = (variant="primary", extra={}) => ({
  padding:"9px 18px", border:"none", borderRadius:9, cursor:"pointer",
  fontFamily:"'Exo 2',sans-serif", fontSize:12, fontWeight:700, letterSpacing:.5, transition:"all .2s",
  ...(variant==="primary" ? { background:`linear-gradient(135deg,${acc},${acc2})`, color:bg, boxShadow:`0 4px 16px ${acc}33` }
    : variant==="ghost"   ? { background:"transparent", border:`1px solid ${brd}`, color:muted }
    : variant==="danger"  ? { background:"#ef444418", border:"1px solid #ef444433", color:"#ef4444" }
    : variant==="success" ? { background:"#22d3ee18", border:"1px solid #22d3ee33", color:"#22d3ee" }
    : { background:bg3, border:`1px solid ${brd}`, color:txt }),
  ...extra,
});
const mono  = { fontFamily:"'Share Tech Mono',monospace" };
const lbl11 = { fontSize:10, color:muted, letterSpacing:2, textTransform:"uppercase", fontFamily:"'Share Tech Mono'" };

/* ─── SHARED COMPONENTS ──────────────────────────────────────────────────────── */
function Badge({ label, color, small=false }) {
  return (
    <span style={{ background:color+"22", border:`1px solid ${color}44`, borderRadius:6, padding:small?"2px 7px":"3px 10px", fontSize:small?8:10, fontWeight:700, color, letterSpacing:1.5, whiteSpace:"nowrap" }}>
      {label}
    </span>
  );
}

function Bar({ val, color=acc, h=5 }) {
  return (
    <div style={{ background:"#0d1829", borderRadius:99, height:h, overflow:"hidden" }}>
      <div style={{ width:`${Math.min(100,val)}%`, height:"100%", background:color, borderRadius:99, transition:"width .8s ease", boxShadow:`0 0 6px ${color}66` }}/>
    </div>
  );
}

function useClock() {
  const [t, setT] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i); }, []);
  return t;
}

let _seq = 100;
const newId = () => `WO-${++_seq}`;

/* ─── iPHONE SHELL ───────────────────────────────────────────────────────────── */
function IPhone({ children, label }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
      {label && <div style={{ fontSize:9, ...mono, color:acc, letterSpacing:3 }}>{label}</div>}
      <div style={{ position:"relative", width:300, animation:"float 6s ease-in-out infinite" }}>
        <div style={{ width:300, height:640, background:"linear-gradient(160deg,#1a1a22,#080810)", borderRadius:44, border:"1.5px solid #252535", boxShadow:`0 0 0 1px #ffffff07 inset,0 30px 90px #000000dd,0 0 60px ${acc}18`, position:"relative", overflow:"hidden", display:"flex", flexDirection:"column" }}>
          <div style={{ position:"absolute", inset:0, borderRadius:44, background:`radial-gradient(ellipse at 50% 0%,${acc}14 0%,transparent 55%)`, pointerEvents:"none", zIndex:10 }}/>
          {/* Buttons */}
          <div style={{ position:"absolute", left:-2.5, top:100, width:2.5, height:28, background:"#252535", borderRadius:"3px 0 0 3px" }}/>
          <div style={{ position:"absolute", left:-2.5, top:140, width:2.5, height:46, background:"#252535", borderRadius:"3px 0 0 3px" }}/>
          <div style={{ position:"absolute", left:-2.5, top:198, width:2.5, height:46, background:"#252535", borderRadius:"3px 0 0 3px" }}/>
          <div style={{ position:"absolute", right:-2.5, top:138, width:2.5, height:66, background:"#252535", borderRadius:"0 3px 3px 0" }}/>
          {/* Dynamic Island */}
          <div style={{ position:"absolute", top:11, left:"50%", transform:"translateX(-50%)", width:100, height:27, background:"#000", borderRadius:16, zIndex:20 }}/>
          {/* Screen */}
          <div style={{ flex:1, margin:"0 1.5px 1.5px", borderRadius:"42px 42px 42px 42px", overflow:"hidden", background:bg, position:"relative", zIndex:5 }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── JOB BUILDER MODAL ──────────────────────────────────────────────────────── */
function JobBuilderModal({ onClose, onSave }) {
  const [step, setStep]         = useState(1);
  const [jobName, setJobName]   = useState("");
  const [client, setClient]     = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("medium");
  const [parts, setParts]       = useState([{ id:1, name:"", qty:1, note:"", operations:[] }]);
  const [partSeq, setPartSeq]   = useState(2);

  const addPart    = () => { setParts(p=>[...p,{id:partSeq,name:"",qty:1,note:"",operations:[]}]); setPartSeq(s=>s+1); };
  const removePart = id => setParts(p=>p.filter(pt=>pt.id!==id));
  const updPart    = (id,f,v) => setParts(p=>p.map(pt=>pt.id===id?{...pt,[f]:v}:pt));

  const addOp    = (pid,oid) => setParts(p=>p.map(pt=>pt.id!==pid?pt:pt.operations.find(o=>o.id===oid)?pt:{...pt,operations:[...pt.operations,{id:oid,estHours:"",assignedTo:null,status:"pending"}]}));
  const removeOp = (pid,oid) => setParts(p=>p.map(pt=>pt.id!==pid?pt:{...pt,operations:pt.operations.filter(o=>o.id!==oid)}));
  const updOp    = (pid,oid,f,v) => setParts(p=>p.map(pt=>pt.id!==pid?pt:{...pt,operations:pt.operations.map(o=>o.id!==oid?o:{...o,[f]:v})}));
  const moveOp   = (pid,oid,dir) => setParts(p=>p.map(pt=>{
    if(pt.id!==pid) return pt;
    const ops=[...pt.operations], idx=ops.findIndex(o=>o.id===oid), ni=idx+dir;
    if(ni<0||ni>=ops.length) return pt;
    [ops[idx],ops[ni]]=[ops[ni],ops[idx]];
    return {...pt,operations:ops};
  }));

  const totalH  = parts.reduce((a,pt)=>a+pt.operations.reduce((b,o)=>b+(parseFloat(o.estHours)||0),0),0);
  const canSave = jobName && parts.every(pt=>pt.name&&pt.operations.length>0&&pt.operations.every(o=>o.estHours));
  const PRIO    = [["low","Low","#475569"],["medium","Medium","#2563eb"],["high","High","#f97316"],["critical","Critical","#ef4444"]];

  const handleSave = () => {
    if(!canSave) return;
    onSave({ id:newId(), name:jobName, client, deadline, priority, parts, totalEstHours:totalH, status:"queued", createdAt:new Date().toISOString() });
    onClose();
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"#000000cc", display:"flex", alignItems:"center", justifyContent:"center", zIndex:999, padding:20 }}>
      <div style={{ background:bg2, border:`1px solid ${brd}`, borderRadius:20, width:"min(700px,100%)", maxHeight:"90vh", display:"flex", flexDirection:"column", overflow:"hidden", boxShadow:`0 40px 100px #000000cc,0 0 80px ${acc}18` }}>

        {/* Header */}
        <div style={{ padding:"22px 28px 18px", borderBottom:`1px solid ${brd2}`, display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
          <div>
            <div style={{ fontSize:18, fontWeight:800 }}>New Work Order</div>
            <div style={{ fontSize:11, color:muted, marginTop:3 }}>Define parts, operations and sequence</div>
          </div>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            {[["1","Job Info"],["2","Parts & Ops"]].map(([n,l])=>(
              <div key={n} onClick={()=>{if(n==="2"&&!jobName)return;setStep(parseInt(n));}} style={{ background:step===parseInt(n)?`${acc}22`:"transparent", border:`1px solid ${step===parseInt(n)?acc:brd}`, borderRadius:8, padding:"4px 12px", fontSize:11, color:step===parseInt(n)?acc:muted, fontWeight:700, cursor:"pointer" }}>{n} · {l}</div>
            ))}
            <button style={btnStyle("ghost",{padding:"6px 10px",marginLeft:4})} onClick={onClose}>✕</button>
          </div>
        </div>

        <div style={{ flex:1, overflowY:"auto", padding:"22px 28px" }}>

          {/* STEP 1 */}
          {step===1 && (
            <div style={{ animation:"fadeUp .3s ease", display:"flex", flexDirection:"column", gap:16 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <div>
                  <div style={lbl11}>Job Name *</div>
                  <input style={inputStyle({marginTop:6})} placeholder="e.g. Mold Plate Set V3" value={jobName} onChange={e=>setJobName(e.target.value)}/>
                </div>
                <div>
                  <div style={lbl11}>Client</div>
                  <input style={inputStyle({marginTop:6})} placeholder="e.g. AutoParts d.o.o." value={client} onChange={e=>setClient(e.target.value)}/>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <div>
                  <div style={lbl11}>Deadline</div>
                  <input type="date" style={inputStyle({marginTop:6})} value={deadline} onChange={e=>setDeadline(e.target.value)}/>
                </div>
                <div>
                  <div style={lbl11}>Priority</div>
                  <div style={{ display:"flex", gap:7, marginTop:6 }}>
                    {PRIO.map(([k,l,c])=>(
                      <div key={k} onClick={()=>setPriority(k)} style={{ flex:1, background:priority===k?c+"22":"transparent", border:`1px solid ${priority===k?c:brd}`, borderRadius:8, padding:"9px 4px", textAlign:"center", cursor:"pointer", transition:"all .15s" }}>
                        <div style={{ fontSize:11, fontWeight:700, color:priority===k?c:muted }}>{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <button style={btnStyle("primary",{alignSelf:"flex-end",padding:"11px 28px",marginTop:8})} onClick={()=>setStep(2)} disabled={!jobName}>
                Continue →
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {step===2 && (
            <div style={{ animation:"fadeUp .3s ease" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                <div style={{ fontSize:10, ...mono, color:acc, letterSpacing:3 }}>PARTS & OPERATION SEQUENCE</div>
                <button style={btnStyle("default",{fontSize:11,padding:"7px 14px"})} onClick={addPart}>+ Add Part</button>
              </div>

              <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                {parts.map((pt,pi)=>(
                  <div key={pt.id} style={{ background:bg3, border:`1px solid ${brd2}`, borderRadius:14, padding:18 }}>
                    {/* Part meta */}
                    <div style={{ display:"flex", gap:12, marginBottom:14, alignItems:"flex-end" }}>
                      <div style={{ flex:2 }}>
                        <div style={lbl11}>Part Name *</div>
                        <input style={inputStyle({marginTop:5})} placeholder={`Part ${pi+1}`} value={pt.name} onChange={e=>updPart(pt.id,"name",e.target.value)}/>
                      </div>
                      <div style={{ width:80 }}>
                        <div style={lbl11}>Qty</div>
                        <input type="number" min="1" style={inputStyle({marginTop:5})} value={pt.qty} onChange={e=>updPart(pt.id,"qty",parseInt(e.target.value)||1)}/>
                      </div>
                      <div style={{ flex:2 }}>
                        <div style={lbl11}>Note</div>
                        <input style={inputStyle({marginTop:5})} placeholder="e.g. Drawing REV-2" value={pt.note} onChange={e=>updPart(pt.id,"note",e.target.value)}/>
                      </div>
                      {parts.length>1 && <button style={btnStyle("danger",{padding:"9px 12px",flexShrink:0})} onClick={()=>removePart(pt.id)}>✕</button>}
                    </div>

                    {/* Op picker */}
                    <div style={{ marginBottom:12 }}>
                      <div style={lbl11}>Select Operations</div>
                      <div style={{ display:"flex", flexDirection:"column", gap:10, marginTop:8 }}>
                        {Object.entries(OP_GROUPS).map(([grp,ops])=>(
                          <div key={grp}>
                            <div style={{ fontSize:9, color:muted, letterSpacing:2, marginBottom:5 }}>{grp.toUpperCase()}</div>
                            <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                              {ops.map(op=>{
                                const has = pt.operations.find(o=>o.id===op.id);
                                return (
                                  <button key={op.id} onClick={()=>has?removeOp(pt.id,op.id):addOp(pt.id,op.id)} style={{ padding:"6px 12px", border:`1px solid ${has?op.color:brd}`, borderRadius:8, background:has?op.color+"22":"transparent", color:has?op.color:muted, fontSize:11, fontWeight:600, cursor:"pointer", transition:"all .15s", display:"flex", alignItems:"center", gap:5 }}>
                                    <span style={{fontSize:12}}>{op.icon}</span>{op.label}{has&&<span style={{fontSize:10,opacity:.7}}>✓</span>}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Op sequence */}
                    {pt.operations.length>0 && (
                      <div>
                        <div style={lbl11}>Sequence & Estimated Time</div>
                        <div style={{ display:"flex", flexDirection:"column", gap:6, marginTop:8 }}>
                          {pt.operations.map((op,oi)=>{
                            const m=getOp(op.id);
                            return (
                              <div key={op.id} style={{ background:bg, border:`1px solid ${m.color}33`, borderRadius:10, padding:"10px 14px", display:"flex", alignItems:"center", gap:10 }}>
                                <div style={{ display:"flex", flexDirection:"column", gap:1 }}>
                                  <button onClick={()=>moveOp(pt.id,op.id,-1)} disabled={oi===0} style={{ background:"none", border:"none", color:oi===0?brd:muted, cursor:oi===0?"default":"pointer", fontSize:11 }}>▲</button>
                                  <button onClick={()=>moveOp(pt.id,op.id,1)} disabled={oi===pt.operations.length-1} style={{ background:"none", border:"none", color:oi===pt.operations.length-1?brd:muted, cursor:oi===pt.operations.length-1?"default":"pointer", fontSize:11 }}>▼</button>
                                </div>
                                <div style={{ width:24, height:24, borderRadius:"50%", background:`${m.color}22`, border:`1px solid ${m.color}55`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, flexShrink:0 }}>{m.icon}</div>
                                <div style={{ fontWeight:700, fontSize:13, flex:1, color:m.color }}>{m.label}</div>
                                <div style={{ fontSize:9, color:muted, ...mono }}>OP-{String(oi+1).padStart(2,"0")}</div>
                                <input type="number" min="0.1" step="0.1" style={{ ...inputStyle({width:72,padding:"7px 10px",fontSize:12}), textAlign:"center" }} placeholder="hrs" value={op.estHours} onChange={e=>updOp(pt.id,op.id,"estHours",e.target.value)}/>
                                <span style={{ fontSize:11, color:muted }}>h</span>
                                <button onClick={()=>removeOp(pt.id,op.id)} style={{ background:"none", border:"none", color:muted, cursor:"pointer", fontSize:14 }}>✕</button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {totalH>0 && (
                <div style={{ background:bg3, border:`1px solid ${brd2}`, borderRadius:12, padding:"14px 18px", marginTop:16, display:"flex", justifyContent:"space-between" }}>
                  <div style={{ fontSize:12, color:muted }}>Total: <span style={{ color:txt, fontWeight:700 }}>{totalH.toFixed(1)}h</span> · {parts.reduce((a,p)=>a+p.operations.length,0)} operations · {parts.length} part(s)</div>
                  {deadline && <div style={{ fontSize:11, color:muted }}>Due: {deadline}</div>}
                </div>
              )}
            </div>
          )}
        </div>

        <div style={{ padding:"16px 28px", borderTop:`1px solid ${brd2}`, display:"flex", justifyContent:"space-between", flexShrink:0 }}>
          <button style={btnStyle("ghost")} onClick={onClose}>Cancel</button>
          {step===2 && <button style={btnStyle("primary",{opacity:canSave?1:.4,padding:"11px 28px"})} onClick={handleSave} disabled={!canSave}>{canSave?"✓  Create Work Order":"Fill all fields first"}</button>}
        </div>
      </div>
    </div>
  );
}

/* ─── OPERATOR PHONE ─────────────────────────────────────────────────────────── */
function OperatorApp({ operator, allJobs, onUpdateOp }) {
  const clock = useClock();
  const [tab, setTab] = useState("active");

  const myOps = [];
  allJobs.forEach(job=>{
    job.parts.forEach(part=>{
      part.operations.forEach((op,idx)=>{
        if(op.assignedTo===operator.id){
          const prevDone = part.operations.slice(0,idx).every(o=>o.status==="done");
          myOps.push({ job, part, op, opIdx:idx, canStart:prevDone&&op.status==="pending" });
        }
      });
    });
  });

  const active  = myOps.filter(x=>x.op.status==="active");
  const pending = myOps.filter(x=>x.op.status==="pending");
  const done    = myOps.filter(x=>x.op.status==="done");
  const timeStr = clock.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit"});

  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", fontFamily:"'Exo 2',sans-serif", background:bg, color:txt, overflow:"hidden", position:"relative" }}>
      <div style={{ position:"absolute", inset:0, backgroundImage:`linear-gradient(${acc}07 1px,transparent 1px),linear-gradient(90deg,${acc}07 1px,transparent 1px)`, backgroundSize:"26px 26px", pointerEvents:"none" }}/>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:"40%", background:`radial-gradient(ellipse at 50% -10%,${acc}18 0%,transparent 70%)`, pointerEvents:"none" }}/>

      {/* Header */}
      <div style={{ paddingTop:48, paddingLeft:16, paddingRight:16, paddingBottom:10, position:"relative", zIndex:5 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:9, ...mono, color:acc, letterSpacing:2 }}>NNMAX OPERATOR</div>
            <div style={{ fontSize:17, ...mono, color:txt, marginTop:2, letterSpacing:1 }}>{timeStr}</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ width:38, height:38, borderRadius:"50%", background:`linear-gradient(135deg,${acc},${acc2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:bg, boxShadow:`0 0 16px ${acc}55`, marginLeft:"auto" }}>{operator.avatar}</div>
            <div style={{ fontSize:9, color:muted, ...mono, marginTop:3 }}>{operator.name.split(" ")[0]}</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:6, marginTop:10 }}>
          {[{v:active.length,l:"Active",c:"#22d3ee"},{v:pending.length,l:"Pending",c:acc},{v:done.length,l:"Done",c:"#22d3ee88"}].map(s=>(
            <div key={s.l} style={{ flex:1, background:bg3, border:`1px solid ${s.c}18`, borderRadius:8, padding:"7px 5px", textAlign:"center" }}>
              <div style={{ fontSize:16, fontWeight:800, color:s.c, ...mono }}>{s.v}</div>
              <div style={{ fontSize:8, color:muted, marginTop:1 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", margin:"0 12px 10px", background:bg3, borderRadius:10, border:`1px solid ${brd}`, padding:3, position:"relative", zIndex:5 }}>
        {[["active","🔥 Active"],["pending","⏳ Pending"],["done","✅ Done"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ flex:1, padding:"7px 4px", border:"none", borderRadius:7, background:tab===k?`linear-gradient(135deg,#1d4ed8,#0e7490)`:"transparent", color:tab===k?"#fff":muted, fontFamily:"'Exo 2'", fontSize:10, fontWeight:tab===k?700:500, cursor:"pointer", transition:"all .2s" }}>{l}</button>
        ))}
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"0 12px 12px", position:"relative", zIndex:5 }}>
        {tab==="active" && (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {active.length===0 && <div style={{ textAlign:"center", color:muted, fontSize:12, padding:"30px 0" }}>No active operations</div>}
            {active.map(({job,part,op,opIdx})=>{
              const m=getOp(op.id);
              return (
                <div key={`${job.id}-${part.id}-${op.id}`} style={{ background:`linear-gradient(135deg,${bg3},${bg2})`, border:`1px solid ${m.color}33`, borderRadius:14, padding:14, position:"relative", overflow:"hidden" }}>
                  <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,${m.color},${acc2},${m.color})`, backgroundSize:"200%", animation:"shimmer 3s linear infinite" }}/>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                    <div>
                      <div style={{ fontSize:9, ...mono, color:m.color, letterSpacing:2 }}>{job.id} · OP-{String(opIdx+1).padStart(2,"0")}</div>
                      <div style={{ fontSize:14, fontWeight:700, marginTop:2 }}>{part.name}</div>
                      <div style={{ fontSize:10, color:muted }}>{m.icon} {m.label} · Qty {part.qty}</div>
                    </div>
                    <div style={{ background:`${m.color}18`, border:`1px solid ${m.color}33`, borderRadius:8, padding:"4px 8px", fontSize:9, fontWeight:700, color:m.color, animation:"glowPulse 2s ease-in-out infinite", height:"fit-content" }}>● RUNNING</div>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginBottom:10 }}>
                    {[["JOB",job.name.slice(0,16)],["EST. TIME",`${op.estHours}h`]].map(([k,v])=>(
                      <div key={k} style={{ background:bg, borderRadius:8, padding:"7px 10px" }}>
                        <div style={{ fontSize:8, color:muted, letterSpacing:1 }}>{k}</div>
                        <div style={{ fontSize:11, fontWeight:700, marginTop:2, ...mono }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <button style={btnStyle("success",{width:"100%",padding:"11px",fontSize:12})} onClick={()=>onUpdateOp(job.id,part.id,op.id,"done")}>✓  Mark Complete</button>
                </div>
              );
            })}
          </div>
        )}

        {tab==="pending" && (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {pending.length===0 && <div style={{ textAlign:"center", color:muted, fontSize:12, padding:"30px 0" }}>No pending operations</div>}
            {pending.map(({job,part,op,opIdx,canStart})=>{
              const m=getOp(op.id);
              return (
                <div key={`${job.id}-${part.id}-${op.id}`} style={{ background:bg3, border:`1px solid ${canStart?m.color+"44":brd2}`, borderRadius:12, padding:13 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:7 }}>
                    <div>
                      <div style={{ fontSize:9, ...mono, color:canStart?m.color:muted, letterSpacing:2 }}>{job.id} · OP-{String(opIdx+1).padStart(2,"0")}</div>
                      <div style={{ fontSize:13, fontWeight:700, marginTop:2 }}>{part.name}</div>
                      <div style={{ fontSize:10, color:muted }}>{m.icon} {m.label}</div>
                    </div>
                    <Badge label={canStart?"READY":"WAITING"} color={canStart?"#22d3ee":muted}/>
                  </div>
                  {!canStart && <div style={{ fontSize:10, color:muted, marginBottom:7 }}>⏳ Previous operation must complete first</div>}
                  <button style={btnStyle(canStart?"primary":"ghost",{width:"100%",padding:"9px",fontSize:11,opacity:canStart?1:.5})} onClick={()=>canStart&&onUpdateOp(job.id,part.id,op.id,"active")} disabled={!canStart}>
                    {canStart?"▶  Start Operation":"Locked"}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {tab==="done" && (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {done.length===0 && <div style={{ textAlign:"center", color:muted, fontSize:12, padding:"30px 0" }}>Nothing completed yet</div>}
            {done.map(({job,part,op,opIdx})=>{
              const m=getOp(op.id);
              return (
                <div key={`${job.id}-${part.id}-${op.id}`} style={{ background:bg3, border:"1px solid #22d3ee22", borderRadius:12, padding:13, opacity:.7 }}>
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <div>
                      <div style={{ fontSize:9, ...mono, color:muted, letterSpacing:2 }}>{job.id} · OP-{String(opIdx+1).padStart(2,"0")}</div>
                      <div style={{ fontSize:13, fontWeight:700, marginTop:2 }}>{part.name}</div>
                      <div style={{ fontSize:10, color:muted }}>{m.icon} {m.label}</div>
                    </div>
                    <Badge label="DONE ✓" color="#22d3ee"/>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div style={{ background:"#060d1a", borderTop:`1px solid ${brd}`, padding:"9px 20px 22px", display:"flex", justifyContent:"space-around", position:"relative", zIndex:5 }}>
        {[["🏭","Machine"],["📋","Orders"],["🔔","Alerts"],["👤","Profile"]].map(([ic,lb])=>(
          <button key={lb} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
            <span style={{fontSize:17}}>{ic}</span>
            <span style={{fontSize:8,color:muted,fontFamily:"'Exo 2'",letterSpacing:.5}}>{lb}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── MANAGER PHONE ──────────────────────────────────────────────────────────── */
function ManagerApp({ jobs, onAssign, operators }) {
  const clock = useClock();
  const [tab, setTab]                 = useState("jobs");
  const [expandedJob, setExpandedJob] = useState(null);
  const [expandedPart, setExpandedPart] = useState(null);
  const [assignTarget, setAssignTarget] = useState(null);

  const timeStr   = clock.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit"});
  const activeOps = operators.filter(o=>o.status==="busy").length;
  const unassignedCount = jobs.reduce((a,j)=>a+j.parts.reduce((b,p)=>b+p.operations.filter(o=>!o.assignedTo&&o.status!=="done").length,0),0);

  const getOpStatus = op => {
    if(op.status==="done")    return { label:"DONE",       color:"#22d3ee" };
    if(op.status==="active")  return { label:"RUNNING",    color:"#22d3ee" };
    if(!op.assignedTo)        return { label:"UNASSIGNED", color:"#ef4444" };
    return                           { label:"ASSIGNED",   color:"#f97316" };
  };

  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", fontFamily:"'Exo 2',sans-serif", background:bg, color:txt, overflow:"hidden", position:"relative" }}>
      <div style={{ position:"absolute", inset:0, backgroundImage:`linear-gradient(${acc}07 1px,transparent 1px),linear-gradient(90deg,${acc}07 1px,transparent 1px)`, backgroundSize:"26px 26px", pointerEvents:"none" }}/>
      <div style={{ position:"absolute", top:0, right:0, width:"60%", height:"40%", background:`radial-gradient(ellipse at 100% -10%,${acc}18 0%,transparent 70%)`, pointerEvents:"none" }}/>

      {/* Header */}
      <div style={{ paddingTop:48, paddingLeft:16, paddingRight:16, paddingBottom:10, position:"relative", zIndex:5 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontFamily:"'Rajdhani'", fontSize:18, fontWeight:700, letterSpacing:3 }}>NN<span style={{color:acc}}>MAX</span></div>
            <div style={{ fontSize:9, ...mono, color:muted, letterSpacing:2 }}>MANAGER · DISPATCH</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:13, ...mono, color:acc, letterSpacing:1 }}>{timeStr}</div>
            <div style={{ display:"flex", alignItems:"center", gap:4, justifyContent:"flex-end", marginTop:3 }}>
              <div style={{ width:5, height:5, borderRadius:"50%", background:"#22d3ee", animation:"blink 1.5s infinite" }}/>
              <div style={{ fontSize:8, color:"#22d3ee", ...mono }}>{activeOps} ACTIVE</div>
            </div>
          </div>
        </div>
        <div style={{ display:"flex", gap:6, marginTop:10 }}>
          {[{v:jobs.length,l:"Jobs",c:acc},{v:unassignedCount,l:"Unassigned",c:"#ef4444"},{v:activeOps,l:"Running",c:"#22d3ee"}].map(s=>(
            <div key={s.l} style={{ flex:1, background:bg3, border:`1px solid ${s.c}18`, borderRadius:8, padding:"7px 5px", textAlign:"center" }}>
              <div style={{ fontSize:16, fontWeight:800, color:s.c, ...mono }}>{s.v}</div>
              <div style={{ fontSize:8, color:muted, marginTop:1 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", margin:"0 12px 10px", background:bg3, borderRadius:10, border:`1px solid ${brd}`, padding:3, position:"relative", zIndex:5 }}>
        {[["jobs","📋 Work Orders"],["ops","👷 Operators"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ flex:1, padding:"7px 4px", border:"none", borderRadius:7, background:tab===k?`linear-gradient(135deg,#1d4ed8,#0e7490)`:"transparent", color:tab===k?"#fff":muted, fontFamily:"'Exo 2'", fontSize:10, fontWeight:tab===k?700:500, cursor:"pointer", transition:"all .2s" }}>{l}</button>
        ))}
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"0 12px 12px", position:"relative", zIndex:5 }}>

        {tab==="jobs" && (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {jobs.length===0 && <div style={{ textAlign:"center", color:muted, fontSize:12, padding:"40px 0" }}>No work orders yet.{"\n"}Create one from the top bar.</div>}
            {jobs.map(job=>{
              const totalOps = job.parts.reduce((a,p)=>a+p.operations.length,0);
              const doneOps  = job.parts.reduce((a,p)=>a+p.operations.filter(o=>o.status==="done").length,0);
              const unassigned = job.parts.reduce((a,p)=>a+p.operations.filter(o=>!o.assignedTo&&o.status!=="done").length,0);
              const pct = totalOps>0?Math.round(doneOps/totalOps*100):0;
              const exp = expandedJob===job.id;
              return (
                <div key={job.id} style={{ background:bg3, border:`1px solid ${brd2}`, borderRadius:12 }}>
                  <div onClick={()=>setExpandedJob(exp?null:job.id)} style={{ padding:"12px 14px", cursor:"pointer" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:7 }}>
                      <div>
                        <div style={{ fontSize:9, ...mono, color:acc, letterSpacing:2 }}>{job.id}</div>
                        <div style={{ fontSize:13, fontWeight:700, marginTop:2 }}>{job.name}</div>
                        {job.client && <div style={{ fontSize:10, color:muted }}>{job.client}</div>}
                      </div>
                      <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4 }}>
                        {unassigned>0 && <Badge label={`${unassigned} unassigned`} color="#ef4444" small/>}
                        <span style={{ fontSize:10, color:muted }}>{exp?"▲":"▼"}</span>
                      </div>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div style={{ flex:1 }}><Bar val={pct} color={pct===100?"#22d3ee":acc} h={4}/></div>
                      <span style={{ fontSize:10, fontWeight:700, color:pct===100?"#22d3ee":txt, ...mono }}>{pct}%</span>
                    </div>
                  </div>

                  {exp && (
                    <div style={{ borderTop:`1px solid ${brd2}`, padding:"10px 14px" }}>
                      {job.parts.map(part=>{
                        const pExp = expandedPart===`${job.id}-${part.id}`;
                        return (
                          <div key={part.id} style={{ marginBottom:8 }}>
                            <div onClick={()=>setExpandedPart(pExp?null:`${job.id}-${part.id}`)} style={{ display:"flex", justifyContent:"space-between", padding:"7px 10px", background:bg, borderRadius:9, cursor:"pointer", marginBottom:pExp?6:0 }}>
                              <div>
                                <div style={{ fontSize:11, fontWeight:700 }}>{part.name}</div>
                                <div style={{ fontSize:9, color:muted }}>Qty {part.qty} · {part.operations.length} ops</div>
                              </div>
                              <span style={{ fontSize:10, color:muted }}>{pExp?"▲":"▼"}</span>
                            </div>
                            {pExp && (
                              <div style={{ display:"flex", flexDirection:"column", gap:5, paddingLeft:4 }}>
                                {part.operations.map((op,oi)=>{
                                  const m   = getOp(op.id)||{};
                                  const st  = getOpStatus(op);
                                  const ass = op.assignedTo ? operators.find(o=>o.id===op.assignedTo) : null;
                                  return (
                                    <div key={op.id} style={{ background:bg, border:`1px solid ${m.color||brd}22`, borderRadius:8, padding:"9px 11px" }}>
                                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:ass?5:0 }}>
                                        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                                          <span style={{fontSize:11}}>{m.icon}</span>
                                          <div>
                                            <div style={{ fontSize:11, fontWeight:700 }}>{m.label}</div>
                                            <div style={{ fontSize:9, color:muted }}>OP-{String(oi+1).padStart(2,"0")} · {op.estHours}h</div>
                                          </div>
                                        </div>
                                        <Badge label={st.label} color={st.color} small/>
                                      </div>
                                      {ass && (
                                        <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:5, paddingTop:5, borderTop:`1px solid ${brd2}` }}>
                                          <div style={{ width:22, height:22, borderRadius:"50%", background:`linear-gradient(135deg,${m.color||acc},${acc2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:800, color:bg }}>{ass.avatar}</div>
                                          <span style={{ fontSize:10, color:muted }}>{ass.name}</span>
                                        </div>
                                      )}
                                      {op.status!=="done" && (
                                        <button style={btnStyle(ass?"ghost":"primary",{width:"100%",padding:"7px",fontSize:10,marginTop:6})} onClick={()=>setAssignTarget({jobId:job.id,partId:part.id,opId:op.id})}>
                                          {ass?"↺ Reassign":"+ Assign Operator"}
                                        </button>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab==="ops" && (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {operators.map(op=>{
              const active=[];
              jobs.forEach(job=>job.parts.forEach(part=>part.operations.forEach(o=>{ if(o.assignedTo===op.id&&o.status==="active") active.push({job,part,o}); })));
              return (
                <div key={op.id} style={{ background:bg3, border:`1px solid ${brd2}`, borderRadius:11, padding:"12px 14px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:active.length?8:0 }}>
                    <div style={{ width:36, height:36, borderRadius:"50%", background:active.length?`linear-gradient(135deg,${acc},${acc2})`:"#1e293b", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, color:active.length?bg:muted, flexShrink:0 }}>{op.avatar}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12, fontWeight:700 }}>{op.name}</div>
                      <div style={{ fontSize:9, color:muted }}>{op.roles.map(r=>getOp(r)?.label).filter(Boolean).join(" · ")}</div>
                    </div>
                    <Badge label={active.length?"BUSY":"FREE"} color={active.length?"#f97316":"#22d3ee"} small/>
                  </div>
                  {active.map(({job,part,o})=>{
                    const m=getOp(o.id)||{};
                    return (
                      <div key={`${job.id}-${o.id}`} style={{ background:bg, borderRadius:8, padding:"7px 10px", fontSize:10, display:"flex", alignItems:"center", gap:6 }}>
                        <span>{m.icon}</span>
                        <span style={{color:muted}}>{job.id}</span>
                        <span>·</span>
                        <span style={{fontWeight:600}}>{part.name}</span>
                        <span style={{marginLeft:"auto",color:m.color,fontWeight:700,fontSize:9}}>● {m.label}</span>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom nav */}
      <div style={{ background:"#060d1a", borderTop:`1px solid ${brd}`, padding:"9px 20px 22px", display:"flex", justifyContent:"space-around", position:"relative", zIndex:5 }}>
        {[["🏠","Home"],["📋","Orders"],["📊","Reports"],["⚙️","Settings"]].map(([ic,lb])=>(
          <button key={lb} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
            <span style={{fontSize:17}}>{ic}</span>
            <span style={{fontSize:8,color:muted,fontFamily:"'Exo 2'",letterSpacing:.5}}>{lb}</span>
          </button>
        ))}
      </div>

      {/* Assign bottom sheet */}
      {assignTarget && (
        <div style={{ position:"absolute", inset:0, background:"#000000cc", display:"flex", alignItems:"flex-end", zIndex:50 }}>
          <div style={{ background:bg2, border:`1px solid ${brd}`, borderRadius:"18px 18px 0 0", width:"100%", maxHeight:"75%", display:"flex", flexDirection:"column" }}>
            <div style={{ padding:"16px 18px 12px", borderBottom:`1px solid ${brd2}`, display:"flex", justifyContent:"space-between" }}>
              <div style={{ fontSize:14, fontWeight:800 }}>Assign Operator</div>
              <button style={{ background:"none", border:"none", color:muted, cursor:"pointer", fontSize:16 }} onClick={()=>setAssignTarget(null)}>✕</button>
            </div>
            <div style={{ overflowY:"auto", padding:14, display:"flex", flexDirection:"column", gap:8 }}>
              {(()=>{
                const targetOp = jobs.flatMap(j=>j.parts.flatMap(p=>p.operations.map(o=>({...o,jobId:j.id,partId:p.id})))).find(o=>o.jobId===assignTarget.jobId&&o.partId===assignTarget.partId&&o.id===assignTarget.opId);
                const m = targetOp?getOp(targetOp.id):{color:acc};
                const avail = operators.filter(o=>targetOp&&o.roles.includes(targetOp.id));
                if(avail.length===0) return <div style={{color:muted,fontSize:12,textAlign:"center",padding:20}}>No operators with this skill</div>;
                return avail.map(o=>(
                  <div key={o.id} onClick={()=>{ onAssign(assignTarget.jobId,assignTarget.partId,assignTarget.opId,o.id); setAssignTarget(null); }} style={{ background:bg3, border:`1px solid ${brd2}`, borderRadius:10, padding:"11px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:34, height:34, borderRadius:"50%", background:`linear-gradient(135deg,${m.color||acc},${acc2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, color:bg }}>{o.avatar}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12, fontWeight:700 }}>{o.name}</div>
                      <div style={{ fontSize:9, color:muted }}>{o.roles.map(r=>getOp(r)?.label).filter(Boolean).join(" · ")}</div>
                    </div>
                    <Badge label={o.status==="busy"?"BUSY":"FREE"} color={o.status==="busy"?"#f97316":"#22d3ee"} small/>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── ROOT ───────────────────────────────────────────────────────────────────── */
export default function App() {
  const [jobs,        setJobs]        = useState([]);
  const [showBuilder, setShowBuilder] = useState(false);
  const [operators,   setOperators]   = useState(OPERATORS);
  const [view,        setView]        = useState("split");
  const [activeOp,    setActiveOp]    = useState(OPERATORS[0]);

  const saveJob = job => setJobs(prev=>[...prev, job]);

  const handleAssign = (jobId, partId, opId, operatorId) => {
    setJobs(prev=>prev.map(j=>j.id!==jobId?j:{
      ...j, parts:j.parts.map(p=>p.id!==partId?p:{
        ...p, operations:p.operations.map(o=>o.id!==opId?o:{...o,assignedTo:operatorId})
      })
    }));
    setOperators(prev=>prev.map(o=>o.id===operatorId?{...o,status:"busy"}:o));
  };

  const handleUpdateOp = (jobId, partId, opId, newStatus) => {
    setJobs(prev=>prev.map(j=>j.id!==jobId?j:{
      ...j, parts:j.parts.map(p=>p.id!==partId?p:{
        ...p, operations:p.operations.map(o=>o.id!==opId?o:{...o,status:newStatus})
      })
    }));
  };

  const totalUnassigned = jobs.reduce((a,j)=>a+j.parts.reduce((b,p)=>b+p.operations.filter(o=>!o.assignedTo&&o.status!=="done").length,0),0);
  const VIEWS = [["split","Both Phones"],["manager","📱 Manager"],["operator","📱 Operator"]];

  return (
    <>
      <FontLink/><GlobalStyles/>
      <div style={{ minHeight:"100vh", background:bg, fontFamily:"'Exo 2',sans-serif", display:"flex", flexDirection:"column", alignItems:"center" }}>
        <div style={{ position:"fixed", inset:0, backgroundImage:`linear-gradient(${acc}04 1px,transparent 1px),linear-gradient(90deg,${acc}04 1px,transparent 1px)`, backgroundSize:"56px 56px", pointerEvents:"none" }}/>
        <div style={{ position:"fixed", top:0, left:0, right:0, height:"50%", background:`radial-gradient(ellipse at 50% -10%,${acc}0e 0%,transparent 60%)`, pointerEvents:"none" }}/>

        {/* Top bar */}
        <div style={{ width:"100%", padding:"22px 32px 16px", display:"flex", justifyContent:"space-between", alignItems:"center", position:"relative", zIndex:5, borderBottom:`1px solid ${brd2}` }}>
          <div>
            <div style={{ fontFamily:"'Rajdhani'", fontSize:28, fontWeight:700, letterSpacing:4, color:txt, lineHeight:1 }}>NN<span style={{color:acc}}>MAX</span></div>
            <div style={{ fontSize:9, ...mono, color:muted, letterSpacing:3, marginTop:2 }}>MANUFACTURING CONTROL · v6.6</div>
          </div>
          <div style={{ display:"flex", gap:10, alignItems:"center" }}>
            {totalUnassigned>0 && (
              <div style={{ background:"#ef444418", border:"1px solid #ef444433", borderRadius:9, padding:"6px 14px", fontSize:11, color:"#ef4444", fontWeight:700, display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:6, height:6, borderRadius:"50%", background:"#ef4444", animation:"blink 1s infinite" }}/>{totalUnassigned} ops unassigned
              </div>
            )}
            <button style={btnStyle("primary",{fontSize:12,padding:"10px 20px"})} onClick={()=>setShowBuilder(true)}>+ New Work Order</button>
          </div>
        </div>

        {/* Controls */}
        <div style={{ width:"100%", padding:"14px 32px 10px", display:"flex", justifyContent:"space-between", alignItems:"center", position:"relative", zIndex:5 }}>
          <div style={{ display:"inline-flex", background:bg3, border:`1px solid ${brd}`, borderRadius:11, padding:3, gap:3 }}>
            {VIEWS.map(([k,l])=>(
              <button key={k} onClick={()=>setView(k)} style={{ padding:"7px 14px", border:"none", borderRadius:8, background:view===k?`linear-gradient(135deg,#1d4ed8,#0e7490)`:"transparent", color:view===k?"#fff":muted, fontFamily:"'Exo 2'", fontSize:10, fontWeight:view===k?700:500, cursor:"pointer", transition:"all .2s" }}>{l}</button>
            ))}
          </div>
          {(view==="split"||view==="operator") && (
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ fontSize:10, color:muted }}>Operator view:</div>
              <div style={{ display:"flex", gap:5 }}>
                {OPERATORS.slice(0,8).map(op=>(
                  <div key={op.id} onClick={()=>setActiveOp(op)} title={op.name} style={{ width:30, height:30, borderRadius:"50%", background:activeOp.id===op.id?`linear-gradient(135deg,${acc},${acc2})`:"#1e293b", display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:800, color:activeOp.id===op.id?bg:muted, cursor:"pointer", border:`1px solid ${activeOp.id===op.id?acc:brd2}`, transition:"all .15s" }}>{op.avatar}</div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Phones */}
        <div style={{ display:"flex", gap:36, justifyContent:"center", flexWrap:"wrap", padding:"10px 32px 40px", position:"relative", zIndex:5, alignItems:"flex-start" }}>
          {(view==="split"||view==="manager") && (
            <IPhone label="MANAGER · DISPATCH">
              <ManagerApp jobs={jobs} onAssign={handleAssign} operators={operators}/>
            </IPhone>
          )}
          {(view==="split"||view==="operator") && (
            <IPhone label={`OPERATOR · ${activeOp.name.toUpperCase()}`}>
              <OperatorApp operator={activeOp} allJobs={jobs} onUpdateOp={handleUpdateOp}/>
            </IPhone>
          )}
        </div>

        {jobs.length===0 && (
          <div style={{ position:"relative", zIndex:5, textAlign:"center", color:muted, fontSize:13, paddingBottom:40 }}>
            Press <span style={{color:acc,fontWeight:700}}>+ New Work Order</span> to get started
          </div>
        )}
      </div>

      {showBuilder && <JobBuilderModal onClose={()=>setShowBuilder(false)} onSave={saveJob}/>}
    </>
  );
}
