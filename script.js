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
  document.querySelector("#rock").addEventListener("click", () => {
    playRound("rock");
  });

  document.querySelector("#paper").addEventListener("click", () => {
    playRound("paper");
  });

  document.querySelector("#scissors").addEventListener("click", () => {
    playRound("scissors");
  });
}

let scoreComputer = 0;
let scoreHuman = 0;

function compareChoice(computer, human) {
  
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
function addResult(res) {
  const divResult = document.querySelector(".results");
  const newP = document.createElement("p");
  newP.textContent = res;
  divResult.append(newP);
}
function playRound(human) {
  let computer = getComputerChoice();
  const result = compareChoice(computer, human);
  addResult(result);
  addResult("Human choice "+ human + " & therefore the score:"+ scoreHuman );
  addResult("Computer choice " + computer + " & therefore the score:"+ scoreComputer);
  finishGame(scoreComputer, scoreHuman);
}
function deleteScore() {
  document.querySelector("#delete").addEventListener("click", () => {
    scoreComputer = 0;
    scoreHuman = 0;

    const divResult = document.querySelector(".results");
    const h2 = document.querySelector("h2");
    divResult.textContent = "";
    h2.textContent = "";

    addResult("Scores reset");
  });
}
function addToH2 (entry) {
const h2Spot= document.querySelector("h2");
h2Spot.textContent = entry;
  h2Spot.append();
}

function finishGame(scoreComputer, scoreHuman) {
  if(scoreComputer == 5) {
    addToH2("The computer wins the game")
  }
  else if (scoreHuman == 5) {
    addToH2("You win the game")
  }
}

getHumanChoice();

deleteScore();


