const binaryArrayToNumber = arr => {
  return arr.reduce((sum, bit) => sum * 2 + bit, 0);
};
