// Activity C — grade + nullish. Run: node conditionals.js

function letterGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

// ?? only falls back when the value is null or undefined.
// || would also replace 0, "" and false — wrong when 0 is a real value.
function displayCount(n) {
  return n ?? "No count yet";
}

console.log(letterGrade(95), letterGrade(85), letterGrade(72), letterGrade(40)); // A B C F

console.log(displayCount(0)); // 0  (kept, because 0 is not null/undefined)
console.log(displayCount(null)); // "No count yet"
console.log(displayCount(42)); // 42

// Compare with || to see the bug:
console.log(0 || "No count yet"); // "No count yet"  <- wrong
console.log(0 ?? "No count yet"); // 0                <- correct

// Optional chaining: no crash if a property is missing
const user = { name: "Ali" };
console.log(user?.address?.city); // undefined (instead of an error)
