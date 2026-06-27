$(document).ready(function () {
    loadTable();
});

function loadTable() {
    $('#employeeTable').DataTable({
        ajax: {
            url: "/Employee/GetAllEmployee",
            type: "GET",
            dataSrc: "data"
        },
        columns: [
            { data: "id" }, 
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
                <button class="edit-btn" data-id="${id}" onclick="editEmployee('${id}')"><i class="bi bi-pencil-square"></i></button>
                <button class="delete-btn" data-id="${id}" onclick="deleteEmployee('${id}')"><i class="bi bi-trash3-fill"></i></button>
                `
            }
        ]
    })
}

function editEmployee(id) {
    console.log(id);
}

function deleteEmployee(id) {
    Swal.fire({
        title: "Are you sure?",
        text: `${id} will not be recovered`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        confirmButtonColor: "#d33",
        cancelButtonColor: "#757272"
    }).then((result) => {

        if (result.isConfirmed) {

            $.ajax({
                url: "/Employee/Delete",
                type: "POST",
                contentType: "application/json", // IMPORTANT
                data: JSON.stringify({ id: id }),

                success: function (res) { // FIXED SPELLING

                    if (res.success) {

                        Swal.fire({
                            title: "Deleted!",
                            text: `${id} deleted successfully`,
                            icon: "success",
                            timer: 2000,
                            showConfirmButton: false
                        });

                        // REFRESH DATATABLE
                        $('#employeeTable').DataTable().ajax.reload();

                    } else {
                        Swal.fire("Error", res.message, "error");
                    }
                },

                error: function () {
                    Swal.fire("Error", "Server error", "error");
                }
            });

        }
    });
}