/*Question 1: Basic Jest Test*/

const square = require('./square');

describe('Practice Test', () => {
  test('square(4) should return 16', () => {
    expect(square(4)).toBe(16);
  });
});

/*Question2:
    Task:Explain in your own words what the expect function and the toBe matcher do in a Jest test. 
    Why are these assertions important when writing tests?
    
    - The expect function is used to create an assertion about the result of a function or operation. 
    It takes a value and allows you to chain a matcher to compare it against an expected value.
    - The toBe matcher is a specific type of comparison that checks if the received value is exactly equal to 
    the expected value, using strict equality (===).*/
    
/*Question3: 
    Task: List one key benefit of unit testing in the software development process, especially in terms of catching bugs early.

    Unit tests help catch bugs early in the development process, before the code is integrated into the larger system. 
    This prevents small issues from evolving into major problems later, saving time and reducing debugging effort.
    By testing individual functions or components independently, developers can quickly identify and resolve errors 
    before they impact other parts of the application. */

/*Question 4: Testing for Exceptions*/
test('Input must be non-negative"', () => {
    expect(() => square(-3)).toThrow("Input must be non-negative");
});



