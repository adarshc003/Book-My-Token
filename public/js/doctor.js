function requireDoctor() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user || user.role !== "doctor") {
    window.location.href = "/doctor-login.html";
  }
}

async function loadDoctorDashboard() {
  requireDoctor();

  const user = JSON.parse(localStorage.getItem("user"));
  document.getElementById("welcome").innerText = "Dr. " + user.name;

  const container = document.getElementById("appointmentsList");
  container.innerHTML = "Loading appointments...";

  try {
    const res = await fetch("/api/appointments/doctor", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    });

    const data = await res.json();
    container.innerHTML = "";

    if (!data.length) {
      container.innerText = "No appointments found";
      return;
    }

    data.forEach(a => {
      const div = document.createElement("div");
      div.className = "appointment-card";
      div.innerHTML = `
        <p><b>Patient:</b> ${a.patient.name}</p>
        <p><b>Date:</b> ${a.date}</p>
        <p><b>Time:</b> ${a.time}</p>
        <p><b>Status:</b> ${a.status}</p>

        <button onclick="updateStatus('${a._id}', 'approved')">Approve</button>
        <button onclick="updateStatus('${a._id}', 'rejected')">Reject</button>
      `;
      container.appendChild(div);
    });

  } catch {
    container.innerText = "Failed to load appointments";
  }
}

async function updateStatus(id, status) {
  const res = await fetch("/api/appointments/doctor/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + localStorage.getItem("token")
    },
    body: JSON.stringify({ status })
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message || "Update failed");
    return;
  }

  alert("Appointment " + status);
  loadDoctorDashboard();
}
