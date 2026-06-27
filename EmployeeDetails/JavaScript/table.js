document.addEventListener("DOMContentLoaded", function () {

    loadEmployees();

    document.getElementById("add").addEventListener("click", createRow);

    document.addEventListener("click", function (e) {
        const editBtn = e.target.closest(".edit-btn");
        const deleteBtn = e.target.closest(".delete-btn");
        const saveBtn = e.target.closest(".save-btn");
        const updateBtn = e.target.closest(".update-btn");
        const cancelBtn = e.target.closest(".cancel-btn");

        if (editBtn) editRow(editBtn);
        if (deleteBtn) deleteEmployee(deleteBtn);
        if (saveBtn) saveEmployee(saveBtn);
        if (updateBtn) updateEmployee(updateBtn);
        if (cancelBtn) cancelRow(cancelBtn);
    });

    document.addEventListener("input", function (e) {
        if (e.target.classList.contains("firstName") || e.target.classList.contains("lastName")) {
            e.target.value = e.target.value.replace(/[^a-zA-Z ]/g, '');
            e.target.value = e.target.value.toUpperCase();
        }
    });
});

/* ================= EDIT CHECK (STRONG) ================= */
function isEditing() {
    return document.querySelector("tr[data-new='true']") ||
        document.querySelector(".update-btn");
}

/* ================= ALERT HELPERS ================= */
function success(msg) {
    Swal.fire({
        icon: "success",
        title: "Success",
        text: msg,
        timer: 2000,
        showConfirmButton: true
    });
}

function error(msg) {
    Swal.fire({
        icon: "error",
        title: "Error",
        text: msg,
        showConfirmButton: true
    });
}

function warn(msg) {
    Swal.fire({
        icon: "warning",
        title: "Warning",
        text: msg,
        showConfirmButton: true
    });
}

/* ================= LOAD EMPLOYEES ================= */
function loadEmployees() {
    fetch('/Employee/GetAllEmployee')
        .then(res => res.json())
        .then(result => {

            let rows = "";

            result.data.forEach((emp, index) => {
                rows += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${emp.firstName}</td>
                    <td>${emp.lastName}</td>
                    <td>${emp.userID}</td>
                    <td>${emp.password}</td>
                    <td>${emp.gender}</td>
                    <td>${emp.designation}</td>
                    <td>
                        <button class="edit-btn" data-id="${emp.id}"><i class="bi bi-pencil-square"></i></button>
                        <button class="delete-btn" data-id="${emp.id}"><i class="bi bi-trash3-fill"></i></button>
                    </td>
                </tr>`;
            });

            document.querySelector("tbody").innerHTML = rows;
        })
        .catch(() => error("Failed to load employees"));
}

/* ================= CREATE ROW ================= */
function createRow() {

    if (isEditing()) {
        warn("Finish current edit first!");
        return;
    }

    const row = document.createElement("tr");
    row.dataset.new = "true";

    row.innerHTML = `
        <td></td>
        <td><input class="firstName"></td>
        <td><input class="lastName"></td>
        <td><input class="userID"></td>
        <td><input class="password"></td>
        <td><select class="gender"></select></td>
        <td><select class="designation"></select></td>
        <td>
            <button class="save-btn">✔</button>
            <button class="cancel-btn">✖</button>
        </td>
    `;

    document.querySelector("tbody").appendChild(row);

    loadGenders(row.querySelector(".gender"));
    loadDesignations(row.querySelector(".designation"));
}

/* ================= EDIT ROW ================= */
function editRow(btn) {

    if (isEditing()) {
        warn("Finish current edit first!");
        return;
    }

    const row = btn.closest("tr");
    const cells = row.querySelectorAll("td");

    row.dataset.original = row.innerHTML;

    const first = cells[1].innerText;
    const last = cells[2].innerText;
    const user = cells[3].innerText;
    const pass = cells[4].innerText;
    const gender = cells[5].innerText;
    const designation = cells[6].innerText;

    cells[1].innerHTML = `<input class="firstName" value="${first}">`;
    cells[2].innerHTML = `<input class="lastName" value="${last}">`;
    cells[3].innerHTML = `<input class="userID" value="${user}">`;
    cells[4].innerHTML = `<input class="password" value="${pass}">`;

    cells[5].innerHTML = `<select class="gender"></select>`;
    cells[6].innerHTML = `<select class="designation"></select>`;

    loadGenders(cells[5].querySelector(".gender"), gender);
    loadDesignations(cells[6].querySelector(".designation"), designation);

    const id = btn.dataset.id;

    cells[7].innerHTML = `
        <button class="update-btn" data-id="${id}">✔</button>
        <button class="cancel-btn">✖</button>
    `;
}

/* ================= CANCEL ================= */
function cancelRow(btn) {
    const row = btn.closest("tr");

    if (row.dataset.new === "true") {
        row.remove();
    } else {
        row.innerHTML = row.dataset.original;
    }
}

/* ================= SAVE ================= */
function saveEmployee(btn) {
    saveOrUpdate(btn, '/Employee/Create', "added");
}

function updateEmployee(btn) {
    saveOrUpdate(btn, '/Employee/Update', "updated", btn.dataset.id);
}

function saveOrUpdate(btn, url, action, id = null) {

    const row = btn.closest("tr");

    const emp = {
        id: id,
        firstName: row.querySelector(".firstName").value,
        lastName: row.querySelector(".lastName").value,
        userID: row.querySelector(".userID").value,
        password: row.querySelector(".password").value,
        gender: row.querySelector(".gender").value,
        designation: row.querySelector(".designation").value
    };

    fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(emp)
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                success(`Employee ${action} successfully`);
                loadEmployees();
            } else {
                error(data.message || "Operation failed");
            }
        })
        .catch(() => error("Server error"));
}

/* ================= DELETE ================= */
function deleteEmployee(btn) {

    if (isEditing()) {
        warn("Finish add/edit first before deleting!");
        return;
    }

    const id = btn.dataset.id;

    Swal.fire({
        title: "Confirm Delete",
        text: "Are you sure?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Delete"
    }).then(result => {

        if (result.isConfirmed) {

            fetch(`/Employee/Delete?id=${id}`, { method: "POST" })
                .then(res => res.json())
                .then(data => {
                    if (data.success) {
                        success("Deleted successfully");
                        loadEmployees();
                    } else {
                        error("Delete failed");
                    }
                })
                .catch(() => error("Server error"));
        }
    });
}

/* ================= DROPDOWNS ================= */
function loadGenders(select, selected = "") {
    fetch('/Gender/GetGenders')
        .then(res => res.json())
        .then(data => {
            select.innerHTML = `<option value="">Gender</option>`;
            data.data.forEach(g => {
                const opt = document.createElement("option");
                opt.value = g.name;
                opt.text = g.name;
                if (g.name === selected) opt.selected = true;
                select.add(opt);
            });
        });
}

function loadDesignations(select, selected = "") {
    fetch('/Designation/GetDesignations')
        .then(res => res.json())
        .then(data => {
            select.innerHTML = `<option value="">Designation</option>`;
            data.data.forEach(d => {
                const opt = document.createElement("option");
                opt.value = d.name;
                opt.text = d.name;
                if (d.name === selected) opt.selected = true;
                select.add(opt);
            });
        });
}