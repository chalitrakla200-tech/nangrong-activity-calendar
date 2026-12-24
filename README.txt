PLANT CARE ASSISTANT — วิธีเริ่มใช้งาน

ไฟล์หน้าเว็บ:
- index.html          เข้าสู่ระบบ
- signup.html         สมัครสมาชิก
- home.html           หน้าหลัก/รายการต้นไม้
- add-plant.html      เพิ่มต้นไม้
- plant-detail.html   รายละเอียดต้นไม้และบันทึกการรดน้ำ
- schedule.html       ตารางดูแล
- notifications.html  การแจ้งเตือน
- profile.html        บัญชีของฉัน

1) สร้าง Supabase Project ใหม่แยกจาก Nangrong
2) เปิด SQL Editor แล้วนำ database.sql ไปรัน
3) ไปที่ Project Settings > API แล้วคัดลอก Project URL และ anon/public key
4) ใส่ค่าใน js/supabase.js
5) เปิดโฟลเดอร์นี้ใน VS Code แล้วทดสอบผ่าน Live Server
6) เมื่อต้องการขึ้น GitHub Pages ให้อัปโหลดไฟล์ทั้งหมดเข้า repository และเปิด Settings > Pages

หมายเหตุ:
- อย่าใช้ service_role key ในหน้าเว็บ
- การยืนยันอีเมลอาจต้องตั้งค่า Site URL และ Redirect URLs ใน Supabase Auth
- ตารางแจ้งเตือนเป็นส่วนแสดงรายการที่บันทึกไว้ ยังไม่ได้ตั้งระบบส่ง push notification อัตโนมัติ
- ก่อนเผยแพร่จริง ให้ตรวจสอบ RLS และ Auth URL configuration อีกครั้ง
