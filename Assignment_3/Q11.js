let students = {
    student1: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student2: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student3: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    }
};

let result = {};

// convert object to array and loop
Object.keys(students).forEach(function(key) {
    let marks = Object.values(students[key]);

    let total = marks.reduce(function(sum, value) {
        return sum + value;
    }, 0);

    let average = Math.floor(total / marks.length);

    result[key] = {
        average: average
    };
});

console.log(JSON.stringify(result, null, 2));

