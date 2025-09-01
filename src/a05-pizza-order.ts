//Pizza order
const orderPizza = (callback: (message: string) => unknown) => {
  setTimeout(() => {
    callback("Your pizza is ready!");
  }, 3000);
}

orderPizza((message) => {
  console.log(message);
});