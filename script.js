function getComputerChoice() {
  let randomNumber = Math.random() * 3;

  if (randomNumber < 1) 
    return "rock";
  else if (randomNumber < 2) 
    return "paper";
  else 
    return "scissors";
}

function getHumanChoice() {
  return prompt("rock, paper or scissors?");
}

let selectionComputer = getComputerChoice();
let selectionHuman = getHumanChoice().toLowerCase();
let scoreComputer = 0;
let scoreHuman = 0;

function compareChoice(computer, human) {
  console.log("Computer:", computer);
  console.log("Human:", human);

  if (computer === human)
    return "It's a tie, please play again";
  else if (
    (human === "rock" && computer === "scissors") ||
    (human === "scissors" && computer === "paper") ||
    (human === "paper" && computer === "rock")
  ) {
    scoreHuman ++;
    return "You win!";
  }
  else {
    scoreComputer ++;
    return "The computer wins";
  }
}
function playRound() {
  let computer = getComputerChoice();
  let human = getHumanChoice();
  console.log(compareChoice(computer, human));
}

function entireGame() {
 for(let round = 1; round <= 5; round ++) {
  playRound();
 }
  if (scoreComputer<scoreHuman)
    return ("The player wins the entire game");
  else if (scoreComputer === scoreHuman) {
    return ("The game is a tie")
  }
  else
    return ("The computer wins the entire game");
}

console.log(entireGame());