const apiUrl = "https://69829a8f9c3efeb892a2be54.mockapi.io/sinhvien";

const studentList = document.getElementById("studentList");
const nameInput = document.getElementById("name");
const avatarInput = document.getElementById("avatar");
const studentIdInput = document.getElementById("studentId");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

// READ - Lấy danh sách
async function fetchStudents() {
    const res = await fetch(apiUrl);
    const data = await res.json();
    renderStudents(data);
}

// Hiển thị ra table
function renderStudents(students) {
    studentList.innerHTML = "";
    students.forEach(student => {
        studentList.innerHTML += `
    <tr>
        <td data-label="ID">${student.id}</td>
        <td data-label="Avatar"><img src="${student.avatar}" /></td>
        <td data-label="Tên">${student.name}</td>
        <td data-label="Created At">${new Date(student.createdAt).toLocaleString()}</td>
        <td data-label="Hành động">
            <button onclick="editStudent('${student.id}', '${student.name}', '${student.avatar}')">Sửa</button>
            <button onclick="deleteStudent('${student.id}')">Xoá</button>
        </td>
    </tr>
`;
    });
}

// CREATE & UPDATE
saveBtn.addEventListener("click", async () => {
    const name = nameInput.value.trim();
    const avatar = avatarInput.value.trim();
    const id = studentIdInput.value;

    if (!name || !avatar) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    const payload = {
        name,
        avatar,
        createdAt: new Date().toISOString()
    };

    if (id) {
        // UPDATE
        await fetch(`${apiUrl}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
    } else {
        // CREATE
        await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
    }

    resetForm();
    fetchStudents();
});

// DELETE
async function deleteStudent(id) {
    if (confirm("Bạn có chắc muốn xoá?")) {
        await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
        fetchStudents();
    }
}

// EDIT
function editStudent(id, name, avatar) {
    studentIdInput.value = id;
    nameInput.value = name;
    avatarInput.value = avatar;

    saveBtn.textContent = "Cập nhật";
    cancelBtn.classList.remove("hidden");
}

// Huỷ chỉnh sửa
cancelBtn.addEventListener("click", () => {
    resetForm();
});

function resetForm() {
    studentIdInput.value = "";
    nameInput.value = "";
    avatarInput.value = "";
    saveBtn.textContent = "Thêm sinh viên";
    cancelBtn.classList.add("hidden");
}

// Load lần đầu
fetchStudents();
