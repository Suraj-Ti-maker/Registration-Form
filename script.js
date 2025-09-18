document.getElementById("regForm").addEventListener("submit",function(event){
    event.preventDefault();
    let isValid = true;

  // Name Validation
  let name = document.getElementById("name").value.trim();
  if (name === "" || !/^[a-zA-Z ]+$/.test(name)) {
    document.getElementById("nameError").innerText = "Enter a valid name.";
    isValid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  // Email Validation
  let email = document.getElementById("email").value.trim();
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    document.getElementById("emailError").innerText = "Invalid email.";
    isValid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  // Phone Validation
  let phone = document.getElementById("phone").value.trim();
  if (!/^[0-9]{10}$/.test(phone)) {
    document.getElementById("phoneError").innerText = "Enter 10-digit phone number.";
    isValid = false;
  } else {
    document.getElementById("phoneError").innerText = "";
  }

  // Password Validation
  let password = document.getElementById("password").value;
  let passPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*!]).{8,}$/;
  if (!passPattern.test(password)) {
    document.getElementById("passError").innerText = "Password must contain uppercase, lowercase, number & special char.";
    isValid = false;
  } else {
    document.getElementById("passError").innerText = "";
  }

  // Confirm Password Validation
  let cpassword = document.getElementById("cpassword").value;
  if (password !== cpassword) {
    document.getElementById("cpassError").innerText = "Passwords do not match.";
    isValid = false;
  } else {
    document.getElementById("cpassError").innerText = "";
  }

  // Date of Birth Validation
  let dob = document.getElementById("dob").value;
  let today = new Date().toISOString().split("T")[0];
  if (dob === "" || dob > today) {
    document.getElementById("dobError").innerText = "Enter valid date of birth.";
    isValid = false;
  } else {
    document.getElementById("dobError").innerText = "";
  }

  // Final check
  if (isValid) {
    alert("Registration Successful!");
    document.getElementById("regForm").reset();
  }
});