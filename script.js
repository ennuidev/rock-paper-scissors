function getComputerChoice() {
    let compChoice = Math.floor(Math.random() * 3) + 1;

    if (compChoice == 1) {
        return "Rock";
    } else if (compChoice == 2) {
        return "Paper";
    } else if (compChoice == 3) {
        return "Scissors";
    }
}

function getHumanChoice(choice) {
    choice = prompt("Rock, paper, or scissors?");
    return choice;
}



function playGame() {
 
    let humanScore = 0;
    let computerScore = 0;

function playRound(humanChoice, computerChoice) {

    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    if (humanChoice == computerChoice) {
        console.log("It's a tie!")
    } else if ( (humanChoice == "rock" && computerChoice == "scissors") ||
                (humanChoice == "paper" && computerChoice == "rock") ||
                (humanChoice == "scissors" && computerChoice == "paper") ) {
                console.log(`You win! ${humanChoice} beats ${computerChoice}!`)
                return ++humanScore
    } else if ( (humanChoice == "rock" && computerChoice == "paper") ||
                (humanChoice == "paper" && computerChoice == "scissors") ||
                (humanChoice == "scissors" && computerChoice == "rock") ) {
                console.log(`You lose! ${computerChoice} beast ${humanChoice}!`)
                return ++computerScore
                 }         
}
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
}