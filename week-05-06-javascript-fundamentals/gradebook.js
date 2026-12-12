// Homework Task 1 — gradebook using only array methods. Run: node gradebook.js

const students = [
  { name: "Ali", score: 92 },
  { name: "Sara", score: 78 },
  { name: "Bilal", score: 45 },
  { name: "Hina", score: 66 },
  { name: "Umar", score: 38 },
];

const PASS_MARK = 50;

// Average
const average = students.reduce((sum, s) => sum + s.score, 0) / students.length;

// Highest and lowest: reduce keeps whichever student is better/worse so far
const highest = students.reduce((best, s) => (s.score > best.score ? s : best));
const lowest = students.reduce((worst, s) => (s.score < worst.score ? s : worst));

// Pass rate: how many passed, as a percentage
const passedCount = students.filter((s) => s.score >= PASS_MARK).length;
const passRate = (passedCount / students.length) * 100;

// Names sorted high -> low (copy first so the original stays in order)
const sortedNames = [...students].sort((a, b) => b.score - a.score).map((s) => s.name);

console.log(`Class average: ${average.toFixed(2)}`);
console.log(`Highest: ${highest.name} (${highest.score})`);
console.log(`Lowest:  ${lowest.name} (${lowest.score})`);
console.log(`Pass rate: ${passRate.toFixed(0)}%`);
console.log(`Ranking: ${sortedNames.join(", ")}`);
