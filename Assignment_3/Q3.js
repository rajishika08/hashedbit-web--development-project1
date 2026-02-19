let string = "INDIA";

// convert string to array
let arr = string.split("");

// insert "ONES" after "IND"
arr.splice(2, 1, "D", "O", "N", "E", "S", "I", "A");

// join array back to string
let result = arr.join("");

console.log(result);
