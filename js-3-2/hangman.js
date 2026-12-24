// ב
const word = "apple";
let hiddenWord = "";
let numberOfTries = 0;
function start() {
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
        document.body.innerHTML += `<h1>נפסלת במשחק, המילה היא: ${word}</h1>`;
    else
        document.body.innerHTML += `<h1>כל הכבוד! נצחת במשחק, המילה היא: ${word}</h1>`;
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
start();