async function loadMyAppointments() {
  const token = localStorage.getItem("token");
  const container = document.getElementById("appointments");

  try {
    const res = await fetch("/api/appointments/me", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!res.ok) throw new Error();

    const appointments = await res.json();

    if (appointments.length === 0) {
      container.innerHTML = "<p>No appointments found</p>";
      return;
    }

    container.innerHTML = "";

    appointments.forEach(a => {
      const div = document.createElement("div");
      div.className = "appointment-card";

      div.innerHTML = `
        <h4>Doctor: ${a.doctorName}</h4>
        <p>Date: ${a.date}</p>
        <p>Time: ${a.time}</p>
        <p>Status: ${a.status}</p>
        <button onclick="cancelAppointment('${a._id}')">
          Cancel
        </button>
      `;

      container.appendChild(div);
    });

  } catch {
    container.innerHTML = "<p>Error loading appointments</p>";
  }
}

async function cancelAppointment(id) {
  const token = localStorage.getItem("token");

  const res = await fetch(`/api/appointments/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await res.json();
  alert(data.message);
  loadMyAppointments();
}
