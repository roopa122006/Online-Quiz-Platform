function login(){

    let name = document.getElementById("username").value.trim();
    let code = document.getElementById("accessCode").value.trim();

    const quizCode = "QUIZ1213";

    if(name === "" || code === ""){
        alert("Please enter your Name and Access Code.");
        return;
    }

    if(code === quizCode){

        localStorage.setItem("username", name);
         alert("Welcome, " + name + " 👋");
       window.location.href = "rules.html";

    }else{

        alert("Invalid Access Code!");

    }

    

    
}