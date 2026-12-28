// Challenge 28: Check if an object has a key

function hasKey(obj, key) {
  return Object.keys(obj).includes(key);
}

console.log(hasKey({ a: 1 }, "a")); // true
