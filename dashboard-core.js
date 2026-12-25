(function(root){
 "use strict";
 const DAY=86400000, holidayTypes=new Set(["founding","fitr","eid","adha","national"]);
 const riyadh=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Riyadh",calendar:"gregory",year:"numeric",month:"2-digit",day:"2-digit"});
 function todayKey(now=new Date()){const p=Object.fromEntries(riyadh.formatToParts(now).map(x=>[x.type,x.value]));return p.year+"-"+p.month+"-"+p.day}
 function nextHoliday(events,today){
  const eligible=events.filter(e=>holidayTypes.has(e.type)&&e.endExclusive>today).sort((a,b)=>a.start.localeCompare(b.start));
  const event=eligible[0];if(!event)return null;
  return {event,days:Math.max(0,Math.round((Date.parse(event.start+"T00:00:00Z")-Date.parse(today+"T00:00:00Z"))/DAY)),ongoing:event.start<=today};
 }
 function appleMobile(ua="",platform="",touch=0){return /iPad|iPhone|iPod/i.test(ua)||(platform==="MacIntel"&&touch>1)}
 function installLinks(origin){const page=new URL(".",origin);const fallback=page.href;page.searchParams.set("install","1");return {fallback,safari:page.protocol==="https:"?"x-safari-"+page.href:null}}
 root.BAE_DASHBOARD=Object.freeze({todayKey,nextHoliday,appleMobile,installLinks});
})(globalThis);
