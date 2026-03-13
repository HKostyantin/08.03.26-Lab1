"use strict";

{
    const numInput  = document.querySelector("#moneyInput");
    const calcBtn   = document.querySelector(".btn3");
    const resultOut = document.querySelector("#result3");

    const EMPTY_MSG = "Введіть число";
    const ERROR_MSG = "Введіть невід'ємне ціле число";

    const isValid = (value) => {
        const num = Number(value);
        return !isNaN(num) && num >= 0 && value.split(".").length === 1;
    };

    const getHrnForm = (n) => {
        const lastTwo   = n % 100;
        const lastOne   = n % 10;

        if (lastTwo >= 11 && lastTwo <= 19) return "гривень";
        if (lastOne === 1)                  return "гривня";
        if (lastOne >= 2 && lastOne <= 4)   return "гривні";
        return "гривень";
    };

    function handleHryvnia() {
        const value = numInput.value.trim();

        if (!value) {
            resultOut.innerHTML = EMPTY_MSG;
            return;
        }

        if (!isValid(value)) {
            resultOut.innerHTML = ERROR_MSG;
            return;
        }

        const num  = Number(value);
        const form = getHrnForm(num);

        resultOut.innerHTML = `${num} ${form}`;
    }

    calcBtn.addEventListener("click", handleHryvnia);
}