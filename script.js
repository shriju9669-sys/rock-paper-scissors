function playGame(userChoice){

    const choices = ["Rock","Paper","Scissors"];

    let random = Math.floor(Math.random()*3);

    let computerChoice = choices[random];

    let result="";

    if(userChoice===computerChoice){

        result="It's a Draw!";

    }

    else if(

        (userChoice==="Rock" && computerChoice==="Scissors") ||

        (userChoice==="Paper" && computerChoice==="Rock") ||

        (userChoice==="Scissors" && computerChoice==="Paper")

    ){

        result="🎉 You Win!";

    }

    else{

        result="😢 Computer Wins!";

    }

    document.getElementById("userChoice").innerHTML =
    "Your Choice : "+userChoice;

    document.getElementById("computerChoice").innerHTML =
    "Computer Choice : "+computerChoice;

    document.getElementById("winner").innerHTML=result;

}