// Challenge 11: Count the vowels in a string

function countVowels(text) {
  let count = 0;
  for (const letter of text.toLowerCase()) {
    if ("aeiou".includes(letter)) count++;
  }
  return count;
}

console.log(countVowels("hello")); // 2
