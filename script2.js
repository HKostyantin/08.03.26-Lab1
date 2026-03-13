"use strict"
{ //обгорнуто, бо resultOut реагує в іншому файлі та зміна назви не допомагає
const textInput = document.querySelector("#textInput");
const countBtn  = document.querySelector(".btn2");
const resultOut = document.querySelector("#result2");

const EMPTY_TXT = "Введіть текст";
//ТЕСТ КІЛЬКОСТІ СЛІВ
const countWords = (text) =>
    text
        .split(" ")
        .reduce((total, word) => /[a-zA-Za-яА-ЯіІїЇєЄ]/.test(word) ? total + 1 : total, 0);


const isEmpty = (text) => text.trim() === "";

function handleWordCount() {
    const text = textInput.value.trim();

    if (isEmpty(text)) {
        resultOut.innerHTML = EMPTY_TXT;
        return;
    }

    const wordCount = countWords(text);
    resultOut.innerHTML = `Кількість слів: ${wordCount}`;
}

countBtn.addEventListener("click", handleWordCount);

}