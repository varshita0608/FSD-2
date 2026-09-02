// //anpnymous function
// (function() {
//     console.log("This is an anonymous function");
// })();
console.log(one(2));
function one(n) {
    return (n+1);
}
const two = function(n) {
    return (n+2);
}
console.log(two(2));

console.log(one(2));
console.log(two(2));