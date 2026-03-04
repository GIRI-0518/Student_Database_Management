let editingId = null;

// ===== LOAD STUDENTS =====
async function loadStudents(search = "") {
  try {
    const response = await fetch(
      `http://localhost:5000/api/students?search=${search}`
    );
    const students = await response.json();

    const table = document.getElementById("studentTable");
    const attTable = document.getElementById("attendanceTable");

    if (table) {
      table.innerHTML = "";
      students.forEach((student, index) => {
        const dashboardStatus = student.attendance_status || 'Present';
        const dashboardColor = dashboardStatus === 'Present' ? '#10B981' : '#EF4444';

        table.innerHTML += `
          <tr>
            <td>${index + 1}</td>
            <td>${student.full_name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td style="color: ${dashboardColor}; font-weight: bold;">${dashboardStatus}</td>
            <td>
              <button class="edit" onclick="editStudent(${student.id}, '${student.full_name}', '${student.email}', '${student.course}')">Edit</button>
              <button class="delete" onclick="deleteStudent(${student.id})">Delete</button>
            </td>
          </tr>
        `;
      });
    }

    if (attTable) {
      attTable.innerHTML = "";
      students.forEach((student, index) => {
        const status = student.attendance_status || 'Present';
        const statusColor = status === 'Present' ? '#10B981' : '#EF4444';

        attTable.innerHTML += `
          <tr>
            <td>${index + 1}</td>
            <td>${student.full_name}</td>
            <td style="color: ${statusColor}; font-weight: bold;">${status}</td>
            <td>
              <select class="attendance-select" onchange="toggleAttendance(${student.id}, this.value)" style="padding: 6px 10px; border-radius: 6px; outline: none; border: 1px solid #ddd; cursor: pointer; background: #fff;">
                <option value="Present" ${status === 'Present' ? 'selected' : ''}>Present</option>
                <option value="Absent" ${status === 'Absent' ? 'selected' : ''}>Absent</option>
              </select>
            </td>
          </tr>
        `;
      });
    }
  } catch (error) {
    console.error("Error loading students:", error);
  }
}

// ===== ADD / UPDATE STUDENT =====
const form = document.getElementById("studentForm");

if (form) {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const inputs = this.querySelectorAll("input");
    const full_name = inputs[0].value;
    const email = inputs[1].value;
    const course = inputs[2].value;

    try {
      if (editingId) {
        await fetch(`http://localhost:5000/api/students/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ full_name, email, course })
        });
        alert("Student updated successfully");
        editingId = null;
      } else {
        await fetch("http://localhost:5000/api/students", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ full_name, email, course })
        });
        alert("Student added successfully");
      }

      this.reset();
      closeModal();
      loadStudents();
    } catch (error) {
      console.error(error);
    }
  });
}

// ===== EDIT =====
function editStudent(id, full_name, email, course) {
  editingId = id;

  const inputs = document.querySelectorAll("#studentForm input");
  inputs[0].value = full_name;
  inputs[1].value = email;
  inputs[2].value = course;

  openModal();
}

// ===== DELETE =====
async function deleteStudent(id) {
  const confirmDelete = confirm("Are you sure you want to delete?");
  if (!confirmDelete) return;

  await fetch(`http://localhost:5000/api/students/${id}`, {
    method: "DELETE"
  });

  loadStudents();
}

// ===== SEARCH =====
const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    loadStudents(e.target.value);
  });
}

// ===== MODAL =====
function openModal() {
  document.getElementById("studentModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("studentModal").style.display = "none";
}

window.onclick = function (e) {
  const modal = document.getElementById("studentModal");
  if (modal && e.target === modal) {
    closeModal();
  }
};

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  loadStudents();
});

// ===== TOGGLE ATTENDANCE =====
async function toggleAttendance(id, newStatus) {
  try {
    await fetch(`http://localhost:5000/api/students/${id}/attendance`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attendance_status: newStatus })
    });
    loadStudents();
  } catch (error) {
    console.error("Error toggling attendance:", error);
  }
}