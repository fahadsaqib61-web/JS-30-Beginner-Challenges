// Challenge 14: Find the longest word in a sentence

function longestWord(text) {
  let longest = "";
  for (const word of text.split(" ")) {
    if (word.length > longest.length) longest = word;
  }
  return longest;
}

console.log(longestWord("main karachi gaya")); // "karachi"
