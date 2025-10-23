const addBtn = document.getElementById("add-btn");
const subtractBtn = document.getElementById("subtract-btn");
const multiplyBtn = document.getElementById("multiply-btn");
const divideBtn = document.getElementById("divide-btn");
const computeBtn = document.getElementById("compute-btn");
const resetBtn = document.getElementById("reset-btn");

const inputA = document.getElementById("input-a");
const operand = document.getElementById("operand");
const inputB = document.getElementById("input-b");

const resultant = document.getElementById("result");

addBtn.addEventListener("click", compute("+"));
subtractBtn.addEventListener("click", compute("-"));
multiplyBtn.addEventListener("click", compute("*"));
divideBtn.addEventListener("click", compute("/"));
// computeBtn.addEventListener("click", compute);
// resetBtn.addEventListener("click", reset);

let value;

/*
function add() {
    operand.innerText = "+";  
    value = inputA + inputB;
    console.log(value);
    result(value);
};

function subtract() {
    operand.innerText = "–";
    value = inputA - inputB;
    result(value);
};

function multiply() {
    operand.innerText = "*";
    value = inputA * inputB;
    result(value);
};

function divide() {
    operand.innerText = "÷";
    value = inputA / inputB;
    result(value);
};
*/

function compute(operation) {
    if (operation === "+") {
        value = inputA.value + inputB.value;
    } else if (operation === "-") {
        value = inputA.value - inputB.value;
    } else if (operation === "*") {
        value = inputA.value * inputB.value;
    } else if (operation === "/") {
        value = inputA.value / inputB.value;
    } else {
        value = "Error Occurred";
    }
    result(value);
}

function result(value) {
    resultant.innerText = value;
}