// Challenge 18: Find the biggest number in an array

function findMax(numbers) {
  let max = numbers[0];
  for (const n of numbers) {
    if (n > max) max = n;
  }
  return max;
}

console.log(findMax([4, 9, 2])); // 9
