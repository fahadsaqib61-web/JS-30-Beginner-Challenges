// Challenge 24: Sort numbers from small to big

function sortNumbers(numbers) {
  return [...numbers].sort((a, b) => a - b);
}

console.log(sortNumbers([3, 1, 2])); // [1,2,3]
