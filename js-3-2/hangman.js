// ב
const word = "apple";
let hiddenWord = "";
let numberOfTries = 0;
let startDate;
function start() {
    startDate=new Date();
    hiddenWord = "_".repeat(word.length);
    render();
}
function renderWord() {
    document.body.innerHTML += `<p>${hiddenWord.split("").join(" ")}</p>`;
}
function renderImage() {
    document.body.innerHTML += `<img src="images/${numberOfTries}.svg">`;
}
function renderKeyboard() {
    let btns = "";
    for (let i = 'z'.charCodeAt(0); i >= 'a'.charCodeAt(0); i--) {
        const letter = String.fromCharCode(i);
        const btn = `<button onclick="chooseLetter('${letter}')">${letter}</button>`;
        btns += btn;
    }
    document.body.innerHTML += btns;
}
function render() {
    document.body.innerHTML = '';
    renderImage();
    if (hiddenWord != word && numberOfTries < 7) {
        renderWord();
        renderKeyboard();
    }
    else if (hiddenWord != word && numberOfTries >= 7)
        document.body.innerHTML += `<h1>נפסלת במשחק, המילה היא: ${word}. משך המשחק: ${formatDuration(secondsFromDate(startDate))}</h1>`;
    else
        document.body.innerHTML += `<h1>כל הכבוד! נצחת במשחק, המילה היא: ${word}. משך המשחק: ${formatDuration(secondsFromDate(startDate))}</h1>`;
}
function chooseLetter(letter) {
    const lowWord = word.toLowerCase();
    const lowLetter = letter.toLowerCase();

    if (!lowWord.includes(lowLetter)) {
        numberOfTries++;
    }
    else {
        for (let i = 0; i < word.length; i++) {
            if (lowWord.charAt(i) == lowLetter) {
                hiddenWord = hiddenWord.slice(0, i) +
                    word.charAt(i) +
                    hiddenWord.slice(i + 1);
            }
        }
    }
    render();
}
const MILLISECONDS_IN_SECOND = 1000;

function secondsFromDate(date){
    const now = new Date();
    const difference = now - date;
    return Math.floor(difference / MILLISECONDS_IN_SECOND);
}
const SECONDS_IN_MINUTE = 60;
function formatDuration(seconds){
    const minutes = Math.floor(seconds / SECONDS_IN_MINUTE);
    const remainingSeconds = seconds % SECONDS_IN_MINUTE;
    let result = "";
    if (minutes == 1)
        result = "דקה";
    else if (minutes > 1)
        result = minutes + " דקות";

    if (remainingSeconds == 1) {
        if (result != "")
            result += " ו-";
        result += "שנייה";
    }
    else if (remainingSeconds > 1) {
        if (result != "")
            result += " ו-";
        result += remainingSeconds + " שניות";
    }

    if (result == "")
        result = "0 שניות";

    return result;
}
start();