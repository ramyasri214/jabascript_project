// // -------- Redirect to Dashboard After Login --------
// const loginForm = document.getElementById("loginForm");
// if (loginForm) {
//   loginForm.addEventListener("submit", function (e) {
//     e.preventDefault();

//     let email = document.getElementById("loginEmail").value;
//     let password = document.getElementById("loginPassword").value;

//     let storedUser = JSON.parse(localStorage.getItem("user"));

//     if (!storedUser) {
//       alert("No user found! Please register first.");
//       return;
//     }

//     if (email === storedUser.email && password === storedUser.password) {
//       alert("Login successful!");
//       window.location.href = "dashboard.html"; // Redirect to dashboard
//     } else {
//       alert("Invalid email or password!");
//     }
//   });
// }

// // -------- Dashboard Logic --------
// const usernameDisplay = document.getElementById("username");
// if (usernameDisplay) {
//   const user = JSON.parse(localStorage.getItem("user"));
//   if (user) usernameDisplay.textContent = user.name;
// }

// // Sidebar navigation handling
// const contentArea = document.getElementById("content-area");
// if (contentArea) {
//   document.getElementById("tripManagement").addEventListener("click", () => {
//     contentArea.innerHTML = `
//       <h2>Trip Management</h2>
//       <p>Plan, view, and manage your travel itineraries here.</p>
//     `;
//   });

//   document.getElementById("checkManagement").addEventListener("click", () => {
//     contentArea.innerHTML = `
//       <h2>Check Management</h2>
//       <p>Track your checklists and ensure every travel detail is covered.</p>
//     `;
//   });

//   document.getElementById("collaboration").addEventListener("click", () => {
//     contentArea.innerHTML = `
//       <h2>Collaboration</h2>
//       <p>Collaborate with friends and family to plan group trips.</p>
//     `;
//   });

//   document.getElementById("notifications").addEventListener("click", () => {
//     contentArea.innerHTML = `
//       <h2>Notifications</h2>
//       <p>Stay updated with trip reminders and travel alerts.</p>
//     `;
//   });
// }

// // Logout button
// const logoutBtn = document.getElementById("logoutBtn");
// if (logoutBtn) {
//   logoutBtn.addEventListener("click", () => {
//     localStorage.removeItem("user");
//     alert("Logged out successfully!");
//     window.location.href = "login.html";
//   });
// }



// -------- Registration Logic --------
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let repassword = document.getElementById("repassword").value.trim();

    if (password !== repassword) {
      alert("Passwords do not match!");
      return;
    }

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration successful! Please login.");
    window.location.href = "login.html";
  });
}

// -------- Login Logic (Redirect to Navbar Page) --------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No user found! Please register first.");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      alert("Login successful!");
      window.location.href = "navbar.html"; // ✅ Redirect to navbar page
    } else {
      alert("Invalid email or password!");
    }
  });
}

// -------- Dashboard / Navbar Page Logic --------
const usernameDisplay = document.getElementById("username");
if (usernameDisplay) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) usernameDisplay.textContent = user.name;
}

// Sidebar or navbar links handling (optional if you have dashboard)
const contentArea = document.getElementById("content-area");
if (contentArea) {
  document.getElementById("tripManagement")?.addEventListener("click", () => {
    contentArea.innerHTML = `
      <h2>Trip Management</h2>
      <p>Plan, view, and manage your travel itineraries here.</p>
    `;
  });

  document.getElementById("checkManagement")?.addEventListener("click", () => {
    contentArea.innerHTML = `
      <h2>Check Management</h2>
      <p>Track your checklists and ensure every travel detail is covered.</p>
    `;
  });

  document.getElementById("collaboration")?.addEventListener("click", () => {
    contentArea.innerHTML = `
      <h2>Collaboration</h2>
      <p>Collaborate with friends and family to plan group trips.</p>
    `;
  });

  document.getElementById("notifications")?.addEventListener("click", () => {
    contentArea.innerHTML = `
      <h2>Notifications</h2>
      <p>Stay updated with trip reminders and travel alerts.</p>
    `;
  });
}

// Logout button handling
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("user");
    alert("Logged out successfully!");
    window.location.href = "login.html";
  });
}
