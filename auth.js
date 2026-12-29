// auth.js
// Login and register
// This is a demo login for a class project. It is not secure.

// Save the logged in user and open the next page
function startSession(user) {
  localStorage.setItem("lostfound_session", user.email);

  let nextPage = sessionStorage.getItem("pageAfterLogin");
  sessionStorage.removeItem("pageAfterLogin");

  if (nextPage != null) {
    window.location.href = nextPage;
  } else if (user.role == "admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "dashboard.html";
  }
}

function login(event) {
  event.preventDefault();     // stop the page from reloading

  let email = getValue("email").toLowerCase();
  let password = document.getElementById("password").value;
  let users = getList("users");

  for (let i = 0; i < users.length; i++) {
    if (users[i].email == email && users[i].password == password) {
      startSession(users[i]);
      return;
    }
  }
  setText("loginError", "Email or password is wrong. Check both and try again.");
}

// Check if an email already has an account
function emailExists(email) {
  let users = getList("users");
  for (let i = 0; i < users.length; i++) {
    if (users[i].email == email) {
      return true;
    }
  }
  return false;
}

function register(event) {
  event.preventDefault();

  let name = getValue("name");
  let email = getValue("email").toLowerCase();
  let role = getValue("role");
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let correct = true;

  setText("nameError", "");
  setText("emailError", "");
  setText("passwordError", "");
  setText("confirmError", "");

  if (name.length < 3) {
    setText("nameError", "Write your full name (3 letters or more).");
    correct = false;
  }
  if (document.getElementById("email").validity.valid == false || email.includes(".") == false) {
    setText("emailError", "Write a correct email, like name@university.edu.");
    correct = false;
  } else if (emailExists(email)) {
    setText("emailError", "This email already has an account. Log in instead.");
    correct = false;
  }
  if (password.length < 6) {
    setText("passwordError", "Use 6 characters or more.");
    correct = false;
  }
  if (password != confirmPassword) {
    setText("confirmError", "The two passwords are not the same.");
    correct = false;
  }
  if (correct == false) {
    return;
  }

  let users = getList("users");
  let user = { name: name, email: email, password: password, role: role };
  users.push(user);

  if (saveList("users", users) == false) {
    setText("confirmError", "The browser storage is full, so the account was not saved.");
    return;
  }
  startSession(user);
}

// This file is used on two pages, so check which form is on this page
let loginForm = document.getElementById("loginForm");
let registerForm = document.getElementById("registerForm");

if (loginForm != null) {
  loginForm.addEventListener("submit", login);
}
if (registerForm != null) {
  registerForm.addEventListener("submit", register);
}
