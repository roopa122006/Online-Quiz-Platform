let leaderboard =
JSON.parse(localStorage.getItem("leaderboard")) || [];

let body =
document.getElementById("leaderboardBody");

leaderboard.forEach((player,index)=>{

body.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${player.name}</td>

<td>${player.score}/10</td>

</tr>

`;

});

function restartQuiz(){

window.location.href="index.html";

}