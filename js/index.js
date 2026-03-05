var form = document.getElementById("contactForm");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var messageInput = document.getElementById("message");

var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var messageError = document.getElementById("messageError");
var successMessage = document.getElementById("successMessage");

// Functions for validation
function validateName() {
  if(nameInput.value.trim() === "") {
    nameError.classList.remove("d-none");
    nameError.classList.add("show");
    return false;
  } else {
    nameError.classList.add("d-none");
    nameError.classList.remove("show");
    return true;
  }
}

function validateEmail() {
  var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if(!emailInput.value.trim().match(emailPattern)) {
    emailError.classList.remove("d-none");
    emailError.classList.add("show");
    return false;
  } else {
    emailError.classList.add("d-none");
    emailError.classList.remove("show");
    return true;
  }
}

function validateMessage() {
  if(messageInput.value.trim() === "") {
    messageError.classList.remove("d-none");
    messageError.classList.add("show");
    return false;
  } else {
    messageError.classList.add("d-none");
    messageError.classList.remove("show");
    return true;
  }
}

// Live validation
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

// Form submit
form.addEventListener("submit", function(e){
  e.preventDefault();
  
  var validName = validateName();
  var validEmail = validateEmail();
  var validMessage = validateMessage();

  if(validName && validEmail && validMessage){
    successMessage.classList.remove("d-none");
    successMessage.classList.add("show");
    form.reset();
    // Hide success message after 3 seconds
    setTimeout(function(){
      successMessage.classList.add("d-none");
      successMessage.classList.remove("show");
    }, 3000);
  } else {
    successMessage.classList.add("d-none");
    successMessage.classList.remove("show");
  }
});
window.addEventListener("load", function(){
  var welcome = document.getElementById("welcomeMessage");
  welcome.classList.add("show");

  // تختفي بعد 5 ثواني
  setTimeout(function(){
    welcome.classList.remove("show");
  }, 5000);
});