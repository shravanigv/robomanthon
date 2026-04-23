function getAuth() {
  return {
    email: localStorage.getItem("userEmail"),
    role: localStorage.getItem("userRole")
  };
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

const auth = getAuth();

if (!auth.email || !auth.role) {
  window.location.href = "index.html";
} else if (auth.role === "hr") {
  window.location.href = "hr.html";
} else {
  document.getElementById("welcomeText").textContent = `Welcome, ${auth.email}`;
}

document.getElementById("logoutButton").addEventListener("click", logout);
