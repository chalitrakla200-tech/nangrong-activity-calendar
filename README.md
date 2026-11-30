# ปฏิทินกิจกรรม วิทยาลัยเทคนิคนางรอง

เว็บไซต์ต้นแบบปฏิทินกิจกรรมสำหรับครู บุคลากร และนักศึกษา ใช้ธีมสีแดงเลือดหมู-ขาว พร้อมตราวิทยาลัยที่ assets/images/college-logo.png พัฒนาด้วย HTML5, CSS3 และ Vanilla JavaScript

## ฟีเจอร์
- ปฏิทินรายเดือน พร้อมปุ่มเดือนก่อนหน้า / วันนี้ / เดือนถัดไป
- ค้นหากิจกรรม และกรองตามกลุ่มเป้าหมายหรือประเภทกิจกรรม
- คลิกกิจกรรมเพื่อดูวัน เวลา สถานที่ หน่วยงาน และรายละเอียด
- โหมดครูสำหรับเพิ่ม แก้ไข และลบกิจกรรม
- บันทึกข้อมูลใน `localStorage` ของเบราว์เซอร์
- มุมมองปฏิทินและรายการ รองรับหน้าจอมือถือ

## วิธีเปิดใน VS Code
1. แตกไฟล์ ZIP
2. เปิด VS Code แล้วเลือก **File > Open Folder...**
3. เลือกโฟลเดอร์ `nangrong-activity-calendar`
4. ติดตั้งส่วนขยาย **Live Server** (ถ้ายังไม่มี)
5. คลิกขวาที่ `index.html` แล้วเลือก **Open with Live Server**

## การใช้โหมดครู
กดปุ่ม **เข้าสู่โหมดครู** แล้วใส่รหัสผ่านเริ่มต้น `1234` จากนั้นสามารถเพิ่ม แก้ไข และลบกิจกรรมได้ ข้อมูลจะถูกเก็บไว้ในเบราว์เซอร์เครื่องนั้นด้วย LocalStorage

> หมายเหตุ: รหัสผ่านนี้เป็นเพียงการจำลองฝั่ง Frontend ไม่ใช่ระบบรักษาความปลอดภัยจริง และข้อมูล LocalStorage ไม่ได้ซิงก์ข้ามเครื่องหรือข้ามผู้ใช้

## โครงสร้างโปรเจกต์
```text
nangrong-activity-calendar/
├── index.html
├── README.md
├── assets/
│   └── images/
├── css/
│   └── style.css
└── js/
    ├── data.js
    └── app.js
```

## แก้ไขข้อมูลกิจกรรมตัวอย่าง
แก้ไขรายการใน `js/data.js` ได้โดยใช้รูปแบบข้อมูล JavaScript Array หรือเพิ่มกิจกรรมผ่านโหมดครูบนหน้าเว็บ ข้อมูลที่บันทึกผ่านหน้าเว็บจะอยู่ใน LocalStorage ของเบราว์เซอร์

## นำขึ้น GitHub และเปิด GitHub Pages
1. สมัคร/เข้าสู่ระบบที่ https://github.com/
2. กด **New repository** ตั้งชื่อ `nangrong-activity-calendar` เลือก Public แล้วกด **Create repository**
3. ใน VS Code เปิด Terminal > New Terminal แล้วตรวจสอบว่าอยู่ในโฟลเดอร์โปรเจกต์
4. รันคำสั่งต่อไปนี้ทีละบรรทัด (แทน `YOUR-USERNAME` ด้วยชื่อบัญชี GitHub ของตนเอง)

```bash
git init
git add .
git commit -m "Create Nangrong activity calendar"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nangrong-activity-calendar.git
git push -u origin main
```

5. กลับไปหน้า Repository บน GitHub เลือก **Settings**
6. เมนูด้านซ้ายเลือก **Pages**
7. ในหัวข้อ **Build and deployment** เลือก Source เป็น **Deploy from a branch**
8. เลือก Branch `main` และ Folder `/(root)` แล้วกด **Save**
9. รอสักครู่แล้วรีเฟรชหน้า Pages จะเห็น URL เว็บไซต์ โดยปกติเป็น
   `https://YOUR-USERNAME.github.io/nangrong-activity-calendar/`

## การอัปเดตงานครั้งต่อไป
หลังแก้ไขไฟล์ใน VS Code ให้รัน

```bash
git add .
git commit -m "Update calendar features"
git push
```

GitHub Pages จะเผยแพร่เวอร์ชันใหม่ให้อัตโนมัติหลังการ Deploy สำเร็จ

## หมายเหตุ
- กิจกรรมที่ให้มาเป็นข้อมูลตัวอย่างเพื่อทดสอบ ไม่ใช่กำหนดการทางการของวิทยาลัย
- การเพิ่ม/แก้ไข/ลบกิจกรรมจะมีผลเฉพาะเบราว์เซอร์และอุปกรณ์ที่ใช้งานอยู่
- หากต้องการให้ครูและนักศึกษาทุกคนเห็นข้อมูลเดียวกัน จำเป็นต้องเชื่อมต่อฐานข้อมูลและระบบเข้าสู่ระบบในภายหลัง
