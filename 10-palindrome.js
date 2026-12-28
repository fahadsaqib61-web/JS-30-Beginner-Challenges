// Challenge 10: Check if a word is the same backwards

function isPalindrome(text) {
  const reversed = text.split("").reverse().join("");
  return text === reversed;
}

console.log(isPalindrome("madam")); // true
