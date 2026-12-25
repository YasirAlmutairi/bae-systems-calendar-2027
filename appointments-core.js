"use strict";
(function(root){
 const STORAGE_KEY="bae-personal-appointments-2027-v1", MAX_ITEMS=500;
 function validDate(s){if(!/^2027-\d{2}-\d{2}$/.test(String(s)))return false;const d=new Date(s+"T12:00:00Z");return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===s}
 function validTime(s){return typeof s==="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s)}
 function makeAppointment(input,id){
  const date=String(input.date||""),title=String(input.title||"").trim(),remark=String(input.remark||"").trim(),allDay=Boolean(input.allDay),start=allDay?"":String(input.start||""),end=allDay?"":String(input.end||"");
  if(!validDate(date))throw new Error("invalidDate");
  if(!title||title.length>120)throw new Error("invalidTitle");
  if(remark.length>1000)throw new Error("invalidRemark");
  if(!allDay&&(!validTime(start)||!validTime(end)||start>=end))throw new Error("invalidTime");
  if(!id||typeof id!=="string"||!/^[A-Za-z0-9-]{1,100}$/.test(id))throw new Error("invalidId");
  return {id,date,title,remark,allDay,start,end};
 }
 function load(storage){try{let raw=JSON.parse(storage.getItem(STORAGE_KEY)||"[]");if(!Array.isArray(raw))return [];const result=[],ids=new Set();for(const e of raw.slice(0,MAX_ITEMS)){try{const v=makeAppointment(e,e.id);if(!ids.has(v.id)){ids.add(v.id);result.push(v)}}catch{}}return result}catch{return []}}
 function store(storage,items){if(items.length>MAX_ITEMS)throw new Error("tooMany");storage.setItem(STORAGE_KEY,JSON.stringify(items))}
 function sorted(items){return [...items].sort((a,b)=>a.date.localeCompare(b.date)||(a.allDay===b.allDay?(a.start.localeCompare(b.start)||a.id.localeCompare(b.id)):a.allDay?-1:1))}
 function forDate(items,date){return sorted(items.filter(a=>a.date===date))}
 function escapeICS(s){return String(s).replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,")}
 function basicDate(s){return s.replace(/-/g,"")}
 function utcStamp(d){return d.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z")}
 function fold(text){const enc=new TextEncoder();let line="",length=0,out=[];for(const character of text){const bytes=enc.encode(character).length;if(length+bytes>75){out.push(line);line=" ";length=1}line+=character;length+=bytes}out.push(line);return out.join("\r\n")}
 function toICS(input,now=new Date()){
  const a=makeAppointment(input,input.id);
  let times;
  if(a.allDay){const next=new Date(a.date+"T12:00:00Z");next.setUTCDate(next.getUTCDate()+1);times=["DTSTART;VALUE=DATE:"+basicDate(a.date),"DTEND;VALUE=DATE:"+basicDate(next.toISOString().slice(0,10))]}
  else times=["DTSTART:"+utcStamp(new Date(a.date+"T"+a.start+":00+03:00")),"DTEND:"+utcStamp(new Date(a.date+"T"+a.end+":00+03:00"))];
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Personal Calendar//Private appointment//EN","CALSCALE:GREGORIAN","METHOD:PUBLISH","BEGIN:VEVENT","UID:"+a.id+"@personal.calendar.local","DTSTAMP:"+utcStamp(now),...times,"SUMMARY:"+escapeICS(a.title),"CLASS:PRIVATE",...(a.remark?["DESCRIPTION:"+escapeICS(a.remark)]:[]),"END:VEVENT","END:VCALENDAR"].map(fold).join("\r\n")+"\r\n";
 }
 root.BAE_APPOINTMENTS=Object.freeze({STORAGE_KEY,MAX_ITEMS,validDate,validTime,makeAppointment,load,store,sorted,forDate,toICS});
})(globalThis);
