let userScore = 0;

let computerScore = 0;

function playGame(userChoice){

    let choices =
    ["Rock","Paper","Scissors"];

    let computerChoice =
    choices[Math.floor(Math.random()*3)];

    document.getElementById("userChoice").innerHTML =
    "👤 You : " + userChoice;

    document.getElementById("computerChoice").innerHTML =
    "💻 Computer : " + computerChoice;

    let result = "";

    if(userChoice == computerChoice){

        result = "🤝 Draw";
    }

    else if(

    (userChoice == "Rock" &&
     computerChoice == "Scissors")

     ||

    (userChoice == "Paper" &&
     computerChoice == "Rock")

     ||

    (userChoice == "Scissors" &&
     computerChoice == "Paper")

    ){

        result = "🎉 You Win";

        userScore++;
    }

    else{

        result = "😢 Computer Wins";

        computerScore++;
    }

    document.getElementById("result").innerHTML =
    result;

    document.getElementById("score").innerHTML =

    "Score ➜ You : " +
    userScore +
    " | Computer : " +
    computerScore;
}