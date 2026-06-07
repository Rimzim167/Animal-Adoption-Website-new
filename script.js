<<<<<<< HEAD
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

=======
const animals = {
    dog: {
        name: "Dog",
        photo: "images/dog.jpg",
        description: "Dogs are loyal companions who will fill your life with joy and protection."
    },
    cat: {
        name: "Cat",
        photo: "images/cat.jpg",
        description: "Cats are curious and graceful, offering endless entertainment and love."
    },
    rabbit: {
        name: "Rabbit",
        photo: "images/rabbit.jpeg",
        description: "Rabbits are playful and gentle, bringing happiness to every home."
    }
};

function showAnimal(animal) {
    const details = animals[animal];
    document.getElementById("animal-name").innerText = details.name;
    document.getElementById("animal-photo").src = details.photo;
    document.getElementById("animal-description").innerText = details.description;

    document.getElementById("animal-details").classList.remove("hidden");
    document.getElementById("adoption-form").classList.add("hidden");
}

function openAdoptForm() {
    document.getElementById("adoption-form").classList.remove("hidden");
    document.getElementById("animal-details").classList.add("hidden");
>>>>>>> 590817ed6b01af726992e3c781de76effce0b1d1
}