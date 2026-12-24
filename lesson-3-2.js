// א1
const months = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
const days = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
function formatHebrewDate(date) {   // הפונקציה שכתבנו בכיתה
  return `${days[date.getDay()]}, ${date.getDate()} ב${months[date.getMonth()]} ${date.getFullYear()}`;
}
function addDays(date, count) {
  // להחזיר תאריך חדש: count ימים אחרי date. התאריך המקורי לא ישתנה
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + count);
    return newDate;
}
function isWeekend(date) {
  // להחזיר true אם התאריך הוא שישי או שבת
  if(date.getDay()==5||date.getDay()==6)
    return true;
  return false;
}
console.log(formatHebrewDate(addDays(new Date(2026, 7, 8),4)),isWeekend(new Date(2026, 7, 8)));
console.log(formatHebrewDate(new Date()));
console.log(formatHebrewDate(addDays(new Date(),30)),isWeekend(addDays(new Date(),30)));
console.log(formatHebrewDate(new Date()));