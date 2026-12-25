"use strict";
const DATA=window.BAE_CALENDAR_DATA;
const YEAR=DATA.year, MONTHS=12;
const $=id=>document.getElementById(id);
const preferredLang=()=>{try{return localStorage.getItem("bae-calendar-language")||(navigator.language.toLowerCase().startsWith("ar")?"ar":"en")}catch{return "en"}};
const state={lang:preferredLang()==="ar"?"ar":"en",view:matchMedia("(max-width: 680px)").matches?"month":"year",month:Math.min(11,Math.max(0,new Date().getFullYear()===YEAR?new Date().getMonth():0)),hijri:true,highlight:true};
const copy={
 en:{manualTitle:"Calendar app didn’t open?",manualSteps:"On iPhone: open Calendar → Calendars → Add Calendar → Add Subscription Calendar. Copy and paste the secure link, then tap Find and Done.",manualFirstEvent:"The first highlighted event is on 10 January 2027. After subscribing, make sure the new calendar is selected.",subscriptionRequested:"If Calendar opens, confirm the subscription there. If it doesn’t, use the secure link below.",creatorCredit:"Website design & development © 2027 Yasir Almutairi",addCalendar:"Add to calendar",connectTitle:"Add 2027 to your calendar?",connectDescription:"Subscribe to key occasions and holiday periods in your device’s calendar, with updates when your calendar app refreshes.",connectNote:"Apple Calendar and compatible apps will ask you to confirm the subscription. No access to your existing events is needed.",connectAccept:"Yes, subscribe",connectLater:"Not now",copyCalendar:"Copy subscription link",downloadCalendar:"Download .ics file",linkCopied:"Subscription link copied. Paste it into your calendar’s Add by URL option.",copyFailed:"Copy the calendar URL manually:",connectFootnote:"Google Calendar: add the copied URL under Other calendars → From URL on a computer. A downloaded .ics file is a one-time import. Provisional dates are marked tentative.",heroTitle:"Saudi Arabia Calendar",jumpMonth:"Jump to month",region:"Saudi Arabia",print:"Print calendar",title:"Calendar",hijriRange:"1448–1449 AH",gregHijri:"Gregorian & Hijri",friSat:"Friday–Saturday weekend",rsaf:"Royal Saudi Air Force",calendarTitle:"Calendar overview",selectDate:"Select any date to view details.",yearView:"Full year",monthView:"Month",showHijri:"Show Hijri dates",showHolidays:"Highlight holidays",important:"Key dates",importantSub:"National and Islamic occasions in 2027.",disclaimer:"Design concept based on the supplied calendar. Hijri dates follow the Umm al-Qura calendar; religious, school and company holiday highlights require official confirmation.",footer:"2027 calendar • Design concept",dateDetails:"Date details",done:"Done",weekend:"Weekend (Fri–Sat)",founding:"Founding Day",ramadan:"Ramadan",fitr:"Eid Al-Fitr",adha:"Eid Al-Adha",eid:"Eid holidays",school:"School holidays",national:"Saudi National Day",day:"Regular day",ramadanStart:"Start of Ramadan"},
 ar:{manualTitle:"ما فتح تطبيق التقويم؟",manualSteps:"على الآيفون: افتح التقويم ← التقويمات ← إضافة تقويم ← إضافة تقويم اشتراك. انسخ الرابط الآمن والصقه ثم اضغط بحث وتم.",manualFirstEvent:"أول مناسبة مميزة بتاريخ 10 يناير 2027. بعد الاشتراك تأكد أن التقويم الجديد محدد في قائمة التقويمات.",subscriptionRequested:"إذا فتح تطبيق التقويم، أكد الاشتراك من داخله. إذا لم يفتح، استخدم الرابط الآمن أدناه.",creatorCredit:"تصميم وتطوير الموقع © 2027 ياسر المطيري",addCalendar:"إضافة إلى التقويم",connectTitle:"هل ترغب بإضافة تقويم ٢٠٢٧؟",connectDescription:"اشترك في المناسبات والإجازات على تقويم جهازك، لتظهر التحديثات عند تجديد تطبيق التقويم.",connectNote:"سيطلب تقويم Apple والتطبيقات المتوافقة تأكيد الاشتراك. لا يحتاج الموقع للوصول إلى مواعيدك الشخصية.",connectAccept:"موافق، اشترك بالتقويم",connectLater:"ليس الآن",copyCalendar:"نسخ رابط الاشتراك",downloadCalendar:"تنزيل ملف التقويم",linkCopied:"تم نسخ رابط الاشتراك. ألصقه في خيار الإضافة بواسطة عنوان URL في تقويمك.",copyFailed:"انسخ رابط التقويم يدويًا:",connectFootnote:"تقويم Google: أضف الرابط المنسوخ من التقاويم الأخرى ثم من عنوان URL على الكمبيوتر. تنزيل الملف للاستيراد مرة واحدة. المواعيد غير المعتمدة مميزة كمبدئية.",heroTitle:"تقويم المملكة العربية السعودية",jumpMonth:"انتقل إلى شهر",region:"المملكة العربية السعودية",print:"طباعة التقويم",title:"التقويم",hijriRange:"١٤٤٨–١٤٤٩ هـ",gregHijri:"ميلادي وهجري",friSat:"عطلة الجمعة والسبت",rsaf:"القوات الجوية الملكية السعودية",calendarTitle:"نظرة على التقويم",selectDate:"اختر أي يوم لعرض تفاصيل التاريخ.",yearView:"عام كامل",monthView:"شهري",showHijri:"عرض التاريخ الهجري",showHolidays:"تمييز الإجازات",important:"التواريخ المهمة",importantSub:"المناسبات الوطنية والإسلامية لعام ٢٠٢٧.",disclaimer:"تصميم مقترح مبني على التقويم المرفق. التواريخ الهجرية وفق تقويم أم القرى، وتحتاج الإجازات الدينية والمدرسية وإجازات الشركة إلى تأكيد رسمي.",footer:"تقويم ٢٠٢٧ • تصميم مقترح",dateDetails:"تفاصيل التاريخ",done:"تم",weekend:"عطلة الجمعة والسبت",founding:"يوم التأسيس",ramadan:"رمضان",fitr:"عيد الفطر",adha:"عيد الأضحى",eid:"إجازة العيد",school:"الإجازة المدرسية",national:"اليوم الوطني السعودي",day:"يوم عادي",ramadanStart:"بداية رمضان"}
};
const colors=["weekend","founding","ramadan","fitr","eid","adha","school","national"];
const dates=[], daily=new Map();
const make=(m,d)=>new Date(Date.UTC(YEAR,m,d,12));
const key=d=>d.toISOString().slice(0,10);
const fmt=(locale,opts={})=>new Intl.DateTimeFormat(locale,{timeZone:"Asia/Riyadh",...opts});
const hijriParts=fmt("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"});
const parts=d=>Object.fromEntries(hijriParts.formatToParts(d).filter(x=>x.type!=="literal").map(x=>[x.type,Number(x.value)]));
const keyEvents=DATA.events.map(e=>({date:new Date(e.start+"T12:00:00Z"),type:e.type,label:e.type==="ramadan"?"ramadanStart":e.type,event:e}));
for(let m=0;m<12;m++){
 const days=new Date(Date.UTC(YEAR,m+1,0)).getUTCDate();
 for(let n=1;n<=days;n++){
  const date=make(m,n),s=key(date),h=parts(date),events=DATA.events.filter(e=>s>=e.start&&s<e.endExclusive),labels=[];
  if(DATA.weekend.includes(date.getUTCDay()))labels.push("weekend");
  for(const e of events)labels.push(e.type);
  dates.push(date);daily.set(s,{date,h,events,labels:[...new Set(labels)]});
 }
}
Object.assign(copy.en,{skipCalendar:"Skip to calendar",calendarTitle:"2027 calendar",selectDate:"Tap any date for details.",importantSub:"All 12 occasions and holiday periods in the subscription.",confirmed:"National occasion",tentative:"Provisional",calendarHelp:"Calendar subscription",helpText:"Subscribe once. Updates are delivered when your calendar app refreshes.",subscribeApple:"Subscribe on iPhone",subscribeGoogle:"Subscribe in Google Calendar",googleSteps:"On Android, add the URL in Google Calendar on a computer, then enable the calendar in your phone app. Downloading an .ics file imports a static copy.",calendarStatus:"Subscription link ready",removeGuide:"Remove the subscribed calendar at any time in your calendar app.",weekendNote:"Friday–Saturday are marked in the calendar, not imported as weekly events. Employee shifts are not included without an approved roster.",allDay:"All-day",viewAll:"Full year",backMonth:"Return to month",uncertain:"Company leave dates require confirmation.",selectLegend:"Calendar legend"});
Object.assign(copy.ar,{skipCalendar:"انتقل إلى التقويم",calendarTitle:"تقويم ٢٠٢٧",selectDate:"اضغط على أي يوم لعرض تفاصيله.",importantSub:"جميع المناسبات وفترات الإجازات الـ١٢ في الاشتراك.",confirmed:"مناسبة وطنية",tentative:"تاريخ مبدئي",calendarHelp:"الاشتراك بالتقويم",helpText:"اشترك مرة واحدة؛ تظهر التحديثات عند تحديث تطبيق التقويم.",subscribeApple:"اشتراك الآيفون",subscribeGoogle:"اشتراك تقويم Google",googleSteps:"للأندرويد: أضف الرابط في تقويم Google من الكمبيوتر ثم فعّل التقويم في تطبيق الجوال. تنزيل ملف ICS يضيف نسخة ثابتة.",calendarStatus:"رابط الاشتراك جاهز",removeGuide:"تقدر تلغي الاشتراك في أي وقت من تطبيق التقويم.",weekendNote:"الجمعة والسبت مميزان في الموقع ولا يضافان كمواعيد أسبوعية. المناوبات غير مدرجة لعدم توفر جدول معتمد.",allDay:"طوال اليوم",viewAll:"عام كامل",backMonth:"العودة للشهر",uncertain:"إجازات الشركة تحتاج تأكيدًا رسميًا.",selectLegend:"دليل الألوان"});
Object.assign(copy.en,{myAppointments:"My appointments",manageAppointments:"Manage appointments",backCalendar:"Back to calendar",appointmentsSub:"Your personal appointments and remarks for 2027.",privateDevice:"Private on this device",newAppointment:"New appointment",appointmentDate:"Date",appointmentTitle:"Title",startTime:"Start (Saudi time)",endTime:"End (Saudi time)",remark:"Remark",optional:"Optional",saveAppointment:"Save appointment",cancelEdit:"Cancel",savedAppointments:"Saved appointments",filterDate:"Show",allDates:"All dates",selectedDate:"Selected date",localPrivacy:"Saved in this browser only. Clearing website data removes these appointments. They do not sync to other devices or the shared subscription.",addAppointment:"Add appointment",editAppointment:"Edit appointment",updateAppointment:"Save changes",deleteAppointment:"Delete",deleteQuestion:"Delete this appointment?",confirmDelete:"Confirm delete",exportAppointment:"Add to phone calendar (.ics)",noAppointments:"No appointments yet",emptyDate:"No appointments on the selected date.",emptyAppointments:"Add an appointment using the form.",noDayAppointments:"No personal appointments on this date.",savedAppointment:"Appointment saved on this device.",updatedAppointment:"Appointment updated.",deletedAppointment:"Appointment deleted from this browser.",exportNotice:"Calendar file prepared. Open it in your calendar app to import. Later edits here will not update that copy.",exportError:"Could not prepare the calendar file.",invalidDate:"Choose a valid date in 2027.",invalidTitle:"Enter a title (up to 120 characters).",invalidRemark:"Remark must be 1,000 characters or fewer.",invalidTime:"End time must be after start time.",saveError:"Could not save on this device. Check browser storage permissions.",tooMany:"This browser can store up to 500 appointments.",titlePlaceholder:"e.g. Team meeting",remarkPlaceholder:"Meeting details, location, or reminder…",personalMark:"Personal appointment",layoutMode:"Year layout",layoutAuto:"Auto",layoutThree:"3 across",layoutFour:"4 across",layoutScroll:"All months fit the screen. Tap a month heading for a larger view."});
Object.assign(copy.ar,{myAppointments:"مواعيدي",manageAppointments:"إدارة المواعيد",backCalendar:"العودة إلى التقويم",appointmentsSub:"مواعيدك وملاحظاتك الشخصية لعام ٢٠٢٧.",privateDevice:"خاص بهذا الجهاز",newAppointment:"إضافة موعد",appointmentDate:"التاريخ",appointmentTitle:"عنوان الموعد",startTime:"البداية (توقيت السعودية)",endTime:"النهاية (توقيت السعودية)",remark:"الملاحظات (Remark)",optional:"اختياري",saveAppointment:"حفظ الموعد",cancelEdit:"إلغاء",savedAppointments:"المواعيد المحفوظة",filterDate:"عرض",allDates:"جميع التواريخ",selectedDate:"التاريخ المحدد",localPrivacy:"تُحفظ المواعيد في هذا المتصفح فقط. حذف بيانات الموقع يؤدي إلى حذفها، ولا تتزامن مع الأجهزة الأخرى أو الاشتراك العام.",addAppointment:"إضافة موعد",editAppointment:"تعديل الموعد",updateAppointment:"حفظ التعديلات",deleteAppointment:"حذف",deleteQuestion:"هل تريد حذف هذا الموعد؟",confirmDelete:"تأكيد الحذف",exportAppointment:"إضافة لتقويم الجوال (.ics)",noAppointments:"لا توجد مواعيد بعد",emptyDate:"لا توجد مواعيد في التاريخ المحدد.",emptyAppointments:"أضف موعدًا من نموذج الإدخال.",noDayAppointments:"لا توجد مواعيد شخصية في هذا اليوم.",savedAppointment:"تم حفظ الموعد على هذا الجهاز.",updatedAppointment:"تم تعديل الموعد.",deletedAppointment:"تم حذف الموعد من هذا المتصفح.",exportNotice:"تم تجهيز ملف الموعد. افتحه في تطبيق التقويم لإضافته. التعديلات اللاحقة هنا لا تحدّث النسخة المستوردة تلقائيًا.",exportError:"تعذر تجهيز ملف الموعد.",invalidDate:"اختر تاريخًا صحيحًا في عام ٢٠٢٧.",invalidTitle:"أدخل عنوان الموعد (١٢٠ حرفًا كحد أقصى).",invalidRemark:"الملاحظة لا تتجاوز ١٠٠٠ حرف.",invalidTime:"وقت النهاية يجب أن يكون بعد البداية.",saveError:"تعذر الحفظ على هذا الجهاز. تحقق من إعدادات تخزين المتصفح.",tooMany:"يمكن حفظ ٥٠٠ موعد كحد أقصى في هذا المتصفح.",titlePlaceholder:"مثال: اجتماع الفريق",remarkPlaceholder:"تفاصيل الموعد أو المكان أو ملاحظة…",personalMark:"موعد شخصي",layoutMode:"ترتيب عرض السنة",layoutAuto:"تلقائي",layoutThree:"٣ أشهر",layoutFour:"٤ أشهر",layoutScroll:"تظهر الأشهر كاملة داخل الشاشة. اضغط اسم الشهر لتكبيره."});
Object.assign(copy.en,{today:"Today",saudiTime:"Saudi Arabia time",nextHoliday:"Next holiday",daysLeft:"days left",dayLeft:"day left",holidayNow:"Underway",noHolidays:"No remaining holidays",noHolidaysDetail:"2027 holiday schedule complete",nationalHolidayNote:"Company leave subject to confirmation",provisionalHolidayNote:"Provisional date • verify company leave",appAccess:"Calendar app",installTitle:"Your calendar, one tap away",installSubtitle:"Access it from your home screen.",installButton:"Add to Home Screen",installed:"Installed",installedNote:"Open from your home screen.",installIntro:"Follow these steps in your browser to open the calendar like an app.",iosTitle:"iPhone / iPad",ios1:"Open this website in Safari.",ios2:"Tap Share, then Add to Home Screen.",ios3:"Enable Open as Web App if shown, then tap Add.",androidTitle:"Android",android1:"Open this website in Chrome.",android2:"Open the three-dot menu and select Install app or Add to Home screen.",android3:"Confirm the installation."});
Object.assign(copy.ar,{today:"تاريخ اليوم",saudiTime:"بتوقيت السعودية",nextHoliday:"الإجازة القادمة",daysLeft:"يومًا متبقيًا",dayLeft:"يوم متبقٍ",holidayNow:"جارية الآن",noHolidays:"لا توجد إجازات متبقية",noHolidaysDetail:"انتهى جدول إجازات ٢٠٢٧",nationalHolidayNote:"إجازة الشركة حسب الاعتماد",provisionalHolidayNote:"تاريخ مبدئي • تحقق من اعتماد الإجازة",appAccess:"تطبيق التقويم",installTitle:"تقويمك بضغطة واحدة",installSubtitle:"افتحه من الشاشة الرئيسية.",installButton:"إضافة للشاشة الرئيسية",installed:"مثبّت",installedNote:"افتحه من الشاشة الرئيسية.",installIntro:"اتبع الخطوات في متصفحك لفتح التقويم كتطبيق مستقل.",iosTitle:"آيفون وآيباد",ios1:"افتح هذا الموقع في Safari.",ios2:"اضغط مشاركة ثم إضافة إلى الشاشة الرئيسية.",ios3:"فعّل فتح كتطبيق ويب إذا ظهر الخيار ثم اضغط إضافة.",androidTitle:"أندرويد",android1:"افتح هذا الموقع في Chrome.",android2:"افتح قائمة النقاط الثلاث واختر تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية.",android3:"أكد التثبيت."});
Object.assign(copy.en,{safariInstall:"Open in Safari & install",openSafari:"Open in Safari",installSteps:"Installation steps",copyInstallLink:"Copy website link",safariFallback:"If Safari does not open, copy the link and paste it into Safari, or choose Open in Safari from the browser menu.",installCopied:"Website link copied. Open Safari and paste it into the address bar.",installCopyManual:"Select and copy the link above, then open Safari.",installLinkLabel:"Website link"});
Object.assign(copy.ar,{safariInstall:"فتح في Safari والتثبيت",openSafari:"فتح في Safari",installSteps:"خطوات التثبيت",copyInstallLink:"نسخ رابط الموقع",safariFallback:"إذا لم يفتح Safari، انسخ الرابط والصقه في Safari أو اختر فتح في Safari من قائمة المتصفح.",installCopied:"تم نسخ رابط الموقع. افتح Safari والصقه في شريط العنوان.",installCopyManual:"حدد الرابط أعلاه وانسخه ثم افتح Safari.",installLinkLabel:"رابط الموقع"});
Object.assign(copy.en,{darkMode:"Dark mode",lightMode:"Light mode"});
Object.assign(copy.ar,{darkMode:"الوضع الليلي",lightMode:"الوضع العادي"});
const t=k=>copy[state.lang][k]||k;
const CALENDAR_ORIGIN=location.origin;
const calendarPath=()=>new URL(state.lang==="ar"?"BAE-Systems-2027-AR.ics":"BAE-Systems-2027.ics",location.href).pathname;
const calendarUrl=()=>CALENDAR_ORIGIN+calendarPath();
const locale=()=>state.lang==="ar"?"ar-SA-u-ca-gregory":"en-GB";
const hl=()=>state.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";
const dateFormat=(d,opts)=>fmt(locale(),opts).format(d);
const hFormat=(d,opts)=>fmt(hl(),opts).format(d);
const monthName=m=>dateFormat(make(m,1),{month:"long"});
const num=n=>state.lang==="ar"?new Intl.NumberFormat("ar-SA",{useGrouping:false}).format(n):String(n);
function elem(tag,cls,txt){const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x}
function monthCard(m){
 const start=make(m,1),last=make(m+1,0),card=elem("section","month-card"),header=elem("div","month-header"),seal=elem("div","month-seal");
 const heading=elem("button","month-title",monthName(m));heading.type="button";heading.title=state.lang==="ar"?"عرض الشهر":"Open month";heading.addEventListener("click",()=>setView("month",m));seal.append(heading);
 const firstH=hFormat(start,{month:"long"}),lastH=hFormat(last,{month:"long"}),yearH=parts(start).year,yearLast=parts(last).year;
 seal.append(elem("div","month-hijri",firstH+(firstH===lastH?"":" – "+lastH)+" "+num(yearH)+(yearLast!==yearH?"–"+num(yearLast):"")));
 header.append(seal);card.append(header);
 const week=elem("div","weekday-grid");
 for(let a=0;a<7;a++){let full=dateFormat(make(0,3+a),{weekday:"long"}),w=state.lang==="ar"?["أحد","اثن","ثلا","أرب","خمي","جمع","سبت"][a]:dateFormat(make(0,3+a),{weekday:"short"});const label=elem("div","weekday",w);label.title=full;label.dataset.short=(state.lang==="ar"?["ح","ن","ث","ر","خ","ج","س"]:["S","M","T","W","T","F","S"])[a];label.setAttribute("aria-label",full);week.append(label);}
 const grid=elem("div","day-grid");
 for(let b=0;b<start.getUTCDay();b++)grid.append(elem("div","empty"));
 const todayParts=fmt("en-CA",{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
 const today=Object.fromEntries(todayParts.map(p=>[p.type,p.value]));const todayKey=[today.year,today.month,today.day].join("-");
 for(let n=1;n<=last.getUTCDate();n++){const d=make(m,n),record=daily.get(key(d)),button=elem("button","day "+record.labels.join(" "));button.type="button";
  if(record.labels.some(a=>!["weekend","ramadan","school"].includes(a)))button.classList.add("event");
  if(todayKey===key(d)){button.classList.add("today");button.setAttribute("aria-current","date");}
  button.setAttribute("aria-label",dateFormat(d,{weekday:"long",day:"numeric",month:"long",year:"numeric"})+"; "+hFormat(d,{day:"numeric",month:"long",year:"numeric"})+(record.labels.length?"; "+record.labels.map(t).join(", "):""));
  const personal=appointments.filter(a=>a.date===key(d));if(personal.length){button.classList.add("has-appointment");button.setAttribute("aria-label",button.getAttribute("aria-label")+"; "+countText(personal.length))}button.dataset.date=key(d);button.append(elem("span","g",num(n)),elem("span","h",num(record.h.day)));if(record.labels.some(c=>c!=="weekend"))button.append(elem("span","event-dot"));if(personal.length){const badge=elem("span","appointment-day-mark",num(personal.length));badge.setAttribute("aria-hidden","true");button.append(badge)}button.onclick=()=>openDate(d);grid.append(button);
 }
 const filler=42-start.getUTCDay()-last.getUTCDate();if(state.view==="year")for(let f=0;f<filler;f++)grid.append(elem("div","empty"));
 card.append(week,grid);return card;
}
function render(){
 document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(el=>el.textContent=t(el.dataset.t));
 $("lang").textContent=state.lang==="en"?"العربية":"English";
 $("connectLang").textContent=$("lang").textContent;
 $("calendarAdd").setAttribute("aria-label",t("addCalendar"));$("calendarAdd").title=t("addCalendar");
 $("connectAccept").href=calendarUrl().replace(/^https:/,"webcal:");
 $("calendarFile").href=calendarPath();
 $("subscriptionUrl").value=calendarUrl();
 $("copyStatus").hidden=true;
 $("yearBtn").setAttribute("aria-pressed",state.view==="year");
 $("monthBtn").setAttribute("aria-pressed",state.view==="month");
 $("monthNav").classList.toggle("year-nav",state.view==="year");
 const monthOptions=Array.from({length:12},(_,m)=>{const o=elem("option",null,monthName(m));o.value=m;return o});
 if(state.view==="year"){const prompt=elem("option",null,t("jumpMonth"));prompt.value="";prompt.disabled=true;monthOptions.unshift(prompt);}
 $("monthSelect").replaceChildren(...monthOptions);$("monthSelect").value=state.view==="year"?"":state.month;
 $("prev").disabled=state.month===0;$("next").disabled=state.month===11;
 $("calendar").className=(state.view==="year"?"year-grid":"month-grid")+(state.hijri?"":" no-hijri")+(state.highlight?"":" no-hi");
 $("calendar").replaceChildren(...(state.view==="year"?Array.from({length:MONTHS},(_,m)=>monthCard(m)):[monthCard(state.month)]));
 $("legend").replaceChildren(...colors.map(c=>{const item=elem("div","legend-item");item.setAttribute("role","listitem");item.append(elem("span","swatch "+c),elem("span",null,t(c)));return item}));
 if(appointments.length){const item=elem("div","legend-item personal-legend");item.setAttribute("role","listitem");item.append(elem("span","personal-swatch"),elem("span",null,t("personalMark")));$("legend").append(item)}
 $("events").replaceChildren(...keyEvents.map(e=>{const b=elem("button","event-card "+e.type);b.type="button";const end=new Date(new Date(e.event.endExclusive+"T12:00:00Z").getTime()-86400000);const range=dateFormat(e.date,{day:"numeric",month:"short"})+(key(end)!==key(e.date)?" – "+dateFormat(end,{day:"numeric",month:"short"}):"");b.append(elem("span","event-status",t(e.event.status==="CONFIRMED"?"confirmed":"tentative")),elem("div","event-date",range),elem("div","event-label",t(e.label)),elem("div","event-hijri",hFormat(e.date,{day:"numeric",month:"long",year:"numeric"})));b.onclick=()=>openDate(e.date);return b}));
 $("googleSubscribe").href="https://calendar.google.com/calendar/u/0/r/settings/addbyurl";
 $("calendarAdd").title=t("addCalendar");$("print").setAttribute("aria-label",t("print"));$("closeDialog").setAttribute("aria-label",state.lang==="ar"?"إغلاق":"Close");$("prev").setAttribute("aria-label",state.lang==="ar"?"الشهر السابق":"Previous month");$("next").setAttribute("aria-label",state.lang==="ar"?"الشهر التالي":"Next month");$("monthSelect").setAttribute("aria-label",state.lang==="ar"?"اختر الشهر":"Select month");renderAppointments();renderLayout();renderDashboard();renderSearch();renderSettings();

}
function setView(view,m=state.month){state.view=view;state.month=m;render();}
function openDate(date){dialogDate=key(date);const rec=daily.get(key(date));$("dialogTitle").textContent=dateFormat(date,{weekday:"long",day:"numeric",month:"long",year:"numeric"});$("dialogHijri").textContent=hFormat(date,{day:"numeric",month:"long",year:"numeric"});const items=rec.labels.length?rec.labels:["day"];$("dialogEvents").replaceChildren(...items.map(c=>{const el=elem("div","dialog-event");if(c!=="day")el.append(elem("span","swatch "+c));el.append(elem("span",null,t(c)));const e=rec.events.find(e=>e.type===c);if(e)el.append(elem("span","date-status",t(e.status==="CONFIRMED"?"confirmed":"tentative")));return el}));renderDateAppointments(dialogDate);if(!$("dateDialog").open)$("dateDialog").showModal();}
function changeLanguage(){state.lang=state.lang==="en"?"ar":"en";try{localStorage.setItem("bae-calendar-language",state.lang)}catch{}render()}
$("lang").onclick=changeLanguage;$("connectLang").onclick=changeLanguage;
$("yearBtn").onclick=()=>setView("year");$("monthBtn").onclick=()=>setView("month");$("prev").onclick=()=>setView("month",Math.max(0,state.month-1));$("next").onclick=()=>setView("month",Math.min(11,state.month+1));$("monthSelect").onchange=e=>{if(e.target.value!=="")setView("month",Number(e.target.value))};
$("hijriToggle").onchange=e=>{state.hijri=e.target.checked;render()};$("holidayToggle").onchange=e=>{state.highlight=e.target.checked;render()};
$("closeDialog").onclick=$("done").onclick=()=>$("dateDialog").close();$("dateDialog").addEventListener("click",e=>{if(e.target===$("dateDialog"))$("dateDialog").close()});
let printPrevious=null;
addEventListener("beforeprint",()=>{if(!printPrevious){printPrevious={view:state.view,month:state.month};state.view="year";render();}});
addEventListener("afterprint",()=>{if(printPrevious){Object.assign(state,printPrevious);printPrevious=null;render();}});
$("print").onclick=()=>window.print();
const connectDialog=$("connectDialog");
$("inlineSubscribe").onclick=()=>showConnect();
const preferenceKey="bae-calendar-2027-import-choice-v2";
function saveChoice(choice){try{localStorage.setItem(preferenceKey,choice)}catch{}}
function hasChoice(){try{return !!localStorage.getItem(preferenceKey)}catch{return false}}
function showConnect(){if(!connectDialog.open)connectDialog.showModal()}
$("calendarAdd").onclick=showConnect;
$("connectAccept").addEventListener("click",()=>{saveChoice("requested");$("copyStatus").textContent=t("subscriptionRequested");$("copyStatus").hidden=false;$("manualSubscribe").open=true;});
$("connectLater").onclick=()=>{saveChoice("later");connectDialog.close()};
$("calendarFile").addEventListener("click",()=>{saveChoice("requested");connectDialog.close()});
$("subscriptionUrl").onclick=()=>{$("subscriptionUrl").select()};
$("calendarCopy").onclick=async()=>{const status=$("copyStatus");try{await navigator.clipboard.writeText(calendarUrl());status.textContent=t("linkCopied");saveChoice("requested")}catch{status.textContent=t("copyFailed")+" "+calendarUrl()}status.hidden=false};

connectDialog.addEventListener("cancel",()=>saveChoice("later"));
/* Personal appointments stay entirely in the browser. */
const acore=window.BAE_APPOINTMENTS;
let appointments=(()=>{try{return acore.load(localStorage)}catch{return []}})(),editingId=null,dialogDate=null,pendingDelete=null,noticeKey="",errorKey="";
let layout=(()=>{try{const v=localStorage.getItem("bae-calendar-layout");return ["auto","3","4"].includes(v)?v:"auto"}catch{return "auto"}})();
if(layout!=="auto")state.view="year";
const dateObject=s=>new Date(s+"T12:00:00Z");
const initialDate=()=>{const d=new Date();return d.getFullYear()===YEAR?key(d):"2027-01-01"};
const countText=n=>state.lang==="ar"?num(n)+" موعد":num(n)+(n===1?" appointment":" appointments");
const timeLabel=a=>a.allDay?t("allDay"):fmt(locale(),{hour:"numeric",minute:"2-digit"}).format(new Date(a.date+"T"+a.start+":00+03:00"))+" – "+fmt(locale(),{hour:"numeric",minute:"2-digit"}).format(new Date(a.date+"T"+a.end+":00+03:00"));
function apButton(text,handler,css="secondary-button"){const b=elem("button",css,text);b.type="button";b.onclick=handler;return b}
function persistAppointments(next){try{acore.store(localStorage,next);appointments=next;return true}catch(e){errorKey=e.message==="tooMany"?"tooMany":"saveError";renderFeedback();return false}}
function renderFeedback(){const e=$("appointmentError"),n=$("appointmentNotice");e.hidden=!errorKey;e.textContent=errorKey?t(errorKey):"";n.hidden=!noticeKey;n.textContent=noticeKey?t(noticeKey):""}
function updateTimes(){const all=$("appointmentAllDay").checked;$("appointmentTimes").hidden=all;$("appointmentStart").required=!all;$("appointmentEnd").required=!all}
function updateFormDate(){const date=$("appointmentDate").value;$("formDateHint").textContent=acore.validDate(date)?dateFormat(dateObject(date),{weekday:"long",day:"numeric",month:"long",year:"numeric"})+" · "+hFormat(dateObject(date),{day:"numeric",month:"long",year:"numeric"}):""}
function resetForm(date=initialDate()){editingId=null;pendingDelete=null;errorKey="";$("appointmentForm").reset();$("appointmentDate").value=date;$("appointmentAllDay").checked=true;updateTimes();updateFormDate();renderFeedback()}
function syncPage(){
 const visible=location.hash==="#appointments";document.documentElement.classList.toggle("appointment-view",visible);$("appointments").hidden=!visible;
 document.querySelectorAll("[data-nav]").forEach(a=>{if(a.dataset.nav===(location.hash.slice(1)||"top"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 if(visible){$("appointmentsNav").setAttribute("aria-current","page");window.scrollTo({top:0,behavior:"instant"})}else $("appointmentsNav").removeAttribute("aria-current");
}
function navigateAppointments(date,editId){if($("dateDialog").open)$("dateDialog").close();
 if(editId){const a=appointments.find(x=>x.id===editId);if(!a)return;resetForm(a.date);editingId=a.id;$("appointmentTitle").value=a.title;$("appointmentRemark").value=a.remark;$("appointmentAllDay").checked=a.allDay;$("appointmentStart").value=a.start||"09:00";$("appointmentEnd").value=a.end||"10:00";updateTimes()}
 else if(date){resetForm(date);$("appointmentFilter").value="selected"}
 if(location.hash!=="#appointments")location.hash="appointments";syncPage();render();if(date||editId)$("appointmentTitle").focus({preventScroll:true})
}
function exportAppointment(a){try{const blob=new Blob([acore.toICS(a)],{type:"text/calendar;charset=utf-8"}),href=URL.createObjectURL(blob),link=elem("a");link.href=href;link.download="appointment-"+a.date+".ics";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(href),30000);noticeKey="exportNotice";renderFeedback()}catch{noticeKey="exportError";renderFeedback()}}
function jumpToAppointmentDate(a){location.hash="calendar-section";syncPage();setView("month",Number(a.date.slice(5,7))-1);requestAnimationFrame(()=>openDate(dateObject(a.date)))}
function removeAppointment(id){const target=appointments.find(a=>a.id===id);if(!target)return;if(!persistAppointments(appointments.filter(a=>a.id!==id)))return;pendingDelete=null;if(editingId===id)resetForm(target.date);noticeKey="deletedAppointment";render()}
function appointmentCard(a,compact=false){
 const card=elem("article",compact?"appointment-card compact-appointment":"appointment-card");card.dataset.appointmentId=a.id;
 if(!compact)card.append(apButton(dateFormat(dateObject(a.date),{weekday:"short",day:"numeric",month:"long"}),()=>jumpToAppointmentDate(a),"appointment-date-link"));
 const title=elem("h3","appointment-card-title",a.title);title.dir="auto";card.append(title,elem("p","appointment-time",timeLabel(a)));if(a.remark){const r=elem("p","appointment-remark",a.remark);r.dir="auto";card.append(r)}
 const actions=elem("div","appointment-card-actions");
 if(compact)actions.append(apButton(t("editAppointment"),()=>navigateAppointments(null,a.id)));
 else if(pendingDelete===a.id)actions.append(elem("span","delete-question",t("deleteQuestion")),apButton(t("confirmDelete"),()=>removeAppointment(a.id),"delete-button"),apButton(t("cancelEdit"),()=>{pendingDelete=null;renderAppointmentList()}));
 else actions.append(apButton(t("editAppointment"),()=>navigateAppointments(null,a.id)),apButton(t("exportAppointment"),()=>exportAppointment(a)),apButton(t("deleteAppointment"),()=>{pendingDelete=a.id;renderAppointmentList()},"delete-button"));
 card.append(actions);return card
}
function renderAppointmentList(){const filtered=$("appointmentFilter").value==="selected",visible=filtered?acore.forDate(appointments,$("appointmentDate").value):acore.sorted(appointments);$("appointmentListCount").textContent=countText(visible.length);$("appointmentList").replaceChildren();if(visible.length)$("appointmentList").append(...visible.map(a=>appointmentCard(a)));else{const empty=elem("div","appointment-empty");empty.append(elem("h3",null,t("noAppointments")),elem("p",null,t(filtered?"emptyDate":"emptyAppointments")));$("appointmentList").append(empty)}}
function renderDateAppointments(date){const items=acore.forDate(appointments,date);$("dialogAppointments").replaceChildren(...(items.length?items.map(a=>appointmentCard(a,true)):[elem("p","no-day-appointments",t("noDayAppointments"))]))}
function renderAppointments(){$("appointmentsCount").textContent=countText(appointments.length);$("appointmentTitle").placeholder=t("titlePlaceholder");$("appointmentRemark").placeholder=t("remarkPlaceholder");$("appointmentFormTitle").textContent=t(editingId?"editAppointment":"newAppointment");$("appointmentSave").textContent=t(editingId?"updateAppointment":"saveAppointment");$("appointmentCancelEdit").hidden=!editingId;updateFormDate();renderAppointmentList();renderFeedback()}
function renderLayout(){
 const manual=state.view==="year"&&layout!=="auto";$("calendarViewport").classList.toggle("manual-layout",manual);
 $("calendar").dataset.layout=manual?layout:"auto";document.querySelectorAll(".layout-choice").forEach(b=>b.setAttribute("aria-pressed",state.view==="year"&&b.dataset.layout===layout));
 $("layoutScroll").hidden=!manual;
}
document.querySelectorAll(".layout-choice").forEach(b=>b.onclick=()=>{layout=b.dataset.layout;try{localStorage.setItem("bae-calendar-layout",layout)}catch{}setView("year")});
$("appointmentDate").value=initialDate();updateTimes();$("appointmentDate").onchange=()=>{updateFormDate();renderAppointmentList()};
$("appointmentAllDay").onchange=updateTimes;$("appointmentFilter").onchange=()=>{pendingDelete=null;renderAppointmentList()};$("appointmentCancelEdit").onclick=()=>{resetForm($("appointmentDate").value);noticeKey="";renderAppointments()};
$("appointmentForm").onsubmit=e=>{e.preventDefault();noticeKey="";errorKey="";try{const id=editingId||(globalThis.crypto?.randomUUID?.()||("a-"+Date.now()+"-"+Math.random().toString(36).slice(2)));const a=acore.makeAppointment({date:$("appointmentDate").value,title:$("appointmentTitle").value,remark:$("appointmentRemark").value,allDay:$("appointmentAllDay").checked,start:$("appointmentStart").value,end:$("appointmentEnd").value},id),changed=Boolean(editingId);if(!persistAppointments(appointments.filter(x=>x.id!==id).concat(a)))return;resetForm(a.date);noticeKey=changed?"updatedAppointment":"savedAppointment";render()}catch(e){errorKey=["invalidDate","invalidTitle","invalidRemark","invalidTime"].includes(e.message)?e.message:"saveError";renderFeedback()}};
$("addDateAppointment").onclick=()=>{if(dialogDate)navigateAppointments(dialogDate)};
addEventListener("hashchange",syncPage);
addEventListener("storage",e=>{if(e.key===acore.STORAGE_KEY||e.key===null){try{appointments=acore.load(localStorage);if(editingId&&!appointments.some(a=>a.id===editingId))resetForm($("appointmentDate").value);render();if($("dateDialog").open&&dialogDate)renderDateAppointments(dialogDate)}catch{}}});
const dashboard=window.BAE_DASHBOARD;
const ios=dashboard.appleMobile(navigator.userAgent,navigator.platform,navigator.maxTouchPoints),android=/Android/i.test(navigator.userAgent||"");
const installationLinks=dashboard.installLinks(location.href);
const installationRequested=new URL(location.href).searchParams.get("install")==="1";
const standaloneMedia=matchMedia("(display-mode: standalone)");
let deferredInstallPrompt=null,appInstalled=false;
const isInstalled=()=>appInstalled||navigator.standalone===true||standaloneMedia.matches;
function renderTheme(){
 const dark=document.documentElement.dataset.theme==="dark",label=t(dark?"lightMode":"darkMode");
 $("themeToggle").setAttribute("aria-pressed",String(dark));
 $("themeToggle").setAttribute("aria-label",label);$("themeToggle").title=label;
 document.querySelector('meta[name="theme-color"]').content=dark?"#151b23":"#ffffff";$("settingsTheme").value=dark?"dark":"light";
}
$("themeToggle").onclick=()=>{const theme=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=theme;try{localStorage.setItem("bae-calendar-theme",theme)}catch{}renderTheme()};
function renderDashboard(){
 renderTheme();
 const today=dashboard.todayKey(),date=dateObject(today);
 document.querySelectorAll(".day.today").forEach(b=>{if(b.dataset.date!==today){b.classList.remove("today");b.removeAttribute("aria-current")}});const cell=document.querySelector('.day[data-date="'+today+'"]');if(cell){cell.classList.add("today");cell.setAttribute("aria-current","date")}renderUpcoming(today);
 $("todayNumber").textContent=num(Number(today.slice(8)));
 $("todayWeekday").textContent=dateFormat(date,{weekday:"long",calendar:"gregory"});
 $("todayMonth").textContent=dateFormat(date,{month:"long",year:"numeric",calendar:"gregory"});
 const nearest=dashboard.nextHoliday(DATA.events,today),link=$("holidayLink");
 $("holidayNumber").textContent=nearest?num(nearest.days):"—";
 $("holidayUnit").textContent=nearest?t(nearest.ongoing?"holidayNow":nearest.days===1?"dayLeft":"daysLeft"):t("noHolidays");
 link.hidden=!nearest;
 if(nearest){link.textContent=t(nearest.event.type);link.onclick=()=>openDate(dateObject(nearest.ongoing?today:nearest.event.start));$("holidayDate").textContent=dateFormat(dateObject(nearest.event.start),{day:"numeric",month:"long",year:"numeric",calendar:"gregory"});$("holidayStatus").textContent=t(nearest.event.status==="CONFIRMED"?"nationalHolidayNote":"provisionalHolidayNote")}
 else{$("holidayDate").textContent="";$("holidayStatus").textContent=t("noHolidaysDetail");link.onclick=null}
 const installed=isInstalled(),safariAvailable=ios&&!installed&&!!installationLinks.safari;
 $("installApp").disabled=installed;$("installButtonLabel").textContent=t(installed?"installed":safariAvailable?"installSteps":"installButton");
 $("installApp").classList.toggle("install-steps",safariAvailable);
 $("safariInstall").hidden=!safariAvailable;$("safariGuideLink").hidden=!safariAvailable;
 if(safariAvailable){$("safariInstall").href=installationLinks.safari;$("safariGuideLink").href=installationLinks.safari}
 $("installLinkInput").value=installationLinks.fallback;$("installLinkInput").setAttribute("aria-label",t("installLinkLabel"));
 $("installStatus").textContent=t(installed?"installedNote":"installSubtitle");
 $("installClose").setAttribute("aria-label",state.lang==="ar"?"إغلاق":"Close");
}
function showInstallGuide(){
 $("iosGuide").hidden=android;$("androidGuide").hidden=ios;$("installCopyStatus").hidden=true;
 if(!$("installDialog").open)$("installDialog").showModal();
}
addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstallPrompt=e;renderDashboard()});
addEventListener("appinstalled",()=>{appInstalled=true;deferredInstallPrompt=null;renderDashboard()});
standaloneMedia.addEventListener?.("change",renderDashboard);
$("installApp").onclick=async()=>{
 if(isInstalled())return;
 if(deferredInstallPrompt){const prompt=deferredInstallPrompt;deferredInstallPrompt=null;try{await prompt.prompt();await prompt.userChoice;return}catch{}}
 showInstallGuide();
};
// A real click on this link hands off to Safari where supported; keep the guide visible if it is blocked.
$("safariInstall").addEventListener("click",()=>showInstallGuide());
$("copyInstallLink").onclick=async()=>{
 const message=$("installCopyStatus");let copied=false;
 try{await navigator.clipboard.writeText(installationLinks.fallback);copied=true}catch{
  const input=$("installLinkInput");input.focus();input.select();input.setSelectionRange(0,input.value.length);
  try{copied=document.execCommand("copy")}catch{}
 }
 message.textContent=t(copied?"installCopied":"installCopyManual");message.hidden=false;
};
$("installClose").onclick=$("installDone").onclick=()=>$("installDialog").close();
$("installDialog").addEventListener("click",e=>{if(e.target===$("installDialog"))$("installDialog").close()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)renderDashboard()});
setInterval(()=>{if(!document.hidden)renderDashboard()},60000);
if("serviceWorker" in navigator&&window.isSecureContext&&window.top===window.self){
 addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{scope:"./"}).catch(()=>{}));
}

