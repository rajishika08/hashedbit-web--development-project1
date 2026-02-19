//Q10) Write a function to reverse a string. Input - Hello Outpur - olleH

function reverseString(str) {
    let result = "";

    for (let i = str.length - 1; i >= 0; i--) {
        result = result + str[i];
    }

    return result;
}

// Example
console.log(reverseString("Hello"));
