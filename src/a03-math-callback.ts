//Math callback
const addNumbers = (a: number, b: number, callback: (result: number) => unknown) => {
  const result = a + b;
  callback(result);
}

addNumbers(14, 30, (result) => {
  console.log("Result:", result);
});