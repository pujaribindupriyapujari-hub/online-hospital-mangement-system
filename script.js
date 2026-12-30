
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

let attendance = JSON.parse(
    localStorage.getItem("attendance")
) || {};

// Display students
function displayStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach((student, index) => {

        list.innerHTML += `
        <tr>
            <td>${student.roll}</td>
            <td>${student.name}</td>
            <td>
                <select id="status${index}">
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                </select>
            </td>
        </tr>
        `;

    });
}

// Add student
function addStudent() {

    let roll = document.getElementById("roll").value.trim();
    let name = document.getElementById("name").value.trim();

    if (roll === "" || name === "") {
        alert("Please enter all details");
        return;
    }

    if (students.some(s => s.roll === roll)) {
        alert("Roll number already exists");
        return;
    }

    students.push({
        roll: roll,
        name: name
    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    document.getElementById("roll").value = "";
    document.getElementById("name").value = "";

    displayStudents();

    alert("Student added successfully!");
}

// Save attendance
function saveAttendance() {

    let date = document.getElementById("date").value;

    if (!date) {
        alert("Please select a date");
        return;
    }

    if (students.length === 0) {
        alert("Please add students first");
        return;
    }

    attendance[date] = {};

    students.forEach((student, index) => {

        let status = document.getElementById(
            "status" + index
        ).value;

        attendance[date][student.roll] = {
            name: student.name,
            status: status
        };

    });

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendance)
    );

    alert("Attendance saved successfully!");
}

// View attendance records
function showRecords() {

    let output = document.getElementById("records");

    output.innerHTML = "";

    for (let date in attendance) {

        output.innerHTML += `<h3>Date: ${date}</h3>`;

        for (let roll in attendance[date]) {

            let record = attendance[date][roll];

            output.innerHTML += `
                <p>
                Roll No: ${roll} |
                Name: ${record.name} |
                Status: ${record.status}
                </p>
            `;

        }
    }

    if (Object.keys(attendance).length === 0) {
        output.innerHTML = "No attendance records found.";
    }
}

// Set today's date
document.getElementById("date").value =
    new Date().toISOString().split("T")[0];

displayStudents();
