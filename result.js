// Get username and score from localStorage
const username = localStorage.getItem("username") || "Player";
const score = Number(localStorage.getItem("score")) || 0;

// Display username
document.getElementById("userName").innerHTML =
    "Congratulations, " + username + " 🎉";

// Display score
document.getElementById("score").innerHTML =
    score + " / 10";

// Calculate percentage
let percent = score * 10;

document.getElementById("percentage").innerHTML =
    percent + "%";

// Display remark
let remark = "";

if (score === 10) {
    remark = "🏆 Outstanding";
}
else if (score >= 8) {
    remark = "🌟 Excellent";
}
else if (score >= 6) {
    remark = "👍 Good";
}
else if (score >= 4) {
    remark = "🙂 Average";
}
else {
    remark = "📖 Better Luck Next Time";
}

document.getElementById("remark").innerHTML = remark;


// Go to leaderboard page
function goLeaderboard() {

    let leaderboard =
        JSON.parse(localStorage.getItem("leaderboard")) || [];

    // Add current player's score
    leaderboard.push({
        name: username,
        score: score
    });

    // Sort highest score first
    leaderboard.sort((a, b) => b.score - a.score);

    // Save leaderboard data
    localStorage.setItem(
        "leaderboard",
        JSON.stringify(leaderboard)
    );

    // Move to leaderboard page
    window.location.href = "leaderboard.html";
}


// Restart quiz
function restartQuiz() {

    localStorage.removeItem("score");

    window.location.href = "quiz.html";
}