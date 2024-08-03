
function getComputerChoice() {
    let options = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * options.length)

    let choice = options [randomIndex]
    
    console.log (choice);
}

getComputerChoice();