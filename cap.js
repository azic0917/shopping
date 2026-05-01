/* Asynchronous functions: Callback vs Async vs Promise

    DEFINE         CALL
    callback       callback
    async/await    then/catch & async/await
    promise        then/catch & async/await

*/

/*
// callback
function division(a, b, callback) {
    if(b === 0) {
        callback("Not divided by zero", null);
    } else {
        callback(null, a % b);
    }
}

// console.log("passed here A")
const result = division(10, 3, function (err, data) {
    if(err) console.log("ERROR:", err);
    else {
        // setTimeout(function() {
        setInterval(function() {
            // console.log("passed here B");
            console.log("RESULT:", data);
            console.log("...");
        }, 2000);
        
    }
});
// console.log("passed here C");
*/

/*
// async
async function division(a, b) {
    if(b === 0) {
        throw new Error("Not divided by zero", null);
    } else {
        setInterval(function() {
            return a % b;
        }, 2000)
    }
}

division(10, 3).then(data => {
    console.log("Result:", data);
    console.log("....");
}).catch(err => {
    console.log("Error division:", err);
});
*/


// Define
async function division(a, b) {
    if(b === 0) {
        throw new Error("Not divided by zero");
    } else {
        return a % b;
    }
}

async function run() {

    let result = await division(10, 3);
    console.log("result one:", result);

    result = await division(10, 4);
    console.log("result two:", result);

    result = await division(20, 7);
    console.log("result three:", result);
}
run();