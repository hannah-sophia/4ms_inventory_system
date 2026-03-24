document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const role = document.querySelector('input[name="role"]:checked').value;

  if (username && password && role) {
    if (role === "Admin") {
      // ✅ Redirect to admin dashboard inside admin folder
      window.location.href = "admin/dashboard.html";
    } else {
      // ✅ Redirect to employee dashboard inside employee folder
      window.location.href = "employee/dashboard.html";
    }
  } else {
    alert("Please fill in all fields.");
  }
});

document.getElementById("registerBtn").addEventListener("click", function(event) {
  event.preventDefault();
  alert("Registration page coming soon!");
});