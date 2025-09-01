const calculate = (a: number, b: number, 
    operation: "add" | "subtract" | "multiply" | "divide",
    callback: (result: number) => void) => {
  let result: number;
  switch (operation) {
    case "add":
      result = a + b;
      break;
    case "subtract":
      result = a - b;
      break;
    case "multiply":
      result = a * b;
      break;
    case "divide":
      result = b !== 0 ? a / b : NaN;
      break;
    default:
      result = NaN;
  }
  callback(result);
}

console.log("Add:", calculate(20, 5, "add", (result) => {
  console.log("Result:", result);
}));
console.log("Subtract:", calculate(20, 5, "subtract", (result) => {
  console.log("Result:", result);
}));
console.log("Multiply:", calculate(20, 5, "multiply", (result) => {
  console.log("Result:", result);
}));
console.log("Divide:", calculate(20, 5, "divide", (result) => {
  console.log("Result:", result);
}));