Object.assign(copy.en,{navHome:"Home",navHolidays:"Holidays",navAppointments:"Appointments",navSettings:"Settings",searchTitle:"Search calendar",searchPlaceholder:"Date, holiday or appointment",clearSearch:"Clear",noResults:"No matching results",searchResults:"Results",upcoming:"Upcoming appointments",nothingUpcoming:"No upcoming appointments",language:"Language",appearance:"Appearance",searchDate:"Date",searchMonth:"Month",searchAppointment:"Appointment"});
Object.assign(copy.ar,{navHome:"الرئيسية",navHolidays:"الإجازات",navAppointments:"المواعيد",navSettings:"الإعدادات",searchTitle:"البحث في التقويم",searchPlaceholder:"تاريخ أو إجازة أو موعد",clearSearch:"مسح",noResults:"لا توجد نتائج مطابقة",searchResults:"النتائج",upcoming:"المواعيد القادمة",nothingUpcoming:"لا توجد مواعيد قادمة",language:"اللغة",appearance:"المظهر",searchDate:"تاريخ",searchMonth:"شهر",searchAppointment:"موعد"});
function normalizeSearch(v){return String(v||"").toLowerCase().normalize("NFKD").replace(/[\u064b-\u065f\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).trim()}
function renderSearch(){
 const input=$("calendarSearch"),q=normalizeSearch(input.value);input.placeholder=t("searchPlaceholder");$("clearSearch").hidden=!input.value;$("searchResults").hidden=!q;if(!q){$("searchItems").replaceChildren();return}
 const hits=[],match=(...fields)=>fields.some(x=>normalizeSearch(x).includes(q)),add=(label,meta,action)=>hits.push({label,meta,action});
 const dateMatch=q.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/),iso=dateMatch?dateMatch[3]+"-"+dateMatch[2].padStart(2,"0")+"-"+dateMatch[1].padStart(2,"0"):q;
 if(daily.has(iso))add(dateFormat(dateObject(iso),{weekday:"long",day:"numeric",month:"long",year:"numeric"}),t("searchDate"),()=>openDate(dateObject(iso)));
 for(const e of DATA.events){if(match(e.en.summary,e.ar.summary,t(e.type),e.start))add(t(e.type),dateFormat(dateObject(e.start),{day:"numeric",month:"long"}),()=>openDate(dateObject(e.start)))}
 for(const a of acore.sorted(appointments)){if(match(a.title,a.remark,a.date))add(a.title,dateFormat(dateObject(a.date),{day:"numeric",month:"long"})+" · "+t("searchAppointment"),()=>jumpToAppointmentDate(a))}
 for(let m=0;m<12;m++){const d=make(m,1);if(match(monthName(m),fmt("en",{month:"long"}).format(d),fmt("ar-SA-u-ca-gregory",{month:"long"}).format(d)))add(monthName(m),t("searchMonth"),()=>{location.hash="calendar-section";syncPage();setView("month",m)})}
 $("searchCount").textContent=hits.length?t("searchResults")+" · "+num(hits.length):t("noResults");
 $("searchItems").replaceChildren(...hits.slice(0,15).map(h=>{const b=elem("button","search-result");b.type="button";b.append(elem("strong",null,h.label),elem("small",null,h.meta));b.onclick=h.action;return b}));
}
function renderUpcoming(today){const items=acore.sorted(appointments).filter(a=>a.date>=today).slice(0,3),root=$("upcomingList");root.replaceChildren(...(items.length?items.map(a=>{const b=elem("button","upcoming-item");b.type="button";b.append(elem("span","upcoming-date",dateFormat(dateObject(a.date),{day:"numeric",month:"short"})),elem("strong",null,a.title));b.onclick=()=>jumpToAppointmentDate(a);return b}):[elem("p","upcoming-empty",t("nothingUpcoming"))]));}
function renderSettings(){$("settingsLanguage").value=state.lang;$("settingsTheme").value=document.documentElement.dataset.theme==="dark"?"dark":"light";$("settingsLayout").value=state.view==="month"?"month":layout;$("settingsHijri").checked=state.hijri;$("settingsHolidays").checked=state.highlight;$("settingsClose").setAttribute("aria-label",state.lang==="ar"?"إغلاق":"Close")}
$("calendarSearch").addEventListener("input",renderSearch);$("clearSearch").onclick=()=>{$("calendarSearch").value="";renderSearch();$("calendarSearch").focus()};
const settings=$("settingsDialog");document.querySelectorAll(".settings-open").forEach(b=>b.onclick=()=>{renderSettings();settings.showModal()});
$("settingsClose").onclick=$("settingsDone").onclick=()=>settings.close();settings.addEventListener("click",e=>{if(e.target===settings)settings.close()});
$("settingsLanguage").onchange=()=>{if(state.lang!==$("settingsLanguage").value)changeLanguage()};
$("settingsTheme").onchange=()=>{if(document.documentElement.dataset.theme!==$("settingsTheme").value)$("themeToggle").click()};
$("settingsLayout").onchange=()=>{const v=$("settingsLayout").value;if(v==="month")setView("month");else document.querySelector('[data-layout="'+v+'"].layout-choice').click()};
$("settingsHijri").onchange=()=>{$("hijriToggle").checked=$("settingsHijri").checked;state.hijri=$("settingsHijri").checked;render()};
$("settingsHolidays").onchange=()=>{$("holidayToggle").checked=$("settingsHolidays").checked;state.highlight=$("settingsHolidays").checked;render()};
$("settingsConnect").onclick=()=>{settings.close();showConnect()};$("settingsInstall").onclick=()=>{settings.close();$("installApp").click()};

syncPage();

render();
if(installationRequested&&!isInstalled()){
 const clean=new URL(location.href);clean.searchParams.delete("install");
 try{history.replaceState(history.state,"",clean.href)}catch{}
 showInstallGuide();
}else if(!hasChoice())showConnect();
