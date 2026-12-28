// Challenge 12: Make the first letter capital

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

console.log(capitalize("umer")); // "Umer"
