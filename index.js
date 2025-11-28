//  1. Convert the string "123" to a number and add 7. (0.5 Grade)
//     Output Example: 130

function x() {
    let qq = "123"
    let yy = Number(qq)
    let ff = yy + 7
    return ff
}
console.log(x())

// 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
//   Input Example: 0
//   Output Example: "Invalid"

function a() {
    if (a) {
        console.log("Invalid");
    } else {
        console.log("valid");
    }
    return a
}
console.log(a());

// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
//  Output Example:1, 3, 5, 7, 9

function printNumbers() {
    let m = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    for (let i = 0; i < m.length; i++) {
        if (m[i] % 2 === 0) {
            continue
        }
        console.log(m[i])
    }
}
printNumbers()

// 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
//  Input Example: [1, 2, 3, 4, 5]
//  Output Example: [2,4]

function filterNumbers() {
    let w = [1, 2, 3, 4, 5]
    let n = w.filter((k) => {
        return k % 2 === 0
    });
    console.log(n)
}
filterNumbers()



// 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
//  Input Example: [1, 2, 3], [4, 5, 6]
//  Output Example: [1, 2, 3, 4, 5, 6]

function Arrays() {
    let num_1 = [1, 2, 3]
    let num_2 = [4, 5, 6]
    let result = [...num_1, ...num_2]
    console.log(result)
}
Arrays()

// 6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday). (0.5 Grade)
//  Input Example: 2
//  Output Example: “Monday”

function printDay() {
    let day_num = 2
    let day

    switch (day_num) {
        case 1:
            day = "Sunday"
            break
        case 2:
            day = "Monday"
            break
        case 3:
            day = "Tuesday"
            break
        case 4:
            day = "Wednesday"
            break
        case 5:
            day = "Thursday"
            break
        case 6:
            day = "Friday"
    }
    console.log(day)
}
printDay()


// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
//  Input: ["a", "ab", "abc"]
//  Output Example: [1, 2, 3]

function mapLength() {
    let p = ["a", "ab", "abc"]
    let o = p.map(function (h) {
        return h.length
    });
    console.log(o)
}
mapLength();


// 8. Write a function that checks if a number is divisible by 3 and 5.(0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”

function check(j) {
    if (j % 5 === 0 && j % 3 === 0) {
        console.log("Divisible by both");
    } else {
        console.log("Not Divisible by both");
    }
}
check(15)

// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
//  Input Example: 5
//  Output Example: 25

function sqNumber() {
    let r = (d) => {
        return d * d
    }
    console.log(r(5))
}
sqNumber()


// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
//  Input Example: const person = {name: 'John', age: 25}
//  Output Example: 'John is 25 years old'

function call(person) {
    let { name, age } = person
    let c = `${name} is ${age} years old`
    console.log(c);
}
person = {
    name: "john",
    age: 25
}
call(person)

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
//  Input Example: 1, 2, 3, 4, 5
//  Output Example: 15

function sum(a, b, c, d, e) {
    let total = a + b + c + d + e
    console.log(total)
}
sum(1, 2, 3, 4, 5)

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// Output Example: “Success”

function v() {
    console.log("success");
}
v()

// 13. Write a function to find the largest number in an array. (0.5 Grade)
//  Input Example: [1, 3, 7, 2, 4]
//  Output Example: 7

function l_n() {
    let f = [1, 3, 7, 2, 4]
    let max = 0
    for (let i = 0; i < f.length; i++) {
        if (f[i] > max) {
            max = f[i]
        }
    }
    console.log(max)
}
l_n()

// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
//  Input Example: name: "John", age: 30}
//  Output Example: ["name", "age"]

function t() {
    let o = {
        name: "john",
        age: 30
    }
    let u = Object.keys(o)
    console.log(u);
}
t()

// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
//  Input: "The quick brown fox"
//  Output: ["The", "quick", "brown", "fox"]

function splitWords() {
    let xx = "The quick brown fox"
    let words = xx.split("")
    console.log(words)
}
splitWords()
