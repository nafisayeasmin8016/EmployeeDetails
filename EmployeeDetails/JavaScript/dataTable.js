let table;
let citycount = 0;
let statecount = 0;

// ================= COMMON AJAX =================
function apiCall(url, method, data, successTitle) {
    $.ajax({
        url: url,
        type: method,
        contentType: 'application/json',
        data: JSON.stringify(data),
        success: function (res) {
            // Get employee ID from response
            let empId = res.empId || (res.data && res.data.id) || "N/A";
            Swal.fire({
                title: successTitle,
                html: `Employee ID: <b>${empId}</b>`,
                icon: 'success',
                timer: 4000,
                allowEnterKey: true,
                showConfirmButton: true
            });
            table.ajax.reload(); // reload DataTable
        },
        error: function (err) {
            console.error("API ERROR:", err);
            Swal.fire({
                title: "Error",
                text: err.responseText || "Operation failed",
                icon: "error",
                allowEnterKey: true,
                showConfirmButton: true
            });
        }
    });
}

// ================= INIT =================
$(document).ready(function () {
    loadEmployees();
    $("#add").click(() => openForm());

    $(document).on("click", ".edit-btn", function () {
        checkPassword(this);
    });
    $(document).on("click", ".delete-btn", function () {
        deleteEmployee(this);
    });
    $(document).on("mousedown", ".toggle-password", function () {
        let input = $(this).siblings(".password-field");
        input.attr("type", "text");
        $(this).removeClass("bi-eye-fill").addClass("bi-eye-slash");
    });
    $(document).on("mouseup mouseleave", ".toggle-password", function () {
        let input = $(this).siblings(".password-field");
        input.attr("type", "password");
        $(this).removeClass("bi-eye-slash").addClass("bi-eye-fill");
    });
    document.addEventListener("input", function (e) {
        if (e.target.id === "fname" || e.target.id === "lname") {
            let val = e.target.value.toUpperCase().replace(/[^A-Z ]/g, '');
            e.target.value = val;
        }
    });
});

// ================= DATATABLE =================
function loadEmployees() {
    table = $("#employeeTable").DataTable({
        destroy: true,
        ajax: {
            url: "/Employee/GetAllEmployee",
            type: "GET",
            dataSrc: "data"
        },
        columns: [
            { data: null, render: (d, t, r, m) => m.row + 1 },
            { data: "firstName" },
            { data: "lastName" },
            { data: "userID" },
            { data: "gender" },
            { data: "designation" },
            { data: "countryName" },
            { data: "stateName" },
            { data: "cityName" },
            {
                data: "id",
                render: id => `
                    <button class="edit-btn" data-id="${id}"><i class="bi bi-pencil-square"></i></button>
                    <button class="delete-btn" data-id="${id}"><i class="bi bi-trash3-fill"></i></button>`
            }
        ]
    });
}

// ================= FORM TEMPLATE =================
let form = `
<table class="custom-form-table">
    <tr>
        <td colspan="2">
            <label>ID</label>
            <input id="id" disabled placeholder="ID will be generated after submission of employee details">
        </td>
    </tr>
    <tr>
        <td>
            <label>First Name <span id="req">*</span></label>
            <input id="fname">
            <span class="error-text"></span>
        </td>
        <td>
            <label>Last Name <span id="req">*</span></label>
            <input id="lname">
            <span class="error-text"></span>
        </td>
    </tr>
    <tr>
        <td>
            <label>User ID <span id="req">*</span></label>
            <input id="username">
        </td>
        <td>
            <label>Password <span id="req">*</span></label>
            <div class="password-wrapper">
                <input id="password" type="password" class="password-field">
                <i class="bi bi-eye-fill toggle-password"></i>
            </div>
        </td>
    </tr>
    <tr>
        <td>
            <label>Gender <span id="req">*</span></label>
            <select id="gender"></select>
        </td>
        <td>
            <label>Designation <span id="req">*</span></label>
            <select id="designation"></select>
        </td>
    </tr>
    <tr>
        <td>
            <label>Country <span id="req">*</span></label>
            <select id="country"></select>
        </td>
        <td id="stateInput">
            <label>State <span id="req">*</span></label>
            <select id="state"></select>
        </td>
    </tr>
    <tr id="cityInput">
        <td>
            <label>City <span id="req">*</span></label>
            <select id="city"></select>
        </td>
        <td></td>
    </tr>
</table>
`;

