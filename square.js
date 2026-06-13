
/*function square(n) {
    return n * n;
  }
   
  module.exports = square;*/

  // square.js (updated)
function square(n) {
    if (n < 0) {
      throw new Error("Input must be non-negative");
    }
    return n * n;
  }
   
  module.exports = square;