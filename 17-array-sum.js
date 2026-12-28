// Challenge 17: Add all numbers in an array

function arraySum(numbers) {
  let total = 0;
  for (const n of numbers) {
    total = total + n;
  }
  return total;
}

console.log(arraySum([1, 2, 3])); // 6
