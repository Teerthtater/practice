const studentList = document.getElementById('studentList');
const searchInput = document.getElementById('search');
let allStudents = [];

async function loadStudents() {
  const response = await fetch('/students');
  allStudents = await response.json();
  displayStudents(allStudents);
}

function displayStudents(students) {
  studentList.innerHTML = '';

  students.forEach(student => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td>
        <button onclick="deleteStudent('${student._id}')" style="background:#e74c3c; color:white; border:none; padding:6px 12px; border-radius:4px; cursor:pointer;">
          Delete
        </button>
      </td>
    `;
    studentList.appendChild(row);
  });
}

async function deleteStudent(id) {
  await fetch(`/delete-student/${id}`, { method: 'DELETE' });
  loadStudents();
}

searchInput.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = allStudents.filter(s =>
    s.name.toLowerCase().includes(term) ||
    s.email.toLowerCase().includes(term) ||
    s.course.toLowerCase().includes(term)
  );
  displayStudents(filtered);
});

loadStudents();
