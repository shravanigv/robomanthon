const employees = Array.from({ length: 10 }, (_, index) => ({
  email: `emp${index + 1}@gmail.com`,
  password: "1234",
  role: "employee"
}));

const hrUser = {
  email: "hr@gmail.com",
  password: "admin123",
  role: "hr"
};

function handleLogin(event) {
  event.preventDefault();

  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const loginMessage = document.getElementById("loginMessage");

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value.trim();

  const matchedEmployee = employees.find(
    (user) => user.email === email && user.password === password
  );

  if (matchedEmployee) {
    localStorage.setItem("userEmail", matchedEmployee.email);
    localStorage.setItem("userRole", matchedEmployee.role);
    window.location.href = "dashboard.html";
    return;
  }

  if (email === hrUser.email && password === hrUser.password) {
    localStorage.setItem("userEmail", hrUser.email);
    localStorage.setItem("userRole", hrUser.role);
    window.location.href = "hr.html";
    return;
  }

  loginMessage.textContent = "Invalid credentials";
}

document.getElementById("loginForm").addEventListener("submit", handleLogin);
