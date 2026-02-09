
const OriginalWord = "rhythm";


let arr = OriginalWord.split("");


[arr[0], arr[1]] = [arr[1], arr[0]];
[arr[2], arr[3]] = [arr[3], arr[2]];
[arr[4], arr[5]] = [arr[5], arr[4]];


const scrambledWord = arr.join("");


alert("Scrambled word: " + scrambledWord);


const guesses = [];


function checkGuess(guess) {
    if (guess === OriginalWord) {
        return true; 
    } else {
        return false; 
    }
}


let win = false;
for (let i = 0; i < 4; i++) {
    let answer = prompt("Enter the correct word (Try " + (i + 1) + " of 4):");
    guesses.push(answer);

    if (checkGuess(answer)) {
        alert("🎉 Correct! You win!");
        win = true;
        break; 
    } else {
        alert("❌ Wrong guess!");
    }
}

if (!win) {
    alert("😢 You lost! The correct word was: " + OriginalWord);
}
