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
}

if (auth.role !== "employee") {
  window.location.href = auth.role === "hr" ? "hr.html" : "index.html";
}

document.getElementById("applyWelcomeText").textContent = `Employee: ${auth.email}`;

const leaveType = document.getElementById("leaveType");
const fileUploadWrapper = document.getElementById("fileUploadWrapper");
const medicalFile = document.getElementById("medicalFile");
const leaveForm = document.getElementById("leaveForm");
const applyMessage = document.getElementById("applyMessage");

leaveType.addEventListener("change", () => {
  const isSickLeave = leaveType.value === "Sick Leave";
  fileUploadWrapper.classList.toggle("hidden", !isSickLeave);
  medicalFile.required = isSickLeave;
});

leaveForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const date = document.getElementById("leaveDate").value;
  const type = leaveType.value;
  const fileName = medicalFile.files[0] ? medicalFile.files[0].name : "";

  if (type === "Sick Leave" && !fileName) {
    applyMessage.textContent = "Medical file is required for Sick Leave.";
    applyMessage.classList.add("error");
    return;
  }

  const leaveRequests = JSON.parse(localStorage.getItem("leaveRequests") || "[]");
  leaveRequests.push({
    email: auth.email,
    date,
    leaveType: type,
    fileName
  });
  localStorage.setItem("leaveRequests", JSON.stringify(leaveRequests));

  applyMessage.textContent = "Leave applied successfully.";
  applyMessage.classList.remove("error");
  leaveForm.reset();
  fileUploadWrapper.classList.add("hidden");
  medicalFile.required = false;
});

document.getElementById("logoutButton").addEventListener("click", logout);
