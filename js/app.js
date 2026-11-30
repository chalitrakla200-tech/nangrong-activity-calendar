(() => {
  const $ = id => document.getElementById(id);
  const STORAGE_KEY = "nangrongActivityEvents";
  const typeNames = {academic:"วิชาการ",college:"กิจกรรมวิทยาลัย",meeting:"ประชุม",holiday:"วันหยุด"};
  const audienceNames = {all:"ทุกกลุ่ม",staff:"ครูและบุคลากร",students:"นักศึกษา ปวช.-ปวส."};
  const thaiMonths = ["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];
  const thaiDays = ["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"];
  let events = loadEvents();
  let current = new Date(); current = new Date(current.getFullYear(), current.getMonth(), 1);
  let selectedId = null, isAdmin = false, view = "calendar", selectedDate = null;

  function loadEvents(){
    try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : [...(window.INITIAL_EVENTS || [])]; }
    catch { return [...(window.INITIAL_EVENTS || [])]; }
  }
  function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(events)); }
  function escapeHtml(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function dateText(date){const d=new Date(date+"T00:00:00");return `${d.getDate()} ${thaiMonths[d.getMonth()]} ${d.getFullYear()+543}`;}
  function formatDate(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
  function matches(e){
    const q=$("searchInput").value.trim().toLowerCase(), audience=$("audienceFilter").value, type=$("typeFilter").value;
    return (!q || [e.title,e.location,e.owner,e.description].join(" ").toLowerCase().includes(q)) &&
      (audience==="all" || e.audience==="all" || e.audience===audience) && (type==="all" || e.type===type);
  }
  function visibleEvents(){return events.filter(matches);}
  function render(){
    $("monthTitle").textContent=`${thaiMonths[current.getMonth()]} ${current.getFullYear()+543}`;
    $("calendarHeading").textContent=`กิจกรรมประจำเดือน ${thaiMonths[current.getMonth()]}`;
    const list=visibleEvents();
    $("totalCount").textContent=events.length;
    $("monthCount").textContent=list.filter(e=>e.date.startsWith(`${current.getFullYear()}-${String(current.getMonth()+1).padStart(2,"0")}`)).length;
    $("calendarGrid").classList.toggle("hidden",view!=="calendar");
    $("eventList").classList.toggle("hidden",view!=="list");
    $("calendarViewButton").classList.toggle("active",view==="calendar");
    $("listViewButton").classList.toggle("active",view==="list");
    if(view==="calendar") renderCalendar(list); else renderList(list);
    renderUpcoming(list);
  }
  function renderCalendar(list){
    const grid=$("calendarGrid"); grid.innerHTML="";
    thaiDays.forEach(day=>{const el=document.createElement("div");el.className="weekday";el.textContent=day;grid.appendChild(el);});
    const first=new Date(current.getFullYear(),current.getMonth(),1);
    const start=new Date(first); start.setDate(1-first.getDay());
    const today=formatDate(new Date());
    for(let i=0;i<42;i++){
      const d=new Date(start);d.setDate(start.getDate()+i);
      const key=formatDate(d), cell=document.createElement("div");
      cell.className="day-cell"+(d.getMonth()!==current.getMonth()?" other-month":"")+(key===today?" today":"")+(selectedDate===key?" selected":"");
      const num=document.createElement("div");num.className="day-number";num.textContent=d.getDate();cell.appendChild(num);
      const dayEvents=list.filter(e=>e.date===key).sort((a,b)=>(a.time||"").localeCompare(b.time||""));
      dayEvents.slice(0,3).forEach(e=>{const b=document.createElement("button");b.className=`event-badge ${e.type}`;b.textContent=e.title;b.title=e.title;b.addEventListener("click",ev=>{ev.stopPropagation();openDetails(e.id);});cell.appendChild(b);});
      if(dayEvents.length>3){const more=document.createElement("div");more.className="more-events";more.textContent=`+${dayEvents.length-3} กิจกรรม`;cell.appendChild(more);}
      cell.addEventListener("click",()=>{selectedDate=key; if(dayEvents.length===1)openDetails(dayEvents[0].id);else {render(); if(isAdmin){$("eventDate").value=key;}}});
      grid.appendChild(cell);
    }
    $("emptyState").classList.toggle("hidden",list.length>0);
  }
  function renderList(list){
    const sorted=[...list].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
    $("eventList").innerHTML=sorted.map(e=>`<article class="list-event" data-id="${escapeHtml(e.id)}"><div class="date-chip"><strong>${new Date(e.date+"T00:00:00").getDate()}</strong><span>${thaiMonths[new Date(e.date+"T00:00:00").getMonth()].slice(0,3)}</span></div><div class="list-event-info"><strong>${escapeHtml(e.title)}</strong><p>${dateText(e.date)} · ${escapeHtml(e.time||"ไม่ระบุเวลา")} · ${escapeHtml(e.location)}</p></div><span class="type-pill ${e.type}">${typeNames[e.type]}</span></article>`).join("");
    $("eventList").querySelectorAll(".list-event").forEach(el=>el.addEventListener("click",()=>openDetails(el.dataset.id)));
    $("emptyState").classList.toggle("hidden",sorted.length>0);
  }
  function renderUpcoming(list){
    const today=formatDate(new Date());
    const upcoming=list.filter(e=>e.date>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4);
    $("upcomingEvents").innerHTML=upcoming.length?upcoming.map(e=>{const d=new Date(e.date+"T00:00:00");return `<div class="upcoming-item" data-id="${escapeHtml(e.id)}"><div class="date-chip"><strong>${d.getDate()}</strong><span>${thaiMonths[d.getMonth()].slice(0,3)}</span></div><div><strong>${escapeHtml(e.title)}</strong><small>${escapeHtml(e.time||"")} · ${typeNames[e.type]}</small></div></div>`;}).join(""):"<p class='empty-state'>ยังไม่มีกิจกรรมที่กำลังจะมาถึง</p>";
    $("upcomingEvents").querySelectorAll(".upcoming-item").forEach(el=>el.addEventListener("click",()=>openDetails(el.dataset.id)));
  }
  function openDetails(id){
    const e=events.find(x=>x.id===id);if(!e)return;selectedId=id;
    $("modalTitle").textContent=e.title;$("modalEyebrow").textContent=typeNames[e.type];
    $("modalBody").innerHTML=`<div class="detail-row"><span>วันที่</span><strong>${dateText(e.date)}</strong></div><div class="detail-row"><span>เวลา</span><strong>${escapeHtml(e.time||"ไม่ระบุ")}</strong></div><div class="detail-row"><span>สถานที่</span><strong>${escapeHtml(e.location||"-")}</strong></div><div class="detail-row"><span>กลุ่มเป้าหมาย</span><strong>${audienceNames[e.audience]||"ทุกกลุ่ม"}</strong></div><div class="detail-row"><span>หน่วยงาน</span><strong>${escapeHtml(e.owner||"-")}</strong></div><div class="detail-description">${escapeHtml(e.description||"ไม่มีรายละเอียดเพิ่มเติม")}</div>`;
    $("editEventButton").classList.toggle("hidden",!isAdmin);$("deleteEventButton").classList.toggle("hidden",!isAdmin);
    showModal("eventModal");
  }
  function showModal(id){$(id).classList.remove("hidden");}
  function hideModal(id){$(id).classList.add("hidden");}
  function setAdmin(value){isAdmin=value;$("modeButton").textContent=isAdmin?"ออกจากโหมดครู":"เข้าสู่โหมดครู";document.querySelectorAll(".admin-only").forEach(el=>el.classList.toggle("hidden",!isAdmin));toast(isAdmin?"เปิดโหมดครูแล้ว":"กลับสู่มุมมองทั่วไปแล้ว");}
  function openForm(e=null){
    $("eventForm").reset();$("eventId").value=e?.id||"";$("formTitle").textContent=e?"แก้ไขกิจกรรม":"เพิ่มกิจกรรม";
    $("eventName").value=e?.title||"";$("eventDate").value=e?.date||selectedDate||formatDate(new Date());$("eventTime").value=e?.time||"09:00";
    $("eventLocation").value=e?.location||"";$("eventType").value=e?.type||"academic";$("eventAudience").value=e?.audience||"all";
    $("eventOwner").value=e?.owner||"";$("eventDescription").value=e?.description||"";
    hideModal("eventModal");showModal("formModal");
  }
  function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
  $("prevMonth").addEventListener("click",()=>{current.setMonth(current.getMonth()-1);render();});
  $("nextMonth").addEventListener("click",()=>{current.setMonth(current.getMonth()+1);render();});
  $("todayButton").addEventListener("click",()=>{const d=new Date();current=new Date(d.getFullYear(),d.getMonth(),1);selectedDate=formatDate(d);render();});
  ["searchInput","audienceFilter","typeFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",render));
  $("calendarViewButton").addEventListener("click",()=>{view="calendar";render();});
  $("listViewButton").addEventListener("click",()=>{view="list";render();});
  $("modeButton").addEventListener("click",()=>{if(!isAdmin){const pass=prompt("กรุณาใส่รหัสผ่านโหมดครู (ค่าเริ่มต้น 1234)");if(pass!=="1234"){if(pass!==null)toast("รหัสผ่านไม่ถูกต้อง");return;}setAdmin(true);}else setAdmin(false);});
  $("addEventButton").addEventListener("click",()=>openForm());
  $("editEventButton").addEventListener("click",()=>openForm(events.find(e=>e.id===selectedId)));
  $("deleteEventButton").addEventListener("click",()=>{if(confirm("ต้องการลบกิจกรรมนี้ใช่หรือไม่?")){events=events.filter(e=>e.id!==selectedId);save();hideModal("eventModal");render();toast("ลบกิจกรรมแล้ว");}});
  $("eventForm").addEventListener("submit",ev=>{
    ev.preventDefault();const id=$("eventId").value||`event-${Date.now()}`;
    const item={id,title:$("eventName").value.trim(),date:$("eventDate").value,time:$("eventTime").value,location:$("eventLocation").value.trim(),type:$("eventType").value,audience:$("eventAudience").value,owner:$("eventOwner").value.trim(),description:$("eventDescription").value.trim()};
    if(!item.title||!item.date||!item.location)return;
    const index=events.findIndex(e=>e.id===id);if(index>=0)events[index]=item;else events.push(item);
    save();hideModal("formModal");current=new Date(item.date+"T00:00:00");current.setDate(1);render();toast(index>=0?"แก้ไขกิจกรรมแล้ว":"เพิ่มกิจกรรมแล้ว");
  });
  document.querySelectorAll("[data-close]").forEach(btn=>btn.addEventListener("click",()=>hideModal(btn.dataset.close)));
  document.querySelectorAll(".modal-backdrop").forEach(bg=>bg.addEventListener("click",ev=>{if(ev.target===bg)hideModal(bg.id);}));
  $("todayLabel").textContent=new Intl.DateTimeFormat("th-TH",{dateStyle:"long"}).format(new Date());
  $("year").textContent=new Date().getFullYear()+543;
  render();
})();