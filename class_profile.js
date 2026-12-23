// اطلاعات ثابت صنف
const className = "JS Basics";
const teacherName = "فاطمه";
const cities = ["Kabul", "Herat", "Mazar"];
const isOnline = true;

// تعداد شاگردان که ممکن است تغییر کند
let studentCount = 32;

// بررسی نوع چند متغیر
console.log(typeof className);
console.log(typeof studentCount);
console.log(typeof isOnline);

// چاپ خلاصه صنف با تمپلیت لیترال
const summary = `Class: ${className}
Teacher: ${teacherName}
Students: ${studentCount}
Cities: ${cities.join(", ")}
Online: ${isOnline}`;

console.log(summary);
