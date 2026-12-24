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
// א2
const list = ["חלב", "לחם", "ביצים"];
list.push("גבינה");
list.unshift("מים");
console.log(list.join(", "));
let first=list.shift();
let last=list.pop();
console.log("הוצא:", first, last);
console.log("נשאר:", list);
let i=list.indexOf("לחם");
if (i !== -1) {
    list.splice(i, 1);
}
let eggsIndex = list.indexOf("ביצים");
list.splice(eggsIndex + 1, 0, "שוקולד");
console.log(list);
let sortedList = list.toSorted();
let reversedList = list.toReversed();
let copy = [...list];

copy.push("עוגה");

console.log(sortedList);
console.log(reversedList);
console.log(copy);

console.log(list.length);
console.log(copy.length);
let newList = list.with(0, "קפה");

console.log(list);
console.log(newList);
function addItem(items, item) {
    return [...items, item];
}

let shopping = ["חלב", "לחם"];

shopping = addItem(shopping, "חלב");
shopping = addItem(shopping, "גבינה");

console.log(shopping);