function logout() {
  localStorage.clear();
  window.location.href = "/";
}

async function handleLogin(e, role) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    if (data.user.role === "doctor") {
      window.location.href = "/doctor-dashboard.html";
    } else {
      window.location.href = "/patient-dashboard.html";
    }
  } catch {
    alert("Server error");
  }
}

async function handlePatientRegister(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("Patient registered successfully");
    window.location.href = "/patient-login.html";
  } catch {
    alert("Server error");
  }
}

async function handleDoctorRegister(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const secret = document.getElementById("secret").value.trim();

  try {
    const res = await fetch("/api/auth/register-doctor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, secret })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("Doctor registered successfully");
    window.location.href = "/doctor-login.html";
  } catch {
    alert("Server error");
  }
}
