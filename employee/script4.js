// Simple Static Data
var employees = [
    { id: 1, name: "Aman", dept: "IT", salary: 50000 },
    { id: 2, name: "Riya", dept: "HR", salary: 40000 }
];

var editId = -1;

// Show Employees
function showData() {

    var table = document.getElementById("employeeTable");
    table.innerHTML = "";

    for (var i = 0; i < employees.length; i++) {

        table.innerHTML +=
            "<tr>" +
            "<td>" + employees[i].id + "</td>" +
            "<td>" + employees[i].name + "</td>" +
            "<td>" + employees[i].dept + "</td>" +
            "<td>" + employees[i].salary + "</td>" +
            "<td>" +
            "<button onclick='edit(" + i + ")'>Edit</button>" +
            "<button onclick='remove(" + i + ")'>Delete</button>" +
            "</td>" +
            "</tr>";
    }
}

showData();


// ADD OR UPDATE
function addEmployee() {

    var name = document.getElementById("empName").value;
    var dept = document.getElementById("empDept").value;
    var salary = document.getElementById("empSalary").value;

    if (name == "" || dept == "" || salary == "") {
        alert("Fill all fields");
        return;
    }

    if (editId == -1) {

        employees.push({
            id: employees.length + 1,
            name: name,
            dept: dept,
            salary: salary
        });

    } else {

        employees[editId].name = name;
        employees[editId].dept = dept;
        employees[editId].salary = salary;

        editId = -1;
    }

    clearForm();
    showData();
}


// DELETE
function remove(index) {
    employees.splice(index, 1);
    showData();
}


// EDIT
function edit(index) {

    document.getElementById("empName").value = employees[index].name;
    document.getElementById("empDept").value = employees[index].dept;
    document.getElementById("empSalary").value = employees[index].salary;

    editId = index;
}


// SIMPLE SEARCH
function searchEmployee() {

    var search = document.getElementById("searchInput").value.toLowerCase();
    var table = document.getElementById("employeeTable");

    table.innerHTML = "";

    for (var i = 0; i < employees.length; i++) {

        if (
            employees[i].name.toLowerCase().includes(search) ||
            employees[i].id.toString().includes(search)
        ) {

            table.innerHTML +=
                "<tr>" +
                "<td>" + employees[i].id + "</td>" +
                "<td>" + employees[i].name + "</td>" +
                "<td>" + employees[i].dept + "</td>" +
                "<td>" + employees[i].salary + "</td>" +
                "<td>" +
                "<button onclick='edit(" + i + ")'>Edit</button>" +
                "<button onclick='remove(" + i + ")'>Delete</button>" +
                "</td>" +
                "</tr>";
        }
    }
}


// CLEAR FORM
function clearForm() {
    document.getElementById("empName").value = "";
    document.getElementById("empDept").value = "";
    document.getElementById("empSalary").value = "";
}