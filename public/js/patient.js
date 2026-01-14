async function loadDoctors() {
  const token = localStorage.getItem("token");
  const select = document.getElementById("doctor");

  try {
    const res = await fetch("/api/users/doctors", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!res.ok) throw new Error();

    const doctors = await res.json();

    select.innerHTML = `<option value="">Select Doctor</option>`;

    doctors.forEach(d => {
      const opt = document.createElement("option");
      opt.value = d.name;
      opt.textContent = d.name;
      select.appendChild(opt);
    });

  } catch (err) {
    select.innerHTML = `<option>Error loading doctors</option>`;
  }
}

async function bookAppointment(e) {
  e.preventDefault();

  const doctor = document.getElementById("doctor").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const reason = document.getElementById("reason").value;
  const token = localStorage.getItem("token");

  // ⛔ BLOCK PAST DATE/TIME
  const selected = new Date(`${date}T${time}`);
  if (selected <= new Date()) {
    alert("You cannot book appointment in past date or time");
    return;
  }

  const res = await fetch("/api/appointments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ doctorName: doctor, date, time, reason })
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message);
    return;
  }

  alert("Appointment booked successfully");
  window.location.href = "/patient-dashboard.html";
}
