
const username = localStorage.getItem("username");

if (!username) {
    window.location.href = "login.html";
}

const question = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option-btn");
const nextButton = document.getElementById("next-btn");
const prevButton = document.getElementById("prev-btn");
const currentQuestion = document.getElementById("current");
const progress = document.querySelector(".progress");
const scoreValue = document.getElementById("score-value");




let questionIndex = 0;
let score = 0;

let selectedAnswer = "";

let userAnswers = new Array(questions.length).fill("");


// Load Question

function loadQuestion(){

    let q = questions[questionIndex];

    question.innerHTML = q.question;


    optionButtons.forEach((button,index)=>{

        button.innerHTML = q.options[index];

        button.classList.remove("active");


        if(userAnswers[questionIndex] === q.options[index]){

            button.classList.add("active");

        }

    });


    selectedAnswer = userAnswers[questionIndex];


    currentQuestion.innerHTML = questionIndex + 1;


    progress.style.width =
    ((questionIndex+1)/questions.length)*100+"%";


    prevButton.disabled = questionIndex === 0;


}



// Select Answer

optionButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        optionButtons.forEach(btn=>{

            btn.classList.remove("active");

        });


        button.classList.add("active");


        selectedAnswer = button.innerHTML;


        userAnswers[questionIndex] = selectedAnswer;


    });


});



// Next Button

nextButton.addEventListener("click",()=>{


    if(selectedAnswer===""){

        alert("Please select an answer!");

        return;

    }



    if(questionIndex < questions.length-1){


        questionIndex++;

        loadQuestion();


    }

    else{


        calculateScore();

        showResult();


    }


});




// Previous Button

prevButton.addEventListener("click",()=>{


    if(questionIndex>0){

        questionIndex--;

        loadQuestion();

    }


});




// Calculate Score

function calculateScore(){


    score=0;


    questions.forEach((q,index)=>{


        if(userAnswers[index]===q.answer){

            score++;

        }


    });


}



function showResult() {

    clearInterval(countdown);

    let percentage = (score / questions.length) * 100;

    let message;

    if (score >= 8) {
        message = "🎉 Excellent!";
    } else if (score >= 5) {
        message = "😊 Good Job!";
    } else {
        message = "📚 Keep Practicing!";
    }

    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    // Store values
    localStorage.setItem("score", score);
    localStorage.setItem("totalQuestions", questions.length);
    localStorage.setItem("percentage", percentage.toFixed(2));
    localStorage.setItem("grade", grade);
    localStorage.setItem("message", message);

    // Redirect
    window.location.href = "result.html";
}

// Restart Quiz

function restartQuiz(){

    location.reload();

}



// Load First Question

loadQuestion();




// ==========================
// TIMER
// ==========================


let totalTime = 600;


let timer = document.querySelector("#timer span");



let countdown = setInterval(()=>{


    let minutes=Math.floor(totalTime/60);


    let seconds=totalTime%60;



    if(seconds<10){

        seconds="0"+seconds;

    }



    timer.innerHTML =
    minutes+":"+seconds;



    if(totalTime<=60){

        timer.style.color="red";

    }



    totalTime--;



    if(totalTime<0){


        clearInterval(countdown);


        calculateScore();

        showResult();


    }


},1000);