// Challenge 15: Remove all spaces from a string

function removeSpaces(text) {
  return text.split(" ").join("");
}

console.log(removeSpaces("a b c")); // "abc"
