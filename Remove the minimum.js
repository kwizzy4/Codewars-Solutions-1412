function removeSmallest(numbers) {
  let index = numbers.indexOf(Math.min(...numbers));
  return numbers.filter((_, i) => i !== index);
}
