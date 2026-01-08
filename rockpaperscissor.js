let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userPoint = document.querySelector("#User-Score");
const CompPoint = document.querySelector("#Computer-Score");



const getCompChoice = () => {
    const options = ["Rock","Paper","Scissor"];
    const random = Math.floor(Math.random()*3);
    return options[random];
}

const drawGame = () => {
    msg.innerText = "Game Draw!";
    msg.style.backgroundColor="Yellow";
}

const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin===true){
        userScore++;
        userPoint.innerText=userScore;
       msg.innerText = `You win!.  your ${userChoice} beats ${compChoice}`;
       msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        CompPoint.innerText=compScore;
       msg.innerText = `Computer win!. ${compChoice} beats  your ${userChoice}`;
       msg.style.backgroundColor = "red";
    }
}


const playGame = (userChoice) => {
const compChoice = getCompChoice();
if(userChoice === compChoice){
    drawGame();
}
else{
    let userWin = true;
    if(userChoice === "Rock"){
        userWin = compChoice==="Paper"?false:true;
    }
    if(userChoice === "Paper"){
        userWin = compChoice==="Rock"?true:false;
    }
    else {
       userWin = compChoice==="Rock"?false:true; 
    }
    showWinner(userWin,userChoice,compChoice);
}
};

choices.forEach((choice) => {
choice.addEventListener("click",() => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
})
});
