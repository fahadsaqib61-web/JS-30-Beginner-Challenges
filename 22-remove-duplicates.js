// Challenge 22: Remove duplicate values from an array

function removeDuplicates(items) {
  return [...new Set(items)];
}

console.log(removeDuplicates([1, 1, 2])); // [1,2]
