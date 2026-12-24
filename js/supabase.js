// 1) เปลี่ยนค่าด้านล่างเป็น Project URL และ anon/public key จาก Supabase
// ห้ามนำ service_role key มาใส่ในเว็บไซต์เด็ดขาด
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const SUPABASE_URL = 'https://bhxwksnattumoreokqqe.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_rBjaHU-Pd_6G24HoRXIsnQ_ec6792A2';
export const isConfigured = !SUPABASE_URL.includes('ใส่_') && !SUPABASE_ANON_KEY.includes('ใส่_');
export const supabase = createClient(
  isConfigured ? SUPABASE_URL : 'https://example.supabase.co',
  isConfigured ? SUPABASE_ANON_KEY : 'public-anon-key-placeholder'
);
export async function requireUser(){
  if(!isConfigured){ location.href='index.html'; return null; }
  const {data:{user}} = await supabase.auth.getUser();
  if(!user){ location.href='index.html'; return null; }
  return user;
}
