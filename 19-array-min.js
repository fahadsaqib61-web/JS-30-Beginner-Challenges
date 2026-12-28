// Challenge 19: Find the smallest number in an array

function findMin(numbers) {
  let min = numbers[0];
  for (const n of numbers) {
    if (n < min) min = n;
  }
  return min;
}

console.log(findMin([4, 9, 2])); // 2
