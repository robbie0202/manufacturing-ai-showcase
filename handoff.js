"use strict";
// The same rule engine runs in the browser and the zero-dependency tests.
(function(root){
const rows=Object.freeze([
 {id:"DEMO-101",asset:"Carton sealer",condition:"ready",observation:"The replacement tape guide is staged at the line.",owner:"Night mechanical lead",next:"Confirm the guide matches the pending work order before scheduling the change."},
 {id:"DEMO-102",asset:"Label printer",condition:"missing",observation:"A sample with a faded label is attached to the fictional work order.",owner:null,next:"The shift lead needs to name an owner for the print-quality check."},
 {id:"DEMO-103",asset:"Transfer table",condition:"hold",observation:"An operational hold remains active. No release is recorded.",owner:"Area lead",next:"Keep the hold visible and refer status questions to the area lead."}
].map(r=>Object.freeze(r)));
const states=Object.freeze({ready:"Assigned",missing:"Owner missing",hold:"Hold active"});
function session(clock=()=>new Date().toISOString()){
 let events=[];
 function item(id){const r=rows.find(x=>x.id===id);if(!r)throw Error("Unknown work order.");return r}
 function canAccept(id){const r=item(id);return !!r.owner && r.condition==="ready"}
 function record(id,kind){const r=item(id);if(kind!=="receipt"&&kind!=="accepted")throw Error("Unsupported readback.");if(kind==="accepted"&&!canAccept(id))throw Error("Receipt only for this work order.");if(events.some(e=>e.id===id&&e.kind===kind))throw Error("That readback is already recorded.");if(kind==="receipt"&&events.some(e=>e.id===id&&e.kind==="accepted"))throw Error("Next step already accepted.");const who=kind==="accepted"?r.owner:"Incoming shift (demo)";const event=Object.freeze({id,kind,who,at:clock()});events.push(event);return event}
 function latest(id){return events.filter(e=>e.id===id).at(-1)||null}
 function wording(kind){return kind==="accepted"?"Accepted next step":"Receipt only"}
 function brief(){return ["DAY → NIGHT | FICTIONAL SHIFT HANDOFF",...rows.map(r=>[r.id+" | "+r.asset+" | "+states[r.condition],"Observed: "+r.observation,"Next: "+r.next,"Owner: "+(r.owner||"UNASSIGNED"),"Readback: "+(latest(r.id)?wording(latest(r.id).kind):"Not recorded")].join("\n"))].join("\n\n")}
 function prompt(){return "Draft a short handoff from the fictional work orders below. Keep every ID, owner, hold and readback exactly as recorded. Do not assign missing owners, release holds, invent completions, or turn receipt into acceptance. Include a next step per ID. A human must compare your draft to the source.\n\n"+brief()}
 return {item,canAccept,record,latest,brief,prompt,wording,events:()=>events.slice()};
}
const api={rows,states,session};if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.ShiftLedger=api;
})(globalThis);
