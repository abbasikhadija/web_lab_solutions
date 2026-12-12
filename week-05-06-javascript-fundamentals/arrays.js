// Activity D — students pipeline. Run: node arrays.js

const students = [
  { name: "Ali", score: 92, active: true },
  { name: "Sara", score: 78, active: true },
  { name: "Bilal", score: 45, active: false },
];

// 1. Class average with reduce (adds all scores into one number)
const total = students.reduce((sum, s) => sum + s.score, 0);
const average = total / students.length;
console.log("Average:", average.toFixed(2)); // 71.67

// Names of students ABOVE the average: filter, then map
const aboveAverage = students
  .filter((s) => s.score > average) // keep Ali and Sara
  .map((s) => s.name); // turn objects into names
console.log("Above average:", aboveAverage); // [ 'Ali', 'Sara' ]

// 2. some = at least one passes; every = all pass
console.log("Anyone above 90?", students.some((s) => s.score > 90)); // true
console.log("Everyone above 40?", students.every((s) => s.score > 40)); // true

// 3. Sort a COPY high -> low. [...students] copies, so the original is untouched.
const sorted = [...students].sort((a, b) => b.score - a.score);
console.log("Sorted:", sorted.map((s) => s.name)); // [ 'Ali', 'Sara', 'Bilal' ]
console.log("Original:", students.map((s) => s.name)); // still [ 'Ali', 'Sara', 'Bilal' ] order

module.exports = { students };
