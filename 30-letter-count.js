// Challenge 30: Count every letter in a string

function letterCount(text) {
  const counts = {};
  for (const letter of text) {
    counts[letter] = (counts[letter] || 0) + 1;
  }
  return counts;
}

console.log(letterCount("aab")); // {"a":2,"b":1}
