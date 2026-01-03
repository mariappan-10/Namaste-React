const { sum } = require("../sum");

test("Sum function adds two numbers correctly", () => {
  const result = sum(2, 3);

  // Assert
  expect(result).toBe(5);
});
