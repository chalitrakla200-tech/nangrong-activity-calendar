import {supabase,requireUser,isConfigured} from './supabase.js';
const user=await requireUser();
const $=s=>document.querySelector(s);
const plantTypes=['มอนสเตอร่า','ลิ้นมังกร','พลูด่าง','ยางอินเดีย','กวักมรกต','เดหลี','เศรษฐีเรือนใน','กระบองเพชร','ไม้อวบน้ำ','เฟิร์น','ฟิโลเดนดรอน','ไทรใบสัก','อโกลนีมา','สาวน้อยประแป้ง','วาสนา','โกสน','กุหลาบ','กล้วยไม้','โหระพา','สะระแหน่'];
const emojis={'มอนสเตอร่า':'🌿','ลิ้นมังกร':'🌵','พลูด่าง':'🍃','ยางอินเดีย':'🪴','กวักมรกต':'🌱','เดหลี':'🌼','เศรษฐีเรือนใน':'🌾','กระบองเพชร':'🌵','ไม้อวบน้ำ':'🌵','เฟิร์น':'🌿','ฟิโลเดนดรอน':'🍀','ไทรใบสัก':'🌳','อโกลนีมา':'🍃','สาวน้อยประแป้ง':'🌱','วาสนา':'🌴','โกสน':'🍂','กุหลาบ':'🌹','กล้วยไม้':'🌸','โหระพา':'🌿','สะระแหน่':'🍃'};
const show=(el,msg)=>{if(el)el.textContent=msg};
const datePlus=(n)=>{const d=new Date();d.setDate(d.getDate()+Number(n));return d.toISOString().slice(0,10)};
async function getPlants(){const {data,error}=await supabase.from('plants').select('*,plant_types(name)').eq('user_id',user.id).order('created_at',{ascending:false});if(error)throw error;return data||[]}
const logout=$('#logoutBtn');if(logout)logout.onclick=async()=>{await supabase.auth.signOut();location.href='index.html'};
const menu=$('#menuBtn');if(menu)menu.onclick=()=>$('#mainNav')?.classList.toggle('open');

