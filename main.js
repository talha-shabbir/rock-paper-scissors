

function getComputerChoice() {
    let options = ["ROCK", "PAPER", "SCISSORS"];
    let randomIndex = Math.floor(Math.random() * options.length)

    let choice = options [randomIndex]
    
    console.log ("Computer chose", choice)
    return choice;
}

// function getHumanChoice() {
//     let choice = prompt("Rock, Paper or Scissors ?")
//     choice = choice.toUpperCase() ;

//     if (choice !== "ROCK" && choice !== "PAPER" && choice !== "SCISSORS" ) {
//         alert("Invalid Choice. Enter Again.")
//         return getHumanChoice() 
//     }
//     console.log ("You chose", choice)
//    return choice ;
// }




// function playGame() {

    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log ("It's a draw")
        }
        else if (humanChoice === "ROCK" && computerChoice === "SCISSORS") {
            console.log ("You win! Rock beats Scissors")
            humanScore++;
        }
        else if (humanChoice === "ROCK" && computerChoice === "PAPER") {
            console.log ("You lose! Paper beats Rock")
            computerScore++;
        }
        else if (humanChoice === "PAPER" && computerChoice === "ROCK") {
            console.log ("You Win! Paper beats Rock")
            humanScore++;
        }
        else if (humanChoice === "PAPER" && computerChoice === "SCISSORS") {
            console.log ("You lose! Paper loses to Scissors")
            computerScore++;
        }
        else if (humanChoice === "SCISSORS" && computerChoice === "PAPER") {
            console.log ("You Win! Scissors beat Paper")
            humanScore++;
        }
        else if (humanChoice === "SCISSORS" && computerChoice === "ROCK") {
            console.log ("You lose! Rock beats Scissors")
            computerScore++;
        }
    }

    // for (let i = 1; i <= 5; i++) {
    //     const humanSelection = getHumanChoice();
    //     const computerSelection = getComputerChoice();
    //     playRound(humanSelection, computerSelection);
    // }
    
    console.log(`Final Scores - Human: ${humanScore}, Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log ( "Congrats! You are the winner")
    }
    else if (humanScore === computerScore) { 
        console.log ("The game is a draw!")
    }
    else {
        console.log ( "You Lost! The Computer is the winner")
    }
// }

function clickButton(event) {
    const humanSelection = event.toUpperCase ;
    const computerSelection = getComputerChoice() ;

    
}

const rock = document.getElementById('rock')
const paper = document.getElementById('paper')
const scissors = document.getElementById('scissors')

rock.addEventListener('click', clickButton)
paper.addEventListener('click', clickButton)
scissors.addEventListener('click', clickButton)

playRound() ;