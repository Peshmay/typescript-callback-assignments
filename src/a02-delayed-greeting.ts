//Delayed Greeting

const sayHelloLater = (callback: (greeting: string) => unknown) => {
  setTimeout(() => {
    callback("Hi, I am late!");
  }, 2000);
}

sayHelloLater((greeting) => {
  console.log(greeting);
});