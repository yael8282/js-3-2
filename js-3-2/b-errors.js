// ב
let fruits = ["בננה", "תפוח", "ענבים"];
fruits = fruits.concat(["תות"]);
console.log("יש " + fruits.length + " פירות");
const sortedFruits = fruits.toSorted();
console.log(sortedFruits);
console.log(fruits);
const backup = [...fruits];
backup.push("אפרסק");
console.log("במקור יש " + fruits.length + " פירות");
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}