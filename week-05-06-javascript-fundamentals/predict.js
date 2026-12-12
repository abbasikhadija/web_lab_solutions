// Homework Task 2 — predict before you run. Run: node predict.js

console.log([] == false);
// Prediction: true. [] becomes "" then 0; false becomes 0. 0 == 0 -> true.

console.log([1, 2, 3] + [4]);
// Prediction: "1,2,34". + with arrays turns both into strings: "1,2,3" + "4".

console.log(typeof null);
// Prediction: "object". A famous old bug in JavaScript that can never be fixed.

console.log(0.1 + 0.2 === 0.3);
// Prediction: false. Floating point gives 0.30000000000000004, not exactly 0.3.

console.log([10, 9, 1].sort());
// Prediction: [1, 10, 9]. Default sort compares as STRINGS ("10" < "9").
// Fix: [10, 9, 1].sort((a, b) => a - b) -> [1, 9, 10]

console.log(["a", "b"].map((x) => x.toUpperCase()).join("-"));
// Prediction: "A-B". map makes ["A","B"], join puts "-" between them.
