// -------------------------------
// Simple Login System (LocalStorage)
// -------------------------------

// Login Button on login.html
const loginBtn = document.getElementById("loginSubmit");

if (loginBtn) {
  loginBtn.addEventListener("click", function () {
    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();

    if (email === "" || password === "") {
      alert("Please enter email & password");
      return;
    }

    // Store user account locally (fake signup)
    localStorage.setItem("tomatoUser", email);

    // Redirect to main website
    window.location.href = "index.html";
  });
}

// Google Login (Front-end Simulation)
const googleBtn = document.getElementById("googleLogin");

if (googleBtn) {
  googleBtn.addEventListener("click", function () {
    localStorage.setItem("tomatoUser", "googleUser@gmail.com");
    window.location.href = "index.html";
  });
}


// ------------- OPTIONAL --------------
// If user tries to open index.html without login
// You can turn this ON if you want

/*
if (window.location.pathname.includes("index.html")) {
  let logged = localStorage.getItem("tomatoUser");
  if (!logged) {
    window.location.href = "login.html";
  }
}
*/