// ================= DROPDOWNS =================
function loadDropdowns(emp = {}) {
    // Gender
    $.get('/Gender/GetGenders', res => {
        $('#gender').html('<option value="" disabled selected>Select Gender</option>');
        res.data.forEach(x =>
            $('#gender').append(`<option ${x.name == emp.gender ? 'selected' : ''}>${x.name}</option>`)
        );
    });

    // Designation
    $.get('/Designation/GetDesignations', res => {
        $('#designation').html('<option value="" disabled selected>Select Designation</option>');
        res.data.forEach(x =>
            $('#designation').append(`<option ${x.name == emp.designation ? 'selected' : ''}>${x.name}</option>`)
        );
    });

    // Country
    $.get('/Address/GetCountries', res => {
        $('#country').html('<option value="" disabled selected>Select country</option>');
        res.data.forEach(c =>
            $('#country').append(`<option value="${c.countryId}" ${c.countryId == emp.countryId ? 'selected' : ''}>${c.countryName}</option>`)
        );
        if (emp.countryId) {
            $('#state').prop('disabled', false);
            loadStates(emp.countryId, emp);
        } else {
            $('#state').html('<option value="" disabled>Select country first</option>').prop('disabled', true);
            $('#city').html('<option value="" disabled>Select state first</option>').prop('disabled', true);
        }
    });
}

function loadStates(cid, emp = {}) {
    citycount = 0;
    statecount = 0;
    if (!cid) {
        $('#state').html('<option value="" disabled>Select country first</option>').prop('disabled', true);
        $('#city').html('<option value="" disabled>Select state first</option>').prop('disabled', true);
        return;
    }
    $.get(`/Address/GetStates?country_id=${cid}`, res => {
        $("#stateInput").hide();
        $("#cityInput").hide();
        $('#state').html('<option value="" disabled selected>Select state</option>').prop('disabled', false);
        res.data.forEach(s => {
            $('#state').append(`<option value="${s.stateId}" ${s.stateId == emp.stateId ? 'selected' : ''}>${s.stateName}</option>`);
            statecount++;
            $("#stateInput").show();
        });
        if (emp.stateId) {
            $('#city').prop('disabled', false);
            loadCities(emp.stateId, cid, emp);
        } else {
            $('#city').html('<option value="" disabled>Select state first</option>').prop('disabled', true);
        }
    });
}

function loadCities(sid, cid, emp = {}) {
    citycount = 0;
    if (!sid) {
        $('#city').html('<option value="" disabled>Select state first</option>').prop('disabled', true);
        return;
    }
    $.get(`/Address/GetCities?state_id=${sid}&country_id=${cid}`, res => {
        $("#cityInput").hide();
        $('#city').html('<option value="" disabled selected>Select city</option>').prop('disabled', false);
        res.data.forEach(c => {
            $('#city').append(`<option value="${c.cityId}" ${c.cityId == emp.cityId ? 'selected' : ''}>${c.cityName}</option>`);
            citycount++;
            $("#cityInput").show();
        });
    });
}

