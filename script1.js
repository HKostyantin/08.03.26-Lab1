"use strict";
{
const numInput = document.querySelector("#numInput");
const calcBtn = document.querySelector(".btn1");
const resultOut = document.querySelector("#result1");

const EMPTY_MSG = "Введіть число";
const ERROR_MSG = "Помилка: Введіть натуральне число (ціле та більше 0)";

const isNatural = (value) => Number(value) > 0 && Math.floor(Number(value)) === Number(value);

const calcDigitSum = (numStr) =>
    numStr.split("").reduce((total, digit) => total + Number(digit), 0);

const calcDigitProduct = (numStr) =>
    numStr.split("").reduce((total, digit) => total * Number(digit), 1);


function Calc() {
    const value = numInput.value.trim();

    if (!value) {
        resultOut.innerHTML = EMPTY_MSG;
        return;
    }

    if (!isNatural(value)) {
        resultOut.innerHTML = ERROR_MSG;
        return;
    }

    const sum = calcDigitSum(value);
    const product = calcDigitProduct(value);

    resultOut.innerHTML = `Число ${value}: сума цифр = ${sum}, добуток цифр = ${product}`;
}

calcBtn.addEventListener("click", Calc);
}