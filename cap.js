/* Asynchronous functions: Callback vs Async vs Promise

    DEFINE         CALL
    callback       callback
    async/await    then/catch
    promise        then/catch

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


// Promise
function division(a, b) {
    return new Promise((resolve, reject) => {
        if(b === 0) {
            reject("Not divided by zero");
        } else {
            setInterval(function() {
                resolve(a % b);
            }, 5000);
        }
    })
}

division(10, 3).then(data => {
    console.log("Result:", data);
    console.log("....");

    division(10, 4).then(data => {
        console.log("Result:", data);
        console.log("....");

        division(20, 7).then(data => {
            console.log("Result:", data);
            console.log("....");
        }).catch(err => {
            console.log("Error division:", err);
        });
    }).catch(err => {
        console.log("Error division:", err);
    });
}).catch(err => {
    console.log("Error division:", err);
});