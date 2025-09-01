const fetchData = (successCallback: (data: string) => void, errorCallback: (error: string) => void) => {
  setTimeout(() => {
    const success = Math.random() > 0.5;
    if (success) {
      successCallback("Data fetched successfully!");
    } else {
      errorCallback("Error fetching data.");
    }
  }, 2000);
}

fetchData(
  (data) => {
    console.log("Success:", data);
  },
  (error) => {
    console.error("Error:", error);
  }
);