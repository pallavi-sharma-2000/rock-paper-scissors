let humanScore = 0, computerScore = 0;

function getComputerChoice () {
    return Math.floor(Math.random() * 3);
}

function getHumanChoice() {
    let userInput = prompt("Enter the input: Rock/Paper/Scissors");
    return userInput;
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    let convertHumanChoiceToNumber = (humanChoice == 'rock') ? 0: ((humanChoice == 'paper') ? 1: (humanChoice == 'scissors') ? 2 : 3)

    if(convertHumanChoiceToNumber == 3) {
        console.log("Invalid Choice by the user");
    } else if(convertHumanChoiceToNumber == computerChoice){
        console.log("Match Draw!!!");
    } else {
        switch(computerChoice) {
            case 0: if(convertHumanChoiceToNumber == 1) {
                        console.log("You Win! Paper beats Rock!");
                        humanScore += 1;
                    } else {
                        console.log("You Lose! Rock beats Scissors!");
                        computerScore += 1;
                    }
                    break;
            
            case 1: if(convertHumanChoiceToNumber == 0) {
                        console.log("You Lose! Paper beats Rock!");
                        computerScore += 1;
                    } else {
                        console.log("You Win! Scissors beats Paper!");
                        humanScore += 1;
                    }
                    break;
            
            case 2: if(convertHumanChoiceToNumber == 0) {
                        console.log("You Lose! Rock beats Scissors!");
                        computerScore += 1;
                    } else {
                        console.log("You Win! Scissors beats Paper!");
                        humanScore += 1;
                    }
                    break;
            
            default: break;
        }
    }
}


(function playGame(round) {
    if(round == 0) {
        if(humanScore > computerScore) {
            console.log(`Your Score is ${humanScore} and Computer Score is ${computerScore}. You Win !!!!`);
        } else {
            console.log(`Your Score is ${humanScore} and Computer Score is ${computerScore}. You Lose :( `);
        }
        return;
    }
    else {
        let computerChoice = getComputerChoice();
        let humanChoice = getHumanChoice();
        playRound(humanChoice, computerChoice);
        round -= 1;
        playGame(round);
    }
})(5);

