const downloadFile = (url: string, callback: (status: string) => unknown) => {
  setTimeout(() => {
    callback(`Downloaded data from ${url}`);
  }, 2000);
}

downloadFile("https://example.com/file.zip", (status) => {
  console.log(status);
});