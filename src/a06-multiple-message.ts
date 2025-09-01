const sendMessages = (callback: (message: string) => unknown) => {
  setTimeout(() => {
    callback("First message");
  }, 1000);

  setTimeout(() => {
    callback("Second message");
  }, 2000);

  setTimeout(() => {
    callback("Third message");
  }, 3000);
}

sendMessages((message) => {
  console.log(message);
});