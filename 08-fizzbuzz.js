// Challenge 8: FizzBuzz: 3 is Fizz, 5 is Buzz, both is FizzBuzz

function fizzBuzz(n) {
  if (n % 15 === 0) return "FizzBuzz";
  if (n % 3 === 0) return "Fizz";
  if (n % 5 === 0) return "Buzz";
  return n;
}

console.log(fizzBuzz(15)); // "FizzBuzz"
