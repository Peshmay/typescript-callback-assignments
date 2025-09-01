const step1 = (next: () => unknown) => {
    setTimeout(() => {
        console.log("Step 1 done");
        next();
    }, 1000);
}

const step2 = (next: () => unknown) => {
    setTimeout(() => {
        console.log("Step 2 done");
        next();
    }, 1000);
}

const step3 = (next: () => unknown) => {
    setTimeout(() => {
        console.log("Step 3 done");
        next();
    }, 1000);
};
step1(() => {
    step2(() => {
        step3(() => {
            console.log("All steps done");
        });
    });
}); 

