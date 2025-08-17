# Generate Parentheses

## Problem Description

Given `n` pairs of parentheses, write a function to generate all combinations of well-formed parentheses.

## Examples

```
Input: n = 1
Output: ["()"]

Input: n = 2
Output: ["(())", "()()"]

Input: n = 3
Output: ["((()))", "(()())", "(())()", "()(())", "()()()"]
```

## Solution Approach

This solution uses a **backtracking** approach with the following key insights:

1. **Well-formed parentheses constraint**: At any point, the number of closing parentheses cannot exceed the number of opening parentheses
2. **Length constraint**: The final string must have exactly `2n` characters
3. **Recursive generation**: We build the string character by character, making choices at each step

### Algorithm Steps

1. Start with an opening parenthesis `"("`
2. At each step, we have two choices:
   - Add an opening parenthesis `"("` if we haven't used all `n` opening parentheses
   - Add a closing parenthesis `")"` if the count of closing parentheses is less than opening parentheses
3. Continue until the string reaches length `2n`
4. Collect all valid combinations

### Time Complexity

- **Time**: O(4^n / √n) - This is the Catalan number, which represents the number of valid parentheses combinations
- **Space**: O(n) - The recursion depth is at most `2n`

## Code Implementation

```javascript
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
}

var generateParenthesis = function(n) {
  const results = [];
  backtrack("(", 1, 0, n, results);
  return results;
};
```

## Usage

```javascript
// Generate all valid parentheses combinations for n = 2
const result = generateParenthesis(2);
console.log(result); // ["(())", "()()"]

// Generate all valid parentheses combinations for n = 3
const result2 = generateParenthesis(3);
console.log(result2); // ["((()))", "(()())", "(())()", "()(())", "()()()"]
```
