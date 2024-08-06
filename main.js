
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let options = ["ROCK", "PAPER", "SCISSORS"];
    let randomIndex = Math.floor(Math.random() * options.length)

    let choice = options [randomIndex]
    
    console.log (choice);
}

getComputerChoice();
getHumanChoice();
function getHumanChoice() {
    let choice = prompt("Rock, Paper or Scissors ?")
    choice = choice.toUpperCase() ;

    if (choice !== "ROCK" && choice !== "PAPER" && choice !== "SCISSORS" ) {
        alert("Invalid Choice. Enter Again.")
        return getHumanChoice() 
    }
    console.log (choice) ;
    
}

