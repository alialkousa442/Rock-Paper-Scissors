let humanScore = 0;
let computerScore = 0
console.log("hello");
function getComputerChoice() {

    let numberrand = Math.floor(Math.random() * 3);
    if (numberrand === 0) {
        return "rock"
    }
    else if (numberrand === 1)
        return "paper"
    else return "scissors";
}



const buttons = document.querySelector("#buttons button");
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");
const result = document.querySelector("#result");
function githandleRockClick() {
    console.log("rock");
    let computerChoice = getComputerChoice();
    playRound("rock", computerChoice);


}
function githandlePaperClick() {
    console.log("paper");
    let computerChoice = getComputerChoice();
    playRound("paper", computerChoice);
}
function githandleScissorsClick() {
    console.log("scissors");
    let computerChoice = getComputerChoice();
    playRound("scissors", computerChoice);
}
rock.addEventListener("click", githandleRockClick);
paper.addEventListener("click", githandlePaperClick);

scissors.addEventListener("click", githandleScissorsClick);




function playRound(humanChoice, computerChoice) {
    let resultMessage = "";
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === computerChoice)
        resultMessage = "It's a tie!";
    else if (humanChoice === "rock" && computerChoice === "scissors" || humanChoice === "scissors" && computerChoice === "paper" ||
        humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        resultMessage = `You win! ${humanChoice} beats ${computerChoice}`;
    }

    else {
        computerScore++;
        resultMessage = `You lose! ${computerChoice} beats ${humanChoice}`;
    }
    result.textContent = `${resultMessage} | Score: You ${humanScore} - ${computerScore} Computer`;

    if (humanScore === 5) {
        result.textContent = "You are The Winner";
        rock.disabled = true;
        paper.disabled = true;
        scissors.disabled = true;
    }
    if (computerScore === 5) {
        result.textContent = "You Are Yhe Loser";
        rock.disabled = true;
        paper.disabled = true;
        scissors.disabled = true;
    }
    return resultMessage;

}
// اجعل محتوى الـ div يحتوي على رسالة الجولة والنتيجة الحالية



