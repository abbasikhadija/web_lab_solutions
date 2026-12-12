// ---------- Activity A: select and change ----------

// querySelector returns the FIRST matching element (or null)
const heading = document.querySelector("h1");
heading.textContent = "New heading"; // textContent = safe plain text

const paragraph = document.querySelector("p");
paragraph.classList.add("highlight"); // turn on the CSS class -> yellow

document.title = "Sultan"; // text in the browser tab

// Selecting something that doesn't exist gives null (no error yet)
console.log(document.querySelector("#missing")); // null

// ---------- Activity B: list from an array ----------

const skills = ["HTML", "CSS", "JS"];
const list = document.querySelector("#list");
const goButton = document.querySelector("#go");

list.replaceChildren(); // remove the old "One", "Two" items

// For each skill: create an <li>, set its text, add it to the list
for (const skill of skills) {
  const li = document.createElement("li");
  li.textContent = skill;
  list.append(li);
}

// "Git" is added only when Go is clicked
goButton.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "Git";
  list.append(li);
});
