let userScore = 0;
let computerScore = 0;
let userChoice;
let choices = ['rock', 'paper', 'scissors'];
let emojis = { 'rock': '🪨', 'paper': '📃', 'scissors': '✂️' };

function game() {
    let computerChoice = choices[Math.floor(Math.random() * 3)];//0-2
    let result = '';

    if (userChoice === computerChoice) {
        result = 'Its a tie 🤝', 'Try again 💕'
    }
    else if (userChoice === 'rock' && computerChoice === 'scissors' ||
        userChoice === 'paper' && computerChoice === 'rock' ||
        userChoice === 'scissors' && computerChoice === 'paper') {
        result = `You Win!🎉 you choose ${emojis[userChoice]}and computer choose${emojis[computerChoice]}`;
        userScore++;
    }//template literals = `` , ${}
    else {
        result = `Computer Wins !🎉 Computerchoose ${emojis[computerChoice]}and you choose${emojis[userChoice]}`;
        computerScore++;
    }
    document.getElementById('result').innerHTML = result;
    document.getElementById('score').innerHTML = `score: you -  ${userScore} , computer: -  ${computerScore}`;
}