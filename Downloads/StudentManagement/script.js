const STORAGE_KEY = "student_management_records";

let students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
    { id: "STU101", name: "Arun Kumar", email: "arun.k@example.com", course: "Computer Science", grade: "A" },
    { id: "STU102", name: "Priya Nair", email: "priya.n@example.com", course: "Data Science", grade: "A+" }
];

const form = document.getElementById("student-form");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const editIndexInput = document.getElementById("edit-index");

const idInput = document.getElementById("student-id");
const nameInput = document.getElementById("student-name");
const emailInput = document.getElementById("student-email");
const courseInput = document.getElementById("student-course");
const gradeInput = document.getElementById("student-grade");

const searchInput = document.getElementById("search-input");
const tbody = document.getElementById("student-tbody");
const emptyMessage = document.getElementById("empty-message");
const studentCount = document.getElementById("student-count");

function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function renderStudents(filter = "") {
    const query = filter.trim().toLowerCase();
    tbody.innerHTML = "";

    const filtered = students
        .map((student, index) => ({ student, index }))
        .filter(({ student }) =>
            student.id.toLowerCase().includes(query) ||
            student.name.toLowerCase().includes(query) ||
            student.course.toLowerCase().includes(query) ||
            student.email.toLowerCase().includes(query)
        );

    studentCount.textContent = students.length;

    if (filtered.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    filtered.forEach(({ student, index }) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${escapeHtml(student.id)}</td>
            <td>${escapeHtml(student.name)}</td>
            <td>${escapeHtml(student.email)}</td>
            <td>${escapeHtml(student.course)}</td>
            <td>${escapeHtml(student.grade)}</td>
            <td class="actions-cell">
                <button class="btn btn-edit" onclick="editStudent(${index})">Edit</button>
                <button class="btn btn-delete" onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function resetForm() {
    form.reset();
    editIndexInput.value = -1;
    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const studentData = {
        id: idInput.value.trim(),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim(),
        grade: gradeInput.value.trim()
    };

    const editIndex = parseInt(editIndexInput.value, 10);

    if (editIndex >= 0) {
        students[editIndex] = studentData;
    } else {
        students.push(studentData);
    }

    saveStudents();
    renderStudents(searchInput.value);
    resetForm();
});

window.editStudent = function (index) {
    const student = students[index];
    idInput.value = student.id;
    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;
    gradeInput.value = student.grade;

    editIndexInput.value = index;
    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
};

window.deleteStudent = function (index) {
    if (confirm(`Delete record for ${students[index].name}?`)) {
        students.splice(index, 1);
        saveStudents();
        renderStudents(searchInput.value);
    }
};

cancelBtn.addEventListener("click", resetForm);
searchInput.addEventListener("input", () => renderStudents(searchInput.value));

renderStudents();
