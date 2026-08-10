let humanScore=0;
let computerScore=0
console.log("hello");
function getComputerChoice() {
    
    let numberrand=Math.floor(Math.random()*3);
    if (numberrand===0) {
        return "rock"}
        else if (numberrand===1)
            return "paper"
        else return "scissors";
}


function getHumanChoice(){

let choice=prompt("choice:");
return choice;}


function playRound(humanChoice,computerChoice){
    humanChoice=humanChoice.toLowerCase();
    if(humanChoice===computerChoice)
        console.log("It's a tie!")
    else if(humanChoice==="rock"&&computerChoice==="scissors"||humanChoice==="scissors"&&computerChoice==="paper"||
        humanChoice==="paper"&&computerChoice==="rock")
        {
            humanScore++;
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);}

        else {computerScore++;
           console.log( `You lose! ${computerChoice} beats ${humanChoice}`);
        }
} function playGame(){
    for (let i = 0; i < 5; i++) {
        let humanSelection=getHumanChoice();
        let computerSelection=getComputerChoice();
        playRound(humanSelection,computerSelection); }
        console.log(`Final Score - You: ${humanScore}, Computer: ${computerScore}`);
}playGame();
