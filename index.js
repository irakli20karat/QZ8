// #1
classifyNumber(20);

function classifyNumber(n) {
    if (n > 0) {
        console.log("Positive");
    }
    else if (n === 0) {
        console.log("Zero");
    }
    else {
        console.log("Negative");
    }

    console.log(n % 2 === 0 ? "Even" : "Odd");
}

// #2
ageGroupChecker(27);

function ageGroupChecker(n) {
    if (n >= 0 && n <= 12) {
        console.log("Child");
    }
    else if (n >= 13 && n <= 17) {
        console.log("Teen");
    }
    else if (n >= 18 && n <= 64) {
        console.log("Adult");
    }
    else if (n >= 65 && n <= 120) {
        console.log("Senior");
    }
    else {
        console.log("Invalid age");
    }
}

// #3
analyzeText("Lorem Ipsum Dolor Sit Amet");

function analyzeText(text) {
    let lowText = text.toLowerCase();
    console.log(`Text is ${lowText.length} long`);

    let vowCount = 0;
    for (c of lowText) {
        switch (c) {
            case 'a':
            case 'e':
            case 'i':
            case 'o':
            case 'u':
                vowCount++;
        }
    }

    console.log(`Text contains ${vowCount} vowel(s)`);
}


// #4
fizzBuzz();

function fizzBuzz() {
    for (let i = 1; i < 50; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log("Fizz");
        }
        else if (i % 5 === 0) {
            console.log("Buzz");
        }
        else {
            console.log(isPrime(i) ? "Prime" : i);
        }
    }
}

function isPrime(n) {
    for (let i = n - 1; i > 1; i--) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}

///
console.log(`\n\n\n\n`);
///

// #5
const user = {
    name: "Nugo",
    scores: [10, 20, 30, 40]
};

function average(o) {
    const scores = o.scores;
    let avg = 0;

    for (n of scores) {
        avg += n;
    }
    avg = avg / scores.length;

    if (avg >= 25) {
        o.passed = true;
    }

    console.log(o);
}

average(user);


// #6
let calc = (a, b, type) => {
    switch (type) {
        case "add":
            return a + b;
        case "sub":
            return a - b;
        case "mul":
            return a * b;
        default:
            return "Invalid";
    }
}

console.log(calc(9, 10, "add"));
console.log(calc(9, 10, "sub"));
console.log(calc(9, 10, "mul"));

// #7
let ContainsNum = s => {
    for (c of s) {
        if(Number(c) == c) {
            return true;
        }
    }
    return false;
}

let ContainsUppercase = s => {
    for (c of s) {
        if(c.charCodeAt(0) >= 65 && c.charCodeAt(0) <= 90) {
            return true;
        }
    }
    return false;
}

function validatePassword(password) {
    if (password.length >= 8 && ContainsNum(password) && ContainsUppercase(password) && !password.includes(' ')) {
        return true;
    }
    return false;
}

let pw1 = "tag-Htff";
let pw2 = "un1j-Htff";
let pw3 = "sh1rtPW";

console.log(pw1, validatePassword(pw1));
console.log(pw2, validatePassword(pw2));
console.log(pw3, validatePassword(pw3));
