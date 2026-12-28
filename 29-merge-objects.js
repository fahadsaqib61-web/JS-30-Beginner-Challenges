// Challenge 29: Join two objects into one

function mergeObjects(first, second) {
  return { ...first, ...second };
}

console.log(mergeObjects({ a: 1 }, { b: 2 })); // {"a":1,"b":2}
