// elements pakdo
let statusText = document.getElementById("status");
let loginBtn = document.getElementById("loginBtn");
let logoutBtn = document.getElementById("logoutBtn");

// page login hote hi ye chrk karta hai
let loginStatus = localStorage.getItem("isLoggedIn");

if (loginStatus === "true") {
  statusText.innerText = "Logged In";
} else {
  statusText.innerText = "Logged Out";
}

// login karne pr honga
loginBtn.onclick = function () {
  statusText.innerText = "Logged In";
  localStorage.setItem("isLoggedIn", "true");
};

// ye logoutBtn hai
logoutBtn.onclick = function () {
  statusText.innerText = "Logged Out";
  localStorage.removeItem("isLoggedIn");
};
