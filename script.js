function registerUser(){

let username =
document.getElementById("newUser").value;

let password =
document.getElementById("newPass").value;

localStorage.setItem("username",username);
localStorage.setItem("password",password);

alert("Registration Successful");

window.location.href="login.html";

return false;

}

function loginValidation(){

let user =
document.getElementById("username").value;

let pass =
document.getElementById("password").value;

let savedUser =
localStorage.getItem("username");

let savedPass =
localStorage.getItem("password");

if(user===savedUser && pass===savedPass){

alert("Login Successful");

window.location.href="home.html";

return false;

}

alert("Invalid Username or Password");

return false;

}

function adoptionSubmit(){

alert("Application Submitted Successfully");

window.location.href="status.html";

return false;

}

function feedbackSubmit(){

alert("Thank You For Your Feedback");

window.location.href="home.html";

return false;

}