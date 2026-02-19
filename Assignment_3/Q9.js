//Q9) Write a function to count the number of words in a paragraph.

function countWords(paragraph) {
    let words = paragraph.trim().split(" ");
    let count = 0;

    for (let i = 0; i < words.length; i++) {
        if (words[i] !== "") {
            count++;
        }
    }

    return count;
}

// Example
let para = "India is my beautiful country";
console.log(countWords(para));
