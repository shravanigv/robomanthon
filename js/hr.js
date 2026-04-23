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

if (!auth.email || !auth.role || auth.role !== "hr") {
  window.location.href = "index.html";
}

document.getElementById("hrWelcomeText").textContent = `Welcome, ${auth.email}`;

const leaveRequests = JSON.parse(localStorage.getItem("leaveRequests") || "[]");
const leaveTableBody = document.getElementById("leaveTableBody");
const noDataMessage = document.getElementById("noDataMessage");

if (leaveRequests.length === 0) {
  noDataMessage.textContent = "No leave requests found.";
} else {
  noDataMessage.textContent = "";
  leaveRequests.forEach((request) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${request.email}</td>
      <td>${request.date}</td>
      <td>${request.leaveType}</td>
      <td>${request.fileName || "-"}</td>
    `;
    leaveTableBody.appendChild(row);
  });
}

document.getElementById("logoutButton").addEventListener("click", logout);
