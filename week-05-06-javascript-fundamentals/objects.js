// Activity E — products + groupBy. Run: node objects.js

const products = [
  { id: 1, title: "Keyboard", price: 4500, category: "peripherals", inStock: true },
  { id: 2, title: "Mouse", price: 1800, category: "peripherals", inStock: false },
  { id: 3, title: "USB Hub", price: 1200, category: "cables", inStock: true },
];

// 1. Titles of products that are in stock
const inStockTitles = products.filter((p) => p.inStock).map((p) => p.title);
console.log("In stock:", inStockTitles); // [ 'Keyboard', 'USB Hub' ]

// 2. Total price of all products
const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
console.log("Total price:", totalPrice); // 7500

// 3. groupBy: turn an array into an object of arrays, keyed by a property
function groupBy(items, key) {
  return items.reduce((groups, item) => {
    const groupName = item[key]; // e.g. "peripherals"
    if (!groups[groupName]) {
      groups[groupName] = []; // first time we see this group: make an empty array
    }
    groups[groupName].push(item);
    return groups;
  }, {}); // start with an empty object
}

console.log(groupBy(products, "category"));
// { peripherals: [Keyboard, Mouse], cables: [USB Hub] }

// Destructuring and spread (from the notes)
const student = { name: "Ayesha", age: 20, address: { city: "Lahore" } };
const { name, age } = student; // pull properties into variables
const { role = "student" } = student; // default when key is missing
const { address: { city } } = student; // nested destructuring
console.log(name, age, role, city);

const updated = { ...student, age: 21 }; // new object, original unchanged
console.log(student.age, updated.age); // 20 21

module.exports = { products, groupBy };
