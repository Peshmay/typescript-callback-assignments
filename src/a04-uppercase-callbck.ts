//Uppercase callback
const toUpperCase = (text: string, callback: (upper: string) => unknown) => {
  const result = text.toUpperCase();
  callback(result);
}

toUpperCase("patience",
     (upper) => {
  console.log("Uppercase:", upper);
});