// Week 05-06 LAB — all fundamentals in one file. Run: node lab.js
// Rules followed: const/let only (no var), === only (no ==), ?? for defaults,
// list tasks use map/filter/reduce (no classic for loops).

// ---------- 1. String helpers ----------
const getInitials = (fullName) =>
  fullName
    .trim()
    .split(" ")
    .filter((word) => word !== "")
    .map((word) => word[0].toUpperCase())
    .join("");

const isPalindrome = (text) => {
  const clean = text.toLowerCase().split(" ").join("");
  return clean === clean.split("").reverse().join("");
};

const countWords = (text) => text.trim().split(" ").filter((w) => w !== "").length;

console.log("--- Helpers ---");
console.log(getInitials("Ayesha Khan")); // AK
console.log(isPalindrome("Race car")); // true
console.log(countWords("the quick brown fox")); // 4

// ---------- 2. Above-average students ----------
const students = [
  { name: "Ali", score: 92 },
  { name: "Sara", score: 78 },
  { name: "Bilal", score: 45 },
];

const average = students.reduce((sum, s) => sum + s.score, 0) / students.length;
const aboveAverage = students.filter((s) => s.score > average).map((s) => s.name);

console.log("--- Students ---");
console.log("Average:", Number(average.toFixed(2)));
console.log("Above average:", aboveAverage); // [ 'Ali', 'Sara' ]

// ---------- 3. groupBy with reduce ----------
const products = [
  { id: 1, title: "Keyboard", price: 4500, category: "peripherals", inStock: true },
  { id: 2, title: "Mouse", price: 1800, category: "peripherals", inStock: false },
  { id: 3, title: "USB Hub", price: 1200, category: "cables", inStock: true },
];

const groupBy = (items, key) =>
  items.reduce((groups, item) => {
    const group = item[key];
    groups[group] = groups[group] ?? []; // ?? : create the array only if missing
    groups[group].push(item);
    return groups;
  }, {});

console.log("--- groupBy ---");
console.log(groupBy(products, "category"));

// ---------- 4. calculateBill with validation ----------
function calculateBill({ amount, tipPercent = 15, people = 1 }) {
  if (typeof amount !== "number" || amount <= 0) {
    throw new Error("Amount must be a positive number");
  }
  if (people < 1) {
    throw new Error("There must be at least one person");
  }
  const tip = amount * (tipPercent / 100);
  const total = amount + tip;
  return {
    tip: Number(tip.toFixed(2)),
    total: Number(total.toFixed(2)),
    perPerson: Number((total / people).toFixed(2)),
  };
}

// Tiny test helper: checks that a function throws the expected message
function expectError(fn, expectedMessage) {
  try {
    fn();
    console.log("FAIL: no error thrown");
  } catch (error) {
    const passed = error.message === expectedMessage;
    console.log(passed ? "PASS:" : "FAIL:", error.message);
  }
}

console.log("--- Calculator ---");
console.log(calculateBill({ amount: 2400, tipPercent: 10, people: 3 }));
expectError(() => calculateBill({ amount: -1 }), "Amount must be a positive number");
expectError(() => calculateBill({ amount: 100, people: 0 }), "There must be at least one person");

console.log("--- Done: no uncaught errors ---");
