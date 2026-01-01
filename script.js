// Операторы и выражения в JavaScript:

// Задания 1
function sum (a, b) {
    return console.log(a + b);
}
sum(5, 10);


// Задания 2
function arr (a, b) {
    return console.log(a * b);
}
arr(2, 10);


// Задания 3
function checkNumber(num) {
    if (num > 0) {
        console.log("Число положительное");
    } else {
        console.log("Число отрицательное");
    }
}
checkNumber(-1);


// Задания 4
let a = 5;
let b = 3;

let w = a + b;
console.log(w);
let q = a - b;
console.log(q);
let r = a * b;
console.log(r);
let e = a / b;
console.log(e);


// Задания 5
let x = true;
let y = false;

let m = x < y;
console.log(m);
let c = x > y;
console.log(c);
let d = x == y;
console.log(d);
let t = x != y;
console.log(t);


// Задания 6
let adminAge = 20;

if (adminAge > 30) {
    console.log("ребенок");
} else {
    console.log("взрослый");
}


// Задания 7
function square(a, b) {
    console.log(a ** b);
}

square(3, 5);


// Задания 8
let counter = 0;

counter+= 5;
counter-= 2;
counter*= 4;
counter/= 2;
console.log(counter);


// Задания 9
let text = "islam";
let tey = 5;

const f = (text == tey);
console.log(f);
const g = (text != tey);
console.log(g);


// Задания 10
function sumArray(numbers) {
    let sum = 0;

    for(let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    return sum;
} 

const squares = [1, 2, 3, 4, 5];
console.log(sumArray(squares));


// Задания 11
let age = 20;
let isAdult = age >= 18 ? true : false;
console.log(isAdult);

// Условные операторы и циклы в JavaScript:

// Задания 1
let userAge = 18;
const user = prompt("Ведите ваш Возраст");

let res = (user >= userAge) ? console.log("Вы можете пройти на тестирование по вождение") : console.log("Возраст должен быть не менее 18 лет");


// Задания 2
let line = "";
const userLine = prompt("Ведите строку");

let result = (line === userLine) ? console.log("Вы ввели правильную строку") : console.log("Вы ввели не правильную строку");


// Функции и их использование в JavaScript:
// Задания 1
function sumNamder (k, z) {
    return console.log(k * z);
}
sumNamder(5, 10);


// Задания 2
function stringLength(h) {
    return h.length;
}
let myString = "Привет, мир!";
let length = stringLength(myString);
console.log(length);


// Задания 3
function operNamder (y, u) {
    return console.log(y * u);
}
operNamder(2, 20);


// Задания 4
function squareArray (numbers) {
    const res = [];

    for(let i = 0; i < numbers.length; i++) {
        res.push(numbers[i] * 2);
    }

    return res;
}

const ar = squareArray([1, 2, 3, 4, 5]);

console.log(ar)