// ================= OPEN FORM (ADD/EDIT) =================
function openForm(emp = null) {
    Swal.fire({
        title: emp ? "Edit Employee" : "Add Employee",
        html: form,
        width: 650,
        showCancelButton: true,
        confirmButtonText: emp ? "Update" : "Save",
        allowEnterKey: true,
        didOpen: () => {
            // Hide state/city sections until needed
            $("#stateInput").hide();
            $("#cityInput").hide();
            // Fill existing data if editing
            if (emp) {
                $('#id').val(emp.id);
                $('#fname').val(emp.firstName);
                $('#lname').val(emp.lastName);
                $('#username').val(emp.userID);
                $('#password').val(emp.password);
            }
            // Load dropdowns (and states/cities if emp is provided)
            loadDropdowns(emp || {});
            // Country change event
            $('#country').off('change').on('change', function () {
                const countryId = $(this).val();
                loadStates(countryId);
            });
            // State change event
            $('#state').off('change').on('change', function () {
                const stateId = $(this).val();
                const countryId = $('#country').val();
                loadCities(stateId, countryId);
            });
            // Handle Enter key to submit form
            const swalContainer = Swal.getPopup();
            swalContainer.addEventListener("keydown", function (e) {
                if (e.key === "Enter") {
                    e.preventDefault();
                    Swal.clickConfirm();
                }
            });
        },
        preConfirm: () => {
            let data = {
                id: $('#id').val(),
                firstName: $('#fname').val(),
                lastName: $('#lname').val(),
                userID: $('#username').val(),
                password: $('#password').val(),
                gender: $('#gender').val(),
                designation: $('#designation').val(),
                countryId: $('#country').val(),
                countryName: $('#country option:selected').text(),
                stateId: $('#state').val() || null,
                stateName: $('#state').val() ? $('#state option:selected').text() : null,
                cityId: $('#city').val() || null,
                cityName: $('#city').val() ? $('#city option:selected').text() : null
            };
            // Validate required fields
            if (!data.firstName || !data.lastName || !data.userID || !data.password
                || !data.designation || !data.countryId
                || (!data.stateId && statecount != 0) || (!data.cityId && citycount != 0)) {
                Swal.showValidationMessage("Fill all required fields");
                return false;
            }
            return data;
        }
    }).then(res => {
        if (!res.isConfirmed) return;
        let url = emp ? '/Employee/Update' : '/Employee/Create';
        apiCall(url, 'POST', res.value, emp ? "Updated!" : "Created!");
    });
}

// ================= EDIT =================
function editEmployee(btn) {
    let id = btn.dataset.id;
    $.ajax({
        url: '/Employee/Edit',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ id: id }),
        success: function (res) {
            if (!res || !res.data) {
                Swal.fire("Error", "Employee not found", "error");
                return;
            }
            openForm(res.data);
        },
        error: function (err) {
            console.error("EDIT ERROR:", err);
            Swal.fire("Error", "Failed to load employee", "error");
        }
    });
}

// ================= DELETE =================
function deleteEmployee(btn) {
    let id = btn.dataset.id;
    Swal.fire({
        title: "Delete?",
        icon: "warning",
        allowEnterKey: true,
        showCancelButton: true
    }).then(res => {
        if (!res.isConfirmed) return;
        apiCall('/Employee/Delete', 'POST', { id }, "Deleted!");
    });
}

// ================= CHECK PASSWORD =================
function checkPassword(btn) {
    Swal.fire({
        title: "Enter Password",
        html: `
        <div class="password-wrapper">
            <input type="password" id="pwInput" class="swal2-input password-field" placeholder="Password">
            <i class="bi bi-eye-fill toggle-password"></i>
        </div>`,
        confirmButtonText: "Submit",
        showCancelButton: true,
        allowEnterKey: true,
        didOpen: () => {
            const input = document.getElementById("pwInput");
            if (input) {
                input.focus();
                const swalContainer = Swal.getPopup();
                swalContainer.addEventListener("keydown", function (e) {
                    if (e.key === "Enter") {
                        e.preventDefault();
                        Swal.clickConfirm();
                    }
                });
            }
        },
        preConfirm: () => {
            const password = document.getElementById("pwInput").value;
            if (!password) {
                Swal.showValidationMessage("Password is required");
                return false;
            }
            // Verify password with backend
            return fetch('/Employee/getPassword', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: btn.dataset.id,
                    entPassword: password
                })
            })
                .then(res => res.json())
                .then(data => {
                    if (!data.success) {
                        throw new Error(data.message || "Wrong password");
                    }
                    return data;
                })
                .catch(err => {
                    Swal.showValidationMessage(err.message);
                });
        }
    }).then((result) => {
        if (result.isConfirmed) {
            editEmployee(btn);
        }
    });
}
