// Activity A — const / let / === drill. Run: node basics.js

const course = "Web Eng";

// Reassigning a const throws a TypeError.
// try/catch lets us see the error without stopping the whole file.
try {
  course = "Other";
} catch (error) {
  console.log("Error:", error.message); // Assignment to constant variable.
}

let count = 0;
count++;
count++;
console.log("count:", count); // 2

// Predictions vs reality
console.log(0 == false); // Prediction: true  -> Reality: true
// == converts types first: false becomes 0, and 0 == 0 is true.

console.log(0 === false); // Prediction: false -> Reality: false
// === checks type too: number vs boolean, so false. Always use ===.

console.log([] == false); // Prediction: true  -> Reality: true
// [] is converted to "" then to 0, false is converted to 0, so 0 == 0.
// (But [] is TRUTHY in an if — another reason to avoid ==.)
