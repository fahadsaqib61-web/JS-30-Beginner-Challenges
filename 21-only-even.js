// Challenge 21: Keep only the even numbers

function onlyEven(numbers) {
  return numbers.filter((n) => n % 2 === 0);
}

console.log(onlyEven([1, 2, 3, 4])); // [2,4]
