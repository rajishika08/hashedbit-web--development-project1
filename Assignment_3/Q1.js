// Array of Indian states
let states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Tamil Nadu",
    "Telangana",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal"
];

// Remove states starting with vowels
let result = states.filter(function(state) {
    let firstChar = state[0].toLowerCase();

    return firstChar !== 'a' &&
           firstChar !== 'e' &&
           firstChar !== 'i' &&
           firstChar !== 'o' &&
           firstChar !== 'u';
});

console.log(result);
