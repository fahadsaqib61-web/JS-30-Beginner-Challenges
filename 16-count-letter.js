// Challenge 16: Count how many times a letter appears

function countLetter(text, letter) {
  let count = 0;
  for (const l of text) {
    if (l === letter) count++;
  }
  return count;
}

console.log(countLetter("banana", "a")); // 3
