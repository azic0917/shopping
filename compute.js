/* callback function:
    define    call
    callback  function
*/

// define - sync
// define
function division(a, b, callback) {
    if(b === 0) {
        callback("Not divided by zero", null);
        // return "Not divided by zero";
    } else {
        callback(null, a % b);
        // return a % b;
    }
}

// call
// const result = division(10, 3);
// const result = division(7, 3);
// const result = division(7, 4);
// const result = division(7, 0, function (err, data) {
// const result = division(7, 4, function (err, data) {
const result = division(10, 0, function (err, data) {
    if(err) console.log("ERROR:", err, data);
    else {
        console.log("RESULT:", data);
        console.log("...");
    }
});

// console.log(result);