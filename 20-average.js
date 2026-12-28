// Challenge 20: Find the average of an array

function average(numbers) {
  let total = 0;
  for (const n of numbers) {
    total = total + n;
  }
  return total / numbers.length;
}

console.log(average([2, 4, 6])); // 4
