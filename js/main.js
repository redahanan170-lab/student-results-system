// ======================================
// 1. Student Class
// ======================================

class Student {

    #name;
    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {

        this.#name = name;

        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;
    }

    // Setters

    set subject1(value) {
        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و 100");
        }

        this.#subject1 = Number(value);
    }

    set subject2(value) {
        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و 100");
        }

        this.#subject2 = Number(value);
    }

    set subject3(value) {
        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و 100");
        }

        this.#subject3 = Number(value);
    }

    set attendance(value) {
        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }

        this.#attendance = Number(value);
    }

    // Getters

    get name() {
        return this.#name;
    }

    get subject1() {
        return this.#subject1;
    }

    get subject2() {
        return this.#subject2;
    }

    get subject3() {
        return this.#subject3;
    }

    get attendance() {
        return this.#attendance;
    }

    get average() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }
}


// ======================================
// 2. Students Array
// ======================================

let studentsList = [];


// ======================================
// 3. Get HTML Elements
// ======================================

const studentName = document.getElementById("studentName");

const subject1 = document.getElementById("subject1");

const subject2 = document.getElementById("subject2");

const subject3 = document.getElementById("subject3");

const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");

const mercyBtn = document.getElementById("mercyBtn");

const errorMessage = document.getElementById("errorMessage");

const studentsDisplay = document.getElementById("studentsDisplay");

const reportDisplay = document.getElementById("reportDisplay");


// ======================================
// 4. Add Student Button
// ======================================

addStudentBtn.onclick = function () {

    try {

        errorMessage.classList.add("d-none");

        const name = studentName.value.trim();

        if (name === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        const student = new Student(
            name,
            subject1.value,
            subject2.value,
            subject3.value,
            attendance.value
        );

        studentsList.push(student);

        studentsDisplay.innerHTML = "";

        studentsList.forEach(function (student, index) {

            const p = document.createElement("p");

            p.textContent = `${index + 1} - ${student.name} | المتوسط: ${student.average.toFixed(2)} | الحضور: ${student.attendance}%`;

            studentsDisplay.appendChild(p);

        });

        studentName.value = "";
        subject1.value = "";
        subject2.value = "";
        subject3.value = "";
        attendance.value = "";

        reportDisplay.textContent = "تمت إضافة طالب جديد. يمكنك تفعيل لجنة الرأفة.";

    }

    catch (error) {

        errorMessage.textContent = error.message;

        errorMessage.classList.remove("d-none");

    }

};


// ======================================
// 5. Mercy Committee
// ======================================

mercyBtn.onclick = function () {

    errorMessage.classList.add("d-none");

    // Filter

    const strugglingStudents = studentsList.filter(function (student) {

        return student.average >= 40 && student.average <= 49;

    });


    // Check if there are no struggling students

    if (strugglingStudents.length === 0) {

        reportDisplay.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب متعثرون يستحقون لجنة الرأفة.
            </div>
        `;

        return;

    }


    // Map

    const mercyResults = strugglingStudents.map(function (student) {

        return {

            name: student.name,

            newAverage: student.average + 5

        };

    });


    // Reduce

    const totalAverage = mercyResults.reduce(function (total, student) {

        return total + student.newAverage;

    }, 0);


    // Calculate General Average

    const generalAverage = totalAverage / mercyResults.length;


    // Display Final Report

    reportDisplay.innerHTML = `

        <div class="alert alert-success">

            <h4>تقرير لجنة الرأفة</h4>

            <p>
                <strong>عدد الطلاب المتعثرين:</strong>
                ${mercyResults.length}
            </p>

            <h5>أسماء الطلاب ومتوسطاتهم بعد الرأفة:</h5>

            <ul>
                ${mercyResults.map(student => `
                    <li>
                        ${student.name} :
                        ${student.newAverage.toFixed(2)}
                    </li>
                `).join("")}
            </ul>

            <hr>

            <h5>
                المتوسط العام بعد الرأفة:
                ${generalAverage.toFixed(2)}
            </h5>

        </div>

    `;

};