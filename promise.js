let promise = new Promise((resolve, reject) => {

    let age = 17;

    if (age >= 18) {
        resolve("Eligible to vote");
    } else {
        reject("Not eligible to vote");
    }

});

promise
.then((result) => {
    console.log(result);
})
.catch((error) => {
    console.log(error);
});