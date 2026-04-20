document.getElementById('rock').addEventListener('click', () => playGame('rock'));
document.getElementById('paper').addEventListener('click', () => playGame('paper'));
document.getElementById('scissors').addEventListener('click', () => playGame('scissors'));
function playGame(userChoice) {
const choices = ['rock', 'paper', 'scissors'];
const computerChoice = choices[Math.floor(Math.random() * 3)];
const result = determineWinner(userChoice, computerChoice);
animateResult(userChoice, computerChoice, result);
}
function determineWinner(userChoice,
computerChoice) { if (userChoice ===
computerChoice) {
return "It's a tie!";
}
if ((userChoice === 'rock' && computerChoice ===
'scissors') || (userChoice === 'scissors' && computerChoice
=== 'paper') || (userChoice === 'paper' && computerChoice
=== 'rock')) { return "You win!";
}
return "You lose!";
}
function animateResult(userChoice, computerChoice, result) {
const resultElement = document.getElementById('result');
resultElement.innerHTML = `You chose ${userChoice}. Computer chose
${computerChoice}.
<strong>${result}</strong>`;
// Here you can add more animations for the result display
}