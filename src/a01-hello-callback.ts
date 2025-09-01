//Hello Callback assignment

const printHello = (callback: (msg: string) => unknown) => {
  callback("Hello from callback!");
}

printHello((message) => {
  console.log(message);
});



