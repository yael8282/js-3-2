// ב
const words = ["apple", "banana", "orange", "grape", "melon",
               "peach", "cherry", "lemon", "mango", "kiwi"];
let word="";
let hiddenWord = "";
let guessedLetters =[];
let numberOfTries = 0;
let startDate;
function start() {
    if (words.length == 0) {
        document.body.innerHTML = "<h1>נגמרו המילים!</h1>";
        return;
    }
    numberOfTries = 0;
    guessedLetters = [];
    startDate = new Date();
    let randomIndex = Math.floor(Math.random() * words.length);
    word = words[randomIndex];
    words.splice(randomIndex, 1);
    hiddenWord = "_".repeat(word.length);
    render();
}
function renderWord() {
    document.body.innerHTML += `<p class="word">${hiddenWord.split("").join(" ")}</p>`;
}
function renderImage() {
    document.body.innerHTML += `<img class="gallows" src="images/${numberOfTries}.svg">`;
}
function renderKeyboard() {
    let btns = "";

    for (let i = 'a'.charCodeAt(0); i <= 'z'.charCodeAt(0); i++) {
        const letter = String.fromCharCode(i);

        const disabled = guessedLetters.includes(letter) ? "disabled" : "";

        const btn = `<button class="key" ${disabled} onclick="chooseLetter('${letter}')">${letter}</button>`;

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
    else if (hiddenWord != word && numberOfTries >= 7) {
        document.body.innerHTML +=
            `<h2 class="result lose">נפסלת במשחק, המילה היא: ${word}. משך המשחק: ${formatDuration(secondsFromDate(startDate))}</h2>`;

        document.body.innerHTML +=
            `<button class="new-game" onclick="start()">משחק חדש</button>`;
    }
    else {
        document.body.innerHTML +=
            `<h2 class="result win">כל הכבוד! ניצחת במשחק, המילה היא: ${word}. משך המשחק: ${formatDuration(secondsFromDate(startDate))}</h2>`;

        document.body.innerHTML +=
            `<button class="new-game" onclick="start()">משחק חדש</button>`;
    }
}
function chooseLetter(letter) {
    const lowWord = word.toLowerCase();
    const lowLetter = letter.toLowerCase();

    guessedLetters.push(lowLetter);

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