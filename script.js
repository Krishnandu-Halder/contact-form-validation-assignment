document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let messageError = document.getElementById("messageError");
  let successMessage = document.getElementById("successMessage");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  let valid = true;

  if (name === "" || name.length < 2 || !/^[a-zA-Z\s]+$/.test(name)) {
    nameError.textContent = "Name is required";
    valid = false;
  }

  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "" ) {
    emailError.textContent = "Email is required";
    valid = false;
  } else if (!emailRegex.test(email)) {
    emailError.textContent = "Enter a valid email address";
    valid = false;
  }

  if (message === "" || message.length < 10) {
    messageError.textContent = "Message cannot be empty";
    valid = false;
  }

  if (valid) {
    successMessage.textContent =
      "✅ Your message has been submitted successfully!";
    document.getElementById("contactForm").reset();
  }
});

// Clear error messages on input
document.getElementById("name").addEventListener("input", function () {
  document.getElementById("nameError").textContent = "";
});

document.getElementById("email").addEventListener("input", function () {
  document.getElementById("emailError").textContent = "";
});

document.getElementById("message").addEventListener("input", function () {
  document.getElementById("messageError").textContent = "";
});             

// Clear success message on input
document.getElementById("contactForm").addEventListener("input", function () {
  document.getElementById("successMessage").textContent = "";
});             
