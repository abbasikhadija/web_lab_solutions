// Activity F + Homework Task 4 — tip calculator. Run: node calculator.js

// Destructured parameters with defaults: tipPercent = 15, people = 1
function calculateBill({ amount, tipPercent = 15, people = 1 }) {
  // Validation: bad input fails loudly with throw
  if (typeof amount !== "number" || amount <= 0) {
    throw new Error("Amount must be a positive number");
  }
  if (typeof tipPercent !== "number" || tipPercent < 0) {
    throw new Error("Tip percent must be a number (0 or more)");
  }
  if (people < 1) {
    throw new Error("There must be at least one person");
  }

  const tip = amount * (tipPercent / 100);
  const total = amount + tip;

  // toFixed returns a STRING, so wrap in Number() to keep numbers
  return {
    tip: Number(tip.toFixed(2)),
    total: Number(total.toFixed(2)),
    perPerson: Number((total / people).toFixed(2)),
  };
}

// HW 4: readable multi-line string for the console
function formatBill(result) {
  return `Tip:        Rs ${result.tip}
Total:      Rs ${result.total}
Per person: Rs ${result.perPerson}`;
}

// Happy path
const bill = calculateBill({ amount: 2400, tipPercent: 10, people: 3 });
console.log(bill); // { tip: 240, total: 2640, perPerson: 880 }
console.log(formatBill(bill));

// Default tip (15%)
console.log(calculateBill({ amount: 1000 })); // { tip: 150, total: 1150, perPerson: 1150 }

// Failing calls — caught, so the program does not crash
try {
  calculateBill({ amount: -1 });
} catch (error) {
  console.error("Error:", error.message);
}

try {
  calculateBill({ amount: 500, people: 0 });
} catch (error) {
  console.error("Error:", error.message);
}

try {
  calculateBill({ amount: 500, tipPercent: "ten" });
} catch (error) {
  console.error("Error:", error.message);
}

module.exports = { calculateBill, formatBill };
