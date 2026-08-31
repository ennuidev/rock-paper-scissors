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

const section = document.querySelector("section")
const results = document.createElement("div");

let humanScore = 0;
let computerScore = 0;

const playerScore = document.createElement("p");
playerScore.textContent = `Your score: ${humanScore}`

const compScore = document.createElement("p");
compScore.textContent = `Computer score: ${computerScore} `

const winner = document.createElement("p");

section.appendChild(results)
section.appendChild(playerScore);
section.appendChild(compScore)
section.appendChild(winner)


function playRound(humanChoice, computerChoice) {

    
    

    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();


     if ((humanScore === 5) || (computerScore === 5 )) {
        return;
     } 


    if (humanChoice == computerChoice) {
        console.log("It's a tie!")
        results.textContent = "It's a tie!"
    } else if ( (humanChoice == "rock" && computerChoice == "scissors") ||
                (humanChoice == "paper" && computerChoice == "rock") ||
                (humanChoice == "scissors" && computerChoice == "paper") ) {
                results.textContent = `You win! ${humanChoice} beats ${computerChoice}!`
                ++humanScore;
                playerScore.textContent = `Your score: ${humanScore}`
                
                
    } else if ( (humanChoice == "rock" && computerChoice == "paper") ||
                (humanChoice == "paper" && computerChoice == "scissors") ||
                (humanChoice == "scissors" && computerChoice == "rock") ) {
                results.textContent = `You lose! ${computerChoice} beast ${humanChoice}!`
                ++computerScore
                compScore.textContent = `Computer score: ${computerScore} `
                 }         

     if ( (humanScore === 5) && (computerScore < 5)) {
        
        winner.textContent = `Winner! The player wins!`
        
        const reset = document.createElement("button");
        reset.textContent = "Reset"
        section.appendChild(reset)
        reset.addEventListener("click", () => {
            winner.textContent = ""
            reset.remove()
            humanScore = 0;
            computerScore = 0;
            playerScore.textContent = `Your score: ${humanScore}`
            compScore.textContent = `Computer score: ${computerScore} `
        
        })
        
     } else if ((computerScore === 5) && (humanScore < 5)) {
        winner.textContent = `Winner! The computer wins!`
        
        const reset = document.createElement("button");
        reset.textContent = "Reset"
        section.appendChild(reset)
        reset.addEventListener("click", () => {
            winner.textContent = ""
            reset.remove()
            humanScore = 0;
            computerScore = 0;
            playerScore.textContent = `Your score: ${humanScore}`
            compScore.textContent = `Computer score: ${computerScore} `
     })     
}}


const btn = document.querySelectorAll("button");



for (let button of btn) {
    if (button.textContent === "Rock") {
        button.addEventListener("click", () => {
            playRound("Rock", getComputerChoice()) 
        })
    } else if (button.textContent === "Paper") {
        button.addEventListener("click", () => {
            playRound("Paper", getComputerChoice())
        })
    } else if (button.textContent === "Scissors") {
        button.addEventListener("click", () => {
            playRound("Scissors", getComputerChoice());
        });
    }
}









