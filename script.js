// import Math;

const addBtn = document.getElementById("add-btn");
const subtractBtn = document.getElementById("subtract-btn");
const multiplyBtn = document.getElementById("multiply-btn");
const divideBtn = document.getElementById("divide-btn");

const inputA = document.getElementById("input-a");
const operand = document.getElementById("operand");
const inputB = document.getElementById("input-b");

const resultant = document.getElementById("result");

addBtn.addEventListener("click", add);
subtractBtn.addEventListener("click", subtract);
multiplyBtn.addEventListener("click", multiply);
divideBtn.addEventListener("click", divide);

function add() {
    operand.innerText = "+";  
    value = Number(inputA.value) + Number(inputB.value);
    result(value);
};

function subtract() {
    operand.innerText = "–";
    value = Number(inputA.value) - Number(inputB.value);
    result(value);
};

function multiply() {
    operand.innerText = "*";
    value = Number(inputA.value) * Number(inputB.value);
    result(value);
};

function divide() {
    operand.innerText = "÷";
    value = Number(inputA.value) / Number(inputB.value);
    result((value).toFixed(2));
};

function result(value) {
    resultant.innerText = value;
}