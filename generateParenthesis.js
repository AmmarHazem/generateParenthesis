/**
 * @param {number} n
 * @return {string[]}
 */

function backtrack(current, openCount, closeCount, n, results) {
  if (current.length === n * 2) {
    results.push(current);
    return;
  }
  if (openCount < n) {
    backtrack(current + "(", openCount + 1, closeCount, n, results);
  }
  if (closeCount < openCount) {
    backtrack(current + ")", openCount, closeCount + 1, n, results);
  }
  return;
}

var generateParenthesis = function (n) {
  const results = [];
  backtrack("(", 1, 0, n, results);
  return results;
};
