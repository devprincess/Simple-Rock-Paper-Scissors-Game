//GETTING ALL DOM ELEMENTS
const allButtons = document.querySelectorAll('button');
const resultText = document.getElementById('result');
const usersScore = document.getElementById('user-score')
const computersScore = document.getElementById('computer-score');

//SET DEFAULT SCORES
let userScore = 0;
let computerScore = 0;

//BUTTOM CLICK FUNCTION
allButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const result = playRound(button.id, computerPlay());
    resultText.textContent = result;
    console.log(resultText);
  });
});

//COMPUTER PLAY FUNCTION
function computerPlay() {
  const choices = ["rock", "paper", "scissors"];
  const randomChoice = Math.floor(Math.random() * choices.length);
  return choices[randomChoice];
}

//CONDITIONS
function playRound(playerSelection, computerSelection) {
  if (playerSelection === computerSelection) {
    return "It's a tie!";
  } else if (
    (playerSelection === "rock" && computerSelection === "scissors") ||
    (playerSelection === "paper" && computerSelection === "rock") ||
    (playerSelection === "scissors" && computerSelection === "paper")
  ) {
    userScore++;
    usersScore.textContent = userScore;
    return "You win! " + playerSelection + " beats " + computerSelection;
  } else {
    computerScore++;
    computersScore.textContent = computerScore;
    return "You lose! " + computerSelection + " beats " + playerSelection;
  }
}