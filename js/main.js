// Save users in localStorage
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// -------- REGISTER --------
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let errorMsg = document.getElementById("regError");

    let users = getUsers();

    // check email validity
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errorMsg.textContent = "❌ Please enter a valid email!";
      return;
    }

    // check if email already exists
    let exist = users.find(user => user.email === email);
    if (exist) {
      errorMsg.textContent = "❌ Email already exists, try another!";
      return;
    }

    // save new user
    users.push({ name, email, password });
    saveUsers(users);

    // redirect to login
    window.location.href = "login.html";
  });
}

// -------- LOGIN --------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();
    let errorMsg = document.getElementById("loginError");

    let users = getUsers();
    let validUser = users.find(
      user => user.email === email && user.password === password
    );

    if (!validUser) {
      errorMsg.textContent = "❌ Wrong email or password!";
      return;
    }

    // store active user
    localStorage.setItem("activeUser", JSON.stringify(validUser));
    window.location.href = "home.html";
  });
}

// -------- HOME --------
const welcomeMsg = document.getElementById("welcomeMsg");
if (welcomeMsg) {
  let activeUser = JSON.parse(localStorage.getItem("activeUser"));
  if (!activeUser) {
    window.location.href = "login.html";
  } else {
    welcomeMsg.textContent = `Welcome, ${activeUser.name} 🎉`;
  }

  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("activeUser");
    window.location.href = "login.html";
  });
}