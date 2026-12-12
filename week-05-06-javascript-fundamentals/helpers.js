// Activity B — three string functions. Run: node helpers.js

// "Ayesha Khan" -> "AK"
const getInitials = (fullName) =>
  fullName
    .trim()
    .split(" ") // ["Ayesha", "Khan"]
    .filter((word) => word !== "") // ignore double spaces
    .map((word) => word[0].toUpperCase()) // ["A", "K"]
    .join(""); // "AK"

// "Race car" -> true (ignore case and spaces)
const isPalindrome = (text) => {
  const clean = text.toLowerCase().split(" ").join(""); // "racecar"
  const reversed = clean.split("").reverse().join(""); // "racecar"
  return clean === reversed;
};

// "the quick brown fox" -> 4
const countWords = (text) => {
  if (text.trim() === "") return 0; // empty string has 0 words
  return text.trim().split(" ").filter((word) => word !== "").length;
};

console.log(getInitials("Ayesha Khan")); // "AK"
console.log(isPalindrome("Race car")); // true
console.log(isPalindrome("Hello")); // false
console.log(countWords("the quick brown fox")); // 4

// Export so lab.js can reuse them
module.exports = { getInitials, isPalindrome, countWords };