if($('#plantForm')){
 const select=$('#plantType');plantTypes.forEach(t=>{const o=document.createElement('option');o.value=t;o.textContent=t;select.append(o)});
 $('#startDate').value=new Date().toISOString().slice(0,10);
 $('#plantForm').onsubmit=async e=>{e.preventDefault();const m=$('#message');show(m,'กำลังบันทึก...');
 const type=select.value;const {data:pt}=await supabase.from('plant_types').select('id').eq('name',type).maybeSingle();
 let typeId=pt?.id;if(!typeId){const ins=await supabase.from('plant_types').insert({name:type}).select('id').single();if(ins.error){show(m,ins.error.message);return;}typeId=ins.data.id;}
 const {data:plant,error}=await supabase.from('plants').insert({user_id:user.id,name:$('#plantName').value,plant_type_id:typeId,start_date:$('#startDate').value||null,notes:$('#notes').value||null,watering_interval:Number($('#wateringInterval').value),next_watering_date:datePlus($('#wateringInterval').value)}).select().single();
 if(error){show(m,error.message);return;}location.href='plant-detail.html?id='+plant.id;};
}
if($('#plantGrid')){
 let plants=[];try{plants=await getPlants()}catch(e){show($('#plantGrid'),'เกิดข้อผิดพลาด: '+e.message)}
 const render=(q='')=>{const list=plants.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()));$('#plantGrid').innerHTML=list.length?list.map(p=>`<article class="plant-card"><div class="plant-emoji">${emojis[p.plant_types?.name]||'🪴'}</div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.plant_types?.name||'ต้นไม้')}</p><div class="card-bottom"><small>รดน้ำครั้งถัดไป<br><b>${p.next_watering_date||'ยังไม่กำหนด'}</b></small><a class="small-btn" href="plant-detail.html?id=${p.id}">ดูรายละเอียด</a></div></article>`).join(''):'<div class="empty-state">ยังไม่มีต้นไม้ ลองกด “เพิ่มต้นไม้” กันเลย 🌱</div>';};
 render();$('#plantSearch').oninput=e=>render(e.target.value);$('#plantCount').textContent=plants.length;$('#dueCount').textContent=plants.filter(p=>p.next_watering_date&&p.next_watering_date<=new Date().toISOString().slice(0,10)).length;
}
if($('#plantDetail')){
 const id=new URLSearchParams(location.search).get('id');const {data:p,error}=await supabase.from('plants').select('*,plant_types(name)').eq('id',id).eq('user_id',user.id).single();
 if(error||!p){$('#plantDetail').innerHTML='<p class="empty-state">ไม่พบข้อมูลต้นไม้</p>';}else{
 $('#plantDetail').innerHTML=`<div class="detail-head"><div class="detail-emoji">${emojis[p.plant_types?.name]||'🪴'}</div><div><p class="eyebrow">PLANT DETAILS</p><h1>${escapeHtml(p.name)}</h1><p class="muted">${escapeHtml(p.plant_types?.name||'ต้นไม้')}</p></div></div><div class="detail-meta"><div class="meta-box"><small>วันที่เริ่มเลี้ยง</small><b>${p.start_date||'-'}</b></div><div class="meta-box"><small>ความถี่การรดน้ำ</small><b>ทุก ${p.watering_interval} วัน</b></div><div class="meta-box"><small>รดน้ำครั้งถัดไป</small><b>${p.next_watering_date||'-'}</b></div><div class="meta-box"><small>หมายเหตุ</small><b>${escapeHtml(p.notes||'-')}</b></div></div>`;
 $('#waterBtn').onclick=async()=>{const next=datePlus(p.watering_interval);const {error:uerr}=await supabase.from('plants').update({last_watered_at:new Date().toISOString(),next_watering_date:next}).eq('id',p.id).eq('user_id',user.id);if(uerr){show($('#waterMessage'),uerr.message);return;}await supabase.from('watering_history').insert({plant_id:p.id,user_id:user.id,watered_at:new Date().toISOString()});show($('#waterMessage'),'บันทึกการรดน้ำแล้ว 💧');setTimeout(()=>location.reload(),700);};
 }}
if($('#scheduleList')){try{const ps=await getPlants();$('#scheduleList').innerHTML=ps.length?ps.sort((a,b)=>(a.next_watering_date||'').localeCompare(b.next_watering_date||'')).map(p=>`<div class="schedule-row"><div><b>${escapeHtml(p.name)}</b><small>ทุก ${p.watering_interval} วัน</small></div><strong>💧 ${p.next_watering_date||'ยังไม่กำหนด'}</strong></div>`).join(''):'<div class="empty-state">ยังไม่มีตารางดูแล เพิ่มต้นไม้ก่อนนะ</div>';}catch(e){$('#scheduleList').textContent=e.message;}}
if($('#notificationList')){try{const {data,error}=await supabase.from('notifications').select('*').eq('user_id',user.id).order('created_at',{ascending:false}).limit(50);if(error)throw error;$('#notificationList').innerHTML=data.length?data.map(n=>`<div class="notification-row"><div><b>${escapeHtml(n.title)}</b><small class="muted">${escapeHtml(n.body||'')}</small></div><small>${new Date(n.created_at).toLocaleString('th-TH')}</small></div>`).join(''):'<div class="empty-state">ยังไม่มีการแจ้งเตือน 🌼</div>';}catch(e){$('#notificationList').textContent=e.message;}}
if($('#profileForm')){const {data}=await supabase.from('profiles').select('*').eq('id',user.id).maybeSingle();$('#displayName').value=data?.display_name||user.user_metadata?.display_name||'';$('#profileEmail').value=user.email||'';$('#profileForm').onsubmit=async e=>{e.preventDefault();const {error}=await supabase.from('profiles').upsert({id:user.id,display_name:$('#displayName').value});show($('#profileMessage'),error?error.message:'บันทึกข้อมูลเรียบร้อย');};}
function escapeHtml(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
