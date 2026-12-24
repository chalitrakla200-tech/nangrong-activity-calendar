import {supabase,isConfigured} from './supabase.js';
const login=document.querySelector('#loginForm');
const signup=document.querySelector('#signupForm');
const msg=document.querySelector('#message');
if(login) login.addEventListener('submit',async e=>{
 e.preventDefault();
 if(!isConfigured){msg.textContent='กรุณาตั้งค่า Project URL และ anon key ในไฟล์ js/supabase.js ก่อน';return;}
 msg.textContent='กำลังเข้าสู่ระบบ...';
 const {error}=await supabase.auth.signInWithPassword({email:email.value,password:password.value});
 if(error){msg.textContent=error.message;return;} location.href='home.html';
});
if(signup) signup.addEventListener('submit',async e=>{
 e.preventDefault();
 if(!isConfigured){msg.textContent='กรุณาตั้งค่า Supabase ในไฟล์ js/supabase.js ก่อน';return;}
 msg.textContent='กำลังสร้างบัญชี...';
 const {data,error}=await supabase.auth.signUp({email:email.value,password:password.value,options:{data:{display_name:name.value}}});
 if(error){msg.textContent=error.message;return;}
 if(data.session) location.href='home.html'; else msg.textContent='สมัครสำเร็จ กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี';
});
