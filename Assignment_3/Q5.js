// Write a function to replace wrong word with correct word in any sentance.
//Like this - correctfn(string, wrong, correct)
//Use string.replace in function.

function correctfn(sentence, wrong, correct) {
    return sentence.replace(wrong, correct);
}

// Example
let str = "I lovee my India";
let result = correctfn(str, "lovee", "love");

console.log(result);


