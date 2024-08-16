
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let options = ["ROCK", "PAPER", "SCISSORS"];
    let randomIndex = Math.floor(Math.random() * options.length)

    let choice = options [randomIndex]
    
    return choice;
}

    function playRound(humanChoice) {

        let computerChoice = getComputerChoice();
        const resultDiv = document.getElementById('results') ;

        let result = "" ;

        if (humanChoice === computerChoice) {
            result = "It's a draw"
        }
        else if (humanChoice === "ROCK" && computerChoice === "SCISSORS") {
            result = "You win! Rock beats Scissors"
            humanScore++;
        }
        else if (humanChoice === "ROCK" && computerChoice === "PAPER") {
            result = "You lose! Paper beats Rock"
            computerScore++;
        }
        else if (humanChoice === "PAPER" && computerChoice === "ROCK") {
            result = "You Win! Paper beats Rock"
            humanScore++;
        }
        else if (humanChoice === "PAPER" && computerChoice === "SCISSORS") {
            result =  ("You lose! Paper loses to Scissors")
            computerScore++;
        }
        else if (humanChoice === "SCISSORS" && computerChoice === "PAPER") {
            result =  ("You Win! Scissors beat Paper")
            humanScore++;
        }
        else if (humanChoice === "SCISSORS" && computerChoice === "ROCK") {
            result =  ("You lose! Rock beats Scissors")
            computerScore++;
        }

        resultDiv.innerHTML = `Human chose: ${humanChoice}<br>Computer chose: ${computerChoice}<br> <br>` 
        + result + `<br> Human: ${humanScore}, Computer: ${computerScore}`

        winner() ;
    }

function winner() {
    const resultDiv = document.getElementById('results');

    if (humanScore === 5) {
                resultDiv.innerHTML =  `<br> Human: ${humanScore}, Computer: ${computerScore}` + "<br> Congrats! You are the winner. Reload the page to Play Again.";
                
                rock.disabled = true;
                paper.disabled = true;
                scissors.disabled = true;
            }
            else if (computerScore === 5) {
                resultDiv.innerHTML =  `<br> Human: ${humanScore}, Computer: ${computerScore}` + "<br> You Lost! Computer is the winner. Reload the page to Play Again.";
                
                rock.disabled = true;
                paper.disabled = true;
                scissors.disabled = true;
            }
}

const rock = document.getElementById('rock')
const paper = document.getElementById('paper')
const scissors = document.getElementById('scissors')

rock.addEventListener('click', () => playRound("ROCK"))
paper.addEventListener('click', () => playRound("PAPER"))
scissors.addEventListener('click', () => playRound("SCISSORS"))