// ב
//המערך היה מוגדר כקונסט ולא היה אפשר להוסיף לו דברים
let fruits = ["בננה", "תפוח", "ענבים"];
fruits = fruits.concat(["תות"]);
//length היתה שגיאת כתיב במילה 
console.log("יש " + fruits.length + " פירות");
//שלא משנה את המקורי toSorted הפעולה סורט שינתה את המערך המקורי, היה צריך להחליף ל
const sortedFruits = fruits.toSorted();
console.log(sortedFruits);
console.log(fruits);
//זה הצביע לאותו כתובת ולכן היה צריך לשנות להעתקת המערך בעזרת שלוש נקודות
const backup = [...fruits];
backup.push("אפרסק");
console.log("במקור יש " + fruits.length + " פירות");
//כאן היה צריך להוריד את השווה
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}